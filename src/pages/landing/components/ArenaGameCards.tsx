import React from 'react';
import { Eye, Lock, ScrollText, Type, Volume2 } from 'lucide-react';
import { motion } from 'motion/react';
import {
  HANGMON_DEMO_ALPHABET,
  HANGMON_DEMO_LETTERS,
  IDENTICRY_FREQUENCY_BARS,
} from '../landing.constants';

export type ArenaPreviewMode = 'silhouette' | 'hangmon' | 'identicry' | 'biologist';

interface ArenaGameCardsProps {
  hoveredCard: ArenaPreviewMode | null;
  setHoveredCard: React.Dispatch<React.SetStateAction<ArenaPreviewMode | null>>;
  isDark: boolean;
  isPlayingCry: boolean;
  onIdenticryEnter: () => void;
  onIdenticryLeave: () => void;
}

export const ArenaGameCards: React.FC<ArenaGameCardsProps> = ({
  hoveredCard,
  setHoveredCard,
  isDark,
  isPlayingCry,
  onIdenticryEnter,
  onIdenticryLeave,
}) => {
  return (
    <>
      {/* CARD 1: WHO'S THAT POKÉMON? */}
      <div
        onMouseEnter={() => setHoveredCard('silhouette')}
        onMouseLeave={() => setHoveredCard(null)}
        onClick={() => setHoveredCard((cur) => (cur === 'silhouette' ? null : 'silhouette'))}
        role="button"
        tabIndex={0}
        className="group relative min-h-[380px] w-full shrink-0 snap-center md:shrink md:snap-align-none rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-purple-300 dark:hover:border-purple-500/50 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-out p-5 sm:p-6 flex flex-col justify-between overflow-hidden cursor-pointer"
      >
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-transparent" />
        <div
          className={`absolute -right-12 -top-12 w-64 h-64 rounded-full bg-gradient-to-br from-purple-400/20 via-pink-400/10 to-transparent blur-2xl pointer-events-none transition-opacity duration-300 ${
            hoveredCard === 'silhouette' ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div className="flex items-center justify-between gap-3 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-50 dark:bg-purple-950/60 border border-purple-200/80 dark:border-purple-900/60 text-purple-600 dark:text-purple-400 flex items-center justify-center shadow-2xs shrink-0">
              <Eye className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">
                01 · Visual Recognition
              </span>
              <h3 className="text-base sm:text-lg font-bold font-display text-slate-900 dark:text-white tracking-tight">
                Who's That Pokémon?
              </h3>
            </div>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full border bg-purple-50 dark:bg-purple-950/60 border-purple-200 dark:border-purple-900/60 text-purple-800 dark:text-purple-300 shrink-0">
            Untimed / Skip
          </span>
        </div>

        <div className="my-auto py-3 relative z-10 flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
          <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-b from-purple-50/80 to-pink-50/50 dark:from-purple-950/40 dark:via-slate-900/60 dark:to-slate-950 border border-purple-200/80 dark:border-purple-800/60 flex items-center justify-center shadow-inner overflow-hidden shrink-0">
            <div
              className={`absolute inset-2 rounded-full border border-dashed border-purple-300/60 dark:border-purple-700/60 transition-all ${
                hoveredCard === 'silhouette' ? 'animate-spin' : ''
              }`}
              style={{ animationDuration: '6s' }}
            />
            <div
              className={`absolute inset-0 rounded-full bg-purple-500/25 blur-md transition-opacity duration-500 ease-out pointer-events-none ${
                hoveredCard === 'silhouette' ? 'opacity-100' : 'opacity-0'
              }`}
            />
            <img
              src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png"
              alt="Pikachu Silhouette"
              className={`absolute w-20 h-20 sm:w-24 sm:h-24 object-contain select-none z-10 transition-all duration-500 ease-out ${
                hoveredCard === 'silhouette'
                  ? 'opacity-0 scale-105'
                  : isDark
                    ? 'opacity-85 brightness-0 invert-[0.35] scale-100'
                    : 'opacity-85 brightness-0 invert-[0.2] scale-100'
              }`}
            />
            <img
              src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png"
              alt="Pikachu"
              className={`relative w-20 h-20 sm:w-24 sm:h-24 object-contain select-none z-20 transition-all duration-500 ease-out drop-shadow-[0_8px_16px_rgba(168,85,247,0.35)] ${
                hoveredCard === 'silhouette' ? 'opacity-100 scale-105' : 'opacity-0 scale-95 pointer-events-none'
              }`}
            />
          </div>

          <div className="space-y-2 text-center sm:text-left flex-1">
            <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white transition-colors duration-300">
              {hoveredCard === 'silhouette' ? '#025 Pikachu' : 'Shadow Silhouette Scan'}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Identify species by their characteristic outline at your own pace with unlimited attempts.
            </p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 pt-0.5">
              <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200/80 dark:border-purple-900/60">
                ⚡ Electric
              </span>
              <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                Gen 1 · Kanto
              </span>
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs relative z-10">
          <span className="text-slate-400 dark:text-slate-500 font-medium">
            {hoveredCard === 'silhouette' ? '✨ Revealed' : 'Tap or hover to preview'}
          </span>
          <span className="text-amber-700 dark:text-amber-400 font-semibold text-xs">+1 Guaranteed Entry</span>
        </div>
      </div>

      {/* CARD 2: HANGMON */}
      <div
        onMouseEnter={() => setHoveredCard('hangmon')}
        onMouseLeave={() => setHoveredCard(null)}
        onClick={() => setHoveredCard((cur) => (cur === 'hangmon' ? null : 'hangmon'))}
        role="button"
        tabIndex={0}
        className="group relative min-h-[380px] w-full shrink-0 snap-center md:shrink md:snap-align-none rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-500/50 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-out p-5 sm:p-6 flex flex-col justify-between overflow-hidden cursor-pointer"
      >
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 via-cyan-400 to-transparent" />
        <div
          className={`absolute -right-12 -top-12 w-64 h-64 rounded-full bg-gradient-to-br from-blue-400/20 via-cyan-400/10 to-transparent blur-2xl pointer-events-none transition-opacity duration-300 ${
            hoveredCard === 'hangmon' ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div className="flex items-center justify-between gap-3 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-900/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shadow-2xs shrink-0">
              <Type className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">
                02 · Letter Deduction
              </span>
              <h3 className="text-base sm:text-lg font-bold font-display text-slate-900 dark:text-white tracking-tight">
                Hangmon
              </h3>
            </div>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full border bg-blue-50 dark:bg-blue-950/60 border-blue-200 dark:border-blue-900/60 text-blue-800 dark:text-blue-300 shrink-0">
            6 Strikes
          </span>
        </div>

        <div className="my-auto py-3 relative z-10 space-y-3 text-center">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 dark:text-slate-400 font-medium">Clue: Flame Pokémon</span>
            <span className="font-semibold text-blue-600 dark:text-blue-400 font-mono text-[11px]">
              {hoveredCard === 'hangmon' ? 'Charizard ✓' : '9-Letter Target'}
            </span>
          </div>

          <div className="flex items-center justify-center gap-1 sm:gap-1.5">
            {HANGMON_DEMO_LETTERS.map((char, idx) => {
              const isFilled = hoveredCard === 'hangmon';
              return (
                <motion.div
                  key={idx}
                  animate={{ scale: isFilled ? 1.05 : 1, y: isFilled ? -2 : 0 }}
                  transition={{ duration: 0.2, delay: isFilled ? idx * 0.02 : 0 }}
                  className={`w-6 h-8 sm:w-7 sm:h-9 rounded-lg border flex items-center justify-center font-bold text-xs sm:text-sm select-none transition-colors ${
                    isFilled
                      ? 'bg-blue-50 dark:bg-blue-950/70 border-blue-500 text-blue-600 dark:text-blue-300'
                      : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-transparent border-dashed'
                  }`}
                >
                  <span className={isFilled ? 'opacity-100' : 'opacity-0'}>{char}</span>
                </motion.div>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-1 flex-wrap pt-1">
            {HANGMON_DEMO_ALPHABET.slice(0, 10).map((letter) => (
              <span
                key={letter}
                className={`w-5 h-5 sm:w-6 sm:h-6 rounded text-[10px] font-bold flex items-center justify-center border ${
                  hoveredCard === 'hangmon' && HANGMON_DEMO_LETTERS.includes(letter)
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                }`}
              >
                {letter}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs relative z-10">
          <span className="text-slate-400 dark:text-slate-500 font-medium">
            {hoveredCard === 'hangmon' ? '✨ Deduced' : 'Tap or hover to preview'}
          </span>
          <span className="text-blue-700 dark:text-blue-400 font-semibold text-xs">+1 Guaranteed Entry</span>
        </div>
      </div>

      {/* CARD 3: IDENTICRY */}
      <div
        onMouseEnter={onIdenticryEnter}
        onMouseLeave={onIdenticryLeave}
        onClick={() => (hoveredCard === 'identicry' ? onIdenticryLeave() : onIdenticryEnter())}
        role="button"
        tabIndex={0}
        className="group relative min-h-[380px] w-full shrink-0 snap-center md:shrink md:snap-align-none rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-amber-300 dark:hover:border-amber-500/50 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-out p-5 sm:p-6 flex flex-col justify-between overflow-hidden cursor-pointer"
      >
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-orange-400 to-transparent" />
        <div
          className={`absolute -right-12 -top-12 w-64 h-64 rounded-full bg-gradient-to-br from-amber-400/20 via-orange-400/10 to-transparent blur-2xl pointer-events-none transition-opacity duration-300 ${
            hoveredCard === 'identicry' ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div className="flex items-center justify-between gap-3 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200/80 dark:border-amber-900/60 text-amber-600 dark:text-amber-400 flex items-center justify-center shadow-2xs shrink-0">
              <Volume2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">
                03 · Acoustic Memory
              </span>
              <h3 className="text-base sm:text-lg font-bold font-display text-slate-900 dark:text-white tracking-tight">
                Identicry
              </h3>
            </div>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full border bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-900/60 text-amber-800 dark:text-amber-300 shrink-0">
            Audio Cry
          </span>
        </div>

        <div className="my-auto py-3 relative z-10 space-y-3">
          <div className="p-3 rounded-2xl bg-slate-50/80 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600 dark:text-slate-300 font-semibold flex items-center gap-1.5 text-[11px]">
                <Volume2 className={`w-3.5 h-3.5 ${isPlayingCry ? 'text-amber-500 animate-pulse' : 'text-slate-400'}`} />
                <span>Cry Frequency Profile</span>
              </span>
              <span className="text-amber-600 dark:text-amber-400 font-semibold text-[11px]">
                {isPlayingCry ? 'Playing Cry...' : 'Unlimited Replay (R)'}
              </span>
            </div>

            <div className="flex items-end justify-between gap-[2px] h-14 w-full px-1">
              {IDENTICRY_FREQUENCY_BARS.map((baseHeight, idx) => (
                <motion.div
                  key={idx}
                  animate={{
                    height: isPlayingCry
                      ? [`${Math.max(15, baseHeight * 0.3)}%`, `${baseHeight}%`, `${Math.max(15, baseHeight * 0.5)}%`]
                      : '20%',
                  }}
                  transition={
                    isPlayingCry ? { repeat: Infinity, duration: 0.3 + (idx % 5) * 0.04, ease: 'easeInOut' } : { duration: 0.4 }
                  }
                  className={`w-full max-w-[4px] rounded-t-full ${
                    isPlayingCry ? 'bg-gradient-to-t from-amber-600 via-orange-500 to-yellow-400' : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <span className="text-[11px] font-mono">Clues: Gen 1 · Ghost / Poison</span>
            <span className="font-bold text-amber-700 dark:text-amber-400 text-[11px] font-mono">
              {hoveredCard === 'identicry' ? '→ Gengar ✓' : 'Type name to solve'}
            </span>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs relative z-10">
          <span className="text-slate-400 dark:text-slate-500 font-medium">
            {hoveredCard === 'identicry' ? '🔊 Cry playing' : 'Tap or hover to play cry'}
          </span>
          <span className="text-amber-700 dark:text-amber-400 font-semibold text-xs">+1 Guaranteed Entry</span>
        </div>
      </div>

      {/* CARD 4: BIOLO-GIST */}
      <div
        onMouseEnter={() => setHoveredCard('biologist')}
        onMouseLeave={() => setHoveredCard(null)}
        onClick={() => setHoveredCard((cur) => (cur === 'biologist' ? null : 'biologist'))}
        role="button"
        tabIndex={0}
        className="group relative min-h-[380px] w-full shrink-0 snap-center md:shrink md:snap-align-none rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-teal-300 dark:hover:border-teal-500/50 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-out p-5 sm:p-6 flex flex-col justify-between overflow-hidden cursor-pointer"
      >
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 via-emerald-400 to-transparent" />
        <div
          className={`absolute -right-12 -top-12 w-64 h-64 rounded-full bg-gradient-to-br from-teal-400/20 via-emerald-400/10 to-transparent blur-2xl pointer-events-none transition-opacity duration-300 ${
            hoveredCard === 'biologist' ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div className="flex items-center justify-between gap-3 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-teal-50 dark:bg-teal-950/60 border border-teal-200/80 dark:border-teal-900/60 text-teal-600 dark:text-teal-400 flex items-center justify-center shadow-2xs shrink-0">
              <ScrollText className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">
                04 · Field Literature
              </span>
              <h3 className="text-base sm:text-lg font-bold font-display text-slate-900 dark:text-white tracking-tight">
                Biolo-gist
              </h3>
            </div>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full border bg-teal-50 dark:bg-teal-950/60 border-teal-200 dark:border-teal-900/60 text-teal-800 dark:text-teal-300 shrink-0">
            Bulbapedia
          </span>
        </div>

        <div className="my-auto py-3 relative z-10 space-y-2.5">
          <div className="p-3.5 rounded-2xl bg-slate-50/90 dark:bg-slate-950/80 border border-slate-200/90 dark:border-slate-800 text-left space-y-2">
            <div className="flex items-center justify-between text-[10px] text-teal-700 dark:text-teal-400 font-bold uppercase tracking-wider">
              <span className="flex items-center gap-1">
                <Lock className="w-3 h-3" />
                <span>Redacted Species Log</span>
              </span>
              <span className="font-mono text-slate-400">Bulbapedia</span>
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed line-clamp-3">
              <span
                className={`inline-block rounded-xs px-1.5 text-[10px] mx-0.5 font-mono transition-colors duration-200 ${
                  hoveredCard === 'biologist'
                    ? 'bg-teal-100 dark:bg-teal-900/60 text-teal-900 dark:text-teal-200 font-bold'
                    : 'bg-teal-900 dark:bg-teal-950 text-teal-900 dark:text-teal-950 select-none'
                }`}
              >
                {hoveredCard === 'biologist' ? 'Lucario' : '▢▢▢▢▢'}
              </span>{' '}
              is a bipedal, canine Pokémon with fur that is predominantly blue and black...
            </p>
            <div className="flex items-center gap-1.5 pt-0.5">
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                Gen 4
              </span>
              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-amber-500 text-white">Fighting</span>
              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-600 text-white">Steel</span>
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs relative z-10">
          <span className="text-slate-400 dark:text-slate-500 font-medium">
            {hoveredCard === 'biologist' ? '✨ Decoded' : 'Tap or hover to reveal'}
          </span>
          <span className="text-teal-700 dark:text-teal-400 font-semibold text-xs">+1 Guaranteed Entry</span>
        </div>
      </div>
    </>
  );
};

