import { UnlockedPokemonEntry } from '@/types/pokemon';

export const GUEST_POKEDEX_KEY = 'pokellects_guest_pokedex';

const STORAGE_VERSION = 'v1';
const SIGNING_PEPPER = 'pkx::guest-ledger::9f3c7a1e::2027';

const VALID_METHODS = new Set<UnlockedPokemonEntry['discoveryMethod']>([
  'manual_dex_input',
  'whos_that_pokemon',
  'hangmon',
  'identicry',
  'biologist',
  'pokedle',
  'starter_grant',
]);

function fnv1a32(input: string, seed = 0x811c9dc5): number {
  let hash = seed >>> 0;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash >>> 0;
}

function computeIntegrityMac(nonce: string, payloadB64: string): string {
  const message = `${STORAGE_VERSION}.${nonce}.${payloadB64}.${SIGNING_PEPPER}`;
  const h1 = fnv1a32(message, 0x811c9dc5);
  const h2 = fnv1a32(`${SIGNING_PEPPER}:${h1}:${message}`, 0x9e3779b9);
  return `${h1.toString(36)}-${h2.toString(36)}`;
}

function generateNonce(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const buf = new Uint8Array(6);
    crypto.getRandomValues(buf);
    return Array.from(buf, (b) => b.toString(16).padStart(2, '0')).join('');
  }
  return Math.random().toString(36).slice(2, 10);
}

function xorBytes(bytes: Uint8Array, nonce: string): Uint8Array {
  let state = fnv1a32(`${nonce}:${SIGNING_PEPPER}`, 0x243f6a88) || 0x6c078965;
  const out = new Uint8Array(bytes.length);
  for (let i = 0; i < bytes.length; i += 1) {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    out[i] = bytes[i] ^ (state & 0xff);
  }
  return out;
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(b64url: string): Uint8Array | null {
  try {
    const padded = b64url.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (b64url.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

function sanitizeEntries(raw: unknown): UnlockedPokemonEntry[] | null {
  if (!Array.isArray(raw)) return null;
  const seen = new Set<number>();
  const clean: UnlockedPokemonEntry[] = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') return null;
    const candidate = item as Partial<UnlockedPokemonEntry>;
    const id = candidate.pokemonId;
    const method = candidate.discoveryMethod;
    const unlockedAt = candidate.unlockedAt;

    if (typeof id !== 'number' || !Number.isInteger(id) || id < 1 || id > 1025) {
      return null;
    }
    if (typeof method !== 'string' || !VALID_METHODS.has(method as UnlockedPokemonEntry['discoveryMethod'])) {
      return null;
    }
    if (typeof unlockedAt !== 'string' || Number.isNaN(Date.parse(unlockedAt))) {
      return null;
    }
    if (seen.has(id)) continue;

    seen.add(id);
    clean.push({
      pokemonId: id,
      unlockedAt,
      discoveryMethod: method as UnlockedPokemonEntry['discoveryMethod'],
    });
  }

  return clean;
}

export function saveGuestPokedexEntries(entries: UnlockedPokemonEntry[]): void {
  if (typeof localStorage === 'undefined') return;
  try {
    const compact = entries.map((e) => [e.pokemonId, e.unlockedAt, e.discoveryMethod]);
    const encoded = new TextEncoder().encode(JSON.stringify(compact));
    const nonce = generateNonce();
    const cipherB64 = toBase64Url(xorBytes(encoded, nonce));
    const mac = computeIntegrityMac(nonce, cipherB64);
    localStorage.setItem(GUEST_POKEDEX_KEY, `${STORAGE_VERSION}.${nonce}.${cipherB64}.${mac}`);
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function readGuestPokedexEntries(): UnlockedPokemonEntry[] {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem(GUEST_POKEDEX_KEY);
    if (!raw) return [];

    // Seamless one-time migration from legacy plain JSON format
    if (raw.trim().startsWith('[')) {
      const migrated = sanitizeEntries(JSON.parse(raw));
      if (migrated) {
        saveGuestPokedexEntries(migrated);
        return migrated;
      }
      localStorage.removeItem(GUEST_POKEDEX_KEY);
      return [];
    }

    const parts = raw.split('.');
    if (parts.length !== 4) {
      localStorage.removeItem(GUEST_POKEDEX_KEY);
      return [];
    }

    const [version, nonce, cipherB64, mac] = parts;
    if (version !== STORAGE_VERSION || !nonce || !cipherB64 || !mac) {
      localStorage.removeItem(GUEST_POKEDEX_KEY);
      return [];
    }

    if (computeIntegrityMac(nonce, cipherB64) !== mac) {
      // Tampered payload detected — discard
      localStorage.removeItem(GUEST_POKEDEX_KEY);
      return [];
    }

    const cipherBytes = fromBase64Url(cipherB64);
    if (!cipherBytes) {
      localStorage.removeItem(GUEST_POKEDEX_KEY);
      return [];
    }

    const plainText = new TextDecoder().decode(xorBytes(cipherBytes, nonce));
    const parsed = JSON.parse(plainText);
    if (!Array.isArray(parsed)) {
      localStorage.removeItem(GUEST_POKEDEX_KEY);
      return [];
    }

    const expanded = parsed.map((tuple) =>
      Array.isArray(tuple) && tuple.length === 3
        ? { pokemonId: tuple[0], unlockedAt: tuple[1], discoveryMethod: tuple[2] }
        : null
    );
    const valid = sanitizeEntries(expanded);
    if (!valid) {
      localStorage.removeItem(GUEST_POKEDEX_KEY);
      return [];
    }

    return valid;
  } catch {
    try {
      localStorage.removeItem(GUEST_POKEDEX_KEY);
    } catch {}
    return [];
  }
}
