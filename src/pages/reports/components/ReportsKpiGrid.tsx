import React from 'react';
import { PieChart as PieChartIcon, Scale, TrendingUp, Zap } from 'lucide-react';
import { PokedexStats } from '@/context/PokedexContext';
import { CollectionMetrics } from '../utils/reportMetrics';
import { REPORTS_STYLES } from '../reports.styles';

interface ReportsKpiGridProps {
  stats: PokedexStats;
  metrics: CollectionMetrics;
}

export const ReportsKpiGrid: React.FC<ReportsKpiGridProps> = ({ stats, metrics }) => {
  return (
    <div className={REPORTS_STYLES.kpiGrid}>
      {/* Metric 1: Discovery Completion */}
      <div className={REPORTS_STYLES.kpiCard}>
        <div className="flex items-center justify-between">
          <span className={REPORTS_STYLES.kpiLabel}>Registry Velocity</span>
          <div className="w-8 h-8 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 flex items-center justify-center">
            <TrendingUp className="w-4 h-4" />
          </div>
        </div>
        <div>
          <div className={REPORTS_STYLES.kpiValue}>{stats.completionRatePercent}%</div>
          <span className={REPORTS_STYLES.kpiSubtext}>
            {stats.totalUnlocked} of {stats.totalDexCount} species documented
          </span>
        </div>
        <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-red-600 h-full rounded-full transition-all duration-500"
            style={{ width: `${stats.completionRatePercent}%` }}
          />
        </div>
      </div>

      {/* Metric 2: Average Base Stat Total */}
      <div className={REPORTS_STYLES.kpiCard}>
        <div className="flex items-center justify-between">
          <span className={REPORTS_STYLES.kpiLabel}>Average Power (BST)</span>
          <div className="w-8 h-8 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <Zap className="w-4 h-4" />
          </div>
        </div>
        <div>
          <div className={REPORTS_STYLES.kpiValue}>{metrics.avgBst || '---'}</div>
          <span className={`${REPORTS_STYLES.kpiSubtext} truncate`}>
            Peak: {metrics.highestBstPokemon?.displayName || 'None'}
          </span>
        </div>
        <div className="text-[11px] font-mono text-slate-400 dark:text-slate-500 flex items-center justify-between">
          <span>Global Max: 780</span>
          <span className="text-amber-600 dark:text-amber-400 font-semibold">Tier Average</span>
        </div>
      </div>

      {/* Metric 3: Physical Biometrics */}
      <div className={REPORTS_STYLES.kpiCard}>
        <div className="flex items-center justify-between">
          <span className={REPORTS_STYLES.kpiLabel}>Biometric Apex</span>
          <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <Scale className="w-4 h-4" />
          </div>
        </div>
        <div>
          <div className={`${REPORTS_STYLES.kpiValue} truncate`}>
            {metrics.heaviestPokemon ? `${metrics.heaviestPokemon.weight / 10} kg` : '---'}
          </div>
          <span className={`${REPORTS_STYLES.kpiSubtext} truncate`}>
            Heaviest: {metrics.heaviestPokemon?.displayName || 'None'}
          </span>
        </div>
        <div className="text-[11px] font-mono text-slate-400 dark:text-slate-500 flex items-center justify-between truncate">
          <span>Tallest: {metrics.tallestPokemon?.displayName || '---'}</span>
          <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
            {metrics.tallestPokemon ? `${metrics.tallestPokemon.height / 10}m` : ''}
          </span>
        </div>
      </div>

      {/* Metric 4: Type Diversity */}
      <div className={REPORTS_STYLES.kpiCard}>
        <div className="flex items-center justify-between">
          <span className={REPORTS_STYLES.kpiLabel}>Typing Diversity</span>
          <div className="w-8 h-8 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 flex items-center justify-center">
            <PieChartIcon className="w-4 h-4" />
          </div>
        </div>
        <div>
          <div className={REPORTS_STYLES.kpiValue}>
            {metrics.typeCoverage}{' '}
            <span className="text-sm text-slate-400 dark:text-slate-500 font-normal">/ 18</span>
          </div>
          <span className={REPORTS_STYLES.kpiSubtext}>
            Primary:{' '}
            <span className="font-bold text-slate-700 dark:text-slate-200">{metrics.dominantType}</span> (
            {metrics.dominantTypeCount})
          </span>
        </div>
        <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-purple-600 h-full rounded-full transition-all duration-500"
            style={{ width: `${(metrics.typeCoverage / 18) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
};
