import React from 'react';
import { CheckCircle2, Lock, Trophy } from 'lucide-react';
import { TOTAL_POKEMON_COUNT } from '@/services/pokemonIndex';
import { LANDING_COPY } from '../Landing.constants';

export const LedgerPreviewCard: React.FC = () => (
  <div className="w-full max-w-md lg:max-w-lg rounded-2xl bg-slate-50/90 dark:bg-slate-950/80 text-slate-800 dark:text-slate-200 p-6 sm:p-7 border border-slate-200/90 dark:border-slate-800/80 shadow-2xs relative overflow-hidden space-y-4">
    <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-slate-800">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
          {LANDING_COPY.aboutPreviews.ledger.title}
        </span>
      </div>
      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60 font-semibold">
        {LANDING_COPY.aboutPreviews.ledger.syncedBadge}
      </span>
    </div>

    <div className="py-2 space-y-2">
      <div className="flex justify-between text-xs sm:text-sm font-mono">
        <span className="text-slate-500 dark:text-slate-400">{LANDING_COPY.aboutPreviews.ledger.completionLabel}</span>
        <span className="text-red-600 dark:text-red-400 font-bold">
          {LANDING_COPY.aboutPreviews.ledger.sampleCountPrefix}{TOTAL_POKEMON_COUNT.toLocaleString()}{LANDING_COPY.aboutPreviews.ledger.samplePercentSuffix}
        </span>
      </div>
      <div className="w-full h-2.5 bg-slate-200/80 dark:bg-slate-800 rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-red-500 via-rose-400 to-amber-400 rounded-full w-[37.5%]" />
      </div>
    </div>

    <div className="grid grid-cols-3 gap-2.5 pt-1">
      {LANDING_COPY.aboutPreviews.ledger.sampleMons.map((mon) => (
        <div
          key={mon.id}
          className="bg-white dark:bg-slate-900 rounded-xl p-2.5 border border-slate-200/80 dark:border-slate-800 shadow-2xs flex flex-col items-center text-center"
        >
          <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 self-start">{mon.num}</span>
          <img
            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${mon.id}.png`}
            alt={mon.name}
            className="w-14 h-14 object-contain filter drop-shadow-sm my-1"
          />
          <span className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate w-full">{mon.name}</span>
          <span className={`text-[10px] px-2 py-0.5 rounded mt-1 font-semibold border ${mon.badgeClass}`}>{mon.type}</span>
        </div>
      ))}

      {[1, 2, 3].map((slot) => (
        <div
          key={slot}
          className="bg-slate-100/70 dark:bg-slate-900/50 rounded-xl p-2.5 border border-dashed border-slate-300/80 dark:border-slate-800 flex flex-col items-center justify-center text-center py-5"
        >
          <Lock className="w-5 h-5 text-slate-400 dark:text-slate-600 mb-1" />
          <span className="text-[11px] font-mono text-slate-400 dark:text-slate-600 font-bold">{LANDING_COPY.aboutPreviews.ledger.unknownSlot}</span>
        </div>
      ))}
    </div>
  </div>
);

export const OmnibarPreviewCard: React.FC = () => (
  <div className="w-full max-w-md lg:max-w-lg rounded-2xl bg-slate-50/90 dark:bg-slate-950/80 text-slate-800 dark:text-slate-200 p-6 sm:p-7 border border-slate-200/90 dark:border-slate-800/80 shadow-2xs space-y-4 relative">
    <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-blue-400/60 dark:border-blue-500/50 shadow-xs">
      <div className="flex items-center gap-2.5">
        <span className="text-blue-500 font-mono text-base font-bold">/</span>
        <span className="text-base font-semibold text-slate-900 dark:text-white">{LANDING_COPY.aboutPreviews.omnibar.sampleQuery}</span>
        <span className="w-2 h-5 bg-blue-500 animate-pulse" />
      </div>
      <kbd className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-mono text-slate-600 dark:text-slate-400 font-medium">
        {LANDING_COPY.aboutPreviews.omnibar.clearShortcut}
      </kbd>
    </div>

    <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-2xs flex items-center gap-3.5">
      <img
        src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/94.png"
        alt={LANDING_COPY.aboutPreviews.omnibar.sampleQuery}
        className="w-16 h-16 object-contain filter drop-shadow-sm"
      />
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-slate-900 dark:text-white">{LANDING_COPY.aboutPreviews.omnibar.sampleHeading}</span>
          <span className="text-xs font-mono text-slate-400 dark:text-slate-500">{LANDING_COPY.aboutPreviews.omnibar.sampleGen}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] px-2 py-0.5 rounded bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-400 border border-purple-200/70 dark:border-purple-900/40 font-semibold">
            {LANDING_COPY.aboutPreviews.omnibar.type1}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-400 border border-violet-200/70 dark:border-violet-900/40 font-semibold">
            {LANDING_COPY.aboutPreviews.omnibar.type2}
          </span>
        </div>
      </div>
    </div>

    <div className="p-3.5 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/70 dark:border-slate-800 space-y-2">
      <div className="flex justify-between text-xs font-mono">
        <span className="text-slate-500 dark:text-slate-400">{LANDING_COPY.aboutPreviews.omnibar.immunityLabel}</span>
        <span className="text-emerald-700 dark:text-emerald-400 font-semibold">{LANDING_COPY.aboutPreviews.omnibar.immunityValue}</span>
      </div>
      <div className="flex justify-between text-xs font-mono">
        <span className="text-slate-500 dark:text-slate-400">{LANDING_COPY.aboutPreviews.omnibar.weaknessLabel}</span>
        <span className="text-rose-600 dark:text-rose-400 font-semibold">{LANDING_COPY.aboutPreviews.omnibar.weaknessValue}</span>
      </div>
    </div>

    <div className="flex items-center justify-between pt-1 text-xs font-mono text-slate-500 dark:text-slate-400">
      <span>{LANDING_COPY.aboutPreviews.omnibar.tabHint}</span>
      <span className="text-blue-600 dark:text-blue-400 font-semibold">{LANDING_COPY.aboutPreviews.omnibar.enterHint}</span>
    </div>
  </div>
);

export const ArenaVictoryPreviewCard: React.FC = () => (
  <div className="w-full max-w-md lg:max-w-lg rounded-2xl bg-slate-50/90 dark:bg-slate-950/80 text-slate-800 dark:text-slate-200 p-6 sm:p-7 border border-slate-200/90 dark:border-slate-800/80 shadow-2xs relative overflow-hidden space-y-4">
    <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-slate-800">
      <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 text-xs sm:text-sm font-bold font-mono">
        <Trophy className="w-4 h-4 text-amber-500" />
        <span>{LANDING_COPY.aboutPreviews.victory.header}</span>
      </div>
      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/60 font-semibold">
        {LANDING_COPY.aboutPreviews.victory.streakBadge}
      </span>
    </div>

    <div className="relative rounded-xl bg-gradient-to-b from-purple-50 via-white to-white dark:from-purple-950/30 dark:via-slate-900 dark:to-slate-900 p-5 border border-purple-200/80 dark:border-purple-900/60 shadow-2xs flex flex-col items-center text-center overflow-hidden">
      <span className="text-[11px] font-mono text-purple-600 dark:text-purple-400 font-bold uppercase tracking-wider mb-2">
        {LANDING_COPY.aboutPreviews.victory.unlockBanner}
      </span>
      <img
        src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/149.png"
        alt={LANDING_COPY.aboutPreviews.victory.sampleAlt}
        className="w-28 h-28 object-contain filter drop-shadow-sm my-1 animate-bounce"
        style={{ animationDuration: '3s' }}
      />
      <div className="space-y-1 mt-1">
        <span className="text-base font-extrabold text-slate-900 dark:text-white">{LANDING_COPY.aboutPreviews.victory.sampleHeading}</span>
        <div className="flex items-center justify-center gap-1.5 mt-1">
          <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-400 font-semibold border border-indigo-200/60 dark:border-indigo-900/40">
            {LANDING_COPY.aboutPreviews.victory.type1}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-400 font-semibold border border-sky-200/60 dark:border-sky-900/40">
            {LANDING_COPY.aboutPreviews.victory.type2}
          </span>
        </div>
      </div>
    </div>

    <div className="flex items-center justify-between pt-1 text-xs font-mono">
      <span className="text-slate-500 dark:text-slate-400">{LANDING_COPY.aboutPreviews.victory.ledgerEntryLabel}</span>
      <span className="text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-1.5">
        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
        {LANDING_COPY.aboutPreviews.victory.ledgerEntryValue}
      </span>
    </div>
  </div>
);

