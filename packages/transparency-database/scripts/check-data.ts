import { neon } from '@neondatabase/serverless';
import * as dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: resolve(__dirname, '../../../.env') });

const sql = neon(process.env.DATABASE_URL!);

async function checkData() {
  console.log('\n📊 Examining Transparency Database Data...\n');

  // Check jurisdictions
  const jurisdictions = await sql`SELECT * FROM jurisdictions LIMIT 5`;
  console.log(`\n=== JURISDICTIONS (${jurisdictions.length} shown) ===`);
  console.log(JSON.stringify(jurisdictions, null, 2));

  // Count jurisdictions
  const jCount = await sql`SELECT COUNT(*) as count FROM jurisdictions`;
  console.log(`\nTotal jurisdictions: ${jCount[0].count}`);

  // Check rights_of_access
  const rights = await sql`SELECT * FROM rights_of_access LIMIT 3`;
  console.log(`\n\n=== RIGHTS_OF_ACCESS (${rights.length} shown) ===`);
  console.log(JSON.stringify(rights, null, 2));

  const rCount = await sql`SELECT COUNT(*) as count FROM rights_of_access`;
  console.log(`\nTotal rights_of_access: ${rCount[0].count}`);

  // Check agency_contacts
  const agencies = await sql`SELECT * FROM agency_contacts LIMIT 3`;
  console.log(`\n\n=== AGENCY_CONTACTS (${agencies.length} shown) ===`);
  console.log(JSON.stringify(agencies, null, 2));

  const aCount = await sql`SELECT COUNT(*) as count FROM agency_contacts`;
  console.log(`\nTotal agency_contacts: ${aCount[0].count}`);

  // Check statute_texts
  const statutes = await sql`SELECT jurisdiction_id, statute_name, statute_citation, LENGTH(full_text) as text_length FROM statute_texts LIMIT 5`;
  console.log(`\n\n=== STATUTE_TEXTS (${statutes.length} shown) ===`);
  console.log(JSON.stringify(statutes, null, 2));

  const sCount = await sql`SELECT COUNT(*) as count FROM statute_texts`;
  console.log(`\nTotal statute_texts: ${sCount[0].count}`);

  // Get columns for jurisdictions
  const jCols = await sql`
    SELECT column_name, data_type
    FROM information_schema.columns
    WHERE table_name = 'jurisdictions'
    ORDER BY ordinal_position
  `;
  console.log('\n\n=== JURISDICTIONS SCHEMA ===');
  jCols.forEach(col => {
    console.log(`  ${col.column_name}: ${col.data_type}`);
  });

  // Get columns for rights_of_access
  const rCols = await sql`
    SELECT column_name, data_type
    FROM information_schema.columns
    WHERE table_name = 'rights_of_access'
    ORDER BY ordinal_position
  `;
  console.log('\n\n=== RIGHTS_OF_ACCESS SCHEMA ===');
  rCols.forEach(col => {
    console.log(`  ${col.column_name}: ${col.data_type}`);
  });

  console.log('\n');
}

checkData();
