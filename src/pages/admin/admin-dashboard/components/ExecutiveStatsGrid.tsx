import React from 'react';
import { BookOpen, Gamepad2, HardDrive, Users } from 'lucide-react';
import { ADMIN_DASHBOARD_COPY } from '../AdminDashboard.constants';
import { ADMIN_DASHBOARD_STYLES } from '../AdminDashboard.styles';

interface ExecutiveStatsGridProps {
  totalUsers: number;
  playersCount: number;
  adminCount: number;
  totalRegistrations: number;
  totalMinigames: number;
  platformWinRate: number;
}

export const ExecutiveStatsGrid: React.FC<ExecutiveStatsGridProps> = ({
  totalUsers,
  playersCount,
  adminCount,
  totalRegistrations,
  totalMinigames,
  platformWinRate,
}) => {
  return (
    <div className={ADMIN_DASHBOARD_STYLES.statsGrid}>
      <div className={ADMIN_DASHBOARD_STYLES.statCard}>
        <div className="flex items-center justify-between">
          <span className={ADMIN_DASHBOARD_STYLES.statLabel}>{ADMIN_DASHBOARD_COPY.stats.trainersLabel}</span>
          <div className="w-9 h-9 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200/70 dark:border-indigo-800/60 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
            <Users className="w-4 h-4" />
          </div>
        </div>
        <div>
          <div className={ADMIN_DASHBOARD_STYLES.statValue}>{totalUsers}</div>
          <div className={ADMIN_DASHBOARD_STYLES.statDetail}>
            {playersCount}{ADMIN_DASHBOARD_COPY.stats.activePlayersConnector}{adminCount}{ADMIN_DASHBOARD_COPY.stats.adminSuffix}
          </div>
        </div>
      </div>

      <div className={ADMIN_DASHBOARD_STYLES.statCard}>
        <div className="flex items-center justify-between">
          <span className={ADMIN_DASHBOARD_STYLES.statLabel}>{ADMIN_DASHBOARD_COPY.stats.dexEntriesLabel}</span>
          <div className="w-9 h-9 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200/70 dark:border-amber-800/60 flex items-center justify-center text-amber-600 dark:text-amber-400">
            <BookOpen className="w-4 h-4" />
          </div>
        </div>
        <div>
          <div className={ADMIN_DASHBOARD_STYLES.statValue}>{totalRegistrations}</div>
          <div className={ADMIN_DASHBOARD_STYLES.statDetail}>{ADMIN_DASHBOARD_COPY.stats.dexEntriesDetail}</div>
        </div>
      </div>

      <div className={ADMIN_DASHBOARD_STYLES.statCard}>
        <div className="flex items-center justify-between">
          <span className={ADMIN_DASHBOARD_STYLES.statLabel}>{ADMIN_DASHBOARD_COPY.stats.minigameBattlesLabel}</span>
          <div className="w-9 h-9 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/70 dark:border-emerald-800/60 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <Gamepad2 className="w-4 h-4" />
          </div>
        </div>
        <div>
          <div className={ADMIN_DASHBOARD_STYLES.statValue}>{totalMinigames}</div>
          <div className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-0.5 font-semibold">
            {platformWinRate}{ADMIN_DASHBOARD_COPY.stats.winRateSuffix}
          </div>
        </div>
      </div>

      <div className={ADMIN_DASHBOARD_STYLES.statCard}>
        <div className="flex items-center justify-between">
          <span className={ADMIN_DASHBOARD_STYLES.statLabel}>{ADMIN_DASHBOARD_COPY.stats.convexCloudLabel}</span>
          <div className="w-9 h-9 rounded-2xl bg-teal-50 dark:bg-teal-950/50 border border-teal-200/70 dark:border-teal-800/60 flex items-center justify-center text-teal-600 dark:text-teal-400">
            <HardDrive className="w-4 h-4" />
          </div>
        </div>
        <div>
          <div className="text-sm font-black text-slate-900 dark:text-slate-100 font-display tracking-tight flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{ADMIN_DASHBOARD_COPY.stats.productionCluster}</span>
          </div>
          <div className={ADMIN_DASHBOARD_STYLES.statDetail}>{ADMIN_DASHBOARD_COPY.stats.liveRecordsDetail}</div>
        </div>
      </div>
    </div>
  );
};

