import React from 'react';
import { Activity, GitBranch, Info, Shield } from 'lucide-react';
import { PokemonType } from '@/types/pokemon';

export type ModalTab = 'overview' | 'stats' | 'matchups' | 'evolution';

export interface StatMeta {
  key: string;
  label: string;
  shortLabel: string;
  color: string;
}

export const TAB_ITEMS: { id: ModalTab; label: string; icon: React.ElementType }[] = [
  { id: 'overview', label: 'Overview', icon: Info },
  { id: 'stats', label: 'Base Stats', icon: Activity },
  { id: 'matchups', label: 'Type Matchups', icon: Shield },
  { id: 'evolution', label: 'Evolution', icon: GitBranch },
];

export const AUDIO_SPECTRUM_HEIGHTS = [
  24, 38, 55, 78, 48, 92, 70, 44, 82, 98, 72, 94, 80, 56,
  88, 96, 68, 46, 76, 92, 64, 42, 84, 96, 72, 50, 36, 24,
];

export const REGION_BY_GEN: Record<number, string> = {
  1: 'Kanto',
  2: 'Johto',
  3: 'Hoenn',
  4: 'Sinnoh',
  5: 'Unova',
  6: 'Kalos',
  7: 'Alola',
  8: 'Galar',
  9: 'Paldea',
};

export const TYPE_CHART: Record<PokemonType, Partial<Record<PokemonType, number>>> = {
  normal: { rock: 0.5, ghost: 0, steel: 0.5 },
  fire: { fire: 0.5, water: 0.5, grass: 2, ice: 2, bug: 2, rock: 0.5, dragon: 0.5, steel: 2 },
  water: { fire: 2, water: 0.5, grass: 0.5, ground: 2, rock: 2, dragon: 0.5 },
  grass: { fire: 0.5, water: 2, grass: 0.5, poison: 0.5, ground: 2, flying: 0.5, bug: 0.5, rock: 2, dragon: 0.5, steel: 0.5 },
  electric: { water: 2, electric: 0.5, grass: 0.5, ground: 0, flying: 2, dragon: 0.5 },
  ice: { fire: 0.5, water: 0.5, grass: 2, ice: 0.5, ground: 2, flying: 2, dragon: 2, steel: 0.5 },
  fighting: { normal: 2, ice: 2, poison: 0.5, flying: 0.5, psychic: 0.5, bug: 0.5, rock: 2, ghost: 0, dark: 2, steel: 2, fairy: 0.5 },
  poison: { grass: 2, poison: 0.5, ground: 0.5, rock: 0.5, ghost: 0.5, steel: 0, fairy: 2 },
  ground: { fire: 2, electric: 2, grass: 0.5, poison: 2, flying: 0, bug: 0.5, rock: 2, steel: 2 },
  flying: { electric: 0.5, grass: 2, fighting: 2, bug: 2, rock: 0.5, steel: 0.5 },
  psychic: { fighting: 2, poison: 2, psychic: 0.5, dark: 0, steel: 0.5 },
  bug: { fire: 0.5, grass: 2, fighting: 0.5, poison: 0.5, flying: 0.5, psychic: 2, ghost: 0.5, dark: 2, steel: 0.5, fairy: 0.5 },
  rock: { fire: 2, ice: 2, fighting: 0.5, ground: 0.5, flying: 2, bug: 2, steel: 0.5 },
  ghost: { normal: 0, psychic: 2, ghost: 2, dark: 0.5 },
  dragon: { dragon: 2, steel: 0.5, fairy: 0 },
  steel: { fire: 0.5, water: 0.5, electric: 0.5, ice: 2, rock: 2, steel: 0.5, fairy: 2 },
  fairy: { fire: 0.5, fighting: 2, poison: 0.5, dragon: 2, dark: 2, steel: 0.5 },
  dark: { fighting: 0.5, psychic: 2, ghost: 2, dark: 0.5, fairy: 0.5 },
};

export const STAT_CONFIG: Record<string, StatMeta> = {
  hp: { key: 'hp', label: 'HP', shortLabel: 'HP', color: '#10b981' },
  attack: { key: 'attack', label: 'Attack', shortLabel: 'ATK', color: '#f97316' },
  defense: { key: 'defense', label: 'Defense', shortLabel: 'DEF', color: '#eab308' },
  'special-attack': { key: 'special-attack', label: 'Sp. Atk', shortLabel: 'SPA', color: '#06b6d4' },
  'special-defense': { key: 'special-defense', label: 'Sp. Def', shortLabel: 'SPD', color: '#6366f1' },
  speed: { key: 'speed', label: 'Speed', shortLabel: 'SPE', color: '#ec4899' },
};

export const STAT_ORDER = ['hp', 'attack', 'defense', 'special-attack', 'special-defense', 'speed'];
export const RADAR_STAT_ORDER = ['hp', 'attack', 'defense', 'speed', 'special-defense', 'special-attack'];

