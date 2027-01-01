import { Pokemon } from '@/types/pokemon';
import storageService from '@/services/storageService';
import { createPokemonStub } from '@/services/pokeapi';
import {
  getPokemonById,
  getPokemonByIdAsync,
  getRandomPokemonForGame,
  normalizePokemonQuery,
} from '@/services/pokemonIndex';

export function getOfficialArtworkUrl(pokemonId: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemonId}.png`;
}

export function preloadImage(url: string): Promise<void> {
  return new Promise<void>((resolve) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = url;
  });
}

export function isPokemonNameMatch(target: Pokemon, inputName: string): boolean {
  const normInput = normalizePokemonQuery(inputName);
  if (!normInput) return false;

  const normTargetName = normalizePokemonQuery(target.name);
  const normTargetDisplay = normalizePokemonQuery(target.displayName);
  const hasAliasMatch = (target.aliases || []).some(
    (alias) => normalizePokemonQuery(alias) === normInput
  );

  return normInput === normTargetName || normInput === normTargetDisplay || hasAliasMatch;
}

export async function selectTargetPokemonForRound(
  allPokemon: Pokemon[],
  unlockedIds: number[],
  userId?: string
): Promise<Pokemon> {
  const playerId = userId || 'usr-player-1';
  const storageUnlocked = storageService
    .getPlayerUnlockedEntries(playerId)
    .map((e) => e.pokemonId);
  const combinedUnlocked = Array.from(new Set([...unlockedIds, ...storageUnlocked]));
  const generalConfig = storageService.getGameConfig().general;
  const fetchMode = generalConfig.pokemonFetch ?? 'undiscovered';

  let picked: Pokemon | null = getRandomPokemonForGame(
    combinedUnlocked,
    fetchMode,
    generalConfig.enabledGenerations
  );

  if (!picked) {
    const total = allPokemon.length > 0 ? allPokemon.length : 1025;
    picked = getPokemonById(Math.floor(Math.random() * total) + 1) || null;
  }

  if (!picked) {
    picked = getPokemonById(25) || createPokemonStub(25, 'pikachu');
  }

  const fullTarget = await getPokemonByIdAsync(picked.id);
  return fullTarget || picked;
}

