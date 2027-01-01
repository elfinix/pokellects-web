import React from 'react';
import { User } from 'lucide-react';
import SettingsPage from '@/pages/settings';
import { useProfileForm } from './hooks/useProfileForm';
import { TrainerIdCard } from './components/TrainerIdCard';
import { RegionalProgressMatrix } from './components/RegionalProgressMatrix';
import { EditProfileForm } from './components/EditProfileForm';

export const ProfilePage: React.FC = () => {
  const form = useProfileForm();

  return (
    <div className="space-y-7 sm:space-y-8 pb-6 w-full">
      <div className="space-y-2 pb-1">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-display tracking-tight flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-red-600 flex items-center justify-center text-white shadow-xs shrink-0">
            <User className="w-5 h-5" />
          </div>
          <span>Profile & Settings</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-3xl leading-relaxed">
          Official Pokémon League Trainer Card, regional certifications, and personal custom preferences.
        </p>
      </div>

      <TrainerIdCard
        userId={form.currentUser?.id}
        username={form.currentUser?.username}
        userInitials={form.userInitials}
        firstName={form.firstName}
        lastName={form.lastName}
        bio={form.bio}
        partnerPokemon={form.partnerPokemon}
        partnerPrimaryType={form.partnerPrimaryType}
        partnerBloomHex={form.partnerBloomHex}
        totalUnlocked={form.stats.totalUnlocked}
        completionRatePercent={form.stats.completionRatePercent}
        minigameWins={form.minigameWins}
        minigameBestStreak={form.minigameBestStreak}
        favoriteRegion={form.favoriteRegion}
        favoriteType={form.favoriteType}
      />

      <RegionalProgressMatrix
        totalUnlocked={form.stats.totalUnlocked}
        byGeneration={form.stats.byGeneration}
      />

      <EditProfileForm
        firstName={form.firstName}
        setFirstName={form.setFirstName}
        lastName={form.lastName}
        setLastName={form.setLastName}
        bio={form.bio}
        setBio={form.setBio}
        favoriteRegion={form.favoriteRegion}
        setFavoriteRegion={form.setFavoriteRegion}
        favoriteType={form.favoriteType}
        setFavoriteType={form.setFavoriteType}
        unlockedCount={form.unlockedPokemonList.length}
        partnerPokemon={form.partnerPokemon}
        partnerPrimaryType={form.partnerPrimaryType}
        partnerBloomHex={form.partnerBloomHex}
        partnerSearchInput={form.partnerSearchInput}
        setPartnerSearchInput={form.setPartnerSearchInput}
        selectedPartnerId={form.selectedPartnerId}
        setSelectedPartnerId={form.setSelectedPartnerId}
        isPartnerDropdownOpen={form.isPartnerDropdownOpen}
        setIsPartnerDropdownOpen={form.setIsPartnerDropdownOpen}
        partnerInputRef={form.partnerInputRef}
        partnerOptions={form.partnerOptions}
        isSaved={form.isSaved}
        isSaving={form.isSaving}
        onSubmit={form.handleSave}
      />

      <SettingsPage embedded />
    </div>
  );
};

export default ProfilePage;

