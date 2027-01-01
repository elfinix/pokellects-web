import {
  LayoutDashboard,
  BookOpen,
  Gamepad2,
  BarChart3,
  Trophy,
  Settings,
  Sliders,
  Users,
  type LucideIcon,
} from 'lucide-react';

export type WorkspaceTab =
  | 'dashboard'
  | 'pokedex'
  | 'arena'
  | 'reports'
  | 'achievements'
  | 'settings'
  | 'profile'
  | 'admin-dashboard'
  | 'admin-users'
  | 'admin-analytics'
  | 'admin-config';

export interface ShellNavItem {
  id: WorkspaceTab;
  label: string;
  icon: LucideIcon;
  badge?: string;
}

export function getPlayerNavItems(totalUnlocked: number, totalDexCount: number): ShellNavItem[] {
  return [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    {
      id: 'pokedex',
      label: 'Pokédex',
      icon: BookOpen,
      badge: `${totalUnlocked}/${totalDexCount}`,
    },
    { id: 'arena', label: 'Minigames', icon: Gamepad2 },
    { id: 'reports', label: 'Analytics', icon: BarChart3 },
    { id: 'achievements', label: 'Achievements', icon: Trophy },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];
}

export const ADMIN_NAV_ITEMS: ShellNavItem[] = [
  { id: 'admin-dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'admin-users', label: 'Users', icon: Users },
  { id: 'admin-analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'admin-config', label: 'Settings', icon: Sliders },
];

