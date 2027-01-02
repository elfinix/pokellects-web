import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChalkRegisteredStamp } from '@/shared/components';
import { MINIGAMES_STYLES } from '../Minigames.styles';

interface GameStageShellProps {
  showStamp: boolean;
  isNewlyUnlocked: boolean;
  children: React.ReactNode;
}

export const GameStageShell: React.FC<GameStageShellProps> = ({
  showStamp,
  isNewlyUnlocked,
  children,
}) => {
  return (
    <div className={MINIGAMES_STYLES.stageCanvas}>
      <div
        className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-20"
        style={{
          backgroundImage: 'radial-gradient(circle, #94a3b8 0.8px, transparent 0.8px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="absolute top-3.5 left-3.5 w-3.5 h-3.5 border-t-2 border-l-2 border-slate-300 dark:border-slate-700 rounded-tl-sm pointer-events-none" />
      <div className="absolute top-3.5 right-3.5 w-3.5 h-3.5 border-t-2 border-r-2 border-slate-300 dark:border-slate-700 rounded-tr-sm pointer-events-none" />
      <div className="absolute bottom-3.5 left-3.5 w-3.5 h-3.5 border-b-2 border-l-2 border-slate-300 dark:border-slate-700 rounded-bl-sm pointer-events-none" />
      <div className="absolute bottom-3.5 right-3.5 w-3.5 h-3.5 border-b-2 border-r-2 border-slate-300 dark:border-slate-700 rounded-br-sm pointer-events-none" />

      <AnimatePresence>
        {showStamp && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute top-6 right-6 sm:top-8 sm:right-8 z-20 pointer-events-none select-none"
          >
            <ChalkRegisteredStamp isNew={isNewlyUnlocked} />
          </motion.div>
        )}
      </AnimatePresence>

      {children}
    </div>
  );
};

