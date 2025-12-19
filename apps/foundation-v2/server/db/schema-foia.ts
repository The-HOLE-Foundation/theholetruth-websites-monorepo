/**
 * Drizzle ORM Schema for FOIA Request Storage
 * Uses the same Neon database as transparency laws
 */

import { pgTable, text, integer, timestamp, bytea, boolean } from 'drizzle-orm/pg-core';

export const foiaRequests = pgTable('foia_requests', {
  // Primary key
  id: text('id').primaryKey(),

  // User identification
  userId: text('user_id').notNull(),
  userEmail: text('user_email'),
  sessionId: text('session_id').notNull(),

  // Jurisdiction and legal info
  jurisdiction: text('jurisdiction').notNull(),
  jurisdictionName: text('jurisdiction_name'),
  statuteName: text('statute_name'),
  statuteCitation: text('statute_citation'),

  // Request details
  agencyName: text('agency_name').notNull(),
  recordsDescription: text('records_description').notNull(),

  // Date range requested
  dateRangeStart: text('date_range_start'),
  dateRangeEnd: text('date_range_end'),

  // Requester information
  requesterName: text('requester_name').notNull(),
  requesterEmail: text('requester_email').notNull(),
  requesterPhone: text('requester_phone'),
  requesterAddress: text('requester_address'),
  isJournalist: boolean('is_journalist').default(false),
  isResident: boolean('is_resident').default(false),
  organization: text('organization'),
  purpose: text('purpose'),

  // Request metadata
  feeWaiverRequested: boolean('fee_waiver_requested').default(false),
  exemptionArguments: text('exemption_arguments'), // JSON array as text

  // Document storage
  documentBlob: bytea('document_blob').notNull(), // Binary data for .docx
  documentSize: integer('document_size').notNull(),
  documentFilename: text('document_filename').notNull(),

  // Status tracking (future enhancement)
  status: text('status').default('generated'), // generated, sent, pending, responded, appealed
  dateSent: timestamp('date_sent'),
  responseDeadline: timestamp('response_deadline'),
  dateResponded: timestamp('date_responded'),
  responseStatus: text('response_status'), // full_grant, partial_grant, denial, no_records
  appealFiled: boolean('appeal_filed').default(false),

  // Quality review (admin use for improvement)
  qualityScore: integer('quality_score'), // 1-5 rating
  qualityNotes: text('quality_notes'),
  reviewedAt: timestamp('reviewed_at'),
  reviewedBy: text('reviewed_by'),

  // Timestamps
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const foiaConversations = pgTable('foia_conversations', {
  id: text('id').primaryKey(),
  requestId: text('request_id').notNull().references(() => foiaRequests.id, { onDelete: 'cascade' }),
  sessionId: text('session_id').notNull(),

  // Full conversation log
  messages: text('messages').notNull(), // JSON array
  toolsCalled: text('tools_called'), // JSON array

  // Conversation metrics
  messageCount: integer('message_count').notNull(),
  durationSeconds: integer('duration_seconds'),

  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const foiaFeedback = pgTable('foia_feedback', {
  id: text('id').primaryKey(),
  requestId: text('request_id').notNull().references(() => foiaRequests.id, { onDelete: 'cascade' }),
  userId: text('user_id').notNull(),

  // Feedback
  rating: integer('rating'), // 1-5 stars
  wasHelpful: boolean('was_helpful'),
  feedbackText: text('feedback_text'),

  // Outcome tracking (user-reported)
  requestSent: boolean('request_sent').default(false),
  responseReceived: boolean('response_received').default(false),
  requestSuccessful: boolean('request_successful'),

  createdAt: timestamp('created_at').defaultNow().notNull(),
});
