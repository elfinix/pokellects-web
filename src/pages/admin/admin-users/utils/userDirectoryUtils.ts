import { REGION_METADATA } from '@/services/pokemonIndex';
import { AppUser, PlayerUser } from '@/types/user';

export interface UserRegionalProgress {
  name: string;
  collected: number;
  total: number;
  percent: number;
}

export const getUserInitials = (user: AppUser): string => {
  const first = user.firstName.trim().charAt(0);
  const last = user.lastName?.trim().charAt(0) || '';
  return `${first}${last}`.toUpperCase() || user.username.slice(0, 2).toUpperCase();
};

export const filterUsersByQuery = (users: AppUser[], search: string): AppUser[] => {
  const trimmed = search.trim().toLowerCase();
  if (!trimmed) return users;

  return users.filter(
    (u) =>
      u.username.toLowerCase().includes(trimmed) ||
      u.firstName.toLowerCase().includes(trimmed) ||
      (u.lastName && u.lastName.toLowerCase().includes(trimmed)) ||
      u.email.toLowerCase().includes(trimmed),
  );
};

export const buildUserRegionalCompletion = (user: AppUser | null): UserRegionalProgress[] => {
  if (!user || user.role !== 'player') return [];
  const unlocked = new Set((user as PlayerUser).unlockedPokemonIds || []);

  return REGION_METADATA.map((region) => {
    const total = region.endId - region.startId + 1;
    const collected = Array.from(unlocked).filter(
      (id) => id >= region.startId && id <= region.endId,
    ).length;

    return {
      name: region.name,
      collected,
      total,
      percent: Math.round((collected / total) * 100),
    };
  });
};

