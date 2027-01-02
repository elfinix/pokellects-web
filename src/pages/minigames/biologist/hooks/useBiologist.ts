import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Pokemon } from '@/types/pokemon';
import { useAuth } from '@/context/AuthContext';
import { usePokedex } from '@/context/PokedexContext';
import { useArenaRecorder } from '@/hooks/useArenaRecorder';
import storageService from '@/services/storageService';
import { getAllKnownPokemon } from '@/services/pokemonIndex';
import { fetchBiologyExcerpt } from '@/services/biologistService';
import {
  getOfficialArtworkUrl,
  isPokemonNameMatch,
  preloadImage,
  selectTargetPokemonForRound,
} from '../../utils/minigameRound';
import { BIOLOGIST_CONFETTI, BIOLOGIST_MAX_EXCERPT_WORDS } from '../Biologist.constants';
import { useFitFontSize } from './useFitFontSize';

export type BiologistLoadState = 'loading' | 'ready' | 'error';

export function useBiologist(onBack: () => void) {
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
  const [maskedText, setMaskedText] = useState('');
  const [redactionCount, setRedactionCount] = useState(0);
  const [loadState, setLoadState] = useState<BiologistLoadState>('loading');
  const [isRevealed, setIsRevealed] = useState(false);
  const [isNewlyUnlocked, setIsNewlyUnlocked] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [query, setQuery] = useState('');
  const [hasError, setHasError] = useState(false);
  const [incorrectAttempts, setIncorrectAttempts] = useState<string[]>([]);
  const [streak, setStreak] = useState(0);
  const [solvedCount, setSolvedCount] = useState(0);
  const [startTime, setStartTime] = useState<number>(Date.now());

  const inputRef = useRef<HTMLInputElement>(null);
  const bioTextWrapperRef = useRef<HTMLDivElement>(null);
  const roundCounterRef = useRef(0);
  const allPokemon = useMemo(() => getAllKnownPokemon(), []);
  const showHints = storageService.getGameConfig().biologist?.showHints ?? true;
  const bioFontSize = useFitFontSize(bioTextWrapperRef, maskedText);

  const loadNextRound = useCallback(async () => {
    const currentRound = ++roundCounterRef.current;
    setLoadState('loading');
    setIsRevealed(false);
    setIsNewlyUnlocked(false);
    setImageLoaded(false);
    setQuery('');
    setHasError(false);
    setIncorrectAttempts([]);
    setStartTime(Date.now());
    setMaskedText('');
    setRedactionCount(0);

    const activeTarget = await selectTargetPokemonForRound(allPokemon, unlockedIds, currentUser?.id);
    if (currentRound !== roundCounterRef.current) return;
    setTargetPokemon(activeTarget);

    try {
      const [excerpt] = await Promise.all([
        fetchBiologyExcerpt(
          activeTarget.name,
          activeTarget.displayName,
          activeTarget.aliases ?? [],
          BIOLOGIST_MAX_EXCERPT_WORDS,
          activeTarget.id
        ),
        preloadImage(getOfficialArtworkUrl(activeTarget.id)),
      ]);
      if (currentRound !== roundCounterRef.current) return;

      setMaskedText(excerpt.maskedText);
      setRedactionCount(excerpt.redactionCount);
      setImageLoaded(true);
      setLoadState('ready');
      setTimeout(() => inputRef.current?.focus(), 60);
    } catch {
      if (currentRound !== roundCounterRef.current) return;
      setLoadState('error');
    }
  }, [allPokemon, unlockedIds, currentUser?.id]);

  useEffect(() => {
    loadNextRound();
  }, []);

  const handleCheckGuess = (inputName: string) => {
    if (!targetPokemon || isRevealed || loadState !== 'ready' || !inputName.trim()) return;

    if (isPokemonNameMatch(targetPokemon, inputName)) {
      setHasError(false);
      setIsRevealed(true);
      const elapsedSeconds = Math.max(1, Math.round((Date.now() - startTime) / 1000));
      const wasAlreadyUnlocked = isPokemonUnlocked(targetPokemon.id);
      setStreak((prev) => prev + 1);
      setSolvedCount((prev) => prev + 1);

      try {
        confetti({ particleCount: 60, spread: 65, origin: { y: 0.6 }, colors: BIOLOGIST_CONFETTI });
      } catch {
        // Confetti optional
      }

      registerById(targetPokemon.id, 'biologist').then((regResult) => {
        if (regResult.newlyUnlockedCount > 0 || !wasAlreadyUnlocked) setIsNewlyUnlocked(true);
      });

      recordArenaSession({
        gameType: 'biologist',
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
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isRevealed, isModalOpen, onBack, loadNextRound]);

  return {
    targetPokemon,
    artworkUrl: targetPokemon ? getOfficialArtworkUrl(targetPokemon.id) : '',
    maskedText,
    redactionCount,
    loadState,
    bioTextWrapperRef,
    bioFontSize,
    showHints,
    isRevealed,
    isNewlyUnlocked,
    imageLoaded,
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

