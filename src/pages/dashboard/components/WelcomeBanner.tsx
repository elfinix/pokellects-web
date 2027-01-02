import React from 'react';
import { Award, BookOpen, Gamepad2 } from 'lucide-react';
import { WorkspaceTab } from '@/shared/components';
import { DASHBOARD_COPY } from '../Dashboard.constants';
import { DASHBOARD_STYLES } from '../Dashboard.styles';

interface WelcomeBannerProps {
  firstName?: string;
  onNavigate: (tab: WorkspaceTab) => void;
}

export const WelcomeBanner: React.FC<WelcomeBannerProps> = ({ firstName, onNavigate }) => {
  return (
    <div className={DASHBOARD_STYLES.welcomeBanner}>
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-red-500 via-rose-500 to-amber-500 opacity-0 dark:opacity-100 transition-opacity" />
      <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 dark:bg-red-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />

      <div className="space-y-2 text-left relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 dark:bg-red-950/60 backdrop-blur-xs text-xs font-semibold text-white dark:text-red-400 border border-white/10 dark:border-red-900/60">
          <Award className="w-3.5 h-3.5 text-white dark:text-red-400" />
          <span>{DASHBOARD_COPY.welcome.badge}</span>
        </div>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black font-display tracking-tight text-white">
          {DASHBOARD_COPY.welcome.greetingPrefix}{firstName}{DASHBOARD_COPY.welcome.greetingSuffix}
        </h1>
        <p className="text-xs sm:text-sm text-white/90 dark:text-slate-300 max-w-lg leading-relaxed font-normal">
          {DASHBOARD_COPY.welcome.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-2 w-full md:w-auto gap-2.5 sm:gap-3 relative z-10 shrink-0">
        <button
          type="button"
          onClick={() => onNavigate('pokedex')}
          className="px-3 sm:px-5 py-3 rounded-2xl bg-white dark:bg-red-600 text-slate-900 dark:text-white font-bold text-xs sm:text-sm hover:bg-slate-50 dark:hover:bg-red-700 transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
        >
          <BookOpen className="w-4 h-4 text-red-600 dark:text-white" />
          <span>{DASHBOARD_COPY.welcome.openPokedexButton}</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('arena')}
          className="px-3 sm:px-5 py-3 rounded-2xl bg-slate-950/40 dark:bg-slate-800/80 hover:bg-slate-950/60 dark:hover:bg-slate-700 text-white font-bold text-xs sm:text-sm transition-all border border-white/20 dark:border-slate-700 flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
        >
          <Gamepad2 className="w-4 h-4 text-amber-400" />
          <span>{DASHBOARD_COPY.welcome.minigamesButton}</span>
        </button>
      </div>
    </div>
  );
};

