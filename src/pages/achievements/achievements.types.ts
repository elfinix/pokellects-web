import React from 'react';
import { PokemonType } from '@/types/pokemon';

export type AchievementCategory = 'dex' | 'region' | 'type' | 'games';
export type AchievementFilter = 'all' | AchievementCategory;

export interface AchievementGroup {
  id: string;
  category: AchievementCategory;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  iconColor: string;
  milestones: number[];
  currentVal: number;
}

export interface EvaluatedAchievement extends AchievementGroup {
  completedMilestonesCount: number;
  isCompleted: boolean;
  nextMilestone: number;
  progressPercent: number;
}

export interface TypeAchievementSpec {
  id: string;
  type: PokemonType;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  iconColor: string;
}

