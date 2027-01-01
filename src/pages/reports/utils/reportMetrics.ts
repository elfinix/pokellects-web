import { POKEMON_TYPE_THEMES } from '@/styles/theme';
import { Pokemon } from '@/types/pokemon';
import { PokedexStats } from '@/context/PokedexContext';
import {
  GENERATION_NUMBERS,
  MINIGAME_COMPETENCY_SERIES,
  RADAR_STAT_MAX,
  REGIONAL_PIE_SERIES,
  SCATTER_SAMPLE_LIMIT,
} from '../reports.constants';

export interface CollectionMetrics {
  avgBst: number;
  highestBstPokemon: Pokemon | null;
  heaviestPokemon: Pokemon | null;
  tallestPokemon: Pokemon | null;
  dominantType: string;
  dominantTypeCount: number;
  typeCoverage: number;
  avgStats: {
    hp: number;
    attack: number;
    defense: number;
    spAtk: number;
    spDef: number;
    speed: number;
  };
}

export interface RadarStatPoint {
  stat: string;
  avg: number;
  max: number;
}

export interface RegionalPieEntry {
  name: string;
  gen: string;
  value: number;
  total: number;
  color: string;
}

export interface MinigameCompetencyEntry {
  name: string;
  wins: number;
  color: string;
}

export interface GenerationProgressionEntry {
  gen: string;
  unlocked: number;
  cumulative: number;
  total: number;
}

export interface BiometricScatterPoint {
  name: string;
  height: number;
  weight: number;
  color: string;
}

export const computeCollectionMetrics = (unlockedList: Pokemon[]): CollectionMetrics => {
  if (unlockedList.length === 0) {
    return {
      avgBst: 0,
      highestBstPokemon: null,
      heaviestPokemon: null,
      tallestPokemon: null,
      dominantType: 'Normal',
      dominantTypeCount: 0,
      typeCoverage: 0,
      avgStats: { hp: 0, attack: 0, defense: 0, spAtk: 0, spDef: 0, speed: 0 },
    };
  }

  let totalBstSum = 0;
  let maxBst = -1;
  let highestBstPokemon: Pokemon | null = null;
  let maxWeight = -1;
  let heaviestPokemon: Pokemon | null = null;
  let maxHeight = -1;
  let tallestPokemon: Pokemon | null = null;

  const statTotals = { hp: 0, attack: 0, defense: 0, spAtk: 0, spDef: 0, speed: 0 };
  const typeCountMap: Record<string, number> = {};

  unlockedList.forEach((p) => {
    const bst = p.stats.reduce((sum, s) => sum + s.baseStat, 0);
    totalBstSum += bst;

    if (bst > maxBst) {
      maxBst = bst;
      highestBstPokemon = p;
    }
    if (p.weight > maxWeight) {
      maxWeight = p.weight;
      heaviestPokemon = p;
    }
    if (p.height > maxHeight) {
      maxHeight = p.height;
      tallestPokemon = p;
    }

    p.stats.forEach((s) => {
      const name = s.name.toLowerCase();
      if (name === 'hp') statTotals.hp += s.baseStat;
      else if (name === 'attack') statTotals.attack += s.baseStat;
      else if (name === 'defense') statTotals.defense += s.baseStat;
      else if (name === 'special-attack') statTotals.spAtk += s.baseStat;
      else if (name === 'special-defense') statTotals.spDef += s.baseStat;
      else if (name === 'speed') statTotals.speed += s.baseStat;
    });

    p.types.forEach((t) => {
      typeCountMap[t] = (typeCountMap[t] || 0) + 1;
    });
  });

  const count = unlockedList.length;
  let dominantType = 'Normal';
  let dominantTypeCount = 0;
  Object.entries(typeCountMap).forEach(([t, c]) => {
    if (c > dominantTypeCount) {
      dominantTypeCount = c;
      dominantType = t;
    }
  });

  return {
    avgBst: Math.round(totalBstSum / count),
    highestBstPokemon,
    heaviestPokemon,
    tallestPokemon,
    dominantType: dominantType.toUpperCase(),
    dominantTypeCount,
    typeCoverage: Object.keys(typeCountMap).length,
    avgStats: {
      hp: Math.round(statTotals.hp / count),
      attack: Math.round(statTotals.attack / count),
      defense: Math.round(statTotals.defense / count),
      spAtk: Math.round(statTotals.spAtk / count),
      spDef: Math.round(statTotals.spDef / count),
      speed: Math.round(statTotals.speed / count),
    },
  };
};

export const buildRadarData = (avgStats: CollectionMetrics['avgStats']): RadarStatPoint[] => [
  { stat: 'HP', avg: avgStats.hp, max: RADAR_STAT_MAX },
  { stat: 'Attack', avg: avgStats.attack, max: RADAR_STAT_MAX },
  { stat: 'Defense', avg: avgStats.defense, max: RADAR_STAT_MAX },
  { stat: 'Sp. Atk', avg: avgStats.spAtk, max: RADAR_STAT_MAX },
  { stat: 'Sp. Def', avg: avgStats.spDef, max: RADAR_STAT_MAX },
  { stat: 'Speed', avg: avgStats.speed, max: RADAR_STAT_MAX },
];

export const buildRegionalPieData = (stats: PokedexStats): RegionalPieEntry[] =>
  REGIONAL_PIE_SERIES.map((region) => ({
    name: region.name,
    gen: `Gen ${region.gen}`,
    value: stats.byGeneration[region.gen]?.unlocked || 0,
    total: stats.byGeneration[region.gen]?.total || 100,
    color: region.color,
  }));

export const buildMinigameCompetencyData = (currentUser: unknown): MinigameCompetencyEntry[] => {
  const rawStats = (currentUser as { stats?: Record<string, number> } | null)?.stats || {};
  return MINIGAME_COMPETENCY_SERIES.map((entry) => ({
    name: entry.name,
    wins: rawStats[entry.key] ?? 0,
    color: entry.color,
  }));
};

export const buildGenerationProgressionData = (stats: PokedexStats): GenerationProgressionEntry[] => {
  let cumulative = 0;
  return GENERATION_NUMBERS.map((gen) => {
    const unlockedInGen = stats.byGeneration[gen]?.unlocked || 0;
    const totalInGen = stats.byGeneration[gen]?.total || 100;
    cumulative += unlockedInGen;
    return {
      gen: `Gen ${gen}`,
      unlocked: unlockedInGen,
      cumulative,
      total: totalInGen,
    };
  });
};

export const buildBiometricScatterData = (unlockedList: Pokemon[]): BiometricScatterPoint[] =>
  unlockedList.slice(0, SCATTER_SAMPLE_LIMIT).map((p) => ({
    name: p.name,
    height: p.height,
    weight: p.weight,
    color: POKEMON_TYPE_THEMES[p.types[0]]?.accentHex || '#dc2626',
  }));
