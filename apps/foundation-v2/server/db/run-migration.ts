/**
 * Run FOIA database migration on Neon
 * Usage: tsx server/db/run-migration.ts
 */

import 'dotenv/config';
import pg from 'pg';
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const { Client } = pg;
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function runMigration() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    console.error('❌ DATABASE_URL not found in environment');
    process.exit(1);
  }

  console.log('🔄 Connecting to Neon database...');
  const client = new Client({ connectionString: databaseUrl });

  try {
    await client.connect();
    console.log('✅ Connected to Neon');

    // Read the migration file
    const migrationPath = join(__dirname, 'migrations', '0001_add_foia_requests.sql');
    const migrationSQL = readFileSync(migrationPath, 'utf-8');

    console.log('🔄 Running migration: 0001_add_foia_requests.sql');

    // Execute the migration
    await client.query(migrationSQL);

    console.log('✅ Migration completed successfully!');
    console.log('');
    console.log('Tables created:');
    console.log('  - foia_requests');
    console.log('  - foia_conversations');
    console.log('  - foia_feedback');
    console.log('  - foia_request_analytics (view)');

    await client.end();
  } catch (error) {
    console.error('❌ Migration failed:', error);
    await client.end();
    process.exit(1);
  }
}

runMigration();
