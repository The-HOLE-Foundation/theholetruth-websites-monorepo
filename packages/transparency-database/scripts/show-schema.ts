import { neon } from '@neondatabase/serverless';
import * as dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: resolve(__dirname, '../../../.env') });

const sql = neon(process.env.DATABASE_URL!);

async function showSchema() {
  console.log('\n📋 Transparency Database Schema Summary\n');
  console.log('='.repeat(80));

  // Get all tables with row counts
  const tables = await sql`
    SELECT
      t.table_name,
      (xpath('/row/count/text()', query_to_xml(format('SELECT count(*) as count FROM %I', t.table_name), false, true, '')))[1]::text::int as row_count
    FROM information_schema.tables t
    WHERE t.table_schema = 'public'
    ORDER BY t.table_name
  `;

  console.log('\nAll Tables:\n');
  tables.forEach((t, i) => {
    const count = t.row_count || 0;
    const status = count > 0 ? '✅' : '⚠️ ';
    console.log(`${status} ${(i + 1).toString().padStart(2)}. ${t.table_name.padEnd(40)} ${count} rows`);
  });

  console.log('\n' + '='.repeat(80));
  console.log('\nCore Tables Detail:\n');

  // Show detailed schema for key tables
  const keyTables = ['jurisdictions', 'rights_of_access', 'statute_texts', 'wiki_jurisdiction_pages'];

  for (const tableName of keyTables) {
    console.log(`\n${tableName.toUpperCase()}:`);
    console.log('-'.repeat(80));

    const cols = await sql`
      SELECT column_name, data_type
      FROM information_schema.columns
      WHERE table_name = ${tableName}
      ORDER BY ordinal_position
    `;

    cols.forEach(c => {
      console.log(`  ${c.column_name.padEnd(40)} ${c.data_type}`);
    });
  }

  console.log('\n');
}

showSchema();
