import React, { useState } from 'react';
import { 
  Briefcase, 
  CheckCircle2, 
  Clock, 
  Send, 
  Sparkles, 
  ArrowRight, 
  ExternalLink, 
  AlertTriangle,
  MailCheck,
  UserCheck,
  FileSpreadsheet
} from 'lucide-react';
import { MetricCard } from '../components/MetricCard';
import { DashboardOverview, JobMatch, EmailDraft, SentApplication } from '../types';

interface DashboardProps {
  overview: DashboardOverview | null;
  topMatches: JobMatch[];
  pendingDrafts: EmailDraft[];
  history?: SentApplication[];
  onNavigateTab: (tab: string) => void;
  onApproveAndSend: (draftId: number) => void;
  onGenerateDraft: (matchId: number) => void;
  onTriggerDiscovery: () => void;
  isTriggering: boolean;
  onDownloadReport?: () => void;
  isDownloadingReport?: boolean;
}

export const Dashboard: React.FC<DashboardProps> = ({
  overview,
  topMatches,
  pendingDrafts,
  history = [],
  onNavigateTab,
  onApproveAndSend,
  onGenerateDraft,
  onTriggerDiscovery,
  isTriggering,
  onDownloadReport,
  isDownloadingReport
}) => {
  const [sendingDraftId, setSendingDraftId] = useState<number | null>(null);
  const [generatingMatchId, setGeneratingMatchId] = useState<number | null>(null);

  // Track applied jobs to strictly exclude from Discover Dashboard opportunities
  const appliedJobIds = new Set(
    (history || [])
      .filter((h) => h.status === 'Sent')
      .map((h) => h.job_id)
  );

  const unappliedTopMatches = topMatches.filter(
    (m) => !m.is_applied && !appliedJobIds.has(m.job_id)
  );

  const handleApproveSend = async (draftId: number) => {
    setSendingDraftId(draftId);
    try {
      await onApproveAndSend(draftId);
    } finally {
      setSendingDraftId(null);
    }
  };

  const handleGenerate = async (matchId: number) => {
    setGeneratingMatchId(matchId);
    try {
      await onGenerateDraft(matchId);
    } finally {
      setGeneratingMatchId(null);
    }
  };

  return (
    <div className="space-y-8">
      {/* Banner & Quick Status */}
      <div className="bg-gradient-to-r from-blue-900/40 via-indigo-900/30 to-slate-900 border border-blue-800/40 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
        <div className="max-w-2xl">
          <div className="flex items-center space-x-2 text-blue-400 font-semibold text-xs tracking-wider uppercase mb-2">
            <Sparkles className="w-4 h-4" />
            <span>Autonomous SAP Career Agent</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Welcome to SAP Job Hunter
          </h1>
          <p className="text-slate-300 text-sm mt-2 leading-relaxed">
            Continuous hourly monitoring across LinkedIn and enterprise feeds across all SAP modules (SD, MM, FICO, ABAP, PP, EWM, HANA, SuccessFactors, CPI/BTP, Security/GRC, PM/QM). Intelligently scoring module compatibility, validating strict experience eligibility, and drafting personalized applications.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {onDownloadReport && (
            <button
              onClick={onDownloadReport}
              disabled={isDownloadingReport}
              className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-emerald-600/30 transition-all cursor-pointer disabled:opacity-50"
              title="Download consolidated Excel report (.xlsx) of Discovered Jobs & Sent Applications"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>{isDownloadingReport ? 'Exporting...' : 'Daily Excel Report'}</span>
            </button>
          )}
          <button
            onClick={onTriggerDiscovery}
            disabled={isTriggering}
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-blue-600/30 transition-all cursor-pointer disabled:opacity-50"
          >
            <Sparkles className={`w-4 h-4 ${isTriggering ? 'animate-spin' : ''}`} />
            <span>{isTriggering ? 'Discovering Jobs...' : 'Discover Jobs Now'}</span>
          </button>
          <button
            onClick={() => onNavigateTab('emails')}
            className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer"
          >
            <span>Review Pending Emails</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 6 Key Overview Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <MetricCard
          title="Jobs Discovered"
          value={overview?.total_jobs_discovered ?? 0}
          subtitle={
            overview?.unapplied_jobs_count !== undefined
              ? `${overview.unapplied_jobs_count} unapplied • ${overview.emails_sent} sent`
              : 'Monitored SAP postings'
          }
          icon={Briefcase}
          colorScheme="blue"
          onClick={() => onNavigateTab('jobs')}
        />
        <MetricCard
          title="Unapplied Leads"
          value={overview?.unapplied_jobs_count ?? 0}
          subtitle="Open for outreach"
          icon={UserCheck}
          colorScheme="indigo"
          onClick={() => onNavigateTab('jobs')}
        />
        <MetricCard
          title="Excellent Matches"
          value={overview?.excellent_matches ?? 0}
          subtitle="Score 85–100%"
          icon={CheckCircle2}
          colorScheme="emerald"
          onClick={() => onNavigateTab('jobs')}
        />
        <MetricCard
          title="Good Matches"
          value={overview?.good_matches ?? 0}
          subtitle="Score 70–84%"
          icon={Sparkles}
          colorScheme="indigo"
          onClick={() => onNavigateTab('jobs')}
        />
        <MetricCard
          title="Awaiting Approval"
          value={overview?.emails_awaiting_approval ?? 0}
          subtitle="Drafted applications"
          icon={Clock}
          colorScheme="amber"
          onClick={() => onNavigateTab('emails')}
        />
        <MetricCard
          title="Applications Sent"
          value={overview?.emails_sent ?? 0}
          subtitle="Via Gmail API"
          icon={Send}
          colorScheme="purple"
          onClick={() => onNavigateTab('history')}
        />
      </div>

      {/* Pending Approval Section */}
      {pendingDrafts && pendingDrafts.length > 0 && (
        <div className="bg-slate-900 border border-amber-900/50 rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-amber-400" />
              <h2 className="text-lg font-bold text-white">Application Emails Awaiting Your Approval</h2>
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-950 text-amber-400 border border-amber-800 font-semibold">
                {pendingDrafts.length} Action Needed
              </span>
            </div>
            <button
              onClick={() => onNavigateTab('emails')}
              className="text-xs text-amber-400 hover:text-amber-300 font-medium flex items-center space-x-1"
            >
              <span>View All in Email Center</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pendingDrafts.slice(0, 4).map((draft) => (
              <div key={draft.id} className="bg-slate-800/70 border border-slate-700 rounded-xl p-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                    <span className="font-semibold text-blue-400">{draft.candidate?.full_name} ({draft.candidate?.primary_sap_module})</span>
                    <span>{draft.job?.company_name}</span>
                  </div>
                  <h3 className="text-sm font-bold text-white line-clamp-1">{draft.subject}</h3>
                  <p className="text-xs text-slate-400 mt-2 line-clamp-2 italic">
                    "{draft.body_text.slice(0, 150)}..."
                  </p>
                  <div className="mt-2 text-xs text-slate-400 flex items-center space-x-2">
                    <span>To: <strong className="text-slate-200">{draft.recipient_email}</strong></span>
                    {draft.resume_path && (
                      <span className="text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-800/40 text-[10px]">
                        Resume Attached
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-700/60 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">AI: {draft.ai_model_used}</span>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => onNavigateTab('emails')}
                      className="px-2.5 py-1 text-xs rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleApproveSend(draft.id)}
                      disabled={sendingDraftId === draft.id}
                      className="px-3 py-1 text-xs rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium flex items-center space-x-1 shadow-sm"
                    >
                      <MailCheck className="w-3.5 h-3.5" />
                      <span>{sendingDraftId === draft.id ? 'Sending...' : 'Approve & Send'}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Top Scored Job Matches Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-blue-400" />
            <h2 className="text-lg font-bold text-white">Top Evaluated Job Opportunities</h2>
            {appliedJobIds.size > 0 && (
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300 font-medium">
                {appliedJobIds.size} already applied (hidden)
              </span>
            )}
          </div>
          <button
            onClick={() => onNavigateTab('jobs')}
            className="text-xs text-blue-400 hover:text-blue-300 font-medium flex items-center space-x-1 self-start sm:self-auto"
          >
            <span>View All Jobs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="bg-slate-800/60 text-xs text-slate-400 uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4 rounded-l-lg">Job Title & Company</th>
                <th className="py-3 px-4">SAP Module</th>
                <th className="py-3 px-4">Candidate Matched</th>
                <th className="py-3 px-4">Required Exp</th>
                <th className="py-3 px-4">Match Score</th>
                <th className="py-3 px-4">Eligibility</th>
                <th className="py-3 px-4 rounded-r-lg text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {unappliedTopMatches && unappliedTopMatches.length > 0 ? (
                unappliedTopMatches.slice(0, 6).map((match) => {
                  const isExcellent = match.match_score >= 85;
                  const isGood = match.match_score >= 70 && match.match_score < 85;

                  return (
                    <tr key={match.id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-3.5 px-4 font-medium text-white">
                        <div className="flex items-center space-x-2">
                          <span className="font-semibold">{match.job?.title}</span>
                        </div>
                        <span className="text-xs text-slate-400">{match.job?.company_name} • {match.job?.location}</span>
                      </td>

                      <td className="py-3.5 px-4">
                        <span className="text-xs px-2.5 py-1 rounded-full bg-blue-950 text-blue-300 border border-blue-800 font-medium">
                          {match.job?.required_sap_module}
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="font-medium text-white">{match.candidate?.full_name}</div>
                        <div className="text-xs text-slate-400">{match.candidate?.relevant_sap_experience_years} yrs SAP exp</div>
                      </td>

                      <td className="py-3.5 px-4 text-xs text-slate-300">
                        {match.job?.required_min_exp}–{match.job?.required_max_exp} yrs
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="flex items-center space-x-2">
                          <span className={`text-xs px-2.5 py-1 rounded-lg font-bold ${
                            isExcellent ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' :
                            isGood ? 'bg-blue-950 text-blue-300 border border-blue-800' :
                            'bg-slate-800 text-slate-400'
                          }`}>
                            {match.match_score}%
                          </span>
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        {match.is_eligible ? (
                          <span className="text-xs text-emerald-400 font-medium flex items-center space-x-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Eligible</span>
                          </span>
                        ) : (
                          <span className="text-xs text-rose-400 font-medium flex items-center space-x-1" title={match.eligibility_reason}>
                            <AlertTriangle className="w-3.5 h-3.5" />
                            <span>Out of Range</span>
                          </span>
                        )}
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          {match.job?.job_url && (
                            <a
                              href={match.job.job_url}
                              target="_blank"
                              rel="noreferrer"
                              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
                              title="View Job Posting"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                          {match.job?.recruiter_email ? (
                            <button
                              onClick={() => handleGenerate(match.id)}
                              disabled={generatingMatchId === match.id}
                              className="px-2.5 py-1 text-xs rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium transition-colors"
                              title="Generate AI Application Draft"
                            >
                              {generatingMatchId === match.id ? 'Drafting...' : 'Draft Email'}
                            </button>
                          ) : (
                            <span className="text-[11px] text-slate-500 italic">Email Not Listed</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400 text-sm">
                    {appliedJobIds.size > 0 ? (
                      <div className="flex flex-col items-center justify-center space-y-2">
                        <span className="text-emerald-400 font-medium">
                          ✓ All top evaluated opportunities have already been applied to ({appliedJobIds.size} sent).
                        </span>
                        <div className="flex space-x-3 mt-1">
                          <button
                            onClick={() => onNavigateTab('history')}
                            className="text-xs text-blue-400 hover:text-blue-300 underline"
                          >
                            View Application History
                          </button>
                          <span className="text-slate-600">•</span>
                          <button
                            onClick={onTriggerDiscovery}
                            className="text-xs text-blue-400 hover:text-blue-300 underline"
                          >
                            Scan New Feeds Now
                          </button>
                        </div>
                      </div>
                    ) : (
                      'No job matches evaluated yet. Click "Discover Jobs Now" to begin.'
                    )}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

