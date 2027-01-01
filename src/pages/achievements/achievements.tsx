import React, { useMemo, useState } from 'react';
import { Trophy } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { usePokedex } from '@/context/PokedexContext';
import { ACHIEVEMENT_GROUPS_META, AchievementFilter } from './achievements.constants';
import { ACHIEVEMENTS_STYLES } from './achievements.styles';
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
            <Trophy className="w-5 h-5" />
          </div>
          <span>Achievements</span>
        </h1>
        <p className={ACHIEVEMENTS_STYLES.subheading}>
          Track milestones across Pokédex completion, regional cataloging, elemental typing diversity, and minigame competency.
        </p>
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

      <div className="space-y-6 sm:space-y-8">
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

