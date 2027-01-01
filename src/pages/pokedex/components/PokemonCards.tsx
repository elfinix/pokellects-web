import React, { useState } from 'react';
import { ChevronRight, HelpCircle } from 'lucide-react';
import { Pokemon } from '@/types/pokemon';
import { POKEMON_TYPE_THEMES, TypeColorMeta } from '@/styles/theme';

export const PokemonCardSkeleton: React.FC = React.memo(() => (
  <div
    style={{ contentVisibility: 'auto', containIntrinsicSize: '0 195px' } as React.CSSProperties}
    className="relative p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 bg-white/95 flex flex-col items-center justify-between text-center overflow-hidden select-none min-h-[195px]"
  >
    <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-slate-100/80 to-transparent pointer-events-none z-10" />
    <div className="w-full flex items-center justify-between relative z-0">
      <div className="w-12 h-3.5 rounded-md bg-slate-100 animate-pulse" />
      <div className="w-8 h-3 rounded-md bg-slate-100 animate-pulse" />
    </div>
    <div className="relative w-20 h-20 sm:w-22 sm:h-22 flex items-center justify-center my-2 z-0">
      <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-slate-100/90 animate-pulse" />
    </div>
    <div className="w-full space-y-1.5 flex flex-col items-center relative z-0">
      <div className="w-20 h-3.5 rounded-md bg-slate-100 animate-pulse" />
      <div className="flex items-center gap-1.5 justify-center">
        <div className="w-10 h-3.5 rounded-md bg-slate-100 animate-pulse" />
        <div className="w-10 h-3.5 rounded-md bg-slate-100 animate-pulse" />
      </div>
    </div>
  </div>
));

export const UndiscoveredPokemonCard: React.FC<{ poke: Pokemon }> = React.memo(({ poke }) => (
  <div
    style={{ contentVisibility: 'auto', containIntrinsicSize: '0 195px' } as React.CSSProperties}
    className="group relative p-4 rounded-2xl border border-dashed border-slate-200/90 dark:border-slate-800/80 bg-gradient-to-b from-white/70 via-slate-50/50 to-slate-100/40 dark:from-slate-900/90 dark:via-slate-900/60 dark:to-slate-950/80 hover:border-slate-300 dark:hover:border-slate-700 flex flex-col items-center justify-between text-center select-none transition-all duration-150 ease-out min-h-[195px]"
  >
    <div className="w-full flex items-center justify-between">
      <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800/80 text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500">
        #{String(poke.id).padStart(4, '0')}
      </span>
      <span className="text-[9px] uppercase tracking-wider font-semibold text-slate-300 dark:text-slate-600">
        Gen {poke.generation}
      </span>
    </div>

    <div className="my-3 relative flex items-center justify-center">
      <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200/60 dark:from-slate-800/90 dark:via-slate-800/40 dark:to-slate-900/90 border border-slate-200/70 dark:border-slate-700/70 flex items-center justify-center group-hover:scale-105 group-hover:border-slate-300 dark:group-hover:border-slate-600 transition-all duration-150 ease-out shadow-xs dark:shadow-[inset_0_1px_3px_rgba(0,0,0,0.5)]">
        <HelpCircle className="w-8 h-8 sm:w-9 sm:h-9 text-slate-300 dark:text-slate-500 group-hover:text-slate-400 dark:group-hover:text-slate-400 transition-colors" />
      </div>
      <div className="absolute inset-0 rounded-2xl border border-slate-200/50 dark:border-slate-700/50 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-200 pointer-events-none" />
    </div>

    <div className="w-full space-y-1">
      <div className="text-sm font-black text-slate-400 dark:text-slate-500 font-display tracking-tight">???</div>
      <div className="inline-block px-2 py-0.5 rounded-full bg-slate-100/80 dark:bg-slate-800/80 text-[9px] font-semibold text-slate-400 dark:text-slate-500 tracking-wide">
        Undiscovered
      </div>
    </div>
  </div>
));

