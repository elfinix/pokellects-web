import { EvolutionNode, Pokemon, PokemonType } from '@/types/pokemon';
import {
  RADAR_STAT_ORDER,
  STAT_CONFIG,
  STAT_ORDER,
  StatMeta,
  TYPE_CHART,
} from './pokemon-detail-modal.constants';

export interface OrderedStat extends StatMeta {
  value: number;
}

export interface DefensiveMatchupGroups {
  quadWeaknesses: PokemonType[];
  doubleWeaknesses: PokemonType[];
  halfResistances: PokemonType[];
  quadResistances: PokemonType[];
  immunities: PokemonType[];
  regularDamageTypes: PokemonType[];
}

export const getConditionalColor = (val: number): string => {
  if (val >= 100) return '#10b981';
  if (val >= 70) return '#3b82f6';
  if (val >= 50) return '#f59e0b';
  return '#ef4444';
};

export function mapStatsByOrder(pokemon: Pokemon, order: string[]): OrderedStat[] {
  return order.map((key) => {
    const found = pokemon.stats.find((s) => s.name === key);
    const meta = STAT_CONFIG[key] || {
      key,
      label: key,
      shortLabel: key.toUpperCase().slice(0, 3),
      color: '#64748b',
    };
    return { ...meta, value: found ? found.baseStat : 0 };
  });
}

export function computeStatSummary(pokemon: Pokemon) {
  const orderedStats = mapStatsByOrder(pokemon, STAT_ORDER);
  const radarStats = mapStatsByOrder(pokemon, RADAR_STAT_ORDER);
  const highestStat = orderedStats.reduce((max, s) => (s.value > max.value ? s : max), orderedStats[0]);
  const lowestStat = orderedStats.reduce((min, s) => (s.value < min.value ? s : min), orderedStats[0]);
  const physTotal =
    (pokemon.stats.find((s) => s.name === 'attack')?.baseStat || 0) +
    (pokemon.stats.find((s) => s.name === 'defense')?.baseStat || 0);
  const specTotal =
    (pokemon.stats.find((s) => s.name === 'special-attack')?.baseStat || 0) +
    (pokemon.stats.find((s) => s.name === 'special-defense')?.baseStat || 0);
  const totalBaseStats = pokemon.stats.reduce((sum, s) => sum + s.baseStat, 0);

  return { orderedStats, radarStats, highestStat, lowestStat, physTotal, specTotal, totalBaseStats };
}

export function computeDefensiveMatchups(types: PokemonType[]): DefensiveMatchupGroups {
  const allTypes = Object.keys(TYPE_CHART) as PokemonType[];
  const defensiveMultipliers = {} as Record<PokemonType, number>;

  allTypes.forEach((attackingType) => {
    let multiplier = 1;
    types.forEach((defendingType) => {
      const effect = TYPE_CHART[attackingType]?.[defendingType];
      if (effect !== undefined) {
        multiplier *= effect;
      }
    });
    defensiveMultipliers[attackingType] = multiplier;
  });

  return {
    quadWeaknesses: allTypes.filter((t) => defensiveMultipliers[t] >= 4),
    doubleWeaknesses: allTypes.filter((t) => defensiveMultipliers[t] === 2),
    halfResistances: allTypes.filter((t) => defensiveMultipliers[t] === 0.5),
    quadResistances: allTypes.filter((t) => defensiveMultipliers[t] <= 0.25 && defensiveMultipliers[t] > 0),
    immunities: allTypes.filter((t) => defensiveMultipliers[t] === 0),
    regularDamageTypes: allTypes.filter((t) => defensiveMultipliers[t] === 1),
  };
}

export function getEvolutionStage(tree: EvolutionNode | null, currentId: number): string {
  if (!tree || !tree.evolvesTo || tree.evolvesTo.length === 0) return 'Standalone';
  if (tree.id === currentId) return 'Base Stage';

  for (const child of tree.evolvesTo) {
    if (child.id === currentId) {
      return child.evolvesTo && child.evolvesTo.length > 0 ? 'Stage 1' : 'Final Stage';
    }
    if (child.evolvesTo) {
      for (const grandchild of child.evolvesTo) {
        if (grandchild.id === currentId) return 'Stage 2';
      }
    }
  }
  return 'Lineage';
}

export function formatPhysicalDimensions(height?: number, weight?: number) {
  const heightM = height ? height / 10 : null;
  const heightImperial = heightM
    ? (() => {
        const totalInches = heightM * 39.3701;
        const ft = Math.floor(totalInches / 12);
        const inches = Math.round(totalInches % 12);
        return `${ft}'${String(inches).padStart(2, '0')}"`;
      })()
    : null;

  const weightKg = weight ? weight / 10 : null;
  const weightImperial = weightKg ? `${(weightKg * 2.20462).toFixed(1)} lbs` : null;

  return { heightM, heightImperial, weightKg, weightImperial };
}

