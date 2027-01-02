import React from 'react';
import { Sliders } from 'lucide-react';
import type { WorkspaceTab } from '@/shared/components';
import { useAdminDashboardData } from './hooks/useAdminDashboardData';
import { ExecutiveStatsGrid } from './components/ExecutiveStatsGrid';
import { QuickNavGrid } from './components/QuickNavGrid';
import { PlatformHealthRow } from './components/PlatformHealthRow';
import { ADMIN_DASHBOARD_COPY } from './AdminDashboard.constants';
import { ADMIN_DASHBOARD_STYLES } from './AdminDashboard.styles';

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
        <div className={ADMIN_DASHBOARD_STYLES.headerTitleGroup}>
          <h1 className={ADMIN_DASHBOARD_STYLES.heading}>{ADMIN_DASHBOARD_COPY.heading}</h1>
          <p className={ADMIN_DASHBOARD_STYLES.subheading}>
            {ADMIN_DASHBOARD_COPY.loggedInPrefix}
            <span className={ADMIN_DASHBOARD_STYLES.loggedInName}>
              {currentUser?.firstName} {currentUser?.lastName || ''}
            </span>{' '}
            ({currentUser?.username})
            {ADMIN_DASHBOARD_COPY.liveMetricsSuffix}
          </p>
        </div>

        {onNavigate && (
          <div className={ADMIN_DASHBOARD_STYLES.headerActions}>
            <button
              type="button"
              onClick={() => onNavigate('admin-config')}
              className={ADMIN_DASHBOARD_STYLES.headerActionBtn}
            >
              <Sliders className={ADMIN_DASHBOARD_STYLES.headerActionIcon} />
              <span>{ADMIN_DASHBOARD_COPY.configureSystemButton}</span>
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
