import {
  ADMIN_IDLE_TIMEOUT_SECONDS,
  createAdminSessionToken,
  verifyAdminCredentials,
  verifyAdminSessionToken,
} from '../lib/admin-auth';

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ FAILED: ${message}`);
    process.exit(1);
  }
  console.log(`✅ PASSED: ${message}`);
}

async function run() {
  console.log('--- RUNNING ADMIN AUTH & IDLE TIMEOUT TESTS ---\n');

  assert(
    ADMIN_IDLE_TIMEOUT_SECONDS === 600,
    'Idle timeout should be strictly 600 seconds (10 minutes)'
  );

  assert(
    await verifyAdminCredentials('nutraadmin', 'P@ssword9243'),
    'Valid credentials should pass verification'
  );

  assert(
    !(await verifyAdminCredentials('nutraadmin', 'wrongpass')),
    'Wrong password should fail verification'
  );

  assert(
    !(await verifyAdminCredentials('wrongid', 'P@ssword9243')),
    'Wrong Admin ID should fail verification'
  );

  const validToken = await createAdminSessionToken('nutraadmin');
  const verifiedPayload = await verifyAdminSessionToken(validToken);
  assert(
    verifiedPayload !== null && verifiedPayload.sub === 'nutraadmin',
    'Freshly created 10-min token should verify cleanly'
  );
  assert(
    verifiedPayload !== null &&
      verifiedPayload.exp - verifiedPayload.iat === 600 * 1000,
    'Token expiration window should equal 10 minutes (600,000 ms)'
  );

  const expiredToken = await createAdminSessionToken('nutraadmin', -1);
  const expiredResult = await verifyAdminSessionToken(expiredToken);
  assert(
    expiredResult === null,
    'Expired (>10m idle) token must be rejected'
  );

  const tamperedToken = validToken.slice(0, -4) + 'XXXX';
  const tamperedResult = await verifyAdminSessionToken(tamperedToken);
  assert(
    tamperedResult === null,
    'Tampered token signature must be rejected'
  );

  console.log('\n🎉 ALL ADMIN AUTH & IDLE TIMEOUT TESTS PASSED!');
}

run();
