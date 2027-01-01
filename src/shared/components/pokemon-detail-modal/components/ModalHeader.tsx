import React from 'react';
import { motion } from 'motion/react';
import { Lock, X } from 'lucide-react';
import { Pokemon } from '@/types/pokemon';
import { PokeballChalkMark } from '@/shared/components/PokeballChalkMark';
import { ModalTab, TAB_ITEMS } from '../pokemon-detail-modal.constants';

interface ModalHeaderProps {
  pokemon: Pokemon;
  isEffectivelyRegistered: boolean;
  isNewlyRegistered: boolean;
  activeTab: ModalTab;
  activeTabBgColor: string;
  onSelectTab: (tab: ModalTab) => void;
  onClose: () => void;
}

export const ModalHeader: React.FC<ModalHeaderProps> = ({
  pokemon,
  isEffectivelyRegistered,
  isNewlyRegistered,
  activeTab,
  activeTabBgColor,
  onSelectTab,
  onClose,
}) => {
  return (
    <>
      <div className="flex items-start justify-between relative z-10 pt-1 sm:pt-0 pb-1">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500">
              #{String(pokemon.id).padStart(4, '0')}
            </span>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60">
              Gen {pokemon.generation}
            </span>
            {pokemon.isLegendary && (
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-900/60">
                Legendary
              </span>
            )}
            {pokemon.isMythical && (
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950/40 text-purple-800 dark:text-purple-300 border border-purple-200 dark:border-purple-900/60">
                Mythical
              </span>
            )}
            {!isEffectivelyRegistered && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 border border-slate-200 dark:border-slate-700 text-[10px] font-semibold">
                <Lock className="w-3 h-3 text-slate-400 dark:text-slate-500" />
                <span>UNDISCOVERED</span>
              </span>
            )}
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-slate-100 font-display tracking-tight">
            {pokemon.displayName}
          </h2>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{pokemon.genus}</p>
        </div>

        <div className="flex items-center gap-3">
          {isNewlyRegistered ? (
            <PokeballChalkMark status="newly-registered" size="sm" animateStamp={true} className="shrink-0" />
          ) : isEffectivelyRegistered ? (
            <PokeballChalkMark
              status="registered"
              size="xs"
              className="shrink-0 opacity-70 hover:opacity-100 transition-opacity"
            />
          ) : null}

          <button
            type="button"
            onClick={onClose}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 border border-slate-200/80 dark:border-slate-700 transition-colors cursor-pointer"
            title="Close (Esc)"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="relative z-10 pt-3 pb-1">
        <div className="grid grid-cols-2 sm:flex sm:w-full items-center gap-1.5 p-1 bg-slate-100/80 dark:bg-slate-950/60 rounded-2xl border border-slate-200/80 dark:border-slate-800 text-xs">
          {TAB_ITEMS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={`relative w-full sm:flex-1 py-2 px-2 sm:px-3 rounded-xl transition-colors duration-150 flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer select-none font-semibold ${
                  isActive
                    ? 'text-white font-bold'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-200/50 dark:hover:bg-slate-800/50'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeModalTabIndicator"
                    className="absolute inset-0 rounded-xl shadow-xs"
                    style={{ backgroundColor: activeTabBgColor }}
                    transition={{ type: 'spring', bounce: 0.15, duration: 0.28 }}
                  />
                )}
                <Icon className={`relative z-10 w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400 dark:text-slate-500'}`} />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};

