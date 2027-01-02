import { BarChart3, Sliders, Users } from 'lucide-react';
import type { WorkspaceTab } from '@/shared/components';
import type { FeatureFlags } from '@/types/game';

export interface AdminNavCardConfig {
  tab: WorkspaceTab;
  title: string;
  description: string;
  icon: typeof Users;
  cardBorderHover: string;
  iconBoxClass: string;
  arrowHoverClass: string;
  titleHoverClass: string;
}

export const ADMIN_DASHBOARD_COPY = {
  heading: 'System Control & Overview',
  loggedInPrefix: 'Logged in as ',
  liveMetricsSuffix: '. Live metrics synchronized with Convex cloud backend.',
  configureSystemButton: 'Configure System',
  stats: {
    trainersLabel: 'Trainers',
    activePlayersConnector: ' Active Players · ',
    adminSuffix: ' Admin',
    dexEntriesLabel: 'Dex Entries',
    dexEntriesDetail: 'Across all registered accounts',
    minigameBattlesLabel: 'Minigame Battles',
    winRateSuffix: '% Platform Win Rate',
    convexCloudLabel: 'Convex Cloud',
    productionCluster: 'Production Cluster',
    liveRecordsDetail: 'Live records synchronized in real-time',
  },
  health: {
    regionalHeading: 'Regional Completion',
    regionalSubtitle: 'unique species across all trainers',
    completionTooltipLabel: 'Completion',
    minigamesHeading: 'Minigames Health',
    sessionsSuffix: ' sessions',
    statusActive: 'Active',
    statusOff: 'Off',
    winsSuffix: ' wins',
  },
} as const;

export const ADMIN_NAV_CARDS: AdminNavCardConfig[] = [
  {
    tab: 'admin-users',
    title: 'User Directory & Permissions',
    description: 'Inspect player Pokédex entries, battle wins, role flags, and registration records.',
    icon: Users,
    cardBorderHover: 'hover:border-indigo-300 dark:hover:border-indigo-700/80',
    iconBoxClass: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400',
    arrowHoverClass: 'group-hover:text-indigo-600 dark:group-hover:text-indigo-400',
    titleHoverClass: 'group-hover:text-indigo-600 dark:group-hover:text-indigo-400',
  },
  {
    tab: 'admin-analytics',
    title: 'Platform Analytics',
    description: 'Generation completion curves, minigame accuracy, and discovery method metrics.',
    icon: BarChart3,
    cardBorderHover: 'hover:border-purple-300 dark:hover:border-purple-700/80',
    iconBoxClass: 'bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400',
    arrowHoverClass: 'group-hover:text-purple-600 dark:group-hover:text-purple-400',
    titleHoverClass: 'group-hover:text-purple-600 dark:group-hover:text-purple-400',
  },
  {
    tab: 'admin-config',
    title: 'Minigame & System Settings',
    description: 'Adjust minigame timers, strike thresholds, hint flags, and enabled generations.',
    icon: Sliders,
    cardBorderHover: 'hover:border-amber-300 dark:hover:border-amber-700/80',
    iconBoxClass: 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400',
    arrowHoverClass: 'group-hover:text-amber-600 dark:group-hover:text-amber-400',
    titleHoverClass: 'group-hover:text-amber-600 dark:group-hover:text-amber-400',
  },
];

export const buildAdminGameSeries = (flags: FeatureFlags) => [
  { id: 'whos_that_pokemon', name: "Who's That Pokémon?", color: 'purple', enabled: flags.enableWhosThatPokemon },
  { id: 'hangmon', name: 'Hangmon Deduction', color: 'blue', enabled: flags.enableHangmon },
  { id: 'identicry', name: 'Identicry Audio Quiz', color: 'amber', enabled: flags.enableIdenticry },
  { id: 'biologist', name: 'Biologist Field Notes', color: 'teal', enabled: true },
  { id: 'pokedle', name: 'Pokédle Matrix', color: 'slate', enabled: flags.enablePokedlePreview },
];
