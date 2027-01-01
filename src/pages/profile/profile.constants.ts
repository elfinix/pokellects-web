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

export const PROFILE_REGIONS: ProfileRegionConfig[] = [
  { id: 'kanto', name: 'Kanto', gen: 1, badgeRange: '#001–#151', accentHex: '#10b981', iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-200' },
  { id: 'johto', name: 'Johto', gen: 2, badgeRange: '#152–#251', accentHex: '#f59e0b', iconBg: 'bg-amber-50 text-amber-600 border-amber-200' },
  { id: 'hoenn', name: 'Hoenn', gen: 3, badgeRange: '#252–#386', accentHex: '#3b82f6', iconBg: 'bg-blue-50 text-blue-600 border-blue-200' },
  { id: 'sinnoh', name: 'Sinnoh', gen: 4, badgeRange: '#387–#493', accentHex: '#06b6d4', iconBg: 'bg-cyan-50 text-cyan-600 border-cyan-200' },
  { id: 'unova', name: 'Unova', gen: 5, badgeRange: '#494–#649', accentHex: '#64748b', iconBg: 'bg-slate-100 text-slate-600 border-slate-300' },
  { id: 'kalos', name: 'Kalos', gen: 6, badgeRange: '#650–#721', accentHex: '#6366f1', iconBg: 'bg-indigo-50 text-indigo-600 border-indigo-200' },
  { id: 'alola', name: 'Alola', gen: 7, badgeRange: '#722–#809', accentHex: '#f97316', iconBg: 'bg-orange-50 text-orange-600 border-orange-200' },
  { id: 'galar', name: 'Galar', gen: 8, badgeRange: '#810–#898', accentHex: '#0ea5e9', iconBg: 'bg-sky-50 text-sky-600 border-sky-200' },
  { id: 'paldea', name: 'Paldea', gen: 9, badgeRange: '#906–#1025', accentHex: '#a855f7', iconBg: 'bg-purple-50 text-purple-600 border-purple-200' },
];
