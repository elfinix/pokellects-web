import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Code2, ExternalLink, Mail } from 'lucide-react';
import { TOTAL_POKEMON_COUNT } from '@/services/pokemonIndex';
import { DEVELOPER_CONTACT_EMAIL, DEVELOPER_GITHUB_URL, LANDING_COPY } from '../Landing.constants';
import { LANDING_STYLES } from '../Landing.styles';
import { BadgeItem, GithubIcon, KANTO_BADGES } from './BadgesData';

export const DeveloperSection: React.FC = () => {
  const [hoveredBadge, setHoveredBadge] = useState<BadgeItem | null>(null);
  const [sheenKey, setSheenKey] = useState(0);

  return (
    <section id="developer" className="scroll-mt-16 pt-12 lg:pt-16 pb-20 lg:pb-28 px-4 sm:px-6 lg:px-8 relative font-sans overflow-hidden">
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-red-100/20 dark:bg-red-950/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-blue-100/15 dark:bg-blue-950/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto space-y-12 sm:space-y-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center space-y-2.5"
        >
          <div className={LANDING_STYLES.sectionHeaderBadge}>
            <Code2 className="w-3.5 h-3.5 text-red-500" />
            <span>{LANDING_COPY.developer.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-display tracking-tight">
            {LANDING_COPY.developer.title}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base max-w-md mx-auto">
            {LANDING_COPY.developer.subtitle}
          </p>
        </motion.div>

        <div className="relative flex flex-col items-center pt-3 sm:pt-5">
          <motion.div
            animate={{ y: [-12, 12, -12], rotateZ: [-0.6, 0.6, -0.6] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-full flex justify-center z-10"
          >
            <motion.div
              whileHover={{ scale: 1.012 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              onMouseEnter={() => setSheenKey((k) => k + 1)}
              className="relative w-full group rounded-3xl bg-white/95 dark:bg-slate-900/95 border-2 border-slate-200/90 dark:border-slate-800 shadow-xl dark:shadow-black/40 hover:shadow-2xl overflow-hidden select-none cursor-default"
            >
              <div className="absolute inset-0 pointer-events-none overflow-hidden z-20 rounded-3xl">
                {sheenKey > 0 && (
                  <motion.div
                    key={sheenKey}
                    initial={{ x: '-60%', y: '-60%' }}
                    animate={{ x: '35%', y: '35%' }}
                    transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute -top-[100%] -left-[100%] w-[300%] h-[300%] pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(135deg, transparent 42%, rgba(255,255,255,0.06) 46%, rgba(255,255,255,0.48) 50%, rgba(255,255,255,0.06) 54%, transparent 58%)',
                    }}
                  />
                )}
              </div>

              <div className="bg-gradient-to-r from-red-600 via-rose-600 to-red-700 px-4 sm:px-8 py-2.5 sm:py-3.5 flex items-center justify-between text-white shadow-xs">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 border-white/90 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1.5 sm:h-2 bg-white/40" />
                    <div className="w-1 sm:w-1.5 h-1 sm:h-1.5 rounded-full bg-white z-10" />
                  </div>
                  <span className="font-display font-extrabold tracking-wider text-xs sm:text-sm">
                    {LANDING_COPY.developer.cardTitle}
                  </span>
                </div>

                <div className="flex items-center gap-2 bg-black/25 backdrop-blur-xs px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-lg border border-white/20 shadow-xs">
                  <span className="text-[11px] sm:text-xs font-mono font-bold tracking-wider text-white">
                    {LANDING_COPY.developer.idNumber}
                  </span>
                  <span className="text-amber-300 drop-shadow-xs font-bold text-[11px] sm:text-xs tracking-tight">
                    {LANDING_COPY.developer.stars}
                  </span>
                </div>
              </div>

              <div className="p-4 sm:p-7 md:p-8 space-y-4 sm:space-y-6">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
                  <div className="relative shrink-0">
                    <div className="w-20 h-22 sm:w-24 sm:h-28 rounded-xl sm:rounded-2xl bg-gradient-to-b from-slate-100 to-slate-200/80 dark:from-slate-800 dark:to-slate-900 border-2 border-slate-300/80 dark:border-slate-700 p-1 shadow-inner flex flex-col items-center justify-between overflow-hidden relative">
                      <div className="w-full h-full rounded-lg sm:rounded-xl bg-gradient-to-b from-sky-50 to-blue-50/60 dark:from-sky-950/30 dark:to-blue-950/20 flex flex-col items-center justify-center relative">
                        <img
                          src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/448.png"
                          alt={LANDING_COPY.developer.partnerAlt}
                          className="w-16 h-16 sm:w-18 sm:h-18 object-contain filter drop-shadow-md group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute bottom-0.5 px-1 py-0.5 rounded text-[8px] sm:text-[9px] font-mono font-bold bg-slate-900/80 dark:bg-black/80 text-white leading-none">
                          {LANDING_COPY.developer.partnerNumber}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 text-center sm:text-left flex-1 min-w-0">
                    <div>
                      <div className="flex flex-row items-center justify-center sm:justify-start gap-2">
                        <h3 className="text-xl sm:text-2xl font-black font-display text-slate-900 dark:text-white tracking-tight">
                          {LANDING_COPY.developer.name}
                        </h3>
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-900/60">
                          {LANDING_COPY.developer.roleBadge}
                        </span>
                      </div>
                      <p className="text-[11px] sm:text-xs font-medium text-slate-500 dark:text-slate-400">
                        {LANDING_COPY.developer.tagline}
                      </p>
                    </div>

                    <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 leading-relaxed italic bg-slate-50/80 dark:bg-slate-950/80 p-2.5 rounded-xl border border-slate-200/70 dark:border-slate-800">
                      {LANDING_COPY.developer.quote}
                    </p>

                    <div className="flex items-center justify-center sm:justify-start text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 font-mono">
                      <span className="text-slate-400 dark:text-slate-500">{LANDING_COPY.developer.dexLabel}</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200 ml-1.5">
                        {TOTAL_POKEMON_COUNT.toLocaleString()}{LANDING_COPY.developer.speciesSuffix}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5 pt-1">
                  <div className="flex items-center justify-between text-[11px] sm:text-xs">
                    <span className="font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 font-mono flex items-center gap-1.5">
                      <span>{LANDING_COPY.developer.badgesHeading}</span>
                      <span className="text-amber-500">🏆</span>
                    </span>
                  </div>

                  <div className="p-2 sm:p-3 rounded-xl sm:rounded-2xl bg-gradient-to-b from-slate-100/90 to-slate-50/80 dark:from-slate-950/90 dark:to-slate-900/80 border border-slate-200/90 dark:border-slate-800 shadow-inner">
                    <div className="grid grid-cols-8 gap-1 sm:gap-2 items-center justify-items-center">
                      {KANTO_BADGES.map((badge) => (
                        <div
                          key={badge.id}
                          onMouseEnter={() => setHoveredBadge(badge)}
                          onMouseLeave={() => setHoveredBadge(null)}
                          className="relative group/badge p-1 sm:p-1.5 rounded-lg sm:rounded-xl hover:bg-white dark:hover:bg-slate-800 transition-all duration-200 flex flex-col items-center justify-center cursor-pointer"
                        >
                          <motion.div
                            whileHover={{ scale: 1.25, y: -2 }}
                            transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                            className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center"
                          >
                            {badge.renderSvg()}
                          </motion.div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="min-h-6 flex items-center justify-center text-center px-2">
                    <AnimatePresence mode="wait">
                      {hoveredBadge ? (
                        <motion.div
                          key={hoveredBadge.id}
                          initial={{ opacity: 0, y: 2 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -2 }}
                          transition={{ duration: 0.15 }}
                          className="flex items-center gap-1.5 text-xs sm:text-sm font-mono"
                        >
                          <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: hoveredBadge.color }} />
                          <span className="font-extrabold text-slate-900 dark:text-white font-display tracking-tight">
                            "{hoveredBadge.creativeTitle}"
                          </span>
                        </motion.div>
                      ) : (
                        <span className="text-[10px] sm:text-xs text-slate-400 dark:text-slate-500 font-mono">
                          {LANDING_COPY.developer.badgesHint}
                        </span>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <div className="pt-2 sm:pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2.5 text-xs">
                  <div className="flex items-center gap-2">
                    <a
                      href={DEVELOPER_GITHUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white border border-slate-200/80 dark:border-slate-700 font-semibold text-xs transition-all shadow-2xs cursor-pointer"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>{LANDING_COPY.developer.githubLabel}</span>
                      <ExternalLink className="w-3 h-3 text-slate-400" />
                    </a>
                    <a
                      href={`mailto:${DEVELOPER_CONTACT_EMAIL}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white font-semibold text-xs transition-all shadow-2xs cursor-pointer"
                    >
                      <Mail className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                      <span>{LANDING_COPY.developer.contactLabel}</span>
                    </a>
                  </div>

                  <div className="text-[10px] sm:text-[11px] font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/80 dark:border-emerald-800/60 px-2.5 py-0.5 rounded-full flex items-center gap-1 font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>{LANDING_COPY.developer.certifiedBadge}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            animate={{ scale: [0.92, 1.02, 0.92], opacity: [0.25, 0.55, 0.25] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-4/5 h-6 bg-slate-900/15 dark:bg-black/40 blur-xl rounded-full -mt-2 pointer-events-none"
          />
        </div>
      </div>
    </section>
  );
};

export default DeveloperSection;

