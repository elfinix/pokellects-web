export const IDENTICRY_STYLES = {
  focusBorder: 'focus-within:border-amber-500 focus-within:ring-2 focus-within:ring-amber-500/20',
  submitButton: 'bg-amber-500 hover:bg-amber-600 shadow-amber-500/20',
  idBadge: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50 border-amber-200/60 dark:border-amber-800/50',
  headerIcon: 'w-4 h-4 sm:w-5 sm:h-5',
  iconContainer: 'bg-amber-500 shadow-amber-500/20',
  streakChip:
    'bg-amber-50 dark:bg-amber-950/40 border-amber-200/80 dark:border-amber-800/60 text-amber-800 dark:text-amber-300',
  streakActiveIcon: 'text-amber-500 fill-amber-500 animate-pulse',
  trophyIcon: 'text-amber-500 dark:text-amber-400',
  hintsWrap: 'relative z-10 flex flex-col items-start gap-2 pt-3 pl-5 sm:pt-1 sm:pl-3',
  hintsLabel: 'text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400',
  hintsSkeletonRow: 'flex flex-wrap items-center gap-1.5 sm:gap-2',
  hintSkeleton24:
    'w-24 h-6 rounded-lg bg-slate-200/70 dark:bg-slate-800/70 animate-pulse border border-slate-200/80 dark:border-slate-700/80',
  hintSkeleton20:
    'w-20 h-6 rounded-lg bg-slate-200/70 dark:bg-slate-800/70 animate-pulse border border-slate-200/80 dark:border-slate-700/80',
  hintSkeleton16:
    'w-16 h-6 rounded-lg bg-slate-200/70 dark:bg-slate-800/70 animate-pulse border border-slate-200/80 dark:border-slate-700/80',
  hintsList: 'flex flex-wrap items-center gap-1.5 sm:gap-2',
  hintChip:
    'text-[11px] font-mono font-bold uppercase px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200',
  typeChipsGroup: 'flex items-center gap-1',
  typeChipBase: 'text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border',
  typeChipFallbackBorder: 'border-slate-200 dark:border-slate-700',
  typeChipFallbackBg: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300',
  stageCenter: 'flex-1 flex items-center justify-center relative w-full h-full min-h-[220px]',
  loaderWrap: 'flex flex-col items-center justify-center gap-2 text-amber-500 dark:text-amber-400',
  loaderIcon: 'w-8 h-8 animate-spin text-amber-500 dark:text-amber-400',
  artworkWrap: 'relative inline-flex items-center justify-center pointer-events-none select-none',
  artworkImg:
    'max-h-[200px] sm:max-h-[240px] md:max-h-[270px] w-auto object-contain transition-all duration-500 select-none pointer-events-none',
  chalkMarkWrap: 'absolute -top-3 -right-6 sm:-top-5 sm:-right-8 z-20 pointer-events-none select-none',
  audioStage: 'flex flex-col items-center justify-center gap-6',
  equalizerBox:
    'flex items-end justify-center gap-2 h-20 sm:h-24 px-6 py-2 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-2xs',
  equalizerBarBase: 'w-2 sm:w-2.5 rounded-full transition-all duration-150',
  equalizerBarActive: 'bg-amber-500 dark:bg-amber-400',
  equalizerBarIdle: 'bg-slate-200 dark:bg-slate-700',
  replayButton:
    'px-6 py-3 rounded-2xl bg-white dark:bg-slate-900 hover:bg-amber-50 dark:hover:bg-amber-950/40 border border-slate-200/90 dark:border-slate-800 hover:border-amber-300 dark:hover:border-amber-700 text-amber-700 dark:text-amber-300 font-bold text-sm sm:text-base flex items-center gap-3 cursor-pointer transition-all active:scale-95 shadow-2xs disabled:opacity-75',
  replayIconActive: 'w-5 h-5 text-amber-500 dark:text-amber-400 animate-pulse',
  replayIconIdle: 'w-5 h-5 text-amber-500 dark:text-amber-400',
  dockWrap:
    'relative z-10 w-full max-w-sm sm:max-w-xl md:max-w-2xl lg:max-w-3xl mx-auto flex flex-col items-center gap-2 mb-3 sm:mb-1 px-1 sm:px-0',
} as const;
