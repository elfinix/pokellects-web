import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Pokemon } from '@/types/pokemon';
import { ChalkRegisteredStamp } from '@/shared/components/ChalkRegisteredStamp';

interface ModalFooterProps {
  showNavigation: boolean;
  prevPokemon: Pokemon | null;
  nextPokemon: Pokemon | null;
  isNewlyRegistered: boolean;
  onNavigatePokemon?: (pokemon: Pokemon) => void;
}

export const ModalFooter: React.FC<ModalFooterProps> = ({
  showNavigation,
  prevPokemon,
  nextPokemon,
  isNewlyRegistered,
  onNavigatePokemon,
}) => {
  return (
    <div className="mt-3 pt-3.5 sm:mt-0 sm:pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 sm:gap-3 relative z-10">
      {showNavigation ? (
        <>
          <button
            type="button"
            disabled={!prevPokemon}
            onClick={() => prevPokemon && onNavigatePokemon && onNavigatePokemon(prevPokemon)}
            className={`flex items-center justify-center gap-1 w-14 sm:w-16 h-9.5 sm:h-10.5 px-1.5 sm:px-2 rounded-2xl border transition-all duration-150 shrink-0 ${
              prevPokemon
                ? 'bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer active:scale-95 shadow-2xs'
                : 'opacity-20 border-dashed border-slate-200 dark:border-slate-800 bg-transparent text-slate-400 dark:text-slate-600 cursor-not-allowed'
            }`}
            title={prevPokemon ? `Previous: #${prevPokemon.id} ${prevPokemon.displayName}` : 'No previous registered Pokémon'}
            aria-label={prevPokemon ? `Previous Pokémon: ${prevPokemon.displayName}` : 'No previous registered Pokémon'}
          >
            <ChevronLeft className="w-3.5 h-3.5 shrink-0 text-slate-500 dark:text-slate-400" />
            {prevPokemon ? (
              <img
                src={prevPokemon.spriteUrl}
                alt={prevPokemon.displayName}
                className="w-6.5 h-6.5 sm:w-7.5 sm:h-7.5 object-contain drop-shadow-xs"
                loading="lazy"
              />
            ) : (
              <div className="w-6.5 h-6.5 sm:w-7.5 sm:h-7.5" />
            )}
          </button>

          {isNewlyRegistered ? (
            <div className="flex-1 flex items-center justify-center px-1">
              <ChalkRegisteredStamp isNew={true} />
            </div>
          ) : (
            <div className="flex-1" />
          )}

          <button
            type="button"
            disabled={!nextPokemon}
            onClick={() => nextPokemon && onNavigatePokemon && onNavigatePokemon(nextPokemon)}
            className={`flex items-center justify-center gap-1 w-14 sm:w-16 h-9.5 sm:h-10.5 px-1.5 sm:px-2 rounded-2xl border transition-all duration-150 shrink-0 ${
              nextPokemon
                ? 'bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer active:scale-95 shadow-2xs'
                : 'opacity-20 border-dashed border-slate-200 dark:border-slate-800 bg-transparent text-slate-400 dark:text-slate-600 cursor-not-allowed'
            }`}
            title={nextPokemon ? `Next: #${nextPokemon.id} ${nextPokemon.displayName}` : 'No next registered Pokémon'}
            aria-label={nextPokemon ? `Next Pokémon: ${nextPokemon.displayName}` : 'No next registered Pokémon'}
          >
            {nextPokemon ? (
              <img
                src={nextPokemon.spriteUrl}
                alt={nextPokemon.displayName}
                className="w-6.5 h-6.5 sm:w-7.5 sm:h-7.5 object-contain drop-shadow-xs"
                loading="lazy"
              />
            ) : (
              <div className="w-6.5 h-6.5 sm:w-7.5 sm:h-7.5" />
            )}
            <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-500 dark:text-slate-400" />
          </button>
        </>
      ) : (
        <div className="w-full flex items-center justify-center py-1">
          <ChalkRegisteredStamp isNew={isNewlyRegistered} />
        </div>
      )}
    </div>
  );
};

