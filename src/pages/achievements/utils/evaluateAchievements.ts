import { BookOpen, MapPin } from 'lucide-react';
import { PokedexStats } from '@/context/PokedexContext';
import { Pokemon, PokemonType } from '@/types/pokemon';
import {
  AchievementGroup,
  DEX_SCHOLAR_MILESTONES,
  EvaluatedAchievement,
  GAME_ACHIEVEMENT_SPECS,
  GAME_MILESTONES,
  REGION_ACHIEVEMENT_SPECS,
  TYPE_ACHIEVEMENT_SPECS,
  TYPE_SPECIES_TOTALS,
  buildTypeMilestones,
} from '../achievements.constants';

export interface GameWinsMap {
  wtp: number;
  hangmon: number;
  identicry: number;
  biologist: number;
}

export const computeUnlockedByType = (
  allPokemon: Pokemon[],
  unlockedIds: number[],
): Partial<Record<PokemonType, number>> => {
  const unlockedSet = new Set(unlockedIds);
  const counts: Partial<Record<PokemonType, number>> = {};

  allPokemon.forEach((p) => {
    if (!unlockedSet.has(p.id)) return;
    p.types.forEach((t) => {
      counts[t] = (counts[t] || 0) + 1;
    });
  });

  return counts;
};

export const extractGameWins = (currentUser: unknown): GameWinsMap => {
  const rawStats = (currentUser as { stats?: Record<string, number> } | null)?.stats || {};
  return {
    wtp: rawStats.wtpWins ?? 0,
    hangmon: rawStats.hangmonWins ?? 0,
    identicry: rawStats.identicryWins ?? 0,
    biologist: rawStats.biologistWins ?? 0,
  };
};

export const buildAchievementGroups = (
  stats: PokedexStats,
  unlockedByType: Partial<Record<PokemonType, number>>,
  gameWins: GameWinsMap,
): AchievementGroup[] => {
  const dexAchievements: AchievementGroup[] = [
    {
      id: 'dex_grand_scholar',
      category: 'dex',
      title: 'Grand Scholar',
      description: 'Catalog species to complete your worldwide Pokédex encyclopaedia.',
      icon: BookOpen,
      iconBg: 'bg-red-50 dark:bg-red-950/60 text-red-600 dark:text-red-400 border-red-200 dark:border-red-900/60',
      iconColor: 'text-red-600',
      milestones: DEX_SCHOLAR_MILESTONES,
      currentVal: stats.totalUnlocked,
    },
  ];

  const regionAchievements: AchievementGroup[] = REGION_ACHIEVEMENT_SPECS.map((spec) => {
    const genTotal = stats.byGeneration[spec.generation]?.total || spec.fallbackTotal;
    return {
      id: spec.id,
      category: 'region',
      title: spec.title,
      description: `Catalog native species from the ${spec.regionName}.`,
      icon: MapPin,
      iconBg: spec.iconBg,
      iconColor: spec.iconColor,
      milestones: [...spec.baseMilestones, genTotal],
      currentVal: stats.byGeneration[spec.generation]?.unlocked || 0,
    };
  });

  const typeAchievements: AchievementGroup[] = TYPE_ACHIEVEMENT_SPECS.map((spec) => ({
    id: spec.id,
    category: 'type',
    title: spec.title,
    description: spec.description,
    icon: spec.icon,
    iconBg: spec.iconBg,
    iconColor: spec.iconColor,
    milestones: buildTypeMilestones(TYPE_SPECIES_TOTALS[spec.type]),
    currentVal: unlockedByType[spec.type] || 0,
  }));

  const gameAchievements: AchievementGroup[] = GAME_ACHIEVEMENT_SPECS.map((spec) => ({
    id: spec.id,
    category: 'games',
    title: spec.title,
    description: spec.description,
    icon: spec.icon,
    iconBg: spec.iconBg,
    iconColor: spec.iconColor,
    milestones: GAME_MILESTONES,
    currentVal: gameWins[spec.winKey],
  }));

  return [...dexAchievements, ...regionAchievements, ...typeAchievements, ...gameAchievements];
};

export const evaluateAchievementMilestones = (
  achievements: AchievementGroup[],
): EvaluatedAchievement[] =>
  achievements.map((ach) => {
    let completedMilestonesCount = 0;
    let nextMilestone = ach.milestones[ach.milestones.length - 1];

    for (let i = 0; i < ach.milestones.length; i++) {
      if (ach.currentVal >= ach.milestones[i]) {
        completedMilestonesCount = i + 1;
      } else {
        nextMilestone = ach.milestones[i];
        break;
      }
    }

    const isCompleted = completedMilestonesCount === ach.milestones.length;
    const prevMilestone = completedMilestonesCount === 0 ? 0 : ach.milestones[completedMilestonesCount - 1];
    const progressPercent = isCompleted
      ? 100
      : Math.min(
          100,
          Math.max(
            0,
            Math.round(((ach.currentVal - prevMilestone) / (nextMilestone - prevMilestone)) * 100),
          ),
        );

    return {
      ...ach,
      completedMilestonesCount,
      isCompleted,
      nextMilestone,
      progressPercent,
    };
  });
