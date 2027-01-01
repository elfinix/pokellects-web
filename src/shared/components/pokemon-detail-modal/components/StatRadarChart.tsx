import React from 'react';
import { motion } from 'motion/react';
import { getConditionalColor, OrderedStat } from '../pokemon-detail-modal.utils';

interface StatRadarChartProps {
  pokemonId: number;
  accentHex: string;
  isDark: boolean;
  statColorMode: 'assorted' | 'conditional';
  radarStats: OrderedStat[];
  highestStat: OrderedStat;
  lowestStat: OrderedStat;
  physTotal: number;
  specTotal: number;
}

export const StatRadarChart: React.FC<StatRadarChartProps> = ({
  pokemonId,
  accentHex,
  isDark,
  statColorMode,
  radarStats,
  highestStat,
  lowestStat,
  physTotal,
  specTotal,
}) => {
  return (
    <motion.div
      key="stat-mode-radar"
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.15 }}
      className="flex items-center justify-between p-2 sm:px-3 bg-slate-50/80 dark:bg-slate-950/60 rounded-2xl border border-slate-200/80 dark:border-slate-800 w-full h-60 sm:h-full relative overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="hidden sm:flex flex-col gap-2 shrink-0 z-10 w-24 sm:w-28 text-left"
      >
        <div className="p-2.5 rounded-xl bg-white/95 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-0.5">
          <span className="text-[9px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500 font-bold block truncate">
            Top Stat
          </span>
          <div className="flex items-center gap-1.5 font-mono">
            <span className="px-1 py-0.2 rounded text-[9px] font-black text-white" style={{ backgroundColor: highestStat.color }}>
              {highestStat.shortLabel}
            </span>
            <span className="font-black text-slate-900 dark:text-slate-100 text-xs">{highestStat.value}</span>
          </div>
        </div>

        <div className="p-2.5 rounded-xl bg-white/95 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-0.5">
          <span className="text-[9px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500 font-bold block truncate">
            Physical
          </span>
          <div className="flex items-baseline gap-1 font-mono">
            <span className="font-black text-slate-900 dark:text-slate-100 text-xs">{physTotal}</span>
            <span className="text-[9px] text-slate-400 dark:text-slate-500 font-semibold">ATK+DEF</span>
          </div>
        </div>
      </motion.div>

      <div className="flex-1 flex items-center justify-center h-full min-w-0">
        <svg viewBox="0 0 340 268" className="w-full h-full max-w-[340px] select-none">
          <motion.g
            key={`radar-art-${pokemonId}-${statColorMode}-${isDark ? 'dark' : 'light'}`}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: '170px 134px', transformBox: 'view-box' }}
          >
            <g>
              {[0.33, 0.66, 1.0].map((frac, idx) => {
                const pts = Array.from({ length: 6 }, (_, j) => {
                  const a = -Math.PI / 2 + (j * Math.PI) / 3;
                  return `${170 + 96 * frac * Math.cos(a)},${134 + 96 * frac * Math.sin(a)}`;
                }).join(' ');
                return (
                  <polygon
                    key={frac}
                    points={pts}
                    fill={isDark ? (idx % 2 === 0 ? '#0f172a' : '#1e293b') : idx % 2 === 0 ? '#f1f5f9' : '#f8fafc'}
                    fillOpacity={0.4}
                    stroke={isDark ? '#334155' : '#cbd5e1'}
                    strokeWidth={1}
                    strokeDasharray={idx < 2 ? '3 3' : undefined}
                  />
                );
              })}
            </g>

            <g>
              {Array.from({ length: 6 }, (_, j) => {
                const a = -Math.PI / 2 + (j * Math.PI) / 3;
                return (
                  <line
                    key={j}
                    x1="170"
                    y1="134"
                    x2={170 + 96 * Math.cos(a)}
                    y2={134 + 96 * Math.sin(a)}
                    stroke={isDark ? '#334155' : '#cbd5e1'}
                    strokeWidth={1}
                  />
                );
              })}
            </g>

            <polygon
              style={{
                transformOrigin: '170px 134px',
                transformBox: 'view-box',
                fill:
                  statColorMode === 'conditional'
                    ? 'color-mix(in srgb, #3b82f6 30%, transparent)'
                    : `color-mix(in srgb, ${accentHex} 32%, transparent)`,
                stroke: statColorMode === 'conditional' ? '#3b82f6' : accentHex,
                strokeWidth: 2.5,
              }}
              points={radarStats
                .map((stat, i) => {
                  const a = -Math.PI / 2 + (i * Math.PI) / 3;
                  const r = Math.max(20, Math.min(96, (stat.value / 125) * 96));
                  return `${170 + r * Math.cos(a)},${134 + r * Math.sin(a)}`;
                })
                .join(' ')}
            />

            <circle cx={170} cy={134} r={2.5} fill={isDark ? '#475569' : '#cbd5e1'} />

            {radarStats.map((stat, i) => {
              const a = -Math.PI / 2 + (i * Math.PI) / 3;
              const r = Math.max(20, Math.min(96, (stat.value / 125) * 96));
              const px = 170 + r * Math.cos(a);
              const py = 134 + r * Math.sin(a);
              const lx = 170 + 118 * Math.cos(a);
              const ly = 134 + 118 * Math.sin(a);
              const statColor = statColorMode === 'conditional' ? getConditionalColor(stat.value) : stat.color;

              return (
                <motion.g
                  key={stat.key}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.08 + i * 0.03, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: `${lx}px ${ly}px`, transformBox: 'view-box' }}
                >
                  <circle cx={px} cy={py} r={4} fill={statColor} stroke={isDark ? '#0f172a' : '#ffffff'} strokeWidth={1.5} />
                  <rect
                    x={lx - 24}
                    y={ly - 10}
                    width={48}
                    height={20}
                    rx={6}
                    fill={isDark ? '#1e293b' : '#ffffff'}
                    stroke={isDark ? '#334155' : '#e2e8f0'}
                    strokeWidth={1}
                  />
                  <text x={lx} y={ly} textAnchor="middle" dominantBaseline="central" className="text-[10px] font-mono font-bold select-none">
                    <tspan fill={statColor} fontWeight="800">
                      {stat.shortLabel}
                    </tspan>{' '}
                    <tspan fill={isDark ? '#f8fafc' : '#0f172a'} fontWeight="900">
                      {stat.value}
                    </tspan>
                  </text>
                </motion.g>
              );
            })}
          </motion.g>
        </svg>
      </div>

      <motion.div
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="hidden sm:flex flex-col gap-2 shrink-0 z-10 w-24 sm:w-28 text-right"
      >
        <div className="p-2.5 rounded-xl bg-white/95 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-0.5">
          <span className="text-[9px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500 font-bold block truncate">
            Lowest Stat
          </span>
          <div className="flex items-center justify-end gap-1.5 font-mono">
            <span className="font-black text-slate-900 dark:text-slate-100 text-xs">{lowestStat.value}</span>
            <span className="px-1 py-0.2 rounded text-[9px] font-black text-white" style={{ backgroundColor: lowestStat.color }}>
              {lowestStat.shortLabel}
            </span>
          </div>
        </div>

        <div className="p-2.5 rounded-xl bg-white/95 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-0.5">
          <span className="text-[9px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500 font-bold block truncate">
            Special
          </span>
          <div className="flex items-baseline justify-end gap-1 font-mono">
            <span className="font-black text-slate-900 dark:text-slate-100 text-xs">{specTotal}</span>
            <span className="text-[9px] text-slate-400 dark:text-slate-500 font-semibold">SPA+SPD</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

