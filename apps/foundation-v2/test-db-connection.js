import { db, testConnection } from '@hole-foundation/transparency-database/db';
import { jurisdictions } from '@hole-foundation/transparency-database/schema';
import { eq } from 'drizzle-orm';

console.log('🔍 Testing Neon database connection from foundation-v2...\n');

// Test 1: Basic connection
console.log('Test 1: Basic connection test');
const connectionOk = await testConnection();

if (!connectionOk) {
  console.error('\n❌ Connection failed. Check your .env file.');
  process.exit(1);
}

// Test 2: Query jurisdictions
console.log('\nTest 2: Fetching jurisdictions from Neon');
try {
  const allJurisdictions = await db
    .select({
      id: jurisdictions.id,
      name: jurisdictions.name,
      type: jurisdictions.type,
    })
    .from(jurisdictions)
    .limit(5);

  console.log(`✅ Found ${allJurisdictions.length} jurisdictions (showing first 5):`);
  allJurisdictions.forEach(j => {
    console.log(`   - ${j.name} (${j.type})`);
  });
} catch (error) {
  console.error('❌ Query failed:', error.message);
  process.exit(1);
}

// Test 3: Query Texas specifically
console.log('\nTest 3: Fetching Texas transparency data');
try {
  const texas = await db
    .select()
    .from(jurisdictions)
    .where(eq(jurisdictions.id, 'texas'))
    .limit(1);

  if (texas.length > 0) {
    console.log('✅ Texas data found:');
    console.log(`   Name: ${texas[0].name}`);
    console.log(`   Statute: ${texas[0].statuteName}`);
    console.log(`   Citation: ${texas[0].statuteCitation}`);
  }
} catch (error) {
  console.error('❌ Texas query failed:', error.message);
  process.exit(1);
}

console.log('\n✅ All tests passed! Your Neon database is properly connected.\n');
process.exit(0);
