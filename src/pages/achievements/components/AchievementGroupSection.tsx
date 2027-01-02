import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ACHIEVEMENTS_COPY, EvaluatedAchievement } from '../Achievements.constants';
import { ACHIEVEMENTS_STYLES } from '../Achievements.styles';

interface AchievementGroupSectionProps {
  label: string;
  description: string;
  achievements: EvaluatedAchievement[];
}

export const AchievementGroupSection: React.FC<AchievementGroupSectionProps> = ({
  label,
  description,
  achievements,
}) => {
  if (achievements.length === 0) return null;

  const completedInGroup = achievements.filter((a) => a.isCompleted).length;

  return (
    <div className="space-y-4">
      <div className={ACHIEVEMENTS_STYLES.sectionHeader}>
        <div className="min-w-0 flex-1">
          <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">{label}</h2>
          <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
            {description}
          </p>
        </div>
        <span className="text-[11px] sm:text-xs font-mono font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg sm:rounded-xl shrink-0">
          {completedInGroup} / {achievements.length}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:gap-3">
        {achievements.map((ach) => {
          const Icon = ach.icon;
          const lastMilestone = ach.milestones[ach.milestones.length - 1];

          return (
            <div
              key={ach.id}
              className={`p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl border transition-all duration-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 sm:gap-4 ${
                ach.isCompleted ? ACHIEVEMENTS_STYLES.cardCompleted : ACHIEVEMENTS_STYLES.cardInProgress
              }`}
            >
              {/* Left: Icon and Details */}
              <div className="flex items-start gap-3 sm:gap-4 min-w-0 flex-1">
                <div
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 border ${ach.iconBg}`}
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>

                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                      {ach.title}
                    </h3>
                    {ach.isCompleted && (
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.2 rounded-md bg-emerald-100 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 text-[9px] sm:text-[10px] font-bold">
                        <CheckCircle2 className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-600 dark:text-emerald-400" />
                        <span>{ACHIEVEMENTS_COPY.group.completedBadge}</span>
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-xl">
                    {ach.description}
                  </p>

                  <div className="flex items-center gap-1 sm:gap-1.5 pt-0.5 sm:pt-1 flex-wrap">
                    {ach.milestones.map((m) => {
                      const reached = ach.currentVal >= m;
                      return (
                        <span
                          key={m}
                          className={`px-1.5 sm:px-2 py-0.5 rounded-md sm:rounded-lg text-[9px] sm:text-[10px] font-mono font-bold border transition-colors ${
                            reached
                              ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800/60'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          {m === lastMilestone && m > 100 ? `${m}${ACHIEVEMENTS_COPY.group.allMilestoneSuffix}` : m}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right: Progress bar & Count */}
              <div className="w-full md:w-56 space-y-1.5 shrink-0 pt-2.5 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-500 dark:text-slate-400 text-[10px] sm:text-[11px]">
                    {ach.isCompleted ? (
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold">{ACHIEVEMENTS_COPY.group.masteredStatus}</span>
                    ) : (
                      <span>{ACHIEVEMENTS_COPY.group.nextPrefix}{ach.nextMilestone}</span>
                    )}
                  </span>
                  <span className="font-mono font-bold text-slate-800 dark:text-slate-200 text-[10px] sm:text-[11px]">
                    {ach.currentVal} / {ach.nextMilestone}
                  </span>
                </div>

                <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 sm:h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      ach.isCompleted ? 'bg-emerald-600 dark:bg-emerald-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${ach.progressPercent}%` }}
                  />
                </div>

                <span className="text-[9px] sm:text-[10px] text-slate-400 dark:text-slate-500 font-mono text-right block">
                  {ach.isCompleted
                    ? ACHIEVEMENTS_COPY.group.allMilestonesReached
                    : `${Math.max(0, ach.nextMilestone - ach.currentVal)}${ACHIEVEMENTS_COPY.group.remainingSuffix}`}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

