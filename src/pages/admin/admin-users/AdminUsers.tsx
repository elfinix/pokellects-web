import React, { useMemo, useState } from 'react';
import { RotateCcw, Search, X } from 'lucide-react';
import { useMutation } from 'convex/react';
import { api } from '../../../../convex/_generated/api';
import { useAuth } from '@/context/AuthContext';
import { useDatabaseVersion } from '@/hooks/useDatabaseVersion';
import storageService from '@/services/storageService';
import { AppUser } from '@/types/user';
import { ADMIN_USERS_COPY, ADMIN_USERS_SEARCH_PLACEHOLDER } from './AdminUsers.constants';
import { ADMIN_USERS_STYLES } from './AdminUsers.styles';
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
        `${ADMIN_USERS_COPY.deleteConfirmPrefix}${user.username}${ADMIN_USERS_COPY.deleteConfirmSuffix}`,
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
        <h1 className={ADMIN_USERS_STYLES.heading}>{ADMIN_USERS_COPY.heading}</h1>
        <p className={ADMIN_USERS_STYLES.subheading}>{ADMIN_USERS_COPY.subheading}</p>
      </div>

      <div className={ADMIN_USERS_STYLES.toolbar}>
        <div className={ADMIN_USERS_STYLES.searchWrap}>
          <Search className={ADMIN_USERS_STYLES.searchIcon} />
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
              className={ADMIN_USERS_STYLES.clearButton}
              aria-label={ADMIN_USERS_COPY.clearSearchAria}
            >
              <X className={ADMIN_USERS_STYLES.clearIcon} />
            </button>
          )}
        </div>

        {search && (
          <div className={ADMIN_USERS_STYLES.resetRow}>
            <button
              type="button"
              onClick={() => setSearch('')}
              className={ADMIN_USERS_STYLES.resetButton}
            >
              <RotateCcw className={ADMIN_USERS_STYLES.resetIcon} />
              {ADMIN_USERS_COPY.resetSearchButton}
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
