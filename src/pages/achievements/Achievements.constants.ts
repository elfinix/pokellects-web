import React from 'react';
import {
  BookMarked,
  Bug,
  CircleDot,
  Droplets,
  Eye,
  Flame,
  Gem,
  Ghost,
  HelpCircle,
  Leaf,
  Moon,
  Mountain,
  Shield,
  ShieldAlert,
  Skull,
  Snowflake,
  Sparkles,
  Swords,
  Volume2,
  Wind,
  Zap,
} from 'lucide-react';
import { PokemonType } from '@/types/pokemon';
import type { AchievementFilter, TypeAchievementSpec } from './Achievements.types';

export type {
  AchievementCategory,
  AchievementFilter,
  AchievementGroup,
  EvaluatedAchievement,
  TypeAchievementSpec,
} from './Achievements.types';

export const ACHIEVEMENTS_COPY = {
  title: 'Achievements',
  subtitle: 'Track milestones across Pokédex completion, regional cataloging, elemental typing diversity, and minigame competency.',
  summary: {
    totalAwards: 'Total Awards',
    challengesSuffix: 'Challenges',
    mastered: 'Mastered',
    completionRate: 'Completion Rate',
  },
  filterBar: {
    searchPlaceholder: 'Search achievements...',
  },
  group: {
    completedBadge: 'Completed',
    allMilestoneSuffix: ' (All)',
    masteredStatus: 'Mastered',
    nextPrefix: 'Next: ',
    allMilestonesReached: 'All Milestones Reached',
    remainingSuffix: ' remaining',
  },
} as const;

export const TYPE_SPECIES_TOTALS: Record<PokemonType, number> = {
  normal: 131,
  fire: 81,
  water: 154,
  grass: 127,
  electric: 69,
  ice: 48,
  fighting: 73,
  poison: 83,
  ground: 75,
  flying: 109,
  psychic: 102,
  bug: 92,
  rock: 74,
  ghost: 65,
  dragon: 70,
  steel: 65,
  fairy: 64,
  dark: 69,
};

export const buildTypeMilestones = (total: number): number[] =>
  [1, 10, 25, 50, 100].filter((m) => m < total).concat(total);

