import React from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { PEEKING_SQUAD } from '../Landing.constants';

interface PeekingSquadProps {
  isActive: boolean;
}

export const PeekingSquad: React.FC<PeekingSquadProps> = ({ isActive }) => {
  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isActive && (
        <div className="fixed inset-0 pointer-events-none z-[99999] overflow-hidden select-none">
          {PEEKING_SQUAD.map((mon, index) => (
            <motion.div
              key={mon.id}
              className={mon.className}
              initial={mon.initial}
              animate={mon.animate}
              exit={mon.exit}
              transition={{ type: 'spring', stiffness: 320, damping: 22, delay: index * 0.03 }}
            >
              <div className="w-full h-full" style={mon.flipX ? { transform: 'scaleX(-1)' } : undefined}>
                <motion.img
                  src={mon.spriteUrl}
                  alt={mon.name}
                  className="w-full h-full object-contain filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.25)]"
                  animate={{ y: [0, -5, 0], rotate: [0, index % 2 === 0 ? 1.5 : -1.5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.8 + index * 0.2, ease: 'easeInOut' }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default PeekingSquad;

