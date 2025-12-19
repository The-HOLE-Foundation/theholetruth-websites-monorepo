# FOIA Request Dashboard Implementation

**Date:** 2025-12-01
**Status:** In Progress
**Database:** Cloudflare D1 (`theholetruth-foia-requests`)
**Database ID:** `513e3c28-b266-441b-94ea-3991f557717f`

---

## Overview

The FOIA Request Dashboard provides users with access to their generated requests and gives administrators insight into request quality for system improvements.

## Database Schema

### Tables Created

1. **foia_requests** - Main storage for all generated FOIA requests
   - Stores complete request profile (jurisdiction, agency, records, requester info)
   - Stores the actual Word document as BLOB
   - Tracks status (generated, sent, responded, etc.)
   - Includes quality review fields for admin use

2. **foia_conversations** - Conversation history for each request
   - Full message log (user + assistant messages)
   - Tools called during conversation
   - Conversation metrics (duration, message count)

3. **foia_feedback** - User feedback on generated requests
   - Star ratings
   - Helpfulness scores
   - Outcome tracking (was it sent? did they get a response?)

4. **foia_request_analytics** - View for admin analytics
   - Requests by jurisdiction
   - Unique users
   - Average quality scores
   - Journalist/fee waiver statistics

## Implementation Tasks

### ✅ Phase 1: Database Setup (COMPLETE)
- [x] Design schema
- [x] Create D1 database
- [x] Run migration
- [x] Configure wrangler.toml bindings

### 🔨 Phase 2: Backend Integration (IN PROGRESS)

#### Update `foia-generator.ts` to Save to D1

When a document is generated, save to D1:

