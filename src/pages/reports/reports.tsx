import React from 'react';
import { BarChart3 } from 'lucide-react';
import { useReportsData } from './hooks/useReportsData';
import { ReportsKpiGrid } from './components/ReportsKpiGrid';
import { RadarDistributionRow } from './components/RadarDistributionRow';
import { CompetencyTrajectoryRow } from './components/CompetencyTrajectoryRow';
import { BiometricScatterCard } from './components/BiometricScatterCard';
import { REPORTS_STYLES } from './reports.styles';

export const ReportsPage: React.FC = () => {
  const {
    stats,
    isEntriesLoaded,
    isDark,
    shouldAnimate,
    chartTooltipStyle,
    chartTooltipTextStyle,
    unlockedCount,
    metrics,
    radarData,
    regionalPieData,
    hasRegionalUnlocked,
    minigamesData,
    genProgressionData,
    scatterData,
  } = useReportsData();

  return (
    <div className={REPORTS_STYLES.page}>
      <div className={REPORTS_STYLES.headerWrap}>
        <h1 className={REPORTS_STYLES.heading}>
          <div className={REPORTS_STYLES.headingBadge}>
            <BarChart3 className="w-5 h-5" />
          </div>
          <span>Analytics</span>
        </h1>
        <p className={REPORTS_STYLES.subheading}>
          In-depth empirical biometric reports, stat radar distributions, and regional discovery analytics.
        </p>
      </div>

      <ReportsKpiGrid stats={stats} metrics={metrics} />

      <RadarDistributionRow
        isDark={isDark}
        isEntriesLoaded={isEntriesLoaded}
        shouldAnimate={shouldAnimate}
        unlockedCount={unlockedCount}
        metrics={metrics}
        radarData={radarData}
        regionalPieData={regionalPieData}
        hasRegionalUnlocked={hasRegionalUnlocked}
        chartTooltipStyle={chartTooltipStyle}
        chartTooltipTextStyle={chartTooltipTextStyle}
      />

      <CompetencyTrajectoryRow
        isDark={isDark}
        isEntriesLoaded={isEntriesLoaded}
        shouldAnimate={shouldAnimate}
        totalUnlocked={stats.totalUnlocked}
        minigamesData={minigamesData}
        genProgressionData={genProgressionData}
        chartTooltipStyle={chartTooltipStyle}
        chartTooltipTextStyle={chartTooltipTextStyle}
      />

      <BiometricScatterCard
        isDark={isDark}
        isEntriesLoaded={isEntriesLoaded}
        shouldAnimate={shouldAnimate}
        unlockedCount={unlockedCount}
        scatterData={scatterData}
        chartTooltipStyle={chartTooltipStyle}
        chartTooltipTextStyle={chartTooltipTextStyle}
      />
    </div>
  );
};

export default ReportsPage;

