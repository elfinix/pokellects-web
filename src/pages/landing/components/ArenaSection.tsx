import React, { useRef, useState } from 'react';
import { ArrowRight, Flame, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import { useTheme } from '@/context/ThemeContext';
import { ArenaGameCards, ArenaPreviewMode } from './ArenaGameCards';
import { LANDING_STYLES } from '../landing.styles';

interface ArenaSectionProps {
  onNavigateToLogin?: () => void;
  onLaunchMinigames?: () => void;
}

const ARENA_DOT_CLASSES = [
  'w-7 bg-purple-600 dark:bg-purple-500 shadow-xs shadow-purple-500/30',
  'w-7 bg-blue-600 dark:bg-blue-500 shadow-xs shadow-blue-500/30',
  'w-7 bg-amber-500 dark:bg-amber-400 shadow-xs shadow-amber-500/30',
  'w-7 bg-teal-500 dark:bg-teal-400 shadow-xs shadow-teal-500/30',
];

export const ArenaSection: React.FC<ArenaSectionProps> = ({
  onNavigateToLogin,
  onLaunchMinigames,
}) => {
  const { isDark } = useTheme();
  const handleLaunch = onLaunchMinigames || onNavigateToLogin;
  const [hoveredCard, setHoveredCard] = useState<ArenaPreviewMode | null>(null);
  const [isPlayingCry, setIsPlayingCry] = useState(false);
  const [activeMobileCard, setActiveMobileCard] = useState(0);
  const cryTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mobileCarouselRef = useRef<HTMLDivElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const handleMobileScroll = () => {
    if (!mobileCarouselRef.current) return;
    const { scrollLeft, clientWidth } = mobileCarouselRef.current;
    if (clientWidth > 0) {
      setActiveMobileCard(Math.min(3, Math.max(0, Math.round(scrollLeft / clientWidth))));
    }
  };

  const scrollToMobileCard = (index: number) => {
    if (!mobileCarouselRef.current) return;
    mobileCarouselRef.current.scrollTo({
      left: index * mobileCarouselRef.current.clientWidth,
      behavior: 'smooth',
    });
    setActiveMobileCard(index);
  };

  const playIdenticryAudio = () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
        audioCtxRef.current = new AudioCtx();
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }

      const ctx = audioCtxRef.current;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(150, now + 0.12);
      osc.frequency.exponentialRampToValueAtTime(560, now + 0.3);
      osc.frequency.exponentialRampToValueAtTime(250, now + 0.55);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.72);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.75);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.75);
    } catch {
      // Audio autoplay policy fallback
    } finally {
      setIsPlayingCry(true);
      if (cryTimerRef.current) clearTimeout(cryTimerRef.current);
      cryTimerRef.current = setTimeout(() => setIsPlayingCry(false), 750);
    }
  };

  return (
    <section id="games" className="scroll-mt-16 pt-14 lg:pt-18 pb-14 lg:pb-18 px-4 sm:px-6 lg:px-8 relative font-sans overflow-hidden">
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-red-100/15 dark:bg-red-950/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-amber-100/10 dark:bg-amber-950/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto space-y-3"
        >
          <div className={LANDING_STYLES.sectionHeaderBadge}>
            <Flame className="w-3.5 h-3.5 text-red-500" />
            <span>Minigames Discovery Vault</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white font-display tracking-tight">
            Discovery Minigames
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
            Four specialized trial formats engineered to test visual instinct, vocabulary, acoustic memory, and field literature deduction. Hover into each card to trigger its live preview.
          </p>
        </motion.div>

        <div
          ref={mobileCarouselRef}
          onScroll={handleMobileScroll}
          className="flex md:grid overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none gap-4 md:gap-7 lg:gap-8 pb-3 md:pb-0 w-full scrollbar-none touch-pan-x md:grid-cols-2"
          style={{ scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch' }}
        >
          <ArenaGameCards
            hoveredCard={hoveredCard}
            setHoveredCard={setHoveredCard}
            isDark={isDark}
            isPlayingCry={isPlayingCry}
            onIdenticryEnter={() => {
              setHoveredCard('identicry');
              playIdenticryAudio();
            }}
            onIdenticryLeave={() => setHoveredCard(null)}
          />
        </div>

        <div className="flex md:hidden items-center justify-center gap-2 pt-1 pb-2">
          {[0, 1, 2, 3].map((idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => scrollToMobileCard(idx)}
              aria-label={`Go to minigame slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                activeMobileCard === idx
                  ? ARENA_DOT_CLASSES[idx]
                  : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-slate-600'
              }`}
            />
          ))}
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 dark:bg-slate-950 border border-slate-800 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="space-y-2 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <Trophy className="w-5 h-5 text-amber-400" />
              <span className="text-xs font-semibold tracking-wider uppercase text-amber-400">
                Minigame Progression Ladder
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-display tracking-tight text-white">
              Win Streaks Keep It Going!
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl font-normal leading-relaxed">
              Reach milestones to acquire rarer Pokémon encounters directly registered into your dex.
            </p>
          </div>

          <motion.button
            type="button"
            onClick={handleLaunch}
            whileHover={{ scale: 1.025, y: -1 }}
            whileTap={{ scale: 0.975 }}
            transition={{ type: 'spring', stiffness: 450, damping: 25 }}
            className="group relative overflow-hidden px-7 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm sm:text-base shadow-md transition-colors flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
            <span className="relative z-10">Launch Minigames</span>
            <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform duration-200" />
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default ArenaSection;

