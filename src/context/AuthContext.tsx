import React, { createContext, useContext, useMemo, useCallback, useState } from 'react';
import { useConvexAuth, useAuthActions } from '@convex-dev/auth/react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { AppUser } from '../types/user';
import { ArenaGameType } from '../types/game';
import storageService from '../services/storageService';

const GUEST_MODE_KEY = 'pokellects_guest_mode';
const GUEST_PROFILE_KEY = 'pokellects_guest_profile';
const GUEST_STATS_KEY = 'pokellects_guest_stats';
const PROFILE_OVERRIDES_KEY = 'pokellects_active_profile_overrides';

export const GUEST_USER_ID = 'guest-local';

interface GuestArenaStats {
  totalGuesses: number;
  correctGuesses: number;
  arenaWins: number;
  wtpWins: number;
  hangmonWins: number;
  identicryWins: number;
  biologistWins: number;
  pokedleWins: number;
  bestStreak: number;
  currentStreak: number;
}

const DEFAULT_GUEST_STATS: GuestArenaStats = {
  totalGuesses: 0,
  correctGuesses: 0,
  arenaWins: 0,
  wtpWins: 0,
  hangmonWins: 0,
  identicryWins: 0,
  biologistWins: 0,
  pokedleWins: 0,
  bestStreak: 0,
  currentStreak: 0,
};

