import React from 'react';
import { BookOpen, Gamepad2 } from 'lucide-react';
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ADMIN_DASHBOARD_COPY } from '../AdminDashboard.constants';
import { ADMIN_DASHBOARD_STYLES } from '../AdminDashboard.styles';

interface RegionalCompletionPoint {
  generation: number;
  name: string;
  total: number;
  collected: number;
  percent: number;
}

interface GameStatItem {
  id: string;
  name: string;
  enabled: boolean;
  totalPlayed: number;
  wins: number;
  winRate: number;
}

interface PlatformHealthRowProps {
  regionalCompletion: RegionalCompletionPoint[];
  regionalChartMax: number;
  gameStats: GameStatItem[];
  sessionCount: number;
}

export const PlatformHealthRow: React.FC<PlatformHealthRowProps> = ({
  regionalCompletion,
  regionalChartMax,
  gameStats,
  sessionCount,
}) => {
  return (
    <div className={ADMIN_DASHBOARD_STYLES.panelGrid}>
      <div className={`${ADMIN_DASHBOARD_STYLES.panelCard} flex flex-col`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">{ADMIN_DASHBOARD_COPY.health.regionalHeading}</h2>
          </div>
          <span className="text-xs text-slate-400 dark:text-slate-500 font-mono">
            {ADMIN_DASHBOARD_COPY.health.regionalSubtitle}
          </span>
        </div>

        <div className="flex-1 min-h-72 pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={regionalCompletion}
              margin={{ top: 8, right: 4, left: -22, bottom: 0 }}
              barCategoryGap="22%"
            >
              <XAxis
                dataKey="name"
                tickLine={false}
                axisLine={false}
                tick={{ fill: '#64748b', fontSize: 11, fontWeight: 600 }}
              />
              <YAxis
                domain={[0, regionalChartMax]}
                tickFormatter={(value) => `${value}%`}
                tickLine={false}
                axisLine={false}
                tickCount={5}
                tick={{ fill: '#94a3b8', fontSize: 10 }}
              />
              <Tooltip
                cursor={{ fill: 'rgba(99, 102, 241, 0.06)' }}
                contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }}
                formatter={(value, _name, item) => [
                  `${value}% (${item.payload.collected}/${item.payload.total})`,
                  ADMIN_DASHBOARD_COPY.health.completionTooltipLabel,
                ]}
              />
              <Bar dataKey="percent" radius={[6, 6, 0, 0]} maxBarSize={34}>
                {regionalCompletion.map((region) => (
                  <Cell key={region.generation} fill="#6366f1" />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className={ADMIN_DASHBOARD_STYLES.panelCard}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Gamepad2 className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">{ADMIN_DASHBOARD_COPY.health.minigamesHeading}</h2>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            {sessionCount}{ADMIN_DASHBOARD_COPY.health.sessionsSuffix}
          </span>
        </div>

        <div className="space-y-3 pt-1">
          {gameStats.map((game) => (
            <div
              key={game.id}
              className="p-3 rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800/80 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">{game.name}</span>
                <span
                  className={`text-[10px] font-bold ${
                    game.enabled ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'
                  }`}
                >
                  {game.enabled ? ADMIN_DASHBOARD_COPY.health.statusActive : ADMIN_DASHBOARD_COPY.health.statusOff}
                </span>
              </div>
              <div className="flex justify-between text-[10px] text-slate-500 dark:text-slate-400">
                <span>
                  {game.wins}/{game.totalPlayed}{ADMIN_DASHBOARD_COPY.health.winsSuffix}
                </span>
                <span className="font-bold">{game.winRate}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div className="h-full rounded-full bg-purple-600" style={{ width: `${game.winRate}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

