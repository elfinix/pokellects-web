export const POKEDEX_COPY = {
  searchPlaceholder: 'Search Pokémon...',
  emptyTitle: 'No Pokémon found',
  emptySubtitle: 'Try adjusting your search query, type filters, or regional category.',
  resetFiltersButton: 'Reset Filters',
  gauge: {
    title: 'Pokédex',
    subtitle: 'Browse, inspect, and identify species to complete your permanent trainer ledger.',
    completionLabel: 'Dex Completion',
    totalSuffix: '/ 1,025',
  },
  registrationBar: {
    numericError: 'Please enter the Pokémon name (e.g. Pikachu), not the Pokédex number.',
    serviceErrorPrefix: 'Could not reach National Pokédex service for "',
    serviceErrorSuffix: '".',
    placeholder: 'Register Pokémon by name...',
    clearTitle: 'Clear input',
    registeringButton: 'Registering...',
    registerButton: 'Register',
  },
  cards: {
    genPrefix: 'Gen ',
    unknownName: '???',
    undiscoveredLabel: 'Undiscovered',
  },
  regionFilter: {
    heading: 'Regional Leagues',
    countLabel: '12 Regions',
  },
  spotlight: {
    switchTitle: 'Switch Regional Pokédex Archive',
    nationalTitle: 'National Pokédex',
    regionSuffix: ' Region',
    dropdownHeading: 'Select Regional League',
    archivesCount: '12 Archives',
    regionalMastery: 'Regional Mastery',
  },
} as const;

export type RegionId =
  | 'national'
  | 'kanto'
  | 'johto'
  | 'hoenn'
  | 'sinnoh'
  | 'unova'
  | 'kalos'
  | 'alola'
  | 'galar'
  | 'hisui'
  | 'paldea'
  | 'lumiose';

export interface RegionIdentity {
  id: RegionId;
  name: string;
  subtitle: string;
  blurb: string;
  era: string;
  badgeRange: string;
  idleStyle: string;
  activeStyle: string;
  iconBg: string;
  accentHex: string;
}

export const REGION_ID_RANGES: Record<RegionId, [number, number]> = {
  national: [1, 1025],
  kanto: [1, 151],
  johto: [152, 251],
  hoenn: [252, 386],
  sinnoh: [387, 493],
  unova: [494, 649],
  kalos: [650, 721],
  alola: [722, 809],
  galar: [810, 898],
  hisui: [899, 905],
  paldea: [906, 1025],
  lumiose: [650, 721],
};

export const INITIAL_BATCH_SIZE = 48;
export const BATCH_INCREMENT = 36;
export const POKEDEX_DISPLAY_MODE_STORAGE_KEY = 'pokellects_pokedex_display_mode';

