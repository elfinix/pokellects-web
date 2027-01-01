import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { WorkspaceTab } from '@/shared/components';
import { ADMIN_NAV_CARDS } from '../admin-dashboard.constants';
import { ADMIN_DASHBOARD_STYLES } from '../admin-dashboard.styles';

interface QuickNavGridProps {
  onNavigate?: (tab: WorkspaceTab) => void;
}

export const QuickNavGrid: React.FC<QuickNavGridProps> = ({ onNavigate }) => {
  return (
    <div className={ADMIN_DASHBOARD_STYLES.quickNavGrid}>
      {ADMIN_NAV_CARDS.map((card) => {
        const Icon = card.icon;
        return (
          <button
            key={card.tab}
            type="button"
            onClick={() => onNavigate?.(card.tab)}
            className={`${ADMIN_DASHBOARD_STYLES.quickNavCard} ${card.cardBorderHover}`}
          >
            <div className="flex items-center justify-between">
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${card.iconBoxClass}`}>
                <Icon className="w-5 h-5" />
              </div>
              <ArrowUpRight className={`w-4 h-4 text-slate-400 transition-colors ${card.arrowHoverClass}`} />
            </div>
            <div className="mt-4 space-y-1">
              <h3 className={`text-sm font-bold text-slate-900 dark:text-slate-100 transition-colors ${card.titleHoverClass}`}>
                {card.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{card.description}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
};

