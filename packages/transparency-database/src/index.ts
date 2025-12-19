// Database connection and utilities
export { db, createDb, schema } from './db.js';

// EXISTING DATABASE SCHEMA (matches production Neon database)
export {
  jurisdictions,
  statuteTexts,
  rightsOfAccess,
  wikiJurisdictionPages,
  agencyContacts,
  users,
  foiaRequests,
} from './schema.js';

// EXISTING DATABASE TYPES
export type {
  Jurisdiction,
  NewJurisdiction,
  StatuteText,
  NewStatuteText,
  RightOfAccess,
  NewRightOfAccess,
  WikiJurisdictionPage,
  NewWikiJurisdictionPage,
  AgencyContact,
  NewAgencyContact,
  User,
  NewUser,
  FoiaRequest,
  NewFoiaRequest,
} from './schema.js';

// PROPOSED PHASE 1 SCHEMA (for reference, not used)
// This was the proposed schema before discovering the existing database
// Keeping for documentation purposes
export * as proposedPhase1Schema from './schema-phase1-proposed.js';
