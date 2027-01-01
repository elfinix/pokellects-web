// Base API endpoints
export const POKEAPI_BASE_URL = 'https://pokeapi.co/api/v2';

/**
 * Authentic canonical generation totals (Gen 1 - 9 = 1,025 Total).
 */
export const GENERATION_TOTALS: Record<number, number> = {
  1: 151, // 1 - 151
  2: 100, // 152 - 251
  3: 135, // 252 - 386
  4: 107, // 387 - 493
  5: 156, // 494 - 649
  6: 72,  // 650 - 721
  7: 88,  // 722 - 809
  8: 96,  // 810 - 905 (Galar: 810-898, Hisui: 899-905)
  9: 120, // 906 - 1025
};

export const SPECIAL_DISPLAY_NAMES: Record<string, string> = {
  'nidoran-f': 'Nidoran♀',
  'nidoran-m': 'Nidoran♂',
  'mr-mime': 'Mr. Mime',
  'mr-rime': 'Mr. Rime',
  'mime-jr': 'Mime Jr.',
  'ho-oh': 'Ho-Oh',
  'porygon-z': 'Porygon-Z',
  'type-null': 'Type: Null',
  'jangmo-o': 'Jangmo-o',
  'hakamo-o': 'Hakamo-o',
  'kommo-o': 'Kommo-o',
  'tapu-koko': 'Tapu Koko',
  'tapu-lele': 'Tapu Lele',
  'tapu-bulu': 'Tapu Bulu',
  'tapu-fini': 'Tapu Fini',
  'wo-chien': 'Wo-Chien',
  'chien-pao': 'Chien-Pao',
  'ting-lu': 'Ting-Lu',
  'chi-yu': 'Chi-Yu',
  farfetchd: "Farfetch'd",
  sirfetchd: "Sirfetch'd",
  flabebe: 'Flabébé',
};

export const BASE_STAT_ORDER = [
  'hp',
  'attack',
  'defense',
  'special-attack',
  'special-defense',
  'speed',
] as const;

