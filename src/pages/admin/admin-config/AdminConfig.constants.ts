import { Moon, Sun } from 'lucide-react';
import { FeatureFlags } from '@/types/game';

export const ADMIN_CONFIG_COPY = {
  heading: 'Minigames Configuration',
  subheading: 'Configure each game’s difficulty cues, visual presentation, and Pokémon selection pool.',
  resetDefaultsButton: 'Reset Defaults',
  saveChangesButton: 'Save Changes',
  resetConfirmMessage: 'Reset all minigame rules and feature flags to factory defaults?',
  savedNotice: 'System configurations successfully updated and saved.',
  resetNotice: 'Restored factory default configurations and reset feature flags.',
  displaySection: {
    heading: 'Display Configuration',
    subtitle:
      'Set the appearance used throughout the Admin Console. This does not change players’ personal display preferences.',
  },
  generationsSection: {
    heading: 'Enabled Pokémon Generations (Minigame Pool)',
    activeSuffix: ' of 9 Active',
    genPrefix: 'Gen ',
  },
  featureFlagsSection: {
    heading: 'Runtime Feature Flags',
  },
  rulesSection: {
    heading: 'Minigames Configuration',
    notice: 'Changes are applied to new rounds after you save.',
    wtpTitle: "Who's That Pokémon?",
    imageSizeLabel: 'Image size',
    hintsLabel: 'Hints',
    wtpHintsDesc: 'Show generation and type cues beside the silhouette.',
    hangmonTitle: 'Hangmon',
    maxStrikesLabel: 'Max strikes',
    hangmonHintsDesc: 'Show generation and unique-letter cues.',
    identicryTitle: 'Identicry',
    identicryHintsDesc: 'Show first letter, length, generation, and types.',
    biologistTitle: 'Biolo-gist',
    biologistHintsDesc: 'Show generation and type cues with the excerpt.',
    globalFetchLabel: 'Global Pokémon fetch',
  },
} as const;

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
