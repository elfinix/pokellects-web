import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { usePokedex } from '@/context/PokedexContext';
import { POKEMON_TYPE_THEMES } from '@/styles/theme';
import { PokemonType } from '@/types/pokemon';
import { DEFAULT_TRAINER_BIO } from '../profile.constants';

export function useProfileForm() {
  const { currentUser, updateCurrentUserProfile } = useAuth();
  const { stats, allPokemon, unlockedIds } = usePokedex();

  const unlockedPokemonList = useMemo(
    () => allPokemon.filter((p) => unlockedIds.includes(p.id)),
    [allPokemon, unlockedIds]
  );

  const [firstName, setFirstName] = useState(currentUser?.firstName || '');
  const [lastName, setLastName] = useState(currentUser?.lastName || '');
  const [bio, setBio] = useState((currentUser as any)?.bio || DEFAULT_TRAINER_BIO);
  const [favoriteType, setFavoriteType] = useState<PokemonType>(
    (currentUser as any)?.favoriteType || 'fire'
  );
  const [favoriteRegion, setFavoriteRegion] = useState(
    (currentUser as any)?.favoriteRegion || 'Kanto'
  );
  const [selectedPartnerId, setSelectedPartnerId] = useState<number>(() => {
    const savedId = (currentUser as any)?.leadPartnerId;
    if (savedId && allPokemon.some((p) => p.id === savedId)) return savedId;
    const firstUnlocked = allPokemon.find((p) => unlockedIds.includes(p.id));
    return firstUnlocked ? firstUnlocked.id : 25;
  });
  const [isSaved, setIsSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const partnerPokemon = useMemo(
    () =>
      allPokemon.find((p) => p.id === selectedPartnerId) ||
      allPokemon.find((p) => unlockedIds.includes(p.id)) ||
      allPokemon[24] ||
      allPokemon[0],
    [allPokemon, selectedPartnerId, unlockedIds]
  );

  const [partnerSearchInput, setPartnerSearchInput] = useState(() => partnerPokemon?.displayName || '');
  const [isPartnerDropdownOpen, setIsPartnerDropdownOpen] = useState(false);
  const partnerInputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (partnerPokemon) setPartnerSearchInput(partnerPokemon.displayName);
  }, [partnerPokemon?.id]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (partnerInputRef.current && !partnerInputRef.current.contains(e.target as Node)) {
        setIsPartnerDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const partnerOptions = useMemo(() => {
    const list = unlockedPokemonList.length > 0 ? unlockedPokemonList : allPokemon;
    const q = partnerSearchInput.trim().toLowerCase();
    if (!q) return list.slice(0, 40);
    return list
      .filter(
        (p) =>
          p.displayName.toLowerCase().includes(q) ||
          p.name.toLowerCase().includes(q) ||
          String(p.id).includes(q)
      )
      .slice(0, 40);
  }, [unlockedPokemonList, allPokemon, partnerSearchInput]);

  useEffect(() => {
    if (!currentUser) return;
    if (currentUser.firstName !== undefined) setFirstName(currentUser.firstName);
    if (currentUser.lastName !== undefined) setLastName(currentUser.lastName);
    if (currentUser.bio !== undefined) setBio(currentUser.bio);
    if (currentUser.favoriteType !== undefined) setFavoriteType(currentUser.favoriteType as PokemonType);
    if (currentUser.favoriteRegion !== undefined) setFavoriteRegion(currentUser.favoriteRegion);
    if (currentUser.leadPartnerId !== undefined && allPokemon.some((p) => p.id === currentUser.leadPartnerId)) {
      setSelectedPartnerId(currentUser.leadPartnerId);
    }
  }, [currentUser, allPokemon]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!updateCurrentUserProfile) return;
    setIsSaving(true);
    try {
      await updateCurrentUserProfile({
        firstName,
        lastName,
        bio,
        favoriteType,
        favoriteRegion,
        leadPartnerId: selectedPartnerId,
      });
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2500);
    } catch (err) {
      console.error('Failed to update profile:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const userInitials = useMemo(() => {
    if (!currentUser) return 'TR';
    const first = firstName?.trim().charAt(0).toUpperCase() || '';
    const last = lastName?.trim().charAt(0).toUpperCase() || '';
    if (first && last) return `${first}${last}`;
    if (first) return first;
    return currentUser.username?.trim().slice(0, 2).toUpperCase() || 'TR';
  }, [currentUser, firstName, lastName]);

  const partnerPrimaryType = partnerPokemon?.types[0] || 'normal';
  const partnerBloomHex = (POKEMON_TYPE_THEMES[partnerPrimaryType] || POKEMON_TYPE_THEMES.normal).accentHex;

  return {
    currentUser,
    stats,
    unlockedPokemonList,
    firstName,
    setFirstName,
    lastName,
    setLastName,
    bio,
    setBio,
    favoriteType,
    setFavoriteType,
    favoriteRegion,
    setFavoriteRegion,
    selectedPartnerId,
    setSelectedPartnerId,
    partnerPokemon,
    partnerPrimaryType,
    partnerBloomHex,
    partnerSearchInput,
    setPartnerSearchInput,
    isPartnerDropdownOpen,
    setIsPartnerDropdownOpen,
    partnerInputRef,
    partnerOptions,
    userInitials,
    minigameWins: (currentUser as any)?.stats?.arenaWins ?? 0,
    minigameBestStreak: (currentUser as any)?.stats?.bestStreak ?? 0,
    isSaved,
    isSaving,
    handleSave,
  };
}

