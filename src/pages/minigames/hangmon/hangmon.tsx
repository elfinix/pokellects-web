import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Heart, HeartCrack, Loader2, SkipForward, Type } from 'lucide-react';
import { PokeballChalkMark, PokemonDetailModal } from '@/shared/components';
import { MINIGAMES_STYLES } from '../minigames.styles';
import { GameHeaderBar } from '../components/GameHeaderBar';
import { GameStageShell } from '../components/GameStageShell';
import { RevealedPokemonDock } from '../components/RevealedPokemonDock';
import { HANGMON_STYLES } from './hangmon.styles';
import { useHangmon } from './hooks/useHangmon';
import { HangmonKeyboard } from './components/HangmonKeyboard';

interface HangmonProps {
  onBack: () => void;
}

export const Hangmon: React.FC<HangmonProps> = ({ onBack }) => {
  const game = useHangmon(onBack);

  return (
    <div className={MINIGAMES_STYLES.stageContainer}>
      <GameHeaderBar
        title="Hangmon"
        icon={<Type className="w-4 h-4 sm:w-5 sm:h-5" />}
        iconContainerClass="bg-blue-600 shadow-xs"
        streakChipClass="bg-blue-50 dark:bg-blue-950/40 border-blue-200/80 dark:border-blue-900/60 text-blue-800 dark:text-blue-300"
        streakActiveIconClass="text-blue-600 fill-blue-600 animate-pulse"
        trophyIconClass="text-blue-600"
        streak={game.streak}
        count={game.solvedCount}
        countLabel="Solved"
        onBack={onBack}
      />

      <GameStageShell showStamp={game.isRevealed && game.isWon && Boolean(game.targetPokemon)} isNewlyUnlocked={game.isNewlyUnlocked}>
        <div className="relative z-10 flex flex-col items-start gap-2 pt-3 pl-5 sm:pt-1 sm:pl-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Chances:</span>
            <div className="flex items-center gap-1.5">
              {Array.from({ length: game.maxStrikes }).map((_, idx) => {
                const isLost = idx >= game.strikesRemaining;
                return (
                  <div
                    key={idx}
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                      isLost
                        ? 'bg-rose-100 dark:bg-rose-950/40 border-rose-300 dark:border-rose-900/60 text-rose-500 dark:text-rose-400 scale-90'
                        : 'bg-blue-600 border-blue-700 text-white'
                    }`}
                  >
                    {isLost ? <HeartCrack className="w-3 h-3" /> : <Heart className="w-3 h-3 fill-white" />}
                  </div>
                );
              })}
            </div>
          </div>

          {game.showHints &&
            (game.isLoading || !game.targetPokemon ? (
              <div className="flex items-center gap-2">
                <div className="w-14 h-6 rounded-lg bg-slate-200/70 dark:bg-slate-800/70 animate-pulse border border-slate-200/80 dark:border-slate-700" />
                <div className="w-32 h-6 rounded-lg bg-slate-200/70 dark:bg-slate-800/70 animate-pulse border border-slate-200/80 dark:border-slate-700" />
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono font-bold uppercase px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                  Gen {game.targetPokemon.generation}
                </span>
                <span className="text-[11px] font-mono font-bold uppercase px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                  {game.requiredLettersSet.size} Unique Letters
                </span>
              </div>
            ))}
        </div>

        <div className="flex-1 flex items-center justify-center relative w-full h-full min-h-[220px]">
          {game.isLoading || !game.targetPokemon || !game.imageLoaded ? (
            <div className="flex flex-col items-center justify-center gap-2 text-blue-600">
              <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
            </div>
          ) : game.isRevealed && game.isWon ? (
            <div className="relative inline-flex items-center justify-center pointer-events-none select-none">
              <img
                key={game.targetPokemon.id}
                src={game.artworkUrl}
                alt={game.targetPokemon.displayName}
                draggable={false}
                onDragStart={(e) => e.preventDefault()}
                onContextMenu={(e) => e.preventDefault()}
                className="max-h-[190px] sm:max-h-[220px] md:max-h-[250px] w-auto object-contain transition-all duration-500 select-none pointer-events-none"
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
          ) : game.isRevealed && !game.isWon ? (
            <div className="flex flex-col items-center justify-center gap-3 text-center">
              <div className="w-16 h-16 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 flex items-center justify-center text-rose-500 shadow-2xs">
                <HeartCrack className="w-8 h-8 text-rose-500" />
              </div>
              <div className="space-y-1">
                <p className="text-base font-bold text-slate-800 dark:text-slate-200">Chances Depleted</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium max-w-xs">
                  Identity concealed to preserve the mystery for Pokédex recall!
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2 max-w-full px-2 py-1">
              {game.targetLetters.map((char, idx) => {
                const baseChar = char.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
                if (!/^[A-Z]$/.test(baseChar)) {
                  if (char === ' ') {
                    return <div key={idx} className="w-2.5 sm:w-4 h-8 sm:h-11 shrink-0" aria-hidden="true" />;
                  }
                  return (
                    <div key={idx} className="w-3 sm:w-4 h-8 sm:h-11 flex items-center justify-center font-mono font-black text-base sm:text-xl text-slate-600 dark:text-slate-300 shrink-0">
                      {char}
                    </div>
                  );
                }
                const isGuessed = game.guessedLetters.has(baseChar);
                const sizeClass =
                  game.targetLetters.length > 9
                    ? 'w-6 h-8 sm:w-8 sm:h-10 text-sm sm:text-lg'
                    : game.targetLetters.length > 6
                      ? 'w-7 h-9 sm:w-9 sm:h-11 text-base sm:text-xl'
                      : 'w-8 h-10 sm:w-10 sm:h-12 text-lg sm:text-2xl';
                return (
                  <div
                    key={idx}
                    className={`${sizeClass} rounded-lg sm:rounded-xl border flex items-center justify-center font-mono font-black transition-all shrink-0 ${
                      isGuessed
                        ? 'bg-white dark:bg-slate-800 border-blue-500 text-blue-900 dark:text-blue-300 ring-2 ring-blue-500/20 shadow-2xs'
                        : 'bg-white/80 dark:bg-slate-800/50 border-slate-300 dark:border-slate-600 text-transparent border-dashed'
                    }`}
                  >
                    {isGuessed ? char : '_'}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="relative z-10 w-full max-w-sm sm:max-w-xl mx-auto flex flex-col items-center gap-2 mb-3 sm:mb-1 px-1 sm:px-0">
          <AnimatePresence mode="wait">
            {!game.isRevealed ? (
              <motion.div
                key="keyboard-dock"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="w-full space-y-2"
              >
                <HangmonKeyboard
                  guessedLetters={game.guessedLetters}
                  requiredLettersSet={game.requiredLettersSet}
                  isLoading={game.isLoading}
                  onGuessLetter={game.guessLetter}
                />
                <div className="w-full flex items-center justify-between gap-2 px-2 text-xs">
                  <span className="text-slate-400 dark:text-slate-500 text-[11px] truncate">Tap or type letters A–Z.</span>
                  <button
                    type="button"
                    onClick={game.handleSkip}
                    disabled={game.isLoading}
                    className="shrink-0 px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 font-semibold text-xs flex items-center gap-1.5 cursor-pointer transition-colors active:scale-95 disabled:opacity-50"
                  >
                    <SkipForward className="w-3.5 h-3.5" />
                    <span>Skip</span>
                  </button>
                </div>
              </motion.div>
            ) : game.isWon && game.targetPokemon ? (
              <RevealedPokemonDock
                pokemon={game.targetPokemon}
                idBadgeClass={HANGMON_STYLES.idBadge}
                nextButtonClass={HANGMON_STYLES.nextButton}
                onViewDex={(p) => game.openDetailModal(p, false)}
                onNextRound={game.loadNextRound}
              />
            ) : (
              <motion.div
                key="loss-panel"
                initial={{ opacity: 0, scale: 0.98, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -8 }}
                transition={{ duration: 0.2 }}
                className={MINIGAMES_STYLES.revealedDockCard}
              >
                <div className="flex items-center justify-center sm:justify-start gap-2 text-slate-600 dark:text-slate-300 w-full sm:w-auto">
                  <HeartCrack className="w-4 h-4 text-rose-500 shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200">
                    Try again on the next round!
                  </span>
                </div>
                <button
                  type="button"
                  onClick={game.loadNextRound}
                  className="w-full sm:w-auto justify-center px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-all active:scale-95 shadow-xs"
                >
                  <span>Try Next Pokémon</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}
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

export default Hangmon;

