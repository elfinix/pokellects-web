import React from 'react';
import { ArrowRight, HelpCircle, Lock } from 'lucide-react';
import { EvolutionNode, Pokemon } from '@/types/pokemon';
import { POKEMON_TYPE_THEMES } from '@/styles/theme';
import { getPokemonById } from '@/services/pokemonIndex';

const EvolutionTriggerBadge: React.FC<{ child: EvolutionNode }> = ({ child }) => {
  const text =
    child.evolutionDetailsText ||
    (child.minLevel
      ? `Lv. ${child.minLevel}`
      : child.item
        ? child.item.replace(/-/g, ' ')
        : child.trigger
          ? child.trigger.replace(/-/g, ' ')
          : 'Evolution');

  return (
    <div
      className="flex items-center justify-center text-[8.5px] sm:text-[10px] font-bold font-mono text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-lg sm:rounded-xl border border-slate-200/90 dark:border-slate-700 shadow-2xs whitespace-nowrap max-w-[110px] sm:max-w-[150px] truncate select-none shrink-0"
      title={text}
    >
      <span>{text}</span>
    </div>
  );
};

interface EvolutionBranchRendererProps {
  node: EvolutionNode;
  currentPokemonId: number;
  unlockedIds: number[];
  activeTabBgColor?: string;
  onSelectPokemon: (pokemon: Pokemon) => void;
}

