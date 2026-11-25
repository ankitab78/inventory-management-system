// jwt.js
// WHY this file exists and what it honestly is / isn't:
//
// A REAL JWT is issued by a server that holds a secret key, and the
// signature is what lets any party verify the token wasn't tampered with.
// This app has no server and no secret key that could be kept safe in the
// browser (anything shipped to the client is visible to the client) — so
// true cryptographic signing/verification is not possible here.
//
// What THIS file does instead: it builds a token in the correct structural
// SHAPE of a JWT — base64url(header) + "." + base64url(payload) + "." +
// base64url(signature) — using the same encoding real JWTs use, so the
// mechanics (header/payload/signature separation, expiry claim, decoding)
// are genuine and transferable knowledge. The "signature" segment here is a
// simple base64 hash-like string, NOT an HMAC/RSA signature, and must never
// be treated as tamper-proof. Swapping this file for a real backend that
// signs tokens with `jsonwebtoken` (Node) is exactly how this would become
// production-ready.

function base64UrlEncode(obj) {
  const json = JSON.stringify(obj);
  // btoa works on strings; escape to handle non-Latin1 characters safely.
  const base64 = btoa(unescape(encodeURIComponent(json)));
  return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlDecode(str) {
  const base64 = str.replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
  const json = decodeURIComponent(escape(atob(padded)));
  return JSON.parse(json);
}

// A lightweight non-cryptographic checksum standing in for a real signature —
// enough to detect accidental corruption, not malicious tampering.
function fakeSignature(headerEncoded, payloadEncoded) {
  const combined = `${headerEncoded}.${payloadEncoded}`;
  let hash = 0;
  for (let i = 0; i < combined.length; i += 1) {
    hash = (hash << 5) - hash + combined.charCodeAt(i);
    hash |= 0; // force 32-bit int
  }
  return btoa(String(hash)).replace(/=+$/, '');
}

const TOKEN_TTL_MS = 60 * 60 * 1000; // 1 hour session length

/**
 * Builds a mock JWT for the given user. Structurally a real JWT; not
 * cryptographically signed (see file header comment).
 */
export function createMockJWT(user) {
  const header = { alg: 'HS256-simulated', typ: 'JWT' };
  const now = Date.now();
  const payload = {
    sub: user.username,
    name: user.name,
    role: user.role,
    iat: now,
    exp: now + TOKEN_TTL_MS,
  };

  const headerEncoded = base64UrlEncode(header);
  const payloadEncoded = base64UrlEncode(payload);
  const signature = fakeSignature(headerEncoded, payloadEncoded);

  return `${headerEncoded}.${payloadEncoded}.${signature}`;
}

/**
 * Decodes a mock JWT and returns its payload, or null if the token is
 * malformed or expired. Does NOT cryptographically verify the signature
 * (there is nothing secure to verify against on the client).
 */
export function decodeMockJWT(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;

  try {
    const payload = base64UrlDecode(parts[1]);
    if (!payload.exp || Date.now() > payload.exp) {
      return null; // expired
    }
    return payload;
  } catch (err) {
    return null; // malformed token
  }
}
