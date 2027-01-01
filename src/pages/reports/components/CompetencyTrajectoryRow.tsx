import React, { CSSProperties } from 'react';
import { Award, Layers } from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { GenerationProgressionEntry, MinigameCompetencyEntry } from '../utils/reportMetrics';
import { REPORTS_STYLES } from '../reports.styles';

interface CompetencyTrajectoryRowProps {
  isDark: boolean;
  isEntriesLoaded: boolean;
  shouldAnimate: boolean;
  totalUnlocked: number;
  minigamesData: MinigameCompetencyEntry[];
  genProgressionData: GenerationProgressionEntry[];
  chartTooltipStyle: CSSProperties;
  chartTooltipTextStyle: CSSProperties;
}

export const CompetencyTrajectoryRow: React.FC<CompetencyTrajectoryRowProps> = ({
  isDark,
  isEntriesLoaded,
  shouldAnimate,
  totalUnlocked,
  minigamesData,
  genProgressionData,
  chartTooltipStyle,
  chartTooltipTextStyle,
}) => {
  return (
    <div className={REPORTS_STYLES.rowGrid}>
      {/* Chart 3: Minigame Competency Breakdown */}
      <div className={REPORTS_STYLES.chartCardHalf}>
        <div>
          <h3 className={REPORTS_STYLES.chartTitle}>
            <Award className="w-4 h-4 text-amber-500 dark:text-amber-400" />
            <span>Competency Breakdown</span>
          </h3>
          <p className={REPORTS_STYLES.chartSubtitle}>
            Trophy win distribution across all four Pokémon memory and knowledge minigames
          </p>
        </div>

        <div className={REPORTS_STYLES.chartViewportPadded}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={minigamesData} layout="vertical" margin={{ top: 10, right: 20, left: 40, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke={isDark ? '#334155' : '#f1f5f9'} />
              <XAxis
                type="number"
                allowDecimals={false}
                domain={[0, (dataMax: number) => Math.max(4, dataMax)]}
                tick={{ fontSize: 11, fill: isDark ? '#94a3b8' : '#64748b' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                dataKey="name"
                type="category"
                tick={{ fontSize: 10, fill: isDark ? '#cbd5e1' : '#334155', fontWeight: 600 }}
                axisLine={false}
                tickLine={false}
                width={115}
              />
              <Tooltip
                isAnimationActive={false}
                cursor={{ fill: isDark ? 'rgba(51, 65, 85, 0.3)' : 'rgba(241, 245, 249, 0.6)' }}
                wrapperStyle={{ outline: 'none', zIndex: 50, pointerEvents: 'none' }}
                contentStyle={chartTooltipStyle}
                labelStyle={chartTooltipTextStyle}
                itemStyle={chartTooltipTextStyle}
              />
              <Bar
                dataKey="wins"
                name="Victories"
                radius={[0, 6, 6, 0]}
                isAnimationActive={shouldAnimate}
                animationDuration={700}
                animationEasing="ease-out"
              >
                {minigamesData.map((entry, index) => (
                  <Cell key={`bar-cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className={REPORTS_STYLES.chartFooterRow}>
          <span>Total Minigame Victories:</span>
          <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
            {minigamesData.reduce((acc, m) => acc + m.wins, 0)} Wins
          </span>
        </div>
      </div>

      {/* Chart 4: Regional Discovery Trajectory */}
      <div className={REPORTS_STYLES.chartCardHalf}>
        <div>
          <h3 className={REPORTS_STYLES.chartTitle}>
            <Layers className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>Regional Discovery Trajectory</span>
          </h3>
          <p className={REPORTS_STYLES.chartSubtitle}>
            Cumulative species unlocked across canonical Pokémon Generations
          </p>
        </div>

        <div className={REPORTS_STYLES.chartViewportPadded}>
          {!isEntriesLoaded ? (
            <div className="w-full h-full rounded-2xl bg-slate-100/70 dark:bg-slate-800/40 animate-pulse" />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={genProgressionData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="areaGradientReports" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? '#334155' : '#f1f5f9'} />
                <XAxis
                  dataKey="gen"
                  tick={{ fontSize: 11, fill: isDark ? '#94a3b8' : '#64748b' }}
                  axisLine={{ stroke: isDark ? '#334155' : '#e2e8f0' }}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  domain={[0, (dataMax: number) => Math.max(1, dataMax)]}
                  tick={{ fontSize: 11, fill: isDark ? '#94a3b8' : '#64748b' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  isAnimationActive={false}
                  cursor={{ stroke: isDark ? '#475569' : '#cbd5e1', strokeWidth: 1, strokeDasharray: '3 3' }}
                  wrapperStyle={{ outline: 'none', zIndex: 50, pointerEvents: 'none' }}
                  content={({ active, payload, label }) => {
                    const point = payload?.[0]?.payload;
                    if (!active || !point) return null;
                    return (
                      <div style={chartTooltipStyle} className="text-xs space-y-1">
                        <div className="font-bold">{label}</div>
                        <div className="text-blue-500 font-semibold">Cumulative Unlocked: {point.cumulative}</div>
                        <div className="text-[11px] opacity-80">
                          Unlocked in {label}: {point.unlocked} / {point.total}
                        </div>
                      </div>
                    );
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="cumulative"
                  name="Cumulative Unlocked"
                  stroke="#2563eb"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#areaGradientReports)"
                  isAnimationActive={shouldAnimate}
                  animationDuration={750}
                  animationEasing="ease-out"
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className={REPORTS_STYLES.chartFooterRow}>
          <span>Kanto (Gen 1) → Paldea (Gen 9)</span>
          <span className="font-mono font-bold text-slate-900 dark:text-white">{totalUnlocked} Total Species</span>
        </div>
      </div>
    </div>
  );
};

