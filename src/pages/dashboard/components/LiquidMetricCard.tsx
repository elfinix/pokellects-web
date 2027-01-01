import React, { useState } from 'react';
import { motion } from 'motion/react';

interface LiquidMetricCardProps {
  liquidGradient: string;
  crestColor: string;
  shadowColor: string;
  topBarGradient: string;
  className?: string;
  children: (isHovered: boolean) => React.ReactNode;
}

export const LiquidMetricCard: React.FC<LiquidMetricCardProps> = ({
  liquidGradient,
  crestColor,
  shadowColor,
  topBarGradient,
  className = '',
  children,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative min-h-[180px] overflow-hidden rounded-2xl bg-white dark:bg-slate-900 p-5 border transition-all duration-500 cursor-default select-none group isolate ${
        isHovered
          ? `border-transparent shadow-xl ${shadowColor} -translate-y-1`
          : 'border-slate-200/80 dark:border-slate-800 shadow-xs hover:border-slate-300/80 dark:hover:border-slate-700'
      } ${className}`}
      style={{
        WebkitMaskImage: '-webkit-radial-gradient(white, black)',
        transform: 'translateZ(0)',
      }}
    >
      <div
        className={`absolute top-0 inset-x-0 h-1.5 rounded-t-2xl z-20 pointer-events-none transition-all duration-300 ${
          isHovered ? `bg-gradient-to-r ${topBarGradient} opacity-100` : `bg-gradient-to-r ${topBarGradient} opacity-85`
        }`}
      />

      <motion.div
        initial={false}
        animate={{ y: isHovered ? '0%' : '102%' }}
        transition={{ type: 'spring', damping: 24, stiffness: 110, mass: 0.85 }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <div className="absolute -top-6 left-0 w-[200%] h-7 pointer-events-none overflow-visible">
          <svg
            className="absolute top-0 left-0 w-full h-full text-white/30 dark:text-slate-900 fill-current animate-liquid-wave-2"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path d="M 0,50 Q 150,90 300,50 T 600,50 Q 750,90 900,50 T 1200,50 L 1200,120 L 0,120 Z" />
          </svg>
          <svg
            className={`absolute top-1 left-0 w-full h-full ${crestColor} fill-current animate-liquid-wave-1`}
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path d="M 0,40 Q 150,0 300,40 T 600,40 Q 750,0 900,40 T 1200,40 L 1200,120 L 0,120 Z" />
          </svg>
        </div>

        <div className={`absolute inset-0 bg-gradient-to-br ${liquidGradient}`} />

        <div className="absolute inset-0 overflow-hidden opacity-30 pointer-events-none">
          <span className="absolute bottom-3 left-4 w-2 h-2 rounded-full bg-white/60 animate-ping" />
          <span className="absolute bottom-7 right-8 w-3 h-3 rounded-full bg-white/40" />
          <span className="absolute top-8 right-12 w-1.5 h-1.5 rounded-full bg-white/50" />
        </div>
      </motion.div>

      <div className="relative z-10 transition-colors duration-300 h-full flex flex-col justify-between">
        {children(isHovered)}
      </div>
    </div>
  );
};

export default LiquidMetricCard;

