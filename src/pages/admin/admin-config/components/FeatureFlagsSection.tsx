import React from 'react';
import { Flag } from 'lucide-react';
import { FeatureFlags } from '@/types/game';
import { ADMIN_CONFIG_COPY, FEATURE_FLAG_ITEMS } from '../AdminConfig.constants';
import { ADMIN_CONFIG_STYLES } from '../AdminConfig.styles';

interface FeatureFlagsSectionProps {
  flags: FeatureFlags;
  onChange: (next: FeatureFlags) => void;
}

export const FeatureFlagsSection: React.FC<FeatureFlagsSectionProps> = ({ flags, onChange }) => {
  return (
    <div className={ADMIN_CONFIG_STYLES.sectionCard}>
      <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100">
        <Flag className="w-4 h-4 text-purple-600 dark:text-purple-400" />
        <h2 className="text-base font-bold">{ADMIN_CONFIG_COPY.featureFlagsSection.heading}</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
        {FEATURE_FLAG_ITEMS.map((item) => {
          const isEnabled = flags[item.key];
          return (
            <div
              key={item.key}
              className="p-3.5 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 flex items-center justify-between gap-3"
            >
              <div className="space-y-0.5">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">{item.label}</span>
                <span className="text-[11px] text-slate-400 dark:text-slate-500 block">{item.desc}</span>
              </div>
              <button
                type="button"
                onClick={() => onChange({ ...flags, [item.key]: !isEnabled })}
                className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer shrink-0 ${
                  isEnabled ? 'bg-purple-600' : 'bg-slate-300 dark:bg-slate-700'
                }`}
              >
                <span
                  className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${
                    isEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

