import React, { createContext, useContext, useMemo, useCallback } from 'react';
import { useConvexAuth, useAuthActions } from '@convex-dev/auth/react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { AppUser } from '../types/user';
import storageService from '../services/storageService';

interface AuthContextType {
  currentUser: AppUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  isPlayer: boolean;
  isAdmin: boolean;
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

  const [localOverrides, setLocalOverrides] = React.useState<Partial<AppUser>>(() => {
    if (typeof localStorage !== 'undefined') {
      try {
        const saved = localStorage.getItem('pokellects_active_profile_overrides');
        if (saved) return JSON.parse(saved);
      } catch {}
    }
    return {};
  });

  const currentUser = useMemo<AppUser | null>(() => {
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
  }, [arenaStats, isAuthenticated, profile, localOverrides]);

  const updateCurrentUserProfile = useCallback(
    async (data: Partial<AppUser>) => {
      setLocalOverrides((prev) => {
        const next = { ...prev, ...data };
        if (typeof localStorage !== 'undefined') {
          try {
            localStorage.setItem('pokellects_active_profile_overrides', JSON.stringify(next));
          } catch {}
        }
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
    [currentUser, isAuthenticated, updateProfileMutation]
  );

  const logout = useCallback(async () => {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem('pokellects_active_profile_overrides');
      }
      setLocalOverrides({});
      await signOut();
    } catch (err) {
      console.error('Sign out error:', err);
    }
  }, [signOut]);

  const value = useMemo<AuthContextType>(
    () => ({
      currentUser,
      isLoading: isLoading || (isAuthenticated && profile === undefined),
      isAuthenticated,
      isPlayer: currentUser?.role === 'player',
      isAdmin: currentUser?.role === 'admin',
      logout,
      switchUser: () => {},
      updateCurrentUserProfile,
      availableUsers,
    }),
    [availableUsers, currentUser, isAuthenticated, isLoading, logout, profile, updateCurrentUserProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}
export default AuthProvider;
