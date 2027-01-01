import React from 'react';
import { motion } from 'motion/react';
import { Eye, Quote, Ruler, Weight } from 'lucide-react';
import { Pokemon } from '@/types/pokemon';
import { POKEMON_TYPE_THEMES, TypeColorMeta } from '@/styles/theme';
import { AUDIO_SPECTRUM_HEIGHTS } from '../pokemon-detail-modal.constants';
import { formatPhysicalDimensions } from '../pokemon-detail-modal.utils';

interface OverviewTabProps {
  pokemon: Pokemon;
  theme: TypeColorMeta;
  activeTabBgColor: string;
  isDark: boolean;
  isPlayingCry: boolean;
  cryProgress: number;
  onToggleCry: () => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({
  pokemon,
  theme,
  activeTabBgColor,
  isDark,
  isPlayingCry,
  cryProgress,
  onToggleCry,
}) => {
  const { heightM, heightImperial, weightKg, weightImperial } = formatPhysicalDimensions(
    pokemon.height,
    pokemon.weight
  );

  return (
    <motion.div
      key="overview"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      className="flex flex-col sm:flex-row items-center sm:items-stretch gap-5 sm:gap-6 py-1 sm:h-full"
    >
      <div className="flex flex-col items-center justify-between gap-2.5 w-full sm:w-48 shrink-0">
        <div className="relative w-40 sm:w-48 h-40 sm:h-44 flex items-center justify-center shrink-0 group">
          <div
            className="absolute bottom-1 w-36 sm:w-44 h-16 sm:h-18 flex items-center justify-center pointer-events-none select-none"
            style={{ perspective: '400px' }}
          >
            <div
              className="w-32 sm:w-40 h-32 sm:h-40 rounded-full flex items-center justify-center relative"
              style={{ transform: 'rotateX(68deg)', transformStyle: 'preserve-3d' }}
            >
              <div className="absolute inset-0 rounded-full bg-slate-900/10 dark:bg-black/30 blur-sm transform translate-z-[-8px]" />
              <div className="absolute inset-0 rounded-full border-2 border-slate-200/90 dark:border-slate-700 bg-slate-100/60 dark:bg-slate-800/60 shadow-xs" />

              <div
                className="absolute inset-1.5 rounded-full border border-dashed flex items-center justify-center animate-[spin_18s_linear_infinite]"
                style={{ borderColor: `${theme.accentHex}88` }}
              >
                <div className="absolute -top-1 w-2 h-2 rounded-full shadow-xs" style={{ backgroundColor: theme.accentHex }} />
                <div className="absolute -bottom-1 w-2 h-2 rounded-full shadow-xs" style={{ backgroundColor: theme.accentHex }} />
                <div className="absolute -left-1 w-2 h-2 rounded-full shadow-xs opacity-60" style={{ backgroundColor: theme.accentHex }} />
                <div className="absolute -right-1 w-2 h-2 rounded-full shadow-xs opacity-60" style={{ backgroundColor: theme.accentHex }} />
              </div>

              <div className="absolute inset-4 rounded-full border border-dotted border-slate-300/80 dark:border-slate-600/80 flex items-center justify-center animate-[spin_14s_linear_infinite_reverse]">
                <div
                  className="w-full h-full rounded-full opacity-25"
                  style={{
                    background: `conic-gradient(from 0deg, ${theme.accentHex} 0deg, transparent 90deg, ${theme.accentHex} 180deg, transparent 270deg, ${theme.accentHex} 360deg)`,
                  }}
                />
              </div>

              <div className="absolute inset-6 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xs flex items-center justify-center">
                <div className="w-5 sm:w-6 h-5 sm:h-6 rounded-full opacity-40 shadow-inner" style={{ backgroundColor: theme.accentHex }} />
              </div>
            </div>
          </div>

          <motion.img
            src={pokemon.spriteUrl}
            alt={pokemon.displayName}
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-30 h-30 sm:w-36 sm:h-36 object-contain drop-shadow-md select-none relative z-10 transition-transform duration-200 group-hover:scale-105 mb-1.5"
          />
        </div>

        <div className="grid grid-cols-2 gap-2 w-full">
          <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 text-center shadow-2xs">
            <div className="flex items-center gap-1 text-[9px] uppercase font-mono tracking-wider text-slate-400 dark:text-slate-500 font-bold">
              <Ruler className="w-3 h-3 text-slate-500 dark:text-slate-400" />
              <span>Height</span>
            </div>
            <span className="text-xs font-black text-slate-900 dark:text-slate-100 font-mono mt-0.5 leading-tight">
              {heightM !== null ? `${heightM.toFixed(1)} m` : '—'}
            </span>
            {heightImperial && (
              <span className="text-[8px] font-mono text-slate-500 dark:text-slate-400 font-medium truncate">
                {heightImperial}
              </span>
            )}
          </div>

          <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 text-center shadow-2xs">
            <div className="flex items-center gap-1 text-[9px] uppercase font-mono tracking-wider text-slate-400 dark:text-slate-500 font-bold">
              <Weight className="w-3 h-3 text-slate-500 dark:text-slate-400" />
              <span>Weight</span>
            </div>
            <span className="text-xs font-black text-slate-900 dark:text-slate-100 font-mono mt-0.5 leading-tight">
              {weightKg !== null ? `${weightKg.toFixed(1)} kg` : '—'}
            </span>
            {weightImperial && (
              <span className="text-[8px] font-mono text-slate-500 dark:text-slate-400 font-medium truncate">
                {weightImperial}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex-1 w-full flex flex-col justify-between gap-3 text-left sm:h-full">
        <div className="space-y-2.5 shrink-0">
          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500 font-bold block">
              Type
            </span>
            <div className="flex items-center gap-2 flex-wrap">
              {pokemon.types.map((t) => {
                const typeTheme = POKEMON_TYPE_THEMES[t];
                return (
                  <div
                    key={t}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-black uppercase tracking-wider text-white shadow-xs transition-all duration-150 hover:scale-105 select-none border border-white/20"
                    style={{
                      background: `linear-gradient(135deg, ${typeTheme.accentHex} 0%, color-mix(in srgb, ${typeTheme.accentHex} 70%, #000 30%) 100%)`,
                      boxShadow: `0 3px 10px ${typeTheme.accentHex}35`,
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white shadow-xs shrink-0" />
                    <span>{typeTheme.name}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500 font-bold block">
              Abilities
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {pokemon.abilities && pokemon.abilities.length > 0 ? (
                pokemon.abilities.map((ability) => {
                  const formattedName = ability.name.replace(/-/g, ' ');
                  return (
                    <div
                      key={ability.name}
                      className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-xl border transition-all text-xs font-bold ${
                        ability.isHidden
                          ? 'bg-amber-50/90 dark:bg-amber-950/40 text-amber-950 dark:text-amber-200 border-amber-300 dark:border-amber-800 shadow-2xs'
                          : 'bg-white dark:bg-slate-800/90 text-slate-800 dark:text-slate-200 border-slate-200/90 dark:border-slate-700 shadow-2xs hover:border-slate-300 dark:hover:border-slate-600'
                      }`}
                    >
                      {ability.isHidden ? (
                        <Eye className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                      ) : (
                        <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: theme.accentHex }} />
                      )}
                      <span className="capitalize">{formattedName}</span>
                      <span
                        className={`text-[9px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded-md font-semibold border ${
                          ability.isHidden
                            ? 'bg-amber-100 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200 border-amber-200 dark:border-amber-700'
                            : 'bg-slate-100 dark:bg-slate-700/70 text-slate-600 dark:text-slate-300 border-slate-200/80 dark:border-slate-600/60'
                        }`}
                      >
                        {ability.isHidden ? 'Hidden' : 'Standard'}
                      </span>
                    </div>
                  );
                })
              ) : (
                <span className="text-xs text-slate-400 dark:text-slate-500 italic">No listed abilities</span>
              )}
            </div>
          </div>
        </div>

        <div
          className="flex-1 min-h-[72px] p-3.5 sm:p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs relative overflow-hidden flex items-center bg-slate-50/70 dark:bg-slate-950/60"
          style={{
            background: isDark
              ? `linear-gradient(135deg, color-mix(in srgb, ${theme.accentHex} 12%, #090d16) 0%, #0b1120 100%)`
              : `linear-gradient(135deg, color-mix(in srgb, ${theme.accentHex} 6%, #ffffff) 0%, #f8fafc 100%)`,
          }}
        >
          <Quote className="w-12 h-12 text-slate-300/30 dark:text-slate-700/30 absolute -right-1 -bottom-1 pointer-events-none rotate-12" />
          <div className="relative pl-3 border-l-3 py-0.5 z-10 w-full" style={{ borderColor: theme.accentHex }}>
            <p className="text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed font-medium italic">
              "{pokemon.flavorText || 'No official Pokédex description entry recorded for this species.'}"
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleCry}
          disabled={!pokemon.cryUrl}
          className={`w-full h-13 sm:h-14 py-3 px-4 sm:px-6 rounded-2xl border transition-all duration-200 flex items-center justify-center shadow-2xs group shrink-0 ${
            pokemon.cryUrl
              ? isPlayingCry
                ? 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 ring-2 ring-offset-1 dark:ring-offset-slate-900 cursor-pointer active:scale-[0.99]'
                : 'bg-slate-50/90 dark:bg-slate-950/60 hover:bg-white dark:hover:bg-slate-800 border-slate-200/90 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 cursor-pointer active:scale-[0.99]'
              : 'bg-slate-50/50 dark:bg-slate-950/30 border-slate-200/50 dark:border-slate-800/50 opacity-50 cursor-not-allowed'
          }`}
          style={
            isPlayingCry && pokemon.cryUrl
              ? { borderColor: theme.accentHex, boxShadow: `0 3px 12px ${theme.accentHex}25` }
              : undefined
          }
          title={
            pokemon.cryUrl
              ? isPlayingCry
                ? `Pause ${pokemon.displayName} audio cry`
                : `Play ${pokemon.displayName} audio cry`
              : 'Audio cry unavailable'
          }
          aria-label={`Toggle audio cry for ${pokemon.displayName}`}
        >
          <div className="flex items-center justify-center gap-1 sm:gap-1.5 h-7 sm:h-8 w-full max-w-sm px-1">
            {AUDIO_SPECTRUM_HEIGHTS.map((h, idx) => {
              const barFraction = idx / (AUDIO_SPECTRUM_HEIGHTS.length - 1);
              const isFilled = isPlayingCry && barFraction <= cryProgress;

              return (
                <div
                  key={idx}
                  className="w-[3px] sm:w-[3.5px] rounded-full transition-colors duration-75"
                  style={{
                    height: `${h}%`,
                    backgroundColor: isFilled ? activeTabBgColor : isDark ? '#334155' : '#cbd5e1',
                  }}
                />
              );
            })}
          </div>
        </button>
      </div>
    </motion.div>
  );
};
