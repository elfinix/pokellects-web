import { useEffect, useMemo, useRef, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { usePokedex } from '@/context/PokedexContext';
import { Pokemon } from '@/types/pokemon';
import { POKEMON_TYPE_THEMES } from '@/styles/theme';
import { GENERATIONS_LIST, METRICS_ANIMATION_DURATION_MS } from '../Dashboard.constants';

export function useDashboardMetrics() {
  const { currentUser } = useAuth();
  const {
    allPokemon,
    unlockedIds,
    unlockedEntries,
    stats,
    isEntriesLoaded,
    selectedPokemon,
    isModalOpen,
    isNewlyRegistered,
    openDetailModal,
    closeDetailModal,
  } = usePokedex();

  const targetWins = (currentUser as any)?.stats?.arenaWins ?? 0;
  const [displayedMetrics, setDisplayedMetrics] = useState({
    unlocked: 0,
    completionRate: 0,
    wins: 0,
  });
  const latestMetricsRef = useRef(displayedMetrics);

  useEffect(() => {
    if (!isEntriesLoaded) return;

    const target = {
      unlocked: stats.totalUnlocked,
      completionRate: stats.completionRatePercent,
      wins: targetWins,
    };
    const start = latestMetricsRef.current;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const durationMs = prefersReducedMotion ? 0 : METRICS_ANIMATION_DURATION_MS;
    const startTime = performance.now();
    let frameId = 0;

    const step = (now: number) => {
      const raw = durationMs === 0 ? 1 : Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - raw, 3);
      const next = {
        unlocked: Math.round(start.unlocked + (target.unlocked - start.unlocked) * eased),
        completionRate: Number(
          (start.completionRate + (target.completionRate - start.completionRate) * eased).toFixed(1)
        ),
        wins: Math.round(start.wins + (target.wins - start.wins) * eased),
      };
      latestMetricsRef.current = next;
      setDisplayedMetrics(next);
      if (raw < 1) frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isEntriesLoaded, stats.totalUnlocked, stats.completionRatePercent, targetWins]);

  const unlockedPokemonList = useMemo(
    () => allPokemon.filter((p) => unlockedIds.includes(p.id)),
    [allPokemon, unlockedIds]
  );

  const recentlyRegisteredList = useMemo(() => {
    const sortedEntries = [...unlockedEntries].sort(
      (a, b) => new Date(b.unlockedAt).getTime() - new Date(a.unlockedAt).getTime()
    );
    const pokemonMap = new Map(allPokemon.map((p) => [p.id, p]));
    return sortedEntries
      .map((entry) => pokemonMap.get(entry.pokemonId))
      .filter((p): p is Pokemon => Boolean(p));
  }, [unlockedEntries, allPokemon]);

  const genData = useMemo(
    () =>
      GENERATIONS_LIST.map((gen) => {
        const genStat = stats.byGeneration[gen] || { unlocked: 0, total: 100 };
        return {
          name: `Gen ${gen}`,
          unlocked: genStat.unlocked,
          undiscovered: Math.max(0, genStat.total - genStat.unlocked),
          total: genStat.total,
        };
      }),
    [stats.byGeneration]
  );

  const typePieData = useMemo(() => {
    const typeCountMap: Record<string, number> = {};
    unlockedPokemonList.forEach((poke) => {
      poke.types.forEach((t) => {
        typeCountMap[t] = (typeCountMap[t] || 0) + 1;
      });
    });

    return Object.entries(typeCountMap)
      .map(([type, count]) => ({
        name: type.toUpperCase(),
        value: count,
        color: POKEMON_TYPE_THEMES[type as keyof typeof POKEMON_TYPE_THEMES]?.accentHex || '#94a3b8',
      }))
      .sort((a, b) => b.value - a.value);
  }, [unlockedPokemonList]);

  const featuredPokemon = useMemo(() => {
    if (currentUser?.leadPartnerId) {
      return allPokemon.find((p) => p.id === currentUser.leadPartnerId) || null;
    }
    if (!isEntriesLoaded) return null;
    return unlockedPokemonList[0] || allPokemon[0] || null;
  }, [allPokemon, currentUser?.leadPartnerId, isEntriesLoaded, unlockedPokemonList]);

  return {
    firstName: currentUser?.firstName,
    unlockedIds,
    displayedMetrics,
    unlockedPokemonList,
    recentlyRegisteredList,
    genData,
    typePieData,
    featuredPokemon,
    selectedPokemon,
    isModalOpen,
    isNewlyRegistered,
    openDetailModal,
    closeDetailModal,
  };
}

