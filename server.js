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
// Community listings
db.exec(`
  CREATE TABLE IF NOT EXISTS listings (
    id INTEGER PRIMARY KEY,
    owner_id INTEGER NOT NULL REFERENCES users(id),
    kind TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT NOT NULL,
    country TEXT NOT NULL,
    city TEXT NOT NULL,
    area TEXT NOT NULL DEFAULT '',
    quantity INTEGER NOT NULL CHECK (quantity BETWEEN 1 AND 10000),
    unit TEXT NOT NULL,
    audience TEXT NOT NULL,
    available_from TEXT NOT NULL,
    available_until TEXT NOT NULL,
    handoff TEXT NOT NULL,
    food_details TEXT NOT NULL DEFAULT '',
    created_at INTEGER NOT NULL
  );

  CREATE INDEX IF NOT EXISTS listings_owner_index
    ON listings(owner_id, id);

  CREATE INDEX IF NOT EXISTS listings_location_index
    ON listings(country, city);
`);
// Requests made against community listings.
db.exec(`
  CREATE TABLE IF NOT EXISTS listing_requests (
    id INTEGER PRIMARY KEY,
    listing_id INTEGER NOT NULL REFERENCES listings(id),
    requester_id INTEGER NOT NULL REFERENCES users(id),
    quantity INTEGER NOT NULL CHECK(quantity BETWEEN 1 AND 10000),
    message TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'pending'
      CHECK(status IN (
        'pending', 'accepted', 'declined', 'cancelled', 'completed'
      )),
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
  );

  CREATE INDEX IF NOT EXISTS requests_listing_index
    ON listing_requests(listing_id, status);

  CREATE INDEX IF NOT EXISTS requests_user_index
    ON listing_requests(requester_id, id);

  CREATE UNIQUE INDEX IF NOT EXISTS requests_active_unique
    ON listing_requests(listing_id, requester_id)
    WHERE status IN ('pending', 'accepted');
`);

function remainingForListing(listing) {
  const used = db.prepare(`
    SELECT COALESCE(SUM(quantity), 0) AS total
    FROM listing_requests
    WHERE listing_id = ?
      AND status IN ('accepted', 'completed')
  `).get(listing.id);

  return Math.max(0, listing.quantity - used.total);
}

function positiveId(value) {
  const number = Number(value);

  if (!Number.isSafeInteger(number) || number < 1) {
    throw new RequestError(400, 'INVALID_ID');
  }

  return number;
}

function requestToPublic(row, viewerId) {
  const receiverId = row.listing_kind === 'offer'
    ? row.requester_id
    : row.owner_id;

  return {
    id: row.id,
    listingId: row.listing_id,
    listingTitle: row.listing_title,
    listingKind: row.listing_kind,
    unit: row.listing_unit,
    ownerId: row.owner_id,
    ownerName: row.owner_name,
    requesterId: row.requester_id,
    requesterName: row.requester_name,
    quantity: row.quantity,
    message: row.message,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    canReview:
      viewerId === row.owner_id && row.status === 'pending',
    canCancel:
      viewerId === row.requester_id &&
      ['pending', 'accepted'].includes(row.status),
    canComplete:
      viewerId === receiverId && row.status === 'accepted',
  };
}

const requestSelect = `
  SELECT
    r.*,
    l.title AS listing_title,
    l.kind AS listing_kind,
    l.unit AS listing_unit,
    l.owner_id,
    owner.name AS owner_name,
    requester.name AS requester_name
  FROM listing_requests r
  JOIN listings l ON l.id = r.listing_id
  JOIN users owner ON owner.id = l.owner_id
  JOIN users requester ON requester.id = r.requester_id
`;

