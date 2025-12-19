/**
 * Inspect existing Neon database structure
 * Shows tables, columns, and sample data
 */

import { neon } from '@neondatabase/serverless';
import * as dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

// Get __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load DATABASE_URL from root .env
dotenv.config({ path: resolve(__dirname, '../../../.env') });

const sql = neon(process.env.DATABASE_URL!);

async function inspectDatabase() {
  console.log('\n========================================');
  console.log('Neon Database Inspector');
  console.log('========================================\n');

  try {
    // 1. List all tables
    console.log('📊 TABLES IN DATABASE:\n');
    const tables = await sql`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      ORDER BY table_name
    `;

    if (tables.length === 0) {
      console.log('  ⚠️  No tables found in database\n');
      return;
    }

    console.log(`  Found ${tables.length} tables:\n`);
    tables.forEach((t, i) => {
      console.log(`  ${i + 1}. ${t.table_name}`);
    });
    console.log('');

    // 2. For each table, show structure and sample data
    for (const table of tables) {
      const tableName = table.table_name;
      console.log(`\n${'='.repeat(60)}`);
      console.log(`TABLE: ${tableName}`);
      console.log('='.repeat(60));

      // Get columns
      const columns = await sql`
        SELECT
          column_name,
          data_type,
          is_nullable,
          column_default
        FROM information_schema.columns
        WHERE table_schema = 'public'
        AND table_name = ${tableName}
        ORDER BY ordinal_position
      `;

      console.log('\nColumns:');
      columns.forEach((col) => {
        const nullable = col.is_nullable === 'YES' ? '(nullable)' : '(NOT NULL)';
        const defaultVal = col.column_default ? `default: ${col.column_default}` : '';
        console.log(`  - ${col.column_name}: ${col.data_type} ${nullable} ${defaultVal}`);
      });

      // Get row count (use .query for dynamic table name)
      const countResult = await sql.query(`SELECT COUNT(*) as count FROM ${tableName}`);
      const rowCount = countResult.rows[0].count;

      console.log(`\nRow count: ${rowCount}`);

      // Show sample data (first 3 rows) - use raw query
      if (rowCount > 0) {
        const sampleData = await sql.query(`SELECT * FROM ${tableName} LIMIT 3`);
        console.log('\nSample data (first 3 rows):');
        console.log(JSON.stringify(sampleData.rows, null, 2));
      }

      console.log('');
    }

    console.log('\n========================================');
    console.log('Database inspection complete!');
    console.log('========================================\n');
  } catch (error) {
    console.error('❌ Error inspecting database:', error);
    process.exit(1);
  }
}

// Run inspection
inspectDatabase();
