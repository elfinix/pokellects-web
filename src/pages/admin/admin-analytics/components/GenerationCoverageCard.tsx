import React from 'react';
import { Layers } from 'lucide-react';
import { ALL_KNOWN_POKEMON } from '@/services/pokemonIndex';
import { GenerationCoverageStat } from '../utils/platformAnalytics';
import { ADMIN_ANALYTICS_COPY } from '../AdminAnalytics.constants';
import { ADMIN_ANALYTICS_STYLES } from '../AdminAnalytics.styles';

interface GenerationCoverageCardProps {
  generationStats: GenerationCoverageStat[];
}

export const GenerationCoverageCard: React.FC<GenerationCoverageCardProps> = ({ generationStats }) => {
  return (
    <div className={ADMIN_ANALYTICS_STYLES.sectionCard}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-purple-600 dark:text-purple-400" />
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {ADMIN_ANALYTICS_COPY.coverage.heading}
          </h2>
        </div>
        <span className="text-xs text-slate-400 dark:text-slate-500">
          {ALL_KNOWN_POKEMON.length}{ADMIN_ANALYTICS_COPY.coverage.registeredSuffix}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-1">
        {generationStats.map((gen) => (
          <div
            key={gen.generation}
            className="p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 space-y-3"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  {ADMIN_ANALYTICS_COPY.coverage.genPrefix}{gen.generation} · {gen.name}
                </div>
                <div className="text-[11px] text-slate-400 dark:text-slate-500 font-mono">
                  #{String(gen.startId).padStart(4, '0')} – #{String(gen.endId).padStart(4, '0')}
                </div>
              </div>
              <span className="text-xs font-mono font-bold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/60 px-2 py-0.5 rounded-lg border border-purple-200/80 dark:border-purple-800/60">
                {gen.completionPct}%
              </span>
            </div>

            <div className="space-y-1">
              <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 transition-all duration-500"
                  style={{ width: `${gen.completionPct}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] text-slate-400 dark:text-slate-500 font-mono">
                <span>{gen.uniqueDiscovered}{ADMIN_ANALYTICS_COPY.coverage.uniqueUnlockedSuffix}</span>
                <span>{gen.totalSpecies}{ADMIN_ANALYTICS_COPY.coverage.totalSuffix}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

