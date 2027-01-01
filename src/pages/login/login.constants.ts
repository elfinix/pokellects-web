import { DEMO_CREDENTIALS } from '@/services/mockdata';

export interface DemoUser {
  id: string;
  username: string;
  name: string;
  role: string;
  password: string;
}

export const DEMO_USERS: DemoUser[] = [
  {
    id: 'ash',
    username: DEMO_CREDENTIALS.player.username,
    name: 'Ash Ketchum',
    role: 'Player',
    password: DEMO_CREDENTIALS.player.password,
  },
  {
    id: 'oak',
    username: DEMO_CREDENTIALS.admin.username,
    name: 'Prof. Oak',
    role: 'Admin',
    password: DEMO_CREDENTIALS.admin.password,
  },
];

export interface MysteryPokemonItem {
  id: number;
  name: string;
  speciesLabel: string;
  bgGlow: string;
  spriteUrl: string;
}

export const MYSTERY_POKEMON: MysteryPokemonItem[] = [
  {
    id: 6,
    name: 'Charizard',
    speciesLabel: '#0006 • Fire / Flying',
    bgGlow: 'from-orange-500/25 via-red-500/15 to-transparent',
    spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png',
  },
  {
    id: 25,
    name: 'Pikachu',
    speciesLabel: '#0025 • Electric',
    bgGlow: 'from-amber-400/25 via-yellow-500/15 to-transparent',
    spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png',
  },
  {
    id: 143,
    name: 'Snorlax',
    speciesLabel: '#0143 • Normal',
    bgGlow: 'from-sky-400/25 via-teal-500/15 to-transparent',
    spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/143.png',
  },
  {
    id: 150,
    name: 'Mewtwo',
    speciesLabel: '#0150 • Psychic',
    bgGlow: 'from-purple-500/25 via-pink-500/15 to-transparent',
    spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/150.png',
  },
  {
    id: 249,
    name: 'Lugia',
    speciesLabel: '#0249 • Psychic / Flying',
    bgGlow: 'from-blue-500/25 via-indigo-500/15 to-transparent',
    spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/249.png',
  },
  {
    id: 384,
    name: 'Rayquaza',
    speciesLabel: '#0384 • Dragon / Flying',
    bgGlow: 'from-emerald-500/25 via-teal-500/15 to-transparent',
    spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/384.png',
  },
  {
    id: 448,
    name: 'Lucario',
    speciesLabel: '#0448 • Fighting / Steel',
    bgGlow: 'from-cyan-500/25 via-blue-500/15 to-transparent',
    spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/448.png',
  },
  {
    id: 658,
    name: 'Greninja',
    speciesLabel: '#0658 • Water / Dark',
    bgGlow: 'from-indigo-500/25 via-violet-500/15 to-transparent',
    spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/658.png',
  },
];

