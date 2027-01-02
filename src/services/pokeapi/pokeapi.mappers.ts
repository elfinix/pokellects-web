import { Pokemon, PokemonType } from '@/types/pokemon';
import pokedexCatalog from '../data/pokedexCatalog.json';
import { BASE_STAT_ORDER, SPECIAL_DISPLAY_NAMES } from './pokeapi.constants';

type CatalogTuple = [number, string, PokemonType[], number, number, number[]];
const CATALOG_ROWS = pokedexCatalog as CatalogTuple[];
const CATALOG_BY_ID = new Map<number, CatalogTuple>(CATALOG_ROWS.map((row) => [row[0], row]));

/**
 * Calculates generation number (1 - 9) based on National Dex ID.
 */
export function getGenerationFromId(id: number): number {
  if (id <= 151) return 1;
  if (id <= 251) return 2;
  if (id <= 386) return 3;
  if (id <= 493) return 4;
  if (id <= 649) return 5;
  if (id <= 721) return 6;
  if (id <= 809) return 7;
  if (id <= 905) return 8;
  return 9;
}

/**
 * Official artwork sprite URL generator.
 */
export function getOfficialArtworkUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

/**
 * Pixel in-game front_default sprite URL generator (sprites > front_default).
 */
export function getFrontDefaultSpriteUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

/**
 * Shiny official artwork sprite URL generator.
 */
export function getShinyArtworkUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/${id}.png`;
}

/**
 * Authentic latest Pokémon cry audio OGG URL generator.
 */
export function getCryAudioUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/${id}.ogg`;
}

/**
 * Formats a canonical slug name (e.g. "porygon-z" or "mr-mime") into a polished display name.
 */
