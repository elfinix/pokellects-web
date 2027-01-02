export const LOGIN_STYLES = {
  pageRoot:
    'min-h-screen bg-slate-50/50 dark:bg-slate-950 text-slate-900 dark:text-white flex flex-col justify-between selection:bg-rose-500 selection:text-white relative overflow-hidden font-sans',
  bgOrbTopRight:
    'absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-red-100/25 dark:bg-red-950/15 rounded-full blur-3xl pointer-events-none -z-10',
  bgOrbBottomLeft:
    'absolute bottom-1/4 left-1/4 w-[450px] h-[450px] bg-amber-100/20 dark:bg-amber-950/10 rounded-full blur-3xl pointer-events-none -z-10',
  bgOrbTopCenter:
    'absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-72 bg-gradient-to-b from-rose-200/30 via-pink-100/15 to-transparent dark:from-rose-950/20 dark:via-pink-950/10 dark:to-transparent blur-3xl pointer-events-none -z-10',
  header: 'max-w-5xl w-full mx-auto px-4 sm:px-6 pt-[max(1.5rem,env(safe-area-inset-top))] pb-2',
  headerRow: 'flex items-center justify-between',
  backButton:
    'inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors p-2 rounded-xl hover:bg-white/80 dark:hover:bg-slate-800 cursor-pointer group',
  backIcon:
    'w-4 h-4 text-slate-400 dark:text-slate-500 group-hover:text-slate-700 dark:group-hover:text-slate-300 transition-colors',
  brandWrap: 'flex items-center gap-2.5',
  brandLogo: 'shadow-xs shadow-red-200 dark:shadow-red-950',
  brandText: 'font-extrabold text-base tracking-tight text-slate-900 dark:text-white font-display',
  main: 'max-w-5xl w-full mx-auto px-4 sm:px-6 py-4 sm:py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] flex-1 flex items-center justify-center my-auto',
  grid: 'grid grid-cols-1 md:grid-cols-12 gap-6 w-full items-stretch',
  showcasePanel:
    'hidden md:col-span-6 md:flex flex-col justify-between text-center p-6 sm:p-8 rounded-3xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200/90 dark:border-slate-800 relative overflow-hidden h-full',
  showcaseBadgeWrap: 'relative z-10 flex items-center justify-center pt-1',
  showcaseBadge:
    'inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 border border-red-200/80 dark:border-red-800/60 shadow-2xs',
  showcaseFlameIcon: 'w-3.5 h-3.5 text-red-500 dark:text-red-400',
  silhouetteStage: 'relative w-60 h-60 sm:w-68 sm:h-68 flex items-center justify-center mx-auto my-6',
  silhouetteGlowBase: 'absolute inset-0 rounded-full bg-gradient-to-tr blur-3xl pointer-events-none',
  silhouetteRingOuter:
    'absolute w-52 h-52 sm:w-60 sm:h-60 rounded-full bg-gradient-to-b from-rose-50/70 via-slate-50/50 to-white/90 dark:from-slate-800/60 dark:via-slate-900/80 dark:to-slate-950 border border-slate-200/80 dark:border-slate-700/60 shadow-inner dark:shadow-[inset_0_2px_12px_rgba(0,0,0,0.6)] pointer-events-none',
  silhouetteRingDashed:
    'absolute w-48 h-48 sm:w-56 sm:h-56 rounded-full border border-dashed border-rose-200/40 dark:border-rose-500/20 pointer-events-none',
  silhouetteImgFrame: 'relative w-44 h-44 sm:w-52 sm:h-52 z-10 flex items-center justify-center',
  silhouetteImg:
    'absolute inset-0 w-full h-full object-contain select-none pointer-events-none filter brightness-0 invert-[0.2] opacity-85 dark:brightness-0 dark:invert-[0.32] dark:opacity-95 drop-shadow-[0_12px_24px_rgba(225,29,72,0.18)] dark:drop-shadow-[0_12px_28px_rgba(0,0,0,0.7)]',
  showcaseCopyWrap: 'relative z-10 space-y-1.5 pt-1',
  showcaseHeading: 'text-xl sm:text-2xl font-black text-slate-900 dark:text-white font-display tracking-tight',
  showcaseAccent: 'text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-rose-500 to-amber-500',
  showcaseSubtitle: 'text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto leading-relaxed',
  dotsRow: 'flex items-center justify-center gap-1.5 pt-3',
  dotButton:
    'h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 relative overflow-hidden cursor-pointer shadow-2xs',
  dotFill: 'w-full h-full rounded-full bg-gradient-to-r from-red-600 via-rose-500 to-red-500',
  formPanel:
    'md:col-span-6 flex flex-col gap-5 md:min-h-[560px] md:justify-between p-5 sm:p-8 rounded-3xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200/90 dark:border-slate-800 relative overflow-hidden',
  formTopBar: 'absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-rose-500 via-red-500 to-rose-400',
  formHeaderWrap: 'space-y-1 relative z-10 pt-1',
  formHeading: 'text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-display tracking-tight',
  formSubheading: 'text-xs text-slate-500 dark:text-slate-400',
  formBodyWrap: 'relative z-10 py-1 sm:py-2',
  formFooterWrap: 'relative z-10 space-y-4',
  dividerRow: 'flex items-center gap-3',
  dividerLine: 'h-px flex-1 bg-slate-200/80 dark:bg-slate-700/80',
  dividerText: 'text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500',
  guestButton:
    'w-full py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-60 disabled:cursor-not-allowed text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer',
  guestSpinner: 'w-4 h-4 animate-spin text-rose-500',
  guestIcon: 'w-4 h-4 text-slate-500 dark:text-slate-400',
  journeyCard: 'rounded-2xl border border-slate-200/80 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-800/50 px-4 py-3.5',
  journeyTitle: 'text-xs font-bold text-slate-800 dark:text-slate-100',
  journeyGrid: 'mt-2.5 grid grid-cols-3 gap-2 text-center',
  journeyItem: 'space-y-1',
  journeyIconRose: 'mx-auto h-4 w-4 text-rose-500',
  journeyIconViolet: 'mx-auto h-4 w-4 text-violet-500',
  journeyIconAmber: 'mx-auto h-4 w-4 text-amber-500',
  journeyLabel: 'block text-[10px] leading-tight text-slate-500 dark:text-slate-400',
  modeToggleWrap: 'text-center text-xs text-slate-500 dark:text-slate-400',
  modeToggleBtn: 'font-bold text-rose-600 hover:text-rose-500 cursor-pointer',
  inputBase:
    'w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200/90 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/80 text-slate-900 dark:text-white text-sm focus:outline-hidden focus:border-rose-400 focus:bg-white dark:focus:bg-slate-800 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 shadow-2xs',
} as const;
