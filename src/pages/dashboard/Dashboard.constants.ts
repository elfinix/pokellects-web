export const METRICS_ANIMATION_DURATION_MS = 650;
export const TOTAL_NATIONAL_SPECIES = 1025;
export const GENERATIONS_LIST = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

export const DASHBOARD_COPY = {
  welcome: {
    badge: 'Trainer Progress Overview',
    greetingPrefix: 'Welcome, ',
    greetingSuffix: '!',
    subtitle:
      'Your personal Pokédex is synced. Identify species in the Pokédex or test your recall in Minigames to expand your collection.',
    openPokedexButton: 'Open Pokédex',
    minigamesButton: 'Minigames',
  },
  metrics: {
    registeredTitle: 'Registered',
    dexTotalSuffix: ' / 1,025',
    nationalDexComplete: 'National Dex complete',
    completionTitle: 'Completion',
    nationalDexProgress: 'National Dex Progress',
    remainingSpeciesSuffix: ' species remaining to discover',
    victoriesTitle: 'Minigame Victories',
    completedTrials: 'Completed Mini-Trials',
    minigamesAvailable: '4 minigames available!',
    leadPartnerTitle: 'Lead Partner',
  },
  charts: {
    genTitle: 'Generation Roster Completion',
    genSubtitle: 'Unlocked vs Undiscovered species across Generations 1 through 9',
    registeredLabel: 'Registered',
    undiscoveredLabel: 'Undiscovered',
    typeTitle: 'Type Distribution',
    typeSubtitle: 'Elemental typing diversity of registered Pokémon',
    typeEmpty: 'Register Pokémon to populate type analytics',
  },
  recent: {
    title: 'Recently Registered Species',
    subtitle: 'Your latest discoveries added to the personal collection ledger',
    viewAllButton: 'View All',
    emptyState: 'No Pokémon registered yet. Explore the Pokédex or play minigames to start your collection!',
  },
} as const;
