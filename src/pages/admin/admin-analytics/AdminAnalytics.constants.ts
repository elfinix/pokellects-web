export const ADMIN_ANALYTICS_COPY = {
  heading: 'System Analytics & Ecosystem Insights',
  subheading:
    'Aggregated discovery rates across all 9 Pokémon generations, minigame performance curves, and player registration dynamics.',
  kpi: {
    activeTrainers: 'Active trainers',
    activeTrainersDetail: 'with a personal Pokédex',
    uniqueSpecies: 'Unique species',
    uniqueSpeciesDetail: 'found across all trainers',
    minigameSessions: 'Minigame sessions',
    minigameSessionsDetail: 'recorded game attempts',
    minigameWinRate: 'Minigame win rate',
    minigameWinRateDetail: 'all games combined',
  },
  channels: {
    heading: 'Registration Channel Distribution',
    totalEntriesSuffix: ' total entries',
  },
  coverage: {
    heading: 'Regional Pokédex Coverage (Gens 1–9)',
    registeredSuffix: ' species registered',
    genPrefix: 'Gen ',
    uniqueUnlockedSuffix: ' unique species unlocked',
    totalSuffix: ' total',
  },
  leaderboard: {
    efficiencyHeading: 'Minigame Efficiency Matrix',
    playedConnector: ' played · ',
    victoriesSuffix: ' victories',
    winRateSuffix: '% Win Rate',
    avgDurationPrefix: '~',
    avgDurationSuffix: 's avg duration',
    leaderboardHeading: 'Trainer Dex Leaderboard',
    dexSuffix: ' Dex',
    minigameWinsSuffix: ' minigame wins',
  },
} as const;

export const DISCOVERY_CHANNEL_LABELS: Record<string, { label: string; color: string }> = {
  whos_that_pokemon: { label: "Who's That Pokémon", color: 'bg-purple-500' },
  hangmon: { label: 'Hangmon Deduction', color: 'bg-blue-500' },
  identicry: { label: 'Identicry Audio', color: 'bg-amber-500' },
  biologist: { label: 'Biolo-gist', color: 'bg-teal-500' },
  manual_dex_input: { label: 'Manual Dex Scan', color: 'bg-indigo-500' },
};

export const INITIAL_DISCOVERY_COUNTS: Record<string, number> = {
  whos_that_pokemon: 0,
  hangmon: 0,
  identicry: 0,
  biologist: 0,
  manual_dex_input: 0,
};

export const ADMIN_MINIGAME_META = [
  { id: 'whos_that_pokemon', name: "Who's That Pokémon?", color: 'text-purple-600 dark:text-purple-400' },
  { id: 'hangmon', name: 'Hangmon Deduction', color: 'text-blue-600 dark:text-blue-400' },
  { id: 'identicry', name: 'Identicry Audio', color: 'text-amber-600 dark:text-amber-400' },
  { id: 'biologist', name: 'Biolo-gist', color: 'text-teal-600 dark:text-teal-400' },
] as const;

export const KPI_TONE_CLASSES: Record<string, string> = {
  indigo: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400 border-indigo-200/70 dark:border-indigo-800/60',
  purple: 'bg-purple-50 text-purple-600 dark:bg-purple-950/50 dark:text-purple-400 border-purple-200/70 dark:border-purple-800/60',
  amber: 'bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400 border-amber-200/70 dark:border-amber-800/60',
  emerald: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400 border-emerald-200/70 dark:border-emerald-800/60',
};
