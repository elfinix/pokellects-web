import React from 'react';
import { Compass } from 'lucide-react';
import { DiscoveryChannelItem } from '../utils/platformAnalytics';
import { ADMIN_ANALYTICS_COPY } from '../AdminAnalytics.constants';
import { ADMIN_ANALYTICS_STYLES } from '../AdminAnalytics.styles';

interface DiscoveryChannelsCardProps {
  totalEntries: number;
  discoveryBreakdown: DiscoveryChannelItem[];
}

export const DiscoveryChannelsCard: React.FC<DiscoveryChannelsCardProps> = ({
  totalEntries,
  discoveryBreakdown,
}) => {
  return (
    <div className={ADMIN_ANALYTICS_STYLES.sectionCard}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-purple-600 dark:text-purple-400" />
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {ADMIN_ANALYTICS_COPY.channels.heading}
          </h2>
        </div>
        <span className="text-xs text-slate-400 dark:text-slate-500 font-mono">
          {totalEntries}{ADMIN_ANALYTICS_COPY.channels.totalEntriesSuffix}
        </span>
      </div>

      <div className="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden flex">
        {discoveryBreakdown.map((item) => (
          <div
            key={item.key}
            style={{ width: `${item.pct}%` }}
            className={`${item.color} h-full transition-all duration-500 first:rounded-l-full last:rounded-r-full`}
            title={`${item.label}: ${item.count} (${item.pct}%)`}
          />
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-2">
        {discoveryBreakdown.map((item) => (
          <div
            key={item.key}
            className="p-3 rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 space-y-1"
          >
            <div className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${item.color}`} />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate">
                {item.label}
              </span>
            </div>
            <div className="flex items-baseline justify-between pt-0.5">
              <span className="text-base font-bold text-slate-900 dark:text-slate-100 font-mono">
                {item.count}
              </span>
              <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
                {item.pct}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

