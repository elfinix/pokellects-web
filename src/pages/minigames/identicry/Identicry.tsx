import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Loader2, Radio, Volume2 } from 'lucide-react';
import { POKEMON_TYPE_THEMES } from '@/styles/theme';
import { PokeballChalkMark, PokemonDetailModal } from '@/shared/components';
import { MINIGAMES_STYLES } from '../Minigames.styles';
import { GameHeaderBar } from '../components/GameHeaderBar';
import { GameStageShell } from '../components/GameStageShell';
import { GuessInputDock } from '../components/GuessInputDock';
import { RevealedPokemonDock } from '../components/RevealedPokemonDock';
import { EQUALIZER_BARS, IDENTICRY_COPY } from './Identicry.constants';
import { IDENTICRY_STYLES } from './Identicry.styles';
import { useIdenticry } from './hooks/useIdenticry';

interface IdenticryProps {
  onBack: () => void;
}

export const Identicry: React.FC<IdenticryProps> = ({ onBack }) => {
  const game = useIdenticry(onBack);

  return (
    <div className={MINIGAMES_STYLES.stageContainer}>
      <GameHeaderBar
        title={IDENTICRY_COPY.title}
        icon={<Volume2 className={IDENTICRY_STYLES.headerIcon} />}
        iconContainerClass={IDENTICRY_STYLES.iconContainer}
        streakChipClass={IDENTICRY_STYLES.streakChip}
        streakActiveIconClass={IDENTICRY_STYLES.streakActiveIcon}
        trophyIconClass={IDENTICRY_STYLES.trophyIcon}
        streak={game.streak}
        count={game.solvedCount}
        countLabel={IDENTICRY_COPY.countLabel}
        onBack={onBack}
      />

      <GameStageShell showStamp={game.isRevealed && Boolean(game.targetPokemon)} isNewlyUnlocked={game.isNewlyUnlocked}>
        {game.showHints && (
          <div className={IDENTICRY_STYLES.hintsWrap}>
            <span className={IDENTICRY_STYLES.hintsLabel}>{IDENTICRY_COPY.hintsLabel}</span>
            {game.isLoading || !game.targetPokemon ? (
              <div className={IDENTICRY_STYLES.hintsSkeletonRow}>
                <div className={IDENTICRY_STYLES.hintSkeleton24} />
                <div className={IDENTICRY_STYLES.hintSkeleton20} />
                <div className={IDENTICRY_STYLES.hintSkeleton16} />
                <div className={IDENTICRY_STYLES.hintSkeleton24} />
              </div>
            ) : (
              <div className={IDENTICRY_STYLES.hintsList}>
                <span className={IDENTICRY_STYLES.hintChip}>
                  {IDENTICRY_COPY.startsWithPrefix}
                  {game.targetPokemon.displayName.charAt(0).toUpperCase()}
                  {IDENTICRY_COPY.startsWithSuffix}
                </span>
                <span className={IDENTICRY_STYLES.hintChip}>
                  {game.targetPokemon.displayName.replace(/[^a-zA-Z]/g, '').length}
                  {IDENTICRY_COPY.lettersSuffix}
                </span>
                <span className={IDENTICRY_STYLES.hintChip}>
                  {IDENTICRY_COPY.genPrefix}
                  {game.targetPokemon.generation}
                </span>
                <div className={IDENTICRY_STYLES.typeChipsGroup}>
                  {game.targetPokemon.types.map((t) => {
                    const theme = POKEMON_TYPE_THEMES[t];
                    return (
                      <span
                        key={t}
                        className={`${IDENTICRY_STYLES.typeChipBase} ${
                          theme ? theme.border : IDENTICRY_STYLES.typeChipFallbackBorder
                        } ${theme ? theme.badgeBg : IDENTICRY_STYLES.typeChipFallbackBg}`}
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

        <div className={IDENTICRY_STYLES.stageCenter}>
          {game.isLoading || !game.targetPokemon || !game.imageLoaded ? (
            <div className={IDENTICRY_STYLES.loaderWrap}>
              <Loader2 className={IDENTICRY_STYLES.loaderIcon} />
            </div>
          ) : game.isRevealed ? (
            <div className={IDENTICRY_STYLES.artworkWrap}>
              <img
                key={game.targetPokemon.id}
                src={game.artworkUrl}
                alt={game.targetPokemon.displayName}
                draggable={false}
                onDragStart={(e) => e.preventDefault()}
                onContextMenu={(e) => e.preventDefault()}
                className={IDENTICRY_STYLES.artworkImg}
                style={{ userSelect: 'none', WebkitUserDrag: 'none', WebkitTouchCallout: 'none' } as React.CSSProperties}
              />
              <AnimatePresence>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, y: -6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className={IDENTICRY_STYLES.chalkMarkWrap}
                >
                  <PokeballChalkMark status={game.isNewlyUnlocked ? 'newly-registered' : 'registered'} size="sm" />
                </motion.div>
              </AnimatePresence>
            </div>
          ) : (
            <div className={IDENTICRY_STYLES.audioStage}>
              <div className={IDENTICRY_STYLES.equalizerBox}>
                {EQUALIZER_BARS.map((heightPercent, idx) => (
                  <div
                    key={idx}
                    className={`${IDENTICRY_STYLES.equalizerBarBase} ${
                      game.isPlayingCry ? IDENTICRY_STYLES.equalizerBarActive : IDENTICRY_STYLES.equalizerBarIdle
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
                className={IDENTICRY_STYLES.replayButton}
              >
                {game.isPlayingCry ? (
                  <>
                    <Radio className={IDENTICRY_STYLES.replayIconActive} />
                    <span>{IDENTICRY_COPY.playingCry}</span>
                  </>
                ) : (
                  <>
                    <Volume2 className={IDENTICRY_STYLES.replayIconIdle} />
                    <span>{IDENTICRY_COPY.replayCry}</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        <div className={IDENTICRY_STYLES.dockWrap}>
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
                placeholder={IDENTICRY_COPY.placeholder}
                focusBorderClass={IDENTICRY_STYLES.focusBorder}
                submitButtonClass={IDENTICRY_STYLES.submitButton}
                errorText={IDENTICRY_COPY.errorText}
                idleText={IDENTICRY_COPY.idleText}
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
