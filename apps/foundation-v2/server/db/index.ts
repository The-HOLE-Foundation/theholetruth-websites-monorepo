/**
 * Neon Database Connection
 * Shared connection for both transparency laws and FOIA request storage
 */

import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL environment variable is required');
}

// Neon SQL client (for raw SQL queries)
export const sql = neon(process.env.DATABASE_URL);

// Drizzle ORM client (for type-safe queries)
export const db = drizzle(sql);
