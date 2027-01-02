import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Heart, HeartCrack, Loader2, SkipForward, Type } from 'lucide-react';
import { PokeballChalkMark, PokemonDetailModal } from '@/shared/components';
import { MINIGAMES_STYLES } from '../Minigames.styles';
import { GameHeaderBar } from '../components/GameHeaderBar';
import { GameStageShell } from '../components/GameStageShell';
import { RevealedPokemonDock } from '../components/RevealedPokemonDock';
import { HANGMON_COPY } from './Hangmon.constants';
import { HANGMON_STYLES } from './Hangmon.styles';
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
        title={HANGMON_COPY.title}
        icon={<Type className={HANGMON_STYLES.headerIcon} />}
        iconContainerClass={HANGMON_STYLES.iconContainer}
        streakChipClass={HANGMON_STYLES.streakChip}
        streakActiveIconClass={HANGMON_STYLES.streakActiveIcon}
        trophyIconClass={HANGMON_STYLES.trophyIcon}
        streak={game.streak}
        count={game.solvedCount}
        countLabel={HANGMON_COPY.countLabel}
        onBack={onBack}
      />

      <GameStageShell showStamp={game.isRevealed && game.isWon && Boolean(game.targetPokemon)} isNewlyUnlocked={game.isNewlyUnlocked}>
        <div className={HANGMON_STYLES.topBar}>
          <div className={HANGMON_STYLES.chancesRow}>
            <span className={HANGMON_STYLES.chancesLabel}>{HANGMON_COPY.chancesLabel}</span>
            <div className={HANGMON_STYLES.heartsRow}>
              {Array.from({ length: game.maxStrikes }).map((_, idx) => {
                const isLost = idx >= game.strikesRemaining;
                return (
                  <div
                    key={idx}
                    className={`${HANGMON_STYLES.heartBadgeBase} ${
                      isLost ? HANGMON_STYLES.heartBadgeLost : HANGMON_STYLES.heartBadgeActive
                    }`}
                  >
                    {isLost ? (
                      <HeartCrack className={HANGMON_STYLES.heartIconLost} />
                    ) : (
                      <Heart className={HANGMON_STYLES.heartIconActive} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {game.showHints &&
            (game.isLoading || !game.targetPokemon ? (
              <div className={HANGMON_STYLES.hintsSkeletonRow}>
                <div className={HANGMON_STYLES.hintSkeletonShort} />
                <div className={HANGMON_STYLES.hintSkeletonLong} />
              </div>
            ) : (
              <div className={HANGMON_STYLES.hintsRow}>
                <span className={HANGMON_STYLES.hintChip}>
                  {HANGMON_COPY.genPrefix}
                  {game.targetPokemon.generation}
                </span>
                <span className={HANGMON_STYLES.hintChip}>
                  {game.requiredLettersSet.size}
                  {HANGMON_COPY.uniqueLettersSuffix}
                </span>
              </div>
            ))}
        </div>

        <div className={HANGMON_STYLES.stageCenter}>
          {game.isLoading || !game.targetPokemon || !game.imageLoaded ? (
            <div className={HANGMON_STYLES.loaderWrap}>
              <Loader2 className={HANGMON_STYLES.loaderIcon} />
            </div>
          ) : game.isRevealed && game.isWon ? (
            <div className={HANGMON_STYLES.artworkWrap}>
              <img
                key={game.targetPokemon.id}
                src={game.artworkUrl}
                alt={game.targetPokemon.displayName}
                draggable={false}
                onDragStart={(e) => e.preventDefault()}
                onContextMenu={(e) => e.preventDefault()}
                className={HANGMON_STYLES.artworkImg}
                style={{ userSelect: 'none', WebkitUserDrag: 'none', WebkitTouchCallout: 'none' } as React.CSSProperties}
              />
              <AnimatePresence>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, y: -6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className={HANGMON_STYLES.chalkMarkWrap}
                >
                  <PokeballChalkMark status={game.isNewlyUnlocked ? 'newly-registered' : 'registered'} size="sm" />
                </motion.div>
              </AnimatePresence>
            </div>
          ) : game.isRevealed && !game.isWon ? (
            <div className={HANGMON_STYLES.lossCenter}>
              <div className={HANGMON_STYLES.lossIconBox}>
                <HeartCrack className={HANGMON_STYLES.lossIcon} />
              </div>
              <div className={HANGMON_STYLES.lossTextWrap}>
                <p className={HANGMON_STYLES.lossTitle}>{HANGMON_COPY.chancesDepletedTitle}</p>
                <p className={HANGMON_STYLES.lossSubtitle}>{HANGMON_COPY.chancesDepletedSubtitle}</p>
              </div>
            </div>
          ) : (
            <div className={HANGMON_STYLES.wordRow}>
              {game.targetLetters.map((char, idx) => {
                const baseChar = char.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
                if (!/^[A-Z]$/.test(baseChar)) {
                  if (char === ' ') {
                    return <div key={idx} className={HANGMON_STYLES.wordSpace} aria-hidden="true" />;
                  }
                  return (
                    <div key={idx} className={HANGMON_STYLES.wordPunctuation}>
                      {char}
                    </div>
                  );
                }
                const isGuessed = game.guessedLetters.has(baseChar);
                const sizeClass =
                  game.targetLetters.length > 9
                    ? HANGMON_STYLES.letterTileSm
                    : game.targetLetters.length > 6
                      ? HANGMON_STYLES.letterTileMd
                      : HANGMON_STYLES.letterTileLg;
                return (
                  <div
                    key={idx}
                    className={`${sizeClass} ${HANGMON_STYLES.letterTileBase} ${
                      isGuessed ? HANGMON_STYLES.letterTileGuessed : HANGMON_STYLES.letterTileHidden
                    }`}
                  >
                    {isGuessed ? char : HANGMON_COPY.blankPlaceholder}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className={HANGMON_STYLES.dockWrap}>
          <AnimatePresence mode="wait">
            {!game.isRevealed ? (
              <motion.div
                key="keyboard-dock"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className={HANGMON_STYLES.keyboardDock}
              >
                <HangmonKeyboard
                  guessedLetters={game.guessedLetters}
                  requiredLettersSet={game.requiredLettersSet}
                  isLoading={game.isLoading}
                  onGuessLetter={game.guessLetter}
                />
                <div className={HANGMON_STYLES.keyboardFooter}>
                  <span className={HANGMON_STYLES.keyboardHint}>{HANGMON_COPY.keyboardHint}</span>
                  <button
                    type="button"
                    onClick={game.handleSkip}
                    disabled={game.isLoading}
                    className={HANGMON_STYLES.skipButton}
                  >
                    <SkipForward className={HANGMON_STYLES.skipIcon} />
                    <span>{HANGMON_COPY.skipButton}</span>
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
                <div className={HANGMON_STYLES.lossDockLeft}>
                  <HeartCrack className={HANGMON_STYLES.lossDockIcon} />
                  <span className={HANGMON_STYLES.lossDockText}>{HANGMON_COPY.lossPrompt}</span>
                </div>
                <button
                  type="button"
                  onClick={game.loadNextRound}
                  className={HANGMON_STYLES.tryNextButton}
                >
                  <span>{HANGMON_COPY.tryNextButton}</span>
                  <ArrowRight className={HANGMON_STYLES.tryNextIcon} />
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
