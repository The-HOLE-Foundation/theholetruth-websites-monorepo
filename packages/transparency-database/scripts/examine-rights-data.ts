import { neon } from '@neondatabase/serverless';
import * as dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: resolve(__dirname, '../../../.env') });

const sql = neon(process.env.DATABASE_URL!);

async function examineRightsData() {
  console.log('\n📊 Examining rights_of_access Data Patterns\n');
  console.log('='.repeat(80));

  // Get distinct categories
  const categories = await sql`
    SELECT DISTINCT right_category, COUNT(*) as count
    FROM rights_of_access
    GROUP BY right_category
    ORDER BY count DESC
  `;

  console.log('\n1. RIGHT CATEGORIES:\n');
  categories.forEach(cat => {
    console.log(`   ${cat.right_category?.padEnd(40)} ${cat.count} rights`);
  });

  // Get sample rights from each major category
  const majorCategories = categories.slice(0, 5).map(c => c.right_category);

  for (const category of majorCategories) {
    console.log('\n' + '='.repeat(80));
    console.log(`\n2. SAMPLE: ${category?.toUpperCase()}\n`);

    const samples = await sql`
      SELECT
        jurisdiction_id,
        right_name,
        short_description,
        statutory_citation,
        assertion_language,
        conditions,
        priority,
        verification_status
      FROM rights_of_access
      WHERE right_category = ${category}
      LIMIT 2
    `;

    samples.forEach((sample, i) => {
      console.log(`\n   Example ${i + 1}:`);
      console.log(`   Jurisdiction: ${sample.jurisdiction_id}`);
      console.log(`   Right: ${sample.right_name}`);
      console.log(`   Citation: ${sample.statutory_citation}`);
      console.log(`   Priority: ${sample.priority}`);
      console.log(`   \n   Description:`);
      console.log(`   ${sample.short_description?.substring(0, 150)}...`);
      console.log(`   \n   Assertion Language:`);
      console.log(`   ${sample.assertion_language?.substring(0, 150)}...`);
      if (sample.conditions) {
        console.log(`   \n   Conditions (JSONB):`);
        console.log(`   ${JSON.stringify(sample.conditions, null, 2).substring(0, 200)}...`);
      }
    });
  }

  // Show jurisdictions with most rights
  console.log('\n' + '='.repeat(80));
  console.log('\n3. JURISDICTIONS WITH MOST RIGHTS:\n');

  const jCounts = await sql`
    SELECT
      j.name,
      j.short_name,
      COUNT(r.id) as rights_count
    FROM jurisdictions j
    LEFT JOIN rights_of_access r ON r.jurisdiction_id = j.id
    GROUP BY j.id, j.name, j.short_name
    ORDER BY rights_count DESC
    LIMIT 10
  `;

  jCounts.forEach(j => {
    console.log(`   ${j.name?.padEnd(30)} (${j.short_name})  ${j.rights_count} rights`);
  });

  // Show a complete record
  console.log('\n' + '='.repeat(80));
  console.log('\n4. COMPLETE RECORD EXAMPLE (Federal):\n');

  const complete = await sql`
    SELECT *
    FROM rights_of_access
    WHERE jurisdiction_id = 'federal'
    AND priority = 'critical'
    LIMIT 1
  `;

  if (complete.length > 0) {
    console.log(JSON.stringify(complete[0], null, 2));
  }

  console.log('\n');
}

examineRightsData();
