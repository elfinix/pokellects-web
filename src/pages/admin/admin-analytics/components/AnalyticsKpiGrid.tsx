import React from 'react';
import { BookOpen, Gamepad2, Shield, TrendingUp } from 'lucide-react';
import { ADMIN_ANALYTICS_COPY, KPI_TONE_CLASSES } from '../AdminAnalytics.constants';
import { ADMIN_ANALYTICS_STYLES } from '../AdminAnalytics.styles';
import { AdminAnalyticsOverview } from '../utils/platformAnalytics';

interface AnalyticsKpiGridProps {
  overview: AdminAnalyticsOverview;
}

export const AnalyticsKpiGrid: React.FC<AnalyticsKpiGridProps> = ({ overview }) => {
  const cards = [
    { label: ADMIN_ANALYTICS_COPY.kpi.activeTrainers, value: overview.trainers, detail: ADMIN_ANALYTICS_COPY.kpi.activeTrainersDetail, icon: Shield, tone: 'indigo' },
    { label: ADMIN_ANALYTICS_COPY.kpi.uniqueSpecies, value: overview.uniqueSpecies, detail: ADMIN_ANALYTICS_COPY.kpi.uniqueSpeciesDetail, icon: BookOpen, tone: 'purple' },
    { label: ADMIN_ANALYTICS_COPY.kpi.minigameSessions, value: overview.sessions, detail: ADMIN_ANALYTICS_COPY.kpi.minigameSessionsDetail, icon: Gamepad2, tone: 'amber' },
    { label: ADMIN_ANALYTICS_COPY.kpi.minigameWinRate, value: `${overview.winRate}%`, detail: ADMIN_ANALYTICS_COPY.kpi.minigameWinRateDetail, icon: TrendingUp, tone: 'emerald' },
  ];

  return (
    <div className={ADMIN_ANALYTICS_STYLES.kpiGrid}>
      {cards.map((metric) => {
        const Icon = metric.icon;
        return (
          <div key={metric.label} className={ADMIN_ANALYTICS_STYLES.kpiCard}>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">
                {metric.label}
              </span>
              <span className={`w-8 h-8 rounded-xl border flex items-center justify-center ${KPI_TONE_CLASSES[metric.tone]}`}>
                <Icon className="w-4 h-4" />
              </span>
            </div>
            <div className="mt-3 text-2xl font-black font-display text-slate-900 dark:text-slate-100">
              {metric.value}
            </div>
            <p className="mt-0.5 text-[10px] text-slate-400 dark:text-slate-500">{metric.detail}</p>
          </div>
        );
      })}
    </div>
  );
};

