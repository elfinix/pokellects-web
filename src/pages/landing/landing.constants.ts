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

