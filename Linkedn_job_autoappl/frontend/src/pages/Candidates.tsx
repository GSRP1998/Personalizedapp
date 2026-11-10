import React, { useState } from 'react';
import { 
  Users, 
  Plus, 
  Upload, 
  FileText, 
  Trash2, 
  Edit3, 
  MapPin, 
  Check, 
  X, 
  AlertCircle,
  Download,
  Loader2,
  FileCheck,
  Mail,
  Key,
  ShieldCheck,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { Candidate, CandidateSkill } from '../types';
import { api } from '../services/api';

interface CandidatesPageProps {
  candidates: Candidate[];
  onRefresh: () => void;
  onCreateCandidate: (cand: Partial<Candidate>) => Promise<void>;
  onUpdateCandidate: (id: number, cand: Partial<Candidate>) => Promise<void>;
  onDeleteCandidate: (id: number) => Promise<void>;
  onUploadResume: (candidateId: number, file: File) => Promise<void>;
  onAddSkill: (candidateId: number, skill: CandidateSkill) => Promise<void>;
  onDeleteSkill: (candidateId: number, skillId: number) => Promise<void>;
}

export const Candidates: React.FC<CandidatesPageProps> = ({
  candidates,
  onRefresh,
  onCreateCandidate,
  onUpdateCandidate,
  onDeleteCandidate,
  onUploadResume,
  onAddSkill,
  onDeleteSkill
}) => {
  // Store ID so activeCand is always reactive to updated candidates prop
  const [selectedCandidateId, setSelectedCandidateId] = useState<number | null>(
    candidates.length > 0 ? candidates[0].id : null
  );

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  
  // Resume upload state
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // New Skill form
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillProficiency, setNewSkillProficiency] = useState('Intermediate');
  const [newSkillYears, setNewSkillYears] = useState(2.0);

  // SMTP test state in modal
  const [showPassword, setShowPassword] = useState(false);
  const [isTestingSmtp, setIsTestingSmtp] = useState(false);
  const [smtpTestResult, setSmtpTestResult] = useState<{ success: boolean; message: string } | null>(null);

  // Quick verify state in main view
  const [isVerifyingActiveSmtp, setIsVerifyingActiveSmtp] = useState(false);
  const [activeSmtpStatus, setActiveSmtpStatus] = useState<{ success: boolean; message: string } | null>(null);

  // Form state for Create / Edit
  const [formData, setFormData] = useState<Partial<Candidate>>({
    full_name: '',
    email: '',
    phone: '',
    current_location: 'Hyderabad',
    preferred_locations: ['Hyderabad', 'Bengaluru'],
    notice_period_days: 30,
    current_ctc: '15 LPA',
    expected_ctc: '20 LPA',
    primary_sap_module: 'SAP FICO',
    secondary_sap_modules: ['S/4HANA Finance'],
    total_experience_years: 5.0,
    relevant_sap_experience_years: 4.0,
    min_target_experience: 3.5,
    max_target_experience: 6.5,
    preferred_work_modes: ['Remote', 'Hybrid'],
    search_keywords: ['SAP FICO Consultant'],
    is_active: true,
    sender_email: '',
    gmail_app_password: ''
  });

  // Always resolve to the latest candidate object from props
  const activeCand = candidates.find(c => c.id === selectedCandidateId) || candidates[0] || null;

  // Latest resume is the last one in the list
  const latestResume = activeCand?.resumes && activeCand.resumes.length > 0
    ? activeCand.resumes[activeCand.resumes.length - 1]
    : null;

  const handleOpenCreate = () => {
    setFormData({
      full_name: '',
      email: '',
      phone: '',
      current_location: 'Hyderabad',
      preferred_locations: ['Hyderabad', 'Bengaluru'],
      notice_period_days: 30,
      current_ctc: '15 LPA',
      expected_ctc: '20 LPA',
      primary_sap_module: 'SAP FICO',
      secondary_sap_modules: ['S/4HANA Finance'],
      total_experience_years: 5.0,
      relevant_sap_experience_years: 4.0,
      min_target_experience: 3.5,
      max_target_experience: 6.5,
      preferred_work_modes: ['Remote', 'Hybrid'],
      search_keywords: ['SAP FICO Consultant'],
      is_active: true,
      sender_email: '',
      gmail_app_password: ''
    });
    setSmtpTestResult(null);
    setShowPassword(false);
    setIsCreateModalOpen(true);
  };

  const handleOpenEdit = (cand: Candidate) => {
    setFormData({
      full_name: cand.full_name,
      email: cand.email,
      phone: cand.phone,
      current_location: cand.current_location,
      preferred_locations: cand.preferred_locations,
      notice_period_days: cand.notice_period_days,
      current_ctc: cand.current_ctc,
      expected_ctc: cand.expected_ctc,
      primary_sap_module: cand.primary_sap_module,
      secondary_sap_modules: cand.secondary_sap_modules,
      total_experience_years: cand.total_experience_years,
      relevant_sap_experience_years: cand.relevant_sap_experience_years,
      min_target_experience: cand.min_target_experience,
      max_target_experience: cand.max_target_experience,
      preferred_work_modes: cand.preferred_work_modes,
      search_keywords: cand.search_keywords,
      is_active: cand.is_active,
      sender_email: cand.sender_email || cand.email,
      gmail_app_password: cand.gmail_app_password || ''
    });
    setSmtpTestResult(null);
    setShowPassword(false);
    setIsEditModalOpen(true);
  };

  const handleTestModalSmtp = async () => {
    const sender = (formData.sender_email || formData.email || '').trim();
    const pass = (formData.gmail_app_password || '').trim();

    if (!sender) {
      setSmtpTestResult({ success: false, message: 'Please provide a Gmail address.' });
      return;
    }
    if (!pass) {
      setSmtpTestResult({ success: false, message: 'Please provide the 16-character Google App Password.' });
      return;
    }

    setIsTestingSmtp(true);
    setSmtpTestResult(null);
    try {
      const res = await api.testSMTP(sender, pass);
      setSmtpTestResult(res);
    } catch (err: any) {
      setSmtpTestResult({ success: false, message: err.message || 'Connection test failed.' });
    } finally {
      setIsTestingSmtp(false);
    }
  };

  const handleVerifyActiveCandSmtp = async () => {
    if (!activeCand) return;
    setIsVerifyingActiveSmtp(true);
    setActiveSmtpStatus(null);
    try {
      const res = await api.verifyCandidateSMTP(activeCand.id);
      setActiveSmtpStatus(res);
    } catch (err: any) {
      setActiveSmtpStatus({ success: false, message: err.message || 'Verification failed.' });
    } finally {
      setIsVerifyingActiveSmtp(false);
    }
  };

  const handleSaveCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await onCreateCandidate(formData);
    setIsCreateModalOpen(false);
    onRefresh();
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCand) return;
    await onUpdateCandidate(activeCand.id, formData);
    setIsEditModalOpen(false);
    onRefresh();
  };

  const handleResumeUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCand) {
      setUploadError('No active candidate selected.');
      return;
    }
    if (!resumeFile) {
      setUploadError('Please select a PDF, DOCX, or TXT resume file to upload.');
      return;
    }

    setIsUploading(true);
    setUploadError(null);

    try {
      await onUploadResume(activeCand.id, resumeFile);
      setIsResumeModalOpen(false);
      setResumeFile(null);
      onRefresh();
    } catch (err: any) {
      console.error('Resume upload error:', err);
      setUploadError(err.message || 'Failed to upload resume. Please check file format.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleAddSkillSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCand || !newSkillName.trim()) return;
    await onAddSkill(activeCand.id, {
      skill_name: newSkillName.trim(),
      category: 'Core SAP',
      proficiency_level: newSkillProficiency,
      years_of_experience: Number(newSkillYears)
    });
    setNewSkillName('');
    onRefresh();
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
            <Users className="w-6 h-6 text-blue-400" />
            <span>Candidate Profile Management</span>
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Manage your SAP specialist profiles. Each profile maintains its target experience, resume, skills, and dedicated Gmail outreach credentials.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-lg shadow-blue-600/30 transition-all cursor-pointer w-fit"
        >
          <Plus className="w-4 h-4" />
          <span>Add Candidate Profile</span>
        </button>
      </div>

      {/* Main Grid: Left Candidates List, Right Selected Profile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Candidate Cards List */}
        <div className="lg:col-span-4 space-y-3">
          {candidates.map((cand) => {
            const isSelected = activeCand?.id === cand.id;
            const candHasResume = cand.resumes && cand.resumes.length > 0;
            const hasSmtp = Boolean(cand.gmail_app_password);

            return (
              <div
                key={cand.id}
                onClick={() => {
                  setSelectedCandidateId(cand.id);
                  setActiveSmtpStatus(null);
                }}
                className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-blue-950/40 border-blue-500/80 shadow-lg shadow-blue-950/50 ring-1 ring-blue-500/50'
                    : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-white text-base">{cand.full_name}</h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-xs px-2 py-0.5 rounded-full font-semibold bg-blue-900/60 text-blue-300 border border-blue-700/60">
                        {cand.primary_sap_module}
                      </span>
                      <span className="text-xs text-slate-400 font-medium">
                        {cand.relevant_sap_experience_years} yrs SAP
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end space-y-1">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                      cand.is_active ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-slate-800 text-slate-500'
                    }`}>
                      {cand.is_active ? 'Active' : 'Inactive'}
                    </span>
                    {candHasResume && (
                      <span className="text-[10px] text-emerald-400 flex items-center space-x-0.5 font-medium">
                        <FileCheck className="w-3 h-3" />
                        <span>Resume</span>
                      </span>
                    )}
                    {hasSmtp && (
                      <span className="text-[10px] text-blue-400 flex items-center space-x-0.5 font-medium" title="Dedicated Gmail Connected">
                        <Mail className="w-3 h-3" />
                        <span>Gmail SMTP</span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-3 text-xs text-slate-400 flex items-center justify-between border-t border-slate-800/80 pt-2.5">
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    <span>{cand.current_location}</span>
                  </div>
                  <span className="text-slate-300">Notice: {cand.notice_period_days}d</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Side: Detailed Profile View */}
        {activeCand && (
          <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
            {/* Header info & action buttons */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div>
                <div className="flex items-center space-x-3">
                  <h2 className="text-xl font-extrabold text-white">{activeCand.full_name}</h2>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-blue-950 text-blue-300 border border-blue-800 font-bold">
                    {activeCand.primary_sap_module}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  {activeCand.email} • {activeCand.phone || 'No phone'}
                </p>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => {
                    setUploadError(null);
                    setResumeFile(null);
                    setIsResumeModalOpen(true);
                  }}
                  className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/20 transition-all cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>{latestResume ? 'Update Resume' : 'Upload Resume'}</span>
                </button>
                <button
                  onClick={() => handleOpenEdit(activeCand)}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 cursor-pointer"
                  title="Edit Profile & Gmail Credentials"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    if (confirm(`Are you sure you want to delete profile for ${activeCand.full_name}?`)) {
                      onDeleteCandidate(activeCand.id);
                    }
                  }}
                  className="p-1.5 rounded-lg bg-rose-950/60 hover:bg-rose-900 text-rose-300 border border-rose-800/60 cursor-pointer"
                  title="Delete Candidate"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Outreach Gmail Credentials Section */}
            <div className="bg-slate-800/40 border border-slate-700/80 rounded-xl p-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-700/60">
                <div className="flex items-center space-x-2">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                      Recruiter Outreach Gmail Credentials
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Job applications for {activeCand.full_name} are sent to recruiters directly from this Gmail address.
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  {activeCand.gmail_app_password ? (
                    <span className="text-xs px-2.5 py-1 rounded-full font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 flex items-center space-x-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>App Password Active</span>
                    </span>
                  ) : (
                    <span className="text-xs px-2.5 py-1 rounded-full font-semibold bg-amber-950 text-amber-300 border border-amber-800 flex items-center space-x-1">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                      <span>Not Configured (Safe Simulation)</span>
                    </span>
                  )}
                  <button
                    onClick={() => handleOpenEdit(activeCand)}
                    className="px-2.5 py-1 rounded-lg bg-slate-700 hover:bg-slate-600 text-white text-xs font-medium cursor-pointer"
                  >
                    Configure
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 text-xs">
                <div>
                  <span className="text-slate-400 block text-[11px]">Sender Gmail Address:</span>
                  <span className="font-mono text-white font-medium">
                    {activeCand.sender_email || activeCand.email}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Password Security:</span>
                  <span className="text-slate-300">
                    {activeCand.gmail_app_password ? '•••• •••• •••• •••• (16-char App Password)' : 'No password saved (Safe test mode)'}
                  </span>
                </div>
              </div>

              {/* Verify Connection Button & Live Feedback */}
              <div className="mt-3 pt-3 border-t border-slate-700/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="text-[11px] text-slate-400">
                  Outgoing server: <span className="font-mono text-slate-300">smtp.gmail.com:465 (SSL)</span>
                </div>
                {activeCand.gmail_app_password && (
                  <button
                    onClick={handleVerifyActiveCandSmtp}
                    disabled={isVerifyingActiveSmtp}
                    className="px-3 py-1 rounded-lg bg-blue-600/80 hover:bg-blue-600 text-white text-xs font-semibold flex items-center space-x-1.5 cursor-pointer disabled:opacity-50"
                  >
                    {isVerifyingActiveSmtp && <Loader2 className="w-3 h-3 animate-spin" />}
                    <span>{isVerifyingActiveSmtp ? 'Testing SMTP Connection...' : 'Verify Gmail Connection'}</span>
                  </button>
                )}
              </div>

              {activeSmtpStatus && (
                <div className={`mt-3 p-3 rounded-lg border text-xs flex items-center space-x-2 ${
                  activeSmtpStatus.success 
                    ? 'bg-emerald-950/60 border-emerald-800 text-emerald-300' 
                    : 'bg-rose-950/60 border-rose-800 text-rose-300'
                }`}>
                  {activeSmtpStatus.success ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                  )}
                  <span>{activeSmtpStatus.message}</span>
                </div>
              )}
            </div>

            {/* Core Experience & Target Eligibility Window */}
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                Experience & Eligibility Criteria
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
                  <span className="text-[11px] text-slate-400">Total Experience</span>
                  <p className="text-lg font-extrabold text-white mt-0.5">{activeCand.total_experience_years} Years</p>
                </div>
                <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
                  <span className="text-[11px] text-slate-400">Relevant SAP Exp</span>
                  <p className="text-lg font-extrabold text-blue-400 mt-0.5">{activeCand.relevant_sap_experience_years} Years</p>
                </div>
                <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
                  <span className="text-[11px] text-slate-400">Target Min Exp</span>
                  <p className="text-lg font-extrabold text-emerald-400 mt-0.5">{activeCand.min_target_experience} Years</p>
                </div>
                <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
                  <span className="text-[11px] text-slate-400">Target Max Exp</span>
                  <p className="text-lg font-extrabold text-emerald-400 mt-0.5">{activeCand.max_target_experience} Years</p>
                </div>
              </div>
            </div>

            {/* Compensation & Preferences */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-slate-800/40 p-3 rounded-xl border border-slate-800">
                <span className="text-xs text-slate-400">Current / Expected CTC</span>
                <p className="text-sm font-semibold text-white mt-1">
                  {activeCand.current_ctc || 'N/A'} → <span className="text-emerald-400">{activeCand.expected_ctc || 'N/A'}</span>
                </p>
              </div>
              <div className="bg-slate-800/40 p-3 rounded-xl border border-slate-800">
                <span className="text-xs text-slate-400">Preferred Locations</span>
                <p className="text-sm font-semibold text-white mt-1">
                  {activeCand.preferred_locations?.join(', ') || 'Any'}
                </p>
              </div>
              <div className="bg-slate-800/40 p-3 rounded-xl border border-slate-800">
                <span className="text-xs text-slate-400">Work Modes</span>
                <p className="text-sm font-semibold text-white mt-1">
                  {activeCand.preferred_work_modes?.join(', ') || 'Any'}
                </p>
              </div>
            </div>

            {/* Resume Details & Keywords */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Resume Attachment (Used for Applications)
                </h3>
                {latestResume && (
                  <span className="text-xs text-emerald-400 font-semibold flex items-center space-x-1">
                    <Check className="w-3.5 h-3.5" />
                    <span>Uploaded & Ready</span>
                  </span>
                )}
              </div>

              {latestResume ? (
                <div className="bg-slate-800/50 border border-slate-700/80 rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-2.5 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/20">
                        <FileText className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white">{latestResume.original_filename}</p>
                        <p className="text-xs text-slate-400">
                          {(latestResume.file_size / 1024).toFixed(1)} KB • Uploaded {new Date(latestResume.uploaded_at).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <a
                        href={`/api/candidates/${activeCand.id}/resume/download`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs font-medium transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </a>
                      <button
                        onClick={() => {
                          setUploadError(null);
                          setResumeFile(null);
                          setIsResumeModalOpen(true);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium transition-colors"
                      >
                        Replace Resume
                      </button>
                    </div>
                  </div>

                  {latestResume.extracted_keywords && latestResume.extracted_keywords.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-slate-700/60">
                      <span className="text-[11px] text-slate-400 font-semibold block mb-1.5">
                        Extracted SAP Keywords from Resume:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {latestResume.extracted_keywords.map((kw, idx) => (
                          <span key={idx} className="text-[11px] px-2 py-0.5 rounded bg-slate-700/80 text-blue-200 border border-slate-600/60 font-medium">
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="bg-slate-800/30 border border-dashed border-slate-700 rounded-xl p-6 text-center">
                  <FileText className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                  <p className="text-xs text-slate-400 mb-3">No resume uploaded yet for {activeCand.full_name}.</p>
                  <button
                    onClick={() => {
                      setUploadError(null);
                      setResumeFile(null);
                      setIsResumeModalOpen(true);
                    }}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold"
                  >
                    Upload Resume (PDF / DOCX)
                  </button>
                </div>
              )}
            </div>

            {/* Candidate Skills List & Quick Add */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Configured SAP Skills ({activeCand.skills?.length || 0})
                </h3>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {activeCand.skills?.map((skill) => (
                  <div
                    key={skill.id}
                    className="flex items-center space-x-2 bg-slate-800 border border-slate-700 px-3 py-1.5 rounded-lg text-xs"
                  >
                    <span className="font-semibold text-white">{skill.skill_name}</span>
                    <span className="text-[10px] text-blue-400 bg-blue-950 px-1.5 py-0.5 rounded border border-blue-900 font-semibold">
                      {skill.proficiency_level}
                    </span>
                    <span className="text-[10px] text-slate-400">{skill.years_of_experience}y</span>
                    {skill.id && (
                      <button
                        onClick={() => onDeleteSkill(activeCand.id, skill.id!)}
                        className="text-slate-500 hover:text-rose-400 ml-1 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {/* Add Skill Form */}
              <form onSubmit={handleAddSkillSubmit} className="flex flex-wrap gap-2 pt-2 border-t border-slate-800">
                <input
                  type="text"
                  placeholder="Add skill (e.g. S/4HANA Finance, OData)"
                  value={newSkillName}
                  onChange={(e) => setNewSkillName(e.target.value)}
                  className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white placeholder-slate-500 flex-1 min-w-[200px]"
                />
                <select
                  value={newSkillProficiency}
                  onChange={(e) => setNewSkillProficiency(e.target.value)}
                  className="bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                  <option value="Expert">Expert</option>
                </select>
                <input
                  type="number"
                  step="0.5"
                  min="0.5"
                  value={newSkillYears}
                  onChange={(e) => setNewSkillYears(parseFloat(e.target.value))}
                  className="bg-slate-800 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-white w-16"
                  title="Years of experience"
                />
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
                >
                  Add Skill
                </button>
              </form>
            </div>
          </div>
        )}
      </div>

      {/* Upload Resume Modal */}
      {isResumeModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between pb-3 border-b border-slate-800">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                  <Upload className="w-5 h-5 text-blue-400" />
                  <span>Upload Resume for {activeCand?.full_name}</span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Supported formats: <strong className="text-slate-300">PDF, DOCX, DOC, or TXT</strong>
                </p>
              </div>
              <button
                onClick={() => {
                  setIsResumeModalOpen(false);
                  setResumeFile(null);
                  setUploadError(null);
                }}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            {uploadError && (
              <div className="bg-rose-950/60 border border-rose-800/80 p-3 rounded-xl flex items-center space-x-2 text-xs text-rose-300">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{uploadError}</span>
              </div>
            )}

            <form onSubmit={handleResumeUploadSubmit} className="space-y-4">
              {/* Drag and Drop Zone */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                    setResumeFile(e.dataTransfer.files[0]);
                    setUploadError(null);
                  }
                }}
                className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all ${
                  isDragging
                    ? 'border-blue-500 bg-blue-950/30'
                    : resumeFile
                    ? 'border-emerald-500/80 bg-emerald-950/20'
                    : 'border-slate-700 bg-slate-800/40 hover:border-slate-600'
                }`}
              >
                <input
                  type="file"
                  id="resume-file-input"
                  accept=".pdf,.docx,.doc,.txt"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      setResumeFile(e.target.files[0]);
                      setUploadError(null);
                    }
                  }}
                  className="hidden"
                />

                {resumeFile ? (
                  <div className="space-y-2">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
                      <FileCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{resumeFile.name}</p>
                      <p className="text-xs text-emerald-400 mt-0.5">
                        {(resumeFile.size / 1024).toFixed(1)} KB • Ready to upload
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setResumeFile(null)}
                      className="text-xs text-rose-400 hover:text-rose-300 underline font-medium pt-1"
                    >
                      Remove file
                    </button>
                  </div>
                ) : (
                  <label htmlFor="resume-file-input" className="cursor-pointer block space-y-2">
                    <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center mx-auto border border-blue-500/20">
                      <Upload className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-sm font-semibold text-blue-400 hover:underline">Click to browse</span>
                      <span className="text-sm text-slate-400"> or drag and drop your resume here</span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      PDF, DOCX, or TXT (Max 15MB)
                    </p>
                  </label>
                )}
              </div>

              {/* Modal footer buttons */}
              <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setIsResumeModalOpen(false);
                    setResumeFile(null);
                    setUploadError(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUploading || !resumeFile}
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg shadow-blue-600/30 disabled:opacity-50 flex items-center space-x-2"
                >
                  {isUploading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>{isUploading ? 'Parsing & Uploading...' : 'Upload & Parse Resume'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add / Edit Profile Modal */}
      {(isCreateModalOpen || isEditModalOpen) && (
        <div className="fixed inset-0 bg-black/75 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 shadow-2xl my-8">
            <h3 className="text-lg font-bold text-white mb-4">
              {isCreateModalOpen ? 'Create New SAP Candidate Profile' : `Edit Profile: ${activeCand?.full_name}`}
            </h3>

            <form onSubmit={isCreateModalOpen ? handleSaveCreate : handleSaveEdit} className="space-y-4">
              {/* Basic Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.full_name}
                    onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Candidate Profile Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => {
                      const emailVal = e.target.value;
                      setFormData({ 
                        ...formData, 
                        email: emailVal,
                        sender_email: formData.sender_email ? formData.sender_email : emailVal
                      });
                    }}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              {/* Dedicated Outreach Gmail Credentials */}
              <div className="bg-slate-950/80 border border-blue-500/30 rounded-xl p-4 space-y-3">
                <div className="flex items-center space-x-2 text-blue-400">
                  <Mail className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider text-white">
                    Recruiter Outreach Gmail Credentials (SMTP)
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Enter this candidate's Gmail address and a 16-character Google App Password. Whenever an application is sent for this candidate, the system connects directly to Gmail SMTP and sends from this address.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-slate-300 block mb-1">Sender Gmail Address</label>
                    <input
                      type="email"
                      value={formData.sender_email || formData.email || ''}
                      onChange={(e) => setFormData({ ...formData, sender_email: e.target.value })}
                      placeholder="e.g. suresh1007sap@gmail.com"
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white font-mono"
                    />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-xs text-slate-300">16-Character App Password</label>
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="text-[11px] text-blue-400 hover:text-blue-300 flex items-center space-x-0.5"
                      >
                        {showPassword ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                        <span>{showPassword ? 'Hide' : 'Show'}</span>
                      </button>
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={formData.gmail_app_password || ''}
                      onChange={(e) => setFormData({ ...formData, gmail_app_password: e.target.value })}
                      placeholder="e.g. abcd efgh ijkl mnop"
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white font-mono"
                    />
                  </div>
                </div>

                {/* Helper hint & Test Credentials Button */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-slate-800">
                  <span className="text-[11px] text-slate-500">
                    Get an App Password at:{' '}
                    <a
                      href="https://myaccount.google.com/apppasswords"
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-400 underline hover:text-blue-300"
                    >
                      myaccount.google.com/apppasswords
                    </a>
                  </span>

                  <button
                    type="button"
                    onClick={handleTestModalSmtp}
                    disabled={isTestingSmtp}
                    className="px-3 py-1.5 rounded-lg bg-blue-900/60 hover:bg-blue-800/80 text-blue-300 border border-blue-700/60 text-xs font-semibold flex items-center space-x-1.5 w-fit disabled:opacity-50 cursor-pointer"
                  >
                    {isTestingSmtp && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    <span>{isTestingSmtp ? 'Testing SMTP...' : 'Test Gmail Credentials'}</span>
                  </button>
                </div>

                {smtpTestResult && (
                  <div className={`p-2.5 rounded-lg border text-xs flex items-center space-x-2 ${
                    smtpTestResult.success
                      ? 'bg-emerald-950/70 border-emerald-800 text-emerald-300'
                      : 'bg-rose-950/70 border-rose-800 text-rose-300'
                  }`}>
                    {smtpTestResult.success ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                    )}
                    <span>{smtpTestResult.message}</span>
                  </div>
                )}
              </div>

              {/* Module & Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Primary SAP Module *</label>
                  <select
                    value={formData.primary_sap_module}
                    onChange={(e) => setFormData({ ...formData, primary_sap_module: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                  >
                    <option value="SAP FICO">SAP FICO</option>
                    <option value="SAP MM">SAP MM</option>
                    <option value="SAP SD">SAP SD</option>
                    <option value="SAP ABAP">SAP ABAP</option>
                    <option value="SAP HANA">SAP HANA</option>
                    <option value="SAP Basis">SAP Basis</option>
                    <option value="SAP SuccessFactors">SAP SuccessFactors</option>
                    <option value="SAP EWM">SAP EWM</option>
                    <option value="SAP PP">SAP PP</option>
                    <option value="SAP PM">SAP PM</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Current Location *</label>
                  <input
                    type="text"
                    required
                    value={formData.current_location}
                    onChange={(e) => setFormData({ ...formData, current_location: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              {/* Experience Window */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Total Exp (Yrs)</label>
                  <input
                    type="number"
                    step="0.5"
                    value={formData.total_experience_years}
                    onChange={(e) => setFormData({ ...formData, total_experience_years: parseFloat(e.target.value) })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Relevant SAP Exp</label>
                  <input
                    type="number"
                    step="0.5"
                    value={formData.relevant_sap_experience_years}
                    onChange={(e) => setFormData({ ...formData, relevant_sap_experience_years: parseFloat(e.target.value) })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Min Target Exp</label>
                  <input
                    type="number"
                    step="0.5"
                    value={formData.min_target_experience}
                    onChange={(e) => setFormData({ ...formData, min_target_experience: parseFloat(e.target.value) })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Max Target Exp</label>
                  <input
                    type="number"
                    step="0.5"
                    value={formData.max_target_experience}
                    onChange={(e) => setFormData({ ...formData, max_target_experience: parseFloat(e.target.value) })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white"
                  />
                </div>
              </div>

              {/* Compensation */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Notice Period (Days)</label>
                  <input
                    type="number"
                    value={formData.notice_period_days}
                    onChange={(e) => setFormData({ ...formData, notice_period_days: parseInt(e.target.value) })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Current CTC</label>
                  <input
                    type="text"
                    value={formData.current_ctc || ''}
                    onChange={(e) => setFormData({ ...formData, current_ctc: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white"
                    placeholder="e.g. 14 LPA"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Expected CTC</label>
                  <input
                    type="text"
                    value={formData.expected_ctc || ''}
                    onChange={(e) => setFormData({ ...formData, expected_ctc: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white"
                    placeholder="e.g. 18 LPA"
                  />
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex justify-end space-x-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setIsCreateModalOpen(false);
                    setIsEditModalOpen(false);
                  }}
                  className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md"
                >
                  Save Profile & Credentials
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
