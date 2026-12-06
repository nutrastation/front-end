export const ADMIN_SESSION_COOKIE = 'ns_admin_session';
export const ADMIN_IDLE_TIMEOUT_SECONDS = 10 * 60; // 10 minutes of inactivity

const PASSWORD_SALT = 'nutrastation-admin-v1';
const DEFAULT_PASSWORD_HASH =
  '1442c44dd990a5ec9fce1d70628c1f570ddcb587f26cef6c4cd95ad62363b18e';

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function getAdminId(): string {
  return (process.env.ADMIN_PORTAL_ID || 'nutraadmin').trim();
}

function getSigningSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    'ns-portal-session-signing-key-2026-nutrastation'
  );
}

function constantTimeEqualBytes(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

function constantTimeEqualString(a: string, b: string): boolean {
  return constantTimeEqualBytes(encoder.encode(a), encoder.encode(b));
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

function fromBase64Url(input: string): Uint8Array | null {
  try {
    const padded =
      input.replace(/-/g, '+').replace(/_/g, '/') +
      '='.repeat((4 - (input.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

async function sha256Hex(input: string): Promise<string> {
  const hashBuffer = await crypto.subtle.digest('SHA-256', encoder.encode(input));
  const hashBytes = new Uint8Array(hashBuffer);
  return Array.from(hashBytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function getHmacKey(): Promise<CryptoKey> {
  const secretHash = await crypto.subtle.digest(
    'SHA-256',
    encoder.encode(getSigningSecret())
  );
  return crypto.subtle.importKey(
    'raw',
    secretHash,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

export async function verifyAdminCredentials(
  adminId: string,
  password: string
): Promise<boolean> {
  const expectedId = getAdminId();
  const idMatch = constantTimeEqualString(adminId.trim(), expectedId);

  const envPassword = process.env.ADMIN_PORTAL_PASSWORD;
  let passwordMatch = false;

  if (envPassword) {
    const [inputHash, expectedHash] = await Promise.all([
      sha256Hex(`${PASSWORD_SALT}:${password}`),
      sha256Hex(`${PASSWORD_SALT}:${envPassword}`),
    ]);
    passwordMatch = constantTimeEqualString(inputHash, expectedHash);
  } else {
    const inputHash = await sha256Hex(`${PASSWORD_SALT}:${password}`);
    passwordMatch = constantTimeEqualString(inputHash, DEFAULT_PASSWORD_HASH);
  }

  return idMatch && passwordMatch;
}

export interface AdminSessionPayload {
  sub: string;
  iat: number;
  exp: number;
}

export function getSessionCookieOptions(isHttps: boolean) {
  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: process.env.NODE_ENV === 'production' && isHttps,
    path: '/',
    maxAge: ADMIN_IDLE_TIMEOUT_SECONDS,
  };
}

export async function createAdminSessionToken(
  adminId: string,
  ttlSeconds: number = ADMIN_IDLE_TIMEOUT_SECONDS
): Promise<string> {
  const now = Date.now();
  const payload: AdminSessionPayload = {
    sub: adminId,
    iat: now,
    exp: now + ttlSeconds * 1000,
  };
  const payloadBytes = encoder.encode(JSON.stringify(payload));
  const payloadB64 = toBase64Url(payloadBytes);

  const key = await getHmacKey();
  const signatureBuffer = await crypto.subtle.sign(
    'HMAC',
    key,
    encoder.encode(payloadB64)
  );
  const sigB64 = toBase64Url(new Uint8Array(signatureBuffer));
  return `${payloadB64}.${sigB64}`;
}

export async function verifyAdminSessionToken(
  token: string | undefined | null
): Promise<AdminSessionPayload | null> {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) return null;

  const sigBytes = fromBase64Url(sigB64);
  if (!sigBytes) return null;

  const key = await getHmacKey();
  const expectedSigBuffer = await crypto.subtle.sign(
    'HMAC',
    key,
    encoder.encode(payloadB64)
  );
  const expectedSigBytes = new Uint8Array(expectedSigBuffer);
  if (!constantTimeEqualBytes(sigBytes, expectedSigBytes)) {
    return null;
  }

  const payloadBytes = fromBase64Url(payloadB64);
  if (!payloadBytes) return null;

  try {
    const payload = JSON.parse(
      decoder.decode(payloadBytes)
    ) as AdminSessionPayload;
    if (
      !payload ||
      typeof payload.sub !== 'string' ||
      typeof payload.exp !== 'number'
    ) {
      return null;
    }
    if (payload.exp <= Date.now()) {
      return null;
    }
    if (!constantTimeEqualString(payload.sub, getAdminId())) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}
