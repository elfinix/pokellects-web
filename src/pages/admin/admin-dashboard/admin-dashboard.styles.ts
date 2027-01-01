export const ADMIN_DASHBOARD_STYLES = {
  page: 'space-y-7 sm:space-y-8 pb-16 w-full',
  headerRow: 'flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-1',
  heading: 'text-2xl sm:text-3xl font-black text-slate-900 dark:text-slate-100 font-display tracking-tight',
  subheading: 'text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl',
  headerActionBtn: 'w-full sm:w-auto justify-center px-4 py-3 sm:py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-sm shadow-purple-500/20 transition-all flex items-center gap-1.5 cursor-pointer',
  statsGrid: 'grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4',
  statCard: 'p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-3',
  statLabel: 'text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider',
  statValue: 'text-3xl font-black text-slate-900 dark:text-slate-100 font-display tracking-tight',
  statDetail: 'text-[11px] text-slate-500 dark:text-slate-400 mt-0.5',
  quickNavGrid: 'grid grid-cols-1 md:grid-cols-3 gap-4',
  quickNavCard: 'p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 transition-all text-left group cursor-pointer shadow-2xs',
  panelGrid: 'grid grid-cols-1 lg:grid-cols-2 gap-6',
  panelCard: 'p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-4',
} as const;

