import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Play, Trophy } from 'lucide-react';
import { ArenaGameType, GameMetadata } from '@/types/game';
import { GAME_THEMES, MINIGAMES_COPY } from '../Minigames.constants';

interface GameBriefingModalProps {
  selectedGame: GameMetadata | null;
  onClose: () => void;
  onLaunch: (gameId: ArenaGameType) => void;
}

export const GameBriefingModal: React.FC<GameBriefingModalProps> = ({
  selectedGame,
  onClose,
  onLaunch,
}) => {
  return (
    <AnimatePresence>
      {selectedGame && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-150"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.15 }}
            className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 border border-slate-200 dark:border-slate-800 space-y-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                {(() => {
                  const theme = GAME_THEMES[selectedGame.id];
                  const IconComp = theme.icon;
                  return (
                    <div className={`w-10 h-10 rounded-2xl border flex items-center justify-center shrink-0 ${theme.iconBg}`}>
                      <IconComp className="w-5 h-5" />
                    </div>
                  );
                })()}
                <div>
                  <h3 className="text-xl font-black text-slate-900 dark:text-slate-100 font-display leading-tight">
                    {selectedGame.title}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {selectedGame.tagline}
                  </p>
                </div>
              </div>

              <span
                className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full border ${GAME_THEMES[selectedGame.id].badgeBg} ${GAME_THEMES[selectedGame.id].badgeText}`}
              >
                {selectedGame.difficulty}
              </span>
            </div>

            <div className="space-y-2.5 bg-slate-50 dark:bg-slate-950/60 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800">
              <div className="text-[11px] uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500">
                {MINIGAMES_COPY.briefing.howToPlay}
              </div>
              <div className="space-y-2">
                {GAME_THEMES[selectedGame.id].rules.map((rule, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                    <span className="w-4 h-4 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{rule}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3 bg-amber-50 dark:bg-amber-950/40 rounded-2xl border border-amber-200/80 dark:border-amber-900/60 text-xs text-amber-800 dark:text-amber-300 font-medium flex items-center gap-2.5">
              <Trophy className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>{MINIGAMES_COPY.briefing.rewardBanner}</span>
            </div>

            <div className="pt-2 flex items-center justify-end gap-2 w-full">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer transition-colors"
              >
                {MINIGAMES_COPY.briefing.cancelButton}
              </button>
              {selectedGame.isAvailable && (
                <button
                  type="button"
                  onClick={() => onLaunch(selectedGame.id)}
                  className={`px-5 py-2 rounded-xl text-white text-xs font-bold flex items-center gap-2 cursor-pointer transition-all active:scale-95 ${GAME_THEMES[selectedGame.id].buttonGradient}`}
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>{MINIGAMES_COPY.briefing.launchButton}</span>
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

