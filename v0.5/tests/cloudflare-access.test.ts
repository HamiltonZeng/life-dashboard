import test from 'node:test';
import assert from 'node:assert/strict';
import { generateKeyPairSync, sign } from 'node:crypto';
import { loadCloudflareAccess } from '../apps/api/src/cloudflare-access.ts';

const ISSUER = 'https://test-team.cloudflareaccess.com';
const AUD = 'a'.repeat(64);
const OWNER = 'owner@example.com';
const VIEWER = 'viewer@example.com';
const cfg = { LIFE_AUTH_MODE: 'cloudflare', LIFE_CF_ISSUER: ISSUER, LIFE_CF_AUD: AUD, LIFE_CF_OWNER_EMAIL: OWNER, LIFE_CF_VIEWER_EMAILS: VIEWER };
const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
const otherKey = generateKeyPairSync('rsa', { modulusLength: 2048 }).privateKey;
const jwk = { ...publicKey.export({ format: 'jwk' }), kid: 'key1', alg: 'RS256', use: 'sig' };
const enc = (p: unknown) => Buffer.from(JSON.stringify(p)).toString('base64url');
const token = (claims: Record<string, unknown> = {}, headers: Record<string, unknown> = {}, key = privateKey) => {
  const now = Math.floor(Date.now() / 1000);
  const body = enc({ alg: 'RS256', kid: jwk.kid, ...headers }) + '.' +
    enc({ iss: ISSUER, aud: [AUD], type: 'app', exp: now + 120, nbf: now - 1, email: OWNER, ...claims });
  return body + '.' + sign('RSA-SHA256', Buffer.from(body), key).toString('base64url');
};

test('local mode unchanged and invalid Cloudflare config fails at startup', () => {
  assert.equal(loadCloudflareAccess({}), null);
  assert.throws(() => loadCloudflareAccess({ ...cfg, LIFE_CF_AUD: '' }));
  assert.throws(() => loadCloudflareAccess({ ...cfg, LIFE_CF_ISSUER: 'https://example.com' }));
});

test('requires valid signed claims, distinguishes owner and viewer, caches signing keys', async () => {
  let requests = 0;
  const validate = loadCloudflareAccess(cfg, async (url, opts) => {
    assert.equal(url, ISSUER + '/cdn-cgi/access/certs');
    assert.equal(opts?.redirect, 'error');
    requests++;
    return Response.json({ keys: [jwk] });
  })!;
  const now = Math.floor(Date.now() / 1000);
  assert.equal(await validate(undefined), null);
  assert.equal(await validate(OWNER), null);
  assert.equal(await validate(token({ email: 'unknown@example.com' })), null);
  assert.equal(await validate(token({ exp: now - 1 })), null);
  assert.equal(await validate(token({ nbf: now + 60 })), null);
  assert.equal(await validate(token({ iss: 'https://wrong.cloudflareaccess.com' })), null);
  assert.equal(await validate(token({ aud: ['other-app'] })), null);
  assert.equal(await validate(token({ type: 'org' })), null);
  assert.equal(await validate(token({}, { alg: 'none' })), null);
  assert.equal(await validate(token({}, {}, otherKey)), null);
  assert.equal(await validate(token()), 'owner');
  assert.equal(await validate(token({ email: VIEWER.toUpperCase() })), 'viewer');
  assert.equal(requests, 1);
});

test('fails closed when signing keys are unavailable', async () => {
  const validate = loadCloudflareAccess(cfg, async () => new Response('', {status:503}))!;
  assert.equal(await validate(token()), null);
});
