export const LANDING_STYLES = {
  pageRoot:
    'min-h-screen overflow-x-clip bg-slate-50/40 dark:bg-slate-950 relative text-slate-900 dark:text-white flex flex-col selection:bg-red-600 selection:text-white',
  contentWrapper: 'relative z-10 flex flex-col min-h-screen',
  main: 'flex-1',
  sectionHeaderBadge:
    'inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-900/60 select-none',
  aboutDesktopCard:
    'absolute inset-0 w-full h-full rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-md shadow-slate-900/[0.04] dark:shadow-black/20 p-6 sm:p-8 lg:p-10 xl:p-12 flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-6 lg:gap-10 overflow-hidden',
  aboutMobileCard:
    'w-full shrink-0 snap-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-md shadow-slate-900/[0.04] dark:shadow-black/20 p-6 sm:p-7 relative overflow-hidden flex flex-col space-y-4',
  metricTileBase:
    'group relative overflow-hidden p-5 sm:p-6 rounded-2xl bg-white/85 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/80 dark:border-slate-800 shadow-2xs hover:shadow-lg transition-all duration-300 cursor-default',
} as const;
