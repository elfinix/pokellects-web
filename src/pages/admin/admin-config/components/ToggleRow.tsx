import React from 'react';

interface ToggleRowProps {
  label: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
}

export const ToggleRow: React.FC<ToggleRowProps> = ({ label, description, enabled, onToggle }) => (
  <div className="flex items-center justify-between gap-3 py-2.5 border-t border-slate-200/70 dark:border-slate-800 first:border-t-0 first:pt-0">
    <div>
      <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{label}</p>
      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{description}</p>
    </div>
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={enabled}
      className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer shrink-0 ${
        enabled ? 'bg-purple-600' : 'bg-slate-300 dark:bg-slate-700'
      }`}
    >
      <span
        className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${
          enabled ? 'translate-x-5' : ''
        }`}
      />
    </button>
  </div>
);

