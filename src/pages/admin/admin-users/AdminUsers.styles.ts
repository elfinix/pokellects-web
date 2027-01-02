export const ADMIN_USERS_STYLES = {
  page: 'space-y-7 sm:space-y-8 pb-16 w-full',
  headerWrap: 'space-y-2 pb-1',
  heading: 'text-2xl sm:text-3xl font-black text-slate-900 dark:text-slate-100 font-display tracking-tight',
  subheading: 'text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed',
  toolbar: 'bg-white dark:bg-slate-900 rounded-2xl p-3.5 sm:p-4 border border-slate-200/90 dark:border-slate-800',
  searchWrap: 'relative group',
  searchIcon:
    'w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none group-focus-within:text-purple-500 transition-colors',
  searchInput: 'w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-50/80 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 font-medium focus:outline-hidden focus:border-purple-500 focus:ring-2 focus:ring-purple-500/10 transition-all',
  clearButton:
    'absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-950/40 cursor-pointer',
  clearIcon: 'w-3.5 h-3.5',
  resetRow: 'pt-2',
  resetButton: 'inline-flex items-center gap-1.5 text-xs font-bold text-purple-600 dark:text-purple-400 hover:text-purple-700 cursor-pointer',
  resetIcon: 'w-3.5 h-3.5',
  ledgerCard: 'bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-2xs overflow-hidden',
  ledgerHeader: 'px-5 sm:px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between',
  modalBackdrop: 'fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/60 backdrop-blur-xs',
  modalPanel: 'w-full max-w-lg max-h-[calc(100dvh-1.5rem)] overflow-y-auto bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-4 sm:p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95',
  detailTile: 'p-3 rounded-2xl bg-slate-50/70 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 space-y-0.5',
  detailLabel: 'text-[11px] text-slate-400 uppercase tracking-wider block font-semibold',
} as const;
