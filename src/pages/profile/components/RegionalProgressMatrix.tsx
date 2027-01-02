import React from 'react';
import { RegionIcon } from '@/shared/components';
import { PROFILE_COPY, PROFILE_REGIONS } from '../Profile.constants';
import { PROFILE_STYLES } from '../Profile.styles';

const CompassIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="12" r="10" />
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
  </svg>
);

interface RegionalProgressMatrixProps {
  totalUnlocked: number;
  byGeneration: Record<number, { unlocked: number; total: number }>;
}

export const RegionalProgressMatrix: React.FC<RegionalProgressMatrixProps> = ({
  totalUnlocked,
  byGeneration,
}) => {
  return (
    <div className={PROFILE_STYLES.sectionCard}>
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <CompassIcon className="w-4 h-4 text-red-600 dark:text-red-400" />
            <span>{PROFILE_COPY.regionalMatrix.heading}</span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {PROFILE_COPY.regionalMatrix.subtitle}
          </p>
        </div>
        <span className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-xl">
          {totalUnlocked}{PROFILE_COPY.regionalMatrix.totalSuffix}
        </span>
      </div>

      <div className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {PROFILE_REGIONS.map((r) => {
          const count = byGeneration[r.gen]?.unlocked || 0;
          const total = byGeneration[r.gen]?.total || 100;
          const pct = Math.round((count / total) * 100);

          return (
            <div key={r.id} className={PROFILE_STYLES.regionTile}>
              <div className="absolute inset-y-0 left-0 w-8 pointer-events-none overflow-hidden select-none z-0">
                <svg
                  className="absolute inset-y-0 left-0 h-full w-6.5 opacity-35 pointer-events-none transition-transform duration-500 group-hover:scale-x-115 origin-left"
                  viewBox="0 0 30 100"
                  preserveAspectRatio="none"
                >
                  <path d="M 0,0 C 16,20 22,45 14,70 C 8,85 15,95 0,100 Z" fill={r.accentHex} />
                </svg>
                <svg
                  className="absolute inset-y-0 left-0 h-full w-3.5 opacity-90 pointer-events-none transition-transform duration-500 group-hover:scale-x-115 origin-left"
                  viewBox="0 0 20 100"
                  preserveAspectRatio="none"
                >
                  <path d="M 0,0 C 12,18 15,45 7,72 C 4,86 10,96 0,100 Z" fill={r.accentHex} />
                </svg>
              </div>

              <div className="flex items-center justify-between gap-3 relative z-10">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 shadow-2xs ${r.iconBg}`}>
                    <RegionIcon regionId={r.id} tone="profile" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-900 dark:text-white truncate flex items-center gap-1.5">
                      <span>{r.name}</span>
                      <span className="text-[10px] font-mono font-semibold text-slate-400 dark:text-slate-500">{PROFILE_COPY.regionalMatrix.genPrefix}{r.gen}</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 block">{r.badgeRange}</span>
                  </div>
                </div>

                <span className="text-xs font-mono font-black shrink-0" style={{ color: pct > 0 ? r.accentHex : '#94a3b8' }}>
                  {pct}%
                </span>
              </div>

              <div className="space-y-1.5 relative z-10">
                <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                  <span>
                    <strong className="text-slate-800 dark:text-slate-200">{count}</strong>{PROFILE_COPY.regionalMatrix.registeredSuffix}
                  </span>
                  <span>{total}{PROFILE_COPY.regionalMatrix.totalLabelSuffix}</span>
                </div>
                <div className="w-full bg-slate-200/80 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, backgroundColor: r.accentHex }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
