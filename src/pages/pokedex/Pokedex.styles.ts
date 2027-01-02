export const POKEDEX_STYLES = {
  page: 'space-y-7 sm:space-y-8 pb-36 relative',
  cardGrid: 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4',
  rowList: 'flex flex-col gap-2 w-full',
  sentinel: 'h-6 w-full pointer-events-none -mt-3',
  gaugeCard:
    'relative flex w-full sm:w-auto items-center gap-3.5 sm:gap-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-2xl border border-slate-200/90 dark:border-slate-800 hover:border-red-200/80 dark:hover:border-red-800/80 transition-all duration-300 group shrink-0 self-stretch sm:self-auto overflow-hidden',
  emptyState:
    'text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-8 space-y-3',
  emptyIcon: 'w-8 h-8 text-rose-400 mx-auto',
  emptyTitle: 'text-base font-bold text-slate-900 dark:text-white',
  emptySubtitle: 'text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto',
  emptyResetBtn:
    'px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-800 text-white font-semibold text-xs cursor-pointer hover:bg-slate-800 dark:hover:bg-slate-700 transition-colors',
} as const;
