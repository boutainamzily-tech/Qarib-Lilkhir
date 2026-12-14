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
  ['/volunteers.mp4', ['volunteers.mp4', 'video/mp4']],
  ['/volunteers-poster.jpg', ['volunteers-poster.jpg', 'image/jpeg']],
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

// Volunteer deliveries: one task per accepted response.
db.exec(`
  CREATE TABLE IF NOT EXISTS deliveries (
    id INTEGER PRIMARY KEY,
    request_id INTEGER NOT NULL UNIQUE REFERENCES listing_requests(id),
    country TEXT NOT NULL,
    city TEXT NOT NULL,
    pickup_area TEXT NOT NULL,
    dropoff_area TEXT NOT NULL,
    pickup_address TEXT NOT NULL DEFAULT '',
    dropoff_address TEXT NOT NULL DEFAULT '',
    pickup_contact TEXT NOT NULL DEFAULT '',
    dropoff_contact TEXT NOT NULL DEFAULT '',
    available_from TEXT NOT NULL,
    available_until TEXT NOT NULL,
    courier_id INTEGER REFERENCES users(id),
    status TEXT NOT NULL CHECK(status IN (
      'draft', 'open', 'assigned', 'picked_up', 'delivered',
      'completed', 'cancelled'
    )),
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS delivery_applications (
    id INTEGER PRIMARY KEY,
    delivery_id INTEGER NOT NULL REFERENCES deliveries(id),
    courier_id INTEGER NOT NULL REFERENCES users(id),
    status TEXT NOT NULL CHECK(status IN (
      'pending', 'approved', 'declined', 'withdrawn'
    )),
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL,
    UNIQUE(delivery_id, courier_id)
  );
  CREATE INDEX IF NOT EXISTS delivery_location_index
    ON deliveries(status, country, city, id);
  CREATE INDEX IF NOT EXISTS delivery_courier_index
    ON deliveries(courier_id, id);
`);

function deliveryForRequest(requestId) {
  return db.prepare('SELECT * FROM deliveries WHERE request_id = ?')
    .get(requestId);
}

function deliveryHasStarted(delivery) {
  return Boolean(delivery && ['picked_up', 'delivered', 'completed']
    .includes(delivery.status));
}

function deliveryBlocksReceipt(delivery) {
  return Boolean(delivery && !['cancelled', 'delivered', 'completed']
    .includes(delivery.status));
}

const deliverySelect = `
  SELECT d.*, r.requester_id, r.status AS request_status,
    r.quantity, l.owner_id, l.kind AS listing_kind,
    l.title AS listing_title, l.unit, l.handoff,
    courier.name AS courier_name
  FROM deliveries d
  JOIN listing_requests r ON r.id = d.request_id
  JOIN listings l ON l.id = r.listing_id
  LEFT JOIN users courier ON courier.id = d.courier_id
`;

function deliveryToPublic(row, user) {
  const participant = [row.owner_id, row.requester_id].includes(user.id);
  const assigned = row.courier_id === user.id && row.status !== 'cancelled';
  const giverId = row.listing_kind === 'offer'
    ? row.owner_id : row.requester_id;
  const receiverId = row.listing_kind === 'offer'
    ? row.requester_id : row.owner_id;
  const application = db.prepare(`
    SELECT id, status FROM delivery_applications
    WHERE delivery_id = ? AND courier_id = ?
  `).get(row.id, user.id);
  const accepting = row.status === 'open' &&
    row.request_status === 'accepted' &&
    Date.parse(row.available_until) > Date.now();

  const result = {
    id: row.id,
    status: row.status,
    listingTitle: row.listing_title,
    quantity: row.quantity,
    unit: row.unit,
    country: row.country,
    city: row.city,
    pickupArea: row.pickup_area,
    dropoffArea: row.dropoff_area,
    availableFrom: row.available_from,
    availableUntil: row.available_until,
    myApplication: application || null,
    canApply: Boolean(user.courier) && !participant && accepting &&
      (!application || application.status === 'withdrawn'),
    canWithdraw: application?.status === 'pending',
    canReview: row.owner_id === user.id && accepting,
    canEditDetails: participant && ['draft', 'open'].includes(row.status) &&
      row.request_status === 'accepted',
    canCancel: participant && ['draft', 'open', 'assigned'].includes(row.status),
    canReopen: row.owner_id === user.id && row.status === 'cancelled' &&
      row.request_status === 'accepted' &&
      Date.parse(row.available_until) > Date.now(),
    canRelease: assigned && row.status === 'assigned',
    canPickUp: assigned && row.status === 'assigned' &&
      row.request_status === 'accepted' &&
      Date.parse(row.available_from) <= Date.now() &&
      Date.parse(row.available_until) > Date.now(),
    canMarkDelivered: assigned && row.status === 'picked_up',
    canConfirmReceipt: user.id === receiverId && row.status === 'delivered' &&
      row.request_status === 'accepted',
  };

  // No addresses, contacts, beneficiary names or request messages in the feed.
  if (participant || assigned) {
    Object.assign(result, {
      requestId: row.request_id,
      ownerId: row.owner_id,
      giverId,
      receiverId,
      courierId: row.status === 'cancelled' ? null : row.courier_id,
      courierName: row.status === 'cancelled' ? null : row.courier_name,
      pickupReady: Boolean(row.pickup_address),
      dropoffReady: Boolean(row.dropoff_address),
      pickupAddress: row.pickup_address,
      dropoffAddress: row.dropoff_address,
      pickupContact: row.pickup_contact,
      dropoffContact: row.dropoff_contact,
      myDetailsSide: user.id === giverId ? 'pickup' :
        user.id === receiverId ? 'dropoff' : null,
    });
  }

  if (row.owner_id === user.id) {
    result.applications = db.prepare(`
      SELECT a.id, a.courier_id AS courierId, u.name AS courierName,
        a.status, a.created_at AS createdAt
      FROM delivery_applications a
      JOIN users u ON u.id = a.courier_id
      WHERE a.delivery_id = ?
      ORDER BY a.id DESC
    `).all(row.id);
  }

  return result;
}

