export const ADMIN_CONFIG_STYLES = {
  page: 'space-y-8 pb-16 w-full',
  headerRow: 'flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-1',
  headerTitleGroup: 'space-y-2',
  heading: 'text-2xl sm:text-3xl font-black text-slate-900 dark:text-slate-100 font-display tracking-tight',
  subheading: 'text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed',
  headerActions: 'flex items-center gap-2',
  sectionCard: 'bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-4',
  resetButton: 'px-3.5 py-2 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs',
  resetIcon: 'w-3.5 h-3.5',
  saveButton: 'px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-sm shadow-purple-500/20 transition-all flex items-center gap-1.5 cursor-pointer',
  saveIcon: 'w-4 h-4',
  savedBanner:
    'p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2 animate-in fade-in',
  savedBannerIcon: 'w-4 h-4 text-emerald-600 dark:text-emerald-400',
  resetBanner:
    'p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs font-semibold flex items-center gap-2 animate-in fade-in',
  resetBannerIcon: 'w-4 h-4 text-amber-600 dark:text-amber-400',
} as const;
