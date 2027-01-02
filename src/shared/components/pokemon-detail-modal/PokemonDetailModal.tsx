import React from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Pokemon } from '@/types/pokemon';
import { POKEMON_TYPE_THEMES } from '@/styles/theme';
import { useTheme } from '@/context/ThemeContext';
import { usePokemonDetailModal } from './hooks/usePokemonDetailModal';
import { ModalHeader } from './components/ModalHeader';
import { OverviewTab } from './components/OverviewTab';
import { BaseStatsTab } from './components/BaseStatsTab';
import { TypeMatchupsTab } from './components/TypeMatchupsTab';
import { EvolutionTab } from './components/EvolutionTab';
import { ModalFooter } from './components/ModalFooter';

export interface PokemonDetailModalProps {
  pokemon: Pokemon | null;
  isOpen: boolean;
  onClose: () => void;
  registeredPokemonList?: Pokemon[];
  unlockedIds?: number[];
  onNavigatePokemon?: (pokemon: Pokemon) => void;
  isNewlyRegistered?: boolean;
  isRegistered?: boolean;
  showNavigation?: boolean;
  closeOnEnter?: boolean;
}

export const PokemonDetailModal: React.FC<PokemonDetailModalProps> = ({
  pokemon,
  isOpen,
  onClose,
  registeredPokemonList = [],
  unlockedIds = [],
  onNavigatePokemon,
  isNewlyRegistered = false,
  isRegistered,
  showNavigation = true,
  closeOnEnter = false,
}) => {
  const { isDark } = useTheme();
  const {
    activeTab,
    setActiveTab,
    isPlayingCry,
    cryProgress,
    toggleCry,
    statViewMode,
    setStatViewMode,
    statColorMode,
    setStatColorMode,
    evolutionTree,
    isLoadingEvolution,
    prevPokemon,
    nextPokemon,
    isEffectivelyRegistered,
  } = usePokemonDetailModal({
    pokemon,
    isOpen,
    onClose,
    registeredPokemonList,
    unlockedIds,
    isNewlyRegistered,
    isRegistered,
    showNavigation,
    closeOnEnter,
  });

  if (!pokemon || typeof document === 'undefined') return null;

  const theme = POKEMON_TYPE_THEMES[pokemon.types[0]];
  const secondaryTheme = pokemon.types[1] ? POKEMON_TYPE_THEMES[pokemon.types[1]] : null;
  const activeTabBgColor = `color-mix(in srgb, ${theme.accentHex} 55%, #020617 45%)`;

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="pokemon-detail-backdrop"
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.12, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3.5 sm:p-6 md:p-8 bg-slate-950/60 backdrop-blur-xs"
          data-lenis-prevent
          onClick={onClose}
        >
          <motion.div
            key="pokemon-detail-modal-card"
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
            style={{ willChange: 'transform, opacity' }}
            data-lenis-prevent
            className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl sm:max-w-3xl w-full p-4 pt-5 sm:p-6 sm:pt-6 shadow-2xl border border-slate-200/90 dark:border-slate-800 relative overflow-hidden flex flex-col justify-between h-[min(570px,calc(100dvh-2.5rem))] sm:h-[595px] max-h-[calc(100dvh-2.5rem)] sm:max-h-[85vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="absolute top-0 left-0 right-0 h-1.5 transition-colors duration-300"
              style={{
                background: secondaryTheme
                  ? `linear-gradient(to right, ${theme.accentHex}, ${secondaryTheme.accentHex})`
                  : `linear-gradient(to right, ${theme.accentHex}, ${theme.accentHex}88)`,
              }}
            />

            <div
              className="absolute -top-28 -right-28 w-80 h-80 rounded-full blur-3xl opacity-20 pointer-events-none transition-all duration-500"
              style={{
                background: secondaryTheme
                  ? `radial-gradient(circle, ${secondaryTheme.accentHex} 0%, ${theme.accentHex} 60%, transparent 80%)`
                  : `radial-gradient(circle, ${theme.accentHex} 0%, transparent 75%)`,
              }}
            />

            <ModalHeader
              pokemon={pokemon}
              isEffectivelyRegistered={isEffectivelyRegistered}
              isNewlyRegistered={isNewlyRegistered}
              activeTab={activeTab}
              activeTabBgColor={activeTabBgColor}
              onSelectTab={setActiveTab}
              onClose={onClose}
            />

            <div className="relative z-10 flex-1 overflow-y-auto py-2 sm:py-2.5 min-h-0 pr-1">
              <AnimatePresence mode="wait">
                {activeTab === 'overview' && (
                  <OverviewTab
                    pokemon={pokemon}
                    theme={theme}
                    activeTabBgColor={activeTabBgColor}
                    isDark={isDark}
                    isPlayingCry={isPlayingCry}
                    cryProgress={cryProgress}
                    onToggleCry={toggleCry}
                  />
                )}

                {activeTab === 'stats' && (
                  <BaseStatsTab
                    pokemon={pokemon}
                    accentHex={theme.accentHex}
                    activeTabBgColor={activeTabBgColor}
                    isDark={isDark}
                    statViewMode={statViewMode}
                    statColorMode={statColorMode}
                    onChangeViewMode={setStatViewMode}
                    onToggleColorMode={() =>
                      setStatColorMode((prev) => (prev === 'assorted' ? 'conditional' : 'assorted'))
                    }
                  />
                )}

                {activeTab === 'matchups' && <TypeMatchupsTab types={pokemon.types} />}

                {activeTab === 'evolution' && (
                  <EvolutionTab
                    pokemon={pokemon}
                    accentHex={theme.accentHex}
                    activeTabBgColor={activeTabBgColor}
                    evolutionTree={evolutionTree}
                    isLoadingEvolution={isLoadingEvolution}
                    unlockedIds={unlockedIds}
                    onNavigatePokemon={onNavigatePokemon}
                  />
                )}
              </AnimatePresence>
            </div>

            <ModalFooter
              showNavigation={showNavigation}
              prevPokemon={prevPokemon}
              nextPokemon={nextPokemon}
              isNewlyRegistered={isNewlyRegistered}
              onNavigatePokemon={onNavigatePokemon}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return createPortal(modalContent, document.body);
};

export default PokemonDetailModal;

