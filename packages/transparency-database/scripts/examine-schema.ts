import { neon } from '@neondatabase/serverless';
import * as dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: resolve(__dirname, '../../../.env') });

const sql = neon(process.env.DATABASE_URL!);

async function examineSchema() {
  console.log('\n🔍 Examining Existing Transparency Database Schema...\n');

  const coreTables = [
    'jurisdictions',
    'statute_texts',
    'rights_of_access',
    'agency_contacts',
    'wiki_jurisdiction_pages',
    'foia_requests'
  ];

  for (const table of coreTables) {
    console.log(`\n${'='.repeat(70)}`);
    console.log(`TABLE: ${table}`);
    console.log('='.repeat(70));

    const cols = await sql`
      SELECT column_name, data_type, is_nullable, column_default
      FROM information_schema.columns
      WHERE table_name = ${table}
      ORDER BY ordinal_position
    `;

    if (cols.length === 0) {
      console.log('  (Table not found)');
      continue;
    }

    console.log('\nColumns:');
    cols.forEach(col => {
      const nullable = col.is_nullable === 'YES' ? '' : ' NOT NULL';
      const def = col.column_default ? ` (default: ${col.column_default})` : '';
      console.log(`  ${col.column_name.padEnd(35)} ${col.data_type}${nullable}${def}`);
    });

    // Get row count
    const count = await sql`SELECT COUNT(*) as count FROM ${sql(table)}`;
    console.log(`\nRow count: ${count[0].count}`);
  }

  console.log('\n');
}

examineSchema();
