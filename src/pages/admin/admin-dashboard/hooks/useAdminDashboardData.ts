import { useMemo } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useDatabaseVersion } from '@/hooks/useDatabaseVersion';
import { REGION_METADATA } from '@/services/pokemonIndex';
import storageService from '@/services/storageService';
import { buildAdminGameSeries } from '../admin-dashboard.constants';

export const useAdminDashboardData = () => {
  const { currentUser, availableUsers } = useAuth();
  const databaseVersion = useDatabaseVersion();

  const allDexEntries = useMemo(() => storageService.getAllPokedexEntries(), [databaseVersion]);
  const allSessions = useMemo(() => storageService.getArenaSessions(), [databaseVersion]);
  const flags = useMemo(() => storageService.getFeatureFlags(), [databaseVersion]);

  const playersCount = availableUsers.filter((u) => u.role === 'player').length;
  const adminCount = availableUsers.filter((u) => u.role === 'admin').length;
  const totalRegistrations = allDexEntries.length;

  const totalMinigames = allSessions.length;
  const wonMinigames = allSessions.filter((s) => s.isWon).length;
  const platformWinRate = totalMinigames > 0 ? Math.round((wonMinigames / totalMinigames) * 100) : 0;

  const gameStats = useMemo(() => {
    return buildAdminGameSeries(flags).map((g) => {
      const sessions = allSessions.filter((s) => s.gameType === g.id);
      const wins = sessions.filter((s) => s.isWon).length;
      const rate = sessions.length > 0 ? Math.round((wins / sessions.length) * 100) : 0;
      return {
        ...g,
        totalPlayed: sessions.length,
        wins,
        winRate: rate,
      };
    });
  }, [allSessions, flags]);

  const regionalCompletion = useMemo(
    () =>
      REGION_METADATA.map((region) => {
        const total = region.endId - region.startId + 1;
        const uniqueCollected = new Set(
          allDexEntries
            .filter((entry) => entry.pokemonId >= region.startId && entry.pokemonId <= region.endId)
            .map((entry) => entry.pokemonId),
        );
        const collected = uniqueCollected.size;
        return { ...region, total, collected, percent: Math.round((collected / total) * 100) };
      }),
    [allDexEntries],
  );

  const regionalChartMax = Math.max(
    10,
    Math.ceil(Math.max(...regionalCompletion.map((region) => region.percent)) / 5) * 5,
  );

  return {
    currentUser,
    totalUsers: availableUsers.length,
    playersCount,
    adminCount,
    totalRegistrations,
    totalMinigames,
    platformWinRate,
    sessionCount: allSessions.length,
    gameStats,
    regionalCompletion,
    regionalChartMax,
  };
};

