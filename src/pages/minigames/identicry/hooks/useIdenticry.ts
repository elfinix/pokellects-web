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
import { IDENTICRY_CONFETTI } from '../Identicry.constants';

export function useIdenticry(onBack: () => void) {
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
  const [isPlayingCry, setIsPlayingCry] = useState(false);
  const [query, setQuery] = useState('');
  const [hasError, setHasError] = useState(false);
  const [incorrectAttempts, setIncorrectAttempts] = useState<string[]>([]);
  const [streak, setStreak] = useState(0);
  const [solvedCount, setSolvedCount] = useState(0);
  const [startTime, setStartTime] = useState<number>(Date.now());
  const [isLoading, setIsLoading] = useState(true);

  const inputRef = useRef<HTMLInputElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const roundCounterRef = useRef(0);
  const allPokemon = useMemo(() => getAllKnownPokemon(), []);
  const showHints = storageService.getGameConfig().identicry.showHints ?? true;

  const playCry = useCallback(
    (pokemonId: number) => {
      const playerId = currentUser?.id || 'usr-player-1';
      if (!storageService.getUserSettings(playerId).soundEnabled) return;
      try {
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current.currentTime = 0;
        }
        const audio = new Audio(
          `https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/${pokemonId}.ogg`
        );
        audio.volume = 0.7;
        audioRef.current = audio;
        setIsPlayingCry(true);
        audio.play().catch(() => setIsPlayingCry(false));
        audio.onended = () => setIsPlayingCry(false);
        audio.onerror = () => setIsPlayingCry(false);
      } catch {
        setIsPlayingCry(false);
      }
    },
    [currentUser?.id]
  );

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
    setTimeout(() => playCry(activeTarget.id), 150);
  }, [allPokemon, unlockedIds, currentUser?.id, playCry]);

  useEffect(() => {
    loadNextRound();
    return () => {
      if (audioRef.current) audioRef.current.pause();
    };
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
        confetti({ particleCount: 60, spread: 65, origin: { y: 0.6 }, colors: IDENTICRY_CONFETTI });
      } catch {
        // Confetti optional
      }

      registerById(targetPokemon.id, 'identicry').then((regResult) => {
        if (regResult.newlyUnlockedCount > 0 || !wasAlreadyUnlocked) setIsNewlyUnlocked(true);
      });

      recordArenaSession({
        gameType: 'identicry',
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

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isModalOpen) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        onBack();
      } else if ((e.key === ' ' || e.key === 'Enter') && isRevealed) {
        e.preventDefault();
        loadNextRound();
      } else if ((e.key === 'r' || e.key === 'R') && targetPokemon && document.activeElement !== inputRef.current) {
        e.preventDefault();
        playCry(targetPokemon.id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isRevealed, isModalOpen, onBack, loadNextRound, targetPokemon, playCry]);

  return {
    targetPokemon,
    artworkUrl: targetPokemon ? getOfficialArtworkUrl(targetPokemon.id) : '',
    isRevealed,
    isNewlyUnlocked,
    imageLoaded,
    isLoading,
    isPlayingCry,
    playCry,
    showHints,
    query,
    setQuery,
    hasError,
    setHasError,
    incorrectAttempts,
    streak,
    solvedCount,
    inputRef,
    handleSkip: () => {
      setStreak(0);
      loadNextRound();
    },
    handleSubmit: (e: React.FormEvent) => {
      e.preventDefault();
      if (isRevealed) loadNextRound();
      else if (query.trim()) handleCheckGuess(query);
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

