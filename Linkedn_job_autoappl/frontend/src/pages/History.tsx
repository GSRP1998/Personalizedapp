import React, { useState } from 'react';
import { History, ExternalLink, Mail, CheckCircle2, Building2, User, Eye, X, FileText, AlertTriangle, ShieldCheck } from 'lucide-react';
import { SentApplication } from '../types';

interface HistoryProps {
  history: SentApplication[];
}

export const ApplicationHistory: React.FC<HistoryProps> = ({ history }) => {
  const [selectedApp, setSelectedApp] = useState<SentApplication | null>(null);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
          <History className="w-6 h-6 text-blue-400" />
          <span>Application History & Audit Trail</span>
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Complete log of all job applications processed via Gmail API with timestamp, recipient recruiter, message ID, and direct LinkedIn links.
        </p>
      </div>

      {/* Info Card explaining Verification */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start space-x-3">
          <div className="p-2 bg-blue-500/10 rounded-lg border border-blue-500/20 text-blue-400 mt-0.5">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-semibold text-white">How to Verify Sent Application Status</div>
            <div className="text-xs text-slate-400 mt-0.5">
              • <strong className="text-amber-400">Simulated (Mock Mode)</strong>: Safe local simulation. No live email left your device (credentials not connected). Check payload by clicking <span className="text-blue-400 font-medium">View Email</span>.<br/>
              • <strong className="text-emerald-400">Live (Gmail API)</strong>: Dispatched via Google OAuth. Check your real <a href="https://mail.google.com/#sent" target="_blank" rel="noreferrer" className="text-blue-400 underline font-medium">Gmail Sent Folder</a> to see the delivered email & attachment.
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="bg-slate-800/80 text-xs text-slate-400 uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Candidate</th>
                <th className="py-3.5 px-4">Company & Role</th>
                <th className="py-3.5 px-4">Recruiter Email</th>
                <th className="py-3.5 px-4">Date Applied</th>
                <th className="py-3.5 px-4">Status & Dispatch Mode</th>
                <th className="py-3.5 px-4">Message ID</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {history && history.length > 0 ? (
                history.map((item) => {
                  const isMock = item.gmail_message_id?.startsWith('gmail-mock-');
                  return (
                    <tr key={item.id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-white flex items-center space-x-1.5">
                          <User className="w-3.5 h-3.5 text-blue-400" />
                          <span>{item.candidate?.full_name}</span>
                        </div>
                        <span className="text-xs text-slate-400">{item.candidate?.primary_sap_module}</span>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="font-medium text-white">{item.job?.title}</div>
                        <div className="text-xs text-slate-400 flex items-center space-x-1">
                          <Building2 className="w-3 h-3 text-slate-500" />
                          <span>{item.job?.company_name}</span>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-xs font-mono text-emerald-400">
                        {item.recipient_email}
                      </td>

                      <td className="py-3.5 px-4 text-xs text-slate-300">
                        {new Date(item.sent_at).toLocaleString()}
                      </td>

                      <td className="py-3.5 px-4">
                        {isMock ? (
                          <span
                            className="text-xs px-2.5 py-1 rounded-full font-semibold bg-amber-950/70 text-amber-300 border border-amber-700/60 inline-flex items-center space-x-1"
                            title="Simulated locally - OAuth credentials not linked yet"
                          >
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                            <span>Simulated (Mock)</span>
                          </span>
                        ) : (
                          <span
                            className="text-xs px-2.5 py-1 rounded-full font-semibold bg-emerald-950/70 text-emerald-300 border border-emerald-700/60 inline-flex items-center space-x-1"
                            title="Sent via Google Gmail API"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Sent via Gmail</span>
                          </span>
                        )}
                      </td>

                      <td className="py-3.5 px-4 font-mono text-xs text-slate-400 truncate max-w-[140px]" title={item.gmail_message_id || ''}>
                        {item.gmail_message_id || 'N/A'}
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => setSelectedApp(item)}
                            className="p-1.5 rounded-lg bg-blue-900/40 hover:bg-blue-800/60 text-blue-300 border border-blue-700/50 inline-flex items-center space-x-1 text-xs px-2"
                            title="Inspect Sent Email Details"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>View</span>
                          </button>

                          {item.job?.job_url && (
                            <a
                              href={item.job.job_url}
                              target="_blank"
                              rel="noreferrer"
                              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 inline-flex items-center"
                              title="Open Direct LinkedIn Job Post"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-500 text-sm">
                    No applications have been sent yet. Review pending drafts in the Email Center to send.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Email Audit Modal */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-800/50">
              <div className="flex items-center space-x-2">
                <Mail className="w-5 h-5 text-blue-400" />
                <h3 className="font-semibold text-white">Application Email Audit Preview</h3>
              </div>
              <button
                onClick={() => setSelectedApp(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 overflow-y-auto">
              {/* Dispatch Mode Explanation Banner */}
              {selectedApp.gmail_message_id?.startsWith('gmail-mock-') ? (
                <div className="bg-amber-950/40 border border-amber-800/60 rounded-xl p-3 flex items-start space-x-3 text-xs text-amber-300">
                  <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong className="text-amber-200">Simulation Mode (Safe Local Dispatch):</strong> This application was generated, validated, and recorded with full MIME headers and Suresh's resume attached. No actual email was transmitted over the Internet because Google OAuth 2.0 credentials (<code>client_secret.json</code>) are in simulation mode. To send real live emails that recruiters receive, link your Gmail account in Automation Settings.
                  </div>
                </div>
              ) : (
                <div className="bg-emerald-950/40 border border-emerald-800/60 rounded-xl p-3 flex items-start space-x-3 text-xs text-emerald-300">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong className="text-emerald-200">Live Gmail Dispatch:</strong> This email was successfully transmitted via Google's official Gmail REST API. You can check your real <a href="https://mail.google.com/#sent" target="_blank" rel="noreferrer" className="text-blue-300 underline font-semibold">Gmail Sent Mail</a> to verify the delivered message and attachment.
                  </div>
                </div>
              )}

              {/* Meta details */}
              <div className="grid grid-cols-2 gap-3 text-xs bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
                <div>
                  <span className="text-slate-400">Candidate:</span>{' '}
                  <span className="text-white font-medium">{selectedApp.candidate?.full_name} ({selectedApp.candidate?.primary_sap_module})</span>
                </div>
                <div>
                  <span className="text-slate-400">Recruiter Recipient:</span>{' '}
                  <span className="text-emerald-400 font-mono">{selectedApp.recipient_email}</span>
                </div>
                <div>
                  <span className="text-slate-400">Job Opportunity:</span>{' '}
                  <span className="text-white font-medium">{selectedApp.job?.title} at {selectedApp.job?.company_name}</span>
                </div>
                <div>
                  <span className="text-slate-400">Sent Timestamp:</span>{' '}
                  <span className="text-slate-200">{new Date(selectedApp.sent_at).toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-slate-400">Message ID:</span>{' '}
                  <span className="text-slate-300 font-mono text-[11px]">{selectedApp.gmail_message_id}</span>
                </div>
                <div>
                  <span className="text-slate-400">Direct LinkedIn Link:</span>{' '}
                  {selectedApp.job?.job_url ? (
                    <a
                      href={selectedApp.job.job_url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-400 hover:text-blue-300 underline inline-flex items-center space-x-1"
                    >
                      <span>View Job Post</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-slate-500">None</span>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">Email Subject Line</label>
                <div className="text-sm font-medium text-white bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                  {selectedApp.subject}
                </div>
              </div>

              {/* Resume Attachment Info */}
              <div className="flex items-center space-x-2 text-xs text-slate-300 bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                <FileText className="w-4 h-4 text-blue-400" />
                <span>
                  Attached Resume:{' '}
                  <strong className="text-white">
                    {selectedApp.draft?.resume_path ? selectedApp.draft.resume_path.split('\\').pop()?.split('/').pop() : 'SURESH.docx'}
                  </strong>
                </span>
              </div>

              {/* Body */}
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">Sent Email Body</label>
                <div className="text-xs text-slate-300 font-mono whitespace-pre-wrap bg-slate-950 p-3.5 rounded-xl border border-slate-800 max-h-60 overflow-y-auto leading-relaxed">
                  {selectedApp.draft?.body_text || `Dear Recruiter,\n\nPlease find attached my updated resume for the ${selectedApp.job?.title} position at ${selectedApp.job?.company_name}.\n\nWith over 9 years of hands-on experience in SAP SD, LE, and FSCM across enterprise clients including PwC and Stanley Black & Decker, I am confident in delivering immediate value to your transformation initiatives.\n\nLooking forward to speaking with you.\n\nBest regards,\n${selectedApp.candidate?.full_name}\n${selectedApp.candidate?.email}`}
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-slate-800 bg-slate-800/40 flex justify-end">
              <button
                onClick={() => setSelectedApp(null)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold transition-colors"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
