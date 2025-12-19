import { neon } from '@neondatabase/serverless';
import * as dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: resolve(__dirname, '../../../.env') });

const sql = neon(process.env.DATABASE_URL!);

async function check() {
  console.log('\n🔍 Checking Neon Database...\n');

  // List tables
  const tables = await sql`
    SELECT table_name
    FROM information_schema.tables
    WHERE table_schema = 'public'
    ORDER BY table_name
  `;

  console.log(`Found ${tables.length} table(s):\n`);
  for (const t of tables) {
    console.log(`  - ${t.table_name}`);

    // Try to count rows
    try {
      const count = await sql`SELECT COUNT(*) as count FROM ${sql(t.table_name)}`;
      console.log(`    Rows: ${count[0].count || 0}`);
    } catch (e) {
      console.log(`    (Could not count rows)`);
    }
  }

  console.log('');
}

check();
