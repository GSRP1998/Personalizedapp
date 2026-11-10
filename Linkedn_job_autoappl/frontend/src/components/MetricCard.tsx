import React from 'react';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: number | string;
  subtitle?: string;
  icon: LucideIcon;
  colorScheme: 'blue' | 'emerald' | 'amber' | 'rose' | 'indigo' | 'purple';
  onClick?: () => void;
}

const colorMap = {
  blue: {
    bg: 'bg-blue-950/30',
    border: 'border-blue-800/40',
    iconBg: 'bg-blue-600/20 text-blue-400',
    textColor: 'text-blue-400',
  },
  emerald: {
    bg: 'bg-emerald-950/30',
    border: 'border-emerald-800/40',
    iconBg: 'bg-emerald-600/20 text-emerald-400',
    textColor: 'text-emerald-400',
  },
  amber: {
    bg: 'bg-amber-950/30',
    border: 'border-amber-800/40',
    iconBg: 'bg-amber-600/20 text-amber-400',
    textColor: 'text-amber-400',
  },
  rose: {
    bg: 'bg-rose-950/30',
    border: 'border-rose-800/40',
    iconBg: 'bg-rose-600/20 text-rose-400',
    textColor: 'text-rose-400',
  },
  indigo: {
    bg: 'bg-indigo-950/30',
    border: 'border-indigo-800/40',
    iconBg: 'bg-indigo-600/20 text-indigo-400',
    textColor: 'text-indigo-400',
  },
  purple: {
    bg: 'bg-purple-950/30',
    border: 'border-purple-800/40',
    iconBg: 'bg-purple-600/20 text-purple-400',
    textColor: 'text-purple-400',
  },
};

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  colorScheme,
  onClick,
}) => {
  const scheme = colorMap[colorScheme];

  return (
    <div
      onClick={onClick}
      className={`rounded-xl p-5 border ${scheme.bg} ${scheme.border} transition-all duration-200 ${
        onClick ? 'cursor-pointer hover:border-slate-500 hover:scale-[1.01]' : ''
      }`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">{title}</p>
          <p className="text-2xl sm:text-3xl font-extrabold text-white mt-1.5">{value}</p>
          {subtitle && <p className="text-xs text-slate-400 mt-1">{subtitle}</p>}
        </div>
        <div className={`p-3 rounded-xl ${scheme.iconBg}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
};

