import { Moon, Sun } from 'lucide-react';
import { FeatureFlags } from '@/types/game';

export const ADMIN_THEME_OPTIONS = [
  ['light', 'Light mode', 'Bright, standard console appearance', Sun],
  ['dark', 'Night mode', 'Low-light appearance for the Admin Console', Moon],
] as const;

export const FEATURE_FLAG_ITEMS: Array<{
  key: keyof FeatureFlags;
  label: string;
  desc: string;
}> = [
  { key: 'enableWhosThatPokemon', label: "Who's That Pokémon Challenge", desc: 'Silhouette reveal minigame' },
  { key: 'enableHangmon', label: 'Hangmon Letter Deduction', desc: 'Letter-by-letter spelling challenge' },
  { key: 'enableIdenticry', label: 'Identicry Audio Quiz', desc: 'Authentic 8-bit & synthesized sound cries' },
  { key: 'enablePokedlePreview', label: 'Pokédle Game Preview', desc: 'Wordle-style multi-criteria matrix' },
  { key: 'enableAudioCries', label: 'Audio Cries Playback', desc: 'Enable speaker button in detail dialogs' },
  { key: 'enableConfetti', label: 'Celebration Confetti', desc: 'Particle burst upon successful registration' },
];

export const POKEMON_FETCH_MODES = [
  ['undiscovered', 'Undiscovered only', 'Prioritize species missing from each trainer’s Pokédex.'],
  ['all', 'All Pokémon', 'Allow every species in the configured generation pool.'],
] as const;

