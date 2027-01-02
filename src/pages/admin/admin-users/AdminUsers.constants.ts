export const ADMIN_USERS_SEARCH_PLACEHOLDER = 'Search by trainer name, username, or email...';
export const ADMIN_USERS_EMPTY_TITLE = 'No trainers found';
export const ADMIN_USERS_EMPTY_HINT = 'Try another search term.';

export const ADMIN_USERS_COPY = {
  heading: 'Registered Trainer Directory',
  subheading:
    'Inspect player progress, Pokédex completion rates, role permissions, and active trainer credential records.',
  clearSearchAria: 'Clear trainer search',
  resetSearchButton: 'Reset search',
  deleteConfirmPrefix: 'Are you sure you want to delete @',
  deleteConfirmSuffix:
    '? This will permanently cascade-delete all of their Pokédex entries, arena sessions, achievements, and settings.',
  ledger: {
    heading: 'Trainer Ledger',
    hint: 'Select a record to inspect progress',
    unlocksLabel: 'Unlocks:',
    defaultDepartment: 'Administration',
    activeSessionBadge: 'Active Session',
    inspectButton: 'Inspect',
  },
  modal: {
    roleLabel: 'Role',
    accountIdLabel: 'Account ID',
    emailLabel: 'Email Address',
    birthdayLabel: 'Birthday',
    regionalHeading: 'Regional Pokédex Completion',
    totalSuffix: ' total',
    completionTooltipLabel: 'Completion',
    closeButton: 'Close',
    deleteButton: 'Delete Trainer',
  },
} as const;
