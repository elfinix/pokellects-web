import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, TrendingUp, Trophy } from 'lucide-react';
import { Pokemon } from '@/types/pokemon';
import { DASHBOARD_COPY, TOTAL_NATIONAL_SPECIES } from '../Dashboard.constants';
import { LiquidMetricCard } from './LiquidMetricCard';

interface MetricCardsGridProps {
  displayedMetrics: {
    unlocked: number;
    completionRate: number;
    wins: number;
  };
  featuredPokemon: Pokemon | null;
}

export const MetricCardsGrid: React.FC<MetricCardsGridProps> = ({
  displayedMetrics,
  featuredPokemon,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
      <LiquidMetricCard
        liquidGradient="from-red-600 via-red-600 to-red-700"
        crestColor="text-red-600"
        shadowColor="hover:shadow-red-600/25"
        topBarGradient="from-red-600 to-red-400"
      >
        {(isHovered) => (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span
                className={`text-xs font-bold uppercase tracking-wider transition-colors duration-300 ${
                  isHovered ? 'text-white/90' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {DASHBOARD_COPY.metrics.registeredTitle}
              </span>
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 ${
                  isHovered
                    ? 'bg-white/20 text-white border border-white/30 backdrop-blur-xs scale-105 shadow-xs'
                    : 'bg-red-50 dark:bg-red-950/50 border border-red-100/80 dark:border-red-800/50 text-red-600 dark:text-red-400 shadow-xs shadow-red-500/10'
                }`}
              >
                <BookOpen className="w-4.5 h-4.5" />
              </div>
            </div>

            <div>
              <div
                className={`text-3xl sm:text-4xl font-black font-display tracking-tight tabular-nums transition-colors duration-300 ${
                  isHovered ? 'text-white' : 'text-slate-900 dark:text-white'
                }`}
              >
                {displayedMetrics.unlocked}
                <span
                  className={`text-sm font-semibold font-mono transition-colors duration-300 ${
                    isHovered ? 'text-white/75' : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {DASHBOARD_COPY.metrics.dexTotalSuffix}
                </span>
              </div>
              <div
                className={`text-xs mt-1.5 flex items-center gap-1 transition-colors duration-300 ${
                  isHovered ? 'text-white/90' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <TrendingUp
                  className={`w-3.5 h-3.5 transition-colors duration-300 ${
                    isHovered ? 'text-white' : 'text-emerald-500 dark:text-emerald-400'
                  }`}
                />
                <span
                  className={`font-semibold tabular-nums transition-colors duration-300 ${
                    isHovered ? 'text-white font-bold' : 'text-emerald-600 dark:text-emerald-400'
                  }`}
                >
                  {displayedMetrics.completionRate}%
                </span>
                <span>{DASHBOARD_COPY.metrics.nationalDexComplete}</span>
              </div>
            </div>

            <div
              className={`w-full h-2 rounded-full overflow-hidden p-0.5 transition-colors duration-300 ${
                isHovered ? 'bg-black/25' : 'bg-slate-100 dark:bg-slate-800'
              }`}
            >
              <div
                className={`h-full rounded-full ${
                  isHovered
                    ? 'bg-white shadow-xs'
                    : 'bg-gradient-to-r from-red-600 to-red-500 shadow-xs shadow-red-500/30'
                }`}
                style={{ width: `${Math.min(100, displayedMetrics.completionRate)}%` }}
              />
            </div>
          </div>
        )}
      </LiquidMetricCard>

      <LiquidMetricCard
        liquidGradient="from-emerald-600 via-emerald-600 to-teal-700"
        crestColor="text-emerald-600"
        shadowColor="hover:shadow-emerald-600/25"
        topBarGradient="from-emerald-500 to-teal-400"
      >
        {(isHovered) => (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span
                className={`text-xs font-bold uppercase tracking-wider transition-colors duration-300 ${
                  isHovered ? 'text-white/90' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {DASHBOARD_COPY.metrics.completionTitle}
              </span>
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 ${
                  isHovered
                    ? 'bg-white/20 text-white border border-white/30 backdrop-blur-xs scale-105 shadow-xs'
                    : 'bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-100/80 dark:border-emerald-800/50 text-emerald-600 dark:text-emerald-400 shadow-xs shadow-emerald-500/10'
                }`}
              >
                <TrendingUp className="w-4.5 h-4.5" />
              </div>
            </div>

            <div>
              <div
                className={`text-3xl sm:text-4xl font-black font-display tracking-tight tabular-nums transition-colors duration-300 ${
                  isHovered ? 'text-white' : 'text-slate-900 dark:text-white'
                }`}
              >
                {displayedMetrics.completionRate}%
              </div>
              <span
                className={`text-xs mt-1 block transition-colors duration-300 ${
                  isHovered ? 'text-white/80' : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {DASHBOARD_COPY.metrics.nationalDexProgress}
              </span>
            </div>

            <div
              className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg inline-block tabular-nums transition-all duration-300 ${
                isHovered
                  ? 'text-white bg-white/20 border border-white/30'
                  : 'text-emerald-700 dark:text-emerald-300 bg-emerald-50/60 dark:bg-emerald-950/40 border border-emerald-100/60 dark:border-emerald-800/40'
              }`}
            >
              {TOTAL_NATIONAL_SPECIES - displayedMetrics.unlocked}{DASHBOARD_COPY.metrics.remainingSpeciesSuffix}
            </div>
          </div>
        )}
      </LiquidMetricCard>

      <LiquidMetricCard
        liquidGradient="from-amber-500 via-amber-600 to-orange-600"
        crestColor="text-amber-500"
        shadowColor="hover:shadow-amber-500/25"
        topBarGradient="from-amber-500 to-yellow-400"
      >
        {(isHovered) => (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span
                className={`text-xs font-bold uppercase tracking-wider transition-colors duration-300 ${
                  isHovered ? 'text-white/90' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {DASHBOARD_COPY.metrics.victoriesTitle}
              </span>
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 ${
                  isHovered
                    ? 'bg-white/20 text-white border border-white/30 backdrop-blur-xs scale-105 shadow-xs'
                    : 'bg-amber-50 dark:bg-amber-950/50 border border-amber-100/80 dark:border-amber-800/50 text-amber-600 dark:text-amber-400 shadow-xs shadow-amber-500/10'
                }`}
              >
                <Trophy className="w-4.5 h-4.5" />
              </div>
            </div>

            <div>
              <div
                className={`text-3xl sm:text-4xl font-black font-display tracking-tight tabular-nums transition-colors duration-300 ${
                  isHovered ? 'text-white' : 'text-slate-900 dark:text-white'
                }`}
              >
                {displayedMetrics.wins}
              </div>
              <span
                className={`text-xs mt-1 block transition-colors duration-300 ${
                  isHovered ? 'text-white/80' : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {DASHBOARD_COPY.metrics.completedTrials}
              </span>
            </div>

            <div
              className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg inline-block transition-all duration-300 ${
                isHovered
                  ? 'text-white bg-white/20 border border-white/30'
                  : 'text-amber-700 dark:text-amber-300 bg-amber-50/60 dark:bg-amber-950/40 border border-amber-100/60 dark:border-amber-800/40'
              }`}
            >
              {DASHBOARD_COPY.metrics.minigamesAvailable}
            </div>
          </div>
        )}
      </LiquidMetricCard>

      <LiquidMetricCard
        liquidGradient="from-blue-600 via-indigo-600 to-purple-700"
        crestColor="text-blue-600"
        shadowColor="hover:shadow-indigo-600/25"
        topBarGradient="from-blue-500 to-indigo-500"
      >
        {(isHovered) =>
          featuredPokemon ? (
            <motion.div
              key={featuredPokemon.id}
              initial={{ opacity: 0, y: 6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-between gap-3 h-full"
            >
              <div className="space-y-1.5 min-w-0">
                <span
                  className={`text-[11px] font-bold uppercase tracking-wider block transition-colors duration-300 ${
                    isHovered ? 'text-white/80' : 'text-slate-400 dark:text-slate-400'
                  }`}
                >
                  {DASHBOARD_COPY.metrics.leadPartnerTitle}
                </span>
                <div
                  className={`text-xl font-black truncate font-display transition-colors duration-300 ${
                    isHovered ? 'text-white' : 'text-slate-900 dark:text-white'
                  }`}
                >
                  {featuredPokemon.displayName}
                </div>
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-mono font-bold transition-all duration-300 ${
                    isHovered
                      ? 'text-white bg-white/20 border border-white/30'
                      : 'text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 border border-red-200/60 dark:border-red-800/60'
                  }`}
                >
                  #{String(featuredPokemon.id).padStart(4, '0')}
                </span>
              </div>
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300 ${
                  isHovered
                    ? 'bg-white/20 border border-white/30 shadow-inner scale-105 backdrop-blur-xs'
                    : 'bg-gradient-to-b from-slate-50 to-red-50/30 dark:from-slate-800 dark:to-red-950/30 border border-slate-200/80 dark:border-slate-700 shadow-2xs'
                }`}
              >
                <img
                  src={featuredPokemon.spriteUrl}
                  alt={featuredPokemon.displayName}
                  className="w-14 h-14 object-contain drop-shadow-sm group-hover:-translate-y-0.5 transition-transform duration-300"
                />
              </div>
            </motion.div>
          ) : (
            <div className="flex items-center justify-between gap-3 h-full">
              <div className="space-y-2 min-w-0">
                <span className="text-[11px] font-bold uppercase tracking-wider block text-slate-400">
                  {DASHBOARD_COPY.metrics.leadPartnerTitle}
                </span>
                <div className="h-6 w-24 rounded-md bg-slate-200/70 dark:bg-slate-800 animate-pulse" />
                <div className="h-5 w-14 rounded-md bg-slate-200/70 dark:bg-slate-800 animate-pulse" />
              </div>
              <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 animate-pulse shrink-0" />
            </div>
          )
        }
      </LiquidMetricCard>
    </div>
  );
};

