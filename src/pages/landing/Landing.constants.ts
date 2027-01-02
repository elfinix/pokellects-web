export const STARTER_SHOWCASE_IDS = [
  1, 4, 7, 25, 133, 152, 155, 158, 252, 255, 258, 387, 390, 393,
  495, 498, 501, 650, 653, 656, 722, 725, 728, 810, 813, 816, 906, 909, 912,
];

export const FLOATING_MOTES = [
  { id: 1, left: '12%', size: 3, duration: 18, delay: 0, color: 'bg-red-400/50' },
  { id: 2, left: '28%', size: 2.5, duration: 24, delay: 4, color: 'bg-indigo-400/40' },
  { id: 3, left: '46%', size: 3.5, duration: 20, delay: 2, color: 'bg-rose-400/45' },
  { id: 4, left: '68%', size: 2, duration: 26, delay: 6, color: 'bg-amber-400/40' },
  { id: 5, left: '84%', size: 3, duration: 22, delay: 1, color: 'bg-red-400/45' },
  { id: 6, left: '92%', size: 2, duration: 25, delay: 8, color: 'bg-purple-400/40' },
];

export interface PeekingMon {
  id: number;
  name: string;
  spriteUrl: string;
  initial: { x?: string; y?: string; rotate: number; scale?: number };
  animate: { x?: string; y?: string; rotate: number; scale?: number };
  exit: { x?: string; y?: string; rotate: number; scale?: number };
  className: string;
  flipX?: boolean;
}

export const PEEKING_SQUAD: PeekingMon[] = [
  {
    id: 1,
    name: 'Bulbasaur',
    spriteUrl:
      'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png',
    initial: { y: '105%', x: '-15%', rotate: 16, scale: 0.9 },
    animate: { y: '18%', x: '0%', rotate: 8, scale: 1 },
    exit: { y: '105%', x: '-15%', rotate: 16, scale: 0.9 },
    className:
      'fixed bottom-0 left-4 sm:left-14 w-32 h-32 sm:w-44 sm:h-44 z-[99999] pointer-events-none',
  },
  {
    id: 7,
    name: 'Squirtle',
    spriteUrl:
      'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png',
    initial: { x: '-105%', y: '0%', rotate: -18, scale: 0.9 },
    animate: { x: '-12%', y: '0%', rotate: -8, scale: 1 },
    exit: { x: '-105%', y: '0%', rotate: -18, scale: 0.9 },
    className:
      'fixed top-1/3 left-0 w-32 h-32 sm:w-40 sm:h-40 z-[99999] pointer-events-none',
    flipX: true,
  },
  {
    id: 4,
    name: 'Charmander',
    spriteUrl:
      'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png',
    initial: { x: '105%', y: '0%', rotate: 18, scale: 0.9 },
    animate: { x: '12%', y: '0%', rotate: 8, scale: 1 },
    exit: { x: '105%', y: '0%', rotate: 18, scale: 0.9 },
    className:
      'fixed top-1/2 right-0 w-32 h-32 sm:w-40 sm:h-40 z-[99999] pointer-events-none',
  },
  {
    id: 151,
    name: 'Mew',
    spriteUrl:
      'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/151.png',
    initial: { y: '-105%', x: '10%', rotate: -22, scale: 0.9 },
    animate: { y: '-10%', x: '0%', rotate: -12, scale: 1 },
    exit: { y: '-105%', x: '10%', rotate: -22, scale: 0.9 },
    className:
      'fixed top-0 right-48 sm:right-64 md:right-80 lg:right-96 w-32 h-32 sm:w-40 sm:h-40 z-[99999] pointer-events-none',
  },
  {
    id: 25,
    name: 'Pikachu',
    spriteUrl:
      'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png',
    initial: { y: '105%', x: '15%', rotate: -14, scale: 0.9 },
    animate: { y: '14%', x: '0%', rotate: -6, scale: 1 },
    exit: { y: '105%', x: '15%', rotate: -14, scale: 0.9 },
    className:
      'fixed bottom-0 right-4 sm:right-20 w-36 h-36 sm:w-48 sm:h-48 z-[99999] pointer-events-none',
  },
];

export const HANGMON_DEMO_LETTERS = ['C', 'H', 'A', 'R', 'I', 'Z', 'A', 'R', 'D'];
export const HANGMON_DEMO_ALPHABET = ['A', 'B', 'C', 'D', 'E', 'H', 'I', 'M', 'N', 'O', 'P', 'R', 'T', 'Z'];
export const IDENTICRY_FREQUENCY_BARS = [
  18, 28, 42, 60, 78, 92, 70, 52, 38, 56, 74, 95, 84, 66, 48, 62, 80, 100,
  90, 72, 54, 36, 50, 68, 88, 76, 58, 44, 60, 82, 94, 78, 56, 40, 26, 16,
];
export const DEVELOPER_CONTACT_EMAIL = 'elfinix.dev@gmail.com';
export const DEVELOPER_GITHUB_URL = 'https://github.com/elfinix';

