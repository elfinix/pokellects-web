import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Pokemon } from '@/types/pokemon';
import { useAuth } from '@/context/AuthContext';
import { usePokedex } from '@/context/PokedexContext';
import { useArenaRecorder } from '@/hooks/useArenaRecorder';
import storageService from '@/services/storageService';
import { getAllKnownPokemon } from '@/services/pokemonIndex';
import {
  getOfficialArtworkUrl,
  isPokemonNameMatch,
  preloadImage,
  selectTargetPokemonForRound,
} from '../../utils/minigameRound';
import { WHOS_THAT_POKEMON_CONFETTI } from '../whos-that-pokemon.constants';

export function useWhosThatPokemon(onBack: () => void) {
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
  const [isRevealed, setIsRevealed] = useState(false);
  const [isNewlyUnlocked, setIsNewlyUnlocked] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [query, setQuery] = useState('');
  const [hasError, setHasError] = useState(false);
  const [incorrectAttempts, setIncorrectAttempts] = useState<string[]>([]);
  const [streak, setStreak] = useState(0);
  const [solvedCount, setSolvedCount] = useState(0);
  const [startTime, setStartTime] = useState<number>(Date.now());
  const [isLoading, setIsLoading] = useState(true);

  const inputRef = useRef<HTMLInputElement>(null);
  const roundCounterRef = useRef(0);
  const allPokemon = useMemo(() => getAllKnownPokemon(), []);
  const gameConfig = storageService.getGameConfig().whosThatPokemon;

  const loadNextRound = useCallback(async () => {
    const currentRound = ++roundCounterRef.current;
    setIsLoading(true);
    setIsRevealed(false);
    setIsNewlyUnlocked(false);
    setImageLoaded(false);
    setQuery('');
    setHasError(false);
    setIncorrectAttempts([]);
    setStartTime(Date.now());

    const activeTarget = await selectTargetPokemonForRound(allPokemon, unlockedIds, currentUser?.id);
    await preloadImage(getOfficialArtworkUrl(activeTarget.id));
    if (currentRound !== roundCounterRef.current) return;

    setTargetPokemon(activeTarget);
    setImageLoaded(true);
    setIsLoading(false);
    setTimeout(() => inputRef.current?.focus(), 60);
  }, [allPokemon, unlockedIds, currentUser?.id]);

  useEffect(() => {
    loadNextRound();
  }, []);

  const handleCheckGuess = (inputName: string) => {
    if (!targetPokemon || isRevealed || isLoading || !inputName.trim()) return;

    if (isPokemonNameMatch(targetPokemon, inputName)) {
      setHasError(false);
      setIsRevealed(true);
      const elapsedSeconds = Math.max(1, Math.round((Date.now() - startTime) / 1000));
      const wasAlreadyUnlocked = isPokemonUnlocked(targetPokemon.id);
      setStreak((prev) => prev + 1);
      setSolvedCount((prev) => prev + 1);

      try {
        confetti({ particleCount: 60, spread: 65, origin: { y: 0.6 }, colors: WHOS_THAT_POKEMON_CONFETTI });
      } catch {
        // Confetti optional
      }

      registerById(targetPokemon.id, 'whos_that_pokemon').then((regResult) => {
        if (regResult.newlyUnlockedCount > 0 || !wasAlreadyUnlocked) setIsNewlyUnlocked(true);
      });

      recordArenaSession({
        gameType: 'whos_that_pokemon',
        pokemonId: targetPokemon.id,
        isWon: true,
        attemptsUsed: incorrectAttempts.length + 1,
        timeTakenSeconds: elapsedSeconds,
      });
    } else {
      setHasError(true);
      const trimmed = inputName.trim();
      if (!incorrectAttempts.includes(trimmed)) setIncorrectAttempts((prev) => [trimmed, ...prev]);
      setQuery('');
      inputRef.current?.focus();
    }
  };

  const handleSkip = () => {
    setStreak(0);
    loadNextRound();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isRevealed) loadNextRound();
    else if (query.trim()) handleCheckGuess(query);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isModalOpen) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        onBack();
      } else if ((e.key === ' ' || e.key === 'Enter') && isRevealed) {
        e.preventDefault();
        loadNextRound();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isRevealed, isModalOpen, onBack, loadNextRound]);

  return {
    targetPokemon,
    artworkUrl: targetPokemon ? getOfficialArtworkUrl(targetPokemon.id) : '',
    isRevealed,
    isNewlyUnlocked,
    imageLoaded,
    isLoading,
    query,
    setQuery,
    hasError,
    setHasError,
    incorrectAttempts,
    streak,
    solvedCount,
    showGenerationHint: gameConfig.showGenerationHint ?? true,
    showTypeHint: gameConfig.showTypeHint ?? true,
    imageSize: gameConfig.imageSize ?? 'normal',
    inputRef,
    handleSkip,
    handleSubmit,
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

