import React from 'react';
import { ACHIEVEMENTS_COPY } from '../Achievements.constants';
import { ACHIEVEMENTS_STYLES } from '../Achievements.styles';

interface AchievementsSummaryGridProps {
  totalChallenges: number;
  completedCount: number;
}

export const AchievementsSummaryGrid: React.FC<AchievementsSummaryGridProps> = ({
  totalChallenges,
  completedCount,
}) => {
  const completionRate = totalChallenges > 0 ? Math.round((completedCount / totalChallenges) * 100) : 0;

  return (
    <div className={ACHIEVEMENTS_STYLES.summaryGrid}>
      <div className={ACHIEVEMENTS_STYLES.summaryCard}>
        <span className={ACHIEVEMENTS_STYLES.summaryLabel}>{ACHIEVEMENTS_COPY.summary.totalAwards}</span>
        <div className={`${ACHIEVEMENTS_STYLES.summaryValueBase} text-slate-900 dark:text-white`}>
          {totalChallenges}{' '}
          <span className="text-[10px] sm:text-xs text-slate-400 dark:text-slate-500 font-normal hidden min-[440px]:inline">
            {ACHIEVEMENTS_COPY.summary.challengesSuffix}
          </span>
        </div>
      </div>

      <div className={ACHIEVEMENTS_STYLES.summaryCard}>
        <span className={ACHIEVEMENTS_STYLES.summaryLabel}>{ACHIEVEMENTS_COPY.summary.mastered}</span>
        <div className={`${ACHIEVEMENTS_STYLES.summaryValueBase} text-emerald-600 dark:text-emerald-400`}>
          {completedCount}{' '}
          <span className="text-[10px] sm:text-xs text-slate-400 dark:text-slate-500 font-normal">
            / {totalChallenges}
          </span>
        </div>
      </div>

      <div className={ACHIEVEMENTS_STYLES.summaryCard}>
        <span className={ACHIEVEMENTS_STYLES.summaryLabel}>{ACHIEVEMENTS_COPY.summary.completionRate}</span>
        <div className={`${ACHIEVEMENTS_STYLES.summaryValueBase} text-amber-500 dark:text-amber-400`}>
          {completionRate}%
        </div>
      </div>
    </div>
  );
};

