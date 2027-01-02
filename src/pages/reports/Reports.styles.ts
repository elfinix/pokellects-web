import type { CSSProperties } from 'react';

export const REPORTS_STYLES = {
  page: 'space-y-7 sm:space-y-8 pb-6 w-full',
  headerWrap: 'space-y-2 pb-1',
  heading: 'text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-display tracking-tight flex items-center gap-3',
  headingBadge: 'w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center text-white shrink-0 shadow-xs shadow-blue-500/20',
  headingIcon: 'w-5 h-5',
  subheading: 'text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-3xl leading-relaxed',
  kpiGrid: 'grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4',
  kpiCard: 'p-4 sm:p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-3',
  kpiLabel: 'text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider',
  kpiValue: 'text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-display',
  kpiSubtext: 'text-xs text-slate-500 dark:text-slate-400 block mt-0.5',
  rowGrid: 'grid grid-cols-1 lg:grid-cols-12 gap-6',
  chartCardHalf: 'lg:col-span-6 bg-white dark:bg-slate-900 rounded-3xl p-4 sm:p-7 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-4 flex flex-col justify-between',
  chartCardFull: 'bg-white dark:bg-slate-900 rounded-3xl p-4 sm:p-7 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-4',
  chartTitle: 'text-base font-bold text-slate-900 dark:text-white flex items-center gap-2',
  chartSubtitle: 'text-xs text-slate-400 dark:text-slate-500 mt-0.5',
  chartViewport: 'h-56 sm:h-72 w-full flex items-center justify-center',
  chartViewportPadded: 'h-56 sm:h-72 w-full pt-2',
  chartFooterRow: 'flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400',
  emptyPrompt: 'text-xs text-slate-400 dark:text-slate-500 italic',
} as const;

export const getChartTooltipStyle = (isDark: boolean): CSSProperties => ({
  backgroundColor: isDark ? '#0f172a' : '#ffffff',
  border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`,
  borderRadius: '12px',
  boxShadow: isDark ? '0 12px 28px rgba(0, 0, 0, 0.35)' : '0 10px 24px rgba(15, 23, 42, 0.12)',
  color: isDark ? '#e2e8f0' : '#334155',
  padding: '10px 12px',
});

export const getChartTooltipTextStyle = (isDark: boolean): CSSProperties => ({
  color: isDark ? '#e2e8f0' : '#334155',
  fontSize: 12,
  fontWeight: 600,
});
