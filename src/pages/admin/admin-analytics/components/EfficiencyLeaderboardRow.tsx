import React from 'react';
import { Gamepad2, Trophy } from 'lucide-react';
import { MinigameMetricItem, TrainerRankItem } from '../utils/platformAnalytics';
import { ADMIN_ANALYTICS_COPY } from '../AdminAnalytics.constants';
import { ADMIN_ANALYTICS_STYLES } from '../AdminAnalytics.styles';

interface EfficiencyLeaderboardRowProps {
  minigameMetrics: MinigameMetricItem[];
  trainerRanks: TrainerRankItem[];
}

export const EfficiencyLeaderboardRow: React.FC<EfficiencyLeaderboardRowProps> = ({
  minigameMetrics,
  trainerRanks,
}) => {
  return (
    <div className={ADMIN_ANALYTICS_STYLES.twoColGrid}>
      <div className={ADMIN_ANALYTICS_STYLES.panelCard}>
        <div className="flex items-center gap-2">
          <Gamepad2 className="w-4 h-4 text-purple-600 dark:text-purple-400" />
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {ADMIN_ANALYTICS_COPY.leaderboard.efficiencyHeading}
          </h2>
        </div>

        <div className="space-y-3 pt-1">
          {minigameMetrics.map((g) => (
            <div
              key={g.id}
              className="p-3.5 rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 space-y-2.5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className={`text-xs font-bold ${g.color}`}>{g.name}</div>
                  <div className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">
                    {g.total}{ADMIN_ANALYTICS_COPY.leaderboard.playedConnector}{g.wins}{ADMIN_ANALYTICS_COPY.leaderboard.victoriesSuffix}
                  </div>
                </div>
                <div className="text-right space-y-0.5">
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-100 font-mono">
                    {g.winRate}{ADMIN_ANALYTICS_COPY.leaderboard.winRateSuffix}
                  </div>
                  <div className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">
                    {ADMIN_ANALYTICS_COPY.leaderboard.avgDurationPrefix}{g.avgTime}{ADMIN_ANALYTICS_COPY.leaderboard.avgDurationSuffix}
                  </div>
                </div>
              </div>
              <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div className="h-full rounded-full bg-purple-600 transition-all" style={{ width: `${g.winRate}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={ADMIN_ANALYTICS_STYLES.panelCard}>
        <div className="flex items-center gap-2">
          <Trophy className="w-4 h-4 text-purple-600 dark:text-purple-400" />
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {ADMIN_ANALYTICS_COPY.leaderboard.leaderboardHeading}
          </h2>
        </div>

        <div className="space-y-2.5 pt-1">
          {trainerRanks.map((tr, idx) => (
            <div
              key={tr.id}
              className="p-3 rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-mono font-black text-xs flex items-center justify-center">
                  #{idx + 1}
                </span>
                <div>
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100 block">
                    {tr.name}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">@{tr.username}</span>
                </div>
              </div>

              <div className="flex items-center gap-4 text-right">
                <div>
                  <span className="text-xs font-bold text-purple-600 dark:text-purple-400 font-mono block">
                    {tr.unlockedCount}{ADMIN_ANALYTICS_COPY.leaderboard.dexSuffix}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">{tr.arenaWins}{ADMIN_ANALYTICS_COPY.leaderboard.minigameWinsSuffix}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

