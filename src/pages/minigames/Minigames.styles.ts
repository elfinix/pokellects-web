export const MINIGAMES_STYLES = {
  stageContainer:
    'w-full flex flex-col justify-between h-[calc(100dvh-5.5rem)] min-h-[520px] md:h-[calc(100vh-theme(spacing.20))] md:max-h-[860px] md:min-h-[580px] select-none',
  stageCanvas:
    'flex-1 min-h-0 my-3 sm:my-4 relative rounded-3xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-200/90 dark:border-slate-800 overflow-hidden flex flex-col justify-between p-4 sm:p-8 pb-5 sm:pb-8',
  revealedDockCard:
    'w-full flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 p-3 sm:p-4 px-4 sm:px-5 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-md',
  toolbarCard:
    'bg-white dark:bg-slate-900 rounded-2xl p-2.5 sm:p-4 border border-slate-200/90 dark:border-slate-800 flex items-center justify-between gap-2 sm:gap-3 transition-all relative z-10 shadow-xs',
  pageContainer: 'space-y-7 sm:space-y-8 pb-6 relative',
  headerRow: 'flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-1',
  headerTitleGroup: 'space-y-2',
  pageTitle:
    'text-2xl sm:text-3xl font-black text-slate-900 dark:text-slate-100 font-display tracking-tight flex items-center gap-3',
  titleBadge: 'w-10 h-10 rounded-2xl bg-purple-600 flex items-center justify-center text-white shrink-0 shadow-xs',
  titleIcon: 'w-5 h-5',
  pageSubtitle: 'text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-xl leading-relaxed',
  statsGrid: 'grid grid-cols-2 w-full sm:w-auto gap-3 shrink-0 self-start sm:self-auto sm:pt-0.5',
  statCard:
    'px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 flex items-center gap-3 shadow-2xs',
  victoriesIconBox:
    'w-8 h-8 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-900/60 flex items-center justify-center text-amber-600 dark:text-amber-400',
  playedIconBox:
    'w-8 h-8 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200/80 dark:border-red-900/60 flex items-center justify-center text-red-600 dark:text-red-400',
  statIcon: 'w-4 h-4',
  statLabel: 'text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500',
  statValue: 'text-sm font-black text-slate-900 dark:text-slate-100 font-mono leading-none mt-0.5',
  searchWrapper: 'relative flex-1 min-w-0 group',
  searchIconWrap:
    'absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 dark:text-slate-500 group-focus-within:text-red-500 transition-colors',
  searchIcon: 'w-4 h-4',
  searchInput:
    'w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-50/80 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 font-medium focus:outline-hidden focus:border-red-500/80 focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-red-500/10 transition-all',
  clearButton:
    'absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer',
  clearIcon: 'w-3.5 h-3.5',
  viewToggleGroup: 'flex items-center gap-1.5 sm:gap-2 justify-end shrink-0',
  viewToggleButtonBase:
    'w-10 sm:w-auto h-10 flex items-center justify-center gap-2 sm:px-3.5 rounded-xl border transition-all duration-150 cursor-pointer select-none text-xs font-bold',
  viewToggleButtonActive:
    'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100',
  viewToggleButtonInactive:
    'bg-slate-50/80 dark:bg-slate-950/60 hover:bg-slate-100 dark:hover:bg-slate-800 border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-400',
  viewToggleIcon: 'w-3.5 h-3.5 text-slate-500 dark:text-slate-400',
  viewToggleLabel: 'hidden sm:inline',
  emptyCard:
    'text-center py-14 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-8 space-y-3',
  emptyIcon: 'w-8 h-8 text-slate-400 dark:text-slate-600 mx-auto',
  emptyTitle: 'text-base font-bold text-slate-900 dark:text-slate-100',
  emptySubtitle: 'text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto',
  emptyButton:
    'px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-semibold text-xs cursor-pointer hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors',
} as const;
