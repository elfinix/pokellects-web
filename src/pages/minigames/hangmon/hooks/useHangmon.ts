import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Pokemon } from '@/types/pokemon';
import { useAuth } from '@/context/AuthContext';
import { usePokedex } from '@/context/PokedexContext';
import { useArenaRecorder } from '@/hooks/useArenaRecorder';
import storageService from '@/services/storageService';
import { getAllKnownPokemon } from '@/services/pokemonIndex';
import {
  getOfficialArtworkUrl,
  preloadImage,
  selectTargetPokemonForRound,
} from '../../utils/minigameRound';
import { HANGMON_CONFETTI } from '../hangmon.constants';

export function useHangmon(onBack: () => void) {
  const { currentUser } = useAuth();
  const recordArenaSession = useArenaRecorder();
  const {
    isPokemonUnlocked,
    registerById,
    unlockedIds,
    openDetailModal,
    closeDetailModal,
    selectedPokemon,
    isModalOpen,
  } = usePokedex();

  const [targetPokemon, setTargetPokemon] = useState<Pokemon | null>(null);
  const [guessedLetters, setGuessedLetters] = useState<Set<string>>(new Set());
  const [isRevealed, setIsRevealed] = useState(false);
  const [isWon, setIsWon] = useState(false);
  const [isNewlyUnlocked, setIsNewlyUnlocked] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [streak, setStreak] = useState(0);
  const [solvedCount, setSolvedCount] = useState(0);
  const [startTime, setStartTime] = useState<number>(Date.now());
  const [isLoading, setIsLoading] = useState(true);
  const roundCounterRef = useRef(0);

  const allPokemon = useMemo(() => getAllKnownPokemon(), []);
  const gameConfig = storageService.getGameConfig();
  const maxStrikes = gameConfig.hangmon.maxStrikes ?? 6;
  const showHints = gameConfig.hangmon.showCategoryHint ?? true;

  const targetLetters = useMemo(
    () => (targetPokemon ? targetPokemon.displayName.toUpperCase().split('') : []),
    [targetPokemon]
  );

  const requiredLettersSet = useMemo(
    () =>
      new Set(
        targetLetters
          .map((char) => char.normalize('NFD').replace(/[\u0300-\u036f]/g, ''))
          .filter((char) => /^[A-Z]$/.test(char))
      ),
    [targetLetters]
  );

  const wrongGuesses = useMemo(() => {
    let count = 0;
    guessedLetters.forEach((letter) => {
      if (!requiredLettersSet.has(letter)) count++;
    });
    return count;
  }, [guessedLetters, requiredLettersSet]);

  const loadNextRound = useCallback(async () => {
    const currentRound = ++roundCounterRef.current;
    setIsLoading(true);
    setIsRevealed(false);
    setIsWon(false);
    setIsNewlyUnlocked(false);
    setImageLoaded(false);
    setGuessedLetters(new Set());
    setStartTime(Date.now());

    const activeTarget = await selectTargetPokemonForRound(allPokemon, unlockedIds, currentUser?.id);
    await preloadImage(getOfficialArtworkUrl(activeTarget.id));
    if (currentRound !== roundCounterRef.current) return;

    setTargetPokemon(activeTarget);
    setImageLoaded(true);
    setIsLoading(false);
  }, [allPokemon, unlockedIds, currentUser?.id]);

  useEffect(() => {
    loadNextRound();
  }, []);

  const guessLetter = useCallback(
    (letter: string) => {
      if (isRevealed || isLoading || !targetPokemon) return;
      const upper = letter.toUpperCase();
      if (!/^[A-Z]$/.test(upper) || guessedLetters.has(upper)) return;

      const newGuessed = new Set(guessedLetters);
      newGuessed.add(upper);
      setGuessedLetters(newGuessed);

      const allFound = Array.from(requiredLettersSet).every((l) => newGuessed.has(l));
      if (allFound) {
        setIsRevealed(true);
        setIsWon(true);
        const elapsedSeconds = Math.max(1, Math.round((Date.now() - startTime) / 1000));
        const wasAlreadyUnlocked = isPokemonUnlocked(targetPokemon.id);
        setStreak((prev) => prev + 1);
        setSolvedCount((prev) => prev + 1);

        try {
          confetti({ particleCount: 60, spread: 65, origin: { y: 0.6 }, colors: HANGMON_CONFETTI });
        } catch {
          // Confetti optional
        }

        registerById(targetPokemon.id, 'hangmon').then((regResult) => {
          if (regResult.newlyUnlockedCount > 0 || !wasAlreadyUnlocked) setIsNewlyUnlocked(true);
        });

        recordArenaSession({
          gameType: 'hangmon',
          pokemonId: targetPokemon.id,
          isWon: true,
          attemptsUsed: newGuessed.size,
          timeTakenSeconds: elapsedSeconds,
        });
      } else {
        let wrongCount = 0;
        newGuessed.forEach((l) => {
          if (!requiredLettersSet.has(l)) wrongCount++;
        });
        if (wrongCount >= maxStrikes) {
          setIsRevealed(true);
          setIsWon(false);
          setStreak(0);
          recordArenaSession({
            gameType: 'hangmon',
            pokemonId: targetPokemon.id,
            isWon: false,
            attemptsUsed: newGuessed.size,
            timeTakenSeconds: Math.max(1, Math.round((Date.now() - startTime) / 1000)),
          });
        }
      }
    },
    [
      isRevealed,
      isLoading,
      targetPokemon,
      guessedLetters,
      requiredLettersSet,
      startTime,
      isPokemonUnlocked,
      registerById,
      recordArenaSession,
      maxStrikes,
    ]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isModalOpen) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        onBack();
      } else if ((e.key === ' ' || e.key === 'Enter') && isRevealed) {
        e.preventDefault();
        loadNextRound();
      } else if (!isRevealed && /^[a-zA-Z]$/.test(e.key)) {
        e.preventDefault();
        guessLetter(e.key.toUpperCase());
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isRevealed, isModalOpen, onBack, loadNextRound, guessLetter]);

  return {
    targetPokemon,
    artworkUrl: targetPokemon ? getOfficialArtworkUrl(targetPokemon.id) : '',
    targetLetters,
    requiredLettersSet,
    guessedLetters,
    strikesRemaining: maxStrikes - wrongGuesses,
    maxStrikes,
    showHints,
    isRevealed,
    isWon,
    isNewlyUnlocked,
    imageLoaded,
    isLoading,
    streak,
    solvedCount,
    guessLetter,
    handleSkip: () => {
      setStreak(0);
      loadNextRound();
    },
    loadNextRound,
    allPokemon,
    unlockedIds,
    selectedPokemon,
    isModalOpen,
    openDetailModal,
    closeDetailModal,
    isPokemonUnlocked,
  };
}

