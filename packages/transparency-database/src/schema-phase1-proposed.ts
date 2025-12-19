/**
 * Transparency Database Schema
 * Version: 0.2.0 - Phase 1 Implementation
 *
 * Phase 1 adds essential data tables to eliminate placeholder data:
 * - processing_requirements: Response timelines and procedures
 * - exemptions: Detailed exemption categories
 * - fee_structures: Fee information and waivers
 * - appeal_processes: Appeal workflows and deadlines
 */

import { pgTable, text, integer, boolean, timestamp, uuid, decimal } from 'drizzle-orm/pg-core';

// ============================================================================
// CORE TABLES
// ============================================================================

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
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const statuteTexts = pgTable('statute_texts', {
  id: uuid('id').primaryKey().defaultRandom(),
  jurisdictionId: text('jurisdiction_id').references(() => jurisdictions.id).notNull(),
  fullText: text('full_text'),
  statuteName: text('statute_name'),
  statuteCitation: text('statute_citation'),
  lastAmended: text('last_amended'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// ============================================================================
// PHASE 1: ESSENTIAL DATA TABLES
// ============================================================================

/**
 * Processing Requirements
 * Stores detailed response timeline and procedural requirements for each jurisdiction
 */
export const processingRequirements = pgTable('processing_requirements', {
  id: uuid('id').primaryKey().defaultRandom(),
  jurisdictionId: text('jurisdiction_id').references(() => jurisdictions.id).notNull(),

  // Initial Response
  initialResponseDays: integer('initial_response_days'),
  responseUnit: text('response_unit'), // 'business_days' | 'calendar_days'
  responseDescription: text('response_description'),

  // Extensions
  extensionAllowed: boolean('extension_allowed').default(false),
  extensionMaxDays: integer('extension_max_days'),
  extensionConditions: text('extension_conditions'),

  // Attorney General Review
  agReviewAllowed: boolean('ag_review_allowed').default(false),
  agReviewTimeline: text('ag_review_timeline'),

  // Production Timeline
  productionDeadlineDays: integer('production_deadline_days'),
  productionDeadlineUnit: text('production_deadline_unit'),

  // Special Procedures
  expeditedAvailable: boolean('expedited_available').default(false),
  expeditedCriteria: text('expedited_criteria'),
  expeditedTimeline: text('expedited_timeline'),

  // Statutory Citations
  responseTimeStatute: text('response_time_statute'),
  extensionStatute: text('extension_statute'),

  // Verification
  verifiedDate: timestamp('verified_date'),
  verifiedSource: text('verified_source'),

  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

/**
 * Exemptions
 * Detailed exemption categories for each jurisdiction
 */
export const exemptions = pgTable('exemptions', {
  id: uuid('id').primaryKey().defaultRandom(),
  jurisdictionId: text('jurisdiction_id').references(() => jurisdictions.id).notNull(),

  // Exemption Details
  category: text('category').notNull(), // e.g., 'Personal Privacy', 'Law Enforcement', 'Trade Secrets'
  subcategory: text('subcategory'),

  // Legal Framework
  citation: text('citation').notNull(), // Full statutory citation
  description: text('description').notNull(),

  // Scope and Application
  scope: text('scope'), // 'narrow', 'moderate', 'broad'
  isMandatory: boolean('is_mandatory').default(true), // vs discretionary

  // Balancing Test
  hasBalancingTest: boolean('has_balancing_test').default(false),
  balancingTestDescription: text('balancing_test_description'),

  // Public Interest Override
  hasPublicInterestOverride: boolean('has_public_interest_override').default(false),
  publicInterestCriteria: text('public_interest_criteria'),

  // Case Law
  leadingCases: text('leading_cases'), // JSON array of case citations

  // Verification
  verifiedDate: timestamp('verified_date'),
  verifiedSource: text('verified_source'),

  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

/**
 * Fee Structures
 * Fee policies, costs, and waiver criteria
 */
export const feeStructures = pgTable('fee_structures', {
  id: uuid('id').primaryKey().defaultRandom(),
  jurisdictionId: text('jurisdiction_id').references(() => jurisdictions.id).notNull(),

  // Search/Processing Fees
  searchFeeAllowed: boolean('search_fee_allowed').default(false),
  searchFeeAmount: decimal('search_fee_amount', { precision: 10, scale: 2 }),
  searchFeeNotes: text('search_fee_notes'),

  // Copy Fees
  copyFeePerPage: decimal('copy_fee_per_page', { precision: 10, scale: 2 }),
  copyFeeNotes: text('copy_fee_notes'),

  // Electronic Records
  electronicFee: decimal('electronic_fee', { precision: 10, scale: 2 }),
  electronicFeeNotes: text('electronic_fee_notes'),

  // Other Fees
  certificationFee: decimal('certification_fee', { precision: 10, scale: 2 }),
  otherFees: text('other_fees'), // JSON object

  // Fee Waivers
  feeWaiverAvailable: boolean('fee_waiver_available').default(false),
  feeWaiverCriteria: text('fee_waiver_criteria'),
  feeWaiverStatute: text('fee_waiver_statute'),

  // Public Interest Reduction
  publicInterestReduction: boolean('public_interest_reduction').default(false),
  publicInterestCriteria: text('public_interest_criteria'),

  // Indigency Waiver
  indigencyWaiverAvailable: boolean('indigency_waiver_available').default(false),
  indigencyWaiverCriteria: text('indigency_waiver_criteria'),

  // Fee Limits
  maximumFee: decimal('maximum_fee', { precision: 10, scale: 2 }),
  feeEstimateRequired: boolean('fee_estimate_required').default(false),

  // Statutory Citations
  feeStatute: text('fee_statute'),
  waiverStatute: text('waiver_statute'),

  // Verification
  verifiedDate: timestamp('verified_date'),
  verifiedSource: text('verified_source'),

  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

/**
 * Appeal Processes
 * Denial appeal workflows and procedures
 */
export const appealProcesses = pgTable('appeal_processes', {
  id: uuid('id').primaryKey().defaultRandom(),
  jurisdictionId: text('jurisdiction_id').references(() => jurisdictions.id).notNull(),

  // Internal Appeal
  internalAppealAvailable: boolean('internal_appeal_available').default(true),
  internalAppealDeadlineDays: integer('internal_appeal_deadline_days'),
  internalAppealAuthority: text('internal_appeal_authority'),
  internalAppealProcess: text('internal_appeal_process'),

  // External Appeal
  externalAppealBody: text('external_appeal_body'), // e.g., 'Attorney General', 'Public Records Commission'
  externalAppealDeadlineDays: integer('external_appeal_deadline_days'),
  externalAppealFeeRequired: boolean('external_appeal_fee_required').default(false),
  externalAppealFee: decimal('external_appeal_fee', { precision: 10, scale: 2 }),

  // Judicial Appeal
  judicialAppealDeadlineDays: integer('judicial_appeal_deadline_days'),
  judicialAppealVenue: text('judicial_appeal_venue'),
  inCameraReviewAvailable: boolean('in_camera_review_available').default(false),

  // Attorney Fees
  attorneyFeesAvailable: boolean('attorney_fees_available').default(false),
  attorneyFeesCriteria: text('attorney_fees_criteria'),
  attorneyFeesStatute: text('attorney_fees_statute'),

  // Burden of Proof
  burdenOfProof: text('burden_of_proof'), // 'agency' | 'requester' | 'shared'
  standardOfReview: text('standard_of_review'), // 'de novo' | 'abuse of discretion' | 'clear error'

  // Timelines
  appealDecisionDeadlineDays: integer('appeal_decision_deadline_days'),

  // Statutory Citations
  appealStatute: text('appeal_statute'),

  // Verification
  verifiedDate: timestamp('verified_date'),
  verifiedSource: text('verified_source'),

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

// Phase 1 Types
export type ProcessingRequirement = typeof processingRequirements.$inferSelect;
export type NewProcessingRequirement = typeof processingRequirements.$inferInsert;
export type Exemption = typeof exemptions.$inferSelect;
export type NewExemption = typeof exemptions.$inferInsert;
export type FeeStructure = typeof feeStructures.$inferSelect;
export type NewFeeStructure = typeof feeStructures.$inferInsert;
export type AppealProcess = typeof appealProcesses.$inferSelect;
export type NewAppealProcess = typeof appealProcesses.$inferInsert;
