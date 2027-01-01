import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Eye, Loader2 } from 'lucide-react';
import { POKEMON_TYPE_THEMES } from '@/styles/theme';
import { PokeballChalkMark, PokemonDetailModal } from '@/shared/components';
import { MINIGAMES_STYLES } from '../minigames.styles';
import { GameHeaderBar } from '../components/GameHeaderBar';
import { GameStageShell } from '../components/GameStageShell';
import { GuessInputDock } from '../components/GuessInputDock';
import { RevealedPokemonDock } from '../components/RevealedPokemonDock';
import { WHOS_THAT_POKEMON_STYLES } from './whos-that-pokemon.styles';
import { useWhosThatPokemon } from './hooks/useWhosThatPokemon';

interface WhosThatPokemonProps {
  onBack: () => void;
}

export const WhosThatPokemon: React.FC<WhosThatPokemonProps> = ({ onBack }) => {
  const game = useWhosThatPokemon(onBack);

  return (
    <div className={MINIGAMES_STYLES.stageContainer}>
      <GameHeaderBar
        title="Who's That Pokémon?"
        icon={<Eye className="w-4 h-4 sm:w-5 sm:h-5" />}
        iconContainerClass="bg-purple-600 shadow-purple-500/20"
        streakChipClass="bg-purple-50 dark:bg-purple-950/40 border-purple-200/80 dark:border-purple-800/60 text-purple-800 dark:text-purple-300"
        streakActiveIconClass="text-purple-600 dark:text-purple-400 fill-purple-600 dark:fill-purple-400 animate-pulse"
        trophyIconClass="text-purple-600 dark:text-purple-400"
        streak={game.streak}
        count={game.solvedCount}
        countLabel="Caught"
        onBack={onBack}
      />

      <GameStageShell showStamp={game.isRevealed && Boolean(game.targetPokemon)} isNewlyUnlocked={game.isNewlyUnlocked}>
        {(game.showGenerationHint || game.showTypeHint) && !game.isLoading && game.targetPokemon && (
          <div className="relative z-10 flex flex-wrap items-center gap-1.5 pt-3 pl-5 sm:pt-1 sm:pl-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mr-1">
              Hints:
            </span>
            {game.showGenerationHint && (
              <span className="text-[11px] font-mono font-bold uppercase px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                Gen {game.targetPokemon.generation}
              </span>
            )}
            {game.showTypeHint &&
              game.targetPokemon.types.map((type) => {
                const theme = POKEMON_TYPE_THEMES[type];
                return (
                  <span
                    key={type}
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${
                      theme ? theme.border : 'border-slate-200 dark:border-slate-700'
                    } ${theme ? theme.badgeBg : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'}`}
                  >
                    {theme ? theme.name : type}
                  </span>
                );
              })}
          </div>
        )}

        <div className="flex-1 flex items-center justify-center relative w-full h-full min-h-[260px]">
          {game.isLoading || !game.targetPokemon || !game.imageLoaded ? (
            <div className="flex flex-col items-center justify-center gap-2 text-purple-600 dark:text-purple-400">
              <Loader2 className="w-8 h-8 animate-spin text-purple-600 dark:text-purple-400" />
            </div>
          ) : (
            <div className="relative inline-flex items-center justify-center pointer-events-none select-none">
              <img
                key={game.targetPokemon.id}
                src={game.artworkUrl}
                alt="Mystery Pokémon"
                draggable={false}
                onDragStart={(e) => e.preventDefault()}
                onContextMenu={(e) => e.preventDefault()}
                className={`${
                  game.imageSize === 'smaller'
                    ? 'max-h-[150px] sm:max-h-[180px] md:max-h-[205px]'
                    : 'max-h-[200px] sm:max-h-[240px] md:max-h-[270px]'
                } w-auto object-contain transition-all duration-500 select-none pointer-events-none ${
                  game.isRevealed ? 'filter-none scale-100' : 'brightness-0 opacity-85 scale-95 dark:invert dark:opacity-75'
                }`}
                style={{ userSelect: 'none', WebkitUserDrag: 'none', WebkitTouchCallout: 'none' } as React.CSSProperties}
              />

              <AnimatePresence>
                {game.isRevealed && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: -6 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="absolute -top-3 -right-6 sm:-top-5 sm:-right-8 z-20 pointer-events-none select-none"
                  >
                    <PokeballChalkMark status={game.isNewlyUnlocked ? 'newly-registered' : 'registered'} size="sm" />
                  </motion.div>
                )}
              </AnimatePresence>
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
                focusBorderClass={WHOS_THAT_POKEMON_STYLES.focusBorder}
                submitButtonClass={WHOS_THAT_POKEMON_STYLES.submitButton}
                errorText="Not quite! Try another guess or skip."
                idleText="Type the exact name and press Enter to guess."
                inputRef={game.inputRef}
              />
            ) : game.targetPokemon ? (
              <RevealedPokemonDock
                pokemon={game.targetPokemon}
                idBadgeClass={WHOS_THAT_POKEMON_STYLES.idBadge}
                nextButtonClass={WHOS_THAT_POKEMON_STYLES.submitButton}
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

export default WhosThatPokemon;

