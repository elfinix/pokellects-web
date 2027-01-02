import React from 'react';
import { Award, CheckCircle2, Crown } from 'lucide-react';
import { RegionIcon } from '@/shared/components';
import { PROFILE_COPY, PROFILE_REGIONS, REGIONAL_FIZZ_BUBBLES } from '../Profile.constants';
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
  const isAllComplete = totalUnlocked >= 1025;

  return (
    <div className={PROFILE_STYLES.sectionCard}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <CompassIcon className="w-4 h-4 text-red-600 dark:text-red-400" />
            <span>{PROFILE_COPY.regionalMatrix.heading}</span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {PROFILE_COPY.regionalMatrix.subtitle}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {isAllComplete && (
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 border border-amber-300/80 dark:border-amber-700/60 px-2.5 py-1 rounded-xl shadow-2xs">
              <Crown className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
              <span>{PROFILE_COPY.regionalMatrix.allCompleteBadge}</span>
            </span>
          )}
          <span
            className={`text-xs font-mono font-bold px-3 py-1 rounded-xl ${
              isAllComplete
                ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/60'
                : 'text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800'
            }`}
          >
            {totalUnlocked}{PROFILE_COPY.regionalMatrix.totalSuffix}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {PROFILE_REGIONS.map((r) => {
          const count = byGeneration[r.gen]?.unlocked || 0;
          const total = byGeneration[r.gen]?.total || 100;
          const pct = Math.min(100, Math.round((count / total) * 100));
          const isComplete = total > 0 && count >= total;

          return (
            <div
              key={r.id}
              className={
                isComplete
                  ? `${PROFILE_STYLES.regionTile} border-white/25 text-white`
                  : PROFILE_STYLES.regionTile
              }
              style={
                isComplete
                  ? {
                      background: `linear-gradient(135deg, ${r.accentHex} 0%, color-mix(in srgb, ${r.accentHex} 68%, #0f172a) 100%)`,
                      borderColor: 'rgba(255, 255, 255, 0.24)',
                      boxShadow: `0 14px 30px -16px ${r.accentHex}b3`,
                    }
                  : undefined
              }
            >
              {isComplete && (
                <>
                  {/* Top-left subtle specular sheen */}
                  <div
                    className="absolute inset-0 pointer-events-none z-0"
                    style={{
                      background:
                        'radial-gradient(circle at 12% 0%, rgba(255,255,255,0.22) 0%, transparent 55%)',
                    }}
                  />
                  {/* Rising fizz bubbles */}
                  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
                    {REGIONAL_FIZZ_BUBBLES.map((bubble, idx) => (
                      <span
                        key={idx}
                        className="absolute -bottom-2 rounded-full bg-white/45 border border-white/50 animate-region-fizz"
                        style={
                          {
                            left: bubble.left,
                            width: `${bubble.size}px`,
                            height: `${bubble.size}px`,
                            '--fizz-duration': bubble.duration,
                            '--fizz-delay': bubble.delay,
                            '--fizz-drift': bubble.drift,
                          } as React.CSSProperties
                        }
                      />
                    ))}
                  </div>
                  <Award
                    className="absolute -right-3 -bottom-3 w-20 h-20 pointer-events-none opacity-15 text-white rotate-12 z-0"
                    aria-hidden="true"
                  />
                </>
              )}

              <div className="absolute inset-y-0 left-0 w-8 pointer-events-none overflow-hidden select-none z-0">
                <svg
                  className="absolute inset-y-0 left-0 h-full w-6.5 opacity-35 pointer-events-none transition-transform duration-500 group-hover:scale-x-115 origin-left"
                  viewBox="0 0 30 100"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M 0,0 C 16,20 22,45 14,70 C 8,85 15,95 0,100 Z"
                    fill={isComplete ? 'rgba(255, 255, 255, 0.35)' : r.accentHex}
                  />
                </svg>
                <svg
                  className="absolute inset-y-0 left-0 h-full w-3.5 opacity-90 pointer-events-none transition-transform duration-500 group-hover:scale-x-115 origin-left"
                  viewBox="0 0 20 100"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M 0,0 C 12,18 15,45 7,72 C 4,86 10,96 0,100 Z"
                    fill={isComplete ? 'rgba(255, 255, 255, 0.65)' : r.accentHex}
                  />
                </svg>
              </div>

              <div className="flex items-center justify-between gap-2.5 relative z-10">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 shadow-2xs ${
                      isComplete
                        ? 'bg-white/20 border-white/35 text-white backdrop-blur-xs'
                        : r.iconBg
                    }`}
                  >
                    <RegionIcon regionId={r.id} tone="profile" active={isComplete} />
                  </div>
                  <div className="min-w-0">
                    <div
                      className={`text-xs font-bold truncate flex items-center gap-1.5 ${
                        isComplete ? 'text-white' : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      <span>{r.name}</span>
                      <span
                        className={`text-[10px] font-mono font-semibold ${
                          isComplete ? 'text-white/75' : 'text-slate-400 dark:text-slate-500'
                        }`}
                      >
                        {PROFILE_COPY.regionalMatrix.genPrefix}{r.gen}
                      </span>
                    </div>
                    <span
                      className={`text-[10px] font-mono block ${
                        isComplete ? 'text-white/75' : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      {r.badgeRange}
                    </span>
                  </div>
                </div>

                {isComplete ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider shrink-0 bg-slate-950/25 dark:bg-slate-950/40 border border-white/25 text-white backdrop-blur-xs">
                    <CheckCircle2 className="w-3 h-3 shrink-0 text-white/95" />
                    <span>{PROFILE_COPY.regionalMatrix.masteredBadge}</span>
                  </span>
                ) : (
                  <span className="text-xs font-mono font-black shrink-0" style={{ color: pct > 0 ? r.accentHex : '#94a3b8' }}>
                    {pct}%
                  </span>
                )}
              </div>

              <div className="space-y-1.5 relative z-10">
                <div
                  className={`flex items-center justify-between text-[11px] font-mono ${
                    isComplete ? 'text-white/85' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  <span>
                    <strong className={isComplete ? 'text-white' : 'text-slate-800 dark:text-slate-200'}>
                      {count}
                    </strong>
                    {PROFILE_COPY.regionalMatrix.registeredSuffix}
                  </span>
                  <span className={isComplete ? 'text-white font-bold' : undefined}>
                    {isComplete ? `${pct}%` : `${total}${PROFILE_COPY.regionalMatrix.totalLabelSuffix}`}
                  </span>
                </div>
                <div
                  className={`w-full h-2 rounded-full overflow-hidden ${
                    isComplete ? 'bg-slate-950/30 border border-white/15' : 'bg-slate-200/80 dark:bg-slate-800'
                  }`}
                >
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${pct}%`,
                      background: isComplete
                        ? 'linear-gradient(90deg, rgba(255, 255, 255, 0.5) 0%, rgba(255, 255, 255, 0.82) 100%)'
                        : r.accentHex,
                      boxShadow: isComplete ? '0 0 8px rgba(255, 255, 255, 0.3)' : undefined,
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
