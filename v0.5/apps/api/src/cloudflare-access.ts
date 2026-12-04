import { createPublicKey, verify, type KeyObject } from 'node:crypto';

type AccessRole = 'owner' | 'viewer';
type AccessVerifier = (assertion: unknown) => Promise<AccessRole | null>;
const emailPattern = /^[^@\s,]+@[^@\s,]+\.[^@\s,]+$/;
const encoded = /^[a-zA-Z0-9_-]+$/;

function object(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Expected object');
  return value as Record<string, unknown>;
}

export function loadCloudflareAccess(env: NodeJS.ProcessEnv = process.env, fetchKeys = fetch): AccessVerifier | null {
  const mode = env.LIFE_AUTH_MODE ?? 'local';
  if (mode === 'local') return null;
  if (mode !== 'cloudflare') throw new Error('Invalid LIFE_AUTH_MODE');
  const issuer = env.LIFE_CF_ISSUER ?? '';
  const audience = env.LIFE_CF_AUD ?? '';
  const owner = (env.LIFE_CF_OWNER_EMAIL ?? '').trim().toLowerCase();
  const viewers = new Set((env.LIFE_CF_VIEWER_EMAILS ?? '').split(',').map(v => v.trim().toLowerCase()).filter(Boolean));
  if (!/^https:\/\/[a-z0-9-]+\.cloudflareaccess\.com$/.test(issuer) || !/^[a-f0-9]{64}$/.test(audience)
    || !emailPattern.test(owner) || [...viewers].some(v => !emailPattern.test(v) || v === owner)) {
    throw new Error('Invalid Cloudflare Access configuration');
  }

  let cache = new Map<string, KeyObject>();
  let expires = 0;
  let nextRefresh = 0;
  let inFlight: Promise<void> | undefined;
  async function refresh() {
    if (inFlight) return inFlight;
    if (Date.now() < nextRefresh) return;
    nextRefresh = Date.now() + 15_000;
    inFlight = (async () => {
      const res = await fetchKeys(issuer + '/cdn-cgi/access/certs', { redirect: 'error', signal: AbortSignal.timeout(5_000) });
      if (!res.ok) throw new Error('Signing keys unavailable');
      const jwks = object(await res.json()).keys;
      if (!Array.isArray(jwks) || jwks.length > 32) throw new Error('Invalid signing keys');
      const fresh = new Map<string, KeyObject>();
      for (const item of jwks) {
        const k = object(item);
        if (typeof k.kid !== 'string' || k.kty !== 'RSA' || k.alg !== 'RS256' || k.use !== 'sig'
          || typeof k.n !== 'string' || typeof k.e !== 'string') continue;
        const key = createPublicKey({ key: { kty: 'RSA', n: k.n, e: k.e }, format: 'jwk' });
        if ((key.asymmetricKeyDetails?.modulusLength ?? 0) >= 2048) fresh.set(k.kid, key);
      }
      if (fresh.size === 0) throw new Error('No usable signing keys');
      cache = fresh;
      expires = Date.now() + 300_000;
    })().finally(() => { inFlight = undefined; });
    return inFlight;
  }

  return async (assertion) => {
    try {
      if (typeof assertion !== 'string' || assertion.length > 12_288) return null;
      const parts = assertion.split('.');
      if (parts.length !== 3 || parts.some(p => !encoded.test(p))) return null;
      const [h, p, s] = parts;
      const header = object(JSON.parse(Buffer.from(h, 'base64url').toString('utf8')));
      const claim = object(JSON.parse(Buffer.from(p, 'base64url').toString('utf8')));
      if (header.alg !== 'RS256' || typeof header.kid !== 'string' || !header.kid || header.kid.length > 200 || 'crit' in header) return null;
      const now = Math.floor(Date.now() / 1000);
      if (claim.iss !== issuer || !Array.isArray(claim.aud) || !claim.aud.includes(audience) || claim.type !== 'app'
        || typeof claim.exp !== 'number' || !Number.isSafeInteger(claim.exp) || claim.exp <= now
        || (claim.nbf !== undefined && (typeof claim.nbf !== 'number' || !Number.isSafeInteger(claim.nbf) || claim.nbf > now))
        || typeof claim.email !== 'string') return null;
      const email = claim.email.toLowerCase();
      const role = email === owner ? 'owner' : viewers.has(email) ? 'viewer' : null;
      if (!role) return null;
      if (Date.now() >= expires || !cache.has(header.kid)) await refresh();
      const key = Date.now() < expires ? cache.get(header.kid) : undefined;
      return key && verify('RSA-SHA256', Buffer.from(h + '.' + p), key, Buffer.from(s, 'base64url')) ? role : null;
    } catch {
      return null;
    }
  };
}
