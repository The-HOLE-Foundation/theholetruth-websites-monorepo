// Shared types for HOLE Foundation projects
export interface FOIARequest {
  id: string;
  user_id?: string;
  state_code: string;
  agency_name: string;
  document_type: string;
  description: string;
  request_date: string;
  expected_response_date?: string;
  actual_response_date?: string;
  status: "draft" | "submitted" | "in_progress" | "received" | "denied";
  was_ai_handled: boolean;
  outcome_success?: boolean;
  user_satisfaction?: number;
  agent_feedback?: string;
  unexpected_request?: boolean;
  created_at: string;
  updated_at: string;
}

export interface CookieConsent {
  analytics: boolean;
  research: boolean;
  marketing: boolean;
  functional: boolean;
}

export interface UserAnalytics {
  session_id: string;
  action_type:
    | "page_view"
    | "state_select"
    | "exemption_view"
    | "request_submit";
  page_url: string;
  state_code?: string;
  timestamp: string;
}

export interface CourtCase {
  id: string;
  case_name: string;
  court_jurisdiction: string;
  state_codes: string[];
  case_status: "pending" | "resolved" | "appealed";
  related_foia_requests?: string[];
  description: string;
  case_date: string;
  ruling_or_outcome?: string;
  research_relevant: boolean;
  created_at: string;
  updated_at: string;
}
