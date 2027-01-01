import React from 'react';
import { Moon } from 'lucide-react';
import { AdminDisplayConfiguration } from '@/services/storageService';
import { ADMIN_THEME_OPTIONS } from '../admin-config.constants';
import { ADMIN_CONFIG_STYLES } from '../admin-config.styles';

interface DisplayConfigSectionProps {
  displayConfig: AdminDisplayConfiguration;
  onChange: (next: AdminDisplayConfiguration) => void;
}

export const DisplayConfigSection: React.FC<DisplayConfigSectionProps> = ({
  displayConfig,
  onChange,
}) => {
  return (
    <div className={ADMIN_CONFIG_STYLES.sectionCard}>
      <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100">
        <Moon className="w-4 h-4 text-purple-600 dark:text-purple-400" />
        <h2 className="text-base font-bold">Display Configuration</h2>
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400">
        Set the appearance used throughout the Admin Console. This does not change players’ personal display preferences.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        {ADMIN_THEME_OPTIONS.map(([theme, label, description, Icon]) => {
          const selected = displayConfig.theme === theme;
          return (
            <button
              key={theme}
              type="button"
              onClick={() => onChange({ theme })}
              className={`flex items-center gap-3 p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                selected
                  ? 'bg-purple-50 dark:bg-purple-950/40 border-purple-300 dark:border-purple-700 shadow-xs'
                  : 'bg-slate-50/70 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <span
                className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                  selected
                    ? 'bg-purple-600 text-white'
                    : 'bg-white dark:bg-slate-900 text-slate-400 border border-slate-200 dark:border-slate-700'
                }`}
              >
                <Icon className="w-4 h-4" />
              </span>
              <span>
                <span className="block text-xs font-bold text-slate-900 dark:text-slate-100">{label}</span>
                <span className="block mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{description}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

