import React, { useMemo, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { usePokedex } from '@/context/PokedexContext';
import { globalScrollToTop } from '@/context/SmoothScrollContext';
import { DesktopSidebar } from './DesktopSidebar';
import { MobileNav } from './MobileNav';
import { ADMIN_NAV_ITEMS, getPlayerNavItems, WorkspaceTab } from './app-shell.constants';
import { APP_SHELL_STYLES } from './app-shell.styles';

interface AppShellProps {
  activeTab: WorkspaceTab;
  onTabChange: (tab: WorkspaceTab) => void;
  onReturnToLanding?: () => void;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  activeTab,
  onTabChange,
  children,
}) => {
  const { currentUser, isAdmin, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { stats } = usePokedex();

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = useMemo(
    () => (isAdmin ? ADMIN_NAV_ITEMS : getPlayerNavItems(stats.totalUnlocked, stats.totalDexCount)),
    [isAdmin, stats.totalUnlocked, stats.totalDexCount]
  );

  const handleNavClick = (tab: WorkspaceTab) => {
    onTabChange(tab);
    setIsMobileMenuOpen(false);
    globalScrollToTop(true);
  };

  const userInitials = useMemo(() => {
    if (!currentUser) return 'TR';
    const first = currentUser.firstName?.trim().charAt(0).toUpperCase() || '';
    const last = currentUser.lastName?.trim().charAt(0).toUpperCase() || '';
    if (first && last) return `${first}${last}`;
    if (first) return first;
    return currentUser.username?.trim().slice(0, 2).toUpperCase() || 'TR';
  }, [currentUser]);

  return (
    <div
      className={APP_SHELL_STYLES.root}
      style={{ '--sidebar-width': isSidebarCollapsed ? '5rem' : '16rem' } as React.CSSProperties}
    >
      <DesktopSidebar
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed((prev) => !prev)}
        isAdmin={isAdmin}
        navItems={navItems}
        activeTab={activeTab}
        onSelectTab={handleNavClick}
        userInitials={userInitials}
        firstName={currentUser?.firstName}
        lastName={currentUser?.lastName}
        username={currentUser?.username}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onLogout={logout}
      />

      <div className="flex-1 min-w-0 flex flex-col min-h-screen">
        <MobileNav
          isOpen={isMobileMenuOpen}
          onOpen={() => setIsMobileMenuOpen(true)}
          onClose={() => setIsMobileMenuOpen(false)}
          isAdmin={isAdmin}
          navItems={navItems}
          activeTab={activeTab}
          onSelectTab={handleNavClick}
          userInitials={userInitials}
          firstName={currentUser?.firstName}
          lastName={currentUser?.lastName}
          username={currentUser?.username}
          isDark={isDark}
          onToggleTheme={toggleTheme}
          onLogout={logout}
        />

        <main className={APP_SHELL_STYLES.mainContent}>{children}</main>
      </div>
    </div>
  );
};

export default AppShell;

