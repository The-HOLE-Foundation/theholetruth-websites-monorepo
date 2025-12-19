/**
 * Transparency Database Schema - Existing Database Structure
 *
 * This schema matches the EXISTING Neon database structure with 990 rights,
 * 52 jurisdictions, and comprehensive transparency law data.
 *
 * DO NOT run migrations - this reflects what's already in production!
 */

import { pgTable, text, integer, boolean, timestamp, uuid, date, jsonb, varchar } from 'drizzle-orm/pg-core';

// ============================================================================
// CORE TABLES
// ============================================================================

/**
 * Jurisdictions - 52 total (Federal + 50 states + DC)
 * All populated with statute names and citations
 */
export const jurisdictions = pgTable('jurisdictions', {
  id: varchar('id').primaryKey(), // e.g., "federal", "texas", "new_york"
  name: text('name').notNull(), // e.g., "Federal Government", "Texas"
  shortName: varchar('short_name'), // e.g., "US", "TX", "NY"
  type: varchar('type'), // "federal" or "state"
  statuteName: text('statute_name'), // e.g., "Freedom of Information Act"
  statuteCitation: text('statute_citation'), // e.g., "5 U.S.C. § 552"
  population: integer('population'),
  capitalCity: text('capital_city'),
  officialWebsite: text('official_website'),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

/**
 * Statute Texts - Full statutory text for each jurisdiction
 * 52 records populated
 */
export const statuteTexts = pgTable('statute_texts', {
  id: uuid('id').primaryKey().defaultRandom(),
  jurisdictionId: varchar('jurisdiction_id').references(() => jurisdictions.id).notNull(),
  fullText: text('full_text'),
  statuteName: text('statute_name'),
  statuteCitation: text('statute_citation'),
  lastAmended: text('last_amended'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// ============================================================================
// RIGHTS OF ACCESS - THE BEATING HEART (990 records!)
// ============================================================================

/**
 * Rights of Access - Comprehensive transparency rights with strategic guidance
 *
 * Categories:
 * - enhanced_access (322) - Segregability, redaction requirements
 * - timeliness_rights (132) - Response deadlines, deemed exhausted
 * - inspection_rights (111) - Free inspection, business hours access
 * - technology_format (109) - Electronic format preferences
 * - appeal_rights (108) - Written denials, attorney fees
 * - fee_waiver (99) - Fee waiver criteria
 * - requester_specific (58) - Special requester categories
 * - proactive_disclosure (51) - Proactively published records
 */
export const rightsOfAccess = pgTable('rights_of_access', {
  id: uuid('id').primaryKey().defaultRandom(),
  jurisdictionId: varchar('jurisdiction_id').references(() => jurisdictions.id).notNull(),

  // Classification
  rightCategory: varchar('right_category'), // e.g., "timeliness_rights", "fee_waiver"
  rightName: text('right_name').notNull(),

  // Description
  shortDescription: text('short_description'),
  fullDescription: text('full_description'),

  // Legal Framework
  statutoryCitation: text('statutory_citation'),
  regulationCitation: text('regulation_citation'),
  caseLawCitation: text('case_law_citation').array(), // ARRAY of case citations
  statutoryText: text('statutory_text'),

  // Dates
  effectiveDate: date('effective_date'),
  sunsetDate: date('sunset_date'),

  // Scope
  recordTypesCovered: text('record_types_covered').array(),
  recordTypesExcluded: text('record_types_excluded').array(),
  requesterQualifications: text('requester_qualifications').array(),
  geographicScope: varchar('geographic_scope'),

  // Conditions (JSONB with applies_to, requirements, implementation_notes)
  conditions: jsonb('conditions').$type<{
    applies_to?: string;
    requirements?: string;
    implementation_notes?: string;
  }>(),

  // Enforcement
  enforcementMechanism: text('enforcement_mechanism'),
  penaltiesForNoncompliance: text('penalties_for_noncompliance'),
  availableRemedies: text('available_remedies').array(),
  burdenOfProof: varchar('burden_of_proof'),

  // STRATEGIC GUIDANCE (This is the gold!)
  assertionLanguage: text('assertion_language'), // Exact text to use in requests!
  applicationNotes: text('application_notes'),
  commonPitfalls: text('common_pitfalls').array(),
  successRateNotes: text('success_rate_notes'),
  priority: varchar('priority'), // "critical", "high", "medium"
  strategicValueNotes: text('strategic_value_notes'),

  // Relationships
  relatedRights: text('related_rights').array(),
  federalAnalogCitation: text('federal_analog_citation'),
  modelLawBasis: text('model_law_basis'),
  uniqueToJurisdiction: boolean('unique_to_jurisdiction'),

  // AI/Search
  embedding: text('embedding'), // Vector embedding for semantic search

  // Verification
  verificationStatus: varchar('verification_status'),
  lastVerified: date('last_verified'),
  verificationSource: text('verification_source'),
  attorneyReviewed: boolean('attorney_reviewed'),

  // Usage Tracking
  usageCount: integer('usage_count').default(0),
  successCount: integer('success_count').default(0),
  additionalInfo: jsonb('additional_info'),

  // Timestamps
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),

  // Advanced Relationships
  relatedStatuteSectionId: uuid('related_statute_section_id'),
  supportingCaseLawIds: text('supporting_case_law_ids').array(),
  conflictingExemptions: text('conflicting_exemptions').array(),
  overriddenByPrivacyLaws: text('overridden_by_privacy_laws').array(),
});

// ============================================================================
// WIKI CONTENT
// ============================================================================

/**
 * Wiki Jurisdiction Pages - Pre-composed wiki content for each jurisdiction
 * 52 pages populated and ready to publish
 */
export const wikiJurisdictionPages = pgTable('wiki_jurisdiction_pages', {
  id: uuid('id').primaryKey().defaultRandom(),
  jurisdictionId: varchar('jurisdiction_id').references(() => jurisdictions.id).notNull(),
  slug: varchar('slug').notNull(),
  title: text('title').notNull(),
  content: text('content'), // Full markdown content
  metaDescription: text('meta_description'),
  publishedAt: timestamp('published_at'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// ============================================================================
// AGENCY DATA
// ============================================================================

/**
 * Agency Contacts - FOIA contact information for agencies
 * (Currently empty, ready for population)
 */
export const agencyContacts = pgTable('agency_contacts', {
  id: uuid('id').primaryKey().defaultRandom(),
  jurisdictionId: varchar('jurisdiction_id').references(() => jurisdictions.id),
  agencyName: text('agency_name').notNull(),
  foiaOfficerName: text('foia_officer_name'),
  foiaOfficerEmail: text('foia_officer_email'),
  foiaOfficerPhone: text('foia_officer_phone'),
  mailingAddress: text('mailing_address'),
  onlinePortal: text('online_portal'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// ============================================================================
// USER & FOIA REQUEST TRACKING
// ============================================================================

/**
 * Users - User accounts for request tracking
 */
export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  name: text('name'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

/**
 * FOIA Requests - Track user-generated FOIA requests
 */
export const foiaRequests = pgTable('foia_requests', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id),
  jurisdictionId: varchar('jurisdiction_id').references(() => jurisdictions.id),
  requestText: text('request_text').notNull(),
  status: varchar('status'), // "draft", "sent", "pending", "fulfilled", "denied"
  submittedAt: timestamp('submitted_at'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// ============================================================================
// TYPE EXPORTS
// ============================================================================

// Core Types
export type Jurisdiction = typeof jurisdictions.$inferSelect;
export type NewJurisdiction = typeof jurisdictions.$inferInsert;
export type StatuteText = typeof statuteTexts.$inferSelect;
export type NewStatuteText = typeof statuteTexts.$inferInsert;

// Rights Types
export type RightOfAccess = typeof rightsOfAccess.$inferSelect;
export type NewRightOfAccess = typeof rightsOfAccess.$inferInsert;

// Wiki Types
export type WikiJurisdictionPage = typeof wikiJurisdictionPages.$inferSelect;
export type NewWikiJurisdictionPage = typeof wikiJurisdictionPages.$inferInsert;

// Agency Types
export type AgencyContact = typeof agencyContacts.$inferSelect;
export type NewAgencyContact = typeof agencyContacts.$inferInsert;

// User/Request Types
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type FoiaRequest = typeof foiaRequests.$inferSelect;
export type NewFoiaRequest = typeof foiaRequests.$inferInsert;
