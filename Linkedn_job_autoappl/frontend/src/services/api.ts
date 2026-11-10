import {
  Candidate,
  JobPost,
  JobMatch,
  EmailDraft,
  SentApplication,
  DashboardOverview,
  SchedulerStatus,
  SchedulerLog,
  GmailStatus
} from '../types';

const BASE_URL = '/api';

export const api = {
  // Overview Stats
  async getOverview(): Promise<DashboardOverview> {
    const res = await fetch(`${BASE_URL}/stats/overview`);
    if (!res.ok) throw new Error('Failed to fetch dashboard overview');
    return res.json();
  },

  // Candidates
  async getCandidates(module?: string): Promise<Candidate[]> {
    const url = module ? `${BASE_URL}/candidates?module=${encodeURIComponent(module)}` : `${BASE_URL}/candidates`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch candidates');
    return res.json();
  },

  async getCandidate(id: number): Promise<Candidate> {
    const res = await fetch(`${BASE_URL}/candidates/${id}`);
    if (!res.ok) throw new Error('Failed to fetch candidate');
    return res.json();
  },

  async createCandidate(candidateData: Partial<Candidate>): Promise<Candidate> {
    const res = await fetch(`${BASE_URL}/candidates`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(candidateData)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || 'Failed to create candidate');
    }
    return res.json();
  },

  async updateCandidate(id: number, data: Partial<Candidate>): Promise<Candidate> {
    const res = await fetch(`${BASE_URL}/candidates/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || 'Failed to update candidate');
    }
    return res.json();
  },

  async deleteCandidate(id: number): Promise<void> {
    const res = await fetch(`${BASE_URL}/candidates/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete candidate');
  },

  async uploadResume(candidateId: number, file: File): Promise<any> {
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch(`${BASE_URL}/candidates/${candidateId}/resume`, {
      method: 'POST',
      body: formData
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || 'Failed to upload resume');
    }
    return res.json();
  },

  async addSkill(candidateId: number, skill: { skill_name: string; category: string; proficiency_level: string; years_of_experience: number }): Promise<any> {
    const res = await fetch(`${BASE_URL}/candidates/${candidateId}/skills`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(skill)
    });
    if (!res.ok) throw new Error('Failed to add skill');
    return res.json();
  },

  async testSMTP(sender_email: string, gmail_app_password: string): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`${BASE_URL}/candidates/test-smtp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sender_email, gmail_app_password })
    });
    return res.json();
  },

  async verifyCandidateSMTP(candidateId: number): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`${BASE_URL}/candidates/${candidateId}/verify-smtp`, {
      method: 'POST'
    });
    return res.json();
  },

  async deleteSkill(candidateId: number, skillId: number): Promise<void> {
    const res = await fetch(`${BASE_URL}/candidates/${candidateId}/skills/${skillId}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete skill');
  },

  // Jobs
  async getJobs(params?: { module?: string; location?: string; has_email?: boolean; work_mode?: string; exclude_applied?: boolean; candidate_id?: number; limit?: number }): Promise<JobPost[]> {
    const query = new URLSearchParams();
    if (params?.module) query.append('module', params.module);
    if (params?.location) query.append('location', params.location);
    if (params?.has_email !== undefined) query.append('has_email', String(params.has_email));
    if (params?.work_mode) query.append('work_mode', params.work_mode);
    if (params?.exclude_applied !== undefined) query.append('exclude_applied', String(params.exclude_applied));
    if (params?.candidate_id) query.append('candidate_id', String(params.candidate_id));
    query.append('limit', String(params?.limit || 10000));

    const res = await fetch(`${BASE_URL}/jobs?${query.toString()}`);
    if (!res.ok) throw new Error('Failed to fetch jobs');
    return res.json();
  },

  async triggerJobDiscovery(): Promise<{ status: string; new_jobs_discovered: number; message: string }> {
    const res = await fetch(`${BASE_URL}/jobs/discover/trigger`, { method: 'POST' });
    if (!res.ok) throw new Error('Failed to trigger job discovery');
    return res.json();
  },

  // Matches
  async getMatches(params?: { candidate_id?: number; classification?: string; is_eligible?: boolean; min_score?: number; exclude_applied?: boolean; limit?: number }): Promise<JobMatch[]> {
    const query = new URLSearchParams();
    if (params?.candidate_id) query.append('candidate_id', String(params.candidate_id));
    if (params?.classification) query.append('classification', params.classification);
    if (params?.is_eligible !== undefined) query.append('is_eligible', String(params.is_eligible));
    if (params?.min_score) query.append('min_score', String(params.min_score));
    if (params?.exclude_applied !== undefined) query.append('exclude_applied', String(params.exclude_applied));
    query.append('limit', String(params?.limit || 15000));

    const res = await fetch(`${BASE_URL}/matches?${query.toString()}`);
    if (!res.ok) throw new Error('Failed to fetch matches');
    return res.json();
  },

  async triggerMatching(): Promise<{ status: string; matches_evaluated: number; message: string }> {
    const res = await fetch(`${BASE_URL}/matches/evaluate`, { method: 'POST' });
    if (!res.ok) throw new Error('Failed to evaluate matches');
    return res.json();
  },

  // Emails
  async getDrafts(status_filter?: string): Promise<EmailDraft[]> {
    const url = status_filter ? `${BASE_URL}/emails/drafts?status_filter=${encodeURIComponent(status_filter)}` : `${BASE_URL}/emails/drafts`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch drafts');
    return res.json();
  },

  async updateDraft(id: number, data: { subject?: string; body_text?: string; recipient_email?: string }): Promise<EmailDraft> {
    const res = await fetch(`${BASE_URL}/emails/drafts/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Failed to update draft');
    return res.json();
  },

  async approveDraft(id: number): Promise<EmailDraft> {
    const res = await fetch(`${BASE_URL}/emails/drafts/${id}/approve`, { method: 'POST' });
    if (!res.ok) throw new Error('Failed to approve draft');
    return res.json();
  },

  async rejectDraft(id: number): Promise<EmailDraft> {
    const res = await fetch(`${BASE_URL}/emails/drafts/${id}/reject`, { method: 'POST' });
    if (!res.ok) throw new Error('Failed to reject draft');
    return res.json();
  },

  async sendDraft(id: number): Promise<SentApplication> {
    const res = await fetch(`${BASE_URL}/emails/drafts/${id}/send`, { method: 'POST' });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || 'Failed to send email');
    }
    return res.json();
  },

  async generateDraftForMatch(matchId: number): Promise<EmailDraft> {
    const res = await fetch(`${BASE_URL}/emails/generate-for-match/${matchId}`, { method: 'POST' });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || 'Failed to generate email draft');
    }
    return res.json();
  },

  async getHistory(): Promise<SentApplication[]> {
    const res = await fetch(`${BASE_URL}/emails/history`);
    if (!res.ok) throw new Error('Failed to fetch application history');
    return res.json();
  },

  async getGmailStatus(): Promise<GmailStatus> {
    const res = await fetch(`${BASE_URL}/emails/gmail/status`);
    if (!res.ok) throw new Error('Failed to fetch Gmail status');
    return res.json();
  },

  // Scheduler
  async getSchedulerStatus(): Promise<SchedulerStatus> {
    const res = await fetch(`${BASE_URL}/scheduler/status`);
    if (!res.ok) throw new Error('Failed to fetch scheduler status');
    return res.json();
  },

  async startScheduler(intervalMinutes?: number): Promise<SchedulerStatus> {
    const res = await fetch(`${BASE_URL}/scheduler/start`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ interval_minutes: intervalMinutes || 60 })
    });
    if (!res.ok) throw new Error('Failed to start scheduler');
    return res.json();
  },

  async stopScheduler(): Promise<SchedulerStatus> {
    const res = await fetch(`${BASE_URL}/scheduler/stop`, { method: 'POST' });
    if (!res.ok) throw new Error('Failed to stop scheduler');
    return res.json();
  },

  async triggerSchedulerNow(): Promise<{ status: string; message: string }> {
    const res = await fetch(`${BASE_URL}/scheduler/trigger`, { method: 'POST' });
    if (!res.ok) throw new Error('Failed to trigger scheduler');
    return res.json();
  },

  async getSchedulerLogs(): Promise<SchedulerLog[]> {
    const res = await fetch(`${BASE_URL}/scheduler/logs`);
    if (!res.ok) throw new Error('Failed to fetch scheduler logs');
    return res.json();
  },

  // Settings
  async getSettings(): Promise<Record<string, { value: string; description: string; updated_at: string }>> {
    const res = await fetch(`${BASE_URL}/settings`);
    if (!res.ok) throw new Error('Failed to fetch settings');
    return res.json();
  },

  async updateSettings(settingsMap: Record<string, string>): Promise<any> {
    const res = await fetch(`${BASE_URL}/settings`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ settings: settingsMap })
    });
    if (!res.ok) throw new Error('Failed to update settings');
    return res.json();
  },

  // Daily Consolidated Excel Report
  async downloadDailyReport(): Promise<void> {
    const res = await fetch(`${BASE_URL}/reports/daily-excel`);
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || 'Failed to download daily Excel report');
    }
    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const today = new Date().toISOString().split('T')[0];
    a.download = `SAP_Job_Hunter_Daily_Report_${today}.xlsx`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);
  }
};

