import React, { useState, useMemo } from 'react';
import {
  Trophy,
  Award,
  BookOpen,
  MapPin,
  Flame,
  Gamepad2,
  Lock,
  Search,
  CheckCircle2,
  Sparkles,
  HelpCircle,
  BookMarked,
  Volume2,
  Zap,
  Skull,
  Droplets,
  Leaf,
  Eye,
  Ghost,
  ShieldAlert,
  CircleDot,
  Snowflake,
  Swords,
  Mountain,
  Wind,
  Bug,
  Gem,
  Shield,
  Moon,
} from 'lucide-react';
import { usePokedex } from '../../context/PokedexContext';
import { useAuth } from '../../context/AuthContext';
import { PokemonType } from '../../types/pokemon';

interface AchievementGroup {
  id: string;
  category: 'dex' | 'region' | 'type' | 'games';
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  iconColor: string;
  milestones: number[];
  currentVal: number;
}

const TYPE_SPECIES_TOTALS: Record<PokemonType, number> = {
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

const buildTypeMilestones = (total: number): number[] =>
  [1, 10, 25, 50, 100].filter((m) => m < total).concat(total);

const TYPE_ACHIEVEMENT_SPECS: Array<{
  id: string;
  type: PokemonType;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  iconColor: string;
}> = [
  {
    id: 'type_normal',
    type: 'normal',
    title: 'Everyday Specialist (Normal)',
    description: 'Catalog versatile and adaptable Normal-type Pokémon across all regions.',
    icon: CircleDot,
    iconBg: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700',
    iconColor: 'text-slate-600',
  },
  {
    id: 'type_pyromancer',
    type: 'fire',
    title: 'Flame Keeper (Fire)',
    description: 'Register blazing and fiery Fire-type Pokémon across all regions.',
    icon: Flame,
    iconBg: 'bg-orange-50 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 border-orange-200 dark:border-orange-900/60',
    iconColor: 'text-orange-600',
  },
  {
    id: 'type_hydromancer',
    type: 'water',
    title: 'Ocean Master (Water)',
    description: 'Catalog aquatic and marine Water-type Pokémon across all regions.',
    icon: Droplets,
    iconBg: 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-900/60',
    iconColor: 'text-blue-600',
  },
  {
    id: 'type_botanist',
    type: 'grass',
    title: 'Forest Guardian (Grass)',
    description: 'Register nature-attuned Grass-type Pokémon across all regions.',
    icon: Leaf,
    iconBg: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/60',
    iconColor: 'text-emerald-600',
  },
  {
    id: 'type_electromancer',
    type: 'electric',
    title: 'Thunder Lord (Electric)',
    description: 'Harness high-voltage Electric-type Pokémon across all regions.',
    icon: Zap,
    iconBg: 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-900/60',
    iconColor: 'text-amber-600',
  },
  {
    id: 'type_ice',
    type: 'ice',
    title: 'Glacier Warden (Ice)',
    description: 'Document frostbound and crystalline Ice-type Pokémon across all regions.',
    icon: Snowflake,
    iconBg: 'bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400 border-cyan-200 dark:border-cyan-900/60',
    iconColor: 'text-cyan-600',
  },
  {
    id: 'type_fighting',
    type: 'fighting',
    title: 'Martial Champion (Fighting)',
    description: 'Register disciplined and powerhouse Fighting-type Pokémon across all regions.',
    icon: Swords,
    iconBg: 'bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-400 border-red-200 dark:border-red-900/60',
    iconColor: 'text-red-700',
  },
  {
    id: 'type_toxicologist',
    type: 'poison',
    title: 'Expert Toxicologist (Poison)',
    description: 'Document venomous and hazardous Poison-type Pokémon across all regions.',
    icon: Skull,
    iconBg: 'bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-900/60',
    iconColor: 'text-purple-600',
  },
  {
    id: 'type_ground',
    type: 'ground',
    title: 'Terra Surveyor (Ground)',
    description: 'Catalog seismic and subterranean Ground-type Pokémon across all regions.',
    icon: Mountain,
    iconBg: 'bg-yellow-50 dark:bg-yellow-950/60 text-yellow-700 dark:text-yellow-400 border-yellow-200 dark:border-yellow-900/60',
    iconColor: 'text-yellow-700',
  },
  {
    id: 'type_flying',
    type: 'flying',
    title: 'Skyward Ace (Flying)',
    description: 'Register soaring aerial and wind-borne Flying-type Pokémon across all regions.',
    icon: Wind,
    iconBg: 'bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 border-sky-200 dark:border-sky-900/60',
    iconColor: 'text-sky-600',
  },
  {
    id: 'type_psychic',
    type: 'psychic',
    title: 'Mind Seer (Psychic)',
    description: 'Document telekinetic Psychic-type Pokémon across all regions.',
    icon: Eye,
    iconBg: 'bg-pink-50 dark:bg-pink-950/60 text-pink-600 dark:text-pink-400 border-pink-200 dark:border-pink-900/60',
    iconColor: 'text-pink-600',
  },
  {
    id: 'type_bug',
    type: 'bug',
    title: 'Entomology Scholar (Bug)',
    description: 'Catalog forest-dwelling and chitinous Bug-type Pokémon across all regions.',
    icon: Bug,
    iconBg: 'bg-lime-50 dark:bg-lime-950/60 text-lime-600 dark:text-lime-400 border-lime-200 dark:border-lime-900/60',
    iconColor: 'text-lime-600',
  },
  {
    id: 'type_rock',
    type: 'rock',
    title: 'Fossil Excavator (Rock)',
    description: 'Document ancient stone and mineral Rock-type Pokémon across all regions.',
    icon: Gem,
    iconBg: 'bg-stone-100 dark:bg-stone-800/80 text-stone-600 dark:text-stone-300 border-stone-300 dark:border-stone-700',
    iconColor: 'text-stone-600',
  },
  {
    id: 'type_ghost',
    type: 'ghost',
    title: 'Spectral Whisperer (Ghost)',
    description: 'Capture mysterious and ethereal Ghost-type Pokémon in your ledger.',
    icon: Ghost,
    iconBg: 'bg-violet-50 dark:bg-violet-950/60 text-violet-600 dark:text-violet-400 border-violet-200 dark:border-violet-900/60',
    iconColor: 'text-violet-600',
  },
  {
    id: 'type_dragon',
    type: 'dragon',
    title: 'Dragon Tamer (Dragon)',
    description: 'Catalog mythical and draconic Dragon-type Pokémon across all regions.',
    icon: ShieldAlert,
    iconBg: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-900/60',
    iconColor: 'text-indigo-600',
  },
  {
    id: 'type_steel',
    type: 'steel',
    title: 'Ironclad Forger (Steel)',
    description: 'Register armored and alloy-clad Steel-type Pokémon across all regions.',
    icon: Shield,
    iconBg: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700',
    iconColor: 'text-slate-600',
  },
  {
    id: 'type_fairy',
    type: 'fairy',
    title: 'Fey Enchanter (Fairy)',
    description: 'Document radiant and whimsical Fairy-type Pokémon across all regions.',
    icon: Sparkles,
    iconBg: 'bg-rose-50 dark:bg-rose-950/60 text-rose-500 dark:text-rose-400 border-rose-200 dark:border-rose-900/60',
    iconColor: 'text-rose-500',
  },
  {
    id: 'type_dark',
    type: 'dark',
    title: 'Umbral Tactician (Dark)',
    description: 'Catalog elusive and nocturnal Dark-type Pokémon across all regions.',
    icon: Moon,
    iconBg: 'bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 border-zinc-300 dark:border-zinc-700',
    iconColor: 'text-zinc-700',
  },
];

export const AchievementsPage: React.FC = () => {
  const { stats, allPokemon, unlockedIds } = usePokedex();
  const { currentUser } = useAuth();

  const [search, setSearch] = useState('');
  const [selectedGroupFilter, setSelectedGroupFilter] = useState<'all' | 'dex' | 'region' | 'type' | 'games'>('all');

  // Compute unlocked counts per elemental type from hydrated registered species
  const unlockedByType = useMemo(() => {
    const unlockedSet = new Set(unlockedIds);
    const counts: Partial<Record<PokemonType, number>> = {};

    allPokemon.forEach((p) => {
      if (!unlockedSet.has(p.id)) return;
      p.types.forEach((t) => {
        counts[t] = (counts[t] || 0) + 1;
      });
    });

    return counts;
  }, [allPokemon, unlockedIds]);

  const gameWins = useMemo(() => {
    const rawStats = (currentUser as any)?.stats || {};
    return {
      wtp: rawStats.wtpWins ?? 0,
      hangmon: rawStats.hangmonWins ?? 0,
      identicry: rawStats.identicryWins ?? 0,
      biologist: rawStats.biologistWins ?? 0,
    };
  }, [currentUser]);

  // 1. Grouped Achievements Data
  const ALL_ACHIEVEMENTS: AchievementGroup[] = useMemo(() => {
    const kantoTotal = stats.byGeneration[1]?.total || 151;
    const johtoTotal = stats.byGeneration[2]?.total || 100;
    const hoennTotal = stats.byGeneration[3]?.total || 135;
    const sinnohTotal = stats.byGeneration[4]?.total || 107;
    const unovaTotal = stats.byGeneration[5]?.total || 156;
    const kalosTotal = stats.byGeneration[6]?.total || 72;
    const alolaTotal = stats.byGeneration[7]?.total || 88;
    const galarTotal = stats.byGeneration[8]?.total || 96;
    const paldeaTotal = stats.byGeneration[9]?.total || 120;

    return [
      // --- 1. DEX COMPLETION ---
      {
        id: 'dex_grand_scholar',
        category: 'dex',
        title: 'Grand Pokédex Scholar',
        description: 'Catalog species to complete your worldwide Pokédex encyclopaedia.',
        icon: BookOpen,
        iconBg: 'bg-red-50 dark:bg-red-950/60 text-red-600 dark:text-red-400 border-red-200 dark:border-red-900/60',
        iconColor: 'text-red-600',
        milestones: [1, 10, 25, 50, 100, 200, 500, 750, 1000, 1025],
        currentVal: stats.totalUnlocked,
      },

      // --- 2. REGION COMPLETION ---
      {
        id: 'region_kanto',
        category: 'region',
        title: 'Kanto Region Pioneer',
        description: 'Catalog native species from the Kanto Region (Gen 1).',
        icon: MapPin,
        iconBg: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/60',
        iconColor: 'text-emerald-600',
        milestones: [1, 10, 50, 100, kantoTotal],
        currentVal: stats.byGeneration[1]?.unlocked || 0,
      },
      {
        id: 'region_johto',
        category: 'region',
        title: 'Johto Region Explorer',
        description: 'Catalog native species from the Johto Region (Gen 2).',
        icon: MapPin,
        iconBg: 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-900/60',
        iconColor: 'text-amber-600',
        milestones: [1, 10, 50, johtoTotal],
        currentVal: stats.byGeneration[2]?.unlocked || 0,
      },
      {
        id: 'region_hoenn',
        category: 'region',
        title: 'Hoenn Region Voyager',
        description: 'Catalog native species from the Hoenn Region (Gen 3).',
        icon: MapPin,
        iconBg: 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-900/60',
        iconColor: 'text-blue-600',
        milestones: [1, 10, 50, 100, hoennTotal],
        currentVal: stats.byGeneration[3]?.unlocked || 0,
      },
      {
        id: 'region_sinnoh',
        category: 'region',
        title: 'Sinnoh Region Mountaineer',
        description: 'Catalog native species from the Sinnoh Region (Gen 4).',
        icon: MapPin,
        iconBg: 'bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400 border-cyan-200 dark:border-cyan-900/60',
        iconColor: 'text-cyan-600',
        milestones: [1, 10, 50, sinnohTotal],
        currentVal: stats.byGeneration[4]?.unlocked || 0,
      },
      {
        id: 'region_unova',
        category: 'region',
        title: 'Unova Region Metropolitan',
        description: 'Catalog native species from the Unova Region (Gen 5).',
        icon: MapPin,
        iconBg: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700',
        iconColor: 'text-slate-600',
        milestones: [1, 10, 50, 100, unovaTotal],
        currentVal: stats.byGeneration[5]?.unlocked || 0,
      },
      {
        id: 'region_kalos',
        category: 'region',
        title: 'Kalos Region Aristocrat',
        description: 'Catalog native species from the Kalos Region (Gen 6).',
        icon: MapPin,
        iconBg: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-900/60',
        iconColor: 'text-indigo-600',
        milestones: [1, 10, 50, kalosTotal],
        currentVal: stats.byGeneration[6]?.unlocked || 0,
      },
      {
        id: 'region_alola',
        category: 'region',
        title: 'Alola Island Navigator',
        description: 'Catalog native species from the Alola Region (Gen 7).',
        icon: MapPin,
        iconBg: 'bg-orange-50 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 border-orange-200 dark:border-orange-900/60',
        iconColor: 'text-orange-600',
        milestones: [1, 10, 50, alolaTotal],
        currentVal: stats.byGeneration[7]?.unlocked || 0,
      },
      {
        id: 'region_galar',
        category: 'region',
        title: 'Galar Crown Champion',
        description: 'Catalog native species from the Galar Region (Gen 8).',
        icon: MapPin,
        iconBg: 'bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 border-sky-200 dark:border-sky-900/60',
        iconColor: 'text-sky-600',
        milestones: [1, 10, 50, galarTotal],
        currentVal: stats.byGeneration[8]?.unlocked || 0,
      },
      {
        id: 'region_paldea',
        category: 'region',
        title: 'Paldea Terastal Pioneer',
        description: 'Catalog native species from the Paldea Region (Gen 9).',
        icon: MapPin,
        iconBg: 'bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-900/60',
        iconColor: 'text-purple-600',
        milestones: [1, 10, 50, paldeaTotal],
        currentVal: stats.byGeneration[9]?.unlocked || 0,
      },

      // --- 3. TYPE COMPLETION (All 18 Canonical Pokémon Types) ---
      ...TYPE_ACHIEVEMENT_SPECS.map((spec) => ({
        id: spec.id,
        category: 'type' as const,
        title: spec.title,
        description: spec.description,
        icon: spec.icon,
        iconBg: spec.iconBg,
        iconColor: spec.iconColor,
        milestones: buildTypeMilestones(TYPE_SPECIES_TOTALS[spec.type]),
        currentVal: unlockedByType[spec.type] || 0,
      })),

      // --- 4. GAME COMPETENCE ---
      {
        id: 'game_wtp',
        category: 'games',
        title: "Who's That Pokémon Champion",
        description: 'Identify species instantly from their iconic battle silhouettes.',
        icon: HelpCircle,
        iconBg: 'bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-900/60',
        iconColor: 'text-purple-600',
        milestones: [1, 5, 10, 25, 50, 100],
        currentVal: gameWins.wtp,
      },
      {
        id: 'game_hangmon',
        category: 'games',
        title: 'Hangmon Word Sleuth',
        description: 'Deduce hidden Pokémon names letter-by-letter before running out of attempts.',
        icon: BookMarked,
        iconBg: 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-900/60',
        iconColor: 'text-blue-600',
        milestones: [1, 5, 10, 25, 50, 100],
        currentVal: gameWins.hangmon,
      },
      {
        id: 'game_identicry',
        category: 'games',
        title: 'Identicry Sound Hunter',
        description: 'Discern Pokémon species solely from their genuine audio cries.',
        icon: Volume2,
        iconBg: 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-900/60',
        iconColor: 'text-amber-600',
        milestones: [1, 5, 10, 25, 50, 100],
        currentVal: gameWins.identicry,
      },
      {
        id: 'game_biologist',
        category: 'games',
        title: 'Biolo-gist Field Specialist',
        description: 'Answer scientific Pokédex biology and lore queries without mistake.',
        icon: Zap,
        iconBg: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/60',
        iconColor: 'text-emerald-600',
        milestones: [1, 5, 10, 25, 50, 100],
        currentVal: gameWins.biologist,
      },
    ];
  }, [stats, unlockedByType, gameWins]);

  // Compute completed / in-progress metadata for each achievement
  const evaluatedAchievements = useMemo(() => {
    return ALL_ACHIEVEMENTS.map((ach) => {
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
              Math.round(((ach.currentVal - prevMilestone) / (nextMilestone - prevMilestone)) * 100)
            )
          );

      return {
        ...ach,
        completedMilestonesCount,
        isCompleted,
        nextMilestone,
        progressPercent,
      };
    });
  }, [ALL_ACHIEVEMENTS]);

  // Filtered by Search & Group
  const filteredList = useMemo(() => {
    return evaluatedAchievements.filter((ach) => {
      if (selectedGroupFilter !== 'all' && ach.category !== selectedGroupFilter) {
        return false;
      }
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          ach.title.toLowerCase().includes(q) ||
          ach.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [evaluatedAchievements, selectedGroupFilter, search]);

  // Grouping for render
  const groups = [
    { id: 'dex', label: 'Dex Completion', desc: 'National encyclopaedia collection milestones' },
    { id: 'region', label: 'Region Completion', desc: 'Canonical regional territory Pokédex progress' },
    { id: 'type', label: 'Type Completion', desc: 'Elemental typing affinity and species coverage' },
    { id: 'games', label: 'Game Competence', desc: 'Minigame victories and recall skill mastery' },
  ] as const;

  const totalCompletedCount = evaluatedAchievements.filter((a) => a.isCompleted).length;

  return (
    <div className="space-y-7 sm:space-y-8 pb-6 w-full">
      {/* Header */}
      <div className="space-y-2 pb-1">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-display tracking-tight flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-500 flex items-center justify-center text-white shrink-0 shadow-xs shadow-amber-500/20">
            <Trophy className="w-5 h-5" />
          </div>
          <span>Achievements</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-3xl leading-relaxed">
          Track milestones across Pokédex completion, regional cataloging, elemental typing diversity, and minigame competency.
        </p>
      </div>

      {/* Progress Overview Summary */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        <div className="p-2.5 min-[380px]:p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-0.5 sm:space-y-1">
          <span className="text-slate-400 dark:text-slate-500 text-[9px] min-[360px]:text-[10px] sm:text-xs font-semibold block uppercase tracking-wider truncate">
            Total Accolades
          </span>
          <div className="text-lg min-[360px]:text-xl sm:text-2xl md:text-3xl font-black text-slate-900 dark:text-white font-display leading-tight">
            {evaluatedAchievements.length}{' '}
            <span className="text-[10px] sm:text-xs text-slate-400 dark:text-slate-500 font-normal hidden min-[440px]:inline">
              Challenges
            </span>
          </div>
        </div>

        <div className="p-2.5 min-[380px]:p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-0.5 sm:space-y-1">
          <span className="text-slate-400 dark:text-slate-500 text-[9px] min-[360px]:text-[10px] sm:text-xs font-semibold block uppercase tracking-wider truncate">
            Mastered
          </span>
          <div className="text-lg min-[360px]:text-xl sm:text-2xl md:text-3xl font-black text-emerald-600 dark:text-emerald-400 font-display leading-tight">
            {totalCompletedCount}{' '}
            <span className="text-[10px] sm:text-xs text-slate-400 dark:text-slate-500 font-normal">
              / {evaluatedAchievements.length}
            </span>
          </div>
        </div>

        <div className="p-2.5 min-[380px]:p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-0.5 sm:space-y-1">
          <span className="text-slate-400 dark:text-slate-500 text-[9px] min-[360px]:text-[10px] sm:text-xs font-semibold block uppercase tracking-wider truncate">
            Completion Rate
          </span>
          <div className="text-lg min-[360px]:text-xl sm:text-2xl md:text-3xl font-black text-amber-500 dark:text-amber-400 font-display leading-tight">
            {Math.round((totalCompletedCount / evaluatedAchievements.length) * 100)}%
          </div>
        </div>
      </div>

      {/* Page Toolbox / Filters */}
      <div className="bg-white dark:bg-slate-900 p-2.5 sm:p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search achievements..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-hidden focus:border-amber-400 focus:bg-white dark:focus:bg-slate-800 transition-all"
          />
        </div>

        <div className="flex items-center gap-1.5 flex-nowrap overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden w-full sm:w-auto pb-0.5">
          {[
            { id: 'all', label: 'All Groups' },
            { id: 'dex', label: 'Dex Completion' },
            { id: 'region', label: 'Region Completion' },
            { id: 'type', label: 'Type Completion' },
            { id: 'games', label: 'Game Competence' },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setSelectedGroupFilter(f.id as any)}
              className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                selectedGroupFilter === f.id
                  ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 shadow-2xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grouped Achievement Sections */}
      <div className="space-y-6 sm:space-y-8">
        {groups
          .filter((g) => selectedGroupFilter === 'all' || selectedGroupFilter === g.id)
          .map((group) => {
            const groupAchievements = filteredList.filter((a) => a.category === group.id);
            if (groupAchievements.length === 0) return null;

            return (
              <div key={group.id} className="space-y-3 sm:space-y-3.5">
                <div className="pb-1 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">
                      {group.label}
                    </h2>
                    <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                      {group.desc}
                    </p>
                  </div>
                  <span className="text-[11px] sm:text-xs font-mono font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg sm:rounded-xl shrink-0">
                    {groupAchievements.filter((a) => a.isCompleted).length} / {groupAchievements.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:gap-3">
                  {groupAchievements.map((ach) => {
                    const Icon = ach.icon;
                    return (
                      <div
                        key={ach.id}
                        className={`p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl border transition-all duration-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 sm:gap-4 ${
                          ach.isCompleted
                            ? 'bg-gradient-to-r from-emerald-50/40 via-white to-amber-50/30 dark:from-emerald-950/20 dark:via-slate-900 dark:to-amber-950/20 border-emerald-200/80 dark:border-emerald-800/60 shadow-xs'
                            : 'bg-white dark:bg-slate-900 border-slate-200/90 dark:border-slate-800 shadow-2xs hover:shadow-xs'
                        }`}
                      >
                        {/* Left: Icon and Details */}
                        <div className="flex items-start gap-3 sm:gap-4 min-w-0 flex-1">
                          <div
                            className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 border ${ach.iconBg}`}
                          >
                            <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                          </div>

                          <div className="space-y-1 min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                              <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                                {ach.title}
                              </h3>
                              {ach.isCompleted && (
                                <span className="inline-flex items-center gap-1 px-1.5 py-0.2 rounded-md bg-emerald-100 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 text-[9px] sm:text-[10px] font-bold">
                                  <CheckCircle2 className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-600 dark:text-emerald-400" />
                                  <span>Completed</span>
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-xl">
                              {ach.description}
                            </p>

                            {/* Milestones chips */}
                            <div className="flex items-center gap-1 sm:gap-1.5 pt-0.5 sm:pt-1 flex-wrap">
                              {ach.milestones.map((m) => {
                                const reached = ach.currentVal >= m;
                                return (
                                  <span
                                    key={m}
                                    className={`px-1.5 sm:px-2 py-0.5 rounded-md sm:rounded-lg text-[9px] sm:text-[10px] font-mono font-bold border transition-colors ${
                                      reached
                                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800/60'
                                        : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 border-slate-200 dark:border-slate-700'
                                    }`}
                                  >
                                    {m === ach.milestones[ach.milestones.length - 1] && m > 100 ? `${m} (All)` : m}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        </div>

                        {/* Right: Progress bar & Count */}
                        <div className="w-full md:w-56 space-y-1.5 shrink-0 pt-2.5 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-slate-800">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-slate-500 dark:text-slate-400 text-[10px] sm:text-[11px]">
                              {ach.isCompleted ? (
                                <span className="text-emerald-600 dark:text-emerald-400 font-bold">Mastered</span>
                              ) : (
                                <span>Next: {ach.nextMilestone}</span>
                              )}
                            </span>
                            <span className="font-mono font-bold text-slate-800 dark:text-slate-200 text-[10px] sm:text-[11px]">
                              {ach.currentVal} / {ach.nextMilestone}
                            </span>
                          </div>

                          <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 sm:h-2 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${
                                ach.isCompleted ? 'bg-emerald-600 dark:bg-emerald-500' : 'bg-red-500'
                              }`}
                              style={{ width: `${ach.progressPercent}%` }}
                            />
                          </div>

                          <span className="text-[9px] sm:text-[10px] text-slate-400 dark:text-slate-500 font-mono text-right block">
                            {ach.isCompleted
                              ? 'All Milestones Reached'
                              : `${Math.max(0, ach.nextMilestone - ach.currentVal)} remaining`}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default AchievementsPage;