async function deliveriesApi(req, res, pathname) {
  const user = currentUser(req);
  if (!user) throw new RequestError(401, 'SIGN_IN_REQUIRED');

  if (pathname === '/api/auth/volunteering') {
    if (req.method !== 'POST') {
      throw new RequestError(405, 'METHOD_NOT_ALLOWED');
    }
    checkOrigin(req);
    rateLimit(req, 'volunteering-settings');
    const data = await readJson(req);
    if (typeof data.courier !== 'boolean' ||
        typeof data.volunteer !== 'boolean') {
      throw new RequestError(400, 'INVALID_VOLUNTEERING');
    }
    db.prepare('UPDATE users SET volunteer = ?, courier = ? WHERE id = ?')
      .run(Number(data.volunteer), Number(data.courier), user.id);
    return reply(res, 200, {
      user: publicUser(db.prepare('SELECT * FROM users WHERE id = ?').get(user.id)),
    });
  }

  if (req.method === 'GET') {
    if (pathname === '/api/deliveries/mine') {
      const rows = db.prepare(`
        ${deliverySelect}
        WHERE l.owner_id = ? OR r.requester_id = ? OR d.courier_id = ?
          OR EXISTS (
            SELECT 1 FROM delivery_applications a
            WHERE a.delivery_id = d.id AND a.courier_id = ?
          )
        ORDER BY d.id DESC LIMIT 200
      `).all(user.id, user.id, user.id, user.id);
      return reply(res, 200, {
        deliveries: rows.map(row => deliveryToPublic(row, user)),
      });
    }

    if (!user.courier) throw new RequestError(403, 'COURIER_REQUIRED');
    const url = new URL(req.url, 'http://localhost');
    const conditions = [
      "d.status = 'open'", "r.status = 'accepted'",
      'd.available_until > ?', 'l.owner_id != ?', 'r.requester_id != ?',
    ];
    const values = [new Date().toISOString(), user.id, user.id];
    for (const [key, column] of [['country', 'd.country'], ['city', 'd.city']]) {
      const value = (url.searchParams.get(key) || '').trim();
      if (value.length > 100) throw new RequestError(400, 'INVALID_FILTER');
      if (value) {
        conditions.push(`${column} = ? COLLATE NOCASE`);
        values.push(value);
      }
    }
    const cursor = url.searchParams.get('cursor');
    if (cursor) {
      conditions.push('d.id < ?');
      values.push(positiveId(cursor));
    }
    const rows = db.prepare(`
      ${deliverySelect} WHERE ${(conditions.length ? conditions.join(' AND ') : '1 = 1')}
      ORDER BY d.id DESC LIMIT 25
    `).all(...values);
    const page = rows.slice(0, 24);
    return reply(res, 200, {
      deliveries: page.map(row => deliveryToPublic(row, user)),
      nextCursor: rows.length > 24 ? String(page.at(-1).id) : null,
    });
  }

  if (req.method !== 'POST' || pathname !== '/api/deliveries') {
    throw new RequestError(405, 'METHOD_NOT_ALLOWED');
  }
  checkOrigin(req);
  rateLimit(req, 'delivery-action');
  const data = await readJson(req);
  let deliveryId;

  let notificationBefore;
  let notificationApplications = [];
  db.exec('BEGIN IMMEDIATE');
  try {
    if (data.action === 'create') {
      const requestId = positiveId(data.requestId);
      const response = db.prepare(`
        SELECT r.*, l.owner_id, l.kind, l.handoff, l.available_until,
          l.category
        FROM listing_requests r JOIN listings l ON l.id = r.listing_id
        WHERE r.id = ?
      `).get(requestId);
      if (!response) throw new RequestError(404, 'REQUEST_NOT_FOUND');
      if (response.owner_id !== user.id) throw new RequestError(403, 'NOT_ALLOWED');
      if (response.status !== 'accepted') {
        throw new RequestError(409, 'REQUEST_STATE_CHANGED');
      }
      if (response.handoff !== 'volunteer_delivery' ||
          !['food', 'essentials'].includes(response.category)) {
        throw new RequestError(400, 'DELIVERY_NOT_APPLICABLE');
      }
      if (deliveryForRequest(requestId)) {
        throw new RequestError(409, 'DELIVERY_ALREADY_EXISTS');
      }
      const from = new Date(listingText(data, 'availableFrom', 1, 40));
      const until = new Date(listingText(data, 'availableUntil', 1, 40));
      if (!Number.isFinite(from.getTime()) || !Number.isFinite(until.getTime()) ||
          until <= from || until.getTime() <= Date.now() ||
          until.getTime() > Date.parse(response.available_until)) {
        throw new RequestError(400, 'INVALID_DATES');
      }
      const now = Date.now();
      const result = db.prepare(`
        INSERT INTO deliveries (
          request_id, country, city, pickup_area, dropoff_area,
          available_from, available_until, status, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, 'draft', ?, ?)
      `).run(requestId,
        listingText(data, 'country', 1, 100),
        listingText(data, 'city', 1, 100),
        response.kind === 'offer' ? listingText(data, 'pickupArea', 1, 120) : '',
        response.kind === 'request' ? listingText(data, 'dropoffArea', 1, 120) : '',
        from.toISOString(), until.toISOString(), now, now);
      deliveryId = Number(result.lastInsertRowid);
    } else {
      deliveryId = positiveId(data.deliveryId);
      const task = db.prepare(`${deliverySelect} WHERE d.id = ?`).get(deliveryId);
      notificationBefore = task;
      notificationApplications = db.prepare("SELECT * FROM delivery_applications WHERE delivery_id = ? AND status = 'pending'").all(deliveryId);
      if (!task) throw new RequestError(404, 'DELIVERY_NOT_FOUND');
      const participant = [task.owner_id, task.requester_id].includes(user.id);
      const assigned = task.courier_id === user.id;
      const giverId = task.listing_kind === 'offer' ? task.owner_id : task.requester_id;
      const receiverId = task.listing_kind === 'offer' ? task.requester_id : task.owner_id;
      const active = task.request_status === 'accepted';
      const expired = Date.parse(task.available_until) <= Date.now();
      const requireState = states => {
        if (!states.includes(task.status) || !active) {
          throw new RequestError(409, 'DELIVERY_STATE_CHANGED');
        }
      };
      const now = Date.now();

      if (data.action === 'details') {
        if (!participant) throw new RequestError(403, 'NOT_ALLOWED');
        requireState(['draft', 'open']);
        if (expired) throw new RequestError(409, 'DELIVERY_EXPIRED');
        const area = listingText(data, user.id === giverId ? 'pickupArea' : 'dropoffArea', 1, 120);
        const address = listingText(data, 'address', 5, 500);
        const contact = listingText({ contact: data.contact ?? '' }, 'contact', 0, 200);
        if (user.id === giverId) {
          db.prepare(`UPDATE deliveries SET pickup_area = ?, pickup_address = ?, pickup_contact = ?,
            updated_at = ? WHERE id = ?`).run(area, address, contact, now, deliveryId);
        } else {
          db.prepare(`UPDATE deliveries SET dropoff_area = ?, dropoff_address = ?, dropoff_contact = ?,
            updated_at = ? WHERE id = ?`).run(area, address, contact, now, deliveryId);
        }
        db.prepare(`UPDATE deliveries SET status = CASE
          WHEN pickup_area != '' AND dropoff_area != ''
            AND pickup_address != '' AND dropoff_address != '' THEN 'open'
          ELSE 'draft' END WHERE id = ?`).run(deliveryId);
      } else if (data.action === 'apply') {
        if (!user.courier) throw new RequestError(403, 'COURIER_REQUIRED');
        if (participant) throw new RequestError(403, 'OWN_DELIVERY');
        requireState(['open']);
        if (expired) throw new RequestError(409, 'DELIVERY_EXPIRED');
        const previous = db.prepare(`SELECT * FROM delivery_applications
          WHERE delivery_id = ? AND courier_id = ?`).get(deliveryId, user.id);
        if (previous && previous.status !== 'withdrawn') {
          throw new RequestError(409, 'APPLICATION_ALREADY_EXISTS');
        }
        if (previous) {
          db.prepare(`UPDATE delivery_applications SET status = 'pending',
            updated_at = ? WHERE id = ?`).run(now, previous.id);
        } else {
          db.prepare(`INSERT INTO delivery_applications
            (delivery_id, courier_id, status, created_at, updated_at)
            VALUES (?, ?, 'pending', ?, ?)`).run(deliveryId, user.id, now, now);
        }
      } else if (data.action === 'withdraw') {
        const result = db.prepare(`UPDATE delivery_applications
          SET status = 'withdrawn', updated_at = ?
          WHERE delivery_id = ? AND courier_id = ? AND status = 'pending'`)
          .run(now, deliveryId, user.id);
        if (!result.changes) throw new RequestError(409, 'DELIVERY_STATE_CHANGED');
      } else if (['approve', 'decline'].includes(data.action)) {
        if (task.owner_id !== user.id) throw new RequestError(403, 'NOT_ALLOWED');
        requireState(['open']);
        if (expired) throw new RequestError(409, 'DELIVERY_EXPIRED');
        const application = db.prepare(`SELECT a.*, u.courier AS courier_enabled
          FROM delivery_applications a JOIN users u ON u.id = a.courier_id
          WHERE a.id = ? AND a.delivery_id = ? AND a.status = 'pending'`)
          .get(positiveId(data.applicationId), deliveryId);
        if (!application) throw new RequestError(409, 'DELIVERY_STATE_CHANGED');
        if (data.action === 'approve') {
          if (!application.courier_enabled) throw new RequestError(409, 'COURIER_UNAVAILABLE');
          db.prepare(`UPDATE deliveries SET status = 'assigned', courier_id = ?,
            updated_at = ? WHERE id = ?`).run(application.courier_id, now, deliveryId);
          db.prepare(`UPDATE delivery_applications SET status = 'declined', updated_at = ?
            WHERE delivery_id = ? AND status = 'pending'`).run(now, deliveryId);
          db.prepare(`UPDATE delivery_applications SET status = 'approved',
            updated_at = ? WHERE id = ?`).run(now, application.id);
        } else {
          db.prepare(`UPDATE delivery_applications SET status = 'declined',
            updated_at = ? WHERE id = ?`).run(now, application.id);
        }
      } else if (data.action === 'release') {
        if (!assigned) throw new RequestError(403, 'NOT_ALLOWED');
        requireState(['assigned']);
        db.prepare(`UPDATE deliveries SET status = 'open', courier_id = NULL,
          updated_at = ? WHERE id = ?`).run(now, deliveryId);
        db.prepare(`UPDATE delivery_applications SET status = 'withdrawn', updated_at = ?
          WHERE delivery_id = ? AND status = 'approved'`).run(now, deliveryId);
      } else if (data.action === 'cancel') {
        if (!participant) throw new RequestError(403, 'NOT_ALLOWED');
        requireState(['draft', 'open', 'assigned']);
        cancelDeliveryForRequest(task.request_id);
      } else if (data.action === 'reopen') {
        if (task.owner_id !== user.id) throw new RequestError(403, 'NOT_ALLOWED');
        requireState(['cancelled']);
        if (expired) throw new RequestError(409, 'DELIVERY_EXPIRED');
        db.prepare(`UPDATE deliveries SET courier_id = NULL, status = CASE
          WHEN pickup_area != '' AND dropoff_area != ''
            AND pickup_address != '' AND dropoff_address != '' THEN 'open'
          ELSE 'draft' END, updated_at = ? WHERE id = ?`).run(now, deliveryId);
      } else if (['pickup', 'deliver'].includes(data.action)) {
        if (!assigned) throw new RequestError(403, 'NOT_ALLOWED');
        requireState(data.action === 'pickup' ? ['assigned'] : ['picked_up']);
        if (data.action === 'pickup' &&
            (expired || Date.parse(task.available_from) > now)) {
          throw new RequestError(409, 'OUTSIDE_PICKUP_WINDOW');
        }
        db.prepare('UPDATE deliveries SET status = ?, updated_at = ? WHERE id = ?')
          .run(data.action === 'pickup' ? 'picked_up' : 'delivered', now, deliveryId);
      } else if (data.action === 'confirm') {
        if (user.id !== receiverId) throw new RequestError(403, 'NOT_ALLOWED');
        requireState(['delivered']);
        db.prepare(`UPDATE deliveries SET status = 'completed', updated_at = ?
          WHERE id = ?`).run(now, deliveryId);
        db.prepare(`UPDATE listing_requests SET status = 'completed', updated_at = ?
          WHERE id = ?`).run(now, task.request_id);
      } else {
        throw new RequestError(400, 'INVALID_ACTION');
      }
    }
    notifyDeliveryAction(data,deliveryId,user,notificationBefore,notificationApplications);
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }

  const updated = db.prepare(`${deliverySelect} WHERE d.id = ?`).get(deliveryId);
  return reply(res, data.action === 'create' ? 201 : 200, {
    delivery: deliveryToPublic(updated, user),
  });
}

