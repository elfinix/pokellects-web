import React from 'react';
import { Check, Save, Search, UserCog } from 'lucide-react';
import { Pokemon, PokemonType } from '@/types/pokemon';
import { POKEMON_TYPE_THEMES } from '@/styles/theme';
import { RegionIcon, SelectDropdown } from '@/shared/components';
import { PROFILE_COPY, REGION_SELECT_OPTIONS } from '../Profile.constants';
import { PROFILE_STYLES } from '../Profile.styles';

interface EditProfileFormProps {
  firstName: string;
  setFirstName: (val: string) => void;
  lastName: string;
  setLastName: (val: string) => void;
  bio: string;
  setBio: (val: string) => void;
  favoriteRegion: string;
  setFavoriteRegion: (val: string) => void;
  favoriteType: PokemonType;
  setFavoriteType: (val: PokemonType) => void;
  unlockedCount: number;
  partnerPokemon?: Pokemon;
  partnerPrimaryType: PokemonType;
  partnerBloomHex: string;
  partnerSearchInput: string;
  setPartnerSearchInput: (val: string) => void;
  selectedPartnerId: number;
  setSelectedPartnerId: (id: number) => void;
  isPartnerDropdownOpen: boolean;
  setIsPartnerDropdownOpen: (open: boolean) => void;
  partnerInputRef: React.RefObject<HTMLDivElement | null>;
  partnerOptions: Pokemon[];
  isSaved: boolean;
  isSaving: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export const EditProfileForm: React.FC<EditProfileFormProps> = ({
  firstName,
  setFirstName,
  lastName,
  setLastName,
  bio,
  setBio,
  favoriteRegion,
  setFavoriteRegion,
  favoriteType,
  setFavoriteType,
  unlockedCount,
  partnerPokemon,
  partnerPrimaryType,
  partnerBloomHex,
  partnerSearchInput,
  setPartnerSearchInput,
  selectedPartnerId,
  setSelectedPartnerId,
  isPartnerDropdownOpen,
  setIsPartnerDropdownOpen,
  partnerInputRef,
  partnerOptions,
  isSaved,
  isSaving,
  onSubmit,
}) => {
  return (
    <form onSubmit={onSubmit} className={PROFILE_STYLES.sectionCard}>
      <div>
        <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <UserCog className="w-4 h-4 text-red-600 dark:text-red-400" />
          <span>{PROFILE_COPY.editForm.heading}</span>
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          {PROFILE_COPY.editForm.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">{PROFILE_COPY.editForm.firstNameLabel}</label>
          <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} className={PROFILE_STYLES.input} required />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">{PROFILE_COPY.editForm.lastNameLabel}</label>
          <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} className={PROFILE_STYLES.input} />
        </div>

        <div className="space-y-1.5 sm:col-span-2 relative" ref={partnerInputRef}>
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center justify-between">
            <span>{PROFILE_COPY.editForm.leadPartnerLabel}</span>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono font-medium">
              {unlockedCount > 0 ? `${unlockedCount}${PROFILE_COPY.editForm.registeredCountSuffix}` : PROFILE_COPY.editForm.searchSpeciesFallback}
            </span>
          </label>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={partnerSearchInput}
              onFocus={() => setIsPartnerDropdownOpen(true)}
              onChange={(e) => {
                setPartnerSearchInput(e.target.value);
                setIsPartnerDropdownOpen(true);
              }}
              placeholder={PROFILE_COPY.editForm.partnerPlaceholder}
              className="w-full pl-10 pr-24 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-hidden focus:border-emerald-500 dark:focus:border-emerald-500 focus:bg-white dark:focus:bg-slate-800 transition-all font-medium"
            />
            {partnerPokemon && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5 pointer-events-none">
                <span
                  className="px-1.5 py-0.5 rounded text-[9px] font-bold text-white capitalize shadow-2xs"
                  style={{ backgroundColor: partnerBloomHex }}
                >
                  {partnerPrimaryType.charAt(0).toUpperCase() + partnerPrimaryType.slice(1)}
                </span>
                <img src={partnerPokemon.spriteUrl} alt={partnerPokemon.displayName} className="w-6 h-6 object-contain drop-shadow-xs" />
              </div>
            )}
          </div>

