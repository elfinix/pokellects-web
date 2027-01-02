import React, { useRef, useState } from 'react';
import { BookOpen, CheckCircle2, Keyboard, Trophy } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { TOTAL_POKEMON_COUNT } from '@/services/pokemonIndex';
import { LANDING_COPY } from '../Landing.constants';
import { LANDING_STYLES } from '../Landing.styles';
import {
  ArenaVictoryPreviewCard,
  LedgerPreviewCard,
  OmnibarPreviewCard,
} from './AboutCardPreviews';

interface FeatureDeckItem {
  id: string;
  tag: string;
  icon: React.ElementType;
  accentBar: string;
  pillClass: string;
  checkClass: string;
  headlinePrefix: string;
  headlineHighlight: string;
  highlightClass: string;
  desktopDescription: React.ReactNode;
  mobileDescription: string;
  features: string[];
  preview: React.ReactNode;
}

const FEATURE_CARDS: FeatureDeckItem[] = [
  {
    id: 'ledger',
    tag: LANDING_COPY.about.cards.ledger.tag,
    icon: BookOpen,
    accentBar: 'from-red-500 via-rose-400 to-amber-400',
    pillClass: 'bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-400 border-red-200/80 dark:border-red-900/60',
    checkClass: 'text-red-500',
    headlinePrefix: LANDING_COPY.about.cards.ledger.headlinePrefix,
    headlineHighlight: LANDING_COPY.about.cards.ledger.headlineHighlight,
    highlightClass: 'text-red-600 dark:text-red-500',
    desktopDescription: LANDING_COPY.about.cards.ledger.description,
    mobileDescription: LANDING_COPY.about.cards.ledger.description,
    features: [
      `${TOTAL_POKEMON_COUNT.toLocaleString()}${LANDING_COPY.about.cards.ledger.featuresSuffix}`,
      ...LANDING_COPY.about.cards.ledger.features,
    ],
    preview: <LedgerPreviewCard />,
  },
  {
    id: 'recall',
    tag: LANDING_COPY.about.cards.recall.tag,
    icon: Keyboard,
    accentBar: 'from-blue-500 via-cyan-400 to-indigo-500',
    pillClass: 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 border-blue-200/80 dark:border-blue-900/60',
    checkClass: 'text-blue-500',
    headlinePrefix: LANDING_COPY.about.cards.recall.headlinePrefix,
    headlineHighlight: LANDING_COPY.about.cards.recall.headlineHighlight,
    highlightClass: 'text-blue-600 dark:text-blue-400',
    desktopDescription: (
      <>
        {LANDING_COPY.about.cards.recall.descriptionPrefix}
        <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">
          {LANDING_COPY.about.cards.recall.descriptionKey}
        </kbd>
        {LANDING_COPY.about.cards.recall.descriptionSuffix}
      </>
    ),
    mobileDescription: LANDING_COPY.about.cards.recall.mobileDescription,
    features: [...LANDING_COPY.about.cards.recall.features],
    preview: <OmnibarPreviewCard />,
  },
  {
    id: 'unlocks',
    tag: LANDING_COPY.about.cards.unlocks.tag,
    icon: Trophy,
    accentBar: 'from-purple-500 via-pink-400 to-amber-400',
    pillClass: 'bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-400 border-purple-200/80 dark:border-purple-900/60',
    checkClass: 'text-purple-500',
    headlinePrefix: LANDING_COPY.about.cards.unlocks.headlinePrefix,
    headlineHighlight: LANDING_COPY.about.cards.unlocks.headlineHighlight,
    highlightClass: 'text-purple-600 dark:text-purple-400',
    desktopDescription: LANDING_COPY.about.cards.unlocks.description,
    mobileDescription: LANDING_COPY.about.cards.unlocks.description,
    features: [...LANDING_COPY.about.cards.unlocks.features],
    preview: <ArenaVictoryPreviewCard />,
  },
];

const DOT_ACTIVE_CLASSES = [
  'w-7 bg-red-600 dark:bg-red-500 shadow-xs shadow-red-500/30',
  'w-7 bg-blue-600 dark:bg-blue-500 shadow-xs shadow-blue-500/30',
  'w-7 bg-purple-600 dark:bg-purple-500 shadow-xs shadow-purple-500/30',
];

