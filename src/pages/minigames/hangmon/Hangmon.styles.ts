export const HANGMON_STYLES = {
  idBadge: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50 border-blue-200/60 dark:border-blue-800/50',
  nextButton: 'bg-blue-600 hover:bg-blue-700',
  keyIdle:
    'bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-blue-400 dark:hover:border-blue-500',
  keyCorrect: 'bg-blue-600 border-blue-700 text-white font-black cursor-default',
  keyWrong:
    'bg-slate-100 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-300 dark:text-slate-600 opacity-40 line-through cursor-default',
  headerIcon: 'w-4 h-4 sm:w-5 sm:h-5',
  iconContainer: 'bg-blue-600 shadow-xs',
  streakChip:
    'bg-blue-50 dark:bg-blue-950/40 border-blue-200/80 dark:border-blue-900/60 text-blue-800 dark:text-blue-300',
  streakActiveIcon: 'text-blue-600 fill-blue-600 animate-pulse',
  trophyIcon: 'text-blue-600',
  topBar: 'relative z-10 flex flex-col items-start gap-2 pt-3 pl-5 sm:pt-1 sm:pl-3',
  chancesRow: 'flex items-center gap-2',
  chancesLabel: 'text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400',
  heartsRow: 'flex items-center gap-1.5',
  heartBadgeBase: 'w-5 h-5 rounded-full border flex items-center justify-center transition-all',
  heartBadgeLost:
    'bg-rose-100 dark:bg-rose-950/40 border-rose-300 dark:border-rose-900/60 text-rose-500 dark:text-rose-400 scale-90',
  heartBadgeActive: 'bg-blue-600 border-blue-700 text-white',
  heartIconLost: 'w-3 h-3',
  heartIconActive: 'w-3 h-3 fill-white',
  hintsSkeletonRow: 'flex items-center gap-2',
  hintSkeletonShort:
    'w-14 h-6 rounded-lg bg-slate-200/70 dark:bg-slate-800/70 animate-pulse border border-slate-200/80 dark:border-slate-700',
  hintSkeletonLong:
    'w-32 h-6 rounded-lg bg-slate-200/70 dark:bg-slate-800/70 animate-pulse border border-slate-200/80 dark:border-slate-700',
  hintsRow: 'flex items-center gap-2',
  hintChip:
    'text-[11px] font-mono font-bold uppercase px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300',
  stageCenter: 'flex-1 flex items-center justify-center relative w-full h-full min-h-[220px]',
  loaderWrap: 'flex flex-col items-center justify-center gap-2 text-blue-600',
  loaderIcon: 'w-8 h-8 animate-spin text-blue-600',
  artworkWrap: 'relative inline-flex items-center justify-center pointer-events-none select-none',
  artworkImg: 'max-h-[190px] sm:max-h-[220px] md:max-h-[250px] w-auto object-contain transition-all duration-500 select-none pointer-events-none',
  chalkMarkWrap: 'absolute -top-3 -right-6 sm:-top-5 sm:-right-8 z-20 pointer-events-none select-none',
  lossCenter: 'flex flex-col items-center justify-center gap-3 text-center',
  lossIconBox:
    'w-16 h-16 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 flex items-center justify-center text-rose-500 shadow-2xs',
  lossIcon: 'w-8 h-8 text-rose-500',
  lossTextWrap: 'space-y-1',
  lossTitle: 'text-base font-bold text-slate-800 dark:text-slate-200',
  lossSubtitle: 'text-xs text-slate-500 dark:text-slate-400 font-medium max-w-xs',
  wordRow: 'flex flex-wrap items-center justify-center gap-1 sm:gap-2 max-w-full px-2 py-1',
  wordSpace: 'w-2.5 sm:w-4 h-8 sm:h-11 shrink-0',
  wordPunctuation:
    'w-3 sm:w-4 h-8 sm:h-11 flex items-center justify-center font-mono font-black text-base sm:text-xl text-slate-600 dark:text-slate-300 shrink-0',
  letterTileBase:
    'rounded-lg sm:rounded-xl border flex items-center justify-center font-mono font-black transition-all shrink-0',
  letterTileSm: 'w-6 h-8 sm:w-8 sm:h-10 text-sm sm:text-lg',
  letterTileMd: 'w-7 h-9 sm:w-9 sm:h-11 text-base sm:text-xl',
  letterTileLg: 'w-8 h-10 sm:w-10 sm:h-12 text-lg sm:text-2xl',
  letterTileGuessed:
    'bg-white dark:bg-slate-800 border-blue-500 text-blue-900 dark:text-blue-300 ring-2 ring-blue-500/20 shadow-2xs',
  letterTileHidden:
    'bg-white/80 dark:bg-slate-800/50 border-slate-300 dark:border-slate-600 text-transparent border-dashed',
  dockWrap: 'relative z-10 w-full max-w-sm sm:max-w-xl mx-auto flex flex-col items-center gap-2 mb-3 sm:mb-1 px-1 sm:px-0',
  keyboardDock: 'w-full space-y-2',
  keyboardFooter: 'w-full flex items-center justify-between gap-2 px-2 text-xs',
  keyboardHint: 'text-slate-400 dark:text-slate-500 text-[11px] truncate',
  skipButton:
    'shrink-0 px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 font-semibold text-xs flex items-center gap-1.5 cursor-pointer transition-colors active:scale-95 disabled:opacity-50',
  skipIcon: 'w-3.5 h-3.5',
  lossDockLeft: 'flex items-center justify-center sm:justify-start gap-2 text-slate-600 dark:text-slate-300 w-full sm:w-auto',
  lossDockIcon: 'w-4 h-4 text-rose-500 shrink-0',
  lossDockText: 'text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200',
  tryNextButton:
    'w-full sm:w-auto justify-center px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-all active:scale-95 shadow-xs',
  tryNextIcon: 'w-4 h-4',
} as const;
