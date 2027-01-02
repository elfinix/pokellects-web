import React, { useMemo, useState } from 'react';
import { Trophy } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { usePokedex } from '@/context/PokedexContext';
import {
  ACHIEVEMENT_GROUPS_META,
  ACHIEVEMENTS_COPY,
  AchievementFilter,
} from './Achievements.constants';
import { ACHIEVEMENTS_STYLES } from './Achievements.styles';
import {
  buildAchievementGroups,
  computeUnlockedByType,
  evaluateAchievementMilestones,
  extractGameWins,
} from './utils/evaluateAchievements';
import { AchievementsSummaryGrid } from './components/AchievementsSummaryGrid';
import { AchievementsFilterBar } from './components/AchievementsFilterBar';
import { AchievementGroupSection } from './components/AchievementGroupSection';

export const AchievementsPage: React.FC = () => {
  const { stats, allPokemon, unlockedIds } = usePokedex();
  const { currentUser } = useAuth();

  const [search, setSearch] = useState('');
  const [selectedGroupFilter, setSelectedGroupFilter] = useState<AchievementFilter>('all');

  const unlockedByType = useMemo(
    () => computeUnlockedByType(allPokemon, unlockedIds),
    [allPokemon, unlockedIds],
  );
  const gameWins = useMemo(() => extractGameWins(currentUser), [currentUser]);

  const allAchievements = useMemo(
    () => buildAchievementGroups(stats, unlockedByType, gameWins),
    [stats, unlockedByType, gameWins],
  );

  const evaluatedAchievements = useMemo(
    () => evaluateAchievementMilestones(allAchievements),
    [allAchievements],
  );

  const filteredList = useMemo(() => {
    const q = search.trim().toLowerCase();
    return evaluatedAchievements.filter((ach) => {
      if (selectedGroupFilter !== 'all' && ach.category !== selectedGroupFilter) {
        return false;
      }
      if (!q) return true;
      return ach.title.toLowerCase().includes(q) || ach.description.toLowerCase().includes(q);
    });
  }, [evaluatedAchievements, selectedGroupFilter, search]);

  const totalCompletedCount = evaluatedAchievements.filter((a) => a.isCompleted).length;

  return (
    <div className={ACHIEVEMENTS_STYLES.page}>
      <div className={ACHIEVEMENTS_STYLES.headerWrap}>
        <h1 className={ACHIEVEMENTS_STYLES.heading}>
          <div className={ACHIEVEMENTS_STYLES.headingBadge}>
            <Trophy className={ACHIEVEMENTS_STYLES.headingIcon} />
          </div>
          <span>{ACHIEVEMENTS_COPY.title}</span>
        </h1>
        <p className={ACHIEVEMENTS_STYLES.subheading}>{ACHIEVEMENTS_COPY.subtitle}</p>
      </div>

      <AchievementsSummaryGrid
        totalChallenges={evaluatedAchievements.length}
        completedCount={totalCompletedCount}
      />

      <AchievementsFilterBar
        search={search}
        onSearchChange={setSearch}
        selectedFilter={selectedGroupFilter}
        onSelectFilter={setSelectedGroupFilter}
      />

      <div className={ACHIEVEMENTS_STYLES.groupsStack}>
        {ACHIEVEMENT_GROUPS_META.filter(
          (g) => selectedGroupFilter === 'all' || selectedGroupFilter === g.id,
        ).map((group) => (
          <AchievementGroupSection
            key={group.id}
            label={group.label}
            description={group.desc}
            achievements={filteredList.filter((a) => a.category === group.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default AchievementsPage;
