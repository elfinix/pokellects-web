import React from 'react';

export type CanonicalRegionIconId =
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

interface RegionIconProps {
  regionId: CanonicalRegionIconId | string;
  active?: boolean;
  tone?: 'pokedex' | 'profile';
}

const POKEDEX_IDLE_COLORS: Record<string, string> = {
  national: 'text-red-500 dark:text-red-400',
  kanto: 'text-emerald-500 dark:text-emerald-400',
  johto: 'text-amber-500 dark:text-amber-400',
  hoenn: 'text-blue-500 dark:text-blue-400',
  sinnoh: 'text-cyan-500 dark:text-cyan-400',
  unova: 'text-slate-500 dark:text-slate-300',
  kalos: 'text-indigo-500 dark:text-indigo-400',
  alola: 'text-orange-500 dark:text-orange-400',
  galar: 'text-sky-500 dark:text-sky-400',
  hisui: 'text-amber-600 dark:text-amber-400',
  paldea: 'text-purple-500 dark:text-purple-400',
  lumiose: 'text-teal-500 dark:text-teal-400',
};

const PROFILE_COLORS: Record<string, string> = {
  kanto: 'text-emerald-600 dark:text-emerald-400',
  johto: 'text-amber-600 dark:text-amber-400',
  hoenn: 'text-blue-600 dark:text-blue-400',
  sinnoh: 'text-cyan-600 dark:text-cyan-400',
  unova: 'text-slate-600 dark:text-slate-300',
  kalos: 'text-indigo-600 dark:text-indigo-400',
  alola: 'text-orange-600 dark:text-orange-400',
  galar: 'text-sky-600 dark:text-sky-400',
  paldea: 'text-purple-600 dark:text-purple-400',
};

export const RegionIcon: React.FC<RegionIconProps> = ({
  regionId,
  active = false,
  tone = 'pokedex',
}) => {
  const colorClass = active
    ? 'text-white'
    : (tone === 'profile' ? PROFILE_COLORS[regionId] : POKEDEX_IDLE_COLORS[regionId]) || 'text-slate-500';

  switch (regionId) {
    case 'national':
      return (
        <svg className={`w-4 h-4 ${colorClass}`} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
          <path d="M 2 12 H 22" stroke="currentColor" strokeWidth="2" />
          <circle
            cx="12"
            cy="12"
            r="3.5"
            className={active ? 'fill-red-600' : 'fill-white dark:fill-slate-900'}
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        </svg>
      );
    case 'kanto':
      return (
        <svg className={`w-4 h-4 ${colorClass}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2L4 10C4 14.5 8 18 12 22C16 18 20 14.5 20 10L12 2Z" />
          <path d="M12 2V22" />
        </svg>
      );
    case 'johto':
      return (
        <svg className={`w-4 h-4 ${colorClass}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
          <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
        </svg>
      );
    case 'hoenn':
      return (
        <svg className={`w-4 h-4 ${colorClass}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M2 12C4 8 8 8 10 12C12 16 16 16 18 12C19 10 21 10 22 12" />
          <path d="M2 17C4 13 8 13 10 17C12 21 16 21 18 17C19 15 21 15 22 17" />
        </svg>
      );
    case 'sinnoh':
      return (
        <svg className={`w-4 h-4 ${colorClass}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
          <line x1="12" y1="22" x2="12" y2="15.5" />
          <line x1="22" y1="8.5" x2="12" y2="15.5" />
          <line x1="2" y1="8.5" x2="12" y2="15.5" />
        </svg>
      );
    case 'unova':
      return (
        <svg className={`w-4 h-4 ${colorClass}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a5 5 0 0 0 0 10 5 5 0 0 1 0 10" />
          <circle cx="12" cy="7" r="1.5" fill="currentColor" />
        </svg>
      );
    case 'kalos':
      return (
        <svg className={`w-4 h-4 ${colorClass}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 3v18" />
          <path d="M12 7c3-3 8-1 8 4 0 5-8 10-8 10S4 16 4 11c0-5 5-7 8-4z" />
        </svg>
      );
    case 'alola':
      return (
        <svg className={`w-4 h-4 ${colorClass}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="5" />
          <line x1="12" y1="1" x2="12" y2="3" />
          <line x1="12" y1="21" x2="12" y2="23" />
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="1" y1="12" x2="3" y2="12" />
          <line x1="21" y1="12" x2="23" y2="12" />
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </svg>
      );
    case 'galar':
      return (
        <svg className={`w-4 h-4 ${colorClass}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2l8 4v6c0 5.55-3.84 10.74-8 12-4.16-1.26-8-6.45-8-12V6l8-4z" />
          <path d="M12 6v12" />
        </svg>
      );
    case 'hisui':
      return (
        <svg className={`w-4 h-4 ${colorClass}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2v20" />
          <path d="M4.93 4.93l14.14 14.14" />
        </svg>
      );
    case 'paldea':
      return (
        <svg className={`w-4 h-4 ${colorClass}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 3h12l4 6-10 12L2 9l4-6z" />
          <path d="M2 9h20" />
          <path d="M10 21l-4-12 6-6 6 6-4 12" />
        </svg>
      );
    case 'lumiose':
    default:
      return (
        <svg className={`w-4 h-4 ${colorClass}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2l4 10h-8l4-10z" />
          <path d="M7 12l-3 10h16l-3-10" />
          <line x1="12" y1="12" x2="12" y2="22" />
        </svg>
      );
  }
};

