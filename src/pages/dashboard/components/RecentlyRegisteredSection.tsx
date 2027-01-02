import React from 'react';
import { ArrowRight, Award } from 'lucide-react';
import { Pokemon } from '@/types/pokemon';
import { WorkspaceTab } from '@/shared/components';
import { DASHBOARD_COPY } from '../Dashboard.constants';
import { DASHBOARD_STYLES } from '../Dashboard.styles';

interface RecentlyRegisteredSectionProps {
  recentlyRegisteredList: Pokemon[];
  onOpenModal: (pokemon: Pokemon) => void;
  onNavigate: (tab: WorkspaceTab) => void;
}

export const RecentlyRegisteredSection: React.FC<RecentlyRegisteredSectionProps> = ({
  recentlyRegisteredList,
  onOpenModal,
  onNavigate,
}) => {
  return (
    <div className={DASHBOARD_STYLES.recentCard}>
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Award className="w-4 h-4 text-red-600 dark:text-red-400" />
            <span>{DASHBOARD_COPY.recent.title}</span>
          </h3>
          <p className="text-xs text-slate-400 dark:text-slate-500">
            {DASHBOARD_COPY.recent.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('pokedex')}
          className="text-xs font-bold text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 flex items-center gap-1 cursor-pointer transition-colors"
        >
          <span>{DASHBOARD_COPY.recent.viewAllButton}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {recentlyRegisteredList.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {recentlyRegisteredList.slice(0, 6).map((poke) => (
            <button
              key={poke.id}
              type="button"
              onClick={() => onOpenModal(poke)}
              className="p-3.5 rounded-2xl bg-slate-50/70 dark:bg-slate-800/70 hover:bg-white dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-xs transition-all text-center flex flex-col items-center justify-between cursor-pointer group"
            >
              <span className="text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                #{String(poke.id).padStart(4, '0')}
              </span>
              <img
                src={poke.spriteUrl}
                alt={poke.displayName}
                className="w-14 h-14 object-contain my-1.5 group-hover:scale-110 group-hover:-translate-y-0.5 transition-transform duration-300 drop-shadow-xs"
              />
              <div className="w-full">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate block group-hover:text-slate-950 dark:group-hover:text-white">
                  {poke.displayName}
                </span>
                <span className="text-[9px] text-red-600 dark:text-red-400 font-semibold uppercase tracking-wider">
                  {poke.types[0]}
                </span>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-xs text-slate-400 dark:text-slate-500 italic">
          {DASHBOARD_COPY.recent.emptyState}
        </div>
      )}
    </div>
  );
};

