export const APP_SHELL_STYLES = {
  root: 'min-h-screen bg-slate-50/60 dark:bg-[#090d16] text-slate-900 dark:text-slate-100 flex font-sans selection:bg-red-600 selection:text-white transition-colors duration-200',
  sidebar:
    'hidden md:flex flex-col justify-between bg-white dark:bg-slate-900 border-r border-slate-200/90 dark:border-slate-800/80 h-screen md:fixed md:inset-y-0 md:left-0 shrink-0 z-30 shadow-2xs select-none will-change-[width]',
  collapseButton:
    'hidden md:flex absolute -right-3 top-6 z-40 w-6 h-6 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm items-center justify-center text-slate-500 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 hover:border-red-300 dark:hover:border-red-500/50 hover:scale-110 transition-transform cursor-pointer',
  roleBadgeAdmin:
    'bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800/60',
  roleBadgeTrainer:
    'bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800/60',
  themeToggleDark:
    'bg-indigo-950/70 border-indigo-700/60 text-indigo-300 hover:bg-indigo-900/70 hover:border-indigo-500/70',
  themeToggleLight:
    'bg-amber-50 border-amber-200/90 text-amber-500 hover:bg-amber-100 hover:border-amber-300',
  settingsButtonActive: 'bg-red-100 dark:bg-red-900/60 text-red-600 dark:text-red-300',
  settingsButtonIdle:
    'text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700/80',
  bannerCardActive: 'bg-red-50/80 dark:bg-red-950/50 border-red-300 dark:border-red-700/80',
  bannerCardIdleDesktop: 'bg-white dark:bg-slate-800/80 border-slate-200/80 dark:border-slate-700/80',
  bannerCardIdleMobile: 'bg-slate-50 dark:bg-slate-800/80 border-slate-200/80 dark:border-slate-700',
  mainContent: 'flex-1 w-full px-4 pt-6 pb-8 sm:p-6 lg:p-8 max-w-7xl mx-auto',
} as const;

