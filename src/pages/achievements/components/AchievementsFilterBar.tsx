import React from 'react';
import { Search } from 'lucide-react';
import { ACHIEVEMENT_FILTER_TABS, ACHIEVEMENTS_COPY, AchievementFilter } from '../Achievements.constants';
import { ACHIEVEMENTS_STYLES } from '../Achievements.styles';

interface AchievementsFilterBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  selectedFilter: AchievementFilter;
  onSelectFilter: (filter: AchievementFilter) => void;
}

export const AchievementsFilterBar: React.FC<AchievementsFilterBarProps> = ({
  search,
  onSearchChange,
  selectedFilter,
  onSelectFilter,
}) => {
  return (
    <div className={ACHIEVEMENTS_STYLES.toolbox}>
      <div className="relative w-full sm:w-80">
        <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={ACHIEVEMENTS_COPY.filterBar.searchPlaceholder}
          className={ACHIEVEMENTS_STYLES.searchInput}
        />
      </div>

      <div className={ACHIEVEMENTS_STYLES.filterScrollRow}>
        {ACHIEVEMENT_FILTER_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelectFilter(tab.id)}
            className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              selectedFilter === tab.id
                ? ACHIEVEMENTS_STYLES.filterChipActive
                : ACHIEVEMENTS_STYLES.filterChipIdle
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
};

