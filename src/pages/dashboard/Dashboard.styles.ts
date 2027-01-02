export const DASHBOARD_STYLES = {
  page: 'space-y-7 sm:space-y-8 pb-6 w-full',
  welcomeBanner:
    'bg-gradient-to-r from-red-600 via-rose-600 to-red-700 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 rounded-3xl p-5 sm:p-8 text-white shadow-lg shadow-red-600/15 dark:shadow-black/40 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-5 sm:gap-6 border border-red-500/30 dark:border-slate-800',
  chartCard:
    'bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border border-slate-200/90 dark:border-slate-800 shadow-xs hover:shadow-sm transition-shadow flex flex-col justify-between h-full',
  recentCard:
    'bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-4',
} as const;
