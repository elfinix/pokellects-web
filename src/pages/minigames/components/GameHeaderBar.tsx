import React from 'react';
import { ArrowLeft, Flame, Trophy } from 'lucide-react';
import { MINIGAMES_COPY } from '../Minigames.constants';

interface GameHeaderBarProps {
  title: string;
  icon: React.ReactNode;
  iconContainerClass: string;
  streakChipClass: string;
  streakActiveIconClass: string;
  trophyIconClass: string;
  streak: number;
  count: number;
  countLabel: string;
  onBack: () => void;
}

export const GameHeaderBar: React.FC<GameHeaderBarProps> = ({
  title,
  icon,
  iconContainerClass,
  streakChipClass,
  streakActiveIconClass,
  trophyIconClass,
  streak,
  count,
  countLabel,
  onBack,
}) => {
  return (
    <div className="flex items-start sm:items-center justify-between gap-2 pb-3 sm:pb-4 border-b border-slate-200/90 dark:border-slate-800">
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <button
          type="button"
          onClick={onBack}
          className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
          title={MINIGAMES_COPY.headerBar.backTitle}
        >
          <ArrowLeft className="w-5 h-5 text-slate-700 dark:text-slate-300" />
        </button>

        <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-2xl text-white flex items-center justify-center shrink-0 shadow-sm ${iconContainerClass}`}>
          {icon}
        </div>

        <h1 className="text-base sm:text-xl md:text-2xl leading-tight font-black text-slate-900 dark:text-slate-100 font-display tracking-tight">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-1 sm:gap-3 shrink-0">
        <div className={`flex items-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-xl border text-xs font-bold font-mono ${streakChipClass}`}>
          <Flame className={`w-3.5 h-3.5 ${streak > 0 ? streakActiveIconClass : 'text-slate-400 dark:text-slate-500'}`} />
          <span>
            {streak}
            <span className="hidden min-[420px]:inline">{MINIGAMES_COPY.headerBar.streakSuffix}</span>
          </span>
        </div>

        <div className="flex items-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold font-mono">
          <Trophy className={`w-3.5 h-3.5 ${trophyIconClass}`} />
          <span>
            {count}
            <span className="hidden min-[420px]:inline"> {countLabel}</span>
          </span>
        </div>
      </div>
    </div>
  );
};