export const LANDING_COPY = {
  brandName: 'Pokellects',
  header: {
    navAbout: 'About',
    navMinigames: 'Minigames',
    navDeveloper: 'Developer',
    switchToLightAria: 'Switch to Light Mode',
    switchToDarkAria: 'Switch to Dark Mode',
    continueAria: 'Continue to your vault',
    getStartedAria: 'Get started with Pokellects',
    continueLabel: 'Continue',
    getStartedLabel: 'Get Started',
  },
  hero: {
    pokemonSuffix: '+ Pokémon',
    genRangePrefix: 'Gen 1–',
    headlineLine1: 'Build your Pokédex, ',
    headlineAccent: 'one name at a time',
    subtitlePrefix: 'Test your Pokémon familiarity, uncover species, pursue quizzes, and complete a ',
    subtitleHighlight: 'personal Pokédex that stays with you',
    primaryCta: 'Launch Your Pokédex',
    secondaryCta: 'How It Works',
    exploreLink: 'Explore the features',
    stats: {
      dexBadge: 'National Dex',
      dexUnit: 'Entries',
      dexTitle: 'Documented Species',
      dexDesc: 'Full National catalog with authentic stats, cries, and forms.',
      regionsBadge: 'Kanto → Paldea',
      regionsUnit: 'Regions',
      regionsTitle: 'Generations Covered',
      regionsDescPrefix: 'Spans all ',
      regionsDescSuffix: ' generations with regional variations and evolutions.',
      typesBadge: 'Battle Matrix',
      typesUnit: 'Colors',
      typesTitle: 'Types Intact',
      typesDesc: 'Full damage effectiveness charts, dual affinities, and battle matchups.',
    },
  },
  hoverDialog: {
    prompt: 'Click the Pokéball!',
  },
  about: {
    mobileBadge: 'Architecture & Features',
    mobileTitle: 'Built for Serious Collectors',
    mobileSubtitle: 'Swipe through the cards below to explore Pokellects core capabilities',
    slideAriaPrefix: 'Go to feature slide ',
    cards: {
      ledger: {
        tag: '01 • Persistent Ledger',
        headlinePrefix: 'A Pokédex That ',
        headlineHighlight: 'Never Resets',
        description:
          'Traditional trivia quizzes discard your progress the second you close the tab. Pokellects gives your Pokémon knowledge permanence, archiving every species into an immutable national ledger.',
        featuresSuffix: ' Species National Roster',
        features: [
          'Permanent Local & Cloud Sync',
          'Zero Session Loss Guarantee',
          'Real-time Regional Breakdown',
        ],
      },
      recall: {
        tag: '02 • Rapid Input Engine',
        headlinePrefix: 'Continuous ',
        headlineHighlight: 'Fast Recall',
        descriptionPrefix:
          'Engineered specifically for lightning-fast memory recall. Type any species name into the floating omnibar, inspect typing multipliers, then hit ',
        descriptionKey: 'Esc',
        descriptionSuffix: ' to return instantly to the search bar.',
        mobileDescription:
          'Engineered specifically for lightning-fast memory recall. Type any species name into the floating omnibar, inspect typing multipliers, and rapidly populate your collection.',
        features: [
          'Instant Keystroke Fuzzy Match',
          'Esc Key Instant Focus Reset',
          'Zero-Mouse Workflow Tuning',
          'Live Type Multiplier Matrix',
        ],
      },
      unlocks: {
        tag: '03 • Minigame Discovery',
        headlinePrefix: 'Game-Driven ',
        headlineHighlight: 'Smart Unlocks',
        description:
          'Challenges in Pokellects carry permanent progression. Every victory in our minigames algorithmically rewards a guaranteed undiscovered species directly into your ledger, accelerating full roster completion.',
        features: [
          'Guaranteed Undiscovered Unlocks',
          'Streak Multiplier Bonuses',
          'Deduction & Acoustic Mechanics',
          'Mythical & Legendary Milestones',
        ],
      },
    },
  },
  aboutPreviews: {
    ledger: {
      title: 'National Archive',
      syncedBadge: 'SYNCED',
      completionLabel: 'Ledger Completion',
      sampleCountPrefix: '384 / ',
      samplePercentSuffix: ' (37.5%)',
      unknownSlot: '???',
      sampleMons: [
        { id: 6, num: '#006', name: 'Charizard', type: 'Fire', badgeClass: 'bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-400 border-red-200/60 dark:border-red-900/40' },
        { id: 94, num: '#094', name: 'Gengar', type: 'Ghost', badgeClass: 'bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-400 border-purple-200/60 dark:border-purple-900/40' },
        { id: 448, num: '#448', name: 'Lucario', type: 'Steel', badgeClass: 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 border-blue-200/60 dark:border-blue-900/40' },
      ],
    },
    omnibar: {
      sampleQuery: 'Gengar',
      clearShortcut: 'Esc to Clear',
      sampleHeading: '#094 Gengar',
      sampleGen: 'Gen 1',
      type1: 'Ghost',
      type2: 'Poison',
      immunityLabel: 'Immunity (0×)',
      immunityValue: 'Normal, Fighting',
      weaknessLabel: 'Weakness (2×)',
      weaknessValue: 'Ground, Psychic, Ghost, Dark',
      tabHint: 'Tab: Next match',
      enterHint: 'Enter: Inspect Full Stats',
    },
    victory: {
      header: 'MINIGAME VICTORY',
      streakBadge: '5-WIN STREAK',
      unlockBanner: '★ Rare Discovery Unlocked ★',
      sampleAlt: 'Dragonite',
      sampleHeading: '#149 Dragonite',
      type1: 'Dragon',
      type2: 'Flying',
      ledgerEntryLabel: 'Ledger Entry:',
      ledgerEntryValue: '+1 Permanent Roster Entry',
    },
  },
  arena: {
    badge: 'Minigames Discovery Vault',
    title: 'Discovery Minigames',
    subtitle:
      'Four specialized trial formats engineered to test visual instinct, vocabulary, acoustic memory, and field literature deduction. Hover into each card to trigger its live preview.',
    slideAriaPrefix: 'Go to minigame slide ',
    ladderBadge: 'Minigame Progression Ladder',
    ladderTitle: 'Win Streaks Keep It Going!',
    ladderSubtitle: 'Reach milestones to acquire rarer Pokémon encounters directly registered into your dex.',
    launchButton: 'Launch Minigames',
  },
  arenaCards: {
    guaranteedEntry: '+1 Guaranteed Entry',
    silhouette: {
      tag: '01 · Visual Recognition',
      title: "Who's That Pokémon?",
      badge: 'Untimed / Skip',
      altHidden: 'Pikachu Silhouette',
      altRevealed: 'Pikachu',
      revealedTitle: '#025 Pikachu',
      hiddenTitle: 'Shadow Silhouette Scan',
      description: 'Identify species by their characteristic outline at your own pace with unlimited attempts.',
      typeChip: '⚡ Electric',
      regionChip: 'Gen 1 · Kanto',
      statusRevealed: '✨ Revealed',
      statusIdle: 'Tap or hover to preview',
    },
    hangmon: {
      tag: '02 · Letter Deduction',
      title: 'Hangmon',
      badge: '6 Strikes',
      clue: 'Clue: Flame Pokémon',
      solvedLabel: 'Charizard ✓',
      targetLabel: '9-Letter Target',
      statusRevealed: '✨ Deduced',
      statusIdle: 'Tap or hover to preview',
    },
    identicry: {
      tag: '03 · Acoustic Memory',
      title: 'Identicry',
      badge: 'Audio Cry',
      profileLabel: 'Cry Frequency Profile',
      playingLabel: 'Playing Cry...',
      replayLabel: 'Unlimited Replay (R)',
      cluesLabel: 'Clues: Gen 1 · Ghost / Poison',
      solvedLabel: '→ Gengar ✓',
      idlePrompt: 'Type name to solve',
      statusPlaying: '🔊 Cry playing',
      statusIdle: 'Tap or hover to play cry',
    },
    biologist: {
      tag: '04 · Field Literature',
      title: 'Biolo-gist',
      badge: 'Bulbapedia',
      logLabel: 'Redacted Species Log',
      sourceLabel: 'Bulbapedia',
      revealedName: 'Lucario',
      maskedPlaceholder: '▢▢▢▢▢',
      excerptRemainder: 'is a bipedal, canine Pokémon with fur that is predominantly blue and black...',
      genChip: 'Gen 4',
      type1: 'Fighting',
      type2: 'Steel',
      statusRevealed: '✨ Decoded',
      statusIdle: 'Tap or hover to reveal',
    },
  },
  developer: {
    badge: 'Behind the Project',
    title: 'Meet the Developer',
    subtitle: 'Crafted out of genuine Pokémon fandom and keyboard-driven ergonomics.',
    cardTitle: 'TRAINER CARD',
    idNumber: 'IDNo. 091326',
    stars: '★★★★★',
    partnerAlt: 'Partner Lucario',
    partnerNumber: '#448',
    name: 'Elfinix',
    roleBadge: 'Pokellects Creator',
    tagline: 'Software & Pokémon Hobbyist',
    quote: '"A Pokédex companion should remember every victory."',
    dexLabel: 'NATIONAL POKÉDEX:',
    speciesSuffix: ' SPECIES',
    badgesHeading: 'Mastery Badges',
    badgesHint: 'Hover badges to view creative mastery titles',
    githubLabel: 'GitHub',
    contactLabel: 'Contact Me',
    certifiedBadge: 'League Certified',
  },
  footer: {
    signInButton: 'Sign In',
    copyright: 'Pokellects © 2026 · A personal Pokémon collection and knowledge game.',
    disclaimer: 'Pokémon names are trademarks of Nintendo, Creatures Inc., and Game Freak.',
  },
} as const;

