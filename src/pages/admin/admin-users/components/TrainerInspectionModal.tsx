import React from 'react';
import { BookOpen, Trash2, X } from 'lucide-react';
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { AppUser, PlayerUser } from '@/types/user';
import { ADMIN_USERS_COPY } from '../AdminUsers.constants';
import { ADMIN_USERS_STYLES } from '../AdminUsers.styles';
import { UserRegionalProgress, getUserInitials } from '../utils/userDirectoryUtils';

interface TrainerInspectionModalProps {
  user: AppUser;
  currentUserId?: string;
  regionalCompletion: UserRegionalProgress[];
  onClose: () => void;
  onDelete: (user: AppUser) => void;
}

export const TrainerInspectionModal: React.FC<TrainerInspectionModalProps> = ({
  user,
  currentUserId,
  regionalCompletion,
  onClose,
  onDelete,
}) => {
  return (
    <div className={ADMIN_USERS_STYLES.modalBackdrop}>
      <div className={ADMIN_USERS_STYLES.modalPanel}>
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black text-sm ${
                user.role === 'player'
                  ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                  : 'bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300'
              }`}
            >
              {getUserInitials(user)}
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {user.firstName} {user.lastName || ''}
              </h3>
              <span className="text-xs text-slate-400 font-mono">@{user.username}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className={ADMIN_USERS_STYLES.detailTile}>
            <span className={ADMIN_USERS_STYLES.detailLabel}>{ADMIN_USERS_COPY.modal.roleLabel}</span>
            <span className="font-bold text-slate-800 dark:text-slate-200 capitalize">{user.role}</span>
          </div>

          <div className={ADMIN_USERS_STYLES.detailTile}>
            <span className={ADMIN_USERS_STYLES.detailLabel}>{ADMIN_USERS_COPY.modal.accountIdLabel}</span>
            <span className="font-mono font-bold text-slate-800 dark:text-slate-200 truncate block">
              {user.id}
            </span>
          </div>

          <div className={ADMIN_USERS_STYLES.detailTile}>
            <span className={ADMIN_USERS_STYLES.detailLabel}>{ADMIN_USERS_COPY.modal.emailLabel}</span>
            <span className="font-medium text-slate-800 dark:text-slate-200 truncate block">
              {user.email}
            </span>
          </div>

          <div className={ADMIN_USERS_STYLES.detailTile}>
            <span className={ADMIN_USERS_STYLES.detailLabel}>{ADMIN_USERS_COPY.modal.birthdayLabel}</span>
            <span className="font-medium text-slate-800 dark:text-slate-200">{user.birthday}</span>
          </div>
        </div>

        {user.role === 'player' && (
          <div className="space-y-3 pt-1">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                <span>{ADMIN_USERS_COPY.modal.regionalHeading}</span>
              </span>
              <span className="font-mono font-bold text-purple-600 dark:text-purple-400">
                {(user as PlayerUser).unlockedPokemonIds?.length || 0}{ADMIN_USERS_COPY.modal.totalSuffix}
              </span>
            </div>
            <div className="h-52 p-3 rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={regionalCompletion}
                  margin={{ top: 8, right: 0, left: -22, bottom: 0 }}
                  barCategoryGap="28%"
                >
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 10, fill: '#64748b', fontWeight: 600 }}
                    axisLine={false}
                    tickLine={false}
                    interval={0}
                  />
                  <YAxis
                    domain={[0, 100]}
                    tickFormatter={(value) => `${value}%`}
                    tick={{ fontSize: 10, fill: '#94a3b8' }}
                    axisLine={false}
                    tickLine={false}
                    width={30}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(124, 58, 237, 0.05)' }}
                    contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }}
                    formatter={(value, _name, item) => [
                      `${value}% (${item.payload.collected}/${item.payload.total})`,
                      ADMIN_USERS_COPY.modal.completionTooltipLabel,
                    ]}
                  />
                  <Bar dataKey="percent" radius={[6, 6, 0, 0]}>
                    {regionalCompletion.map((entry) => (
                      <Cell key={entry.name} fill={entry.percent > 0 ? '#8b5cf6' : '#cbd5e1'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        <div className="pt-2 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold cursor-pointer"
          >
            {ADMIN_USERS_COPY.modal.closeButton}
          </button>

          {currentUserId !== user.id && (
            <button
              type="button"
              onClick={() => onDelete(user)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-red-200/80 dark:border-red-900/60 bg-red-50/80 dark:bg-red-950/40 hover:bg-red-100 dark:hover:bg-red-900/60 text-red-600 dark:text-red-400 text-xs font-semibold transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              {ADMIN_USERS_COPY.modal.deleteButton}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

