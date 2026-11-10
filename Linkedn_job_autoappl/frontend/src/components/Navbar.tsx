import React from 'react';
import { 
  Briefcase, 
  Users, 
  Mail, 
  Settings, 
  History, 
  LayoutDashboard, 
  Play, 
  Square, 
  Sparkles,
  RefreshCw,
  FileSpreadsheet
} from 'lucide-react';
import { SchedulerStatus } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  pendingApprovalsCount: number;
  schedulerStatus?: SchedulerStatus;
  onToggleScheduler: () => void;
  onTriggerNow: () => void;
  isTriggering: boolean;
  onDownloadDailyReport?: () => void;
  isDownloadingReport?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  pendingApprovalsCount,
  schedulerStatus,
  onToggleScheduler,
  onTriggerNow,
  isTriggering,
  onDownloadDailyReport,
  isDownloadingReport
}) => {
  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'candidates', label: 'Candidate Profiles', icon: Users },
    { id: 'jobs', label: 'Job Opportunities', icon: Briefcase },
    { 
      id: 'emails', 
      label: 'Email Center', 
      icon: Mail, 
      badge: pendingApprovalsCount > 0 ? pendingApprovalsCount : undefined 
    },
    { id: 'automation', label: 'Automation', icon: Settings },
    { id: 'history', label: 'Application History', icon: History },
  ];

  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('overview')}>
            <div className="bg-gradient-to-tr from-blue-600 to-indigo-500 text-white p-2.5 rounded-xl shadow-lg shadow-blue-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xl font-bold bg-gradient-to-r from-blue-400 via-indigo-300 to-sky-300 bg-clip-text text-transparent">
                  SAP Job Hunter
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full font-semibold bg-blue-950 text-blue-400 border border-blue-800/60">
                  AI v1.0
                </span>
              </div>
              <p className="text-xs text-slate-400">LinkedIn Monitoring & Auto Application System</p>
            </div>
          </div>

          {/* Quick Automation Status & Controls */}
          <div className="hidden md:flex items-center space-x-3">
            <div className="flex items-center px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700/80 text-xs">
              <span className={`w-2.5 h-2.5 rounded-full mr-2 ${schedulerStatus?.is_running ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
              <span className="text-slate-300 font-medium mr-2">
                Scheduler: {schedulerStatus?.is_running ? `Active (${schedulerStatus.interval_minutes}m)` : 'Paused'}
              </span>
              <button
                onClick={onToggleScheduler}
                className={`text-xs px-2 py-0.5 rounded font-medium transition-colors ${
                  schedulerStatus?.is_running
                    ? 'bg-rose-950/80 text-rose-300 hover:bg-rose-900 border border-rose-800/50'
                    : 'bg-emerald-950/80 text-emerald-300 hover:bg-emerald-900 border border-emerald-800/50'
                }`}
              >
                {schedulerStatus?.is_running ? 'Stop' : 'Start'}
              </button>
            </div>

            <button
              onClick={onTriggerNow}
              disabled={isTriggering}
              className="flex items-center space-x-1.5 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
              title="Trigger immediate discovery and matching cycle"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isTriggering ? 'animate-spin' : ''}`} />
              <span>{isTriggering ? 'Running...' : 'Run Now'}</span>
            </button>

            {onDownloadDailyReport && (
              <button
                onClick={onDownloadDailyReport}
                disabled={isDownloadingReport}
                className="flex items-center space-x-1.5 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50"
                title="Download consolidated Excel report (.xlsx) with Discovered Jobs and Sent Applications"
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
                <span>{isDownloadingReport ? 'Exporting...' : 'Daily Excel'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-1 sm:space-x-2 border-t border-slate-800/60 overflow-x-auto py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-150 whitespace-nowrap ${
                  isActive
                    ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
                {item.badge !== undefined && (
                  <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs px-1.5 py-0.2 rounded-full font-bold ml-1">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};