export const TYPE_ACHIEVEMENT_SPECS: TypeAchievementSpec[] = [
  {
    id: 'type_normal',
    type: 'normal',
    title: 'Normalcy',
    description: 'Catalog versatile and adaptable Normal-type Pokémon across all regions.',
    icon: CircleDot,
    iconBg: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700',
    iconColor: 'text-slate-600',
  },
  {
    id: 'type_pyromancer',
    type: 'fire',
    title: 'Pyrokinesis',
    description: 'Register blazing and fiery Fire-type Pokémon across all regions.',
    icon: Flame,
    iconBg: 'bg-orange-50 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 border-orange-200 dark:border-orange-900/60',
    iconColor: 'text-orange-600',
  },
  {
    id: 'type_hydromancer',
    type: 'water',
    title: 'Seafaring',
    description: 'Catalog aquatic and marine Water-type Pokémon across all regions.',
    icon: Droplets,
    iconBg: 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-900/60',
    iconColor: 'text-blue-600',
  },
  {
    id: 'type_botanist',
    type: 'grass',
    title: 'Forestry',
    description: 'Register nature-attuned Grass-type Pokémon across all regions.',
    icon: Leaf,
    iconBg: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/60',
    iconColor: 'text-emerald-600',
  },
  {
    id: 'type_electromancer',
    type: 'electric',
    title: 'Conductivity',
    description: 'Harness high-voltage Electric-type Pokémon across all regions.',
    icon: Zap,
    iconBg: 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-900/60',
    iconColor: 'text-amber-600',
  },
  {
    id: 'type_ice',
    type: 'ice',
    title: 'Arctics',
    description: 'Document frostbound and crystalline Ice-type Pokémon across all regions.',
    icon: Snowflake,
    iconBg: 'bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400 border-cyan-200 dark:border-cyan-900/60',
    iconColor: 'text-cyan-600',
  },
  {
    id: 'type_fighting',
    type: 'fighting',
    title: 'Vindication',
    description: 'Register disciplined and powerhouse Fighting-type Pokémon across all regions.',
    icon: Swords,
    iconBg: 'bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-400 border-red-200 dark:border-red-900/60',
    iconColor: 'text-red-700',
  },
  {
    id: 'type_toxicologist',
    type: 'poison',
    title: 'Virulence',
    description: 'Document venomous and hazardous Poison-type Pokémon across all regions.',
    icon: Skull,
    iconBg: 'bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-900/60',
    iconColor: 'text-purple-600',
  },
  {
    id: 'type_ground',
    type: 'ground',
    title: 'Terrarium',
    description: 'Catalog seismic and subterranean Ground-type Pokémon across all regions.',
    icon: Mountain,
    iconBg: 'bg-yellow-50 dark:bg-yellow-950/60 text-yellow-700 dark:text-yellow-400 border-yellow-200 dark:border-yellow-900/60',
    iconColor: 'text-yellow-700',
  },
  {
    id: 'type_flying',
    type: 'flying',
    title: 'Skyward',
    description: 'Register soaring aerial and wind-borne Flying-type Pokémon across all regions.',
    icon: Wind,
    iconBg: 'bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 border-sky-200 dark:border-sky-900/60',
    iconColor: 'text-sky-600',
  },
  {
    id: 'type_psychic',
    type: 'psychic',
    title: 'Sagacity',
    description: 'Document telekinetic Psychic-type Pokémon across all regions.',
    icon: Eye,
    iconBg: 'bg-pink-50 dark:bg-pink-950/60 text-pink-600 dark:text-pink-400 border-pink-200 dark:border-pink-900/60',
    iconColor: 'text-pink-600',
  },
  {
    id: 'type_bug',
    type: 'bug',
    title: 'Entomofauna',
    description: 'Catalog forest-dwelling and chitinous Bug-type Pokémon across all regions.',
    icon: Bug,
    iconBg: 'bg-lime-50 dark:bg-lime-950/60 text-lime-600 dark:text-lime-400 border-lime-200 dark:border-lime-900/60',
    iconColor: 'text-lime-600',
  },
  {
    id: 'type_rock',
    type: 'rock',
    title: 'Monolith',
    description: 'Document ancient stone and mineral Rock-type Pokémon across all regions.',
    icon: Gem,
    iconBg: 'bg-stone-100 dark:bg-stone-800/80 text-stone-600 dark:text-stone-300 border-stone-300 dark:border-stone-700',
    iconColor: 'text-stone-600',
  },
  {
    id: 'type_ghost',
    type: 'ghost',
    title: 'Spectre',
    description: 'Capture mysterious and ethereal Ghost-type Pokémon in your ledger.',
    icon: Ghost,
    iconBg: 'bg-violet-50 dark:bg-violet-950/60 text-violet-600 dark:text-violet-400 border-violet-200 dark:border-violet-900/60',
    iconColor: 'text-violet-600',
  },
  {
    id: 'type_dragon',
    type: 'dragon',
    title: 'Apex',
    description: 'Catalog mythical and draconic Dragon-type Pokémon across all regions.',
    icon: ShieldAlert,
    iconBg: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-900/60',
    iconColor: 'text-indigo-600',
  },
  {
    id: 'type_steel',
    type: 'steel',
    title: 'Ironclad',
    description: 'Register armored and alloy-clad Steel-type Pokémon across all regions.',
    icon: Shield,
    iconBg: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700',
    iconColor: 'text-slate-600',
  },
  {
    id: 'type_fairy',
    type: 'fairy',
    title: 'Sylven',
    description: 'Document radiant and whimsical Fairy-type Pokémon across all regions.',
    icon: Sparkles,
    iconBg: 'bg-rose-50 dark:bg-rose-950/60 text-rose-500 dark:text-rose-400 border-rose-200 dark:border-rose-900/60',
    iconColor: 'text-rose-500',
  },
  {
    id: 'type_dark',
    type: 'dark',
    title: 'Eventide',
    description: 'Catalog elusive and nocturnal Dark-type Pokémon across all regions.',
    icon: Moon,
    iconBg: 'bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 border-zinc-300 dark:border-zinc-700',
    iconColor: 'text-zinc-700',
  },
];