export const AboutSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mobileCarouselRef = useRef<HTMLDivElement>(null);
  const [activeMobileCard, setActiveMobileCard] = useState(0);

  const handleMobileScroll = () => {
    if (!mobileCarouselRef.current) return;
    const { scrollLeft, clientWidth } = mobileCarouselRef.current;
    if (clientWidth > 0) {
      setActiveMobileCard(Math.min(2, Math.max(0, Math.round(scrollLeft / clientWidth))));
    }
  };

  const scrollToMobileCard = (index: number) => {
    if (!mobileCarouselRef.current) return;
    mobileCarouselRef.current.scrollTo({ left: index * mobileCarouselRef.current.clientWidth, behavior: 'smooth' });
    setActiveMobileCard(index);
  };

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end end'] });

  const desktopTransforms = [
    {
      x: useTransform(scrollYProgress, [0, 0.16, 0.38], ['0%', '0%', '-115%']),
      rotate: useTransform(scrollYProgress, [0, 0.16, 0.38], [0, 0, -4]),
      scale: useTransform(scrollYProgress, [0, 0.16, 0.38], [1, 1, 0.95]),
      opacity: useTransform(scrollYProgress, [0, 0.18, 0.38], [1, 1, 0]),
      zIndex: 30,
    },
    {
      x: useTransform(scrollYProgress, [0.16, 0.38, 0.58, 0.78], ['40%', '0%', '0%', '-115%']),
      rotate: useTransform(scrollYProgress, [0.16, 0.38, 0.58, 0.78], [3, 0, 0, -4]),
      scale: useTransform(scrollYProgress, [0.16, 0.38, 0.58, 0.78], [0.94, 1, 1, 0.95]),
      opacity: useTransform(scrollYProgress, [0.16, 0.30, 0.58, 0.76], [0, 1, 1, 0]),
      zIndex: 20,
    },
    {
      x: useTransform(scrollYProgress, [0.58, 0.78, 1.0], ['40%', '0%', '0%']),
      rotate: useTransform(scrollYProgress, [0.58, 0.78, 1.0], [3, 0, 0]),
      scale: useTransform(scrollYProgress, [0.58, 0.78, 1.0], [0.94, 1, 1]),
      opacity: useTransform(scrollYProgress, [0.58, 0.72, 1.0], [0, 1, 1]),
      zIndex: 10,
    },
  ];

  return (
    <section id="about" className="relative">
      <div className="block sm:hidden py-10 px-4 w-full">
        <div className="text-center mb-6 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-red-50 dark:bg-red-950/60 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/60">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{LANDING_COPY.about.mobileBadge}</span>
          </div>
          <h2 className="text-2xl font-black font-display tracking-tight text-slate-900 dark:text-white">
            {LANDING_COPY.about.mobileTitle}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
            {LANDING_COPY.about.mobileSubtitle}
          </p>
        </div>

        <div
          ref={mobileCarouselRef}
          onScroll={handleMobileScroll}
          className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 w-full scrollbar-none touch-pan-x touch-pan-y"
          style={{ scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch' }}
        >
          {FEATURE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.id} className={LANDING_STYLES.aboutMobileCard}>
                <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${card.accentBar}`} />
                <div className="space-y-2.5 text-left pt-1">
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border ${card.pillClass}`}>
                    <Icon className="w-3.5 h-3.5" />
                    <span>{card.tag}</span>
                  </div>
                  <h3 className="text-xl font-black text-slate-900 dark:text-white font-display tracking-tight leading-snug">
                    {card.headlinePrefix}
                    <span className={card.highlightClass}>{card.headlineHighlight}</span>.
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {card.mobileDescription}
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                  {card.features.map((feat) => (
                    <div key={feat} className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${card.checkClass}`} />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-center gap-2 pt-4">
          {[0, 1, 2].map((idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => scrollToMobileCard(idx)}
              aria-label={`${LANDING_COPY.about.slideAriaPrefix}${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                activeMobileCard === idx
                  ? DOT_ACTIVE_CLASSES[idx]
                  : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-slate-600'
              }`}
            />
          ))}
        </div>
      </div>

      <div ref={containerRef} className="hidden sm:block relative h-[290vh]">
        <div className="sticky top-0 h-[100dvh] w-full flex flex-col justify-center items-center pt-14 sm:pt-18 pb-4 sm:pb-6 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-red-100/10 rounded-full blur-3xl pointer-events-none -z-10" />

          <div className="relative w-full max-w-6xl xl:max-w-7xl h-[460px] sm:h-[480px] md:h-[500px] lg:h-[540px] xl:h-[580px] max-h-[calc(100dvh-5rem)] flex items-center justify-center select-none my-auto">
            {FEATURE_CARDS.map((card, idx) => {
              const Icon = card.icon;
              const transform = desktopTransforms[idx];
              return (
                <motion.div
                  key={card.id}
                  style={{
                    x: transform.x,
                    scale: transform.scale,
                    rotate: transform.rotate,
                    opacity: transform.opacity,
                    zIndex: transform.zIndex,
                    willChange: 'transform, opacity',
                  }}
                  className={LANDING_STYLES.aboutDesktopCard}
                >
                  <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${card.accentBar}`} />

                  <div className="w-full lg:w-1/2 space-y-5 sm:space-y-6 text-left">
                    <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold border ${card.pillClass}`}>
                      <Icon className="w-4 h-4" />
                      <span>{card.tag}</span>
                    </div>

                    <div className="space-y-2.5 sm:space-y-3">
                      <h3 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white font-display tracking-tight leading-[1.12]">
                        {card.headlinePrefix}
                        <br className="hidden sm:block" />
                        <span className={card.highlightClass}>{card.headlineHighlight}</span>.
                      </h3>
                      <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-lg leading-relaxed max-w-xl">
                        {card.desktopDescription}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5 pt-1">
                      {card.features.map((feat) => (
                        <div key={feat} className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300">
                          <CheckCircle2 className={`w-4 h-4 shrink-0 ${card.checkClass}`} />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="hidden lg:flex w-full lg:w-1/2 items-center justify-center">
                    {card.preview}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

