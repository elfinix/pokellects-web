import React from 'react';
import { Pokemon, PokemonType } from '@/types/pokemon';
import { POKEMON_TYPE_THEMES } from '@/styles/theme';
import { TrainerAvatar } from '@/shared/components';
import { PROFILE_STYLES } from '../profile.styles';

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
  userId,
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
  return (
    <div className={PROFILE_STYLES.idCard}>
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20 transition-all duration-700 opacity-30"
        style={{ backgroundColor: partnerBloomHex }}
      />
      <div
        className="absolute top-8 right-8 w-60 h-60 rounded-full blur-2xl pointer-events-none transition-all duration-700 opacity-20"
        style={{ backgroundColor: partnerBloomHex }}
      />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 sm:gap-6 pb-5 sm:pb-6 border-b border-slate-700/80">
        <div className="flex items-center gap-4 sm:gap-5">
          <TrainerAvatar initials={userInitials} size="xl" shape="rounded" className="shrink-0 drop-shadow-xl" />

          <div className="space-y-1 min-w-0">
            <h2 className="text-xl sm:text-2xl font-black tracking-tight font-display text-white truncate">
              {firstName} {lastName || ''}
            </h2>
            <p className="text-xs text-slate-400 font-mono">
              ID: #{String(userId || '1042').padStart(6, '0')} • @{username}
            </p>
            <p className="text-xs text-slate-300 max-w-md pt-0.5 line-clamp-2 leading-relaxed">"{bio}"</p>
          </div>
        </div>

        {partnerPokemon && (
          <div
            className="flex items-center gap-3.5 p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 shadow-inner shrink-0 self-stretch sm:self-auto justify-between sm:justify-start transition-all"
            style={{ borderColor: `${partnerBloomHex}40` }}
          >
            <div className="text-left">
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Lead Partner
                </span>
                <span
                  className="px-1.5 py-0.2 rounded text-[9px] font-bold capitalize text-white shadow-2xs"
                  style={{ backgroundColor: partnerBloomHex }}
                >
                  {partnerPrimaryType.charAt(0).toUpperCase() + partnerPrimaryType.slice(1)}
                </span>
              </div>
              <span className="text-sm font-bold text-white block mt-0.5">{partnerPokemon.displayName}</span>
              <span className="text-[10px] font-mono font-medium text-slate-300 dark:text-slate-400 block">
                #{String(partnerPokemon.id).padStart(4, '0')}
              </span>
            </div>
            <div className="w-12 h-12 relative flex items-center justify-center">
              <div className="absolute inset-0 rounded-full blur-xs opacity-40" style={{ backgroundColor: partnerBloomHex }} />
              <img
                src={partnerPokemon.spriteUrl}
                alt={partnerPokemon.displayName}
                className="w-12 h-12 object-contain drop-shadow-md relative z-10"
              />
            </div>
          </div>
        )}
      </div>

      <div className="relative z-10 pt-5 sm:pt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div className={PROFILE_STYLES.statTile}>
          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
            Pokédex Discovery
          </span>
          <span className="text-xl font-black text-white font-mono mt-0.5 block">
            {totalUnlocked} <span className="text-xs text-slate-400 font-normal">/ 1,025</span>
          </span>
          <div className="w-full bg-slate-700 h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-red-500 h-full rounded-full transition-all duration-500" style={{ width: `${completionRatePercent}%` }} />
          </div>
        </div>

        <div className={PROFILE_STYLES.statTile}>
          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
            Minigame Trophies
          </span>
          <span className="text-xl font-black text-amber-400 font-mono mt-0.5 block">
            {minigameWins} <span className="text-xs text-slate-400 font-normal">Wins</span>
          </span>
          <span className="text-[10px] text-slate-400 block mt-1">Top Streak: {minigameBestStreak} in a row</span>
        </div>

        <div className={PROFILE_STYLES.statTile}>
          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
            Home Region
          </span>
          <span className="text-lg font-bold text-white mt-0.5 block">{favoriteRegion}</span>
          <span className="text-[10px] text-slate-400 block mt-1">Primary Specialty</span>
        </div>

        <div className={PROFILE_STYLES.statTile}>
          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
            Type Mastery
          </span>
          <div className="flex items-center gap-1.5 mt-1">
            <span
              className="px-2 py-0.5 rounded text-[10px] font-bold text-white capitalize shadow-2xs"
              style={{ backgroundColor: POKEMON_TYPE_THEMES[favoriteType]?.accentHex || '#e11d48' }}
            >
              {favoriteType.charAt(0).toUpperCase() + favoriteType.slice(1)}
            </span>
          </div>
          <span className="text-[10px] text-slate-400 block mt-1">Affinity Specialty</span>
        </div>
      </div>
    </div>
  );
};