function readJson<T>(key: string, fallback: T): T {
  if (typeof localStorage === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

interface AuthContextType {
  currentUser: AppUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  isGuest: boolean;
  isPlayer: boolean;
  isAdmin: boolean;
  loginAsGuest: () => void;
  recordGuestArenaResult: (gameType: ArenaGameType, isWon: boolean) => void;
  logout: () => Promise<void>;
  switchUser: (_userId: string) => void;
  updateCurrentUserProfile: (_data: Partial<AppUser>) => Promise<void>;
  availableUsers: AppUser[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isLoading, isAuthenticated } = useConvexAuth();
  const { signOut } = useAuthActions();
  const profile = useQuery(api.users.current, isAuthenticated ? {} : 'skip');
  const arenaStats = useQuery(api.arena.myStats, isAuthenticated ? {} : 'skip');
  const updateProfileMutation = useMutation(api.users.updateProfile);
  const availableUsers = useMemo(() => storageService.getUsers(), []);

  const [isGuestSession, setIsGuestSession] = useState<boolean>(() => {
    if (typeof localStorage === 'undefined') return false;
    try {
      return localStorage.getItem(GUEST_MODE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [guestProfile, setGuestProfile] = useState<Partial<AppUser>>(() =>
    readJson<Partial<AppUser>>(GUEST_PROFILE_KEY, {})
  );

  const [guestStats, setGuestStats] = useState<GuestArenaStats>(() =>
    readJson<GuestArenaStats>(GUEST_STATS_KEY, DEFAULT_GUEST_STATS)
  );

  const [localOverrides, setLocalOverrides] = useState<Partial<AppUser>>(() =>
    readJson<Partial<AppUser>>(PROFILE_OVERRIDES_KEY, {})
  );

  const isGuest = !isAuthenticated && isGuestSession;

  const currentUser = useMemo<AppUser | null>(() => {
    if (isGuest) {
      return {
        id: GUEST_USER_ID,
        username: 'guest',
        email: 'guest@local.pokellects',
        firstName: 'Guest',
        lastName: 'Trainer',
        gender: 'non-binary' as const,
        birthday: '',
        createdAt: new Date().toISOString(),
        bio: 'Exploring the Pokédex locally as a guest trainer.',
        favoriteRegion: 'Kanto',
        favoriteType: 'fire',
        leadPartnerId: 25,
        ...guestProfile,
        role: 'player' as const,
        unlockedPokemonIds: [],
        stats: {
          totalGuesses: guestStats.totalGuesses,
          correctGuesses: guestStats.correctGuesses,
          arenaWins: guestStats.arenaWins,
          wtpWins: guestStats.wtpWins,
          hangmonWins: guestStats.hangmonWins,
          identicryWins: guestStats.identicryWins,
          biologistWins: guestStats.biologistWins,
          pokedleWins: guestStats.pokedleWins,
          bestStreak: guestStats.bestStreak,
        },
      };
    }

    if (!isAuthenticated || !profile || !profile.email || !profile.username || !profile.firstName || !profile.role) {
      return null;
    }
    const base = {
      id: profile._id,
      username: profile.username,
      email: profile.email,
      firstName: profile.firstName,
      lastName: profile.lastName,
      gender: 'non-binary' as const,
      birthday: profile.birthday ?? '',
      createdAt: new Date(profile.createdAt ?? profile._creationTime).toISOString(),
      bio: profile.bio,
      favoriteType: profile.favoriteType,
      favoriteRegion: profile.favoriteRegion,
      leadPartnerId: profile.leadPartnerId,
      ...localOverrides,
    };
    if (profile.role === 'admin') {
      return { ...base, role: 'admin' as const, department: profile.department ?? 'Administration' };
    }
    return {
      ...base,
      role: 'player' as const,
      unlockedPokemonIds: [],
      stats: {
        totalGuesses: arenaStats?.totalGames ?? 0,
        correctGuesses: arenaStats?.arenaWins ?? 0,
        arenaWins: arenaStats?.arenaWins ?? 0,
        wtpWins: arenaStats?.wtpWins ?? 0,
        hangmonWins: arenaStats?.hangmonWins ?? 0,
        identicryWins: arenaStats?.identicryWins ?? 0,
        biologistWins: arenaStats?.biologistWins ?? 0,
        pokedleWins: arenaStats?.pokedleWins ?? 0,
        bestStreak: arenaStats?.bestStreak ?? 0,
      },
    };
  }, [arenaStats, guestProfile, guestStats, isAuthenticated, isGuest, profile, localOverrides]);

  const loginAsGuest = useCallback(() => {
    try {
      localStorage.setItem(GUEST_MODE_KEY, 'true');
    } catch {}
    setIsGuestSession(true);
  }, []);

  const recordGuestArenaResult = useCallback((gameType: ArenaGameType, isWon: boolean) => {
    setGuestStats((prev) => {
      const nextStreak = isWon ? prev.currentStreak + 1 : 0;
      const next: GuestArenaStats = {
        ...prev,
        totalGuesses: prev.totalGuesses + 1,
        correctGuesses: prev.correctGuesses + (isWon ? 1 : 0),
        arenaWins: prev.arenaWins + (isWon ? 1 : 0),
        wtpWins: prev.wtpWins + (isWon && gameType === 'whos_that_pokemon' ? 1 : 0),
        hangmonWins: prev.hangmonWins + (isWon && gameType === 'hangmon' ? 1 : 0),
        identicryWins: prev.identicryWins + (isWon && gameType === 'identicry' ? 1 : 0),
        biologistWins: prev.biologistWins + (isWon && gameType === 'biologist' ? 1 : 0),
        pokedleWins: prev.pokedleWins + (isWon && gameType === 'pokedle' ? 1 : 0),
        currentStreak: nextStreak,
        bestStreak: Math.max(prev.bestStreak, nextStreak),
      };
      try {
        localStorage.setItem(GUEST_STATS_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const updateCurrentUserProfile = useCallback(
    async (data: Partial<AppUser>) => {
      if (isGuest) {
        setGuestProfile((prev) => {
          const next = { ...prev, ...data };
          try {
            localStorage.setItem(GUEST_PROFILE_KEY, JSON.stringify(next));
          } catch {}
          return next;
        });
        return;
      }

      setLocalOverrides((prev) => {
        const next = { ...prev, ...data };
        try {
          localStorage.setItem(PROFILE_OVERRIDES_KEY, JSON.stringify(next));
        } catch {}
        return next;
      });

      if (isAuthenticated) {
        try {
          await updateProfileMutation({
            firstName: data.firstName,
            lastName: data.lastName,
            bio: data.bio,
            favoriteType: data.favoriteType,
            favoriteRegion: data.favoriteRegion,
            leadPartnerId: data.leadPartnerId,
          });
        } catch (err) {
          console.error('Convex updateProfile mutation error:', err);
        }
      }
      if (currentUser) {
        storageService.updateUser({ ...currentUser, ...data } as AppUser);
      }
    },
    [currentUser, isAuthenticated, isGuest, updateProfileMutation]
  );

  const logout = useCallback(async () => {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem(GUEST_MODE_KEY);
        localStorage.removeItem(PROFILE_OVERRIDES_KEY);
      }
      setIsGuestSession(false);
      setLocalOverrides({});
      if (isAuthenticated) {
        await signOut();
      }
    } catch (err) {
      console.error('Sign out error:', err);
    }
  }, [isAuthenticated, signOut]);

  const value = useMemo<AuthContextType>(
    () => ({
      currentUser,
      isLoading: isGuest ? false : isLoading || (isAuthenticated && profile === undefined),
      isAuthenticated,
      isGuest,
      isPlayer: currentUser?.role === 'player',
      isAdmin: currentUser?.role === 'admin',
      loginAsGuest,
      recordGuestArenaResult,
      logout,
      switchUser: () => {},
      updateCurrentUserProfile,
      availableUsers,
    }),
    [
      availableUsers,
      currentUser,
      isAuthenticated,
      isGuest,
      isLoading,
      loginAsGuest,
      logout,
      profile,
      recordGuestArenaResult,
      updateCurrentUserProfile,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}
export default AuthProvider;
