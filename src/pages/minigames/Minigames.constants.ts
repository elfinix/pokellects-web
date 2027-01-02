import React from 'react';
import { Eye, Grid3X3, LayoutGrid, Rows3, ScrollText, Type, Volume2 } from 'lucide-react';
import { ArenaGameType } from '@/types/game';

export interface GameCustomTheme {
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  badgeBg: string;
  badgeText: string;
  cardBorder: string;
  cardBgGradient: string;
  iconBg: string;
  iconColor: string;
  buttonGradient: string;
  rules: string[];
  specs: string[];
}

export const MINIGAMES_COPY = {
  title: 'Minigames',
  subtitle: 'Win challenges to register undiscovered Pokémon into your Pokédex.',
  victoriesLabel: 'Victories',
  playedLabel: 'Played',
  searchPlaceholder: 'Search minigames...',
  emptyTitle: 'No minigames found',
  emptySubtitle: 'Try adjusting your search keywords.',
  clearSearchButton: 'Clear Search',
  briefing: {
    howToPlay: 'How to Play',
    rewardBanner: 'Victories register the Pokémon into your Pokédex!',
    cancelButton: 'Cancel',
    launchButton: 'Launch Challenge',
  },
  headerBar: {
    backTitle: 'Back to Minigames',
    streakSuffix: ' Streak',
  },
  launchCards: {
    inDevBadge: 'In Dev',
    mechanicsInDev: 'Mode mechanics in development',
    rewardHighlight: '+1 Pokédex Entry',
    rewardSuffix: ' on win',
    rewardFull: '+1 Pokédex Entry on win',
    devCooking: 'Dev is cooking',
    winsPrefix: 'Wins: ',
    playChallenge: 'Play Challenge',
    inDevelopment: 'In Development',
  },
  guessDock: {
    defaultSkipTitle: 'Skip this Pokémon',
    skipButton: 'Skip',
    guessButton: 'Guess',
    triedLabel: 'Tried:',
  },
  revealedDock: {
    viewDexButton: 'View Dex',
    nextPokemonButton: 'Next Pokémon',
  },
} as const;

export const MINIGAMES_VIEW_OPTIONS = [
  { id: 'grid' as const, label: 'Grid', ariaLabel: 'Grid view', icon: LayoutGrid },
  { id: 'row' as const, label: 'Row', ariaLabel: 'Row view', icon: Rows3 },
] as const;

