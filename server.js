import http from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import {
  randomBytes,
  scrypt,
  timingSafeEqual,
  createHash
} from 'node:crypto';
import { promisify } from 'node:util';
import { DatabaseSync } from 'node:sqlite';

const deriveKey = promisify(scrypt);
const port = Number(process.env.PORT || 3000);
const production = process.env.NODE_ENV === 'production';
const publicOrigin = process.env.PUBLIC_ORIGIN || `http://localhost:${port}`;
const databasePath = resolve(process.env.DB_PATH || 'data/qarib.db');

await mkdir(dirname(databasePath), { recursive: true });

const db = new DatabaseSync(databasePath);
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;
  PRAGMA busy_timeout = 5000;

  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    account_type TEXT NOT NULL
      CHECK(account_type IN ('individual', 'charity', 'restaurant')),
    country TEXT NOT NULL,
    city TEXT NOT NULL,
    volunteer INTEGER NOT NULL DEFAULT 0,
    courier INTEGER NOT NULL DEFAULT 0,
    created_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires_at INTEGER NOT NULL
  );
`);
// Add image storage to existing databases without deleting accounts.
const userColumns = db.prepare('PRAGMA table_info(users)').all();

if (!userColumns.some(column => column.name === 'avatar')) {
  db.exec('ALTER TABLE users ADD COLUMN avatar BLOB');
}

async function avatarRoute(req, res) {
  const user = currentUser(req);

  if (!user) {
    return reply(res, 401, { error: 'SIGN_IN_REQUIRED' });
  }

  if (req.method === 'GET') {
    const row = db.prepare('SELECT avatar FROM users WHERE id = ?').get(user.id);

    if (!row.avatar) {
      return reply(res, 404, { error: 'NO_AVATAR' });
    }

    res.writeHead(200, {
      'Content-Type': 'image/jpeg',
      'Content-Length': row.avatar.length,
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff'
    });

    return res.end(Buffer.from(row.avatar));
  }

  checkOrigin(req);
  rateLimit(req, 'avatar');

  if (req.method === 'DELETE') {
    db.prepare('UPDATE users SET avatar = NULL WHERE id = ?').run(user.id);
    return reply(res, 200, { ok: true });
  }

  if (req.method !== 'POST') {
    return reply(res, 405, { error: 'METHOD_NOT_ALLOWED' });
  }

  if (req.headers['content-type'] !== 'image/jpeg') {
    return reply(res, 415, { error: 'JPEG_REQUIRED' });
  }

  let size = 0;
  const chunks = [];

  for await (const chunk of req) {
    size += chunk.length;
    if (size > 512 * 1024) {
      throw new RequestError(413, 'IMAGE_TOO_LARGE');
    }
    chunks.push(chunk);
  }

  const image = Buffer.concat(chunks);

  if (
    image.length < 4 ||
    image[0] !== 0xff ||
    image[1] !== 0xd8 ||
    image[2] !== 0xff ||
    image[image.length - 2] !== 0xff ||
    image[image.length - 1] !== 0xd9
  ) {
    return reply(res, 400, { error: 'INVALID_IMAGE' });
  }

  db.prepare('UPDATE users SET avatar = ? WHERE id = ?').run(image, user.id);
  return reply(res, 200, { ok: true });
}
class RequestError extends Error {
  constructor(status, code) {
    super(code);
    this.status = status;
    this.code = code;
  }
}

function reply(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(JSON.stringify(data));
}

function cleanText(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

async function readJson(req) {
  if (!req.headers['content-type']?.startsWith('application/json')) {
    throw new RequestError(415, 'JSON_REQUIRED');
  }

  let length = 0;
  const chunks = [];

  for await (const chunk of req) {
    length += chunk.length;
    if (length > 16384) throw new RequestError(413, 'REQUEST_TOO_LARGE');
    chunks.push(chunk);
  }

  try {
    const data = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      throw new Error();
    }
    return data;
  } catch {
    throw new RequestError(400, 'INVALID_JSON');
  }
}

function checkOrigin(req) {
  const origin = req.headers.origin;

  if (origin) {
    if (origin !== publicOrigin) {
      throw new RequestError(403, 'ORIGIN_NOT_ALLOWED');
    }
  } else if (req.headers['sec-fetch-site'] !== 'same-origin') {
    throw new RequestError(403, 'ORIGIN_REQUIRED');
  }
}

// Limits repeated attempts. Counters reset when the server restarts.
const attempts = new Map();

function rateLimit(req, action) {
  // Uses the direct connection address; does not trust forwarded headers.
  const key = `${req.socket.remoteAddress}:${action}`;
  const now = Date.now();
  let entry = attempts.get(key);

  if (!entry || now >= entry.until) {
    entry = { count: 0, until: now + 15 * 60 * 1000 };
    attempts.set(key, entry);
  }

  entry.count += 1;
  const limit = action === 'register' ? 5 : 20;

  if (entry.count > limit) {
    throw new RequestError(429, 'TOO_MANY_ATTEMPTS');
  }
}

const cleanup = setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of attempts) {
    if (entry.until <= now) attempts.delete(key);
  }
  db.prepare('DELETE FROM sessions WHERE expires_at <= ?').run(now);
}, 60000);
cleanup.unref();

async function hashPassword(password) {
  const salt = randomBytes(16).toString('hex');
  const key = await deriveKey(password, salt, 64);
  return `${salt}:${key.toString('hex')}`;
}

// Used to make login checks similar even for an unknown email.
const dummyPasswordHash = await hashPassword(randomBytes(32).toString('hex'));

async function verifyPassword(password, stored) {
  const [salt, hash] = stored.split(':');
  const key = await deriveKey(password, salt, 64);
  const expected = Buffer.from(hash, 'hex');
  return expected.length === key.length && timingSafeEqual(expected, key);
}

function tokenHash(token) {
  return createHash('sha256').update(token).digest('hex');
}

function getSessionToken(req) {
  const cookie = (req.headers.cookie || '')
    .split(';')
    .map(part => part.trim())
    .find(part => part.startsWith('qarib_session='));

  const token = cookie?.slice('qarib_session='.length) || '';
  return /^[a-f0-9]{64}$/.test(token) ? token : '';
}

function cookieValue(token, maxAge) {
  return [
    `qarib_session=${token}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${maxAge}`,
    production ? 'Secure' : ''
  ].filter(Boolean).join('; ');
}

function startSession(req, res, userId) {
  const oldToken = getSessionToken(req);
  if (oldToken) {
    db.prepare('DELETE FROM sessions WHERE token_hash = ?')
      .run(tokenHash(oldToken));
  }

  const token = randomBytes(32).toString('hex');
  const lifetime = 7 * 24 * 60 * 60;

  db.prepare(`
    INSERT INTO sessions (token_hash, user_id, expires_at)
    VALUES (?, ?, ?)
  `).run(tokenHash(token), userId, Date.now() + lifetime * 1000);

  res.setHeader('Set-Cookie', cookieValue(token, lifetime));
}

function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    accountType: user.account_type,
    country: user.country,
    city: user.city,
    volunteer: Boolean(user.volunteer),
    courier: Boolean(user.courier),
hasAvatar: Boolean(user.avatar)
  };
}

function currentUser(req) {
  const token = getSessionToken(req);
  if (!token) return null;

  return db.prepare(`
    SELECT users.* FROM sessions
    JOIN users ON users.id = sessions.user_id
    WHERE sessions.token_hash = ? AND sessions.expires_at > ?
  `).get(tokenHash(token), Date.now()) || null;
}

async function register(req, res) {
  rateLimit(req, 'register');
  const data = await readJson(req);

  const name = cleanText(data.name, 100);
  const email = cleanText(data.email, 254).toLowerCase();
  const country = cleanText(data.country, 100);
  const city = cleanText(data.city, 100);
  const accountType = data.accountType;
  const password = data.password;

  if (
    name.length < 2 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !country ||
    !city ||
    !['individual', 'charity', 'restaurant'].includes(accountType)
  ) {
    throw new RequestError(400, 'INVALID_REGISTRATION');
  }

  if (
    typeof password !== 'string' ||
    password.length < 12 ||
    password.length > 128
  ) {
    throw new RequestError(400, 'PASSWORD_LENGTH');
  }

  if (db.prepare('SELECT id FROM users WHERE email = ?').get(email)) {
    throw new RequestError(409, 'EMAIL_IN_USE');
  }

  const passwordHash = await hashPassword(password);
  let result;

  try {
    result = db.prepare(`
      INSERT INTO users (
        name, email, password_hash, account_type, country, city,
        volunteer, courier, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      name,
      email,
      passwordHash,
      accountType,
      country,
      city,
      data.volunteer === true ? 1 : 0,
      data.courier === true ? 1 : 0,
      Date.now()
    );
  } catch (error) {
    if (db.prepare('SELECT id FROM users WHERE email = ?').get(email)) {
      throw new RequestError(409, 'EMAIL_IN_USE');
    }
    throw error;
  }

  const userId = Number(result.lastInsertRowid);
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(userId);
  startSession(req, res, userId);
  reply(res, 201, { user: publicUser(user) });
}

