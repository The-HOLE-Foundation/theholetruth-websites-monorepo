import { neon } from '@neondatabase/serverless';
import * as dotenv from 'dotenv';

dotenv.config({ path: '.env.test' });

const databases = [
  { name: 'Branch 1 - Sweet Hill', url: process.env.DATABASE_URL_BRANCH1! },
  { name: 'Branch 2 - Aged Voice', url: process.env.DATABASE_URL_BRANCH2! },
  { name: 'Branch 3 - Misty Tree', url: process.env.DATABASE_URL_BRANCH3! },
];

async function testDatabase(name: string, url: string) {
  console.log(`\n${'='.repeat(80)}`);
  console.log(`Testing: ${name}`);
  console.log('='.repeat(80));

  try {
    const sql = neon(url);

    // Check if tables exist
    const tables = await sql`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      ORDER BY table_name
    `;

    console.log(`\n📋 Tables found: ${tables.length}`);
    tables.forEach(t => console.log(`   - ${t.table_name}`));

    // Check jurisdictions count
    const jurisdictionsCount = await sql`SELECT COUNT(*) as count FROM jurisdictions`;
    console.log(`\n🗺️  Jurisdictions: ${jurisdictionsCount[0].count}`);

    // Check rights_of_access count
    const rightsCount = await sql`SELECT COUNT(*) as count FROM rights_of_access`;
    console.log(`⭐ Rights of Access: ${rightsCount[0].count}`);

    // Check wiki pages count
    const wikiCount = await sql`SELECT COUNT(*) as count FROM wiki_jurisdiction_pages`;
    console.log(`📖 Wiki Pages: ${wikiCount[0].count}`);

    // Check statute texts count
    const statutesCount = await sql`SELECT COUNT(*) as count FROM statute_texts`;
    console.log(`📜 Statute Texts: ${statutesCount[0].count}`);

    // Get rights by category breakdown
    if (rightsCount[0].count > 0) {
      const categories = await sql`
        SELECT right_category, COUNT(*) as count
        FROM rights_of_access
        GROUP BY right_category
        ORDER BY count DESC
      `;

      console.log(`\n📊 Rights Breakdown by Category:`);
      categories.forEach(c => {
        console.log(`   ${c.right_category?.padEnd(30)} ${c.count} rights`);
      });
    }

    console.log(`\n✅ ${name} - Database accessible!`);
    return { name, success: true, rightsCount: rightsCount[0].count };

  } catch (error: any) {
    console.log(`\n❌ ${name} - Error: ${error.message}`);
    return { name, success: false, error: error.message };
  }
}

async function main() {
  console.log('\n🔍 TESTING ALL NEON DATABASE BRANCHES\n');

  const results = [];

  for (const db of databases) {
    const result = await testDatabase(db.name, db.url);
    results.push(result);
  }

  console.log('\n' + '='.repeat(80));
  console.log('\n📊 SUMMARY:\n');

  results.forEach(r => {
    if (r.success) {
      console.log(`✅ ${r.name}: ${r.rightsCount} rights`);
    } else {
      console.log(`❌ ${r.name}: ${r.error}`);
    }
  });

  const winner = results.filter(r => r.success).sort((a, b) => (b.rightsCount || 0) - (a.rightsCount || 0))[0];

  if (winner && winner.rightsCount && winner.rightsCount > 0) {
    console.log(`\n🏆 WINNER: ${winner.name} with ${winner.rightsCount} rights!`);
  }

  console.log('\n');
}

main();
