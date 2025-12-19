-- Migration: Create FOIA Requests tracking tables
-- Date: 2025-12-01
-- Purpose: Store generated FOIA requests for user dashboard and quality review

-- Main FOIA requests table
CREATE TABLE IF NOT EXISTS foia_requests (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    user_email TEXT,
    session_id TEXT NOT NULL,

    -- Request details
    jurisdiction TEXT NOT NULL,
    jurisdiction_name TEXT,
    statute_name TEXT,
    statute_citation TEXT,
    agency_name TEXT NOT NULL,
    records_description TEXT NOT NULL,

    -- Date range requested
    date_range_start TEXT,
    date_range_end TEXT,

    -- Requester information
    requester_name TEXT NOT NULL,
    requester_email TEXT NOT NULL,
    requester_phone TEXT,
    requester_address TEXT,
    is_journalist INTEGER DEFAULT 0,
    is_resident INTEGER DEFAULT 0,
    organization TEXT,
    purpose TEXT,

    -- Request metadata
    fee_waiver_requested INTEGER DEFAULT 0,
    exemption_arguments TEXT, -- JSON array

    -- Document info
    document_blob BLOB NOT NULL, -- The actual .docx file
    document_size INTEGER NOT NULL,
    document_filename TEXT NOT NULL,

    -- Status tracking (future enhancement)
    status TEXT DEFAULT 'generated', -- generated, sent, pending, responded, appealed
    date_sent TEXT,
    response_deadline TEXT,
    date_responded TEXT,
    response_status TEXT, -- full_grant, partial_grant, denial, no_records
    appeal_filed INTEGER DEFAULT 0,

    -- Timestamps
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now')),

    -- Quality review (admin use)
    quality_score INTEGER, -- 1-5 rating
    quality_notes TEXT,
    reviewed_at TEXT,
    reviewed_by TEXT
);

-- Index for user lookups
CREATE INDEX IF NOT EXISTS idx_foia_requests_user_id ON foia_requests(user_id);
CREATE INDEX IF NOT EXISTS idx_foia_requests_user_email ON foia_requests(user_email);
CREATE INDEX IF NOT EXISTS idx_foia_requests_created_at ON foia_requests(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_foia_requests_jurisdiction ON foia_requests(jurisdiction);
CREATE INDEX IF NOT EXISTS idx_foia_requests_status ON foia_requests(status);

-- Conversation history table (for quality review and improvements)
CREATE TABLE IF NOT EXISTS foia_conversations (
    id TEXT PRIMARY KEY,
    request_id TEXT NOT NULL,
    session_id TEXT NOT NULL,

    -- Full conversation log
    messages TEXT NOT NULL, -- JSON array of all messages
    tools_called TEXT, -- JSON array of tool names used

    -- Conversation metrics
    message_count INTEGER NOT NULL,
    duration_seconds INTEGER, -- How long the conversation took

    created_at TEXT NOT NULL DEFAULT (datetime('now')),

    FOREIGN KEY (request_id) REFERENCES foia_requests(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_foia_conversations_request_id ON foia_conversations(request_id);
CREATE INDEX IF NOT EXISTS idx_foia_conversations_session_id ON foia_conversations(session_id);

-- User feedback table
CREATE TABLE IF NOT EXISTS foia_feedback (
    id TEXT PRIMARY KEY,
    request_id TEXT NOT NULL,
    user_id TEXT NOT NULL,

    -- Feedback
    rating INTEGER, -- 1-5 stars
    was_helpful INTEGER, -- 0 or 1
    feedback_text TEXT,

    -- Outcome tracking (user-reported)
    request_sent INTEGER DEFAULT 0,
    response_received INTEGER DEFAULT 0,
    request_successful INTEGER,

    created_at TEXT NOT NULL DEFAULT (datetime('now')),

    FOREIGN KEY (request_id) REFERENCES foia_requests(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_foia_feedback_request_id ON foia_feedback(request_id);
CREATE INDEX IF NOT EXISTS idx_foia_feedback_user_id ON foia_feedback(user_id);

-- Admin analytics view
CREATE VIEW IF NOT EXISTS foia_request_analytics AS
SELECT
    jurisdiction,
    COUNT(*) as total_requests,
    COUNT(DISTINCT user_id) as unique_users,
    AVG(quality_score) as avg_quality_score,
    SUM(CASE WHEN fee_waiver_requested = 1 THEN 1 ELSE 0 END) as fee_waiver_count,
    SUM(CASE WHEN is_journalist = 1 THEN 1 ELSE 0 END) as journalist_count,
    DATE(created_at) as request_date
FROM foia_requests
GROUP BY jurisdiction, DATE(created_at)
ORDER BY request_date DESC;