```typescript
// After generating document in processToolCall -> generate_foia_document
const requestId = uuidv4();

await env.DB.prepare(`
  INSERT INTO foia_requests (
    id, user_id, user_email, session_id,
    jurisdiction, jurisdiction_name, statute_name, statute_citation,
    agency_name, records_description,
    date_range_start, date_range_end,
    requester_name, requester_email, requester_phone, requester_address,
    is_journalist, is_resident, organization, purpose,
    fee_waiver_requested, exemption_arguments,
    document_blob, document_size, document_filename
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`).bind(
  requestId,
  session.userId || 'anonymous',
  profile.requesterInfo?.email,
  session_id,
  profile.jurisdiction,
  profile.jurisdictionName,
  profile.statuteName,
  profile.statuteCitation,
  profile.agencyName,
  profile.recordsDescription,
  profile.dateRange?.start,
  profile.dateRange?.end,
  profile.requesterInfo.name,
  profile.requesterInfo.email,
  profile.requesterInfo.phone,
  profile.requesterInfo.address,
  profile.requesterInfo.isJournalist ? 1 : 0,
  profile.requesterInfo.isResident ? 1 : 0,
  profile.requesterInfo.organization,
  profile.requesterInfo.purpose,
  profile.feeWaiverRequested ? 1 : 0,
  JSON.stringify(profile.exemptionArguments || []),
  result.documentBuffer,
  result.documentBuffer.length,
  `FOIA-Request-${profile.jurisdiction}-${date}.docx`
).run();

// Also save conversation history
await env.DB.prepare(`
  INSERT INTO foia_conversations (
    id, request_id, session_id, messages, tools_called, message_count
  ) VALUES (?, ?, ?, ?, ?, ?)
`).bind(
  uuidv4(),
  requestId,
  session_id,
  JSON.stringify(session.history),
  JSON.stringify(toolsCalled),
  session.history.length
).run();
```

#### New API Endpoints

**GET /api/foia-generator/my-requests**
- Returns all requests for the authenticated user
- Sorted by created_at DESC
- Returns metadata only (no BLOB)

**GET /api/foia-generator/request/:id/download**
- Downloads a specific request by ID
- Verifies user owns the request
- Serves the BLOB as .docx file

**POST /api/foia-generator/request/:id/feedback**
- Submit user feedback for a request
- Rating, helpfulness, outcome

**GET /api/foia-generator/admin/requests** (Admin only)
- Returns all requests with quality scores
- Filterable by jurisdiction, date range, quality
- For system improvement analysis

**PATCH /api/foia-generator/admin/requests/:id/quality** (Admin only)
- Update quality_score and quality_notes
- For manual review and training data

### 🎨 Phase 3: User Dashboard UI

#### Page: `/my-foia-requests`

**Features:**
- List all generated requests
- Filter by jurisdiction, date, status
- Download any request again
- Mark requests as "sent" and track responses
- Submit feedback

**UI Components:**
```typescript
// components/MyFOIARequests.tsx
- RequestsList (table/cards)
- RequestCard (jurisdiction, agency, date, status)
- DownloadButton
- FeedbackModal (star rating, outcome tracking)
- StatusUpdater (sent, responded, etc.)
```

### 👨‍💼 Phase 4: Admin Dashboard

#### Page: `/admin/foia-quality`

**Features:**
- View all generated requests
- Filter by quality score, jurisdiction
- Read full conversation history
- Review document quality
- Add quality scores and notes
- Analytics dashboard:
  - Requests per day/week
  - Top jurisdictions
  - Average quality trends
  - Success rate estimates

**UI Components:**
```typescript
// components/admin/FOIAQualityReview.tsx
- RequestsList with quality scores
- ConversationViewer (full message history)
- DocumentPreview
- QualityRatingForm (1-5 stars + notes)
- AnalyticsDashboard (charts)
```

### 📜 Phase 5: Privacy Policy Update

Add to `client/pages/Privacy.tsx`:

```markdown
## Data Collection for FOIA Generator

### What We Collect
When you use the FOIA Request Generator, we collect and store:
- **Request Information:** Jurisdiction, agency name, records description, requester details
- **Conversation History:** Your messages with the AI assistant
- **Generated Documents:** The complete FOIA request Word document

### How We Use This Data
We use your FOIA request data for the following purposes:

1. **Your Dashboard:** Store your requests so you can re-download them anytime
2. **System Improvement:** Analyze request quality to improve the AI assistant
3. **Success Tracking:** Understand which requests lead to successful outcomes
4. **Training Data:** Use anonymized requests to train future versions of the system

### Your Control
- ✅ You can download any of your past requests anytime
- ✅ You can delete your requests from your dashboard
- ✅ You can provide feedback to help us improve
- ✅ We anonymize data used for system improvements

### Data Retention
- Active requests: Stored indefinitely while your account is active
- Anonymized training data: Retained for system improvement purposes
- Upon account deletion: Personal info removed, requests anonymized
```

## Security Considerations

1. **Access Control:**
   - Users can only view/download their own requests
   - Admin endpoints require @theholetruth.org or @theholefoundation.org email
   - Document BLOBs are NOT exposed in list endpoints

2. **PII Protection:**
   - Requester contact info is stored encrypted (future enhancement)
   - Admin view can see data for quality review
   - Anonymization process removes PII before training

3. **Rate Limiting:**
   - API endpoints are rate-limited by Auth0 user ID
   - Prevent abuse of document generation

## Implementation Progress

- [x] Database schema designed
- [x] D1 database created
- [x] Migration run successfully
- [x] Wrangler.toml configured
- [ ] Update foia-generator.ts with D1 writes
- [ ] Create user dashboard API endpoints
- [ ] Create admin dashboard API endpoints
- [ ] Build user dashboard UI
- [ ] Build admin dashboard UI
- [ ] Update privacy policy
- [ ] Test end-to-end flow
- [ ] Deploy to staging

## Testing Checklist

### User Flow
- [ ] Generate a FOIA request
- [ ] Visit /my-foia-requests
- [ ] See the request in the list
- [ ] Click download and get the .docx file
- [ ] Mark request as "sent"
- [ ] Submit feedback (5 stars)

### Admin Flow
- [ ] Visit /admin/foia-quality (with admin account)
- [ ] See all generated requests
- [ ] View conversation history for a request
- [ ] Rate request quality (4/5 stars)
- [ ] Add quality notes
- [ ] View analytics dashboard

### Privacy
- [ ] User A cannot see User B's requests
- [ ] Non-admin cannot access /admin routes
- [ ] Privacy policy is displayed before first use
- [ ] User can delete their requests

## Future Enhancements

### Phase 2 Features
- Email notifications when response deadline approaches
- Calendar integration for tracking deadlines
- Appeal letter generation for denials
- Agency response upload and analysis

### Phase 3 Features
- Community success rate sharing
- Template library (popular request types)
- Agency responsiveness ratings
- Collaborative request campaigns

---

**Next Steps:** Update `foia-generator.ts` to write to D1 when documents are generated.
