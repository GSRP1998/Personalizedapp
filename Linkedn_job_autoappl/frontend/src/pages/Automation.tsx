import React, { useState } from 'react';
import { 
  Settings, 
  Play, 
  Square, 
  RefreshCw, 
  ShieldAlert, 
  Clock, 
  CheckCircle2, 
  AlertTriangle,
  Sliders,
  Database,
  Key
} from 'lucide-react';
import { SchedulerStatus, SchedulerLog } from '../types';

interface AutomationProps {
  schedulerStatus: SchedulerStatus | null;
  logs: SchedulerLog[];
  settingsMap: Record<string, { value: string; description: string }>;
  onToggleScheduler: () => Promise<void>;
  onTriggerNow: () => Promise<void>;
  onSaveSettings: (newSettings: Record<string, string>) => Promise<void>;
  isTriggering: boolean;
}

export const Automation: React.FC<AutomationProps> = ({
  schedulerStatus,
  logs,
  settingsMap,
  onToggleScheduler,
  onTriggerNow,
  onSaveSettings,
  isTriggering
}) => {
  const [intervalMin, setIntervalMin] = useState(
    settingsMap?.scheduler_interval_minutes?.value || '60'
  );
  const [minMatchScore, setMinMatchScore] = useState(
    settingsMap?.min_match_score?.value || '70'
  );
  const [autoSend, setAutoSend] = useState(
    settingsMap?.auto_send_enabled?.value === 'true'
  );
  const [locations, setLocations] = useState(
    settingsMap?.preferred_locations?.value || 'Hyderabad, Bengaluru, Pune, Mumbai, Remote'
  );
  const [geminiApiKey, setGeminiApiKey] = useState(
    settingsMap?.gemini_api_key?.value || ''
  );
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveSuccess(false);
    try {
      await onSaveSettings({
        scheduler_interval_minutes: intervalMin,
        min_match_score: minMatchScore,
        auto_send_enabled: String(autoSend),
        preferred_locations: locations,
        gemini_api_key: geminiApiKey
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
            <Settings className="w-6 h-6 text-blue-400" />
            <span>Automation & Hourly Scheduler Settings</span>
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Configure autonomous hourly cycles, match thresholds, Gmail dispatch rules, and inspect execution logs.
          </p>
        </div>

        <button
          onClick={onTriggerNow}
          disabled={isTriggering}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all shadow-md shadow-blue-600/30 self-start"
        >
          <RefreshCw className={`w-4 h-4 ${isTriggering ? 'animate-spin' : ''}`} />
          <span>{isTriggering ? 'Running Cycle...' : 'Execute Full Cycle Now'}</span>
        </button>
      </div>

      {/* Scheduler Status Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <div className={`p-4 rounded-2xl ${schedulerStatus?.is_running ? 'bg-emerald-950/70 border border-emerald-800 text-emerald-400' : 'bg-amber-950/70 border border-amber-800 text-amber-400'}`}>
            <Clock className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-lg font-bold text-white">
                Scheduler Status: {schedulerStatus?.is_running ? 'Active & Running' : 'Paused / Stopped'}
              </h2>
              <span className={`w-2.5 h-2.5 rounded-full ${schedulerStatus?.is_running ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Runs automatically every <strong className="text-slate-200">{schedulerStatus?.interval_minutes || 60} minutes</strong>. Discovers new jobs, evaluates matches, and saves drafts.
            </p>
            {schedulerStatus?.next_run_time && (
              <p className="text-xs text-blue-400 mt-0.5">
                Next scheduled trigger: {new Date(schedulerStatus.next_run_time).toLocaleTimeString()}
              </p>
            )}
          </div>
        </div>

        <button
          onClick={onToggleScheduler}
          className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-md ${
            schedulerStatus?.is_running
              ? 'bg-rose-950 text-rose-300 border border-rose-800 hover:bg-rose-900'
              : 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-emerald-600/20'
          }`}
        >
          {schedulerStatus?.is_running ? (
            <>
              <Square className="w-4 h-4 fill-current" />
              <span>Stop Scheduler</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              <span>Start Scheduler</span>
            </>
          )}
        </button>
      </div>

      {/* Settings Form */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center space-x-2 pb-4 mb-4 border-b border-slate-800">
          <Sliders className="w-5 h-5 text-blue-400" />
          <h2 className="text-base font-bold text-white">Matching & Automation Rules</h2>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Interval */}
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">
                Automation Cycle Frequency (Minutes)
              </label>
              <input
                type="number"
                min="1"
                max="1440"
                value={intervalMin}
                onChange={(e) => setIntervalMin(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
              />
              <span className="text-[11px] text-slate-500 mt-1 block">Default: 60 minutes</span>
            </div>

            {/* Minimum Match Score */}
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">
                Minimum Match Score for Auto-Drafting ({minMatchScore}%)
              </label>
              <input
                type="range"
                min="40"
                max="95"
                value={minMatchScore}
                onChange={(e) => setMinMatchScore(e.target.value)}
                className="w-full accent-blue-500"
              />
              <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                <span>Moderate (50%)</span>
                <span>Good Match (70% - Recommended)</span>
                <span>Excellent Only (85%)</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Preferred Locations */}
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">
                Default Target Locations
              </label>
              <input
                type="text"
                value={locations}
                onChange={(e) => setLocations(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                placeholder="Hyderabad, Bengaluru, Pune, Remote"
              />
              <span className="text-[11px] text-slate-500 mt-1 block">Comma-separated target cities</span>
            </div>

            {/* Gemini API Key */}
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1 flex items-center space-x-1">
                <Key className="w-3.5 h-3.5 text-blue-400" />
                <span>Google Gemini API Key (Optional)</span>
              </label>
              <input
                type="password"
                value={geminiApiKey}
                onChange={(e) => setGeminiApiKey(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white font-mono"
                placeholder="AIzaSy... (Leave blank to use built-in SAP context engine)"
              />
              <span className="text-[11px] text-slate-500 mt-1 block">
                If omitted, system uses built-in SAP expert heuristic generator.
              </span>
            </div>
          </div>

          {/* Auto Send Toggle */}
          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/80 flex items-start space-x-3">
            <input
              type="checkbox"
              id="autoSendCheck"
              checked={autoSend}
              onChange={(e) => setAutoSend(e.target.checked)}
              className="mt-1 w-4 h-4 rounded text-blue-600 bg-slate-800 border-slate-700"
            />
            <label htmlFor="autoSendCheck" className="text-xs text-slate-300 cursor-pointer">
              <strong className="text-white block font-semibold mb-0.5">Enable Instant Automatic Sending (Skip Manual Approval)</strong>
              When checked, emails for eligible candidates scoring above {minMatchScore}% with verified public recruitment contacts will be sent immediately via Gmail without manual approval.
              <span className="text-amber-400 block mt-1 font-medium">
                Recommendation: Keep disabled to review and personalize drafts prior to sending.
              </span>
            </label>
          </div>

          <div className="flex items-center justify-between pt-2">
            {saveSuccess && (
              <span className="text-xs text-emerald-400 font-semibold flex items-center space-x-1">
                <CheckCircle2 className="w-4 h-4" />
                <span>Settings saved successfully!</span>
              </span>
            )}
            <div className="ml-auto">
              <button
                type="submit"
                disabled={isSaving}
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md transition-all"
              >
                {isSaving ? 'Saving...' : 'Save Settings'}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Scheduler Execution Logs */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center space-x-2 pb-2">
          <Database className="w-5 h-5 text-blue-400" />
          <h2 className="text-base font-bold text-white">Scheduler Execution History Logs</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-800/80 uppercase text-slate-400 tracking-wider">
              <tr>
                <th className="py-2.5 px-3">Timestamp</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Jobs Discovered</th>
                <th className="py-2.5 px-3">Matches Evaluated</th>
                <th className="py-2.5 px-3">Emails Drafted</th>
                <th className="py-2.5 px-3">Duration</th>
                <th className="py-2.5 px-3">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {logs && logs.length > 0 ? (
                logs.slice(0, 10).map((log) => (
                  <tr key={log.id} className="hover:bg-slate-800/30">
                    <td className="py-2.5 px-3 font-mono text-slate-300">
                      {new Date(log.execution_time).toLocaleString()}
                    </td>
                    <td className="py-2.5 px-3">
                      <span className={`px-2 py-0.5 rounded-full font-bold ${
                        log.status === 'Success' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' :
                        log.status === 'Running' ? 'bg-blue-950 text-blue-400 border border-blue-800' :
                        'bg-rose-950 text-rose-400 border border-rose-800'
                      }`}>
                        {log.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-3">{log.jobs_discovered_count}</td>
                    <td className="py-2.5 px-3">{log.matches_found_count}</td>
                    <td className="py-2.5 px-3">{log.emails_drafted_count}</td>
                    <td className="py-2.5 px-3">{log.duration_seconds}s</td>
                    <td className="py-2.5 px-3 text-slate-400 truncate max-w-[200px]">
                      {log.error_details || 'Completed cleanly'}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="py-6 text-center text-slate-500">
                    No execution logs recorded yet.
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

