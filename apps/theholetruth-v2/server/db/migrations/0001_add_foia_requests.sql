-- Migration: Add FOIA Request storage tables to Neon database
-- Date: 2025-12-01
-- Purpose: Store generated FOIA requests for user dashboard and quality review

CREATE TABLE IF NOT EXISTS foia_requests (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    user_email TEXT,
    session_id TEXT NOT NULL,

    -- Jurisdiction and legal info
    jurisdiction TEXT NOT NULL,
    jurisdiction_name TEXT,
    statute_name TEXT,
    statute_citation TEXT,

    -- Request details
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
    is_journalist BOOLEAN DEFAULT FALSE,
    is_resident BOOLEAN DEFAULT FALSE,
    organization TEXT,
    purpose TEXT,

    -- Request metadata
    fee_waiver_requested BOOLEAN DEFAULT FALSE,
    exemption_arguments TEXT, -- JSON array

    -- Document storage
    document_blob BYTEA NOT NULL, -- The actual .docx file
    document_size INTEGER NOT NULL,
    document_filename TEXT NOT NULL,

    -- Status tracking (future enhancement)
    status TEXT DEFAULT 'generated',
    date_sent TIMESTAMP,
    response_deadline TIMESTAMP,
    date_responded TIMESTAMP,
    response_status TEXT,
    appeal_filed BOOLEAN DEFAULT FALSE,

    -- Quality review (admin use)
    quality_score INTEGER,
    quality_notes TEXT,
    reviewed_at TIMESTAMP,
    reviewed_by TEXT,

    -- Timestamps
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_foia_requests_user_id ON foia_requests(user_id);
CREATE INDEX IF NOT EXISTS idx_foia_requests_user_email ON foia_requests(user_email);
CREATE INDEX IF NOT EXISTS idx_foia_requests_created_at ON foia_requests(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_foia_requests_jurisdiction ON foia_requests(jurisdiction);
CREATE INDEX IF NOT EXISTS idx_foia_requests_status ON foia_requests(status);

-- Conversation history table
CREATE TABLE IF NOT EXISTS foia_conversations (
    id TEXT PRIMARY KEY,
    request_id TEXT NOT NULL REFERENCES foia_requests(id) ON DELETE CASCADE,
    session_id TEXT NOT NULL,

    -- Full conversation log
    messages TEXT NOT NULL, -- JSON array
    tools_called TEXT, -- JSON array

    -- Conversation metrics
    message_count INTEGER NOT NULL,
    duration_seconds INTEGER,

    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_foia_conversations_request_id ON foia_conversations(request_id);
CREATE INDEX IF NOT EXISTS idx_foia_conversations_session_id ON foia_conversations(session_id);

-- User feedback table
CREATE TABLE IF NOT EXISTS foia_feedback (
    id TEXT PRIMARY KEY,
    request_id TEXT NOT NULL REFERENCES foia_requests(id) ON DELETE CASCADE,
    user_id TEXT NOT NULL,

    -- Feedback
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    was_helpful BOOLEAN,
    feedback_text TEXT,

    -- Outcome tracking (user-reported)
    request_sent BOOLEAN DEFAULT FALSE,
    response_received BOOLEAN DEFAULT FALSE,
    request_successful BOOLEAN,

    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_foia_feedback_request_id ON foia_feedback(request_id);
CREATE INDEX IF NOT EXISTS idx_foia_feedback_user_id ON foia_feedback(user_id);

-- Analytics view for admin dashboard
CREATE OR REPLACE VIEW foia_request_analytics AS
SELECT
    jurisdiction,
    COUNT(*) as total_requests,
    COUNT(DISTINCT user_id) as unique_users,
    AVG(quality_score) as avg_quality_score,
    SUM(CASE WHEN fee_waiver_requested = TRUE THEN 1 ELSE 0 END) as fee_waiver_count,
    SUM(CASE WHEN is_journalist = TRUE THEN 1 ELSE 0 END) as journalist_count,
    DATE(created_at) as request_date
FROM foia_requests
GROUP BY jurisdiction, DATE(created_at)
ORDER BY request_date DESC;