export const REGIONS: RegionIdentity[] = [
  {
    id: 'national',
    name: 'National',
    subtitle: 'Universal Discovery Ledger',
    blurb: 'The master archive chronicling every recorded species across all habitats, leagues, and eras of Pokémon discovery.',
    era: 'Global',
    badgeRange: '1–1,025',
    idleStyle: 'bg-white border-slate-200/90 text-slate-800 hover:border-red-300 hover:bg-red-50/40',
    activeStyle: 'bg-gradient-to-r from-red-600 to-rose-700 text-white border-transparent ring-2 ring-red-500/20',
    iconBg: 'bg-red-50 dark:bg-red-950/60 text-red-500 dark:text-red-400',
    accentHex: '#ef4444',
  },
  {
    id: 'kanto',
    name: 'Kanto',
    subtitle: 'The Genesis of Champions',
    blurb: 'Where journeys first ignited. Verdant forests, sleepy coastal breeze, and the nostalgic dawn of Pokémon mastery from Pallet Town to Indigo Plateau.',
    era: 'Gen 1',
    badgeRange: '#001–#151',
    idleStyle: 'bg-white border-slate-200/90 text-slate-800 hover:border-emerald-300 hover:bg-emerald-50/40',
    activeStyle: 'bg-gradient-to-r from-emerald-600 to-teal-700 text-white border-transparent ring-2 ring-emerald-500/20',
    iconBg: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400',
    accentHex: '#10b981',
  },
  {
    id: 'johto',
    name: 'Johto',
    subtitle: 'Ancient Traditions & Sacred Spires',
    blurb: 'Steeped in sacred folklore, historic pagodas, and whispering golden maples under the legendary wings of the Rainbow and Silver guardians.',
    era: 'Gen 2',
    badgeRange: '#152–#251',
    idleStyle: 'bg-white border-slate-200/90 text-slate-800 hover:border-amber-300 hover:bg-amber-50/40',
    activeStyle: 'bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-600 text-white border-transparent ring-2 ring-amber-500/20',
    iconBg: 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400',
    accentHex: '#f59e0b',
  },
  {
    id: 'hoenn',
    name: 'Hoenn',
    subtitle: 'Archipelago of Land & Ocean',
    blurb: 'A lush tropical paradise shaped by active volcanic fissures, boundless azure sea routes, and the timeless clashes of primal titans.',
    era: 'Gen 3',
    badgeRange: '#252–#386',
    idleStyle: 'bg-white border-slate-200/90 text-slate-800 hover:border-blue-300 hover:bg-blue-50/40',
    activeStyle: 'bg-gradient-to-r from-blue-600 via-cyan-600 to-emerald-600 text-white border-transparent ring-2 ring-blue-500/20',
    iconBg: 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400',
    accentHex: '#3b82f6',
  },
  {
    id: 'sinnoh',
    name: 'Sinnoh',
    subtitle: 'Realm of Creation & Timeless Peaks',
    blurb: 'Crowned by the eternal snows of Mount Coronet, where primordial legends of time, space, and origin linger across quiet northern plains.',
    era: 'Gen 4',
    badgeRange: '#387–#493',
    idleStyle: 'bg-white border-slate-200/90 text-slate-800 hover:border-cyan-300 hover:bg-cyan-50/40',
    activeStyle: 'bg-gradient-to-r from-cyan-600 via-indigo-600 to-sky-700 text-white border-transparent ring-2 ring-cyan-500/20',
    iconBg: 'bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400',
    accentHex: '#06b6d4',
  },
  {
    id: 'unova',
    name: 'Unova',
    subtitle: 'Metropolis of Ideals & Truth',
    blurb: 'A soaring metropolitan fusion of glittering skyscrapers, sprawling suspension bridges, and diverse biomes woven together by ideals and truth.',
    era: 'Gen 5',
    badgeRange: '#494–#649',
    idleStyle: 'bg-white border-slate-200/90 text-slate-800 hover:border-slate-400 hover:bg-slate-50',
    activeStyle: 'bg-gradient-to-r from-slate-900 via-slate-800 to-zinc-700 text-white border-transparent ring-2 ring-slate-700/20',
    iconBg: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300',
    accentHex: '#64748b',
  },
  {
    id: 'kalos',
    name: 'Kalos',
    subtitle: 'Elegance, Beauty & Radiant Wonder',
    blurb: 'A realm of haute couture, romantic châteaux, and artistic splendor radiating outward from the glowing spire of the City of Light.',
    era: 'Gen 6',
    badgeRange: '#650–#721',
    idleStyle: 'bg-white border-slate-200/90 text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/40',
    activeStyle: 'bg-gradient-to-r from-blue-600 via-indigo-600 to-pink-600 text-white border-transparent ring-2 ring-indigo-500/20',
    iconBg: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400',
    accentHex: '#6366f1',
  },
  {
    id: 'alola',
    name: 'Alola',
    subtitle: 'Sun-Drenched Island Trials',
    blurb: 'A warm tropical archipelago ringed by crystal reefs, island guardians, and the welcoming spirit of the trials under celestial sun and moon.',
    era: 'Gen 7',
    badgeRange: '#722–#809',
    idleStyle: 'bg-white border-slate-200/90 text-slate-800 hover:border-orange-300 hover:bg-orange-50/40',
    activeStyle: 'bg-gradient-to-r from-orange-500 via-amber-500 to-rose-600 text-white border-transparent ring-2 ring-orange-500/20',
    iconBg: 'bg-orange-50 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400',
    accentHex: '#f97316',
  },
  {
    id: 'galar',
    name: 'Galar',
    subtitle: 'Stadium Spectacles & Industrial Might',
    blurb: 'Roaring crowds, rolling pastoral highlands, and steam-driven industrial majesty fueling elite league battles with colossal Dynamax energy.',
    era: 'Gen 8',
    badgeRange: '#810–#898',
    idleStyle: 'bg-white border-slate-200/90 text-slate-800 hover:border-sky-300 hover:bg-sky-50/40',
    activeStyle: 'bg-gradient-to-r from-sky-600 via-blue-700 to-fuchsia-600 text-white border-transparent ring-2 ring-sky-500/20',
    iconBg: 'bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400',
    accentHex: '#0ea5e9',
  },
  {
    id: 'hisui',
    name: 'Hisui',
    subtitle: 'The Feudal Frontier of Exploration',
    blurb: 'An untamed ancient wilderness, where early surveyors crafted wooden Spheres beneath the mysterious space-time rift above Mount Coronet.',
    era: 'Legends',
    badgeRange: '#899–#905',
    idleStyle: 'bg-white border-amber-800/20 text-stone-800 hover:border-amber-600/40 hover:bg-amber-50/40',
    activeStyle: 'bg-gradient-to-r from-amber-900 via-stone-800 to-teal-900 text-white border-transparent ring-2 ring-amber-700/20',
    iconBg: 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400',
    accentHex: '#d97706',
  },
  {
    id: 'paldea',
    name: 'Paldea',
    subtitle: 'Crystalline Valleys & Terastal Radiance',
    blurb: 'Sunlit Iberian plateaus, prestigious academy rivalries, and the mystical depths of the Great Crater glistening with Terastal gems.',
    era: 'Gen 9',
    badgeRange: '#906–#1025',
    idleStyle: 'bg-white border-slate-200/90 text-slate-800 hover:border-purple-300 hover:bg-purple-50/40',
    activeStyle: 'bg-gradient-to-r from-red-600 via-purple-600 to-violet-700 text-white border-transparent ring-2 ring-purple-500/20',
    iconBg: 'bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400',
    accentHex: '#a855f7',
  },
  {
    id: 'lumiose',
    name: 'Lumiose',
    subtitle: 'Urban Renaissance & Mega Evolution',
    blurb: 'The electric pulse of Kalos where café culture, avant-garde urban design, and cutting-edge Mega Evolution converge at the Prism Tower.',
    era: 'Z-A',
    badgeRange: 'Kalos City',
    idleStyle: 'bg-white border-slate-200/90 text-slate-800 hover:border-teal-300 hover:bg-teal-50/40',
    activeStyle: 'bg-gradient-to-r from-teal-500 via-cyan-600 to-indigo-700 text-white border-transparent ring-2 ring-teal-500/20',
    iconBg: 'bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400',
    accentHex: '#14b8a6',
  },
];