async function listingRequestsApi(req, res, pathname) {
  if (!['GET', 'POST'].includes(req.method)) {
    return reply(res, 405, { error: 'METHOD_NOT_ALLOWED' });
  }

  const user = currentUser(req);

  if (!user) {
    throw new RequestError(401, 'SIGN_IN_REQUIRED');
  }

  if (req.method === 'GET') {
    if (pathname === '/api/requests/mine') {
      const rows = db.prepare(`
        ${requestSelect}
        WHERE r.requester_id = ? OR l.owner_id = ?
        ORDER BY r.id DESC
        LIMIT 200
      `).all(user.id, user.id);

      return reply(res, 200, {
        requests: rows.map(row => requestToPublic(row, user.id)),
      });
    }

    const url = new URL(req.url, 'http://localhost');
    const listingId = positiveId(url.searchParams.get('listingId'));
    const listing = db.prepare(
      'SELECT * FROM listings WHERE id = ?'
    ).get(listingId);

    if (!listing) {
      throw new RequestError(404, 'LISTING_NOT_FOUND');
    }

    // Owners see incoming requests; other users see only their own.
    const rows = listing.owner_id === user.id
      ? db.prepare(`
          ${requestSelect}
          WHERE r.listing_id = ?
          ORDER BY r.id DESC
          LIMIT 200
        `).all(listingId)
      : db.prepare(`
          ${requestSelect}
          WHERE r.listing_id = ? AND r.requester_id = ?
          ORDER BY r.id DESC
          LIMIT 200
        `).all(listingId, user.id);

    return reply(res, 200, {
      requests: rows.map(row => requestToPublic(row, user.id)),
    });
  }

  if (pathname !== '/api/requests') {
    throw new RequestError(405, 'METHOD_NOT_ALLOWED');
  }

  checkOrigin(req);
  rateLimit(req, 'listing-request');

  const data = await readJson(req);

  // No awaits inside the transaction: quantity checks and writes
  // happen together, including when several users send requests.
  db.exec('BEGIN IMMEDIATE');

  let requestId;

  try {
    if (data.action === 'create') {
      const listingId = positiveId(data.listingId);
      const quantity = data.quantity;

      if (
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 10000
      ) {
        throw new RequestError(400, 'INVALID_QUANTITY');
      }

      const message = data.message ?? '';

      if (typeof message !== 'string' || message.trim().length > 1000) {
        throw new RequestError(400, 'INVALID_MESSAGE');
      }

      const listing = db.prepare(
        'SELECT * FROM listings WHERE id = ?'
      ).get(listingId);

      if (!listing) {
        throw new RequestError(404, 'LISTING_NOT_FOUND');
      }

      if (listing.owner_id === user.id) {
        throw new RequestError(400, 'OWN_LISTING');
      }

      if (Date.parse(listing.available_until) <= Date.now()) {
        throw new RequestError(409, 'LISTING_EXPIRED');
      }

      if (
        listing.audience !== 'anyone' &&
        listing.audience !== user.account_type
      ) {
        throw new RequestError(403, 'AUDIENCE_NOT_ALLOWED');
      }

      const existing = db.prepare(`
        SELECT id FROM listing_requests
        WHERE listing_id = ? AND requester_id = ?
          AND status IN ('pending', 'accepted')
      `).get(listingId, user.id);

      if (existing) {
        throw new RequestError(409, 'REQUEST_ALREADY_EXISTS');
      }

      if (quantity > remainingForListing(listing)) {
        throw new RequestError(409, 'NOT_ENOUGH_AVAILABLE');
      }

      const now = Date.now();

      const result = db.prepare(`
        INSERT INTO listing_requests (
          listing_id, requester_id, quantity, message,
          status, created_at, updated_at
        )
        VALUES (?, ?, ?, ?, 'pending', ?, ?)
      `).run(
        listingId, user.id, quantity, message.trim(), now, now
      );

      requestId = Number(result.lastInsertRowid);
    } else {
      requestId = positiveId(data.requestId);

      const row = db.prepare(`
        ${requestSelect}
        WHERE r.id = ?
      `).get(requestId);

      if (!row) {
        throw new RequestError(404, 'REQUEST_NOT_FOUND');
      }

      let status;

      if (['accept', 'decline'].includes(data.action)) {
        if (row.owner_id !== user.id) {
          throw new RequestError(403, 'NOT_ALLOWED');
        }

        if (row.status !== 'pending') {
          throw new RequestError(409, 'REQUEST_STATE_CHANGED');
        }

        status = data.action === 'accept' ? 'accepted' : 'declined';

        if (status === 'accepted') {
          const listing = db.prepare(
            'SELECT * FROM listings WHERE id = ?'
          ).get(row.listing_id);

          if (Date.parse(listing.available_until) <= Date.now()) {
            throw new RequestError(409, 'LISTING_EXPIRED');
          }

          if (row.quantity > remainingForListing(listing)) {
            throw new RequestError(409, 'NOT_ENOUGH_AVAILABLE');
          }
        }
      } else if (data.action === 'cancel') {
        if (row.requester_id !== user.id) {
          throw new RequestError(403, 'NOT_ALLOWED');
        }

        if (!['pending', 'accepted'].includes(row.status)) {
          throw new RequestError(409, 'REQUEST_STATE_CHANGED');
        }

        status = 'cancelled';
      } else if (data.action === 'complete') {
        // On an offer, the requester receives the help.
        // On a request for help, the listing owner receives it.
        const receiverId = row.listing_kind === 'offer'
          ? row.requester_id
          : row.owner_id;

        if (receiverId !== user.id) {
          throw new RequestError(403, 'NOT_ALLOWED');
        }

        if (row.status !== 'accepted') {
          throw new RequestError(409, 'REQUEST_STATE_CHANGED');
        }

        status = 'completed';
      } else {
        throw new RequestError(400, 'INVALID_ACTION');
      }

      db.prepare(`
        UPDATE listing_requests
        SET status = ?, updated_at = ?
        WHERE id = ?
      `).run(status, Date.now(), requestId);
    }

    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }

  const updated = db.prepare(`
    ${requestSelect}
    WHERE r.id = ?
  `).get(requestId);

  return reply(res, data.action === 'create' ? 201 : 200, {
    request: requestToPublic(updated, user.id),
  });
}
function listingToPublic(row) {
  return {
    id: row.id,
    ownerId: row.owner_id,
    ownerName: row.owner_name,
    kind: row.kind,
    title: row.title,
    description: row.description,
    category: row.category,
    country: row.country,
    city: row.city,
    area: row.area,
    quantity: row.quantity,
    remainingQuantity: remainingForListing(row),
    unit: row.unit,
    audience: row.audience,
    availableFrom: row.available_from,
    availableUntil: row.available_until,
    handoff: row.handoff,
    foodDetails: row.food_details,
    createdAt: row.created_at,
  };
}

