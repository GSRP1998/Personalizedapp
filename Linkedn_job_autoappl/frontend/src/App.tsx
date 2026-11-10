import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Dashboard } from './pages/Dashboard';
import { Candidates } from './pages/Candidates';
import { Jobs } from './pages/Jobs';
import { EmailCenter } from './pages/EmailCenter';
import { Automation } from './pages/Automation';
import { ApplicationHistory } from './pages/History';
import { api } from './services/api';
import { 
  Candidate, 
  JobPost, 
  JobMatch, 
  EmailDraft, 
  SentApplication, 
  DashboardOverview, 
  SchedulerStatus, 
  SchedulerLog,
  GmailStatus,
  CandidateSkill
} from './types';

export function App() {
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [overview, setOverview] = useState<DashboardOverview | null>(null);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [jobs, setJobs] = useState<JobPost[]>([]);
  const [matches, setMatches] = useState<JobMatch[]>([]);
  const [drafts, setDrafts] = useState<EmailDraft[]>([]);
  const [history, setHistory] = useState<SentApplication[]>([]);
  const [schedulerStatus, setSchedulerStatus] = useState<SchedulerStatus | null>(null);
  const [logs, setLogs] = useState<SchedulerLog[]>([]);
  const [gmailStatus, setGmailStatus] = useState<GmailStatus | null>(null);
  const [settingsMap, setSettingsMap] = useState<Record<string, any>>({});
  
  const [loading, setLoading] = useState<boolean>(true);
  const [isTriggering, setIsTriggering] = useState<boolean>(false);
  const [isDownloadingReport, setIsDownloadingReport] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleDownloadReport = async () => {
    setIsDownloadingReport(true);
    try {
      await api.downloadDailyReport();
      showToast('Daily Excel Report (.xlsx) downloaded successfully!');
    } catch (err: any) {
      showToast(`Error downloading report: ${err.message}`);
    } finally {
      setIsDownloadingReport(false);
    }
  };

  const loadData = async () => {
    try {
      const [
        overviewData,
        candidatesData,
        jobsData,
        matchesData,
        draftsData,
        historyData,
        schedData,
        logsData,
        gmailData,
        settingsData
      ] = await Promise.all([
        api.getOverview().catch(() => null),
        api.getCandidates().catch(() => []),
        api.getJobs().catch(() => []),
        api.getMatches().catch(() => []),
        api.getDrafts().catch(() => []),
        api.getHistory().catch(() => []),
        api.getSchedulerStatus().catch(() => null),
        api.getSchedulerLogs().catch(() => []),
        api.getGmailStatus().catch(() => null),
        api.getSettings().catch(() => ({}))
      ]);

      if (overviewData) setOverview(overviewData);
      setCandidates(candidatesData);
      setJobs(jobsData);
      setMatches(matchesData);
      setDrafts(draftsData);
      setHistory(historyData);
      if (schedData) setSchedulerStatus(schedData);
      setLogs(logsData);
      if (gmailData) setGmailStatus(gmailData);
      setSettingsMap(settingsData);
    } catch (err) {
      console.error('Error loading data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    // Poll updates every 20 seconds
    const interval = setInterval(loadData, 20000);
    return () => clearInterval(interval);
  }, []);

  // Action Handlers
  const handleToggleScheduler = async () => {
    if (schedulerStatus?.is_running) {
      const updated = await api.stopScheduler();
      setSchedulerStatus(updated);
      showToast('Scheduler paused.');
    } else {
      const updated = await api.startScheduler();
      setSchedulerStatus(updated);
      showToast('Scheduler started.');
    }
    loadData();
  };

  const handleTriggerCycleNow = async () => {
    setIsTriggering(true);
    try {
      await api.triggerSchedulerNow();
      showToast('Automation cycle executed: Newly discovered jobs matched & drafts prepared!');
      await loadData();
    } catch (err: any) {
      showToast(`Error running cycle: ${err.message}`);
    } finally {
      setIsTriggering(false);
    }
  };

  const handleApproveAndSend = async (draftId: number) => {
    try {
      await api.sendDraft(draftId);
      showToast('Application email sent successfully via Gmail API!');
      await loadData();
    } catch (err: any) {
      showToast(`Send failed: ${err.message}`);
    }
  };

  const handleGenerateDraft = async (matchId: number) => {
    try {
      const draft = await api.generateDraftForMatch(matchId);
      showToast(`Application draft created for ${draft.recipient_name || 'Recruiter'}!`);
      await loadData();
      setActiveTab('emails');
    } catch (err: any) {
      showToast(`Draft generation error: ${err.message}`);
    }
  };

  const handleCreateCandidate = async (candidateData: Partial<Candidate>) => {
    try {
      await api.createCandidate(candidateData);
      showToast('Candidate profile created successfully!');
      await loadData();
    } catch (err: any) {
      showToast(`Error: ${err.message}`);
    }
  };

  const handleUpdateCandidate = async (id: number, data: Partial<Candidate>) => {
    try {
      await api.updateCandidate(id, data);
      showToast('Profile updated!');
      await loadData();
    } catch (err: any) {
      showToast(`Error: ${err.message}`);
    }
  };

  const handleDeleteCandidate = async (id: number) => {
    try {
      await api.deleteCandidate(id);
      showToast('Candidate deleted.');
      await loadData();
    } catch (err: any) {
      showToast(`Error: ${err.message}`);
    }
  };

  const handleUploadResume = async (candidateId: number, file: File) => {
    try {
      const res = await api.uploadResume(candidateId, file);
      showToast(`Resume uploaded! Extracted ${res.extracted_keywords?.length || 0} SAP keywords.`);
      await loadData();
    } catch (err: any) {
      showToast(`Upload error: ${err.message}`);
    }
  };

  const handleAddSkill = async (candidateId: number, skill: CandidateSkill) => {
    try {
      await api.addSkill(candidateId, skill);
      showToast(`Skill ${skill.skill_name} added!`);
      await loadData();
    } catch (err: any) {
      showToast(`Error: ${err.message}`);
    }
  };

  const handleDeleteSkill = async (candidateId: number, skillId: number) => {
    try {
      await api.deleteSkill(candidateId, skillId);
      showToast('Skill removed.');
      await loadData();
    } catch (err: any) {
      showToast(`Error: ${err.message}`);
    }
  };

  const handleUpdateDraft = async (id: number, data: { subject?: string; body_text?: string; recipient_email?: string }) => {
    try {
      await api.updateDraft(id, data);
      showToast('Draft updated.');
      await loadData();
    } catch (err: any) {
      showToast(`Error: ${err.message}`);
    }
  };

  const handleApproveDraft = async (id: number) => {
    try {
      await api.approveDraft(id);
      showToast('Draft approved.');
      await loadData();
    } catch (err: any) {
      showToast(`Error: ${err.message}`);
    }
  };

  const handleRejectDraft = async (id: number) => {
    try {
      await api.rejectDraft(id);
      showToast('Draft rejected.');
      await loadData();
    } catch (err: any) {
      showToast(`Error: ${err.message}`);
    }
  };

  const handleSaveSettings = async (newSettings: Record<string, string>) => {
    try {
      await api.updateSettings(newSettings);
      showToast('Settings saved successfully.');
      await loadData();
    } catch (err: any) {
      showToast(`Error saving settings: ${err.message}`);
    }
  };

  const pendingApprovalsCount = drafts.filter(d => d.status === 'Pending Approval').length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-blue-600 text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-2xl border border-blue-400/40 animate-bounce">
          {toastMessage}
        </div>
      )}

      {/* Navbar Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        pendingApprovalsCount={pendingApprovalsCount}
        schedulerStatus={schedulerStatus || undefined}
        onToggleScheduler={handleToggleScheduler}
        onTriggerNow={handleTriggerCycleNow}
        isTriggering={isTriggering}
        onDownloadDailyReport={handleDownloadReport}
        isDownloadingReport={isDownloadingReport}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-3">
            <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
            <span className="text-sm text-slate-400">Loading SAP Job Hunter System...</span>
          </div>
        ) : (
          <>
            {activeTab === 'overview' && (
              <Dashboard
                overview={overview}
                topMatches={matches}
                pendingDrafts={drafts.filter(d => d.status === 'Pending Approval')}
                history={history}
                onNavigateTab={setActiveTab}
                onApproveAndSend={handleApproveAndSend}
                onGenerateDraft={handleGenerateDraft}
                onTriggerDiscovery={handleTriggerCycleNow}
                isTriggering={isTriggering}
                onDownloadReport={handleDownloadReport}
                isDownloadingReport={isDownloadingReport}
              />
            )}

            {activeTab === 'candidates' && (
              <Candidates
                candidates={candidates}
                onRefresh={loadData}
                onCreateCandidate={handleCreateCandidate}
                onUpdateCandidate={handleUpdateCandidate}
                onDeleteCandidate={handleDeleteCandidate}
                onUploadResume={handleUploadResume}
                onAddSkill={handleAddSkill}
                onDeleteSkill={handleDeleteSkill}
              />
            )}

            {activeTab === 'jobs' && (
              <Jobs
                jobs={jobs}
                matches={matches}
                history={history}
                onGenerateDraft={handleGenerateDraft}
                onTriggerDiscovery={handleTriggerCycleNow}
                isTriggering={isTriggering}
                onNavigateTab={setActiveTab}
                onDownloadReport={handleDownloadReport}
                isDownloadingReport={isDownloadingReport}
              />
            )}

            {activeTab === 'emails' && (
              <EmailCenter
                drafts={drafts}
                gmailStatus={gmailStatus}
                onRefresh={loadData}
                onUpdateDraft={handleUpdateDraft}
                onApproveDraft={handleApproveDraft}
                onRejectDraft={handleRejectDraft}
                onSendDraft={handleApproveAndSend}
              />
            )}

            {activeTab === 'automation' && (
              <Automation
                schedulerStatus={schedulerStatus}
                logs={logs}
                settingsMap={settingsMap}
                onToggleScheduler={handleToggleScheduler}
                onTriggerNow={handleTriggerCycleNow}
                onSaveSettings={handleSaveSettings}
                isTriggering={isTriggering}
              />
            )}

            {activeTab === 'history' && (
              <ApplicationHistory history={history} />
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-900/60 py-4 text-center text-xs text-slate-400">
        SAP Job Hunter • AI-Powered LinkedIn Job Monitoring & Autonomous Email Application System
      </footer>
    </div>
  );
}

export default App;
