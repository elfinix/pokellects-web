import React from 'react';

export interface BadgeItem {
  id: string;
  name: string;
  creativeTitle: string;
  location: string;
  type: string;
  color: string;
  renderSvg: () => React.ReactNode;
}

export const KANTO_BADGES: BadgeItem[] = [
  {
    id: 'boulder',
    name: 'Boulder Badge',
    creativeTitle: 'Robust Foundation',
    location: 'Pewter Gym',
    type: 'Rock',
    color: '#64748b',
    renderSvg: () => (
      <svg viewBox="0 0 40 40" className="w-full h-full drop-shadow-xs">
        <polygon points="12,4 28,4 36,12 36,28 28,36 12,36 4,28 4,12" fill="#5a7d7c" stroke="#1e293b" strokeWidth="1.6" strokeLinejoin="round" />
        <polygon points="14.5,10 25.5,10 30,14.5 30,25.5 25.5,30 14.5,30 10,25.5 10,14.5" fill="#4a6b6a" stroke="#1e293b" strokeWidth="1.2" />
        <line x1="12" y1="4" x2="14.5" y2="10" stroke="#1e293b" strokeWidth="1.2" />
        <line x1="28" y1="4" x2="25.5" y2="10" stroke="#1e293b" strokeWidth="1.2" />
        <line x1="36" y1="12" x2="30" y2="14.5" stroke="#1e293b" strokeWidth="1.2" />
        <line x1="36" y1="28" x2="30" y2="25.5" stroke="#1e293b" strokeWidth="1.2" />
        <line x1="28" y1="36" x2="25.5" y2="30" stroke="#1e293b" strokeWidth="1.2" />
        <line x1="12" y1="36" x2="14.5" y2="30" stroke="#1e293b" strokeWidth="1.2" />
        <line x1="4" y1="28" x2="10" y2="25.5" stroke="#1e293b" strokeWidth="1.2" />
        <line x1="4" y1="12" x2="10" y2="14.5" stroke="#1e293b" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    id: 'cascade',
    name: 'Cascade Badge',
    creativeTitle: 'Fluid Flow',
    location: 'Cerulean Gym',
    type: 'Water',
    color: '#38bdf8',
    renderSvg: () => (
      <svg viewBox="0 0 40 40" className="w-full h-full drop-shadow-xs">
        <path d="M20,4 C20,4 34,18 34,26.5 C34,33.5 27.5,37 20,37 C12.5,37 6,33.5 6,26.5 C6,18 20,4 20,4 Z" fill="#85c7f2" stroke="#1e293b" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M15,22 C15,17 20,10 20,10 C20,10 25,17 25,22 C25,25.5 22.8,28 20,28 C17.2,28 15,25.5 15,22 Z" fill="#ffffff" opacity="0.35" />
      </svg>
    ),
  },
  {
    id: 'thunder',
    name: 'Thunder Badge',
    creativeTitle: 'Fast Velocity',
    location: 'Vermilion Gym',
    type: 'Electric',
    color: '#facc15',
    renderSvg: () => (
      <svg viewBox="0 0 40 40" className="w-full h-full drop-shadow-xs">
        <polygon points="20,2 24.5,7.5 32.5,4 32.5,12 38,16.5 34,23.5 37.5,30 30,31.5 28.5,38 21.5,34 15.5,38 12.5,31.5 4,30.5 7,23.5 2.5,17 8.5,12 7.5,4.5 15.5,7.5" fill="#fef08a" stroke="#1e293b" strokeWidth="1.6" strokeLinejoin="round" />
        <polygon points="14,9 26,9 31,14 31,26 26,31 14,31 9,26 9,14" fill="#e5983b" stroke="#1e293b" strokeWidth="1.3" />
        <polygon points="16,13 24,13 27,16 27,24 24,27 16,27 13,24 13,16" fill="#d97706" stroke="#1e293b" strokeWidth="1" />
        <line x1="14" y1="9" x2="16" y2="13" stroke="#1e293b" strokeWidth="1" />
        <line x1="26" y1="9" x2="24" y2="13" stroke="#1e293b" strokeWidth="1" />
        <line x1="31" y1="14" x2="27" y2="16" stroke="#1e293b" strokeWidth="1" />
        <line x1="31" y1="26" x2="27" y2="24" stroke="#1e293b" strokeWidth="1" />
        <line x1="26" y1="31" x2="24" y2="27" stroke="#1e293b" strokeWidth="1" />
        <line x1="14" y1="31" x2="16" y2="27" stroke="#1e293b" strokeWidth="1" />
        <line x1="9" y1="26" x2="13" y2="24" stroke="#1e293b" strokeWidth="1" />
        <line x1="9" y1="14" x2="13" y2="16" stroke="#1e293b" strokeWidth="1" />
      </svg>
    ),
  },
  {
    id: 'rainbow',
    name: 'Rainbow Badge',
    creativeTitle: 'Prismatic UI',
    location: 'Celadon Gym',
    type: 'Grass',
    color: '#34d399',
    renderSvg: () => (
      <svg viewBox="0 0 40 40" className="w-full h-full drop-shadow-xs">
        <polygon points="17,3 23,3 25,10 15,10" fill="#dc2626" stroke="#1e293b" strokeWidth="1.2" strokeLinejoin="round" />
        <polygon points="27,6 32,10 29,17 23,13" fill="#ea580c" stroke="#1e293b" strokeWidth="1.2" strokeLinejoin="round" />
        <polygon points="31,16 36,20 31,25 25,21" fill="#fde047" stroke="#1e293b" strokeWidth="1.2" strokeLinejoin="round" />
        <polygon points="28,26 31,32 24,34 21,27" fill="#86efac" stroke="#1e293b" strokeWidth="1.2" strokeLinejoin="round" />
        <polygon points="17,37 23,37 24,30 16,30" fill="#22c55e" stroke="#1e293b" strokeWidth="1.2" strokeLinejoin="round" />
        <polygon points="9,31 13,35 19,29 14,25" fill="#38bdf8" stroke="#1e293b" strokeWidth="1.2" strokeLinejoin="round" />
        <polygon points="4,20 9,15 15,19 10,24" fill="#a855f7" stroke="#1e293b" strokeWidth="1.2" strokeLinejoin="round" />
        <polygon points="8,9 13,5 18,12 12,15" fill="#f472b6" stroke="#1e293b" strokeWidth="1.2" strokeLinejoin="round" />
        <circle cx="20" cy="20" r="7.5" fill="#312e81" stroke="#1e293b" strokeWidth="1.3" />
        <path d="M20,15.5 C20.8,17.5 22.5,19.2 24.5,20 C22.5,20.8 20.8,22.5 20,24.5 C19.2,22.5 17.5,20.8 15.5,20 C17.5,19.2 19.2,17.5 20,15.5 Z" fill="#ffffff" />
      </svg>
    ),
  },
  {
    id: 'soul',
    name: 'Soul Badge',
    creativeTitle: 'Passionate Dedication',
    location: 'Fuchsia Gym',
    type: 'Poison',
    color: '#ec4899',
    renderSvg: () => (
      <svg viewBox="0 0 40 40" className="w-full h-full drop-shadow-xs">
        <path d="M20,11 C18,7 13.5,5 9,8 C4.5,11 4,17.5 7,23 C10,28.5 20,35.5 20,35.5 Z" fill="#ec4899" stroke="#1e293b" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M20,11 C22,7 26.5,5 31,8 C35.5,11 36,17.5 33,23 C30,28.5 20,35.5 20,35.5 Z" fill="#d946ef" stroke="#1e293b" strokeWidth="1.6" strokeLinejoin="round" />
        <line x1="20" y1="10.5" x2="20" y2="35.5" stroke="#1e293b" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'marsh',
    name: 'Marsh Badge',
    creativeTitle: 'Deductive Logic',
    location: 'Saffron Gym',
    type: 'Psychic',
    color: '#eab308',
    renderSvg: () => (
      <svg viewBox="0 0 40 40" className="w-full h-full drop-shadow-xs">
        <circle cx="20" cy="20" r="16.5" fill="#eab308" stroke="#1e293b" strokeWidth="1.6" />
        <circle cx="20" cy="20" r="10" fill="#facc15" stroke="#1e293b" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    id: 'volcano',
    name: 'Volcano Badge',
    creativeTitle: 'Relentless Drive',
    location: 'Cinnabar Gym',
    type: 'Fire',
    color: '#f97316',
    renderSvg: () => (
      <svg viewBox="0 0 40 40" className="w-full h-full drop-shadow-xs">
        <path d="M20,5 C21.5,11 25.5,12 28.5,9.5 C29,18 35,16 34.5,25 C34,31.5 28.5,36 20,36 C11.5,36 6,31.5 5.5,25 C5,16 11,18 11.5,9.5 C14.5,12 18.5,11 20,5 Z" fill="#c2410c" stroke="#1e293b" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M20,18 C20,18 26,24.5 26,27.5 C26,30.8 23.3,33.5 20,33.5 C16.7,33.5 14,30.8 14,27.5 C14,24.5 20,18 20,18 Z" fill="#b91c1c" stroke="#1e293b" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'earth',
    name: 'Earth Badge',
    creativeTitle: 'Enduring Dex',
    location: 'Viridian Gym',
    type: 'Ground',
    color: '#22c55e',
    renderSvg: () => (
      <svg viewBox="0 0 40 40" className="w-full h-full drop-shadow-xs">
        <path d="M9,7 L23,7 C23,7 29,10 30,13 L27,14 L32,18 L29,19 L33,24 L29,26 L32,30 L22,30 L22,27 L18,27 L18,24 L14,24 L14,21 L10,21 L10,18 L9,18 Z" fill="#86efac" stroke="#1e293b" strokeWidth="1.6" strokeLinejoin="round" />
        <line x1="28" y1="29" x2="34" y2="35" stroke="#166534" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="28" y1="29" x2="34" y2="35" stroke="#1e293b" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M12,10 L26,27" stroke="#1e293b" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
      </svg>
    ),
  },
];

export const GithubIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