export const GAME_THEMES: Record<ArenaGameType, GameCustomTheme> = {
  whos_that_pokemon: {
    icon: Eye,
    accentColor: 'text-purple-500',
    badgeBg: 'bg-purple-50 dark:bg-purple-950/40 border-purple-200/80 dark:border-purple-900/60',
    badgeText: 'text-purple-700 dark:text-purple-300',
    cardBorder:
      'border-purple-200/70 dark:border-purple-900/50 hover:border-purple-400/90 dark:hover:border-purple-500/80',
    cardBgGradient:
      'from-purple-500/8 dark:from-purple-500/15 via-pink-500/4 dark:via-pink-500/8 to-transparent',
    iconBg:
      'bg-purple-100/80 dark:bg-purple-950/60 border-purple-200 dark:border-purple-800 text-purple-600 dark:text-purple-400',
    iconColor: 'text-purple-600 dark:text-purple-400',
    buttonGradient: 'bg-purple-600 hover:bg-purple-700 text-white',
    specs: ['Guessing Game', 'Identification', 'Silhouette Scan'],
    rules: [
      'A mystery silhouette appears on the scanner screen.',
      'Type the exact species name to identify the Pokémon, or skip to another.',
      'Each correct victory registers an undiscovered Pokémon into your Pokédex.',
    ],
  },
  hangmon: {
    icon: Type,
    accentColor: 'text-blue-500',
    badgeBg: 'bg-blue-50 dark:bg-blue-950/40 border-blue-200/80 dark:border-blue-900/60',
    badgeText: 'text-blue-700 dark:text-blue-300',
    cardBorder:
      'border-blue-200/70 dark:border-blue-900/50 hover:border-blue-400/90 dark:hover:border-blue-500/80',
    cardBgGradient:
      'from-blue-500/8 dark:from-blue-500/15 via-cyan-500/4 dark:via-cyan-500/8 to-transparent',
    iconBg:
      'bg-blue-100/80 dark:bg-blue-950/60 border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400',
    iconColor: 'text-blue-600 dark:text-blue-400',
    buttonGradient: 'bg-blue-600 hover:bg-blue-700 text-white',
    specs: ['6 Strikes Max', 'Letter Guesser', 'Clues'],
    rules: [
      'Guess the hidden Pokémon name letter-by-letter before strikes run out.',
      'The Pokémon identity and sprite remain completely concealed throughout the challenge.',
      'Solve the name to capture the Pokémon directly into your collection.',
    ],
  },
  identicry: {
    icon: Volume2,
    accentColor: 'text-amber-500',
    badgeBg: 'bg-amber-50 dark:bg-amber-950/40 border-amber-200/80 dark:border-amber-900/60',
    badgeText: 'text-amber-700 dark:text-amber-300',
    cardBorder:
      'border-amber-200/70 dark:border-amber-900/50 hover:border-amber-400/90 dark:hover:border-amber-500/80',
    cardBgGradient:
      'from-amber-500/8 dark:from-amber-500/15 via-rose-500/4 dark:via-rose-500/8 to-transparent',
    iconBg:
      'bg-amber-100/80 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800 text-amber-600 dark:text-amber-400',
    iconColor: 'text-amber-600 dark:text-amber-400',
    buttonGradient: 'bg-amber-500 hover:bg-amber-600 text-white',
    specs: ['Audio Cry', 'Identification', 'Clues'],
    rules: [
      'Listen to the authentic audio cry of an unknown species without visual previews.',
      'Type the species name based solely on the audio — no multiple choice spoilers.',
      'Replay the cry as many times as needed and lock in your guess for a Pokédex entry.',
    ],
  },
  biologist: {
    icon: ScrollText,
    accentColor: 'text-teal-500',
    badgeBg: 'bg-teal-50 dark:bg-teal-950/40 border-teal-200/80 dark:border-teal-900/60',
    badgeText: 'text-teal-700 dark:text-teal-300',
    cardBorder:
      'border-teal-200/70 dark:border-teal-900/50 hover:border-teal-400/90 dark:hover:border-teal-500/80',
    cardBgGradient:
      'from-teal-500/8 dark:from-teal-500/15 via-emerald-500/4 dark:via-emerald-500/8 to-transparent',
    iconBg:
      'bg-teal-100/80 dark:bg-teal-950/60 border-teal-200 dark:border-teal-800 text-teal-600 dark:text-teal-400',
    iconColor: 'text-teal-600 dark:text-teal-400',
    buttonGradient: 'bg-teal-600 hover:bg-teal-700 text-white',
    specs: ['Bulbapedia', 'Identification', 'Familiarity'],
    rules: [
      'Read authentic physical traits and ecological lore scraped directly from Bulbapedia.',
      'Species names and explicit giveaways are redacted for maximum deduction fun.',
      'Identify the described Pokémon at your own pace, or skip to the next clue.',
    ],
  },
  pokedle: {
    icon: Grid3X3,
    accentColor: 'text-slate-400',
    badgeBg: 'bg-slate-100 dark:bg-slate-800 border-slate-200/80 dark:border-slate-700',
    badgeText: 'text-slate-600 dark:text-slate-400',
    cardBorder: 'border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700',
    cardBgGradient:
      'from-slate-500/5 dark:from-slate-500/10 via-slate-500/2 dark:via-slate-500/5 to-transparent',
    iconBg:
      'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400 dark:text-slate-500',
    iconColor: 'text-slate-400 dark:text-slate-500',
    buttonGradient:
      'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 border border-slate-200/80 dark:border-slate-700 cursor-not-allowed',
    specs: [],
    rules: [
      'Guess the secret Pokémon within 6 attempts.',
      'Receive color-coded feedback on Type, Generation, Height, Weight, and Stage.',
      'Currently in development for the upcoming season.',
    ],
  },
};
