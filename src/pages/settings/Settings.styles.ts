export const SETTINGS_STYLES = {
  page: 'space-y-7 sm:space-y-8 pb-6 w-full',
  headerWrap: 'space-y-2 pb-1',
  heading: 'text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-display tracking-tight flex items-center gap-3',
  headingBadge: 'w-10 h-10 rounded-2xl bg-slate-800 dark:bg-slate-700 flex items-center justify-center text-white shadow-xs shrink-0',
  headingIcon: 'w-5 h-5',
  subheading: 'text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-3xl leading-relaxed',
  card: 'bg-white dark:bg-slate-900 rounded-3xl p-4 sm:p-7 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-5 sm:space-y-6',
  sectionHeading: 'text-base font-bold text-slate-900 dark:text-white flex items-center gap-2',
  sectionIcon: 'w-4 h-4 text-blue-600 dark:text-blue-400',
  sectionSubheading: 'text-xs text-slate-500 dark:text-slate-400 mt-0.5',
  row: 'flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50/80 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60',
  switchRow:
    'flex items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50/80 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60',
  rowTextWrap: 'space-y-0.5',
  rowTitle: 'text-xs font-bold text-slate-900 dark:text-white block',
  rowDesc: 'text-[11px] text-slate-500 dark:text-slate-400 block',
  segmentedGroup:
    'flex w-full sm:w-auto items-center gap-1.5 p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xs shrink-0',
  segmentedButtonBase:
    'flex flex-1 sm:flex-none justify-center items-center gap-1.5 px-3 py-2 sm:py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer',
  segmentedActiveRed: 'bg-red-600 text-white shadow-xs',
  segmentedActiveAmber: 'bg-amber-500 dark:bg-amber-600 text-white shadow-xs',
  segmentedActiveDark: 'bg-slate-800 dark:bg-slate-700 text-white shadow-xs',
  segmentedIdle:
    'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800',
  optionIcon: 'w-3.5 h-3.5',
  toggleTrackBase:
    'relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none',
  toggleTrackOn: 'bg-red-600',
  toggleTrackOff: 'bg-slate-300 dark:bg-slate-700',
  toggleKnobBase:
    'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out',
  toggleKnobOn: 'translate-x-5',
  toggleKnobOff: 'translate-x-0',
  footerRow:
    'pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3',
  toastBase: 'text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 transition-opacity',
  toastVisible: 'opacity-100',
  toastHidden: 'opacity-0',
  actionIcon: 'w-4 h-4',
  saveButton:
    'w-full sm:w-auto justify-center px-5 py-3 sm:py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-all shadow-xs flex items-center gap-2 cursor-pointer active:scale-95 sm:ml-auto',
} as const;
