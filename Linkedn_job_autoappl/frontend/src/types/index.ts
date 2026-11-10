export interface CandidateSkill {
  id?: number;
  candidate_id?: number;
  skill_name: string;
  category: string;
  proficiency_level: string;
  years_of_experience: number;
}

export interface Resume {
  id: number;
  candidate_id: number;
  original_filename: string;
  stored_filename: string;
  file_size: number;
  mime_type: string;
  parsed_text?: string;
  extracted_keywords: string[];
  uploaded_at: string;
}

export interface Candidate {
  id: number;
  full_name: string;
  email: string;
  phone?: string;
  current_location: string;
  preferred_locations: string[];
  notice_period_days: number;
  current_ctc?: string;
  expected_ctc?: string;
  primary_sap_module: string;
  secondary_sap_modules: string[];
  total_experience_years: number;
  relevant_sap_experience_years: number;
  min_target_experience: number;
  max_target_experience: number;
  preferred_work_modes: string[];
  search_keywords: string[];
  is_active: boolean;
  sender_email?: string;
  gmail_app_password?: string;
  skills: CandidateSkill[];
  resumes: Resume[];
  created_at: string;
  updated_at: string;
}

export interface JobPost {
  id: number;
  external_id?: string;
  source: string;
  title: string;
  company_name: string;
  description: string;
  required_sap_module: string;
  required_min_exp: number;
  required_max_exp: number;
  location: string;
  work_mode: string;
  posting_date?: string;
  job_url: string;
  recruiter_name?: string;
  recruiter_email?: string;
  is_active: boolean;
  is_applied?: boolean;
  raw_metadata?: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface JobMatch {
  id: number;
  job_id: number;
  candidate_id: number;
  match_score: number;
  sap_module_score: number;
  experience_score: number;
  skills_score: number;
  location_score: number;
  title_score: number;
  match_classification: 'Excellent Match' | 'Good Match' | 'Moderate Match' | 'Not Recommended' | string;
  is_eligible: boolean;
  is_applied?: boolean;
  eligibility_reason?: string;
  matched_skills: string[];
  created_at: string;
  updated_at: string;
  candidate?: Candidate;
  job?: JobPost;
}

export interface EmailDraft {
  id: number;
  match_id: number;
  candidate_id: number;
  job_id: number;
  recipient_email: string;
  recipient_name?: string;
  subject: string;
  body_text: string;
  body_html?: string;
  resume_path?: string;
  status: 'Pending Approval' | 'Approved' | 'Sent' | 'Rejected' | 'Failed';
  ai_model_used: string;
  created_at: string;
  updated_at: string;
  candidate?: Candidate;
  job?: JobPost;
}

export interface SentApplication {
  id: number;
  draft_id?: number;
  candidate_id: number;
  job_id: number;
  recipient_email: string;
  subject: string;
  gmail_message_id?: string;
  gmail_thread_id?: string;
  status: 'Sent' | 'Failed';
  error_message?: string;
  sent_at: string;
  candidate?: Candidate;
  job?: JobPost;
  draft?: EmailDraft;
}

export interface DashboardOverview {
  total_jobs_discovered: number;
  unapplied_jobs_count?: number;
  total_candidates: number;
  excellent_matches: number;
  good_matches: number;
  emails_awaiting_approval: number;
  emails_sent: number;
  jobs_rejected_by_matching_rules: number;
  scheduler_is_running: boolean;
  scheduler_interval_minutes: number;
  next_run_time?: string;
}

export interface SchedulerStatus {
  is_running: boolean;
  interval_minutes: number;
  next_run_time?: string;
  last_run_time?: string;
  job_count: number;
}

export interface SchedulerLog {
  id: number;
  execution_time: string;
  status: string;
  jobs_discovered_count: number;
  matches_found_count: number;
  emails_drafted_count: number;
  duration_seconds: number;
  error_details?: string;
}

export interface GmailStatus {
  connected: boolean;
  email_address?: string;
  messages_total?: number;
  status: string;
}

