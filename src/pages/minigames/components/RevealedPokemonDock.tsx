import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Pokemon } from '@/types/pokemon';
import { POKEMON_TYPE_THEMES } from '@/styles/theme';
import { MINIGAMES_COPY } from '../Minigames.constants';
import { MINIGAMES_STYLES } from '../Minigames.styles';

interface RevealedPokemonDockProps {
  pokemon: Pokemon;
  idBadgeClass: string;
  nextButtonClass: string;
  onViewDex: (pokemon: Pokemon) => void;
  onNextRound: () => void;
}

export const RevealedPokemonDock: React.FC<RevealedPokemonDockProps> = ({
  pokemon,
  idBadgeClass,
  nextButtonClass,
  onViewDex,
  onNextRound,
}) => {
  return (
    <motion.div
      key="revealed-panel"
      initial={{ opacity: 0, scale: 0.98, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98, y: -8 }}
      transition={{ duration: 0.2 }}
      className={MINIGAMES_STYLES.revealedDockCard}
    >
      <div className="flex items-center justify-center sm:justify-start gap-2.5 sm:gap-3 w-full sm:w-auto min-w-0">
        <span className={`font-mono text-xs font-bold px-2.5 py-1 rounded-lg border shrink-0 ${idBadgeClass}`}>
          #{String(pokemon.id).padStart(4, '0')}
        </span>
        <span className="text-base sm:text-lg font-black text-slate-900 dark:text-slate-100 font-display tracking-tight truncate whitespace-nowrap">
          {pokemon.displayName}
        </span>

        <div className="flex items-center gap-1 shrink-0">
          {pokemon.types.map((t) => {
            const theme = POKEMON_TYPE_THEMES[t];
            return (
              <span
                key={t}
                className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${
                  theme ? theme.border : 'border-slate-200 dark:border-slate-700'
                } ${theme ? theme.badgeBg : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'}`}
              >
                {theme ? theme.name : t}
              </span>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-2.5 w-full sm:w-auto shrink-0">
        <button
          type="button"
          onClick={() => onViewDex(pokemon)}
          className="flex-1 sm:flex-initial justify-center px-4 py-2.5 rounded-xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-xs flex items-center gap-1.5 cursor-pointer transition-colors active:scale-95"
        >
          <BookOpen className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
          <span className="whitespace-nowrap">{MINIGAMES_COPY.revealedDock.viewDexButton}</span>
        </button>

        <button
          type="button"
          onClick={onNextRound}
          className={`flex-1 sm:flex-initial justify-center px-5 py-2.5 rounded-xl text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-all active:scale-95 shadow-sm ${nextButtonClass}`}
        >
          <span className="whitespace-nowrap">{MINIGAMES_COPY.revealedDock.nextPokemonButton}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
};

