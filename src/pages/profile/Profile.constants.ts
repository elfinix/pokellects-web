export const PROFILE_COPY = {
  title: 'Profile & Settings',
  subtitle: 'Official Pokémon League Trainer Card, regional certifications, and personal custom preferences.',
  trainerCard: {
    leadPartner: 'Lead Partner',
    pokedexDiscovery: 'Pokédex Discovery',
    dexTotalSuffix: '/ 1,025',
    minigameTrophies: 'Minigame Trophies',
    winsSuffix: 'Wins',
    topStreakPrefix: 'Top Streak: ',
    topStreakSuffix: ' in a row',
    homeRegion: 'Home Region',
    primarySpecialty: 'Primary Specialty',
    typeMastery: 'Type Mastery',
    affinitySpecialty: 'Affinity Specialty',
  },
  editForm: {
    heading: 'Edit Trainer Information',
    subtitle: 'Update your public trainer card details, featured partner, and preference affinities.',
    firstNameLabel: 'First Name',
    lastNameLabel: 'Last Name',
    leadPartnerLabel: 'Lead Partner Pokémon',
    registeredCountSuffix: ' registered in Pokédex',
    searchSpeciesFallback: 'Type to search species',
    partnerPlaceholder: 'Type a Pokémon name or #ID...',
    noSpeciesMatchPrefix: 'No species match "',
    noSpeciesMatchSuffix: '"',
    favoriteRegionLabel: 'Favorite Region',
    genPrefix: 'Gen ',
    favoriteTypeLabel: 'Favorite Type Specialty',
    bioLabel: 'Trainer Bio / Motto',
    bioPlaceholder: 'Write a brief motto about your Pokémon journey...',
    savedNotice: 'Trainer Card details updated successfully!',
    savingButton: 'Saving...',
    saveButton: 'Save Profile',
  },
  regionalMatrix: {
    heading: 'Regional Discovery Progress',
    subtitle: 'Live species unlocked across all 9 canonical Pokémon regions',
    totalSuffix: ' / 1,025 Total',
    genPrefix: 'Gen ',
    registeredSuffix: ' registered',
    totalLabelSuffix: ' total',
    masteredBadge: 'Mastered',
    allCompleteBadge: 'League Master',
  },
} as const;

export const DEFAULT_TRAINER_BIO =
  'Dedicated Pokémon scholar striving to catalog all 1,025 species across every region.';

export const REGION_SELECT_OPTIONS = [
  { name: 'Kanto', gen: 1 },
  { name: 'Johto', gen: 2 },
  { name: 'Hoenn', gen: 3 },
  { name: 'Sinnoh', gen: 4 },
  { name: 'Unova', gen: 5 },
  { name: 'Kalos', gen: 6 },
  { name: 'Alola', gen: 7 },
  { name: 'Galar', gen: 8 },
  { name: 'Paldea', gen: 9 },
] as const;

export interface ProfileRegionConfig {
  id: string;
  name: string;
  gen: number;
  badgeRange: string;
  accentHex: string;
  iconBg: string;
}

export const REGIONAL_FIZZ_BUBBLES = [
  { left: '14%', size: 5, duration: '3.2s', delay: '0s', drift: '4px' },
  { left: '26%', size: 7, duration: '4.1s', delay: '0.9s', drift: '-5px' },
  { left: '41%', size: 4, duration: '2.9s', delay: '1.6s', drift: '3px' },
  { left: '56%', size: 6, duration: '3.8s', delay: '0.4s', drift: '-4px' },
  { left: '70%', size: 5, duration: '3.4s', delay: '2.1s', drift: '5px' },
  { left: '82%', size: 8, duration: '4.5s', delay: '1.2s', drift: '-6px' },
  { left: '90%', size: 4, duration: '3.0s', delay: '2.6s', drift: '3px' },
] as const;

export const PROFILE_REGIONS: ProfileRegionConfig[] = [
  { id: 'kanto', name: 'Kanto', gen: 1, badgeRange: '#001–#151', accentHex: '#10b981', iconBg: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/60' },
  { id: 'johto', name: 'Johto', gen: 2, badgeRange: '#152–#251', accentHex: '#f59e0b', iconBg: 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-900/60' },
  { id: 'hoenn', name: 'Hoenn', gen: 3, badgeRange: '#252–#386', accentHex: '#3b82f6', iconBg: 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-900/60' },
  { id: 'sinnoh', name: 'Sinnoh', gen: 4, badgeRange: '#387–#493', accentHex: '#06b6d4', iconBg: 'bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400 border-cyan-200 dark:border-cyan-900/60' },
  { id: 'unova', name: 'Unova', gen: 5, badgeRange: '#494–#649', accentHex: '#64748b', iconBg: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700' },
  { id: 'kalos', name: 'Kalos', gen: 6, badgeRange: '#650–#721', accentHex: '#6366f1', iconBg: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-900/60' },
  { id: 'alola', name: 'Alola', gen: 7, badgeRange: '#722–#809', accentHex: '#f97316', iconBg: 'bg-orange-50 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 border-orange-200 dark:border-orange-900/60' },
  { id: 'galar', name: 'Galar', gen: 8, badgeRange: '#810–#898', accentHex: '#0ea5e9', iconBg: 'bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 border-sky-200 dark:border-sky-900/60' },
  { id: 'paldea', name: 'Paldea', gen: 9, badgeRange: '#906–#1025', accentHex: '#a855f7', iconBg: 'bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-900/60' },
];
