import React, { useMemo } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useDatabaseVersion } from '@/hooks/useDatabaseVersion';
import storageService from '@/services/storageService';
import {
  buildAnalyticsOverview,
  buildDiscoveryBreakdown,
  buildGenerationStats,
  buildMinigameMetrics,
  buildTrainerRanks,
} from './utils/platformAnalytics';
import { AnalyticsKpiGrid } from './components/AnalyticsKpiGrid';
import { DiscoveryChannelsCard } from './components/DiscoveryChannelsCard';
import { GenerationCoverageCard } from './components/GenerationCoverageCard';
import { EfficiencyLeaderboardRow } from './components/EfficiencyLeaderboardRow';
import { ADMIN_ANALYTICS_STYLES } from './admin-analytics.styles';

export const AdminAnalyticsPage: React.FC = () => {
  const { availableUsers } = useAuth();
  const databaseVersion = useDatabaseVersion();

  const allDexEntries = useMemo(() => storageService.getAllPokedexEntries(), [databaseVersion]);
  const allSessions = useMemo(() => storageService.getArenaSessions(), [databaseVersion]);

  const generationStats = useMemo(() => buildGenerationStats(allDexEntries), [allDexEntries]);
  const discoveryBreakdown = useMemo(() => buildDiscoveryBreakdown(allDexEntries), [allDexEntries]);
  const minigameMetrics = useMemo(() => buildMinigameMetrics(allSessions), [allSessions]);
  const trainerRanks = useMemo(() => buildTrainerRanks(availableUsers), [availableUsers]);
  const overview = useMemo(
    () => buildAnalyticsOverview(allDexEntries, allSessions, trainerRanks.length),
    [allDexEntries, allSessions, trainerRanks.length],
  );

  return (
    <div className={ADMIN_ANALYTICS_STYLES.page}>
      <div className={ADMIN_ANALYTICS_STYLES.headerWrap}>
        <h1 className={ADMIN_ANALYTICS_STYLES.heading}>System Analytics & Ecosystem Insights</h1>
        <p className={ADMIN_ANALYTICS_STYLES.subheading}>
          Aggregated discovery rates across all 9 Pokémon generations, minigame performance curves, and player registration dynamics.
        </p>
      </div>

      <AnalyticsKpiGrid overview={overview} />
      <DiscoveryChannelsCard totalEntries={allDexEntries.length} discoveryBreakdown={discoveryBreakdown} />
      <GenerationCoverageCard generationStats={generationStats} />
      <EfficiencyLeaderboardRow minigameMetrics={minigameMetrics} trainerRanks={trainerRanks} />
    </div>
  );
};

export default AdminAnalyticsPage;

