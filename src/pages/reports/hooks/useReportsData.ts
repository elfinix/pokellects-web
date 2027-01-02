import { useMemo } from 'react';
import { useAuth } from '@/context/AuthContext';
import { usePokedex } from '@/context/PokedexContext';
import { useTheme } from '@/context/ThemeContext';
import {
  buildBiometricScatterData,
  buildGenerationProgressionData,
  buildMinigameCompetencyData,
  buildRadarData,
  buildRegionalPieData,
  computeCollectionMetrics,
} from '../utils/reportMetrics';
import { getChartTooltipStyle, getChartTooltipTextStyle } from '../Reports.styles';

export const useReportsData = () => {
  const { currentUser } = useAuth();
  const { stats, allPokemon, unlockedIds, isEntriesLoaded } = usePokedex();
  const { isDark } = useTheme();

  const shouldAnimate =
    typeof window === 'undefined' ||
    !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const chartTooltipStyle = useMemo(() => getChartTooltipStyle(isDark), [isDark]);
  const chartTooltipTextStyle = useMemo(() => getChartTooltipTextStyle(isDark), [isDark]);

  const unlockedList = useMemo(
    () => allPokemon.filter((p) => unlockedIds.includes(p.id)),
    [allPokemon, unlockedIds],
  );

  const metrics = useMemo(() => computeCollectionMetrics(unlockedList), [unlockedList]);
  const radarData = useMemo(() => buildRadarData(metrics.avgStats), [metrics.avgStats]);
  const regionalPieData = useMemo(() => buildRegionalPieData(stats), [stats]);
  const hasRegionalUnlocked = useMemo(
    () => regionalPieData.some((r) => r.value > 0),
    [regionalPieData],
  );
  const minigamesData = useMemo(() => buildMinigameCompetencyData(currentUser), [currentUser]);
  const genProgressionData = useMemo(() => buildGenerationProgressionData(stats), [stats]);
  const scatterData = useMemo(() => buildBiometricScatterData(unlockedList), [unlockedList]);

  return {
    stats,
    isEntriesLoaded,
    isDark,
    shouldAnimate,
    chartTooltipStyle,
    chartTooltipTextStyle,
    unlockedCount: unlockedList.length,
    metrics,
    radarData,
    regionalPieData,
    hasRegionalUnlocked,
    minigamesData,
    genProgressionData,
    scatterData,
  };
};

