export const LOGIN_STYLES = {
  pageRoot:
    'min-h-screen bg-slate-50/50 dark:bg-slate-950 text-slate-900 dark:text-white flex flex-col justify-between selection:bg-rose-500 selection:text-white relative overflow-hidden font-sans',
  showcasePanel:
    'hidden md:col-span-6 md:flex flex-col justify-between text-center p-6 sm:p-8 rounded-3xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200/90 dark:border-slate-800 relative overflow-hidden h-full',
  formPanel:
    'md:col-span-6 flex flex-col gap-8 md:gap-0 md:h-[560px] md:justify-between p-5 sm:p-8 sm:pb-8 rounded-3xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200/90 dark:border-slate-800 relative overflow-hidden',
  inputBase:
    'w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200/90 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/80 text-slate-900 dark:text-white text-sm focus:outline-hidden focus:border-rose-400 focus:bg-white dark:focus:bg-slate-800 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 shadow-2xs',
} as const;

