import { POKEAPI_BASE_URL } from '../pokeapi';
import { SPECIAL_BULBAPEDIA_MAP, FORM_SUFFIX_REGEX } from './biologist.constants';
import { snapToSentenceBoundary, maskPokemonName } from './biologist.redactor';

export interface BiologyExcerpt {
  /** The full masked text with Pokémon name replaced. */
  maskedText: string;
  /** Original plain text (for debugging / victory reveal). */
  originalText: string;
  /** How many times the name was redacted in the excerpt. */
  redactionCount: number;
}

function getBulbapediaApiBase(): string {
  const { hostname } = window.location;
  const isDev =
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname.endsWith('.local');

  return isDev
    ? '/bulbapedia-api/w/api.php'
    : 'https://bulbapedia.bulbagarden.net/w/api.php';
}

/**
 * Build the canonical Bulbapedia page title for the Mediawiki API.
 */
export function buildPageTitle(pokemonName: string): string {
  const lower = pokemonName.toLowerCase().trim();
  if (SPECIAL_BULBAPEDIA_MAP[lower]) {
    return `${SPECIAL_BULBAPEDIA_MAP[lower]}_(Pokémon)`;
  }

  const stripped = lower.replace(FORM_SUFFIX_REGEX, '');
  if (SPECIAL_BULBAPEDIA_MAP[stripped]) {
    return `${SPECIAL_BULBAPEDIA_MAP[stripped]}_(Pokémon)`;
  }

  const formatted = stripped
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('_');

  return `${formatted}_(Pokémon)`;
}

async function fetchBiologySectionIndex(pageTitle: string): Promise<number | null> {
  try {
    const params = new URLSearchParams({
      action: 'parse',
      page: pageTitle,
      prop: 'sections',
      format: 'json',
      origin: '*',
    });

    const res = await fetch(`${getBulbapediaApiBase()}?${params}`);
    if (!res.ok) return null;

    const data = await res.json();
    const sections: Array<{ index: string; line: string }> = data?.parse?.sections ?? [];

    const bioSection = sections.find(
      (s) => s.line && (s.line.toLowerCase().trim() === 'biology' || s.line.toLowerCase().includes('biology'))
    );

    return bioSection ? parseInt(bioSection.index, 10) : null;
  } catch {
    return null;
  }
}

async function fetchBiologySectionText(pageTitle: string, sectionIndex?: number | null): Promise<string> {
  const params = new URLSearchParams({
    action: 'parse',
    page: pageTitle,
    prop: 'text',
    format: 'json',
    origin: '*',
    disablelimitreport: '1',
  });

  if (sectionIndex !== undefined && sectionIndex !== null) {
    params.set('section', String(sectionIndex));
  }

  const res = await fetch(`${getBulbapediaApiBase()}?${params}`);
  if (!res.ok) throw new Error('Failed to fetch biology section');

  const data = await res.json();
  const html: string = data?.parse?.text?.['*'] ?? '';
  if (!html) throw new Error('Empty biology section HTML');

  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.querySelectorAll('table, figure, .navbox, .infobox, sup, .reference, .toc, .mw-empty-elt').forEach((el) => el.remove());

  const paragraphs: string[] = [];
  doc.querySelectorAll('p').forEach((p) => {
    const text = (p.textContent ?? '').trim();
    if (text.length > 20) {
      paragraphs.push(text);
    }
  });

  return paragraphs.join(' ').replace(/\s+/g, ' ').trim();
}

async function fetchPokeApiFlavorFallback(pokemonIdOrName: number | string): Promise<string> {
  try {
    const res = await fetch(`${POKEAPI_BASE_URL}/pokemon-species/${pokemonIdOrName}/`);
    if (!res.ok) return '';

    const data = await res.json();
    const englishEntries: Array<{ flavor_text: string }> = (data.flavor_text_entries ?? [])
      .filter((e: any) => e.language?.name === 'en');

    if (englishEntries.length === 0) return '';

    const seen = new Set<string>();
    const descriptions: string[] = [];

    for (const entry of englishEntries) {
      const clean = entry.flavor_text
        .replace(/[\n\f\r]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();

      const normalized = clean.toLowerCase();
      if (!seen.has(normalized) && clean.length > 15) {
        seen.add(normalized);
        descriptions.push(clean);
        if (descriptions.length >= 3) break;
      }
    }

    return descriptions.join(' ');
  } catch {
    return '';
  }
}

/**
 * Main service entry point.
 * Fetches and processes the Biology excerpt for a given Pokémon.
 */
export async function fetchBiologyExcerpt(
  pokemonName: string,
  displayName: string,
  aliases: string[],
  targetWords: number = 75,
  pokemonId?: number
): Promise<BiologyExcerpt> {
  const pageTitle = buildPageTitle(pokemonName);
  let fullText = '';

  try {
    const sectionIndex = await fetchBiologySectionIndex(pageTitle);
    fullText = await fetchBiologySectionText(pageTitle, sectionIndex ?? 1);
  } catch {
    try {
      fullText = await fetchBiologySectionText(pageTitle);
    } catch {
      fullText = '';
    }
  }

  if (!fullText || fullText.length < 30) {
    fullText = await fetchPokeApiFlavorFallback(pokemonId || pokemonName);
  }

  if (!fullText || fullText.length < 20) {
    fullText = `${displayName} is a mysterious Pokémon whose biological characteristics are being studied by Pokémon professors across multiple regions.`;
  }

  const words = fullText.split(/\s+/).filter(Boolean);
  const excerpt = snapToSentenceBoundary(words, targetWords);

  const { maskedText, redactionCount } = maskPokemonName(
    excerpt,
    pokemonName,
    displayName,
    aliases
  );

  return {
    maskedText: maskedText || excerpt,
    originalText: excerpt,
    redactionCount: Math.max(1, redactionCount),
  };
}

