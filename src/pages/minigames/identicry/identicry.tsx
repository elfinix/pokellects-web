import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Loader2, Radio, Volume2 } from 'lucide-react';
import { POKEMON_TYPE_THEMES } from '@/styles/theme';
import { PokeballChalkMark, PokemonDetailModal } from '@/shared/components';
import { MINIGAMES_STYLES } from '../minigames.styles';
import { GameHeaderBar } from '../components/GameHeaderBar';
import { GameStageShell } from '../components/GameStageShell';
import { GuessInputDock } from '../components/GuessInputDock';
import { RevealedPokemonDock } from '../components/RevealedPokemonDock';
import { EQUALIZER_BARS } from './identicry.constants';
import { IDENTICRY_STYLES } from './identicry.styles';
import { useIdenticry } from './hooks/useIdenticry';

interface IdenticryProps {
  onBack: () => void;
}

export const Identicry: React.FC<IdenticryProps> = ({ onBack }) => {
  const game = useIdenticry(onBack);

  return (
    <div className={MINIGAMES_STYLES.stageContainer}>
      <GameHeaderBar
        title="Identicry"
        icon={<Volume2 className="w-4 h-4 sm:w-5 sm:h-5" />}
        iconContainerClass="bg-amber-500 shadow-amber-500/20"
        streakChipClass="bg-amber-50 dark:bg-amber-950/40 border-amber-200/80 dark:border-amber-800/60 text-amber-800 dark:text-amber-300"
        streakActiveIconClass="text-amber-500 fill-amber-500 animate-pulse"
        trophyIconClass="text-amber-500 dark:text-amber-400"
        streak={game.streak}
        count={game.solvedCount}
        countLabel="Solved"
        onBack={onBack}
      />

      <GameStageShell showStamp={game.isRevealed && Boolean(game.targetPokemon)} isNewlyUnlocked={game.isNewlyUnlocked}>
        {game.showHints && (
          <div className="relative z-10 flex flex-col items-start gap-2 pt-3 pl-5 sm:pt-1 sm:pl-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Hints:</span>
            {game.isLoading || !game.targetPokemon ? (
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <div className="w-24 h-6 rounded-lg bg-slate-200/70 dark:bg-slate-800/70 animate-pulse border border-slate-200/80 dark:border-slate-700/80" />
                <div className="w-20 h-6 rounded-lg bg-slate-200/70 dark:bg-slate-800/70 animate-pulse border border-slate-200/80 dark:border-slate-700/80" />
                <div className="w-16 h-6 rounded-lg bg-slate-200/70 dark:bg-slate-800/70 animate-pulse border border-slate-200/80 dark:border-slate-700/80" />
                <div className="w-24 h-6 rounded-lg bg-slate-200/70 dark:bg-slate-800/70 animate-pulse border border-slate-200/80 dark:border-slate-700/80" />
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="text-[11px] font-mono font-bold uppercase px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200">
                  Starts with '{game.targetPokemon.displayName.charAt(0).toUpperCase()}'
                </span>
                <span className="text-[11px] font-mono font-bold uppercase px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200">
                  {game.targetPokemon.displayName.replace(/[^a-zA-Z]/g, '').length} Letters
                </span>
                <span className="text-[11px] font-mono font-bold uppercase px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200">
                  Gen {game.targetPokemon.generation}
                </span>
                <div className="flex items-center gap-1">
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
              </div>
            )}
          </div>
        )}

        <div className="flex-1 flex items-center justify-center relative w-full h-full min-h-[220px]">
          {game.isLoading || !game.targetPokemon || !game.imageLoaded ? (
            <div className="flex flex-col items-center justify-center gap-2 text-amber-500 dark:text-amber-400">
              <Loader2 className="w-8 h-8 animate-spin text-amber-500 dark:text-amber-400" />
            </div>
          ) : game.isRevealed ? (
            <div className="relative inline-flex items-center justify-center pointer-events-none select-none">
              <img
                key={game.targetPokemon.id}
                src={game.artworkUrl}
                alt={game.targetPokemon.displayName}
                draggable={false}
                onDragStart={(e) => e.preventDefault()}
                onContextMenu={(e) => e.preventDefault()}
                className="max-h-[200px] sm:max-h-[240px] md:max-h-[270px] w-auto object-contain transition-all duration-500 select-none pointer-events-none"
                style={{ userSelect: 'none', WebkitUserDrag: 'none', WebkitTouchCallout: 'none' } as React.CSSProperties}
              />
              <AnimatePresence>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, y: -6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="absolute -top-3 -right-6 sm:-top-5 sm:-right-8 z-20 pointer-events-none select-none"
                >
                  <PokeballChalkMark status={game.isNewlyUnlocked ? 'newly-registered' : 'registered'} size="sm" />
                </motion.div>
              </AnimatePresence>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-6">
              <div className="flex items-end justify-center gap-2 h-20 sm:h-24 px-6 py-2 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-2xs">
                {EQUALIZER_BARS.map((heightPercent, idx) => (
                  <div
                    key={idx}
                    className={`w-2 sm:w-2.5 rounded-full transition-all duration-150 ${
                      game.isPlayingCry ? 'bg-amber-500 dark:bg-amber-400' : 'bg-slate-200 dark:bg-slate-700'
                    }`}
                    style={{
                      height: game.isPlayingCry ? `${Math.max(15, heightPercent + ((idx * 17) % 35)) % 100}%` : '20%',
                    }}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => game.targetPokemon && game.playCry(game.targetPokemon.id)}
                disabled={game.isPlayingCry}
                className="px-6 py-3 rounded-2xl bg-white dark:bg-slate-900 hover:bg-amber-50 dark:hover:bg-amber-950/40 border border-slate-200/90 dark:border-slate-800 hover:border-amber-300 dark:hover:border-amber-700 text-amber-700 dark:text-amber-300 font-bold text-sm sm:text-base flex items-center gap-3 cursor-pointer transition-all active:scale-95 shadow-2xs disabled:opacity-75"
              >
                {game.isPlayingCry ? (
                  <>
                    <Radio className="w-5 h-5 text-amber-500 dark:text-amber-400 animate-pulse" />
                    <span>Playing Cry...</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-5 h-5 text-amber-500 dark:text-amber-400" />
                    <span>Replay Audio Cry</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        <div className="relative z-10 w-full max-w-sm sm:max-w-xl md:max-w-2xl lg:max-w-3xl mx-auto flex flex-col items-center gap-2 mb-3 sm:mb-1 px-1 sm:px-0">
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
                isDisabled={game.isLoading}
                hasError={game.hasError}
                incorrectAttempts={game.incorrectAttempts}
                placeholder="Type Pokémon name..."
                focusBorderClass={IDENTICRY_STYLES.focusBorder}
                submitButtonClass={IDENTICRY_STYLES.submitButton}
                errorText="Not quite! Listen again or try another guess."
                idleText="Listen to the audio cry and type the Pokémon's name."
                inputRef={game.inputRef}
              />
            ) : game.targetPokemon ? (
              <RevealedPokemonDock
                pokemon={game.targetPokemon}
                idBadgeClass={IDENTICRY_STYLES.idBadge}
                nextButtonClass={IDENTICRY_STYLES.submitButton}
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

export default Identicry;

