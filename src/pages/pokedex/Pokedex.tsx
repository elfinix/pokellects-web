import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Search } from 'lucide-react';
import { POKEMON_TYPE_THEMES } from '@/styles/theme';
import { PokemonDetailModal, Toolbox } from '@/shared/components';
import { POKEDEX_COPY } from './Pokedex.constants';
import { POKEDEX_STYLES } from './Pokedex.styles';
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
    <div className={POKEDEX_STYLES.page}>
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
        placeholder={POKEDEX_COPY.searchPlaceholder}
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
        <div ref={sentinelRef} className={POKEDEX_STYLES.sentinel} />
      )}

      {filteredPokemon.length === 0 && (
        <div className={POKEDEX_STYLES.emptyState}>
          <Search className={POKEDEX_STYLES.emptyIcon} />
          <h3 className={POKEDEX_STYLES.emptyTitle}>{POKEDEX_COPY.emptyTitle}</h3>
          <p className={POKEDEX_STYLES.emptySubtitle}>{POKEDEX_COPY.emptySubtitle}</p>
          <button type="button" onClick={handleResetFilters} className={POKEDEX_STYLES.emptyResetBtn}>
            {POKEDEX_COPY.resetFiltersButton}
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
        closeOnEnter
      />
    </div>
  );
};

export default PokedexPage;
