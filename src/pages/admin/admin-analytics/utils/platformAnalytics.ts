import { ALL_KNOWN_POKEMON, REGION_METADATA } from '@/services/pokemonIndex';
import { ArenaSessionRecord } from '@/services/storageService';
import { UnlockedPokemonEntry } from '@/types/pokemon';
import { AppUser } from '@/types/user';
import {
  ADMIN_MINIGAME_META,
  DISCOVERY_CHANNEL_LABELS,
  INITIAL_DISCOVERY_COUNTS,
} from '../admin-analytics.constants';

export interface GenerationCoverageStat {
  generation: number;
  name: string;
  startId: number;
  endId: number;
  totalSpecies: number;
  uniqueDiscovered: number;
  totalUnlocks: number;
  completionPct: number;
}

export interface DiscoveryChannelItem {
  key: string;
  label: string;
  color: string;
  count: number;
  pct: number;
}

export interface MinigameMetricItem {
  id: string;
  name: string;
  color: string;
  total: number;
  wins: number;
  winRate: number;
  avgTime: string;
}

export interface TrainerRankItem {
  id: string;
  name: string;
  username: string;
  unlockedCount: number;
  arenaWins: number;
  accuracy: number;
}

export interface AdminAnalyticsOverview {
  trainers: number;
  uniqueSpecies: number;
  sessions: number;
  winRate: number;
}

export const buildGenerationStats = (allDexEntries: UnlockedPokemonEntry[]): GenerationCoverageStat[] =>
  REGION_METADATA.map((region) => {
    const genPokemon = ALL_KNOWN_POKEMON.filter((p) => p.generation === region.generation);
    const genTotal = genPokemon.length;
    const genIds = new Set(genPokemon.map((p) => p.id));

    const unlockedInGen = allDexEntries.filter((e) => genIds.has(e.pokemonId)).length;
    const uniqueUnlockedInGen = new Set(
      allDexEntries.filter((e) => genIds.has(e.pokemonId)).map((e) => e.pokemonId),
    ).size;

    const completionPct = genTotal > 0 ? Math.round((uniqueUnlockedInGen / genTotal) * 100) : 0;

    return {
      ...region,
      totalSpecies: genTotal,
      uniqueDiscovered: uniqueUnlockedInGen,
      totalUnlocks: unlockedInGen,
      completionPct,
    };
  });

export const buildDiscoveryBreakdown = (allDexEntries: UnlockedPokemonEntry[]): DiscoveryChannelItem[] => {
  const counts: Record<string, number> = { ...INITIAL_DISCOVERY_COUNTS };

  allDexEntries.forEach((e) => {
    const method =
      e.discoveryMethod === 'starter_grant'
        ? 'manual_dex_input'
        : e.discoveryMethod || 'manual_dex_input';
    counts[method] = (counts[method] || 0) + 1;
  });

  const total = allDexEntries.length || 1;
  return Object.entries(counts).map(([key, count]) => {
    const meta = DISCOVERY_CHANNEL_LABELS[key] || { label: key, color: 'bg-slate-500' };
    return {
      key,
      label: meta.label,
      color: meta.color,
      count,
      pct: Math.round((count / total) * 100),
    };
  });
};

export const buildMinigameMetrics = (allSessions: ArenaSessionRecord[]): MinigameMetricItem[] =>
  ADMIN_MINIGAME_META.map((g) => {
    const sessions = allSessions.filter((s) => s.gameType === g.id);
    const wins = sessions.filter((s) => s.isWon).length;
    const winRate = sessions.length > 0 ? Math.round((wins / sessions.length) * 100) : 0;
    const totalTime = sessions.reduce((acc, s) => acc + (s.timeTakenSeconds || 0), 0);
    const avgTime = sessions.length > 0 ? (totalTime / sessions.length).toFixed(1) : '0';

    return {
      ...g,
      total: sessions.length,
      wins,
      winRate,
      avgTime,
    };
  });

export const buildTrainerRanks = (availableUsers: AppUser[]): TrainerRankItem[] =>
  availableUsers
    .filter((u) => u.role === 'player')
    .map((u) => {
      const player = u as AppUser & {
        unlockedPokemonIds?: number[];
        stats?: { totalGuesses?: number; correctGuesses?: number; arenaWins?: number };
      };
      const unlockedCount = (player.unlockedPokemonIds || []).length;
      const stats = player.stats || { totalGuesses: 0, correctGuesses: 0, arenaWins: 0 };
      const totalGuesses = stats.totalGuesses || 0;
      const correctGuesses = stats.correctGuesses || 0;
      const accuracy = totalGuesses > 0 ? Math.round((correctGuesses / totalGuesses) * 100) : 0;

      return {
        id: u.id,
        name: `${u.firstName} ${u.lastName || ''}`.trim(),
        username: u.username,
        unlockedCount,
        arenaWins: stats.arenaWins || 0,
        accuracy,
      };
    })
    .sort((a, b) => b.unlockedCount - a.unlockedCount);

export const buildAnalyticsOverview = (
  allDexEntries: UnlockedPokemonEntry[],
  allSessions: ArenaSessionRecord[],
  trainerCount: number,
): AdminAnalyticsOverview => {
  const victories = allSessions.filter((session) => session.isWon).length;
  return {
    trainers: trainerCount,
    uniqueSpecies: new Set(allDexEntries.map((entry) => entry.pokemonId)).size,
    sessions: allSessions.length,
    winRate: allSessions.length ? Math.round((victories / allSessions.length) * 100) : 0,
  };
};
