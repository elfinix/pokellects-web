import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BarChart3, PieChart as PieChartIcon } from 'lucide-react';
import { DASHBOARD_COPY } from '../Dashboard.constants';
import { DASHBOARD_STYLES } from '../Dashboard.styles';

const CustomGenTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload || !payload.length) return null;
  const registered = payload.find((p: any) => p.dataKey === 'unlocked')?.value || 0;
  const undiscovered = payload.find((p: any) => p.dataKey === 'undiscovered')?.value || 0;
  const total = registered + undiscovered;
  const percent = total > 0 ? Math.round((registered / total) * 100) : 0;

  return (
    <div className="bg-slate-900 dark:bg-slate-950 text-white p-3 rounded-2xl shadow-xl border border-slate-800 dark:border-slate-700 text-xs space-y-2 min-w-[150px] pointer-events-none">
      <div className="font-bold text-slate-100 flex items-center justify-between border-b border-slate-800/80 dark:border-slate-700/80 pb-1.5">
        <span>{label}</span>
        <span className="text-[10px] font-mono font-bold text-red-400 bg-red-950/60 px-1.5 py-0.5 rounded border border-red-800/40">
          {percent}%
        </span>
      </div>
      <div className="flex items-center justify-between gap-3 text-slate-300">
        <span className="flex items-center gap-1.5 font-medium">
          <span className="w-2 h-2 rounded-full bg-red-500 shrink-0" />
          <span>{DASHBOARD_COPY.charts.registeredLabel}</span>
        </span>
        <span className="font-mono font-bold text-white text-sm">{registered}</span>
      </div>
      <div className="flex items-center justify-between gap-3 text-slate-400">
        <span className="flex items-center gap-1.5 font-medium">
          <span className="w-2 h-2 rounded-full bg-slate-500 shrink-0" />
          <span>{DASHBOARD_COPY.charts.undiscoveredLabel}</span>
        </span>
        <span className="font-mono font-bold text-slate-300 text-sm">{undiscovered}</span>
      </div>
    </div>
  );
};

const CustomTypeTooltip = ({ active, payload }: any) => {
  if (!active || !payload || !payload.length) return null;
  const data = payload[0];
  return (
    <div className="bg-slate-900 dark:bg-slate-950 text-white px-3.5 py-2.5 rounded-2xl shadow-xl border border-slate-800 dark:border-slate-700 text-xs flex items-center gap-3 pointer-events-none">
      <span className="w-3 h-3 rounded-full shrink-0 shadow-xs" style={{ backgroundColor: data.payload.color }} />
      <span className="font-bold text-slate-100">{data.name}</span>
      <span className="font-mono font-bold text-red-400 ml-auto text-sm">{data.value}</span>
    </div>
  );
};

interface DashboardChartsProps {
  isDark: boolean;
  genData: { name: string; unlocked: number; undiscovered: number; total: number }[];
  typePieData: { name: string; value: number; color: string }[];
}

export const DashboardCharts: React.FC<DashboardChartsProps> = ({
  isDark,
  genData,
  typePieData,
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className={`lg:col-span-8 ${DASHBOARD_STYLES.chartCard}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-red-600 dark:text-red-400" />
              <span>{DASHBOARD_COPY.charts.genTitle}</span>
            </h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
              {DASHBOARD_COPY.charts.genSubtitle}
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs font-semibold shrink-0">
            <span className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
              <span className="w-2.5 h-2.5 rounded-full bg-red-600" />
              <span>{DASHBOARD_COPY.charts.registeredLabel}</span>
            </span>
            <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
              <span>{DASHBOARD_COPY.charts.undiscoveredLabel}</span>
            </span>
          </div>
        </div>

        <div className="h-64 sm:h-72 w-full pt-4 flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={genData} margin={{ top: 15, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? '#1e293b' : '#f1f5f9'} />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: isDark ? '#94a3b8' : '#64748b' }}
                axisLine={{ stroke: isDark ? '#334155' : '#e2e8f0' }}
                tickLine={false}
              />
              <YAxis tick={{ fontSize: 11, fill: isDark ? '#94a3b8' : '#64748b' }} axisLine={false} tickLine={false} />
              <Tooltip
                content={<CustomGenTooltip />}
                cursor={{ fill: isDark ? 'rgba(51, 65, 85, 0.3)' : 'rgba(241, 245, 249, 0.6)' }}
                isAnimationActive={false}
                offset={12}
                wrapperStyle={{ outline: 'none', zIndex: 50, pointerEvents: 'none' }}
              />
              <Bar dataKey="unlocked" name={DASHBOARD_COPY.charts.registeredLabel} fill="#dc2626" radius={[4, 4, 0, 0]} stackId="a" animationBegin={0} animationDuration={600} animationEasing="ease-out" />
              <Bar dataKey="undiscovered" name={DASHBOARD_COPY.charts.undiscoveredLabel} fill={isDark ? '#334155' : '#e2e8f0'} radius={[4, 4, 0, 0]} stackId="a" animationBegin={0} animationDuration={600} animationEasing="ease-out" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className={`lg:col-span-4 ${DASHBOARD_STYLES.chartCard}`}>
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <PieChartIcon className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            <span>{DASHBOARD_COPY.charts.typeTitle}</span>
          </h3>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
            {DASHBOARD_COPY.charts.typeSubtitle}
          </p>
        </div>

        <div className="h-48 sm:h-56 w-full flex items-center justify-center my-auto py-2">
          {typePieData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={typePieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                  animationBegin={0}
                  animationDuration={600}
                  animationEasing="ease-out"
                >
                  {typePieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  content={<CustomTypeTooltip />}
                  isAnimationActive={false}
                  offset={12}
                  wrapperStyle={{ outline: 'none', zIndex: 50, pointerEvents: 'none' }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-xs text-slate-400 dark:text-slate-500 italic">
              {DASHBOARD_COPY.charts.typeEmpty}
            </div>
          )}
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 mt-auto">
          <div className="flex flex-wrap gap-1.5 text-xs">
            {typePieData.slice(0, 5).map((item) => (
              <div
                key={item.name}
                className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 px-2 py-1 rounded-lg"
              >
                <span className="w-2 h-2 rounded-full shrink-0 shadow-2xs" style={{ backgroundColor: item.color }} />
                <span className="font-semibold text-slate-700 dark:text-slate-300 text-[10px]">{item.name}</span>
                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono font-medium">({item.value})</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

