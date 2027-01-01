/**
 * Snap the excerpt to the nearest sentence boundary near the target word count.
 */
export function snapToSentenceBoundary(
  words: string[],
  targetWords: number = 75,
  maxForwardSlack: number = 40
): string {
  if (words.length <= targetWords) return words.join(' ');

  let backwardIdx = -1;
  for (let i = targetWords - 1; i >= 0; i--) {
    if (words[i].endsWith('.') || words[i].endsWith('!') || words[i].endsWith('?')) {
      backwardIdx = i;
      break;
    }
  }

  let forwardIdx = -1;
  for (let i = targetWords; i < Math.min(words.length, targetWords + maxForwardSlack); i++) {
    if (words[i].endsWith('.') || words[i].endsWith('!') || words[i].endsWith('?')) {
      forwardIdx = i;
      break;
    }
  }

  if (forwardIdx !== -1) {
    return words.slice(0, forwardIdx + 1).join(' ');
  }

  if (backwardIdx !== -1) {
    return words.slice(0, backwardIdx + 1).join(' ');
  }

  return words.slice(0, targetWords).join(' ');
}

/**
 * Build a set of name variants to redact from the text.
 */
export function buildNameVariants(
  canonicalName: string,
  displayName: string,
  aliases: string[]
): string[] {
  const variants = new Set<string>();

  [canonicalName, displayName, ...aliases].forEach((v) => {
    if (v && typeof v === 'string' && v.length > 1) {
      variants.add(v);
    }
  });

  const withoutHyphen = displayName.replace(/-/g, ' ').trim();
  if (withoutHyphen !== displayName) variants.add(withoutHyphen);

  const withoutApostrophe = displayName.replace(/'/g, '').trim();
  if (withoutApostrophe !== displayName) variants.add(withoutApostrophe);

  return Array.from(variants).sort((a, b) => b.length - a.length);
}

/**
 * Replace all occurrences of Pokémon name variants in text with masked tokens.
 */
export function maskPokemonName(
  text: string,
  canonicalName: string,
  displayName: string,
  aliases: string[]
): { maskedText: string; redactionCount: number } {
  if (!text || typeof text !== 'string') {
    return { maskedText: '', redactionCount: 0 };
  }

  const variants = buildNameVariants(canonicalName, displayName, aliases);
  let result = text;
  let redactionCount = 0;

  for (const variant of variants) {
    const escaped = variant.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    // Replace [Name] or [Name]'s / [Name]’s while preserving any possessive apostrophe 's outside the redaction
    result = result.replace(
      new RegExp(`\\b(${escaped})((?:['’]s?)?)(?=\\b|[^a-zA-Z0-9]|$)`, 'gi'),
      (_match, _name, apostrophe) => {
        redactionCount++;
        return `▢▢▢▢▢▢▢▢${apostrophe || ''}`;
      }
    );
  }

  return { maskedText: result, redactionCount };
}

