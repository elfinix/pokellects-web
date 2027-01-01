import { Pokemon } from '@/types/pokemon';
import { GEN1_PART1_POKEMON } from './data/gen1.part1.pokemon';
import { GEN1_PART2_AND_GEN2_POKEMON } from './data/gen1-2.pokemon';
import { GEN3_AND_GEN4_POKEMON } from './data/gen3-4.pokemon';
import { GEN5_AND_GEN6_POKEMON } from './data/gen5-6.pokemon';
import { GEN7_TO_9_POKEMON } from './data/gen7-9.pokemon';

/**
 * Core Pokémon static mock dataset spanning all 9 generations.
 * Serves as an instant offline/fallback database for local exploration,
 * instant mini-games, and offline resilience.
 */
export const POKEMON_DATABASE: Pokemon[] = [
  ...GEN1_PART1_POKEMON,
  ...GEN1_PART2_AND_GEN2_POKEMON,
  ...GEN3_AND_GEN4_POKEMON,
  ...GEN5_AND_GEN6_POKEMON,
  ...GEN7_TO_9_POKEMON,
];

export default POKEMON_DATABASE;
