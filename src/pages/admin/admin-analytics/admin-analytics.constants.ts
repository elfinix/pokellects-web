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

