import React from 'react';
import { BookOpen, MapPin, Sparkles, Trophy } from 'lucide-react';
import { Pokemon, PokemonType } from '@/types/pokemon';
import { POKEMON_TYPE_THEMES } from '@/styles/theme';
import { RegionIcon, TrainerAvatar } from '@/shared/components';
import { PROFILE_COPY } from '../Profile.constants';
import { PROFILE_STYLES } from '../Profile.styles';

interface TrainerIdCardProps {
  userId?: string;
  username?: string;
  userInitials: string;
  firstName: string;
  lastName: string;
  bio: string;
  partnerPokemon?: Pokemon;
  partnerPrimaryType: PokemonType;
  partnerBloomHex: string;
  totalUnlocked: number;
  completionRatePercent: number;
  minigameWins: number;
  minigameBestStreak: number;
  favoriteRegion: string;
  favoriteType: PokemonType;
}

export const TrainerIdCard: React.FC<TrainerIdCardProps> = ({
  username,
  userInitials,
  firstName,
  lastName,
  bio,
  partnerPokemon,
  partnerPrimaryType,
  partnerBloomHex,
  totalUnlocked,
  completionRatePercent,
  minigameWins,
  minigameBestStreak,
  favoriteRegion,
  favoriteType,
}) => {
  const favoriteTypeHex = POKEMON_TYPE_THEMES[favoriteType]?.accentHex || '#e11d48';

  return (
    <div
      className={PROFILE_STYLES.idCard}
      style={{
        borderColor: `${favoriteTypeHex}40`,
        boxShadow: `0 12px 32px -18px ${favoriteTypeHex}45`,
      }}
    >
      {/* Left accent stripe matched to favorite type specialty */}
      <div
        className="absolute inset-y-0 left-0 w-1.5 pointer-events-none"
        style={{
          background: `linear-gradient(180deg, ${favoriteTypeHex}, ${favoriteTypeHex}55 65%, transparent)`,
        }}
      />
      {/* Subtle specialty gradient wash + dot-grid corner */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(135deg, ${favoriteTypeHex}14 0%, transparent 48%)`,
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.35] dark:opacity-[0.18]"
        style={{
          backgroundImage: `radial-gradient(${favoriteTypeHex}38 1px, transparent 1px)`,
          backgroundSize: '18px 18px',
          maskImage: 'linear-gradient(135deg, black 0%, transparent 42%)',
          WebkitMaskImage: 'linear-gradient(135deg, black 0%, transparent 42%)',
        }}
      />
      {/* Crisp subtle Pokéball watermark */}
      <svg
        className="absolute -right-8 -top-10 w-52 h-52 pointer-events-none opacity-[0.045] dark:opacity-[0.055]"
        viewBox="0 0 100 100"
        fill="none"
        stroke={favoriteTypeHex}
        strokeWidth="6"
        aria-hidden="true"
      >
        <circle cx="50" cy="50" r="42" />
        <line x1="8" y1="50" x2="36" y2="50" />
        <line x1="64" y1="50" x2="92" y2="50" />
        <circle cx="50" cy="50" r="14" />
      </svg>

      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 sm:gap-6 pb-5 sm:pb-6 border-b border-slate-200/80 dark:border-white/10">
        <div className="flex items-start sm:items-center gap-4 sm:gap-5 flex-1 min-w-0 w-full">
          <TrainerAvatar initials={userInitials} size="xl" shape="rounded" className="shrink-0 shadow-md" />

          <div className="space-y-2 flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <h2 className="text-xl sm:text-2xl font-black tracking-tight font-display text-slate-900 dark:text-white truncate">
                {firstName} {lastName || ''}
              </h2>
              {username && (
                <span className="inline-flex items-center px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-white/10 border border-slate-200/80 dark:border-white/10 text-[11px] font-mono font-medium text-slate-600 dark:text-slate-300 shrink-0">
                  @{username}
                </span>
              )}
            </div>

            {bio && (
              <p
                className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300/95 leading-relaxed pl-3 border-l-2 line-clamp-2"
                style={{ borderColor: favoriteTypeHex }}
              >
                {bio}
              </p>
            )}
          </div>
        </div>

        {partnerPokemon && (
          <div
            className="flex items-center gap-3.5 px-3.5 py-3 rounded-2xl bg-slate-50/90 dark:bg-white/[0.06] border shrink-0 self-stretch md:self-auto justify-between md:justify-start transition-colors"
            style={{
              borderColor: `${partnerBloomHex}45`,
              backgroundImage: `linear-gradient(135deg, ${partnerBloomHex}12, transparent 70%)`,
            }}
          >
            <div className="text-left">
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {PROFILE_COPY.trainerCard.leadPartner}
                </span>
                <span
                  className="px-1.5 py-0.5 rounded text-[9px] font-bold capitalize text-white shadow-2xs"
                  style={{ backgroundColor: partnerBloomHex }}
                >
                  {partnerPrimaryType.charAt(0).toUpperCase() + partnerPrimaryType.slice(1)}
                </span>
              </div>
              <span className="text-sm font-bold text-slate-900 dark:text-white block mt-1">
                {partnerPokemon.displayName}
              </span>
              <span className="text-[10px] font-mono font-medium text-slate-500 dark:text-slate-400 block">
                #{String(partnerPokemon.id).padStart(4, '0')}
              </span>
            </div>
            <div className="w-13 h-13 relative flex items-center justify-center shrink-0">
              <img
                src={partnerPokemon.spriteUrl}
                alt={partnerPokemon.displayName}
                className="w-13 h-13 object-contain drop-shadow-sm relative z-10"
              />
            </div>
          </div>
        )}
      </div>

      <div className="relative z-10 pt-5 sm:pt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className={`${PROFILE_STYLES.statTile} flex flex-col justify-between`}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              {PROFILE_COPY.trainerCard.pokedexDiscovery}
            </span>
            <BookOpen className="w-3.5 h-3.5 text-red-500 dark:text-red-400 shrink-0" />
          </div>
          <div className="mt-2">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xl font-black text-slate-900 dark:text-white font-mono">
                {totalUnlocked} <span className="text-xs text-slate-400 font-normal">{PROFILE_COPY.trainerCard.dexTotalSuffix}</span>
              </span>
              <span className="text-[11px] font-mono font-bold text-red-600 dark:text-red-400">
                {completionRatePercent}%
              </span>
            </div>
            <div className="w-full bg-slate-200/80 dark:bg-white/10 h-1.5 rounded-full mt-2 overflow-hidden">
              <div
                className="bg-red-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${completionRatePercent}%` }}
              />
            </div>
          </div>
        </div>

        <div className={`${PROFILE_STYLES.statTile} flex flex-col justify-between`}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              {PROFILE_COPY.trainerCard.minigameTrophies}
            </span>
            <Trophy className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400 shrink-0" />
          </div>
          <div className="mt-2">
            <span className="text-xl font-black text-amber-600 dark:text-amber-400 font-mono block">
              {minigameWins} <span className="text-xs text-slate-500 dark:text-slate-400 font-normal">{PROFILE_COPY.trainerCard.winsSuffix}</span>
            </span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 block mt-1">
              {PROFILE_COPY.trainerCard.topStreakPrefix}{minigameBestStreak}{PROFILE_COPY.trainerCard.topStreakSuffix}
            </span>
          </div>
        </div>

        <div className={`${PROFILE_STYLES.statTile} flex flex-col justify-between`}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              {PROFILE_COPY.trainerCard.homeRegion}
            </span>
            <MapPin className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          </div>
          <div className="mt-2">
            <div className="flex items-center gap-2">
              <RegionIcon regionId={favoriteRegion.toLowerCase()} tone="profile" />
              <span className="text-lg font-bold text-slate-900 dark:text-white truncate">{favoriteRegion}</span>
            </div>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 block mt-1">{PROFILE_COPY.trainerCard.primarySpecialty}</span>
          </div>
        </div>

        <div className={`${PROFILE_STYLES.statTile} flex flex-col justify-between`}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              {PROFILE_COPY.trainerCard.typeMastery}
            </span>
            <Sparkles className="w-3.5 h-3.5 shrink-0" style={{ color: favoriteTypeHex }} />
          </div>
          <div className="mt-2">
            <span
              className="inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-bold text-white capitalize shadow-2xs"
              style={{ backgroundColor: favoriteTypeHex }}
            >
              {favoriteType.charAt(0).toUpperCase() + favoriteType.slice(1)}
            </span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 block mt-1.5">{PROFILE_COPY.trainerCard.affinitySpecialty}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