function cancelDeliveryForRequest(requestId) {
  const task = deliveryForRequest(requestId);
  if (!task || task.status === 'cancelled') return;
  if (deliveryHasStarted(task)) throw new RequestError(409, 'DELIVERY_ALREADY_STARTED');
  const now = Date.now();
  db.prepare(`UPDATE deliveries SET status = 'cancelled', courier_id = NULL,
    updated_at = ? WHERE id = ?`).run(now, task.id);
  db.prepare(`UPDATE delivery_applications SET status = 'withdrawn', updated_at = ?
    WHERE delivery_id = ? AND status IN ('pending', 'approved')`).run(now, task.id);
}


// Preserve existing listings when adding management fields.
const listingColumns = db.prepare('PRAGMA table_info(listings)').all();
if (!listingColumns.some(column => column.name === 'closed')) {
  db.exec('ALTER TABLE listings ADD COLUMN closed INTEGER NOT NULL DEFAULT 0');
}
if (!listingColumns.some(column => column.name === 'revision')) {
  db.exec('ALTER TABLE listings ADD COLUMN revision INTEGER NOT NULL DEFAULT 1');
}

function listingHasCommitments(listingId) {
  return Boolean(db.prepare(`SELECT 1 FROM listing_requests
    WHERE listing_id = ? AND status IN ('pending', 'accepted', 'completed')
    LIMIT 1`).get(listingId));
}

