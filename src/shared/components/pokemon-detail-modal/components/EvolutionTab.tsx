import React from 'react';
import { motion } from 'motion/react';
import { GitBranch } from 'lucide-react';
import { EvolutionNode, Pokemon } from '@/types/pokemon';
import { getEvolutionStage } from '../pokemon-detail-modal.utils';
import { EvolutionBranchRenderer } from './EvolutionBranchRenderer';

interface EvolutionTabProps {
  pokemon: Pokemon;
  accentHex: string;
  activeTabBgColor: string;
  evolutionTree: EvolutionNode | null;
  isLoadingEvolution: boolean;
  unlockedIds: number[];
  onNavigatePokemon?: (pokemon: Pokemon) => void;
}

export const EvolutionTab: React.FC<EvolutionTabProps> = ({
  pokemon,
  accentHex,
  activeTabBgColor,
  evolutionTree,
  isLoadingEvolution,
  unlockedIds,
  onNavigatePokemon,
}) => {
  return (
    <motion.div
      key="evolution"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      className="flex flex-col sm:justify-between gap-3 text-left pt-0.5 sm:h-full"
    >
      <div className="flex items-center justify-between shrink-0 px-0.5">
        <div className="space-y-0.5">
          <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200">Evolutionary Lineage & Taxonomy</h3>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Family tree and branch progression requirements:
          </p>
        </div>
      </div>

      <div className="w-full bg-slate-50/70 dark:bg-slate-950/60 rounded-3xl border border-slate-200/80 dark:border-slate-800 overflow-x-auto relative sm:flex-1 min-h-[160px] flex">
        <div className="w-max min-w-full m-auto flex items-center p-3 sm:p-4 sm:h-full">
          {isLoadingEvolution ? (
            <div className="m-auto flex flex-col items-center justify-center gap-3 py-6">
              <div className="w-7 h-7 rounded-full border-2 border-slate-400 border-t-transparent animate-spin" />
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium font-mono">
                Tracing evolutionary lineage...
              </span>
            </div>
          ) : evolutionTree && evolutionTree.evolvesTo && evolutionTree.evolvesTo.length > 0 ? (
            <div className="m-auto flex items-center py-2 px-2 shrink-0">
              <EvolutionBranchRenderer
                node={evolutionTree}
                currentPokemonId={pokemon.id}
                unlockedIds={unlockedIds}
                activeTabBgColor={activeTabBgColor}
                onSelectPokemon={(p) => onNavigatePokemon && onNavigatePokemon(p)}
              />
            </div>
          ) : (
            <div className="m-auto flex flex-col items-center justify-center text-center p-4 space-y-2 max-w-sm">
              <div className="relative w-20 h-20 flex items-center justify-center">
                <div className="absolute bottom-2 w-16 h-4 rounded-[50%] bg-slate-200 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 shadow-xs" />
                <img
                  src={pokemon.spriteUrl}
                  alt={pokemon.displayName}
                  className="w-16 h-16 object-contain drop-shadow-sm relative z-10"
                />
              </div>
              <div className="space-y-0.5">
                <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">{pokemon.displayName}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  This species does not evolve into or from any other Pokémon.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="p-2 sm:px-3.5 sm:py-2 rounded-2xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 shadow-2xs flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <GitBranch className="w-3.5 h-3.5" style={{ color: accentHex }} />
          <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Taxonomy Status:</span>
          <span className="text-xs font-mono font-bold text-slate-900 dark:text-slate-100 px-2 py-0.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-2xs">
            {getEvolutionStage(evolutionTree, pokemon.id)}
          </span>
        </div>

        <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500 hidden sm:inline">
          Click any unlocked species to navigate
        </span>
      </div>
    </motion.div>
  );
};

