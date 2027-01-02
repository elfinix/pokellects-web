import { Pokemon, PokemonType, EvolutionNode, PokemonStat, PokemonAbility } from '@/types/pokemon';
import pokedexCatalog from '../data/pokedexCatalog.json';
import { POKEAPI_BASE_URL, BASE_STAT_ORDER } from './pokeapi.constants';
import {
  formatDisplayName,
  generateAliases,
  getGenerationFromId,
  getOfficialArtworkUrl,
  getFrontDefaultSpriteUrl,
  getShinyArtworkUrl,
  getCryAudioUrl,
  createPokemonStub,
  formatEvolutionDetails,
} from './pokeapi.mappers';

// In-memory + persistent localStorage caches to minimize PokeAPI requests
const DETAIL_CACHE_STORAGE_KEY = 'pokellects_pokeapi_detail_cache_v1';
const DETAIL_CACHE_MAX_ENTRIES = 200;

interface CachedPokemonDetail {
  abilities: PokemonAbility[];
  flavorText?: string;
  genus?: string;
  isLegendary?: boolean;
  isMythical?: boolean;
  evolutionChainUrl?: string;
}

const pokemonCache = new Map<number | string, Pokemon>();
const speciesCache = new Map<number | string, any>();
const evolutionUrlCache = new Map<string, EvolutionNode>();
let persistentDetailCache: Record<string, CachedPokemonDetail> | null = null;
let allPokemonListCache: { id: number; name: string; url: string }[] | null = null;

function loadPersistentDetailCache(): Record<string, CachedPokemonDetail> {
  if (persistentDetailCache) return persistentDetailCache;
  if (typeof localStorage === 'undefined') {
    persistentDetailCache = {};
    return persistentDetailCache;
  }
  try {
    const raw = localStorage.getItem(DETAIL_CACHE_STORAGE_KEY);
    persistentDetailCache = raw ? (JSON.parse(raw) as Record<string, CachedPokemonDetail>) : {};
  } catch {
    persistentDetailCache = {};
  }
  return persistentDetailCache;
}

