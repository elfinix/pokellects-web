import React from 'react';
import { Sliders } from 'lucide-react';
import type { WorkspaceTab } from '@/shared/components';
import { useAdminDashboardData } from './hooks/useAdminDashboardData';
import { ExecutiveStatsGrid } from './components/ExecutiveStatsGrid';
import { QuickNavGrid } from './components/QuickNavGrid';
import { PlatformHealthRow } from './components/PlatformHealthRow';
import { ADMIN_DASHBOARD_STYLES } from './admin-dashboard.styles';

interface AdminDashboardPageProps {
  onNavigate?: (tab: WorkspaceTab) => void;
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({ onNavigate }) => {
  const {
    currentUser,
    totalUsers,
    playersCount,
    adminCount,
    totalRegistrations,
    totalMinigames,
    platformWinRate,
    sessionCount,
    gameStats,
    regionalCompletion,
    regionalChartMax,
  } = useAdminDashboardData();

  return (
    <div className={ADMIN_DASHBOARD_STYLES.page}>
      <div className={ADMIN_DASHBOARD_STYLES.headerRow}>
        <div className="space-y-1.5">
          <h1 className={ADMIN_DASHBOARD_STYLES.heading}>System Control & Overview</h1>
          <p className={ADMIN_DASHBOARD_STYLES.subheading}>
            Logged in as{' '}
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {currentUser?.firstName} {currentUser?.lastName || ''}
            </span>{' '}
            ({currentUser?.username}). Live metrics synchronized with Convex cloud backend.
          </p>
        </div>

        {onNavigate && (
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => onNavigate('admin-config')}
              className={ADMIN_DASHBOARD_STYLES.headerActionBtn}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Configure System</span>
            </button>
          </div>
        )}
      </div>

      <ExecutiveStatsGrid
        totalUsers={totalUsers}
        playersCount={playersCount}
        adminCount={adminCount}
        totalRegistrations={totalRegistrations}
        totalMinigames={totalMinigames}
        platformWinRate={platformWinRate}
      />

      <QuickNavGrid onNavigate={onNavigate} />

      <PlatformHealthRow
        regionalCompletion={regionalCompletion}
        regionalChartMax={regionalChartMax}
        gameStats={gameStats}
        sessionCount={sessionCount}
      />
    </div>
  );
};

export default AdminDashboardPage;

