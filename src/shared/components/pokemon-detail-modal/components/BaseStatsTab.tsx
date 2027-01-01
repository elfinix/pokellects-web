import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Activity, BarChart3, Hexagon, Palette, Rows3 } from 'lucide-react';
import { Pokemon } from '@/types/pokemon';
import { computeStatSummary, getConditionalColor } from '../pokemon-detail-modal.utils';
import { StatRadarChart } from './StatRadarChart';

interface BaseStatsTabProps {
  pokemon: Pokemon;
  accentHex: string;
  activeTabBgColor: string;
  isDark: boolean;
  statViewMode: 'line' | 'bar' | 'radar';
  statColorMode: 'assorted' | 'conditional';
  onChangeViewMode: (mode: 'line' | 'bar' | 'radar') => void;
  onToggleColorMode: () => void;
}

const VIEW_MODE_BUTTONS: {
  id: 'line' | 'bar' | 'radar';
  title: string;
  ariaLabel: string;
  icon: React.ElementType;
}[] = [
  { id: 'line', title: 'Line / Progress Bar View', ariaLabel: 'Line View', icon: Rows3 },
  { id: 'bar', title: 'Vertical Column Chart View', ariaLabel: 'Bar View', icon: BarChart3 },
  { id: 'radar', title: 'Radar / Spider Chart View', ariaLabel: 'Radar View', icon: Hexagon },
];

