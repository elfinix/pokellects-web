import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Eye, Loader2 } from 'lucide-react';
import { POKEMON_TYPE_THEMES } from '@/styles/theme';
import { PokeballChalkMark, PokemonDetailModal } from '@/shared/components';
import { MINIGAMES_STYLES } from '../Minigames.styles';
import { GameHeaderBar } from '../components/GameHeaderBar';
import { GameStageShell } from '../components/GameStageShell';
import { GuessInputDock } from '../components/GuessInputDock';
import { RevealedPokemonDock } from '../components/RevealedPokemonDock';
import { WHOS_THAT_POKEMON_COPY } from './WhosThatPokemon.constants';
import { WHOS_THAT_POKEMON_STYLES } from './WhosThatPokemon.styles';
import { useWhosThatPokemon } from './hooks/useWhosThatPokemon';

interface WhosThatPokemonProps {
  onBack: () => void;
}

export const WhosThatPokemon: React.FC<WhosThatPokemonProps> = ({ onBack }) => {
  const game = useWhosThatPokemon(onBack);

  return (
    <div className={MINIGAMES_STYLES.stageContainer}>
      <GameHeaderBar
        title={WHOS_THAT_POKEMON_COPY.title}
        icon={<Eye className={WHOS_THAT_POKEMON_STYLES.headerIcon} />}
        iconContainerClass={WHOS_THAT_POKEMON_STYLES.iconContainer}
        streakChipClass={WHOS_THAT_POKEMON_STYLES.streakChip}
        streakActiveIconClass={WHOS_THAT_POKEMON_STYLES.streakActiveIcon}
        trophyIconClass={WHOS_THAT_POKEMON_STYLES.trophyIcon}
        streak={game.streak}
        count={game.solvedCount}
        countLabel={WHOS_THAT_POKEMON_COPY.countLabel}
        onBack={onBack}
      />

      <GameStageShell showStamp={game.isRevealed && Boolean(game.targetPokemon)} isNewlyUnlocked={game.isNewlyUnlocked}>
        {(game.showGenerationHint || game.showTypeHint) && !game.isLoading && game.targetPokemon && (
          <div className={WHOS_THAT_POKEMON_STYLES.hintsRow}>
            <span className={WHOS_THAT_POKEMON_STYLES.hintsLabel}>{WHOS_THAT_POKEMON_COPY.hintsLabel}</span>
            {game.showGenerationHint && (
              <span className={WHOS_THAT_POKEMON_STYLES.genChip}>
                {WHOS_THAT_POKEMON_COPY.genPrefix}
                {game.targetPokemon.generation}
              </span>
            )}
            {game.showTypeHint &&
              game.targetPokemon.types.map((type) => {
                const theme = POKEMON_TYPE_THEMES[type];
                return (
                  <span
                    key={type}
                    className={`${WHOS_THAT_POKEMON_STYLES.typeChipBase} ${
                      theme ? theme.border : WHOS_THAT_POKEMON_STYLES.typeChipFallbackBorder
                    } ${theme ? theme.badgeBg : WHOS_THAT_POKEMON_STYLES.typeChipFallbackBg}`}
                  >
                    {theme ? theme.name : type}
                  </span>
                );
              })}
          </div>
        )}

        <div className={WHOS_THAT_POKEMON_STYLES.stageCenter}>
          {game.isLoading || !game.targetPokemon || !game.imageLoaded ? (
            <div className={WHOS_THAT_POKEMON_STYLES.loaderWrap}>
              <Loader2 className={WHOS_THAT_POKEMON_STYLES.loaderIcon} />
            </div>
          ) : (
            <div className={WHOS_THAT_POKEMON_STYLES.artworkWrap}>
              <img
                key={game.targetPokemon.id}
                src={game.artworkUrl}
                alt={WHOS_THAT_POKEMON_COPY.mysteryAlt}
                draggable={false}
                onDragStart={(e) => e.preventDefault()}
                onContextMenu={(e) => e.preventDefault()}
                className={`${
                  game.imageSize === 'smaller'
                    ? WHOS_THAT_POKEMON_STYLES.artworkSmall
                    : WHOS_THAT_POKEMON_STYLES.artworkDefault
                } ${WHOS_THAT_POKEMON_STYLES.artworkBase} ${
                  game.isRevealed
                    ? WHOS_THAT_POKEMON_STYLES.artworkRevealed
                    : WHOS_THAT_POKEMON_STYLES.artworkHidden
                }`}
                style={{ userSelect: 'none', WebkitUserDrag: 'none', WebkitTouchCallout: 'none' } as React.CSSProperties}
              />

              <AnimatePresence>
                {game.isRevealed && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: -6 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className={WHOS_THAT_POKEMON_STYLES.chalkMarkWrap}
                  >
                    <PokeballChalkMark status={game.isNewlyUnlocked ? 'newly-registered' : 'registered'} size="sm" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>

        <div className={WHOS_THAT_POKEMON_STYLES.dockWrap}>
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
                placeholder={WHOS_THAT_POKEMON_COPY.placeholder}
                focusBorderClass={WHOS_THAT_POKEMON_STYLES.focusBorder}
                submitButtonClass={WHOS_THAT_POKEMON_STYLES.submitButton}
                errorText={WHOS_THAT_POKEMON_COPY.errorText}
                idleText={WHOS_THAT_POKEMON_COPY.idleText}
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