function listingText(data, key, minimum, maximum) {
  const value = data[key];

  if (
    typeof value !== 'string' ||
    value.trim().length < minimum ||
    value.trim().length > maximum
  ) {
    throw new RequestError(400, 'INVALID_LISTING');
  }

  return value.trim();
}

function listingChoice(data, key, choices) {
  if (!choices.includes(data[key])) {
    throw new RequestError(400, 'INVALID_LISTING');
  }

  return data[key];
}

async function communityApi(req, res, pathname) {
  const url = new URL(req.url, 'http://localhost');

  if (pathname === '/api/listings/mine') {
    if (req.method !== 'GET') {
      return reply(res, 405, { error: 'METHOD_NOT_ALLOWED' });
    }

    const user = currentUser(req);

    if (!user) {
      throw new RequestError(401, 'SIGN_IN_REQUIRED');
    }

    const rows = db.prepare(`
      SELECT listings.*, users.name AS owner_name
      FROM listings
      JOIN users ON users.id = listings.owner_id
      WHERE listings.owner_id = ?
      ORDER BY listings.id DESC
      LIMIT 100
    `).all(user.id);

    return reply(res, 200, {
      listings: rows.map(listingToPublic),
    });
  }

  if (req.method === 'GET') {
   const conditions = [
  'listings.available_until > ?',
  `listings.quantity > (
    SELECT COALESCE(SUM(r.quantity), 0)
    FROM listing_requests r
    WHERE r.listing_id = listings.id
      AND r.status IN ('accepted', 'completed')
  )`,
];
    const parameters = [new Date().toISOString()];

    for (const key of ['country', 'city']) {
      const value = (url.searchParams.get(key) || '').trim();

      if (value.length > 100) {
        throw new RequestError(400, 'INVALID_FILTER');
      }

      if (value) {
        conditions.push(`listings.${key} = ? COLLATE NOCASE`);
        parameters.push(value);
      }
    }

    const allowedFilters = {
      kind: ['offer', 'request'],
      category: ['food', 'essentials', 'volunteering', 'delivery'],
    };

    for (const [key, choices] of Object.entries(allowedFilters)) {
      const value = url.searchParams.get(key);

      if (value) {
        if (!choices.includes(value)) {
          throw new RequestError(400, 'INVALID_FILTER');
        }

        conditions.push(`listings.${key} = ?`);
        parameters.push(value);
      }
    }

    const search = (url.searchParams.get('search') || '').trim();

    if (search.length > 100) {
      throw new RequestError(400, 'INVALID_FILTER');
    }

    if (search) {
      conditions.push(`(
        instr(lower(listings.title), lower(?)) > 0
        OR instr(lower(listings.description), lower(?)) > 0
        OR instr(lower(listings.area), lower(?)) > 0
      )`);
      parameters.push(search, search, search);
    }

    const cursor = url.searchParams.get('cursor');

    if (cursor) {
      const cursorId = Number(cursor);

      if (!Number.isSafeInteger(cursorId) || cursorId < 1) {
        throw new RequestError(400, 'INVALID_FILTER');
      }

      conditions.push('listings.id < ?');
      parameters.push(cursorId);
    }

    const rows = db.prepare(`
      SELECT listings.*, users.name AS owner_name
      FROM listings
      JOIN users ON users.id = listings.owner_id
      WHERE ${conditions.join(' AND ')}
      ORDER BY listings.id DESC
      LIMIT 25
    `).all(...parameters);

    const hasMore = rows.length > 24;
    const page = rows.slice(0, 24);

    return reply(res, 200, {
      listings: page.map(listingToPublic),
      nextCursor: hasMore
        ? String(page[page.length - 1].id)
        : null,
    });
  }

  if (req.method !== 'POST') {
    return reply(res, 405, { error: 'METHOD_NOT_ALLOWED' });
  }

  checkOrigin(req);

  const user = currentUser(req);

  if (!user) {
    throw new RequestError(401, 'SIGN_IN_REQUIRED');
  }

  rateLimit(req, 'publish-listing');

  const data = await readJson(req);

  const kind = listingChoice(data, 'kind', ['offer', 'request']);
  const title = listingText(data, 'title', 5, 120);
  const description = listingText(data, 'description', 15, 2000);

  const category = listingChoice(data, 'category', [
    'food', 'essentials', 'volunteering', 'delivery',
  ]);

  const country = listingText(data, 'country', 1, 100);
  const city = listingText(data, 'city', 1, 100);
  const area = listingText(data, 'area', 0, 120);

  const quantity = data.quantity;

  if (
    !Number.isInteger(quantity) ||
    quantity < 1 ||
    quantity > 10000
  ) {
    throw new RequestError(400, 'INVALID_LISTING');
  }

  const unit = listingChoice(data, 'unit', [
    'meals', 'baskets', 'items', 'volunteers', 'deliveries',
  ]);

  const audience = listingChoice(data, 'audience', [
    'anyone', 'individual', 'charity',
  ]);

  const handoff = listingChoice(data, 'handoff', [
    'pickup',
    'owner_delivery',
    'volunteer_delivery',
    'not_applicable',
  ]);

  const fromText = listingText(data, 'availableFrom', 1, 40);
  const untilText = listingText(data, 'availableUntil', 1, 40);
  const from = new Date(fromText);
  const until = new Date(untilText);

  if (
    !Number.isFinite(from.getTime()) ||
    !Number.isFinite(until.getTime()) ||
    until.getTime() <= from.getTime() ||
    until.getTime() <= Date.now()
  ) {
    throw new RequestError(400, 'INVALID_DATES');
  }

  const foodDetails = category === 'food'
    ? listingText(data, 'foodDetails', 0, 1000)
    : '';

  const result = db.prepare(`
    INSERT INTO listings (
      owner_id, kind, title, description, category,
      country, city, area, quantity, unit, audience,
      available_from, available_until, handoff,
      food_details, created_at
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    user.id,
    kind,
    title,
    description,
    category,
    country,
    city,
    area,
    quantity,
    unit,
    audience,
    from.toISOString(),
    until.toISOString(),
    handoff,
    foodDetails,
    Date.now(),
  );

  const row = db.prepare(`
    SELECT listings.*, users.name AS owner_name
    FROM listings
    JOIN users ON users.id = listings.owner_id
    WHERE listings.id = ?
  `).get(Number(result.lastInsertRowid));

  return reply(res, 201, {
    listing: listingToPublic(row),
  });
}
const server = http.createServer(async (req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'DENY');

  try {
    const pathname = new URL(req.url, 'http://localhost').pathname;
    if (
  pathname === '/api/requests' ||
  pathname === '/api/requests/mine'
) {
  return await listingRequestsApi(req, res, pathname);
}
if (
  pathname === '/api/listings' ||
  pathname === '/api/listings/mine'
) {
  return await communityApi(req, res, pathname);
}

const communityFiles = {
  '/community.html': [
    './public/community.html',
    'text/html; charset=utf-8',
  ],
  '/community.css': [
    './public/community.css',
    'text/css; charset=utf-8',
  ],
  '/community.js': [
    './public/community.js',
    'text/javascript; charset=utf-8',
  ],
};

if (Object.hasOwn(communityFiles, pathname)) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return reply(res, 405, { error: 'METHOD_NOT_ALLOWED' });
  }

  const [filePath, contentType] = communityFiles[pathname];
  const content = await readFile(new URL(filePath, import.meta.url));

  res.writeHead(200, {
    'Content-Type': contentType,
    'Cache-Control': 'no-store',
  });

  return res.end(req.method === 'HEAD' ? undefined : content);
}
    if (pathname.startsWith('/api/')) {
            if (pathname === '/api/auth/avatar') {
        return await avatarRoute(req, res);
      }
      if (req.method === 'POST') checkOrigin(req);
      if (pathname === '/api/auth/account-type') {
  if (req.method !== 'POST') {
    return reply(res, 405, { error: 'METHOD_NOT_ALLOWED' });
  }

  const user = currentUser(req);

  if (!user) {
    throw new RequestError(401, 'SIGN_IN_REQUIRED');
  }

  rateLimit(req, 'change-account-type');

  const data = await readJson(req);

  if (!['individual', 'charity', 'restaurant'].includes(data.accountType)) {
    throw new RequestError(400, 'INVALID_ACCOUNT_TYPE');
  }

  db.prepare(`
    UPDATE users
    SET account_type = ?
    WHERE id = ?
  `).run(data.accountType, user.id);

  const updatedUser = db.prepare(
    'SELECT * FROM users WHERE id = ?'
  ).get(user.id);

  return reply(res, 200, {
    user: publicUser(updatedUser),
  });
}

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