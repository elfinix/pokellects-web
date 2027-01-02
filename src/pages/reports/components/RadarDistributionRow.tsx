import React, { CSSProperties } from 'react';
import { motion } from 'motion/react';
import { Activity, Globe } from 'lucide-react';
import {
  Cell,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { CollectionMetrics, RadarStatPoint, RegionalPieEntry } from '../utils/reportMetrics';
import { REPORTS_COPY } from '../Reports.constants';
import { REPORTS_STYLES } from '../Reports.styles';

interface RegionalTooltipProps {
  active?: boolean;
  payload?: Array<{ payload?: { name: string; value: number; color: string } }>;
  isDark: boolean;
}

const RegionalDistributionTooltip: React.FC<RegionalTooltipProps> = ({ active, payload, isDark }) => {
  const region = payload?.[0]?.payload;
  if (!active || !region) return null;

  return (
    <div
      className="rounded-xl px-3 py-2 text-xs font-semibold shadow-lg"
      style={{
        backgroundColor: isDark ? '#0f172a' : '#ffffff',
        border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`,
        color: isDark ? '#e2e8f0' : '#334155',
      }}
    >
      <span style={{ color: region.color }}>
        {region.name}: {region.value}{REPORTS_COPY.radarRow.regionalTooltipSuffix}
      </span>
    </div>
  );
};

interface RadarDistributionRowProps {
  isDark: boolean;
  isEntriesLoaded: boolean;
  shouldAnimate: boolean;
  unlockedCount: number;
  metrics: CollectionMetrics;
  radarData: RadarStatPoint[];
  regionalPieData: RegionalPieEntry[];
  hasRegionalUnlocked: boolean;
  chartTooltipStyle: CSSProperties;
  chartTooltipTextStyle: CSSProperties;
}

export const RadarDistributionRow: React.FC<RadarDistributionRowProps> = ({
  isDark,
  isEntriesLoaded,
  shouldAnimate,
  unlockedCount,
  metrics,
  radarData,
  regionalPieData,
  hasRegionalUnlocked,
  chartTooltipStyle,
  chartTooltipTextStyle,
}) => {
  return (
    <div className={REPORTS_STYLES.rowGrid}>
      {/* Chart 1: Base Stat Attribute Radar */}
      <div className={REPORTS_STYLES.chartCardHalf}>
        <div>
          <h3 className={REPORTS_STYLES.chartTitle}>
            <Activity className="w-4 h-4 text-red-600 dark:text-red-400" />
            <span>{REPORTS_COPY.radarRow.radarTitle}</span>
          </h3>
          <p className={REPORTS_STYLES.chartSubtitle}>
            {REPORTS_COPY.radarRow.radarSubtitle}
          </p>
        </div>

        <div className={REPORTS_STYLES.chartViewport}>
          {!isEntriesLoaded ? (
            <div className="w-40 h-40 rounded-full bg-slate-100 dark:bg-slate-800/70 animate-pulse" />
          ) : unlockedCount > 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke={isDark ? '#334155' : '#e2e8f0'} strokeDasharray="3 3" />
                  <PolarAngleAxis
                    dataKey="stat"
                    tick={{ fontSize: 11, fill: isDark ? '#cbd5e1' : '#475569', fontWeight: 600 }}
                  />
                  <PolarRadiusAxis
                    angle={30}
                    domain={[0, 140]}
                    stroke={isDark ? '#475569' : '#cbd5e1'}
                    tick={{ fontSize: 9, fill: isDark ? '#64748b' : '#94a3b8' }}
                  />
                  <Radar
                    name={REPORTS_COPY.radarRow.trainerAverage}
                    dataKey="avg"
                    stroke="#dc2626"
                    fill="#dc2626"
                    fillOpacity={0.4}
                    isAnimationActive={shouldAnimate}
                    animationDuration={700}
                    animationEasing="ease-out"
                  />
                  <Tooltip
                    isAnimationActive={false}
                    wrapperStyle={{ outline: 'none', zIndex: 50, pointerEvents: 'none' }}
                    contentStyle={chartTooltipStyle}
                    labelStyle={chartTooltipTextStyle}
                    itemStyle={chartTooltipTextStyle}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </motion.div>
          ) : (
            <div className={REPORTS_STYLES.emptyPrompt}>
              {REPORTS_COPY.radarRow.radarEmpty}
            </div>
          )}
        </div>

        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-center">
          <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/80">
            <span className="text-[10px] text-slate-400 dark:text-slate-500 block font-semibold">{REPORTS_COPY.radarRow.avgHp}</span>
            <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">{metrics.avgStats.hp}</span>
          </div>
          <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/80">
            <span className="text-[10px] text-slate-400 dark:text-slate-500 block font-semibold">{REPORTS_COPY.radarRow.avgAtk}</span>
            <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">{metrics.avgStats.attack}</span>
          </div>
          <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/80">
            <span className="text-[10px] text-slate-400 dark:text-slate-500 block font-semibold">{REPORTS_COPY.radarRow.avgSpeed}</span>
            <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">{metrics.avgStats.speed}</span>
          </div>
        </div>
      </div>

      {/* Chart 2: Regional Distribution Donut Chart */}
      <div className={REPORTS_STYLES.chartCardHalf}>
        <div>
          <h3 className={REPORTS_STYLES.chartTitle}>
            <Globe className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>{REPORTS_COPY.radarRow.regionalTitle}</span>
          </h3>
          <p className={REPORTS_STYLES.chartSubtitle}>
            {REPORTS_COPY.radarRow.regionalSubtitle}
          </p>
        </div>

        <div className={REPORTS_STYLES.chartViewport}>
          {!isEntriesLoaded ? (
            <div className="w-40 h-40 rounded-full bg-slate-100 dark:bg-slate-800/70 animate-pulse" />
          ) : hasRegionalUnlocked ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={regionalPieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                    dataKey="value"
                    isAnimationActive={shouldAnimate}
                    animationDuration={750}
                    animationEasing="ease-out"
                  >
                    {regionalPieData.map((entry, index) => (
                      <Cell key={`region-cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    isAnimationActive={false}
                    content={<RegionalDistributionTooltip isDark={isDark} />}
                    wrapperStyle={{ outline: 'none', zIndex: 50, pointerEvents: 'none' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>
          ) : (
            <div className={REPORTS_STYLES.emptyPrompt}>
              {REPORTS_COPY.radarRow.regionalEmpty}
            </div>
          )}
        </div>

        <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap gap-1.5 text-xs">
            {regionalPieData.map((item) => (
              <div
                key={item.name}
                className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/60 px-2 py-1 rounded-lg"
              >
                <span className="w-2 h-2 rounded-full shrink-0 shadow-2xs" style={{ backgroundColor: item.color }} />
                <span className="font-semibold text-slate-700 dark:text-slate-200 text-[10px]">{item.name}</span>
                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono font-medium">({item.value})</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