async function login(req, res) {
  rateLimit(req, 'login');
  const data = await readJson(req);
  const email = cleanText(data.email, 254).toLowerCase();
  const password = data.password;

  if (typeof password !== 'string' || password.length > 128) {
    throw new RequestError(401, 'INVALID_CREDENTIALS');
  }

  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  const valid = await verifyPassword(
    password,
    user?.password_hash || dummyPasswordHash
  );

  if (!user || !valid) {
    throw new RequestError(401, 'INVALID_CREDENTIALS');
  }

  startSession(req, res, user.id);
  reply(res, 200, { user: publicUser(user) });
}

const staticFiles = new Map([
    ['/avatar.js', ['avatar.js', 'text/javascript; charset=utf-8']],
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/auth.html', ['auth.html', 'text/html; charset=utf-8']],
  ['/auth.js', ['auth.js', 'text/javascript; charset=utf-8']],
  ['/auth.css', ['auth.css', 'text/css; charset=utf-8']]
]);

const server = http.createServer(async (req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'DENY');

  try {
    const pathname = new URL(req.url, 'http://localhost').pathname;

    if (pathname.startsWith('/api/')) {
            if (pathname === '/api/auth/avatar') {
        return await avatarRoute(req, res);
      }
      if (req.method === 'POST') checkOrigin(req);

      if (pathname === '/api/auth/register' && req.method === 'POST') {
        return await register(req, res);
      }

      if (pathname === '/api/auth/login' && req.method === 'POST') {
        return await login(req, res);
      }

      if (pathname === '/api/auth/me' && req.method === 'GET') {
        const user = currentUser(req);
        return reply(res, 200, { user: user ? publicUser(user) : null });
      }

      if (pathname === '/api/auth/logout' && req.method === 'POST') {
        const token = getSessionToken(req);
        if (token) {
          db.prepare('DELETE FROM sessions WHERE token_hash = ?')
            .run(tokenHash(token));
        }
        res.setHeader('Set-Cookie', cookieValue('', 0));
        return reply(res, 200, { ok: true });
      }

      return reply(res, 404, { error: 'API_NOT_FOUND' });
    }

    if (!['GET', 'HEAD'].includes(req.method)) {
      res.setHeader('Allow', 'GET, HEAD');
      return reply(res, 405, { error: 'METHOD_NOT_ALLOWED' });
    }

    const file = staticFiles.get(pathname);
    if (!file) return reply(res, 404, { error: 'PAGE_NOT_FOUND' });

    let content;
    try {
      content = await readFile(new URL(`./public/${file[0]}`, import.meta.url));
    } catch (error) {
      if (error.code === 'ENOENT') {
        return reply(res, 404, { error: 'PAGE_NOT_FOUND' });
      }
      throw error;
    }

    res.writeHead(200, {
      'Content-Type': file[1],
      'Cache-Control': 'no-store'
    });
    res.end(req.method === 'HEAD' ? undefined : content);
  } catch (error) {
    if (res.headersSent || res.destroyed) return;

    if (error instanceof RequestError) {
      return reply(res, error.status, { error: error.code });
    }

    console.error(error);
    reply(res, 500, { error: 'SERVER_ERROR' });
  }
});

server.requestTimeout = 15000;
server.headersTimeout = 10000;

server.listen(port, '0.0.0.0', () => {
  console.log(`Qarib Lilkhir: http://localhost:${port}`);
  console.log('Account database is ready.');
});