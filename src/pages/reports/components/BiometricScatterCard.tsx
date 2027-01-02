import React, { CSSProperties } from 'react';
import { Ruler } from 'lucide-react';
import {
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from 'recharts';
import { BiometricScatterPoint } from '../utils/reportMetrics';
import { REPORTS_COPY } from '../Reports.constants';
import { REPORTS_STYLES } from '../Reports.styles';

interface BiometricScatterCardProps {
  isDark: boolean;
  isEntriesLoaded: boolean;
  shouldAnimate: boolean;
  unlockedCount: number;
  scatterData: BiometricScatterPoint[];
  chartTooltipStyle: CSSProperties;
  chartTooltipTextStyle: CSSProperties;
}

export const BiometricScatterCard: React.FC<BiometricScatterCardProps> = ({
  isDark,
  isEntriesLoaded,
  shouldAnimate,
  unlockedCount,
  scatterData,
  chartTooltipStyle,
  chartTooltipTextStyle,
}) => {
  return (
    <div className={REPORTS_STYLES.chartCardFull}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className={REPORTS_STYLES.chartTitle}>
            <Ruler className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>{REPORTS_COPY.scatter.title}</span>
          </h3>
          <p className={REPORTS_STYLES.chartSubtitle}>
            {REPORTS_COPY.scatter.subtitle}
          </p>
        </div>
        <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-xl shrink-0">
          {unlockedCount}{REPORTS_COPY.scatter.samplePointsSuffix}
        </span>
      </div>

      <div className="h-64 sm:h-80 w-full pt-2">
        {!isEntriesLoaded ? (
          <div className="w-full h-full rounded-2xl bg-slate-100/70 dark:bg-slate-800/40 animate-pulse" />
        ) : scatterData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 15, right: 25, bottom: 15, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#334155' : '#f1f5f9'} />
              <XAxis
                type="number"
                dataKey="weight"
                name={REPORTS_COPY.scatter.weightName}
                unit={REPORTS_COPY.scatter.weightUnit}
                tick={{ fontSize: 11, fill: isDark ? '#94a3b8' : '#64748b' }}
                label={{
                  value: REPORTS_COPY.scatter.weightAxisLabel,
                  position: 'insideBottomRight',
                  offset: -10,
                  fontSize: 11,
                  fill: isDark ? '#64748b' : '#94a3b8',
                }}
              />
              <YAxis
                type="number"
                dataKey="height"
                name={REPORTS_COPY.scatter.heightName}
                unit={REPORTS_COPY.scatter.heightUnit}
                tick={{ fontSize: 11, fill: isDark ? '#94a3b8' : '#64748b' }}
                label={{
                  value: REPORTS_COPY.scatter.heightAxisLabel,
                  angle: -90,
                  position: 'insideLeft',
                  offset: 0,
                  fontSize: 11,
                  fill: isDark ? '#64748b' : '#94a3b8',
                }}
              />
              <ZAxis range={[60, 60]} />
              <Tooltip
                isAnimationActive={false}
                cursor={{ strokeDasharray: '3 3' }}
                wrapperStyle={{ outline: 'none', zIndex: 50, pointerEvents: 'none' }}
                contentStyle={chartTooltipStyle}
                labelStyle={chartTooltipTextStyle}
                itemStyle={chartTooltipTextStyle}
              />
              <Scatter
                name={REPORTS_COPY.scatter.speciesSeriesName}
                data={scatterData}
                isAnimationActive={shouldAnimate}
                animationDuration={700}
                animationEasing="ease-out"
              >
                {scatterData.map((entry, index) => (
                  <Cell key={`scatter-cell-main-${index}`} fill={entry.color} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full flex items-center justify-center text-xs text-slate-400 dark:text-slate-500 italic">
            {REPORTS_COPY.scatter.emptyState}
          </div>
        )}
      </div>
    </div>
  );
};

