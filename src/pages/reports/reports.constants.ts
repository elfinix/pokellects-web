export interface RegionalPieConfig {
  gen: number;
  name: string;
  color: string;
}

export const REGIONAL_PIE_SERIES: RegionalPieConfig[] = [
  { gen: 1, name: 'Kanto', color: '#10b981' },
  { gen: 2, name: 'Johto', color: '#f59e0b' },
  { gen: 3, name: 'Hoenn', color: '#3b82f6' },
  { gen: 4, name: 'Sinnoh', color: '#06b6d4' },
  { gen: 5, name: 'Unova', color: '#64748b' },
  { gen: 6, name: 'Kalos', color: '#6366f1' },
  { gen: 7, name: 'Alola', color: '#f97316' },
  { gen: 8, name: 'Galar', color: '#0ea5e9' },
  { gen: 9, name: 'Paldea', color: '#a855f7' },
];

export const MINIGAME_COMPETENCY_SERIES = [
  { key: 'wtpWins', name: "Who's That Pokémon", color: '#8b5cf6' },
  { key: 'hangmonWins', name: 'Hangmon', color: '#3b82f6' },
  { key: 'identicryWins', name: 'Identicry', color: '#f59e0b' },
  { key: 'biologistWins', name: 'Biolo-gist', color: '#10b981' },
] as const;

export const GENERATION_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const;
export const RADAR_STAT_MAX = 150;
export const SCATTER_SAMPLE_LIMIT = 100;