export function formatDisplayName(slug: string): string {
  if (!slug) return '';
  if (SPECIAL_DISPLAY_NAMES[slug]) return SPECIAL_DISPLAY_NAMES[slug];

  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Generates sensible aliases for robust lookup.
 */
export function generateAliases(slug: string, displayName: string): string[] {
  const set = new Set<string>();
  set.add(slug.toLowerCase());
  set.add(displayName.toLowerCase());
  set.add(slug.replace(/-/g, ' ').toLowerCase());
  set.add(slug.replace(/[-.':\s]/g, '').toLowerCase());

  if (slug === 'nidoran-f') {
    set.add('nidoran');
    set.add('nidoran f');
    set.add('nidoran female');
  } else if (slug === 'nidoran-m') {
    set.add('nidoran');
    set.add('nidoran m');
    set.add('nidoran male');
  } else if (slug === 'porygon-z') {
    set.add('porygon z');
    set.add('porygonz');
  } else if (slug === 'mr-mime') {
    set.add('mr mime');
    set.add('mrmime');
  } else if (slug === 'flabebe') {
    set.add('flabébé');
  }

  return Array.from(set);
}

/**
 * Creates a Pokémon record from the bundled static catalog (or a fallback stub).
 * Contains real canonical names, types, biometrics, and base stats with zero network calls;
 * rich fields (abilities, flavorText, genus, evolution chain) are hydrated on demand.
 */
export function createPokemonStub(id: number, name?: string): Pokemon {
  const row = CATALOG_BY_ID.get(id);
  const slug = name || row?.[1] || `pokemon-${id}`;
  const displayName = formatDisplayName(slug);
  const generation = getGenerationFromId(id);
  const types: PokemonType[] = row?.[2]?.length ? row[2] : ['normal'];
  const height = row?.[3] ?? 10;
  const weight = row?.[4] ?? 100;
  const statValues = row?.[5];

  return {
    id,
    name: slug,
    displayName,
    aliases: generateAliases(slug, displayName),
    generation,
    types,
    spriteUrl: getOfficialArtworkUrl(id),
    shinySpriteUrl: getShinyArtworkUrl(id),
    frontDefaultUrl: getFrontDefaultSpriteUrl(id),
    cryUrl: getCryAudioUrl(id),
    height,
    weight,
    genus: `${types[0]} Pokémon`,
    flavorText: `A ${types.join('/')} type Pokémon discovered in Generation ${generation}.`,
    stats: BASE_STAT_ORDER.map((statName, idx) => ({
      name: statName,
      baseStat: statValues?.[idx] ?? 50,
    })),
    abilities: [],
  };
}

/**
 * Generates the full 1,025 Pokémon catalogue from the bundled static dataset.
 */
export function generateInitialDexStubs(): Pokemon[] {
  return CATALOG_ROWS.map((row) => createPokemonStub(row[0], row[1]));
}

const SPECIAL_TRIGGER_LABELS: Record<string, string> = {
  shed: 'Shed (Empty Poké Ball)',
  spin: 'Spin with Sweet',
  'three-critical-hits': '3 Critical Hits',
  'take-damage': 'Take Damage under Stone',
  'tower-of-darkness': 'Tower of Darkness',
  'tower-of-waters': 'Tower of Waters',
  'recoil-damage': 'Recoil Damage in Battle',
  'agile-style-move': '20 Agile Style Moves',
  'strong-style-move': '20 Strong Style Moves',
};

/**
 * Formats rich, authentic, human-readable evolution criteria from PokeAPI evolution_details.
 * Accurately handles levels, items, friendship, time of day, trade holds, moves, locations, etc.
 */
export function formatEvolutionDetails(detail: any): string {
  if (!detail) return 'Evolution';

  // 1. Level-Up with conditions
  if (detail.trigger?.name === 'level-up' || detail.min_level) {
    if (detail.min_happiness || detail.min_affection) {
      if (detail.time_of_day === 'day') return 'Friendship (Day)';
      if (detail.time_of_day === 'night') return 'Friendship (Night)';
      if (detail.held_item?.name) return `Friendship + ${formatDisplayName(detail.held_item.name)}`;
      return 'High Friendship';
    }

    if (detail.held_item?.name) {
      const itemName = formatDisplayName(detail.held_item.name);
      if (detail.time_of_day === 'night') return `Hold ${itemName} (Night)`;
      if (detail.time_of_day === 'day') return `Hold ${itemName} (Day)`;
      return `Hold ${itemName}`;
    }

    if (detail.known_move?.name) return `Learn ${formatDisplayName(detail.known_move.name)}`;
    if (detail.known_move_type?.name) return `${formatDisplayName(detail.known_move_type.name)} Move + Affection`;
    if (detail.location?.name) return `Near ${formatDisplayName(detail.location.name)}`;

    if (detail.min_level) {
      const lvl = `Lv. ${detail.min_level}`;
      if (detail.time_of_day === 'day') return `${lvl} (Day)`;
      if (detail.time_of_day === 'night') return `${lvl} (Night)`;
      if (detail.time_of_day === 'dusk') return `${lvl} (Dusk)`;
      if (detail.needs_overworld_rain) return `${lvl} (Rain)`;
      if (detail.gender === 1) return `${lvl} (Female)`;
      if (detail.gender === 2) return `${lvl} (Male)`;
      if (detail.party_species?.name) return `${lvl} (Party: ${formatDisplayName(detail.party_species.name)})`;
      if (detail.party_type?.name) return `${lvl} (${formatDisplayName(detail.party_type.name)} in party)`;
      if (detail.relative_physical_stats === 1) return `${lvl} (Atk > Def)`;
      if (detail.relative_physical_stats === -1) return `${lvl} (Atk < Def)`;
      if (detail.relative_physical_stats === 0) return `${lvl} (Atk = Def)`;
      return lvl;
    }

    if (detail.min_beauty) return 'High Beauty';
    if (detail.turn_upside_down) return 'Upside-down Device';
  }

  // 2. Evolution Item (e.g. Stones)
  if (detail.item?.name) return formatDisplayName(detail.item.name);

  // 3. Trade
  if (detail.trigger?.name === 'trade') {
    if (detail.held_item?.name) return `Trade (${formatDisplayName(detail.held_item.name)})`;
    if (detail.trade_species?.name) return `Trade with ${formatDisplayName(detail.trade_species.name)}`;
    return 'Trade';
  }

  // 4. Special Triggers
  const triggerName = detail.trigger?.name;
  if (triggerName && SPECIAL_TRIGGER_LABELS[triggerName]) {
    return SPECIAL_TRIGGER_LABELS[triggerName];
  }

  if (triggerName) return formatDisplayName(triggerName);
  return 'Evolution';
}