export const EvolutionBranchRenderer: React.FC<EvolutionBranchRendererProps> = ({
  node,
  currentPokemonId,
  unlockedIds,
  activeTabBgColor,
  onSelectPokemon,
}) => {
  const isUnlocked = unlockedIds.includes(node.id);
  const isCurrent = node.id === currentPokemonId;
  const pokemonData = isUnlocked ? getPokemonById(node.id) : null;
  const hasEvolutions = !!(node.evolvesTo && node.evolvesTo.length > 0);
  const isMultiBranch = hasEvolutions && node.evolvesTo!.length > 1;

  const renderCard = () => (
    <div className="flex flex-col items-center shrink-0">
      {isUnlocked && pokemonData ? (
        <button
          type="button"
          onClick={() => onSelectPokemon(pokemonData)}
          className={`group p-2 sm:p-2.5 rounded-2xl border transition-all duration-200 flex flex-col items-center justify-between text-center w-23 sm:w-28 h-33 sm:h-40 cursor-pointer relative shadow-2xs shrink-0 ${
            isCurrent
              ? 'bg-white dark:bg-slate-800 border-slate-400 dark:border-slate-600 ring-2 ring-offset-1 dark:ring-offset-slate-900 shadow-sm'
              : 'bg-white dark:bg-slate-800/90 hover:bg-slate-50 dark:hover:bg-slate-700/80 border-slate-200/90 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:scale-105'
          }`}
          style={isCurrent ? { borderColor: activeTabBgColor } : undefined}
          title={`View #${pokemonData.id} ${pokemonData.displayName}`}
        >
          {isCurrent && (
            <span
              className="absolute -top-2 px-1.5 py-0.5 rounded-full text-[8px] font-black uppercase text-white tracking-wider shadow-xs z-20"
              style={{ backgroundColor: activeTabBgColor || '#0f172a' }}
            >
              Viewing
            </span>
          )}
          <div className="w-12 h-12 sm:w-15 sm:h-15 relative flex items-center justify-center my-0.5 shrink-0">
            <div className="absolute bottom-0.5 w-10 sm:w-13 h-3 sm:h-3.5 rounded-[50%] bg-slate-100 dark:bg-slate-700 border border-slate-200/60 dark:border-slate-600/60 shadow-2xs" />
            <img
              src={pokemonData.spriteUrl}
              alt={pokemonData.displayName}
              className="w-11 h-11 sm:w-14 sm:h-14 object-contain relative z-10 transition-transform group-hover:scale-105"
              loading="lazy"
            />
          </div>
          <div className="space-y-0.5 w-full">
            <span className="text-[10.5px] sm:text-[11px] font-bold text-slate-900 dark:text-slate-100 block truncate">
              {pokemonData.displayName}
            </span>
            <span className="text-[8.5px] sm:text-[9px] font-mono font-medium text-slate-400 dark:text-slate-500 block">
              #{String(pokemonData.id).padStart(4, '0')}
            </span>
          </div>
          <div className="flex items-center gap-1 mt-0.5 justify-center flex-wrap">
            {pokemonData.types.map((t) => (
              <span
                key={t}
                className="px-1.5 py-0.5 rounded text-[7.5px] sm:text-[8px] font-bold text-white uppercase shadow-2xs"
                style={{ backgroundColor: POKEMON_TYPE_THEMES[t].accentHex }}
              >
                {t}
              </span>
            ))}
          </div>
        </button>
      ) : (
        <div
          className="p-2 sm:p-2.5 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-100/70 dark:bg-slate-800/50 flex flex-col items-center justify-between text-center w-23 sm:w-28 h-33 sm:h-40 select-none shrink-0"
          title="Undiscovered Pokémon — register this species in your Pokédex to unlock"
        >
          <div className="w-12 h-12 sm:w-15 sm:h-15 rounded-2xl bg-slate-200/60 dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600 flex items-center justify-center my-0.5 shrink-0">
            <HelpCircle className="w-5 h-5 sm:w-7 sm:h-7 text-slate-400 dark:text-slate-500" />
          </div>
          <div className="space-y-1 w-full mt-0.5">
            <span className="text-[10.5px] sm:text-[11px] font-bold text-slate-400 dark:text-slate-500 block font-mono">
              ???
            </span>
            <div className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-slate-200 dark:bg-slate-700 text-[8px] font-semibold text-slate-500 dark:text-slate-400">
              <Lock className="w-2.5 h-2.5" />
              <span>Undiscovered</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  if (!hasEvolutions) return renderCard();

  if (!isMultiBranch) {
    const singleChild = node.evolvesTo![0];
    return (
      <div className="flex items-center shrink-0">
        {renderCard()}
        <div className="flex items-center px-0.5 sm:px-1 shrink-0">
          <div className="w-2 sm:w-3.5 h-[2px] bg-slate-300 dark:bg-slate-700" />
          <EvolutionTriggerBadge child={singleChild} />
          <div className="w-2 sm:w-3.5 h-[2px] bg-slate-300 dark:bg-slate-700" />
          <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 -ml-1 text-slate-400 dark:text-slate-500 shrink-0" />
        </div>
        <EvolutionBranchRenderer
          node={singleChild}
          currentPokemonId={currentPokemonId}
          unlockedIds={unlockedIds}
          activeTabBgColor={activeTabBgColor}
          onSelectPokemon={onSelectPokemon}
        />
      </div>
    );
  }

  return (
    <div className="flex items-center shrink-0">
      {renderCard()}
      <div className="w-2.5 sm:w-5 h-[2px] bg-slate-300 dark:bg-slate-700 shrink-0" />
      <div className="flex flex-col shrink-0">
        {node.evolvesTo!.map((child, idx) => {
          const isFirst = idx === 0;
          const isLast = idx === node.evolvesTo!.length - 1;

          return (
            <div key={child.id} className="relative flex items-center py-1.5 sm:py-2 pl-3 sm:pl-6 shrink-0">
              <div
                className={`absolute left-0 w-[2px] bg-slate-300 dark:bg-slate-700 ${
                  isFirst ? 'top-1/2 bottom-0 rounded-tl-sm' : isLast ? 'top-0 bottom-1/2 rounded-bl-sm' : 'top-0 bottom-0'
                }`}
              />
              <div className="absolute left-0 top-1/2 w-3 sm:w-6 h-[2px] bg-slate-300 dark:bg-slate-700" />
              <div className="flex items-center px-0.5 sm:px-1 shrink-0">
                <EvolutionTriggerBadge child={child} />
                <div className="w-1.5 sm:w-3 h-[2px] bg-slate-300 dark:bg-slate-700" />
                <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 -ml-1 text-slate-400 dark:text-slate-500 shrink-0" />
              </div>
              <EvolutionBranchRenderer
                node={child}
                currentPokemonId={currentPokemonId}
                unlockedIds={unlockedIds}
                activeTabBgColor={activeTabBgColor}
                onSelectPokemon={onSelectPokemon}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