function savePersistentDetail(id: number, detail: CachedPokemonDetail): void {
  if (typeof localStorage === 'undefined') return;
  try {
    const cache = loadPersistentDetailCache();
    const key = String(id);
    delete cache[key];
    cache[key] = detail;

    const keys = Object.keys(cache);
    if (keys.length > DETAIL_CACHE_MAX_ENTRIES) {
      const overflow = keys.length - DETAIL_CACHE_MAX_ENTRIES;
      for (let i = 0; i < overflow; i += 1) {
        delete cache[keys[i]];
      }
    }
    localStorage.setItem(DETAIL_CACHE_STORAGE_KEY, JSON.stringify(cache));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

/**
 * Returns the complete list of 1,025 Pokémon names & IDs from the bundled static catalog
 * with zero network calls.
 */
export async function fetchAllPokemonList(): Promise<{ id: number; name: string; url: string }[]> {
  if (allPokemonListCache && allPokemonListCache.length > 0) {
    return allPokemonListCache;
  }

  allPokemonListCache = (pokedexCatalog as [number, string][]).map(([id, name]) => ({
    id,
    name,
    url: `${POKEAPI_BASE_URL}/pokemon/${id}/`,
  }));
  return allPokemonListCache;
}

/**
 * Fetches detailed Pokémon data from PokéAPI v2 (`/api/v2/pokemon/{id or name}`).
 */
export async function fetchPokemon(idOrName: number | string): Promise<Pokemon | null> {
  const cacheKey = typeof idOrName === 'string' ? idOrName.toLowerCase().trim() : idOrName;
  if (pokemonCache.has(cacheKey)) {
    return pokemonCache.get(cacheKey)!;
  }

  try {
    const res = await fetch(`${POKEAPI_BASE_URL}/pokemon/${idOrName}`);
    if (!res.ok) {
      if (typeof idOrName === 'number' && idOrName >= 1 && idOrName <= 1025) {
        return createPokemonStub(idOrName);
      }
      return null;
    }
    const data = await res.json();

    const id = data.id;
    const name = data.name;
    const displayName = formatDisplayName(name);
    const aliases = generateAliases(name, displayName);
    const generation = getGenerationFromId(id);

    const types: PokemonType[] = data.types.map((t: any) => t.type.name as PokemonType);

    const spriteUrl =
      data.sprites?.other?.['official-artwork']?.front_default ||
      data.sprites?.front_default ||
      getOfficialArtworkUrl(id);

    const shinySpriteUrl =
      data.sprites?.other?.['official-artwork']?.front_shiny ||
      data.sprites?.front_shiny ||
      getShinyArtworkUrl(id);

    const frontDefaultUrl = data.sprites?.front_default || getFrontDefaultSpriteUrl(id);
    const cryUrl = data.cries?.latest || getCryAudioUrl(id);

    const stats: PokemonStat[] = BASE_STAT_ORDER.map((statName) => {
      const found = data.stats?.find((s: any) => s.stat?.name === statName);
      return {
        name: statName,
        baseStat: found ? found.base_stat : 50,
      };
    });

    const abilities: PokemonAbility[] = (data.abilities || []).map((a: any) => ({
      name: formatDisplayName(a.ability?.name || ''),
      isHidden: a.is_hidden || false,
    }));

    const pokemon: Pokemon = {
      id,
      name,
      displayName,
      aliases,
      generation,
      types,
      spriteUrl,
      shinySpriteUrl,
      frontDefaultUrl,
      cryUrl,
      height: data.height || 10,
      weight: data.weight || 100,
      genus: `${types[0]} Pokémon`,
      flavorText: `A ${types.join('/')} type Pokémon from Generation ${generation}.`,
      stats,
      abilities,
    };

    pokemonCache.set(id, pokemon);
    pokemonCache.set(name, pokemon);
    return pokemon;
  } catch (err) {
    console.warn(`[PokeAPI] Fetch failed for ${idOrName}:`, err);
    if (typeof idOrName === 'number' && idOrName >= 1 && idOrName <= 1025) {
      return createPokemonStub(idOrName);
    }
    return null;
  }
}

/**
 * Fetches species lore, genus, and flavor text from `/api/v2/pokemon-species/{id}`.
 */
export async function fetchSpeciesLore(id: number): Promise<{
  flavorText?: string;
  genus?: string;
  generation?: number;
  isLegendary?: boolean;
  isMythical?: boolean;
  evolutionChainUrl?: string;
}> {
  if (speciesCache.has(id)) {
    return speciesCache.get(id)!;
  }

  const persisted = loadPersistentDetailCache()[String(id)];
  if (persisted && persisted.flavorText) {
    const hydratedLore = {
      flavorText: persisted.flavorText,
      genus: persisted.genus || 'Pokémon Species',
      generation: getGenerationFromId(id),
      isLegendary: persisted.isLegendary,
      isMythical: persisted.isMythical,
      evolutionChainUrl: persisted.evolutionChainUrl,
    };
    speciesCache.set(id, hydratedLore);
    return hydratedLore;
  }

  try {
    const res = await fetch(`${POKEAPI_BASE_URL}/pokemon-species/${id}/`);
    if (!res.ok) {
      return {
        flavorText: `A Pokémon discovered in Generation ${getGenerationFromId(id)}.`,
        genus: 'Pokémon Species',
        generation: getGenerationFromId(id),
      };
    }
    const data = await res.json();

    const englishEntry = data.flavor_text_entries?.find(
      (entry: { language: { name: string } }) => entry.language.name === 'en'
    );
    const englishGenus = data.genera?.find(
      (g: { language: { name: string } }) => g.language.name === 'en'
    );

    const lore = {
      flavorText: englishEntry?.flavor_text?.replace(/[\f\n\r]/g, ' '),
      genus: englishGenus?.genus || 'Pokémon Species',
      generation: getGenerationFromId(id),
      isLegendary: Boolean(data.is_legendary),
      isMythical: Boolean(data.is_mythical),
      evolutionChainUrl: data.evolution_chain?.url,
    };

    speciesCache.set(id, lore);
    return lore;
  } catch (err) {
    console.warn(`[PokeAPI] Species lore fetch failed for #${id}:`, err);
    return {
      flavorText: `A Pokémon discovered in Generation ${getGenerationFromId(id)}.`,
      genus: 'Pokémon Species',
      generation: getGenerationFromId(id),
    };
  }
}

/**
 * Fetches complete unified Pokémon representation by merging `/pokemon` and `/pokemon-species`,
 * backed by a persistent localStorage cache so each species is fetched on demand at most once.
 */
export async function fetchCompletePokemon(idOrName: number | string): Promise<Pokemon | null> {
  if (typeof idOrName === 'number' && idOrName >= 1 && idOrName <= 1025) {
    const persisted = loadPersistentDetailCache()[String(idOrName)];
    if (persisted && persisted.abilities.length > 0) {
      const baseFromCatalog = createPokemonStub(idOrName);
      const complete: Pokemon = {
        ...baseFromCatalog,
        abilities: persisted.abilities,
        flavorText: persisted.flavorText || baseFromCatalog.flavorText,
        genus: persisted.genus || baseFromCatalog.genus,
        isLegendary: persisted.isLegendary ?? baseFromCatalog.isLegendary,
        isMythical: persisted.isMythical ?? baseFromCatalog.isMythical,
      };
      pokemonCache.set(complete.id, complete);
      pokemonCache.set(complete.name, complete);
      return complete;
    }
  }

  const base = await fetchPokemon(idOrName);
  if (!base) return null;

  try {
    const lore = await fetchSpeciesLore(base.id);
    const complete: Pokemon = {
      ...base,
      flavorText: lore.flavorText || base.flavorText,
      genus: lore.genus || base.genus,
      isLegendary: lore.isLegendary ?? base.isLegendary,
      isMythical: lore.isMythical ?? base.isMythical,
    };

    pokemonCache.set(base.id, complete);
    pokemonCache.set(base.name, complete);
    if (complete.abilities.length > 0) {
      savePersistentDetail(complete.id, {
        abilities: complete.abilities,
        flavorText: complete.flavorText,
        genus: complete.genus,
        isLegendary: complete.isLegendary,
        isMythical: complete.isMythical,
        evolutionChainUrl: lore.evolutionChainUrl,
      });
    }
    return complete;
  } catch {
    return base;
  }
}

/**
 * Fetches species evolution chain and recursively builds the EvolutionNode tree.
 */
export async function fetchEvolutionChain(chainUrl: string): Promise<EvolutionNode | null> {
  if (evolutionUrlCache.has(chainUrl)) {
    return evolutionUrlCache.get(chainUrl)!;
  }

  try {
    const res = await fetch(chainUrl);
    if (!res.ok) return null;
    const data = await res.json();

    const parseChainLink = (link: any): EvolutionNode => {
      const match = link.species?.url?.match(/\/pokemon-species\/(\d+)\//);
      const id = match ? parseInt(match[1], 10) : 0;
      const detail = link.evolution_details?.[0];

      return {
        id,
        name: link.species?.name || '',
        minLevel: detail?.min_level || undefined,
        item: detail?.item?.name ? formatDisplayName(detail.item.name) : undefined,
        trigger: detail?.trigger?.name ? formatDisplayName(detail.trigger.name) : undefined,
        evolutionDetailsText: detail ? formatEvolutionDetails(detail) : undefined,
        evolvesTo: link.evolves_to && link.evolves_to.length > 0 ? link.evolves_to.map(parseChainLink) : [],
      };
    };

    const tree = parseChainLink(data.chain);
    evolutionUrlCache.set(chainUrl, tree);
    return tree;
  } catch (err) {
    console.warn('[PokeAPI] Evolution chain fetch failed:', err);
    return null;
  }
}

