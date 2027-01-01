import React, { useMemo, useState } from 'react';
import { RotateCcw, Search, X } from 'lucide-react';
import { useMutation } from 'convex/react';
import { api } from '../../../../convex/_generated/api';
import { useAuth } from '@/context/AuthContext';
import { useDatabaseVersion } from '@/hooks/useDatabaseVersion';
import storageService from '@/services/storageService';
import { AppUser } from '@/types/user';
import { ADMIN_USERS_SEARCH_PLACEHOLDER } from './admin-users.constants';
import { ADMIN_USERS_STYLES } from './admin-users.styles';
import { buildUserRegionalCompletion, filterUsersByQuery } from './utils/userDirectoryUtils';
import { TrainerLedgerTable } from './components/TrainerLedgerTable';
import { TrainerInspectionModal } from './components/TrainerInspectionModal';

export const AdminUsersPage: React.FC = () => {
  const { availableUsers, currentUser } = useAuth();
  useDatabaseVersion();
  const [search, setSearch] = useState('');
  const [selectedUser, setSelectedUser] = useState<AppUser | null>(null);
  const deleteConvexUser = useMutation(api.users.deleteUser);

  const handleDeleteUser = async (user: AppUser) => {
    if (
      !window.confirm(
        `Are you sure you want to delete @${user.username}? This will permanently cascade-delete all of their Pokédex entries, arena sessions, achievements, and settings.`,
      )
    ) {
      return;
    }

    try {
      storageService.deleteUser(user.id);
      try {
        await deleteConvexUser({ userId: user.id as never });
      } catch (err) {
        console.warn('Convex user deletion notice:', err);
      }
      setSelectedUser(null);
    } catch (err) {
      console.error('Failed to delete user:', err);
    }
  };

  const filteredUsers = useMemo(
    () => filterUsersByQuery(availableUsers, search),
    [availableUsers, search],
  );

  const selectedUserRegionalCompletion = useMemo(
    () => buildUserRegionalCompletion(selectedUser),
    [selectedUser],
  );

  return (
    <div className={ADMIN_USERS_STYLES.page}>
      <div className={ADMIN_USERS_STYLES.headerWrap}>
        <h1 className={ADMIN_USERS_STYLES.heading}>Registered Trainer Directory</h1>
        <p className={ADMIN_USERS_STYLES.subheading}>
          Inspect player progress, Pokédex completion rates, role permissions, and active trainer credential records.
        </p>
      </div>

      <div className={ADMIN_USERS_STYLES.toolbar}>
        <div className="relative group">
          <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none group-focus-within:text-purple-500 transition-colors" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={ADMIN_USERS_SEARCH_PLACEHOLDER}
            className={ADMIN_USERS_STYLES.searchInput}
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-950/40 cursor-pointer"
              aria-label="Clear trainer search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {search && (
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setSearch('')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-600 dark:text-purple-400 hover:text-purple-700 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset search
            </button>
          </div>
        )}
      </div>

      <TrainerLedgerTable
        users={filteredUsers}
        currentUserId={currentUser?.id}
        onSelectUser={setSelectedUser}
      />

      {selectedUser && (
        <TrainerInspectionModal
          user={selectedUser}
          currentUserId={currentUser?.id}
          regionalCompletion={selectedUserRegionalCompletion}
          onClose={() => setSelectedUser(null)}
          onDelete={handleDeleteUser}
        />
      )}
    </div>
  );
};

export default AdminUsersPage;

