import { useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { usePokedex } from '../context/PokedexContext';
import { getPokemonById, getPokemonByIdAsync } from '../services/pokemonIndex';

const WELCOME_PIKACHU_KEY_PREFIX = 'pokellects_welcome_pikachu_';

/**
 * Triggers the welcome Pikachu unlock modal once for a newly created player account
 * when they land on the Dashboard (or Pokédex) with their starter grant.
 */
export function useStarterGreeting(): void {
  const { currentUser } = useAuth();
  const {
    unlockedEntries,
    unlockedIds,
    isEntriesLoaded,
    starterJustGranted,
    acknowledgeStarterGreeting,
    openDetailModal,
  } = usePokedex();
  const triggeredForSessionRef = useRef<string | null>(null);

  useEffect(() => {
    if (!currentUser || currentUser.role === 'admin') {
      triggeredForSessionRef.current = null;
      return;
    }

    if (!isEntriesLoaded || !unlockedIds.includes(25)) {
      return;
    }

    const userKey = currentUser.id || currentUser.username;
    const storageKey = `${WELCOME_PIKACHU_KEY_PREFIX}${userKey}`;

    let alreadyShown = false;
    try {
      alreadyShown = Boolean(localStorage.getItem(storageKey));
    } catch {
      alreadyShown = false;
    }

    if (alreadyShown || triggeredForSessionRef.current === userKey) {
      return;
    }

    const isFreshStarterAccount =
      starterJustGranted ||
      (unlockedEntries.length === 1 &&
        unlockedEntries[0].pokemonId === 25 &&
        unlockedEntries[0].discoveryMethod === 'starter_grant');

    if (!isFreshStarterAccount) {
      return;
    }

    let cancelled = false;
    const timer = window.setTimeout(async () => {
      const pikachu = (await getPokemonByIdAsync(25)) || getPokemonById(25);
      if (cancelled || !pikachu) return;

      triggeredForSessionRef.current = userKey;
      try {
        localStorage.setItem(storageKey, 'true');
      } catch {
        // ignore storage error in private mode
      }
      acknowledgeStarterGreeting();
      openDetailModal(pikachu, true);
    }, 350);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [
    currentUser,
    isEntriesLoaded,
    unlockedIds,
    unlockedEntries,
    starterJustGranted,
    acknowledgeStarterGreeting,
    openDetailModal,
  ]);
}