export const BaseStatsTab: React.FC<BaseStatsTabProps> = ({
  pokemon,
  accentHex,
  activeTabBgColor,
  isDark,
  statViewMode,
  statColorMode,
  onChangeViewMode,
  onToggleColorMode,
}) => {
  const { orderedStats, radarStats, highestStat, lowestStat, physTotal, specTotal, totalBaseStats } =
    computeStatSummary(pokemon);

  return (
    <motion.div
      key="stats"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      className="space-y-2.5 sm:space-y-0 pt-0.5 sm:h-full sm:flex sm:flex-col sm:justify-between"
    >
      <div className="flex flex-col sm:flex-row items-stretch gap-2.5 sm:gap-3.5 sm:flex-1 sm:min-h-0">
        <div className="grid grid-cols-4 sm:flex sm:flex-col items-center sm:justify-start gap-1.5 p-1 rounded-2xl bg-slate-100/90 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 shrink-0">
          {VIEW_MODE_BUTTONS.map((btn) => {
            const Icon = btn.icon;
            const isSelected = statViewMode === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => onChangeViewMode(btn.id)}
                style={isSelected ? { backgroundColor: activeTabBgColor, color: '#ffffff' } : undefined}
                className={`w-full sm:w-auto p-2 rounded-xl transition-all duration-150 cursor-pointer flex items-center justify-center ${
                  isSelected
                    ? 'shadow-xs text-white'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-200/70 dark:hover:bg-slate-800/70'
                }`}
                title={btn.title}
                aria-label={btn.ariaLabel}
              >
                <Icon className="w-4 h-4" />
              </button>
            );
          })}

          <div className="hidden sm:block h-px w-full bg-slate-200/80 dark:bg-slate-800 my-0.5" />

          <button
            type="button"
            onClick={onToggleColorMode}
            className={`w-full sm:w-auto p-2 rounded-xl border transition-all duration-150 cursor-pointer flex items-center justify-center ${
              statColorMode === 'conditional'
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 shadow-2xs'
                : 'bg-white dark:bg-slate-800 border-slate-200/90 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 hover:border-slate-300 dark:hover:border-slate-600 shadow-2xs'
            }`}
            title={`Toggle Palette: Currently ${statColorMode === 'assorted' ? 'Assorted (Per Stat)' : 'Conditional (By Value)'}`}
            aria-label={`Color Mode: ${statColorMode}`}
          >
            <Palette className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 min-w-0 w-full sm:h-full">
          <AnimatePresence mode="wait">
            {statViewMode === 'line' && (
              <motion.div
                key="stat-mode-line"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="h-60 sm:h-full w-full px-3 sm:px-5 py-2.5 sm:py-3.5 bg-slate-50/70 dark:bg-slate-950/60 rounded-2xl border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between"
              >
                {orderedStats.map((stat, idx) => {
                  const percent = Math.min(100, Math.round((stat.value / 255) * 100));
                  const statColor = statColorMode === 'conditional' ? getConditionalColor(stat.value) : stat.color;
                  return (
                    <div key={stat.key} className="space-y-0.5">
                      <div className="flex items-center justify-between text-xs leading-none">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-8 text-center py-0.5 rounded font-mono font-bold text-[9px] text-white shadow-2xs"
                            style={{ backgroundColor: statColor }}
                          >
                            {stat.shortLabel}
                          </span>
                          <span className="text-slate-700 dark:text-slate-300 font-bold text-[11px] sm:text-xs">{stat.label}</span>
                        </div>
                        <div className="flex items-center gap-1 font-mono text-[11px] sm:text-xs">
                          <motion.span
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.35, delay: idx * 0.04 + 0.1 }}
                            className="font-black text-slate-900 dark:text-slate-100"
                          >
                            {stat.value}
                          </motion.span>
                          <span className="text-[10px] text-slate-400 dark:text-slate-500">/ 255</span>
                        </div>
                      </div>
                      <div className="h-1.5 w-full bg-slate-200/60 dark:bg-slate-800/80 rounded-full overflow-hidden p-px border border-slate-200/40 dark:border-slate-700/40">
                        <motion.div
                          key={`stat-line-${stat.key}-${statColorMode}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 0.55, delay: idx * 0.05 + 0.05, ease: [0.16, 1, 0.3, 1] }}
                          className="h-full rounded-full"
                          style={{ width: `${percent}%`, transformOrigin: 'left', backgroundColor: statColor }}
                        />
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            )}

            {statViewMode === 'bar' && (
              <motion.div
                key="stat-mode-bar"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="relative h-60 sm:h-full w-full flex items-end justify-between gap-2 sm:gap-4 px-3 sm:px-6 pt-5 pb-3 bg-slate-50/70 dark:bg-slate-950/60 rounded-2xl border border-slate-200/80 dark:border-slate-800"
              >
                <div className="absolute inset-x-3 sm:inset-x-6 top-6 bottom-8 flex flex-col justify-between pointer-events-none opacity-35">
                  <div className="border-b border-dashed border-slate-300 dark:border-slate-700 w-full" />
                  <div className="border-b border-dashed border-slate-300 dark:border-slate-700 w-full" />
                  <div className="border-b border-dashed border-slate-300 dark:border-slate-700 w-full" />
                </div>

                {orderedStats.map((stat, idx) => {
                  const heightPercent = Math.min(100, Math.max(10, Math.round((stat.value / 220) * 100)));
                  const statColor = statColorMode === 'conditional' ? getConditionalColor(stat.value) : stat.color;
                  return (
                    <div key={stat.key} className="flex-1 flex flex-col items-center h-full justify-end z-10">
                      <motion.span
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: idx * 0.05 + 0.15 }}
                        className="font-mono text-[11px] sm:text-xs font-black text-slate-800 dark:text-slate-200 mb-1"
                      >
                        {stat.value}
                      </motion.span>
                      <div className="w-full max-w-[28px] sm:max-w-[36px] bg-slate-200/70 dark:bg-slate-800/80 rounded-t-lg overflow-hidden flex items-end h-[70%]">
                        <motion.div
                          key={`stat-bar-${stat.key}-${statColorMode}`}
                          initial={{ scaleY: 0 }}
                          animate={{ scaleY: 1 }}
                          transition={{ duration: 0.55, delay: idx * 0.05 + 0.05, ease: [0.16, 1, 0.3, 1] }}
                          className="w-full rounded-t-lg shadow-xs"
                          style={{ height: `${heightPercent}%`, transformOrigin: 'bottom', backgroundColor: statColor }}
                        />
                      </div>
                      <span
                        className="mt-1.5 text-[10px] sm:text-[11px] font-mono font-bold px-1.5 py-0.5 rounded text-white shadow-2xs"
                        style={{ backgroundColor: statColor }}
                      >
                        {stat.shortLabel}
                      </span>
                    </div>
                  );
                })}
              </motion.div>
            )}

            {statViewMode === 'radar' && (
              <StatRadarChart
                pokemonId={pokemon.id}
                accentHex={accentHex}
                isDark={isDark}
                statColorMode={statColorMode}
                radarStats={radarStats}
                highestStat={highestStat}
                lowestStat={lowestStat}
                physTotal={physTotal}
                specTotal={specTotal}
              />
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="p-2.5 sm:px-4 sm:py-2.5 rounded-2xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 shadow-2xs flex flex-wrap items-center justify-between gap-x-3 gap-y-1 shrink-0">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5" style={{ color: accentHex }} />
          <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Base Stat Total</span>
          <span className="font-mono font-black text-xs sm:text-sm text-slate-900 dark:text-slate-100 px-2 py-0.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-2xs">
            {totalBaseStats}
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-mono text-slate-500 dark:text-slate-400 font-medium">
          <span>Average:</span>
          <span className="font-bold text-slate-800 dark:text-slate-200">{(totalBaseStats / 6).toFixed(1)}</span>
          <span className="text-[10px] text-slate-400 dark:text-slate-500">/ stat</span>
        </div>
      </div>
    </motion.div>
  );
};

