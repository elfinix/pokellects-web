import { useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { EvolutionNode, Pokemon } from '@/types/pokemon';
import { useHotkeys } from '@/hooks/useHotkeys';
import { fetchEvolutionChain, fetchSpeciesLore } from '@/services/pokeapi';
import storageService from '@/services/storageService';
import { ModalTab } from '../pokemon-detail-modal.constants';

interface UsePokemonDetailModalParams {
  pokemon: Pokemon | null;
  isOpen: boolean;
  onClose: () => void;
  registeredPokemonList: Pokemon[];
  unlockedIds: number[];
  isNewlyRegistered: boolean;
  isRegistered?: boolean;
  showNavigation: boolean;
  closeOnEnter?: boolean;
}

export function usePokemonDetailModal({
  pokemon,
  isOpen,
  onClose,
  registeredPokemonList,
  unlockedIds,
  isNewlyRegistered,
  isRegistered,
  showNavigation,
  closeOnEnter = false,
}: UsePokemonDetailModalParams) {
  const [activeTab, setActiveTab] = useState<ModalTab>('overview');
  const [isPlayingCry, setIsPlayingCry] = useState(false);
  const [cryProgress, setCryProgress] = useState(0);
  const [statViewMode, setStatViewMode] = useState<'line' | 'bar' | 'radar'>('line');
  const [statColorMode, setStatColorMode] = useState<'assorted' | 'conditional'>('assorted');
  const [evolutionTree, setEvolutionTree] = useState<EvolutionNode | null>(null);
  const [isLoadingEvolution, setIsLoadingEvolution] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const openedAtRef = useRef<number>(0);

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    setIsPlayingCry(false);
    setCryProgress(0);
  };

  useEffect(() => {
    if (isOpen && isNewlyRegistered && showNavigation && typeof window !== 'undefined') {
      try {
        const flags = storageService.getFeatureFlags();
        if (flags.enableConfetti) {
          confetti({
            particleCount: 75,
            spread: 75,
            origin: { y: 0.55 },
            colors: ['#ef4444', '#ffffff', '#eab308', '#10b981', '#3b82f6'],
          });
        }
      } catch {
        // Safe fallback
      }
    }
  }, [isOpen, isNewlyRegistered, showNavigation, pokemon?.id]);

  useEffect(() => {
    if (isOpen) {
      openedAtRef.current = performance.now();
      if (document.activeElement instanceof HTMLInputElement || document.activeElement instanceof HTMLTextAreaElement) {
        document.activeElement.blur();
      }
    } else {
      setActiveTab('overview');
      setStatViewMode('line');
      setStatColorMode('assorted');
      stopAudio();
    }
  }, [isOpen]);

  useEffect(() => {
    stopAudio();
  }, [pokemon?.id]);

  useEffect(() => stopAudio, []);

  useEffect(() => {
    if (!pokemon) return;
    let isMounted = true;
    setIsLoadingEvolution(true);

    fetchSpeciesLore(pokemon.id)
      .then((lore) => {
        if (!isMounted) return;
        if (lore.evolutionChainUrl) {
          fetchEvolutionChain(lore.evolutionChainUrl).then((chain) => {
            if (isMounted) {
              setEvolutionTree(chain);
              setIsLoadingEvolution(false);
            }
          });
        } else {
          setEvolutionTree(null);
          setIsLoadingEvolution(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setEvolutionTree(null);
          setIsLoadingEvolution(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [pokemon?.id]);

  const { prevPokemon, nextPokemon } = useMemo(() => {
    if (!pokemon || registeredPokemonList.length === 0) {
      return { prevPokemon: null, nextPokemon: null };
    }
    const currIdx = registeredPokemonList.findIndex((p) => p.id === pokemon.id);
    if (currIdx === -1) {
      return { prevPokemon: null, nextPokemon: null };
    }
    return {
      prevPokemon: currIdx > 0 ? registeredPokemonList[currIdx - 1] : null,
      nextPokemon: currIdx < registeredPokemonList.length - 1 ? registeredPokemonList[currIdx + 1] : null,
    };
  }, [pokemon, registeredPokemonList]);

  useHotkeys('Escape', () => {
    if (isOpen) onClose();
  });

  useHotkeys('Enter', (event) => {
    if (!isOpen || !closeOnEnter || event.repeat) return;
    if (performance.now() - openedAtRef.current < 150) return;
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
    event.preventDefault();
    onClose();
  });

  const isEffectivelyRegistered =
    isRegistered !== undefined
      ? isRegistered
      : pokemon
        ? unlockedIds.length === 0 || unlockedIds.includes(pokemon.id)
        : true;

  const toggleCry = () => {
    if (!pokemon?.cryUrl) return;

    if (isPlayingCry && audioRef.current) {
      audioRef.current.currentTime = 0;
      stopAudio();
      return;
    }

    stopAudio();
    const audio = new Audio(pokemon.cryUrl);
    audio.volume = 0.2;
    audioRef.current = audio;
    setIsPlayingCry(true);
    setCryProgress(0);

    const trackProgress = () => {
      if (!audioRef.current || audioRef.current.paused || audioRef.current.ended) return;
      const { currentTime, duration } = audioRef.current;
      if (duration && !isNaN(duration) && duration > 0) {
        setCryProgress(Math.min(1, Math.max(0, currentTime / duration)));
      }
      animFrameRef.current = requestAnimationFrame(trackProgress);
    };

    audio.onplay = () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = requestAnimationFrame(trackProgress);
    };
    audio.ontimeupdate = () => {
      if (audio.duration && !isNaN(audio.duration) && audio.duration > 0) {
        setCryProgress(Math.min(1, Math.max(0, audio.currentTime / audio.duration)));
      }
    };
    audio.onended = stopAudio;
    audio.onerror = stopAudio;

    audio
      .play()
      .then(() => {
        if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = requestAnimationFrame(trackProgress);
      })
      .catch(stopAudio);
  };

  return {
    activeTab,
    setActiveTab,
    isPlayingCry,
    cryProgress,
    toggleCry,
    statViewMode,
    setStatViewMode,
    statColorMode,
    setStatColorMode,
    evolutionTree,
    isLoadingEvolution,
    prevPokemon,
    nextPokemon,
    isEffectivelyRegistered,
  };
}

