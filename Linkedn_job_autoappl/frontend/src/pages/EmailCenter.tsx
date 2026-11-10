import React, { useState } from 'react';
import { 
  Mail, 
  Send, 
  CheckCircle, 
  XCircle, 
  Edit3, 
  FileText, 
  Clock, 
  ShieldCheck, 
  AlertTriangle,
  Sparkles,
  Inbox,
  User,
  Building2,
  X,
  Loader2,
  CheckCircle2
} from 'lucide-react';
import { EmailDraft, GmailStatus } from '../types';

interface EmailCenterProps {
  drafts: EmailDraft[];
  gmailStatus: GmailStatus | null;
  onRefresh: () => void;
  onUpdateDraft: (id: number, data: { subject?: string; body_text?: string; recipient_email?: string }) => Promise<void>;
  onApproveDraft: (id: number) => Promise<void>;
  onRejectDraft: (id: number) => Promise<void>;
  onSendDraft: (id: number) => Promise<void>;
}

export const EmailCenter: React.FC<EmailCenterProps> = ({
  drafts,
  gmailStatus,
  onRefresh,
  onUpdateDraft,
  onApproveDraft,
  onRejectDraft,
  onSendDraft
}) => {
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedDraft, setSelectedDraft] = useState<EmailDraft | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editSubject, setEditSubject] = useState('');
  const [editRecipient, setEditRecipient] = useState('');
  const [editBody, setEditBody] = useState('');
  const [isSending, setIsSending] = useState(false);

  // Approval Modal State
  const [approvingDraft, setApprovingDraft] = useState<EmailDraft | null>(null);

  const filteredDrafts = drafts.filter((d) => {
    if (statusFilter === 'all') return true;
    return d.status.toLowerCase() === statusFilter.toLowerCase();
  });

  const activeDraft = selectedDraft || (filteredDrafts.length > 0 ? filteredDrafts[0] : null);

  const handleStartEdit = (draft: EmailDraft) => {
    setEditSubject(draft.subject);
    setEditRecipient(draft.recipient_email);
    setEditBody(draft.body_text);
    setIsEditing(true);
  };

  const handleSaveEdit = async () => {
    if (!activeDraft) return;
    await onUpdateDraft(activeDraft.id, {
      subject: editSubject,
      recipient_email: editRecipient,
      body_text: editBody
    });
    setIsEditing(false);
    onRefresh();
  };

  const handleConfirmSend = async () => {
    if (!approvingDraft) return;
    setIsSending(true);
    try {
      await onSendDraft(approvingDraft.id);
      setApprovingDraft(null);
      onRefresh();
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Protection Indicator */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
            <Mail className="w-6 h-6 text-blue-400" />
            <span>AI Email Application Center</span>
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Review, customize, and authorize personalized job applications before sending to recruiters.
          </p>
        </div>

        {/* Protection Badge */}
        <div className="flex items-center space-x-2 bg-emerald-950/70 border border-emerald-800/80 px-4 py-2 rounded-xl text-xs text-emerald-300">
          <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <div>
            <span className="font-bold text-emerald-200 block">Strict Manual Approval Active</span>
            <span className="text-[11px] text-emerald-400/80">No emails are sent without your explicit review</span>
          </div>
        </div>
      </div>

      {/* Manual Approval Shield Notice */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-slate-300">
        <div className="p-2 bg-blue-500/10 rounded-lg border border-blue-500/20 text-blue-400 flex-shrink-0">
          <ShieldCheck className="w-4 h-4" />
        </div>
        <div>
          <strong className="text-white">Approval Workflow Guarantee:</strong> Every candidate match discovered by the 60-minute LinkedIn monitor generates a draft placed in <span className="text-amber-400 font-semibold font-mono">Pending Approval</span>. You can inspect the recruiter's email, edit the AI-generated message, check the attached resume, and approve it before anything is dispatched.
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex space-x-2 border-b border-slate-800 pb-3">
        {['all', 'Pending Approval', 'Approved', 'Sent', 'Rejected'].map((status) => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              statusFilter.toLowerCase() === status.toLowerCase()
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
            }`}
          >
            {status === 'all' ? 'All Applications' : status}
            {status === 'Pending Approval' && (
              <span className="ml-1.5 px-1.5 py-0.2 bg-amber-400/20 text-amber-300 rounded-full text-[10px]">
                {drafts.filter(d => d.status === 'Pending Approval').length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Main Grid: Left Draft List, Right Full Email Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Drafts Column */}
        <div className="lg:col-span-5 space-y-3">
          {filteredDrafts.length > 0 ? (
            filteredDrafts.map((draft) => {
              const isSelected = activeDraft?.id === draft.id;
              return (
                <div
                  key={draft.id}
                  onClick={() => {
                    setSelectedDraft(draft);
                    setIsEditing(false);
                  }}
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-blue-950/40 border-blue-500 shadow-md'
                      : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-xs font-bold text-blue-400">
                        {draft.candidate?.full_name} ({draft.candidate?.primary_sap_module})
                      </span>
                      <span className="text-xs text-slate-400 ml-2">→ {draft.job?.company_name}</span>
                    </div>

                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                      draft.status === 'Pending Approval' ? 'bg-amber-950 text-amber-400 border border-amber-800' :
                      draft.status === 'Sent' ? 'bg-purple-950 text-purple-300 border border-purple-800' :
                      draft.status === 'Approved' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' :
                      'bg-slate-800 text-slate-400'
                    }`}>
                      {draft.status}
                    </span>
                  </div>

                  <h3 className="text-sm font-semibold text-white mt-1.5 line-clamp-1">
                    {draft.subject}
                  </h3>

                  <p className="text-xs text-slate-400 mt-1 line-clamp-2 italic">
                    "{draft.body_text.slice(0, 120)}..."
                  </p>

                  <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                    <span>To: <strong className="text-slate-300 font-mono">{draft.recipient_email}</strong></span>
                    {draft.resume_path && (
                      <span className="text-emerald-400 flex items-center space-x-1">
                        <FileText className="w-3 h-3" />
                        <span>Resume Attached</span>
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 text-center text-slate-500 text-sm">
              <Inbox className="w-8 h-8 text-slate-600 mx-auto mb-2" />
              <span>No email drafts found in this category.</span>
            </div>
          )}
        </div>

        {/* Right Preview & Action Column */}
        {activeDraft && (
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
            {/* Header info & buttons */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
              <div>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${
                  activeDraft.status === 'Pending Approval' ? 'bg-amber-950 text-amber-400 border border-amber-800' :
                  activeDraft.status === 'Sent' ? 'bg-purple-950 text-purple-300 border border-purple-800' :
                  'bg-emerald-950 text-emerald-400 border border-emerald-800'
                }`}>
                  {activeDraft.status}
                </span>
                <span className="text-xs text-slate-400 ml-2">
                  Engine: <strong className="text-slate-300">{activeDraft.ai_model_used}</strong>
                </span>
              </div>

              <div className="flex items-center space-x-2">
                {!isEditing ? (
                  <>
                    <button
                      onClick={() => handleStartEdit(activeDraft)}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center space-x-1 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit Draft</span>
                    </button>

                    {activeDraft.status === 'Pending Approval' && (
                      <button
                        onClick={() => onRejectDraft(activeDraft.id)}
                        className="px-3 py-1.5 rounded-lg bg-rose-950/60 hover:bg-rose-900 text-rose-300 border border-rose-800/60 text-xs font-semibold cursor-pointer"
                      >
                        Reject
                      </button>
                    )}

                    {activeDraft.status !== 'Sent' && (
                      <button
                        onClick={() => setApprovingDraft(activeDraft)}
                        className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md shadow-emerald-600/20 flex items-center space-x-1.5 cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Review & Approve</span>
                      </button>
                    )}
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => setIsEditing(false)}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 text-xs font-semibold cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSaveEdit}
                      className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold cursor-pointer"
                    >
                      Save Changes
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Email Metadata Form or Display */}
            <div className="space-y-3 bg-slate-950/60 p-4 rounded-xl border border-slate-800/80">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 w-24">To Recruiter:</span>
                {isEditing ? (
                  <input
                    type="email"
                    value={editRecipient}
                    onChange={(e) => setEditRecipient(e.target.value)}
                    className="flex-1 bg-slate-800 border border-slate-700 rounded px-2.5 py-1 text-xs text-white"
                  />
                ) : (
                  <span className="flex-1 font-semibold text-emerald-400 font-mono">{activeDraft.recipient_email}</span>
                )}
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 w-24">Subject Line:</span>
                {isEditing ? (
                  <input
                    type="text"
                    value={editSubject}
                    onChange={(e) => setEditSubject(e.target.value)}
                    className="flex-1 bg-slate-800 border border-slate-700 rounded px-2.5 py-1 text-xs text-white font-semibold"
                  />
                ) : (
                  <span className="flex-1 font-bold text-white">{activeDraft.subject}</span>
                )}
              </div>

              <div className="flex items-center text-xs">
                <span className="text-slate-400 w-24">Candidate:</span>
                <span className="text-slate-300">
                  {activeDraft.candidate?.full_name} ({activeDraft.candidate?.primary_sap_module} • {activeCandExp(activeDraft)} yrs exp)
                </span>
              </div>

              <div className="flex items-center text-xs">
                <span className="text-slate-400 w-24">Sender Account:</span>
                <span className="text-blue-300 font-mono">
                  {activeDraft.candidate?.sender_email || activeDraft.candidate?.email}
                </span>
              </div>

              {activeDraft.resume_path && (
                <div className="flex items-center text-xs pt-1 border-t border-slate-800/80">
                  <span className="text-slate-400 w-24">Attachment:</span>
                  <div className="flex items-center space-x-1.5 text-blue-400 font-medium">
                    <FileText className="w-3.5 h-3.5" />
                    <span>Candidate Resume ({activeDraft.resume_path.split(/[/\\]/).pop()})</span>
                  </div>
                </div>
              )}
            </div>

            {/* Email Body */}
            <div>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Email Body Text
              </span>
              {isEditing ? (
                <textarea
                  rows={14}
                  value={editBody}
                  onChange={(e) => setEditBody(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-4 text-xs text-slate-200 font-mono leading-relaxed"
                />
              ) : (
                <div className="bg-slate-950 p-5 rounded-xl border border-slate-800/80 text-xs text-slate-200 whitespace-pre-line leading-relaxed font-sans shadow-inner">
                  {activeDraft.body_text}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Explicit Approval & Confirmation Modal */}
      {approvingDraft && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-800/60">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <h3 className="font-bold text-white text-base">Authorize Recruiter Outreach</h3>
              </div>
              <button
                onClick={() => setApprovingDraft(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-xs text-slate-300 leading-relaxed">
                You are about to authorize and dispatch the following application email directly through <strong className="text-white">{approvingDraft.candidate?.full_name}'s</strong> Gmail account to the recruiter.
              </p>

              {/* Summary table */}
              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">From Candidate:</span>
                  <span className="text-white font-medium">{approvingDraft.candidate?.full_name} ({approvingDraft.candidate?.sender_email || approvingDraft.candidate?.email})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">To Recruiter:</span>
                  <span className="text-emerald-400 font-mono font-medium">{approvingDraft.recipient_email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Target Role:</span>
                  <span className="text-white">{approvingDraft.job?.title} ({approvingDraft.job?.company_name})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Attached Resume:</span>
                  <span className="text-blue-400 font-medium">{approvingDraft.resume_path?.split(/[/\\]/).pop() || 'Resume Attached'}</span>
                </div>
                <div className="flex justify-between border-t border-slate-800/80 pt-2">
                  <span className="text-slate-400">Subject:</span>
                  <span className="text-slate-200 font-semibold truncate max-w-[320px]">{approvingDraft.subject}</span>
                </div>
              </div>

              <div className="bg-amber-950/40 border border-amber-800/60 rounded-xl p-3 flex items-start space-x-2 text-xs text-amber-300">
                <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>
                  Once confirmed, this email will be transmitted immediately via Gmail SMTP. A copy will appear in your Gmail <strong>Sent</strong> folder.
                </span>
              </div>
            </div>

            <div className="p-4 border-t border-slate-800 bg-slate-800/40 flex items-center justify-end space-x-3">
              <button
                type="button"
                onClick={() => setApprovingDraft(null)}
                disabled={isSending}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold cursor-pointer"
              >
                Cancel (Keep as Pending Approval)
              </button>
              <button
                type="button"
                onClick={handleConfirmSend}
                disabled={isSending}
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-emerald-600/30 flex items-center space-x-1.5 cursor-pointer disabled:opacity-50"
              >
                {isSending ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Dispatching Email...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Confirm Approval & Send Email</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

function activeCandExp(draft: EmailDraft): number {
  return draft.candidate?.relevant_sap_experience_years || 4;
}