function managedListing(row) {
  return {
    ...listingToPublic(row),
    management: {
      detailsLocked: listingHasCommitments(row.id),
      minimumQuantity: db.prepare(`SELECT COALESCE(SUM(quantity), 0) AS total
        FROM listing_requests WHERE listing_id = ?
        AND status IN ('accepted', 'completed')`).get(row.id).total,
    },
  };
}

async function manageListing(req, res) {
  if (req.method !== 'POST') throw new RequestError(405, 'METHOD_NOT_ALLOWED');
  checkOrigin(req);
  const user = currentUser(req);
  if (!user) throw new RequestError(401, 'SIGN_IN_REQUIRED');
  rateLimit(req, 'manage-listing');
  const data = await readJson(req);
  const id = positiveId(data.listingId);
  const revision = positiveId(data.revision);

  db.exec('BEGIN IMMEDIATE');
  try {
    const old = db.prepare('SELECT * FROM listings WHERE id = ?').get(id);
    if (!old) throw new RequestError(404, 'LISTING_NOT_FOUND');
    if (old.owner_id !== user.id) throw new RequestError(403, 'NOT_ALLOWED');
    if (old.revision !== revision) throw new RequestError(409, 'LISTING_CHANGED');

    if (data.action === 'close') {
      for (const pending of db.prepare("SELECT id, requester_id FROM listing_requests WHERE listing_id = ? AND status = 'pending'").all(id)) {
        notifyAccounts([pending.requester_id],user,'post_closed',{id:pending.id,listing_title:old.title});
      }
      db.prepare('UPDATE listings SET closed = 1, revision = revision + 1 WHERE id = ?').run(id);
      // Accepted help and its delivery remain valid; pending responses end.
      db.prepare(`UPDATE listing_requests SET status = 'declined', updated_at = ?
        WHERE listing_id = ? AND status = 'pending'`).run(Date.now(), id);
    } else if (data.action === 'reopen') {
      if (Date.parse(old.available_until) <= Date.now()) {
        throw new RequestError(409, 'LISTING_EXPIRED');
      }
      if (remainingForListing(old) < 1) {
        throw new RequestError(409, 'NO_QUANTITY_AVAILABLE');
      }
      db.prepare('UPDATE listings SET closed = 0, revision = revision + 1 WHERE id = ?').run(id);
    } else if (data.action === 'edit') {
      const fields = {
        kind: listingChoice(data, 'kind', ['offer', 'request']),
        title: listingText(data, 'title', 5, 120),
        description: listingText(data, 'description', 15, 2000),
        category: listingChoice(data, 'category', ['food', 'essentials', 'volunteering', 'delivery']),
        country: listingText(data, 'country', 1, 100),
        city: listingText(data, 'city', 1, 100),
        area: listingText(data, 'area', 0, 120),
        unit: listingChoice(data, 'unit', ['meals', 'baskets', 'items', 'volunteers', 'deliveries']),
        audience: listingChoice(data, 'audience', ['anyone', 'individual', 'charity']),
        handoff: listingChoice(data, 'handoff', ['pickup', 'owner_delivery', 'volunteer_delivery', 'not_applicable']),
      };
      fields.food_details = fields.category === 'food'
        ? listingText(data, 'foodDetails', 0, 1000) : '';
      const from = new Date(listingText(data, 'availableFrom', 1, 40));
      const until = new Date(listingText(data, 'availableUntil', 1, 40));
      if (!Number.isFinite(from.getTime()) || !Number.isFinite(until.getTime()) ||
          until <= from || until.getTime() <= Date.now()) {
        throw new RequestError(400, 'INVALID_DATES');
      }
      fields.available_from = from.toISOString();
      fields.available_until = until.toISOString();
      const quantity = data.quantity;
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10000) {
        throw new RequestError(400, 'INVALID_QUANTITY');
      }
      const committed = db.prepare(`SELECT COALESCE(SUM(quantity), 0) AS total
        FROM listing_requests WHERE listing_id = ?
        AND status IN ('accepted', 'completed')`).get(id).total;
      if (quantity < committed) throw new RequestError(409, 'QUANTITY_BELOW_COMMITTED');

      if (listingHasCommitments(id)) {
        // Keep the agreement intact. The owner may raise the total quantity
        // and extend availability, but must publish a new post for other changes.
        for (const [key, value] of Object.entries(fields)) {
          if (key !== 'available_until' && value !== old[key]) {
            throw new RequestError(409, 'LISTING_DETAILS_LOCKED');
          }
        }
        if (until.getTime() < Date.parse(old.available_until)) {
          throw new RequestError(409, 'LISTING_DETAILS_LOCKED');
        }
      }

      fields.quantity = quantity;
      const columns = Object.keys(fields);
      db.prepare(`UPDATE listings SET ${columns.map(key => `${key} = ?`).join(', ')},
        revision = revision + 1 WHERE id = ?`).run(...Object.values(fields), id);
    } else {
      throw new RequestError(400, 'INVALID_ACTION');
    }
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }

  const updated = db.prepare(`SELECT listings.*, users.name AS owner_name
    FROM listings JOIN users ON users.id = listings.owner_id
    WHERE listings.id = ?`).get(id);
  return reply(res, 200, { listing: managedListing(updated) });
}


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
  const delivery = deliveryForRequest(row.id);
  const receiverId = row.listing_kind === 'offer'
    ? row.requester_id
    : row.owner_id;

  return {
    id: row.id,
    listingId: row.listing_id,
    listingTitle: row.listing_title,
    listingKind: row.listing_kind,
    unit: row.listing_unit,
    handoff: row.listing_handoff,
    delivery: delivery ? { id: delivery.id, status: delivery.status } : null,
    canCreateDelivery: viewerId === row.owner_id && row.status === 'accepted' &&
      row.listing_handoff === 'volunteer_delivery' &&
      ['food', 'essentials'].includes(row.listing_category) && !delivery,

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
      viewerId === row.owner_id && row.status === 'pending' && !row.listing_closed,
    canCancel:
      viewerId === row.requester_id &&
      ['pending', 'accepted'].includes(row.status) && !deliveryHasStarted(delivery),
    canComplete:
      viewerId === receiverId && row.status === 'accepted' && !deliveryBlocksReceipt(delivery),
  };
}