export const RegisteredPokemonCard: React.FC<{
  poke: Pokemon;
  theme: TypeColorMeta;
  onOpenModal: (p: Pokemon) => void;
}> = React.memo(({ poke, theme, onOpenModal }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onOpenModal(poke)}
      style={
        {
          '--type-color': theme.accentHex,
          '--type-bg': `${theme.accentHex}18`,
          contentVisibility: 'auto',
          containIntrinsicSize: '0 195px',
        } as React.CSSProperties
      }
      className="group relative p-3.5 sm:p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300/90 dark:hover:border-slate-700 hover:-translate-y-1.5 active:scale-[0.98] transition-all duration-150 ease-out flex flex-col items-center justify-between text-center cursor-pointer overflow-hidden min-h-[195px]"
    >
      <div className="absolute top-0 inset-x-0 h-1 rounded-t-2xl transition-all duration-150 group-hover:h-1.5" style={{ backgroundColor: theme.accentHex }} />
      <div
        className="absolute -top-6 -right-6 w-24 h-24 rounded-full blur-2xl opacity-20 pointer-events-none transition-opacity duration-150 group-hover:opacity-50"
        style={{ backgroundColor: theme.accentHex }}
      />

      <div className="w-full flex items-center justify-between text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500 relative z-10">
        <span className="px-2 py-0.5 rounded-md bg-slate-100/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 transition-colors duration-150 font-bold group-hover:text-[var(--type-color)] group-hover:bg-[var(--type-bg)]">
          #{String(poke.id).padStart(4, '0')}
        </span>
        <span className="text-[9px] uppercase tracking-wider font-semibold text-slate-400 dark:text-slate-500">
          Gen {poke.generation}
        </span>
      </div>

      <div className="relative w-20 h-20 sm:w-22 sm:h-22 flex items-center justify-center my-1.5">
        <div className="absolute inset-0 rounded-full bg-slate-50/80 dark:bg-slate-800/60 group-hover:bg-slate-100/60 dark:group-hover:bg-slate-800/90 scale-75 group-hover:scale-95 transition-all duration-150" />
        {!imageLoaded && <div className="absolute w-14 h-14 rounded-full bg-slate-200/70 dark:bg-slate-700/70 animate-pulse z-0" />}
        <img
          src={poke.spriteUrl}
          alt={poke.displayName}
          onLoad={() => setImageLoaded(true)}
          className={`w-18 h-18 sm:w-20 sm:h-20 object-contain group-hover:scale-115 transition-all duration-150 ease-out relative z-10 ${
            imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="w-full space-y-2 relative z-10">
        <div className="text-xs sm:text-sm font-black text-slate-900 dark:text-white font-display truncate transition-colors duration-150 group-hover:text-[var(--type-color)]">
          {poke.displayName}
        </div>
        <div className="flex items-center justify-center gap-1.5 flex-wrap">
          {poke.types.map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider text-white transition-transform duration-150 group-hover:scale-105"
              style={{ backgroundColor: POKEMON_TYPE_THEMES[t].accentHex }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
});

export const PokemonRowSkeleton: React.FC = React.memo(() => (
  <div
    style={{ contentVisibility: 'auto', containIntrinsicSize: '0 56px' } as React.CSSProperties}
    className="relative p-2.5 sm:p-3 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 flex items-center justify-between overflow-hidden select-none min-h-[56px]"
  >
    <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-slate-100/80 to-transparent pointer-events-none z-10" />
    <div className="flex items-center gap-3 relative z-0">
      <div className="w-12 h-4 rounded-md bg-slate-100 dark:bg-slate-800 animate-pulse" />
      <div className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 animate-pulse" />
      <div className="w-24 sm:w-32 h-4 rounded-md bg-slate-100 dark:bg-slate-800 animate-pulse" />
    </div>
    <div className="flex items-center gap-2 relative z-0">
      <div className="w-12 h-4 rounded-md bg-slate-100 dark:bg-slate-800 animate-pulse" />
      <div className="w-10 h-4 rounded-md bg-slate-100 dark:bg-slate-800 animate-pulse" />
    </div>
  </div>
));

export const UndiscoveredPokemonRow: React.FC<{ poke: Pokemon }> = React.memo(({ poke }) => (
  <div
    style={{ contentVisibility: 'auto', containIntrinsicSize: '0 56px' } as React.CSSProperties}
    className="group relative p-2.5 sm:p-3 rounded-2xl border border-dashed border-slate-200/90 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/40 flex items-center justify-between text-left select-none transition-colors min-h-[56px]"
  >
    <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
      <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500 shrink-0">
        #{String(poke.id).padStart(4, '0')}
      </span>
      <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-center shrink-0">
        <HelpCircle className="w-4 h-4 text-slate-300 dark:text-slate-600" />
      </div>
      <div className="min-w-0">
        <span className="text-xs sm:text-sm font-black text-slate-400 dark:text-slate-500 font-display block">???</span>
        <span className="text-[9px] uppercase font-semibold text-slate-400 dark:text-slate-600 sm:hidden block">
          Gen {poke.generation}
        </span>
      </div>
    </div>
    <div className="flex items-center gap-2 sm:gap-3 shrink-0">
      <span className="px-2 py-0.5 rounded-full bg-slate-100/90 dark:bg-slate-800/90 text-[9px] font-semibold text-slate-400 dark:text-slate-500">
        Undiscovered
      </span>
      <span className="hidden sm:inline-block px-2 py-0.5 rounded-md bg-slate-100/60 dark:bg-slate-800/60 text-[10px] font-mono font-semibold text-slate-400 dark:text-slate-600">
        Gen {poke.generation}
      </span>
    </div>
  </div>
));

export const RegisteredPokemonRow: React.FC<{
  poke: Pokemon;
  theme: TypeColorMeta;
  onOpenModal: (p: Pokemon) => void;
}> = React.memo(({ poke, theme, onOpenModal }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onOpenModal(poke)}
      style={
        {
          '--type-color': theme.accentHex,
          '--type-bg': `${theme.accentHex}18`,
          contentVisibility: 'auto',
          containIntrinsicSize: '0 56px',
        } as React.CSSProperties
      }
      className="group relative w-full p-2.5 sm:p-3 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300/90 dark:hover:border-slate-700 hover:bg-slate-50/90 dark:hover:bg-slate-850 hover:shadow-xs transition-all duration-150 ease-out flex items-center justify-between text-left cursor-pointer overflow-hidden min-h-[56px]"
    >
      <div className="absolute left-0 inset-y-0 w-1 rounded-l-2xl transition-all duration-150 group-hover:w-1.5" style={{ backgroundColor: theme.accentHex }} />

      <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0 pl-1.5">
        <span className="px-2 py-0.5 rounded-md bg-slate-100/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 transition-colors duration-150 font-bold text-[10px] font-mono group-hover:text-[var(--type-color)] group-hover:bg-[var(--type-bg)] shrink-0">
          #{String(poke.id).padStart(4, '0')}
        </span>

        <div className="relative w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center shrink-0">
          {!imageLoaded && <div className="absolute w-7 h-7 rounded-full bg-slate-200/70 dark:bg-slate-700/70 animate-pulse" />}
          <img
            src={poke.spriteUrl}
            alt={poke.displayName}
            onLoad={() => setImageLoaded(true)}
            className={`w-9 h-9 sm:w-10 sm:h-10 object-contain group-hover:scale-115 transition-transform duration-150 relative z-10 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="min-w-0">
          <span className="text-xs sm:text-sm font-black text-slate-900 dark:text-white font-display truncate block group-hover:text-[var(--type-color)] transition-colors">
            {poke.displayName}
          </span>
          <span className="text-[9px] uppercase font-semibold text-slate-400 dark:text-slate-500 sm:hidden block">
            Gen {poke.generation}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <div className="flex items-center gap-1">
          {poke.types.map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider text-white transition-transform duration-150 group-hover:scale-105"
              style={{ backgroundColor: POKEMON_TYPE_THEMES[t].accentHex }}
            >
              {t}
            </span>
          ))}
        </div>
        <span className="hidden sm:inline-block px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400">
          Gen {poke.generation}
        </span>
        <ChevronRight className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:text-slate-600 dark:group-hover:text-slate-300 group-hover:translate-x-0.5 transition-all" />
      </div>
    </button>
  );
});
