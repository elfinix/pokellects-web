import React from 'react';
import { ArrowUpRight, Users } from 'lucide-react';
import { AdminUser, AppUser, PlayerUser } from '@/types/user';
import { ADMIN_USERS_COPY, ADMIN_USERS_EMPTY_HINT, ADMIN_USERS_EMPTY_TITLE } from '../AdminUsers.constants';
import { ADMIN_USERS_STYLES } from '../AdminUsers.styles';
import { getUserInitials } from '../utils/userDirectoryUtils';

interface TrainerLedgerTableProps {
  users: AppUser[];
  currentUserId?: string;
  onSelectUser: (user: AppUser) => void;
}

export const TrainerLedgerTable: React.FC<TrainerLedgerTableProps> = ({
  users,
  currentUserId,
  onSelectUser,
}) => {
  return (
    <div className={ADMIN_USERS_STYLES.ledgerCard}>
      <div className={ADMIN_USERS_STYLES.ledgerHeader}>
        <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
          {ADMIN_USERS_COPY.ledger.heading}{' '}
          <span className="font-mono text-xs font-semibold text-slate-400 dark:text-slate-500">
            · {users.length}
          </span>
        </h2>
        <span className="hidden sm:inline text-[11px] font-mono text-slate-400 dark:text-slate-500">
          {ADMIN_USERS_COPY.ledger.hint}
        </span>
      </div>

      <div className="divide-y divide-slate-100 dark:divide-slate-800 px-4 sm:px-6">
        {users.map((user) => {
          const isActive = currentUserId === user.id;
          const isPlayer = user.role === 'player';
          const unlocks = isPlayer ? (user as PlayerUser).unlockedPokemonIds?.length || 0 : 0;

          return (
            <div
              key={user.id}
              className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black text-xs shrink-0 ${
                    isPlayer
                      ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                      : 'bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300'
                  }`}
                >
                  {getUserInitials(user)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectUser(user)}
                      className="text-sm font-bold text-slate-900 dark:text-slate-100 hover:text-purple-600 dark:hover:text-purple-400 transition-colors text-left cursor-pointer"
                    >
                      {user.firstName} {user.lastName || ''}
                    </button>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                        user.role === 'admin'
                          ? 'bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border-purple-200/80 dark:border-purple-800'
                          : 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-200/80 dark:border-indigo-800'
                      }`}
                    >
                      {user.role}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400 dark:text-slate-500 font-mono">
                    @{user.username} • {user.email}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between w-full sm:w-auto gap-3 self-auto sm:self-center border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100 dark:border-slate-800">
                {isPlayer ? (
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                    {ADMIN_USERS_COPY.ledger.unlocksLabel}{' '}
                    <span className="font-bold text-slate-800 dark:text-slate-200">{unlocks}</span>
                  </span>
                ) : (
                  <span className="text-xs text-purple-600 dark:text-purple-400 font-medium">
                    {(user as AdminUser).department || ADMIN_USERS_COPY.ledger.defaultDepartment}
                  </span>
                )}

                {isActive ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200/80 dark:border-emerald-800">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    {ADMIN_USERS_COPY.ledger.activeSessionBadge}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onSelectUser(user)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-purple-50 dark:hover:bg-purple-950/30 hover:border-purple-200 dark:hover:border-purple-800 text-slate-600 dark:text-slate-300 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {ADMIN_USERS_COPY.ledger.inspectButton} <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {users.length === 0 && (
          <div className="py-14 text-center">
            <Users className="w-7 h-7 mx-auto mb-3 text-slate-300 dark:text-slate-600" />
            <p className="text-sm font-bold text-slate-700 dark:text-slate-300">{ADMIN_USERS_EMPTY_TITLE}</p>
            <p className="mt-1 text-xs text-slate-400">{ADMIN_USERS_EMPTY_HINT}</p>
          </div>
        )}
      </div>
    </div>
  );
};

