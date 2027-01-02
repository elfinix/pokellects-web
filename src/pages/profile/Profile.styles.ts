export const PROFILE_STYLES = {
  page: 'space-y-7 sm:space-y-8 pb-6 w-full',
  headerWrap: 'space-y-2 pb-1',
  heading: 'text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-display tracking-tight flex items-center gap-3',
  headingBadge: 'w-10 h-10 rounded-2xl bg-red-600 flex items-center justify-center text-white shadow-xs shrink-0',
  headingIcon: 'w-5 h-5',
  subheading: 'text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-3xl leading-relaxed',
  idCard:
    'relative overflow-hidden rounded-3xl bg-white dark:bg-slate-900 p-4 sm:p-8 text-slate-900 dark:text-white shadow-sm dark:shadow-xl border border-slate-200/90 dark:border-slate-800',
  statTile:
    'p-3.5 rounded-2xl bg-slate-50/90 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/60',
  sectionCard:
    'bg-white dark:bg-slate-900 rounded-3xl p-4 sm:p-7 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-5',
  regionTile:
    'relative overflow-hidden p-4 pl-4.5 sm:pl-5 rounded-2xl bg-slate-50/70 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 shadow-2xs hover:shadow-xs transition-all space-y-3 group isolate',
  input:
    'w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-hidden focus:border-red-500 focus:bg-white dark:focus:bg-slate-800 transition-all font-medium',
  select:
    'w-full pl-3.5 pr-10 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-hidden focus:border-red-500 focus:bg-white dark:focus:bg-slate-800 transition-all font-medium cursor-pointer appearance-none',
} as const;
