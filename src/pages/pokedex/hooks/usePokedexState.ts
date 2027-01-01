import React, { useEffect, useMemo, useRef, useState } from 'react';
import { usePokedex } from '@/context/PokedexContext';
import { DisplayMode, ToolboxFilters } from '@/shared/components';
import {
  BATCH_INCREMENT,
  INITIAL_BATCH_SIZE,
  POKEDEX_DISPLAY_MODE_STORAGE_KEY,
  REGION_ID_RANGES,
  REGIONS,
  RegionId,
} from '../pokedex.constants';

export function usePokedexState() {
  const {
    allPokemon,
    unlockedIds,
    selectedPokemon,
    isModalOpen,
    isNewlyRegistered,
    openDetailModal,
    closeDetailModal,
    stats,
  } = usePokedex();

  const [selectedRegion, setSelectedRegion] = useState<RegionId>('national');
  const [displayMode, setDisplayMode] = useState<DisplayMode>(() => {
    return (localStorage.getItem(POKEDEX_DISPLAY_MODE_STORAGE_KEY) as DisplayMode) || 'card';
  });

  const handleDisplayModeChange = (mode: DisplayMode) => {
    setDisplayMode(mode);
    try {
      localStorage.setItem(POKEDEX_DISPLAY_MODE_STORAGE_KEY, mode);
    } catch {
      // ignore storage error in private mode
    }
  };

  const [filters, setFilters] = useState<ToolboxFilters>({
    searchQuery: '',
    selectedType: 'all',
    selectedGeneration: 'all',
    sortCriteria: 'id',
    sortOrder: 'asc',
  });

  const unlockedSet = useMemo(() => new Set(unlockedIds), [unlockedIds]);
  const deferredSearchQuery = React.useDeferredValue(filters.searchQuery);

  const handleResetFilters = () => {
    setSelectedRegion('national');
    setFilters({
      searchQuery: '',
      selectedType: 'all',
      selectedGeneration: 'all',
      sortCriteria: 'id',
      sortOrder: 'asc',
    });
  };

  const unlockedCountByRegion = useMemo(() => {
    const counts: Record<RegionId, number> = {
      national: unlockedIds.length,
      kanto: 0,
      johto: 0,
      hoenn: 0,
      sinnoh: 0,
      unova: 0,
      kalos: 0,
      alola: 0,
      galar: 0,
      hisui: 0,
      paldea: 0,
      lumiose: 0,
    };

    for (const id of unlockedIds) {
      for (const [rId, [min, max]] of Object.entries(REGION_ID_RANGES)) {
        if (rId !== 'national' && id >= min && id <= max) {
          counts[rId as RegionId] = (counts[rId as RegionId] || 0) + 1;
        }
      }
    }
    return counts;
  }, [unlockedIds]);

  const currentRegionInfo = useMemo(() => {
    const region = REGIONS.find((r) => r.id === selectedRegion) || REGIONS[0];
    const [minId, maxId] = REGION_ID_RANGES[selectedRegion];
    const totalInRegion =
      selectedRegion === 'national'
        ? allPokemon.length
        : allPokemon.filter((p) => p.id >= minId && p.id <= maxId).length;
    const unlockedInRegion = unlockedCountByRegion[selectedRegion] || 0;
    const pct = totalInRegion > 0 ? Math.round((unlockedInRegion / totalInRegion) * 100) : 0;
    return { ...region, totalInRegion, unlockedInRegion, pct };
  }, [selectedRegion, allPokemon, unlockedCountByRegion]);

  const filteredPokemon = useMemo(() => {
    const query = deferredSearchQuery.trim().toLowerCase();
    const hasActiveToolbarFilter = query.length > 0 || filters.selectedType !== 'all';

    return allPokemon
      .filter((p) => {
        if (selectedRegion !== 'national') {
          const [minId, maxId] = REGION_ID_RANGES[selectedRegion];
          if (p.id < minId || p.id > maxId) return false;
        }
        if (hasActiveToolbarFilter && !unlockedSet.has(p.id)) return false;

        if (query) {
          const matchesName = p.displayName.toLowerCase().includes(query) || p.name.toLowerCase().includes(query);
          const matchesId = String(p.id).padStart(4, '0').includes(query) || String(p.id) === query;
          if (!matchesName && !matchesId) return false;
        }

        if (filters.selectedType !== 'all' && !p.types.includes(filters.selectedType)) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        let comp = 0;
        if (filters.sortCriteria === 'id') {
          comp = a.id - b.id;
        } else if (filters.sortCriteria === 'name') {
          comp = a.displayName.localeCompare(b.displayName);
        } else if (filters.sortCriteria === 'stat') {
          const totalA = a.stats.reduce((acc, s) => acc + s.baseStat, 0);
          const totalB = b.stats.reduce((acc, s) => acc + s.baseStat, 0);
          comp = totalA - totalB;
        }
        return filters.sortOrder === 'asc' ? comp : -comp;
      });
  }, [
    allPokemon,
    deferredSearchQuery,
    filters.selectedType,
    filters.sortCriteria,
    filters.sortOrder,
    unlockedSet,
    selectedRegion,
  ]);

  const registeredPokemonList = useMemo(
    () =>
      allPokemon
        .filter((p) => {
          if (!unlockedSet.has(p.id)) return false;
          if (selectedRegion !== 'national') {
            const [minId, maxId] = REGION_ID_RANGES[selectedRegion];
            if (p.id < minId || p.id > maxId) return false;
          }
          return true;
        })
        .sort((a, b) => a.id - b.id),
    [allPokemon, unlockedSet, selectedRegion]
  );

  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH_SIZE);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const filteredLength = filteredPokemon.length;
  const hasMore = visibleCount < filteredLength;

  useEffect(() => {
    setVisibleCount(INITIAL_BATCH_SIZE);
  }, [filters, selectedRegion]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !hasMore) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          React.startTransition(() => {
            setVisibleCount((prev) => Math.min(filteredLength, prev + BATCH_INCREMENT));
          });
        }
      },
      { rootMargin: '600px' }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, filteredLength]);

  const visiblePokemon = useMemo(
    () => filteredPokemon.slice(0, visibleCount),
    [filteredPokemon, visibleCount]
  );

  return {
    allPokemon,
    unlockedIds,
    unlockedSet,
    stats,
    selectedPokemon,
    isModalOpen,
    isNewlyRegistered,
    openDetailModal,
    closeDetailModal,
    selectedRegion,
    setSelectedRegion,
    displayMode,
    handleDisplayModeChange,
    filters,
    setFilters,
    handleResetFilters,
    unlockedCountByRegion,
    currentRegionInfo,
    filteredPokemon,
    registeredPokemonList,
    visibleCount,
    visiblePokemon,
    sentinelRef,
  };
}

