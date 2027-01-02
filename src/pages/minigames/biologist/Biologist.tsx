import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertTriangle, Loader2, Lock, RefreshCw, ScrollText } from 'lucide-react';
import { POKEMON_TYPE_THEMES } from '@/styles/theme';
import { PokeballChalkMark, PokemonDetailModal } from '@/shared/components';
import { MINIGAMES_STYLES } from '../Minigames.styles';
import { GameHeaderBar } from '../components/GameHeaderBar';
import { GameStageShell } from '../components/GameStageShell';
import { GuessInputDock } from '../components/GuessInputDock';
import { RevealedPokemonDock } from '../components/RevealedPokemonDock';
import { RedactedText } from './components/RedactedText';
import { BIOLOGIST_COPY } from './Biologist.constants';
import { BIOLOGIST_STYLES } from './Biologist.styles';
import { useBiologist } from './hooks/useBiologist';

interface BiologistProps {
  onBack: () => void;
}

export const Biologist: React.FC<BiologistProps> = ({ onBack }) => {
  const game = useBiologist(onBack);

  return (
    <div className={MINIGAMES_STYLES.stageContainer}>
      <GameHeaderBar
        title={BIOLOGIST_COPY.title}
        icon={<ScrollText className={BIOLOGIST_STYLES.headerIcon} />}
        iconContainerClass={BIOLOGIST_STYLES.iconContainer}
        streakChipClass={BIOLOGIST_STYLES.streakChip}
        streakActiveIconClass={BIOLOGIST_STYLES.streakActiveIcon}
        trophyIconClass={BIOLOGIST_STYLES.trophyIcon}
        streak={game.streak}
        count={game.solvedCount}
        countLabel={BIOLOGIST_COPY.countLabel}
        onBack={onBack}
      />

      <GameStageShell showStamp={game.isRevealed && Boolean(game.targetPokemon)} isNewlyUnlocked={game.isNewlyUnlocked}>
        <div className={BIOLOGIST_STYLES.contentColumn}>
          {game.loadState === 'loading' && (
            <div className={BIOLOGIST_STYLES.loadingState}>
              <Loader2 className={BIOLOGIST_STYLES.loadingIcon} />
              <p className={BIOLOGIST_STYLES.loadingText}>{BIOLOGIST_COPY.loadingText}</p>
            </div>
          )}

          {game.loadState === 'error' && (
            <div className={BIOLOGIST_STYLES.errorState}>
              <div className={BIOLOGIST_STYLES.errorIconBox}>
                <AlertTriangle className={BIOLOGIST_STYLES.errorIcon} />
              </div>
              <div className={BIOLOGIST_STYLES.errorTextGroup}>
                <p className={BIOLOGIST_STYLES.errorTitle}>{BIOLOGIST_COPY.errorTitle}</p>
                <p className={BIOLOGIST_STYLES.errorSubtitle}>{BIOLOGIST_COPY.errorSubtitle}</p>
              </div>
              <button
                type="button"
                onClick={game.loadNextRound}
                className={BIOLOGIST_STYLES.retryButton}
              >
                <RefreshCw className={BIOLOGIST_STYLES.retryIcon} />
                <span>{BIOLOGIST_COPY.retryButton}</span>
              </button>
            </div>
          )}

          {game.loadState === 'ready' && (
            <div className={BIOLOGIST_STYLES.readyColumn}>
              <div className={BIOLOGIST_STYLES.bioViewport}>
                <AnimatePresence mode="wait">
                  {!game.isRevealed ? (
                    <motion.div
                      key="masked-bio"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className={BIOLOGIST_STYLES.bioCard}
                    >
                      <div className={BIOLOGIST_STYLES.bioHeader}>
                        <Lock className={BIOLOGIST_STYLES.bioLockIcon} />
                        <span className={BIOLOGIST_STYLES.bioSectionLabel}>{BIOLOGIST_COPY.sectionLabel}</span>
                        <span className={BIOLOGIST_STYLES.bioRedactedCount}>
                          {game.redactionCount}
                          {BIOLOGIST_COPY.redactedSuffix}
                        </span>
                      </div>

                      <div ref={game.bioTextWrapperRef} className={BIOLOGIST_STYLES.bioTextWrapper}>
                        <p
                          className={BIOLOGIST_STYLES.bioParagraph}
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
                      className={BIOLOGIST_STYLES.revealedWrap}
                    >
                      <div className={BIOLOGIST_STYLES.artworkWrap}>
                        {game.imageLoaded ? (
                          <img
                            key={game.targetPokemon?.id}
                            src={game.artworkUrl}
                            alt={game.targetPokemon?.displayName}
                            draggable={false}
                            onDragStart={(e) => e.preventDefault()}
                            onContextMenu={(e) => e.preventDefault()}
                            className={BIOLOGIST_STYLES.artworkImg}
                            style={{ userSelect: 'none', WebkitUserDrag: 'none', WebkitTouchCallout: 'none' } as React.CSSProperties}
                          />
                        ) : (
                          <div className={BIOLOGIST_STYLES.artworkLoader}>
                            <Loader2 className={BIOLOGIST_STYLES.loadingIcon} />
                          </div>
                        )}

                        <motion.div
                          initial={{ opacity: 0, scale: 0.8, y: -6 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          className={BIOLOGIST_STYLES.chalkMarkWrap}
                        >
                          <PokeballChalkMark status={game.isNewlyUnlocked ? 'newly-registered' : 'registered'} size="sm" />
                        </motion.div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {game.showHints && !game.isRevealed && game.targetPokemon && (
                <div className={BIOLOGIST_STYLES.hintsRow}>
                  <span className={BIOLOGIST_STYLES.hintsLabel}>{BIOLOGIST_COPY.hintsLabel}</span>
                  <span className={BIOLOGIST_STYLES.genChip}>
                    {BIOLOGIST_COPY.genPrefix}
                    {game.targetPokemon.generation}
                  </span>
                  {game.targetPokemon.types.map((t) => {
                    const theme = POKEMON_TYPE_THEMES[t];
                    return (
                      <span
                        key={t}
                        className={`${BIOLOGIST_STYLES.typeChipBase} ${
                          theme ? theme.border : BIOLOGIST_STYLES.typeChipFallbackBorder
                        } ${theme ? theme.badgeBg : BIOLOGIST_STYLES.typeChipFallbackBg}`}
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

        <div className={BIOLOGIST_STYLES.dockWrap}>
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
                placeholder={BIOLOGIST_COPY.placeholder}
                focusBorderClass={BIOLOGIST_STYLES.focusBorder}
                submitButtonClass={BIOLOGIST_STYLES.submitButton}
                errorText={BIOLOGIST_COPY.errorText}
                idleText={BIOLOGIST_COPY.idleText}
                skipTitle={BIOLOGIST_COPY.skipTitle}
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
