export const MINIGAMES_STYLES = {
  stageContainer:
    'w-full flex flex-col justify-between h-[calc(100dvh-5.5rem)] min-h-[520px] md:h-[calc(100vh-theme(spacing.20))] md:max-h-[860px] md:min-h-[580px] select-none',
  stageCanvas:
    'flex-1 min-h-0 my-3 sm:my-4 relative rounded-3xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-200/90 dark:border-slate-800 overflow-hidden flex flex-col justify-between p-4 sm:p-8 pb-5 sm:pb-8',
  revealedDockCard:
    'w-full flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 p-3 sm:p-4 px-4 sm:px-5 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-md',
  toolbarCard:
    'bg-white dark:bg-slate-900 rounded-2xl p-2.5 sm:p-4 border border-slate-200/90 dark:border-slate-800 flex items-center justify-between gap-2 sm:gap-3 transition-all relative z-10 shadow-xs',
} as const;

