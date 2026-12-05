import assert from 'node:assert/strict';
import test from 'node:test';
import jwt from 'jsonwebtoken';
import type { NextFunction, Request, Response } from 'express';

process.env.MONGODB_URI ??= 'mongodb://localhost:27017/mentora-test';
process.env.JWT_SECRET ??= 'test-secret-key';
process.env.GOOGLE_CLIENT_ID ??= 'test-client-id';

const { config } = await import('../src/config.js');
const { requireAuth } = await import('../src/middleware/auth.js');
const { User } = await import('../src/models/User.js');
const { signAuthToken, verifyAuthToken } = await import('../src/services/jwt.js');

function createMockRes() {
  const res: {
    statusCode: number;
    body: unknown;
    status: (code: number) => typeof res;
    json: (payload: unknown) => typeof res;
  } = {
    statusCode: 200,
    body: null,
    status(code: number) {
      this.statusCode = code;
      return this;
    },
    json(payload: unknown) {
      this.body = payload;
      return this;
    },
  };
  return res;
}

test('signAuthToken issues a verifiable token with configured expiry', () => {
  const token = signAuthToken('user-123', 'google-456');
  const payload = verifyAuthToken(token) as { sub: string; userId: string; iat: number; exp: number };
  assert.equal(payload.userId, 'user-123');
  assert.equal(payload.sub, 'google-456');
  assert.equal(payload.exp - payload.iat, 90 * 24 * 60 * 60);
});

test('requireAuth returns 401 for missing or blank Bearer token', async () => {
  const req = { headers: { authorization: 'Bearer   ' } } as Request;
  const res = createMockRes();
  let nextCalled = false;

  await requireAuth(req, res as unknown as Response, (() => {
    nextCalled = true;
  }) as NextFunction);

  assert.equal(nextCalled, false);
  assert.equal(res.statusCode, 401);
  assert.deepEqual(res.body, { error: 'Missing authorization token' });
});

test('requireAuth returns 401 with session-expired message for expired JWT', async () => {
  const expiredToken = jwt.sign({ sub: 'g1', userId: 'u1' }, config.jwtSecret, { expiresIn: -10 });
  const req = { headers: { authorization: `Bearer ${expiredToken}` } } as Request;
  const res = createMockRes();

  await requireAuth(req, res as unknown as Response, (() => undefined) as NextFunction);

  assert.equal(res.statusCode, 401);
  assert.deepEqual(res.body, { error: 'Session expired. Please sign in again.' });
});

test('requireAuth returns 401 for invalid JWT signature', async () => {
  const badToken = jwt.sign({ sub: 'g1', userId: 'u1' }, 'wrong-secret', { expiresIn: '1h' });
  const req = { headers: { authorization: `Bearer ${badToken}` } } as Request;
  const res = createMockRes();

  await requireAuth(req, res as unknown as Response, (() => undefined) as NextFunction);

  assert.equal(res.statusCode, 401);
  assert.deepEqual(res.body, { error: 'Invalid or expired token. Please sign in again.' });
});

test('requireAuth forwards database errors to next() instead of returning 401', async () => {
  const token = signAuthToken('user-123', 'google-456');
  const req = { headers: { authorization: `Bearer ${token}` } } as Request;
  const res = createMockRes();
  const dbError = new Error('DB unavailable');

  const originalFindById = User.findById.bind(User);
  User.findById = (() => Promise.reject(dbError)) as typeof User.findById;

  try {
    let forwardedError: unknown;
    await requireAuth(req, res as unknown as Response, ((err?: unknown) => {
      forwardedError = err;
    }) as NextFunction);

    assert.equal(forwardedError, dbError);
    assert.equal(res.statusCode, 200);
  } finally {
    User.findById = originalFindById;
  }
});

test('requireAuth attaches userId and user when token and user are valid', async () => {
  const token = signAuthToken('user-123', 'google-456');
  const req = { headers: { authorization: `Bearer ${token}` } } as Request & {
    userId?: string;
    user?: unknown;
  };
  const res = createMockRes();
  const fakeUser = { _id: { toString: () => 'user-123' }, googleId: 'google-456' };

  const originalFindById = User.findById.bind(User);
  User.findById = (() => Promise.resolve(fakeUser)) as typeof User.findById;

  try {
    let nextCalled = false;
    await requireAuth(req, res as unknown as Response, ((err?: unknown) => {
      if (!err) nextCalled = true;
    }) as NextFunction);

    assert.equal(nextCalled, true);
    assert.equal(req.userId, 'user-123');
    assert.equal(req.user, fakeUser);
  } finally {
    User.findById = originalFindById;
  }
});
