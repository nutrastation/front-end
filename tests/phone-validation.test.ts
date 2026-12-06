import { checkoutFormSchema, isValidPhoneNumber } from '../lib/validators';

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ FAILED: ${message}`);
    process.exit(1);
  }
  console.log(`✅ PASSED: ${message}`);
}

console.log('--- RUNNING PHONE VALIDATION TESTS ---\n');

const validNumbers = [
  // Pakistani mobile formats
  '03001234567',
  '0300 1234567',
  '0300-1234567',
  '0300-123-4567',
  '0325 896 0036',
  '3001234567',
  '923001234567',
  '92 300 1234567',
  '+923001234567',
  '+92 300 1234567',
  '+92-300-1234567',
  '+92 (300) 123-4567',
  '+92 0300 1234567',
  '00923001234567',
  '0092 300 1234567',
  // Pakistani landline formats
  '02135831234',
  '042-35761234',
  '+92 51 1234567',
  // International formats
  '+1 555 234 5678',
  '+1 (415) 555-2671',
  '+44 7700 900077',
  '+971 50 123 4567',
  '00971501234567',
  '+966 55 123 4567',
  '+61 412 345 678',
  '+49 151 23456789',
];

for (const num of validNumbers) {
  assert(isValidPhoneNumber(num), `Accepts valid phone format: "${num}"`);

  const parsed = checkoutFormSchema.safeParse({
    phone: num,
    firstName: 'Ayesha',
    address: 'House 12, Street 4',
    city: 'Lahore',
  });
  assert(parsed.success, `checkoutFormSchema accepts: "${num}"`);
}

const invalidNumbers = [
  '',
  '123',
  '123456',
  '0000000000',
  'abc03001234567',
  'hello world',
  '+92 300 123456789012345',
];

for (const num of invalidNumbers) {
  assert(!isValidPhoneNumber(num), `Rejects invalid phone input: "${num}"`);
}

console.log('\n🎉 ALL PHONE VALIDATION TESTS PASSED!');
