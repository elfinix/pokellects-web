import React from 'react';
import { Layers } from 'lucide-react';
import { REGION_METADATA } from '@/services/pokemonIndex';
import { ADMIN_CONFIG_COPY } from '../AdminConfig.constants';
import { ADMIN_CONFIG_STYLES } from '../AdminConfig.styles';

interface EnabledGenerationsSectionProps {
  enabledGenerations: number[];
  onToggleGeneration: (gen: number) => void;
}

export const EnabledGenerationsSection: React.FC<EnabledGenerationsSectionProps> = ({
  enabledGenerations,
  onToggleGeneration,
}) => {
  return (
    <div className={ADMIN_CONFIG_STYLES.sectionCard}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100">
          <Layers className="w-4 h-4 text-purple-600 dark:text-purple-400" />
          <h2 className="text-base font-bold">{ADMIN_CONFIG_COPY.generationsSection.heading}</h2>
        </div>
        <span className="text-xs text-slate-400 dark:text-slate-500 font-mono">
          {enabledGenerations.length}{ADMIN_CONFIG_COPY.generationsSection.activeSuffix}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-1">
        {REGION_METADATA.map((reg) => {
          const isSelected = enabledGenerations.includes(reg.generation);
          return (
            <button
              key={reg.generation}
              type="button"
              onClick={() => onToggleGeneration(reg.generation)}
              className={`p-3 rounded-2xl border text-left transition-all cursor-pointer space-y-1 ${
                isSelected
                  ? 'bg-purple-50/80 dark:bg-purple-950/40 border-purple-300 dark:border-purple-800 text-purple-950 dark:text-purple-200 shadow-xs'
                  : 'bg-slate-50/70 dark:bg-slate-800/30 border-slate-200/80 dark:border-slate-800 text-slate-400 dark:text-slate-500 opacity-60'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold font-mono">{ADMIN_CONFIG_COPY.generationsSection.genPrefix}{reg.generation}</span>
                <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-purple-500' : 'bg-slate-400'}`} />
              </div>
              <div className="text-[11px] font-semibold">{reg.name}</div>
              <div className="text-[10px] opacity-75 font-mono">
                #{String(reg.startId).padStart(4, '0')}–#{String(reg.endId).padStart(4, '0')}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

