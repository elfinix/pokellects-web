export const REPORTS_COPY = {
  title: 'Analytics',
  subtitle: 'In-depth empirical biometric reports, stat radar distributions, and regional discovery analytics.',
  kpi: {
    registryVelocity: 'Registry Velocity',
    documentedConnector: ' of ',
    documentedSuffix: ' species documented',
    averagePower: 'Average Power (BST)',
    placeholderDash: '---',
    peakPrefix: 'Peak: ',
    noneFallback: 'None',
    globalMax: 'Global Max: 780',
    tierAverage: 'Tier Average',
    biometricApex: 'Biometric Apex',
    kgSuffix: ' kg',
    heaviestPrefix: 'Heaviest: ',
    tallestPrefix: 'Tallest: ',
    metersSuffix: 'm',
    typingDiversity: 'Typing Diversity',
    typeTotalSuffix: '/ 18',
    primaryPrefix: 'Primary:',
  },
  radarRow: {
    radarTitle: 'Base Stat Attribute Radar',
    radarSubtitle: 'Average attribute footprint across all registered species in your collection',
    trainerAverage: 'Trainer Average',
    radarEmpty: 'Register Pokémon to compute your stat radar profile',
    avgHp: 'Avg HP',
    avgAtk: 'Avg Atk',
    avgSpeed: 'Avg Speed',
    regionalTitle: 'Regional Distribution',
    regionalSubtitle: 'Distribution of registered species unlocked across canonical regions',
    regionalTooltipSuffix: ' registered',
    regionalEmpty: 'Register Pokémon to populate regional analytics',
  },
  competencyRow: {
    competencyTitle: 'Competency Breakdown',
    competencySubtitle: 'Trophy win distribution across all four Pokémon memory and knowledge minigames',
    victoriesSeriesName: 'Victories',
    totalVictoriesLabel: 'Total Minigame Victories:',
    winsSuffix: ' Wins',
    trajectoryTitle: 'Regional Discovery Trajectory',
    trajectorySubtitle: 'Cumulative species unlocked across canonical Pokémon Generations',
    cumulativeSeriesName: 'Cumulative Unlocked',
    cumulativeTooltipPrefix: 'Cumulative Unlocked: ',
    unlockedInPrefix: 'Unlocked in ',
    trajectoryRange: 'Kanto (Gen 1) → Paldea (Gen 9)',
    totalSpeciesSuffix: ' Total Species',
  },
  scatter: {
    title: 'Biometric Clustering (Height vs Weight)',
    subtitle: 'Physical scale distribution across all registered species (Height in meters vs Weight in kg)',
    samplePointsSuffix: ' Sample Points',
    weightName: 'Weight',
    weightUnit: 'kg',
    weightAxisLabel: 'Weight (kg)',
    heightName: 'Height',
    heightUnit: 'm',
    heightAxisLabel: 'Height (m)',
    speciesSeriesName: 'Species',
    emptyState: 'Register Pokémon to visualize physical height and weight distributions',
  },
} as const;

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
