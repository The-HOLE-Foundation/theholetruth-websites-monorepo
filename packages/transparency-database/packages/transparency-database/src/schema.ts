import { pgTable, text, integer, boolean, timestamp, uuid } from 'drizzle-orm/pg-core';

export const jurisdictions = pgTable('jurisdictions', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  shortName: text('short_name'),
  type: text('type').notNull(),
  statuteName: text('statute_name'),
  statuteCitation: text('statute_citation'),
  population: integer('population'),
  capitalCity: text('capital_city'),
  officialWebsite: text('official_website'),
  isActive: boolean('is_active').default(true),
});

export const statuteTexts = pgTable('statute_texts', {
  id: uuid('id').primaryKey().defaultRandom(),
  jurisdictionId: text('jurisdiction_id').references(() => jurisdictions.id).notNull(),
  fullText: text('full_text'),
  statuteName: text('statute_name'),
  statuteCitation: text('statute_citation'),
  lastAmended: text('last_amended'),
});

export type Jurisdiction = typeof jurisdictions.$inferSelect;
export type StatuteText = typeof statuteTexts.$inferSelect;
