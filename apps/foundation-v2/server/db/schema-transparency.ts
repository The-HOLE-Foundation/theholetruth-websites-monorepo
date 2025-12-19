/**
 * Drizzle ORM Schema for Transparency Laws (Neon Database)
 * Matches the schema from the transparency database package
 */

import { pgTable, text, integer, timestamp } from 'drizzle-orm/pg-core';

export const jurisdictions = pgTable('jurisdictions', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  shortName: text('short_name'),
  type: text('type').notNull(), // 'state' or 'federal'
  statuteName: text('statute_name'),
  statuteCitation: text('statute_citation'),
  population: integer('population'),
  capitalCity: text('capital_city'),
  officialWebsite: text('official_website'),
  isActive: integer('is_active').default(1), // SQLite-style boolean (1 = true, 0 = false)
});

export const statuteTexts = pgTable('statute_texts', {
  id: text('id').primaryKey(),
  jurisdictionId: text('jurisdiction_id').notNull().references(() => jurisdictions.id),
  statuteName: text('statute_name').notNull(),
  statuteCitation: text('statute_citation').notNull(),
  fullText: text('full_text').notNull(),
  lastAmended: timestamp('last_amended'),
});
