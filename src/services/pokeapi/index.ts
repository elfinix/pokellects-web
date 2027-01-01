import { GENERATION_TOTALS, POKEAPI_BASE_URL } from './pokeapi.constants';
import {
  formatDisplayName,
  generateAliases,
  getGenerationFromId,
  getOfficialArtworkUrl,
  getFrontDefaultSpriteUrl,
  getShinyArtworkUrl,
  getCryAudioUrl,
  createPokemonStub,
  generateInitialDexStubs,
  formatEvolutionDetails,
} from './pokeapi.mappers';
import {
  fetchAllPokemonList,
  fetchPokemon,
  fetchSpeciesLore,
  fetchCompletePokemon,
  fetchEvolutionChain,
} from './pokeapi.client';

export {
  POKEAPI_BASE_URL,
  GENERATION_TOTALS,
  formatDisplayName,
  generateAliases,
  getGenerationFromId,
  getOfficialArtworkUrl,
  getFrontDefaultSpriteUrl,
  getShinyArtworkUrl,
  getCryAudioUrl,
  createPokemonStub,
  generateInitialDexStubs,
  formatEvolutionDetails,
  fetchAllPokemonList,
  fetchPokemon,
  fetchSpeciesLore,
  fetchCompletePokemon,
  fetchEvolutionChain,
};

export default {
  GENERATION_TOTALS,
  fetchAllPokemonList,
  fetchPokemon,
  fetchSpeciesLore,
  fetchCompletePokemon,
  fetchEvolutionChain,
  formatDisplayName,
  generateAliases,
  getGenerationFromId,
  getOfficialArtworkUrl,
  getShinyArtworkUrl,
  getCryAudioUrl,
  createPokemonStub,
  generateInitialDexStubs,
};