export const REGION_ACHIEVEMENT_SPECS: Array<{
  id: string;
  generation: number;
  fallbackTotal: number;
  title: string;
  regionName: string;
  iconBg: string;
  iconColor: string;
  baseMilestones: number[];
}> = [
  {
    id: 'region_kanto',
    generation: 1,
    fallbackTotal: 151,
    title: "Kanto's Pride",
    regionName: 'Kanto Region (Gen 1)',
    iconBg: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/60',
    iconColor: 'text-emerald-600',
    baseMilestones: [1, 10, 50, 100],
  },
  {
    id: 'region_johto',
    generation: 2,
    fallbackTotal: 100,
    title: 'Johto Historian',
    regionName: 'Johto Region (Gen 2)',
    iconBg: 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-900/60',
    iconColor: 'text-amber-600',
    baseMilestones: [1, 10, 50],
  },
  {
    id: 'region_hoenn',
    generation: 3,
    fallbackTotal: 135,
    title: 'Hoenn Seafarer',
    regionName: 'Hoenn Region (Gen 3)',
    iconBg: 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-900/60',
    iconColor: 'text-blue-600',
    baseMilestones: [1, 10, 50, 100],
  },
  {
    id: 'region_sinnoh',
    generation: 4,
    fallbackTotal: 107,
    title: 'Sinnoh Mountaineer',
    regionName: 'Sinnoh Region (Gen 4)',
    iconBg: 'bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400 border-cyan-200 dark:border-cyan-900/60',
    iconColor: 'text-cyan-600',
    baseMilestones: [1, 10, 50],
  },
  {
    id: 'region_unova',
    generation: 5,
    fallbackTotal: 156,
    title: 'Unova Civil',
    regionName: 'Unova Region (Gen 5)',
    iconBg: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700',
    iconColor: 'text-slate-600',
    baseMilestones: [1, 10, 50, 100],
  },
  {
    id: 'region_kalos',
    generation: 6,
    fallbackTotal: 72,
    title: 'Kalos Aristocrat',
    regionName: 'Kalos Region (Gen 6)',
    iconBg: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-900/60',
    iconColor: 'text-indigo-600',
    baseMilestones: [1, 10, 50],
  },
  {
    id: 'region_alola',
    generation: 7,
    fallbackTotal: 88,
    title: 'Alolan Navigator',
    regionName: 'Alola Region (Gen 7)',
    iconBg: 'bg-orange-50 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 border-orange-200 dark:border-orange-900/60',
    iconColor: 'text-orange-600',
    baseMilestones: [1, 10, 50],
  },
  {
    id: 'region_galar',
    generation: 8,
    fallbackTotal: 96,
    title: 'Galar Crown Champion',
    regionName: 'Galar Region (Gen 8)',
    iconBg: 'bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 border-sky-200 dark:border-sky-900/60',
    iconColor: 'text-sky-600',
    baseMilestones: [1, 10, 50],
  },
  {
    id: 'region_paldea',
    generation: 9,
    fallbackTotal: 120,
    title: 'Paldea Terastallizer',
    regionName: 'Paldea Region (Gen 9)',
    iconBg: 'bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-900/60',
    iconColor: 'text-purple-600',
    baseMilestones: [1, 10, 50],
  },
];

export const GAME_ACHIEVEMENT_SPECS: Array<{
  id: string;
  winKey: 'wtp' | 'hangmon' | 'identicry' | 'biologist';
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  iconColor: string;
}> = [
  {
    id: 'game_wtp',
    winKey: 'wtp',
    title: 'Silhouette Master',
    description: 'Identify species instantly from their iconic battle silhouettes.',
    icon: HelpCircle,
    iconBg: 'bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-900/60',
    iconColor: 'text-purple-600',
  },
  {
    id: 'game_hangmon',
    winKey: 'hangmon',
    title: 'Nominal Sleuth',
    description: 'Deduce hidden Pokémon names letter-by-letter before running out of attempts.',
    icon: BookMarked,
    iconBg: 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-900/60',
    iconColor: 'text-blue-600',
  },
  {
    id: 'game_identicry',
    winKey: 'identicry',
    title: 'Sound Hunter',
    description: 'Discern Pokémon species solely from their genuine audio cries.',
    icon: Volume2,
    iconBg: 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-900/60',
    iconColor: 'text-amber-600',
  },
  {
    id: 'game_biologist',
    winKey: 'biologist',
    title: 'Field Biologist',
    description: 'Answer scientific Pokédex biology and lore queries without mistake.',
    icon: Zap,
    iconBg: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/60',
    iconColor: 'text-emerald-600',
  },
];

export const GAME_MILESTONES = [1, 5, 10, 25, 50, 100];
export const DEX_SCHOLAR_MILESTONES = [1, 10, 25, 50, 100, 200, 500, 750, 1000, 1025];

export const ACHIEVEMENT_GROUPS_META = [
  { id: 'dex', label: 'Dex Completion', desc: 'National encyclopaedia collection milestones' },
  { id: 'region', label: 'Region Completion', desc: 'Canonical regional territory Pokédex progress' },
  { id: 'type', label: 'Type Completion', desc: 'Elemental typing affinity and species coverage' },
  { id: 'games', label: 'Game Competence', desc: 'Minigame victories and recall skill mastery' },
] as const;

export const ACHIEVEMENT_FILTER_TABS: ReadonlyArray<{ id: AchievementFilter; label: string }> = [
  { id: 'all', label: 'All Groups' },
  { id: 'dex', label: 'Dex Completion' },
  { id: 'region', label: 'Region Completion' },
  { id: 'type', label: 'Type Completion' },
  { id: 'games', label: 'Game Competence' },
];
