/**
 * Transparency Database Connection
 * Version: 0.2.0 - Uses EXISTING database structure
 * Lazy connection to avoid loading DATABASE_URL during Vite config phase
 */

import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import * as schema from './schema.js';

let _db: ReturnType<typeof drizzle> | null = null;

export function createDb(databaseUrl?: string) {
  const url = databaseUrl || process.env.DATABASE_URL;

  if (!url) {
    throw new Error('DATABASE_URL environment variable is required');
  }

  const sql = neon(url);
  return drizzle(sql, { schema });
}

// Lazy getter for db - only creates connection when first accessed
export const db = new Proxy({} as ReturnType<typeof drizzle>, {
  get(target, prop) {
    if (!_db) {
      _db = createDb();
    }
    return (_db as any)[prop];
  },
});

export { schema };
