import React from 'react';
import { User } from 'lucide-react';
import SettingsPage from '@/pages/settings';
import { PROFILE_COPY } from './Profile.constants';
import { PROFILE_STYLES } from './Profile.styles';
import { useProfileForm } from './hooks/useProfileForm';
import { TrainerIdCard } from './components/TrainerIdCard';
import { RegionalProgressMatrix } from './components/RegionalProgressMatrix';
import { EditProfileForm } from './components/EditProfileForm';

export const ProfilePage: React.FC = () => {
  const form = useProfileForm();

  return (
    <div className={PROFILE_STYLES.page}>
      <div className={PROFILE_STYLES.headerWrap}>
        <h1 className={PROFILE_STYLES.heading}>
          <div className={PROFILE_STYLES.headingBadge}>
            <User className={PROFILE_STYLES.headingIcon} />
          </div>
          <span>{PROFILE_COPY.title}</span>
        </h1>
        <p className={PROFILE_STYLES.subheading}>{PROFILE_COPY.subtitle}</p>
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