          {isPartnerDropdownOpen && (
            <div className="absolute z-50 left-0 right-0 top-full mt-1.5 max-h-60 overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xl divide-y divide-slate-100 dark:divide-slate-800 p-1">
              {partnerOptions.length > 0 ? (
                partnerOptions.map((p) => {
                  const isSelected = p.id === selectedPartnerId;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setSelectedPartnerId(p.id);
                        setPartnerSearchInput(p.displayName);
                        setIsPartnerDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between p-2 rounded-xl text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-900 dark:text-emerald-100 font-bold border border-emerald-500/40'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <img src={p.spriteUrl} alt={p.displayName} className="w-8 h-8 object-contain drop-shadow-2xs" />
                        <div>
                          <div className="text-xs font-bold">{p.displayName}</div>
                          <div className="text-[10px] font-mono text-slate-400 dark:text-slate-500">
                            #{String(p.id).padStart(4, '0')}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        {p.types.map((t) => (
                          <span
                            key={t}
                            className="px-1.5 py-0.5 rounded text-[9px] font-bold text-white capitalize shadow-2xs"
                            style={{ backgroundColor: POKEMON_TYPE_THEMES[t]?.accentHex || '#94a3b8' }}
                          >
                            {t.charAt(0).toUpperCase() + t.slice(1)}
                          </span>
                        ))}
                      </div>
                    </button>
                  );
                })
              ) : (
                <div className="p-4 text-center text-xs text-slate-400 dark:text-slate-500">
                  {PROFILE_COPY.editForm.noSpeciesMatchPrefix}{partnerSearchInput}{PROFILE_COPY.editForm.noSpeciesMatchSuffix}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">{PROFILE_COPY.editForm.favoriteRegionLabel}</label>
          <SelectDropdown
            value={favoriteRegion}
            onChange={setFavoriteRegion}
            ariaLabel={PROFILE_COPY.editForm.favoriteRegionLabel}
            options={REGION_SELECT_OPTIONS.map((r) => ({
              value: r.name,
              label: r.name,
              meta: `${PROFILE_COPY.editForm.genPrefix}${r.gen}`,
              icon: <RegionIcon regionId={r.name.toLowerCase()} tone="profile" />,
            }))}
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">{PROFILE_COPY.editForm.favoriteTypeLabel}</label>
          <SelectDropdown<PokemonType>
            value={favoriteType}
            onChange={setFavoriteType}
            ariaLabel={PROFILE_COPY.editForm.favoriteTypeLabel}
            options={(Object.keys(POKEMON_TYPE_THEMES) as PokemonType[]).map((type) => ({
              value: type,
              label: POKEMON_TYPE_THEMES[type].name,
              dotColor: POKEMON_TYPE_THEMES[type].accentHex,
            }))}
          />
        </div>

        <div className="sm:col-span-2 space-y-1.5">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">{PROFILE_COPY.editForm.bioLabel}</label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={3}
            className={`${PROFILE_STYLES.input} resize-none leading-relaxed`}
            placeholder={PROFILE_COPY.editForm.bioPlaceholder}
          />
        </div>
      </div>

      <div className="pt-2 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <span
          className={`text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 transition-opacity ${
            isSaved ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Check className="w-4 h-4 shrink-0" />
          <span>{PROFILE_COPY.editForm.savedNotice}</span>
        </span>

        <button
          type="submit"
          disabled={isSaving}
          className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer active:scale-95 shadow-red-600/20 shrink-0 whitespace-nowrap self-end sm:self-auto"
        >
          {isSaving ? (
            <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin shrink-0" />
          ) : (
            <Save className="w-4 h-4 shrink-0" />
          )}
          <span className="whitespace-nowrap">{isSaving ? PROFILE_COPY.editForm.savingButton : PROFILE_COPY.editForm.saveButton}</span>
        </button>
      </div>
    </form>
  );
};

