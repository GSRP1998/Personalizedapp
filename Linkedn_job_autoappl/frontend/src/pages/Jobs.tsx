import React, { useState } from 'react';
import { 
  Briefcase, 
  Search, 
  Filter, 
  ExternalLink, 
  Mail, 
  MapPin, 
  Building2, 
  Sparkles, 
  Eye, 
  CheckCircle, 
  AlertCircle,
  FileSpreadsheet
} from 'lucide-react';
import { JobPost, JobMatch, SentApplication } from '../types';

interface JobsPageProps {
  jobs: JobPost[];
  matches: JobMatch[];
  history?: SentApplication[];
  onGenerateDraft: (matchId: number) => Promise<void>;
  onTriggerDiscovery: () => Promise<void>;
  isTriggering: boolean;
  onNavigateTab?: (tab: string) => void;
  onDownloadReport?: () => void;
  isDownloadingReport?: boolean;
}

export const Jobs: React.FC<JobsPageProps> = ({
  jobs,
  matches,
  history = [],
  onGenerateDraft,
  onTriggerDiscovery,
  isTriggering,
  onNavigateTab,
  onDownloadReport,
  isDownloadingReport
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [moduleFilter, setModuleFilter] = useState('');
  const [emailFilter, setEmailFilter] = useState<'all' | 'has_email' | 'no_email'>('all');
  const [workModeFilter, setWorkModeFilter] = useState('');
  const [applicationFilter, setApplicationFilter] = useState<'unapplied' | 'all' | 'applied'>('unapplied');
  const [matchFilter, setMatchFilter] = useState<'all' | 'excellent' | 'good' | 'eligible'>('all');
  const [dateFilter, setDateFilter] = useState<'all' | '24h' | '7d' | '30d'>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 50;
  const [selectedJob, setSelectedJob] = useState<JobPost | null>(null);
  const [generatingMatchId, setGeneratingMatchId] = useState<number | null>(null);

  // Set of job IDs where application email has already been sent
  const appliedJobIds = new Set(
    (history || [])
      .filter((h) => h.status === 'Sent')
      .map((h) => h.job_id)
  );

  // Count available jobs per module
  const moduleCounts = React.useMemo(() => {
    const counts: Record<string, number> = {};
    for (const job of jobs) {
      const mod = job.required_sap_module || '';
      counts[mod] = (counts[mod] || 0) + 1;
    }
    return counts;
  }, [jobs]);

  // Find top match for a job
  const getTopMatchForJob = (jobId: number) => {
    const jobMatches = matches.filter(m => m.job_id === jobId);
    if (!jobMatches.length) return null;
    return jobMatches.sort((a, b) => b.match_score - a.match_score)[0];
  };

  // Filter jobs
  const filteredJobs = jobs.filter((job) => {
    const isJobApplied = Boolean(job.is_applied || appliedJobIds.has(job.id));
    if (applicationFilter === 'unapplied' && isJobApplied) return false;
    if (applicationFilter === 'applied' && !isJobApplied) return false;

    // Suitability match filter
    if (matchFilter !== 'all') {
      const topMatch = getTopMatchForJob(job.id);
      if (!topMatch) return false;
      if (matchFilter === 'excellent' && topMatch.match_score < 85) return false;
      if (matchFilter === 'good' && (topMatch.match_score < 70 || topMatch.match_score >= 85)) return false;
      if (matchFilter === 'eligible' && !topMatch.is_eligible) return false;
    }

    const matchesSearch = 
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesModule = !moduleFilter || job.required_sap_module.toLowerCase().includes(moduleFilter.toLowerCase());
    const matchesMode = !workModeFilter || job.work_mode.toLowerCase() === workModeFilter.toLowerCase();
    
    let matchesEmail = true;
    if (emailFilter === 'has_email') matchesEmail = Boolean(job.recruiter_email);
    if (emailFilter === 'no_email') matchesEmail = !job.recruiter_email;

    let matchesDate = true;
    if (dateFilter !== 'all' && job.posting_date) {
      const postTime = new Date(job.posting_date).getTime();
      const diffHours = (Date.now() - postTime) / (1000 * 60 * 60);
      if (dateFilter === '24h') matchesDate = diffHours <= 24;
      else if (dateFilter === '7d') matchesDate = diffHours <= 24 * 7;
      else if (dateFilter === '30d') matchesDate = diffHours <= 24 * 30;
    }

    return matchesSearch && matchesModule && matchesMode && matchesEmail && matchesDate;
  });

  // Reset page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, moduleFilter, emailFilter, workModeFilter, applicationFilter, matchFilter, dateFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / pageSize));
  const paginatedJobs = filteredJobs.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleDraft = async (matchId: number) => {
    setGeneratingMatchId(matchId);
    try {
      await onGenerateDraft(matchId);
    } finally {
      setGeneratingMatchId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
            <Briefcase className="w-6 h-6 text-blue-400" />
            <span>Discovered SAP Job Opportunities</span>
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Permitted public LinkedIn and enterprise job feeds monitored continuously. Showing {filteredJobs.length} {applicationFilter === 'unapplied' ? 'unapplied' : ''} opportunities
            {appliedJobIds.size > 0 && applicationFilter === 'unapplied' && (
              <span className="text-slate-500"> ({appliedJobIds.size} already-applied jobs filtered out from feed)</span>
            )}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
          {onDownloadReport && (
            <button
              onClick={onDownloadReport}
              disabled={isDownloadingReport}
              className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all shadow-md shadow-emerald-600/30 cursor-pointer disabled:opacity-50"
              title="Download consolidated Excel report (.xlsx) with Discovered Jobs & Sent Applications"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>{isDownloadingReport ? 'Exporting...' : 'Export Daily Excel (.xlsx)'}</span>
            </button>
          )}

          <button
            onClick={onTriggerDiscovery}
            disabled={isTriggering}
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all shadow-md shadow-blue-600/30"
          >
            <Sparkles className={`w-4 h-4 ${isTriggering ? 'animate-spin' : ''}`} />
            <span>{isTriggering ? 'Discovering...' : 'Scan New Feeds'}</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center gap-3">
        {/* Search */}
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by title, company, or city..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500"
          />
        </div>

        {/* Module Filter */}
        <select
          value={moduleFilter}
          onChange={(e) => setModuleFilter(e.target.value)}
          className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white"
        >
          <option value="">All SAP Modules ({jobs.length} jobs)</option>
          <option value="SD">SAP SD ({moduleCounts['SAP SD'] || 0} jobs)</option>
          <option value="MM">SAP MM ({moduleCounts['SAP MM'] || 0} jobs)</option>
          <option value="FICO">SAP FICO ({moduleCounts['SAP FICO'] || 0} jobs)</option>
          <option value="ABAP">SAP ABAP ({moduleCounts['SAP ABAP'] || 0} jobs)</option>
          <option value="PP">SAP PP ({moduleCounts['SAP PP'] || 0} jobs)</option>
          <option value="CPI">SAP CPI / BTP ({moduleCounts['SAP CPI'] || 0} jobs)</option>
          <option value="Security">SAP Security / GRC ({moduleCounts['SAP Security'] || 0} jobs)</option>
          <option value="EWM">SAP EWM ({moduleCounts['SAP EWM'] || 0} jobs)</option>
          <option value="HANA">SAP HANA / Basis ({moduleCounts['SAP HANA'] || 0} jobs)</option>
          <option value="SuccessFactors">SAP SuccessFactors ({moduleCounts['SAP SuccessFactors'] || 0} jobs)</option>
          <option value="PM">SAP PM / QM ({moduleCounts['SAP PM'] || 0} jobs)</option>
        </select>

        {/* Email Availability Filter */}
        <select
          value={emailFilter}
          onChange={(e) => setEmailFilter(e.target.value as any)}
          className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white"
        >
          <option value="all">All Email Statuses</option>
          <option value="has_email">Recruiter Email Available</option>
          <option value="no_email">Email Not Available</option>
        </select>

        {/* Work Mode Filter */}
        <select
          value={workModeFilter}
          onChange={(e) => setWorkModeFilter(e.target.value)}
          className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white"
        >
          <option value="">All Work Modes</option>
          <option value="Remote">Remote</option>
          <option value="Hybrid">Hybrid</option>
          <option value="Onsite">Onsite</option>
        </select>

        {/* Candidate Suitability / Match Score Filter */}
        <select
          value={matchFilter}
          onChange={(e) => setMatchFilter(e.target.value as any)}
          className={`border rounded-lg px-3 py-1.5 text-xs font-semibold ${
            matchFilter === 'excellent'
              ? 'bg-emerald-950/80 border-emerald-700 text-emerald-300'
              : matchFilter === 'good'
              ? 'bg-indigo-950/80 border-indigo-700 text-indigo-300'
              : matchFilter === 'eligible'
              ? 'bg-blue-950/80 border-blue-700 text-blue-300'
              : 'bg-slate-800 border-slate-700 text-white'
          }`}
        >
          <option value="all">All Candidate Match Scores</option>
          <option value="excellent">★ Excellent Matches Only (85%+)</option>
          <option value="good">✦ Good Matches Only (70–84%)</option>
          <option value="eligible">✓ All Eligible Suitable Matches</option>
        </select>

        {/* Posting Date / Freshness Filter */}
        <select
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value as any)}
          className={`border rounded-lg px-3 py-1.5 text-xs font-semibold ${
            dateFilter !== 'all'
              ? 'bg-purple-950/80 border-purple-700 text-purple-200'
              : 'bg-slate-800 border-slate-700 text-white'
          }`}
        >
          <option value="all">All Active Postings (30 Days)</option>
          <option value="24h">Past 24 Hours (Fresh Today)</option>
          <option value="7d">Past 7 Days (Past Week)</option>
          <option value="30d">Past 30 Days (Past Month)</option>
        </select>

        {/* Application Status Filter */}
        <select
          value={applicationFilter}
          onChange={(e) => setApplicationFilter(e.target.value as any)}
          className={`border rounded-lg px-3 py-1.5 text-xs font-semibold ${
            applicationFilter === 'unapplied'
              ? 'bg-blue-950/80 border-blue-700 text-blue-200'
              : applicationFilter === 'applied'
              ? 'bg-emerald-950/80 border-emerald-700 text-emerald-200'
              : 'bg-slate-800 border-slate-700 text-white'
          }`}
        >
          <option value="unapplied">Unapplied Only (Default)</option>
          <option value="all">All Discovered Jobs ({jobs.length})</option>
          <option value="applied">Applied Jobs Only ({appliedJobIds.size})</option>
        </select>
      </div>

      {/* Jobs Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="bg-slate-800/80 text-xs text-slate-400 uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Job Title & Company</th>
                <th className="py-3.5 px-4">Module</th>
                <th className="py-3.5 px-4">Required Exp</th>
                <th className="py-3.5 px-4">Location & Mode</th>
                <th className="py-3.5 px-4">Top Candidate Match</th>
                <th className="py-3.5 px-4">Recruiter Email</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {paginatedJobs.length > 0 ? (
                paginatedJobs.map((job) => {
                  const topMatch = getTopMatchForJob(job.id);
                  const isExcellent = topMatch && topMatch.match_score >= 85;
                  const isGood = topMatch && topMatch.match_score >= 70 && topMatch.match_score < 85;
                  const isJobApplied = Boolean(job.is_applied || appliedJobIds.has(job.id));

                  return (
                    <tr key={job.id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="flex items-center space-x-2">
                          <div className="font-bold text-white text-sm line-clamp-1">{job.title}</div>
                          {isJobApplied && (
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800 font-semibold flex-shrink-0">
                              ✓ Applied
                            </span>
                          )}
                        </div>
                        <div className="flex items-center space-x-1.5 text-xs text-slate-400 mt-0.5">
                          <Building2 className="w-3.5 h-3.5 text-slate-500" />
                          <span>{job.company_name}</span>
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <span className="text-xs px-2.5 py-1 rounded-full bg-blue-950 text-blue-300 border border-blue-800 font-semibold">
                          {job.required_sap_module}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-xs text-slate-300">
                        {job.required_min_exp}–{job.required_max_exp} Yrs
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="flex items-center space-x-1 text-xs text-slate-300">
                          <MapPin className="w-3 h-3 text-slate-500" />
                          <span>{job.location}</span>
                        </div>
                        <span className="text-[10px] text-slate-400 uppercase mt-0.5 inline-block">
                          {job.work_mode}
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        {topMatch ? (
                          <div>
                            <div className="flex items-center space-x-2">
                              <span className="text-xs font-semibold text-white">{topMatch.candidate?.full_name}</span>
                              <span className={`text-[11px] px-1.5 py-0.2 rounded font-bold ${
                                isExcellent ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' :
                                isGood ? 'bg-blue-950 text-blue-300 border border-blue-800' :
                                'bg-slate-800 text-slate-400'
                              }`}>
                                {topMatch.match_score}%
                              </span>
                            </div>
                            <span className="text-[11px] text-slate-400">
                              {topMatch.is_eligible ? 'Eligible' : 'Out of range'}
                            </span>
                          </div>
                        ) : (
                          <span className="text-xs text-slate-500 italic">No match</span>
                        )}
                      </td>

                      <td className="py-3.5 px-4">
                        {job.recruiter_email ? (
                          <div>
                            <div className="text-xs font-medium text-emerald-400 flex items-center space-x-1">
                              <Mail className="w-3 h-3" />
                              <span className="truncate max-w-[150px]">{job.recruiter_email}</span>
                            </div>
                            {job.recruiter_name && (
                              <span className="text-[10px] text-slate-400">{job.recruiter_name}</span>
                            )}
                          </div>
                        ) : (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700 text-[11px]">
                            Email Not Available
                          </span>
                        )}
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => setSelectedJob(job)}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                            title="View Description"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          {job.job_url && (
                            <a
                              href={job.job_url}
                              target="_blank"
                              rel="noreferrer"
                              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                              title="Open LinkedIn / Portal"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}

                          {isJobApplied ? (
                            <button
                              onClick={() => onNavigateTab ? onNavigateTab('history') : undefined}
                              className="px-2.5 py-1 text-xs rounded-lg bg-emerald-950/90 border border-emerald-800 text-emerald-300 font-semibold inline-flex items-center space-x-1 hover:bg-emerald-900/60 transition-colors"
                              title="Application email already sent via Gmail - Click to view History"
                            >
                              <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                              <span>Applied</span>
                            </button>
                          ) : topMatch && job.recruiter_email ? (
                            <button
                              onClick={() => handleDraft(topMatch.id)}
                              disabled={generatingMatchId === topMatch.id}
                              className="px-2.5 py-1 text-xs rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium shadow-sm transition-colors"
                            >
                              {generatingMatchId === topMatch.id ? 'Drafting...' : 'Draft'}
                            </button>
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400 text-sm">
                    {applicationFilter === 'unapplied' && appliedJobIds.size > 0 ? (
                      <div className="space-y-1">
                        <p className="text-slate-300">No unapplied job postings match your filters.</p>
                        <p className="text-xs text-slate-500">
                          ({appliedJobIds.size} already applied jobs hidden. Switch filter to "All Discovered Jobs" or "Applied Jobs Only" to inspect them.)
                        </p>
                      </div>
                    ) : (
                      'No job postings found matching your filters.'
                    )}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        <div className="bg-slate-800/80 border-t border-slate-800 px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <div>
            Showing <span className="font-semibold text-white">{filteredJobs.length === 0 ? 0 : (currentPage - 1) * pageSize + 1}</span> to{' '}
            <span className="font-semibold text-white">{Math.min(currentPage * pageSize, filteredJobs.length)}</span> of{' '}
            <span className="font-semibold text-white">{filteredJobs.length}</span> active opportunities
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage <= 1}
              className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-medium transition-colors"
            >
              Previous
            </button>
            <span className="px-2 font-medium text-slate-300">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage >= totalPages}
              className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-medium transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* View Job Description Modal */}
      {selectedJob && (
        <div className="fixed inset-0 bg-black/75 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-4 my-8">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-bold text-white">{selectedJob.title}</h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {selectedJob.company_name} • {selectedJob.location} ({selectedJob.work_mode})
                </p>
              </div>
              <button
                onClick={() => setSelectedJob(null)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-blue-950 text-blue-300 border border-blue-800 font-semibold">
                {selectedJob.required_sap_module}
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-800 text-slate-300">
                Experience: {selectedJob.required_min_exp}–{selectedJob.required_max_exp} Years
              </span>
              {selectedJob.recruiter_email && (
                <span className="px-2.5 py-1 rounded-md bg-emerald-950 text-emerald-300 border border-emerald-800">
                  Email: {selectedJob.recruiter_email}
                </span>
              )}
            </div>

            {(selectedJob.is_applied || appliedJobIds.has(selectedJob.id)) && (
              <div className="bg-emerald-950/60 border border-emerald-800/80 rounded-xl p-3 flex items-center space-x-2 text-xs text-emerald-300">
                <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>
                  Application email has already been dispatched to this job posting. Further outreach to this position is locked.
                </span>
              </div>
            )}

            <div className="border-t border-slate-800 pt-4">
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Job Description</h4>
              <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800/80 text-xs text-slate-300 whitespace-pre-line max-h-72 overflow-y-auto font-mono">
                {selectedJob.description}
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-2">
              <button
                onClick={() => setSelectedJob(null)}
                className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
              >
                Close
              </button>
              {selectedJob.job_url && (
                <a
                  href={selectedJob.job_url}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold inline-flex items-center space-x-1"
                >
                  <span>Apply on LinkedIn</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-1" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

