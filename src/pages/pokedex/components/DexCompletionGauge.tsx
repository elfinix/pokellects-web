import React from 'react';
import { BookOpen } from 'lucide-react';
import { POKEDEX_COPY } from '../Pokedex.constants';
import { POKEDEX_STYLES } from '../Pokedex.styles';

interface DexCompletionGaugeProps {
  completionRatePercent: number;
  totalUnlocked: number;
}

export const DexCompletionGauge: React.FC<DexCompletionGaugeProps> = ({
  completionRatePercent,
  totalUnlocked,
}) => {
  const ringRadius = 19;
  const circumference = 2 * Math.PI * ringRadius;
  const strokeDashoffset =
    circumference - (Math.min(100, Math.max(0, completionRatePercent)) / 100) * circumference;

  return (
    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-1">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-display tracking-tight flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-red-600 to-rose-500 flex items-center justify-center text-white shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <span>{POKEDEX_COPY.gauge.title}</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-xl leading-relaxed">
          {POKEDEX_COPY.gauge.subtitle}
        </p>
      </div>

      <div className={POKEDEX_STYLES.gaugeCard}>
        <div className="relative w-12 h-12 sm:w-13 sm:h-13 flex items-center justify-center shrink-0">
          <svg className="w-12 h-12 sm:w-13 sm:h-13 -rotate-90 transform" viewBox="0 0 48 48">
            <defs>
              <linearGradient id="completionRingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#dc2626" />
                <stop offset="60%" stopColor="#f43f5e" />
                <stop offset="100%" stopColor="#fb7185" />
              </linearGradient>
            </defs>
            <circle cx="24" cy="24" r={22} fill="none" stroke="#94a3b8" strokeWidth="0.75" strokeDasharray="2 3" opacity="0.45" />
            <circle cx="24" cy="24" r={ringRadius} fill="none" stroke="currentColor" className="text-slate-200 dark:text-slate-700" strokeWidth="3.5" />
            <circle
              cx="24"
              cy="24"
              r={ringRadius}
              fill="none"
              stroke="url(#completionRingGradient)"
              strokeWidth="3.5"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-700 ease-out"
            />
          </svg>

          <div className="absolute inset-2 rounded-full bg-gradient-to-br from-slate-50/90 via-white to-slate-100/70 dark:from-slate-800 dark:via-slate-900 dark:to-slate-950 border border-slate-100/90 dark:border-slate-700/60 shadow-inner dark:shadow-[inset_0_1px_3px_rgba(0,0,0,0.6)] flex items-center justify-center">
            <div className="flex items-baseline leading-none">
              <span className="text-[11px] sm:text-xs font-black text-slate-900 dark:text-white font-mono tracking-tight">
                {completionRatePercent}
              </span>
              <span className="text-[8px] font-bold text-red-500 font-mono ml-0.5">%</span>
            </div>
          </div>
        </div>

        <div className="space-y-0.5 relative z-10">
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider">
              {POKEDEX_COPY.gauge.completionLabel}
            </span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white font-mono tracking-tight">
              {totalUnlocked}
            </span>
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 font-mono">{POKEDEX_COPY.gauge.totalSuffix}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

