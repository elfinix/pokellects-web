import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Search } from 'lucide-react';
import { POKEMON_TYPE_THEMES } from '@/styles/theme';
import { useStarterGreeting } from '@/hooks/useStarterGreeting';
import { PokemonDetailModal, Toolbox } from '@/shared/components';
import { POKEDEX_STYLES } from './pokedex.styles';
import { usePokedexState } from './hooks/usePokedexState';
import { DexCompletionGauge } from './components/DexCompletionGauge';
import { RegionSpotlightBanner } from './components/RegionSpotlightBanner';
import {
  PokemonCardSkeleton,
  PokemonRowSkeleton,
  RegisteredPokemonCard,
  RegisteredPokemonRow,
  UndiscoveredPokemonCard,
  UndiscoveredPokemonRow,
} from './components/PokemonCards';
import { FloatingRegistrationBar } from './components/FloatingRegistrationBar';

export const PokedexPage: React.FC = () => {
  useStarterGreeting();

  const {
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
  } = usePokedexState();

  return (
    <div className="space-y-7 sm:space-y-8 pb-36 relative">
      <DexCompletionGauge
        completionRatePercent={stats.completionRatePercent}
        totalUnlocked={stats.totalUnlocked}
      />

      <RegionSpotlightBanner
        selectedRegion={selectedRegion}
        onSelectRegion={setSelectedRegion}
        currentRegionInfo={currentRegionInfo}
        unlockedCountByRegion={unlockedCountByRegion}
        allPokemon={allPokemon}
      />

      <Toolbox
        filters={filters}
        onFilterChange={setFilters}
        onReset={handleResetFilters}
        totalResults={filteredPokemon.length}
        totalCount={allPokemon.length}
        placeholder="Search Pokémon..."
        displayMode={displayMode}
        onDisplayModeChange={handleDisplayModeChange}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={`${displayMode}-${selectedRegion}-${filters.selectedType}-${filters.sortCriteria}-${filters.sortOrder}-${filters.searchQuery}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
          className={displayMode === 'card' ? POKEDEX_STYLES.cardGrid : POKEDEX_STYLES.rowList}
        >
          {visiblePokemon.map((poke) => {
            const isUnlocked = unlockedSet.has(poke.id);
            const theme = POKEMON_TYPE_THEMES[poke.types[0]];

            if (!isUnlocked) {
              return displayMode === 'card' ? (
                <UndiscoveredPokemonCard key={poke.id} poke={poke} />
              ) : (
                <UndiscoveredPokemonRow key={poke.id} poke={poke} />
              );
            }

            return displayMode === 'card' ? (
              <RegisteredPokemonCard key={poke.id} poke={poke} theme={theme} onOpenModal={openDetailModal} />
            ) : (
              <RegisteredPokemonRow key={poke.id} poke={poke} theme={theme} onOpenModal={openDetailModal} />
            );
          })}

          {visibleCount < filteredPokemon.length &&
            Array.from({ length: Math.min(12, filteredPokemon.length - visibleCount) }).map((_, idx) =>
              displayMode === 'card' ? (
                <PokemonCardSkeleton key={`skeleton-load-batch-${idx}`} />
              ) : (
                <PokemonRowSkeleton key={`skeleton-load-batch-${idx}`} />
              )
            )}
        </motion.div>
      </AnimatePresence>

      {visibleCount < filteredPokemon.length && (
        <div ref={sentinelRef} className="h-6 w-full pointer-events-none -mt-3" />
      )}

      {filteredPokemon.length === 0 && (
        <div className={POKEDEX_STYLES.emptyState}>
          <Search className="w-8 h-8 text-rose-400 mx-auto" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">No Pokémon found</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            Try adjusting your search query, type filters, or regional category.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-800 text-white font-semibold text-xs cursor-pointer hover:bg-slate-800 dark:hover:bg-slate-700 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      )}

      <FloatingRegistrationBar isModalOpen={isModalOpen} />

      <PokemonDetailModal
        pokemon={selectedPokemon}
        isOpen={isModalOpen}
        isNewlyRegistered={isNewlyRegistered}
        isRegistered={selectedPokemon ? unlockedSet.has(selectedPokemon.id) : false}
        onClose={closeDetailModal}
        registeredPokemonList={registeredPokemonList}
        unlockedIds={unlockedIds}
        onNavigatePokemon={(p) => openDetailModal(p, false)}
      />
    </div>
  );
};

export default PokedexPage;

