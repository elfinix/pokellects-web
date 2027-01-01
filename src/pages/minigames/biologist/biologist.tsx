import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertTriangle, Loader2, Lock, RefreshCw, ScrollText } from 'lucide-react';
import { POKEMON_TYPE_THEMES } from '@/styles/theme';
import { PokeballChalkMark, PokemonDetailModal } from '@/shared/components';
import { MINIGAMES_STYLES } from '../minigames.styles';
import { GameHeaderBar } from '../components/GameHeaderBar';
import { GameStageShell } from '../components/GameStageShell';
import { GuessInputDock } from '../components/GuessInputDock';
import { RevealedPokemonDock } from '../components/RevealedPokemonDock';
import { RedactedText } from './components/RedactedText';
import { BIOLOGIST_STYLES } from './biologist.styles';
import { useBiologist } from './hooks/useBiologist';

interface BiologistProps {
  onBack: () => void;
}

export const Biologist: React.FC<BiologistProps> = ({ onBack }) => {
  const game = useBiologist(onBack);

  return (
    <div className={MINIGAMES_STYLES.stageContainer}>
      <GameHeaderBar
        title="Biolo-gist"
        icon={<ScrollText className="w-4 h-4 sm:w-5 sm:h-5" />}
        iconContainerClass="bg-teal-600 shadow-teal-500/20"
        streakChipClass="bg-teal-50 dark:bg-teal-950/40 border-teal-200/80 dark:border-teal-800/60 text-teal-800 dark:text-teal-300"
        streakActiveIconClass="text-teal-600 dark:text-teal-400 fill-teal-600 dark:fill-teal-400 animate-pulse"
        trophyIconClass="text-teal-600 dark:text-teal-400"
        streak={game.streak}
        count={game.solvedCount}
        countLabel="Solved"
        onBack={onBack}
      />

      <GameStageShell showStamp={game.isRevealed && Boolean(game.targetPokemon)} isNewlyUnlocked={game.isNewlyUnlocked}>
        <div className="flex-1 flex flex-col relative z-10 overflow-hidden">
          {game.loadState === 'loading' && (
            <div className="flex-1 flex flex-col items-center justify-center gap-3">
              <Loader2 className="w-7 h-7 animate-spin text-teal-600 dark:text-teal-400" />
              <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">Fetching Bulbapedia entry...</p>
            </div>
          )}

          {game.loadState === 'error' && (
            <div className="flex-1 flex flex-col items-center justify-center gap-3 text-center">
              <div className="w-14 h-14 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 flex items-center justify-center">
                <AlertTriangle className="w-7 h-7 text-amber-500 dark:text-amber-400" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-bold text-slate-700 dark:text-slate-200">Couldn't fetch Biology entry</p>
                <p className="text-xs text-slate-400 dark:text-slate-500 max-w-xs">
                  This could be a network issue or a missing Bulbapedia page.
                </p>
              </div>
              <button
                type="button"
                onClick={game.loadNextRound}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer transition-colors active:scale-95"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Try Another Pokémon</span>
              </button>
            </div>
          )}

          {game.loadState === 'ready' && (
            <div className="flex-1 flex flex-col gap-4 overflow-hidden">
              <div className="relative flex-1 min-h-0 overflow-hidden">
                <AnimatePresence mode="wait">
                  {!game.isRevealed ? (
                    <motion.div
                      key="masked-bio"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="p-5 sm:p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 h-full flex flex-col"
                    >
                      <div className="flex items-center gap-1.5 mb-4 shrink-0">
                        <Lock className="w-3 h-3 text-teal-600 dark:text-teal-400 shrink-0" />
                        <span className="text-[10px] font-bold uppercase tracking-widest text-teal-600 dark:text-teal-400">
                          Pokémon Biology
                        </span>
                        <span className="ml-auto text-[10px] text-slate-400 dark:text-slate-500 font-mono">
                          {game.redactionCount}× redacted
                        </span>
                      </div>

                      <div ref={game.bioTextWrapperRef} className="flex-1 min-h-0 overflow-y-auto">
                        <p
                          className="leading-relaxed text-slate-700 dark:text-slate-200 font-[Georgia,_serif]"
                          style={{ fontSize: `${game.bioFontSize}px` }}
                        >
                          <RedactedText text={game.maskedText} />
                        </p>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="revealed-pokemon"
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex-1 flex items-center justify-center h-full"
                    >
                      <div className="relative inline-flex items-center justify-center pointer-events-none select-none">
                        {game.imageLoaded ? (
                          <img
                            key={game.targetPokemon?.id}
                            src={game.artworkUrl}
                            alt={game.targetPokemon?.displayName}
                            draggable={false}
                            onDragStart={(e) => e.preventDefault()}
                            onContextMenu={(e) => e.preventDefault()}
                            className="max-h-[200px] sm:max-h-[240px] w-auto object-contain select-none pointer-events-none"
                            style={{ userSelect: 'none', WebkitUserDrag: 'none', WebkitTouchCallout: 'none' } as React.CSSProperties}
                          />
                        ) : (
                          <div className="w-40 h-40 flex items-center justify-center">
                            <Loader2 className="w-7 h-7 animate-spin text-teal-600 dark:text-teal-400" />
                          </div>
                        )}

                        <motion.div
                          initial={{ opacity: 0, scale: 0.8, y: -6 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          className="absolute -top-3 -right-6 sm:-top-5 sm:-right-8 z-20 pointer-events-none select-none"
                        >
                          <PokeballChalkMark status={game.isNewlyUnlocked ? 'newly-registered' : 'registered'} size="sm" />
                        </motion.div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {game.showHints && !game.isRevealed && game.targetPokemon && (
                <div className="relative z-10 flex flex-wrap items-center gap-1.5 pt-3 pl-5 sm:pt-1 sm:pl-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mr-1">
                    Hints:
                  </span>
                  <span className="text-[11px] font-mono font-bold uppercase px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                    Gen {game.targetPokemon.generation}
                  </span>
                  {game.targetPokemon.types.map((t) => {
                    const theme = POKEMON_TYPE_THEMES[t];
                    return (
                      <span
                        key={t}
                        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${
                          theme ? theme.border : 'border-slate-200 dark:border-slate-700'
                        } ${theme ? theme.badgeBg : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'}`}
                      >
                        {theme ? theme.name : t}
                      </span>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="relative z-10 w-full max-w-sm sm:max-w-xl md:max-w-2xl lg:max-w-3xl mx-auto flex flex-col items-center gap-2 mb-3 sm:mb-1 mt-4 px-1 sm:px-0">
          <AnimatePresence mode="wait">
            {!game.isRevealed ? (
              <GuessInputDock
                query={game.query}
                onQueryChange={(val) => {
                  game.setQuery(val);
                  if (game.hasError) game.setHasError(false);
                }}
                onClearQuery={() => {
                  game.setQuery('');
                  game.inputRef.current?.focus();
                }}
                onSubmit={game.handleSubmit}
                onSkip={game.handleSkip}
                isDisabled={game.loadState !== 'ready'}
                hasError={game.hasError}
                incorrectAttempts={game.incorrectAttempts}
                maxAttemptsShown={4}
                placeholder="Identify the Pokémon..."
                focusBorderClass={BIOLOGIST_STYLES.focusBorder}
                submitButtonClass={BIOLOGIST_STYLES.submitButton}
                errorText="Not quite! Read the biology again and try another name."
                idleText="Read the biology passage and identify the mystery Pokémon."
                skipTitle="Skip to another Pokémon"
                inputRef={game.inputRef}
              />
            ) : game.targetPokemon ? (
              <RevealedPokemonDock
                pokemon={game.targetPokemon}
                idBadgeClass={BIOLOGIST_STYLES.idBadge}
                nextButtonClass={BIOLOGIST_STYLES.submitButton}
                onViewDex={(p) => game.openDetailModal(p, false)}
                onNextRound={game.loadNextRound}
              />
            ) : null}
          </AnimatePresence>
        </div>
      </GameStageShell>

      {game.selectedPokemon && (
        <PokemonDetailModal
          pokemon={game.selectedPokemon}
          isOpen={game.isModalOpen}
          onClose={game.closeDetailModal}
          unlockedIds={game.unlockedIds}
          registeredPokemonList={game.allPokemon}
          isNewlyRegistered={game.isNewlyUnlocked}
          isRegistered={game.isPokemonUnlocked(game.selectedPokemon.id)}
          showNavigation={false}
        />
      )}
    </div>
  );
};

export default Biologist;