const requestSelect = `
  SELECT
    r.*,
    l.title AS listing_title,
    l.kind AS listing_kind,
    l.unit AS listing_unit,
    l.handoff AS listing_handoff,
    l.closed AS listing_closed,
    l.category AS listing_category,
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
  let notificationPreviousDelivery;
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

      if (listing.closed) throw new RequestError(409, 'LISTING_CLOSED');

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

      notificationPreviousDelivery = deliveryForRequest(row.id);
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

          if (listing.closed) throw new RequestError(409, 'LISTING_CLOSED');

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

        cancelDeliveryForRequest(row.id);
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

        const delivery = deliveryForRequest(row.id);
        if (deliveryBlocksReceipt(delivery)) {
          throw new RequestError(409, 'DELIVERY_NOT_DELIVERED');
        }
        if (delivery?.status === 'delivered') {
          db.prepare(`UPDATE deliveries SET status = 'completed', updated_at = ?
            WHERE id = ?`).run(Date.now(), delivery.id);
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

    notifyRequestAction(data,requestId,user,notificationPreviousDelivery);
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
    closed: Boolean(row.closed),
    revision: row.revision,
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
      listings: rows.map(managedListing),
    });
  }

  if (req.method === 'GET') {
   const conditions = [
  'listings.available_until > ?',
  'listings.closed = 0',
  `listings.quantity > (
    SELECT COALESCE(SUM(r.quantity), 0)
    FROM listing_requests r
    WHERE r.listing_id = listings.id
      AND r.status IN ('accepted', 'completed')
  )`,
];
    const parameters = [new Date().toISOString()];
    const browse = url.searchParams.get('browse') === '1';
    const feedStatus = url.searchParams.get('status') || 'all';
    if (browse) {
      if (!['all','new','open','ended'].includes(feedStatus)) throw new RequestError(400,'INVALID_FILTER');
      if (feedStatus !== 'open') {
        conditions.length = 0;
        parameters.length = 0;
      }
      if (feedStatus === 'new') {
        conditions.push('listings.created_at >= ?');
        parameters.push(Date.now() - 86400000);
      }
      if (feedStatus === 'ended') {
        conditions.push(`(listings.closed = 1 OR listings.available_until <= ? OR listings.quantity <= (
          SELECT COALESCE(SUM(r.quantity),0) FROM listing_requests r WHERE r.listing_id = listings.id AND r.status IN ('accepted','completed')))`);
        parameters.push(new Date().toISOString());
      }
    }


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
      WHERE ${(conditions.length ? conditions.join(' AND ') : '1 = 1')}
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

// Account notifications: event snapshots contain no private contact details.
db.exec(`CREATE TABLE IF NOT EXISTS notifications (
  id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type TEXT NOT NULL, actor_name TEXT NOT NULL, listing_title TEXT NOT NULL,
  request_id INTEGER, delivery_id INTEGER, created_at INTEGER NOT NULL, read_at INTEGER
);
CREATE INDEX IF NOT EXISTS notifications_user_id ON notifications(user_id, id DESC);`);
function notifyAccounts(ids, actor, type, row) {
  for (const id of new Set(ids.filter(id => id && id !== actor.id))) {
    db.prepare(`INSERT INTO notifications
      (user_id,type,actor_name,listing_title,request_id,delivery_id,created_at)
      VALUES (?,?,?,?,?,?,?)`).run(id,type,actor.name,row.listing_title || '',
        row.request_id || row.id || null,row.delivery_id || null,Date.now());
  }
}
function notifyRequestAction(data, id, actor, previousDelivery) {
  const row = db.prepare(`${requestSelect} WHERE r.id = ?`).get(id);
  const types = {create:'request_received',accept:'request_accepted',decline:'request_declined',
    cancel:'request_cancelled',complete:'request_completed'};
  const recipients = data.action === 'create' ? [row.owner_id] :
    ['accept','decline'].includes(data.action) ? [row.requester_id] :
    [row.owner_id,row.requester_id,previousDelivery?.courier_id];
  notifyAccounts(recipients,actor,types[data.action], {...row,delivery_id:previousDelivery?.id});
}
function notifyDeliveryAction(data,id,actor,before,applications) {
  const row = db.prepare(`${deliverySelect} WHERE d.id = ?`).get(id);
  const payload = {...row,delivery_id:row.id};
  const parties = [row.owner_id,row.requester_id];
  const types = {create:'delivery_created',details:'delivery_details_updated',apply:'courier_applied',
    withdraw:'courier_withdrew',release:'courier_released',cancel:'delivery_cancelled',
    reopen:'delivery_reopened',pickup:'delivery_collected',deliver:'delivery_arrived',confirm:'delivery_completed'};
  if (['approve','decline'].includes(data.action)) {
    for (const app of applications) {
      if (data.action === 'approve' || app.id === Number(data.applicationId)) {
        notifyAccounts([app.courier_id],actor,
          data.action === 'approve' && app.id === Number(data.applicationId) ? 'courier_approved' : 'courier_declined',payload);
      }
    }
    if (data.action === 'approve') notifyAccounts(parties,actor,'courier_assigned',payload);
  } else {
    const recipients = ['apply','withdraw'].includes(data.action) ? [row.owner_id] :
      [...parties,...(['cancel','confirm'].includes(data.action) ? [before?.courier_id] : [])];
    notifyAccounts(recipients,actor,types[data.action],payload);
  }
}
async function notificationsApi(req,res) {
  const user = currentUser(req);
  if (!user) throw new RequestError(401,'SIGN_IN_REQUIRED');
  const count = () => db.prepare('SELECT COUNT(*) AS n FROM notifications WHERE user_id = ? AND read_at IS NULL').get(user.id).n;
  if (req.method === 'GET') {
    const params = new URL(req.url,'http://localhost').searchParams;
    const before = params.has('before') ? positiveId(params.get('before')) : Number.MAX_SAFE_INTEGER;
    const rows = db.prepare(`SELECT * FROM notifications WHERE user_id = ? AND id < ? ORDER BY id DESC LIMIT 21`).all(user.id,before);
    const more = rows.length > 20;
    const notifications = rows.slice(0,20).map(r => ({id:r.id,type:r.type,actorName:r.actor_name,
      listingTitle:r.listing_title,requestId:r.request_id,deliveryId:r.delivery_id,
      createdAt:r.created_at,readAt:r.read_at}));
    return reply(res,200,{notifications,unreadCount:count(),nextCursor:more ? notifications.at(-1).id : null});
  }
  if (req.method !== 'POST') throw new RequestError(405,'METHOD_NOT_ALLOWED');
  checkOrigin(req);
  const data = await readJson(req);
  if (data.action === 'read') {
    const id = positiveId(data.id);
    if (!db.prepare('SELECT id FROM notifications WHERE id = ? AND user_id = ?').get(id,user.id)) {
      throw new RequestError(404,'NOTIFICATION_NOT_FOUND');
    }
    db.prepare('UPDATE notifications SET read_at = COALESCE(read_at,?) WHERE id = ? AND user_id = ?').run(Date.now(),id,user.id);
  } else if (data.action === 'read_all') {
    const through = positiveId(data.throughId);
    db.prepare('UPDATE notifications SET read_at = ? WHERE user_id = ? AND id <= ? AND read_at IS NULL').run(Date.now(),user.id,through);
  } else throw new RequestError(400,'INVALID_ACTION');
  return reply(res,200,{ok:true,unreadCount:count()});
}

const server = http.createServer(async (req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'DENY');

  try {
    const pathname = new URL(req.url, 'http://localhost').pathname;
    if (pathname === '/api/notifications') return await notificationsApi(req,res);
    if (pathname === '/api/listings/manage') {
      return await manageListing(req, res);
    }
    if ([
      '/api/deliveries', '/api/deliveries/mine', '/api/auth/volunteering'
    ].includes(pathname)) {
      return await deliveriesApi(req, res, pathname);
    }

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

    if (pathname === '/volunteers.mp4') {
      const size = content.length;
      const headers = { 'Content-Type': 'video/mp4', 'Accept-Ranges': 'bytes', 'Cache-Control': 'public, max-age=3600' };
      if (req.headers.range) {
        const match = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
        let start = 0, end = size - 1;
        if (match && (match[1] || match[2])) {
          if (!match[1]) start = Math.max(0, size - Number(match[2]));
          else { start = Number(match[1]); if (match[2]) end = Math.min(end, Number(match[2])); }
        } else start = size;
        if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start >= size || start > end) {
          res.writeHead(416, { ...headers, 'Content-Range': `bytes */${size}` });
          return res.end();
        }
        res.writeHead(206, { ...headers, 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': end - start + 1 });
        return res.end(req.method === 'HEAD' ? undefined : content.subarray(start, end + 1));
      }
      res.writeHead(200, { ...headers, 'Content-Length': size });
      return res.end(req.method === 'HEAD' ? undefined : content);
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