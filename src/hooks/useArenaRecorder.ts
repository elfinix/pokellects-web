import { useCallback } from 'react';
import { useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { useAuth } from '../context/AuthContext';
import storageService, { ArenaSessionRecord } from '../services/storageService';

type ArenaGameType = ArenaSessionRecord['gameType'];

interface RecordArenaInput {
  gameType: ArenaGameType;
  pokemonId: number;
  isWon: boolean;
  attemptsUsed: number;
  timeTakenSeconds: number;
}

/**
 * Persists completed minigame rounds to Convex `arenaSessions` when authenticated,
 * updates guest stats in localStorage for guest sessions, and updates local session storage in parallel.
 */
export function useArenaRecorder() {
  const { currentUser, isAuthenticated, isGuest, recordGuestArenaResult } = useAuth();
  const recordSessionMutation = useMutation(api.arena.recordSession);

  return useCallback(
    (input: RecordArenaInput) => {
      storageService.recordArenaSession({
        userId: currentUser?.id || 'usr-player-1',
        ...input,
      });

      if (isGuest) {
        recordGuestArenaResult(input.gameType, input.isWon);
        return;
      }

      if (isAuthenticated) {
        recordSessionMutation({
          gameType: input.gameType,
          pokemonId: input.pokemonId,
          isWon: input.isWon,
          attemptsUsed: input.attemptsUsed,
          timeTakenSeconds: input.timeTakenSeconds,
        }).catch((err) => {
          console.debug('arena:recordSession non-blocking error:', err);
        });
      }
    },
    [currentUser?.id, isAuthenticated, isGuest, recordGuestArenaResult, recordSessionMutation]
  );
}
