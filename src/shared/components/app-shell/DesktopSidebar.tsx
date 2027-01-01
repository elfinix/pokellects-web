import React from 'react';
import { ChevronLeft, LogOut, Shield } from 'lucide-react';
import { PokellectsLogo } from '../PokellectsLogo';
import { TrainerAvatar } from '../TrainerAvatar';
import { ProfileBanner } from './ProfileBanner';
import { ShellNavItem, WorkspaceTab } from './app-shell.constants';
import { APP_SHELL_STYLES } from './app-shell.styles';

interface DesktopSidebarProps {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  isAdmin: boolean;
  navItems: ShellNavItem[];
  activeTab: WorkspaceTab;
  onSelectTab: (tab: WorkspaceTab) => void;
  userInitials: string;
  firstName?: string;
  lastName?: string;
  username?: string;
  isDark: boolean;
  onToggleTheme: () => void;
  onLogout: () => void;
}

export const DesktopSidebar: React.FC<DesktopSidebarProps> = ({
  isCollapsed,
  onToggleCollapse,
  isAdmin,
  navItems,
  activeTab,
  onSelectTab,
  userInitials,
  firstName,
  lastName,
  username,
  isDark,
  onToggleTheme,
  onLogout,
}) => {
  const labelTransition = isCollapsed
    ? 'opacity-0 -translate-x-1 pointer-events-none transition-[opacity,transform] duration-150 ease-out'
    : 'opacity-100 translate-x-0 transition-[opacity,transform] duration-220 delay-75 ease-out';

  return (
    <>
      <div
        aria-hidden="true"
        className={`hidden md:block shrink-0 transition-[width] duration-260 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[width] ${
          isCollapsed ? 'w-20' : 'w-64'
        }`}
      />
      <aside
        style={{ contain: 'layout style' }}
        className={`${APP_SHELL_STYLES.sidebar} transition-[width] duration-260 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isCollapsed ? 'w-20' : 'w-64'
        }`}
      >
      <button
        type="button"
        onClick={onToggleCollapse}
        className={APP_SHELL_STYLES.collapseButton}
        title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        <ChevronLeft
          className={`w-3.5 h-3.5 transition-transform duration-260 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isCollapsed ? 'rotate-180' : 'rotate-0'
          }`}
        />
      </button>

      <div className="min-w-0">
        {/* Brand header — logo stays pinned at dead center of the 80px rail */}
        <div className="px-3 border-b border-slate-100 dark:border-slate-800/80 flex items-center h-18 overflow-hidden">
          <div
            className={`flex items-center w-full min-w-0 ${isCollapsed ? 'cursor-pointer' : ''}`}
            onClick={isCollapsed ? onToggleCollapse : undefined}
            title={isCollapsed ? 'Click to expand sidebar' : undefined}
          >
            <div className="w-14 shrink-0 flex items-center justify-center">
              <PokellectsLogo size={36} className="shadow-xs shadow-red-200 dark:shadow-none" />
            </div>
            <div className={`min-w-0 flex flex-col justify-center whitespace-nowrap ${labelTransition}`}>
              <span className="font-extrabold text-base tracking-tight text-slate-900 dark:text-white font-display leading-tight">
                Pokellects
              </span>
              <span
                className={`inline-flex items-center self-start px-1.5 py-0.5 mt-0.5 text-[9px] font-bold rounded-md border uppercase tracking-wider leading-none ${
                  isAdmin ? APP_SHELL_STYLES.roleBadgeAdmin : APP_SHELL_STYLES.roleBadgeTrainer
                }`}
              >
                {isAdmin ? 'Admin Console' : 'Trainer Vault'}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation rail — every icon stays pinned inside a fixed w-14 slot */}
        <div className="py-4 px-3 space-y-6 overflow-y-auto max-h-[calc(100vh-190px)] overflow-x-hidden">
          <div className="space-y-1.5">
            {isAdmin && (
              <div className="relative h-6 flex items-center overflow-hidden">
                <div
                  className={`w-14 shrink-0 flex items-center justify-center transition-opacity duration-150 ${
                    isCollapsed ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-300 dark:bg-purple-600" />
                </div>
                <div
                  className={`absolute left-3 inset-y-0 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 whitespace-nowrap ${labelTransition}`}
                >
                  <Shield className="w-3 h-3 shrink-0" />
                  <span>Admin Vault</span>
                </div>
              </div>
            )}

            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              const Icon = item.icon;
              const activeTheme = isAdmin
                ? 'bg-purple-600 text-white shadow-sm shadow-purple-200 dark:shadow-none'
                : 'bg-red-600 text-white shadow-sm shadow-red-200 dark:shadow-none';
              const idleTheme = isAdmin
                ? 'text-slate-600 dark:text-slate-400 hover:bg-purple-50/60 dark:hover:bg-purple-950/40 hover:text-purple-900 dark:hover:text-purple-300'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-white';

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`flex items-center w-full h-10 rounded-xl font-semibold text-xs transition-colors cursor-pointer overflow-hidden ${
                    isActive ? activeTheme : idleTheme
                  }`}
                  title={isCollapsed ? item.label : undefined}
                >
                  <div className="w-14 shrink-0 flex items-center justify-center">
                    <Icon className="w-4 h-4 shrink-0" />
                  </div>
                  <div
                    className={`flex items-center justify-between flex-1 min-w-0 pr-3 whitespace-nowrap ${labelTransition}`}
                  >
                    <span className="truncate text-left">{item.label}</span>
                    {item.badge && (
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono shrink-0 ml-1.5 ${
                          isActive
                            ? 'bg-red-700 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer — smooth crossfade between compact avatar and full ProfileBanner */}
      <div className="border-t border-slate-200/80 dark:border-slate-800/80 p-3 space-y-2 bg-slate-50/50 dark:bg-slate-950/40 overflow-hidden">
        <div className="relative h-14 overflow-hidden">
          <div
            className={`absolute inset-0 flex items-center justify-center transition-opacity duration-150 ${
              isCollapsed ? 'opacity-100 delay-75' : 'opacity-0 pointer-events-none'
            }`}
          >
            <TrainerAvatar initials={userInitials} size="md" />
          </div>
          <div
            className={`absolute inset-y-0 left-0 w-[232px] flex items-center ${labelTransition}`}
          >
            <ProfileBanner
              initials={userInitials}
              firstName={firstName}
              lastName={lastName}
              username={username}
              isDark={isDark}
              isProfileActive={activeTab === 'profile'}
              variant="desktop"
              onToggleTheme={onToggleTheme}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="flex items-center w-full h-10 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 border border-transparent hover:border-red-100 dark:hover:border-red-900/40 transition-colors cursor-pointer group overflow-hidden"
          title="Log out from Pokellects"
        >
          <div className="w-14 shrink-0 flex items-center justify-center">
            <LogOut className="w-4 h-4 text-slate-400 group-hover:text-red-600 dark:group-hover:text-red-400 shrink-0 transition-colors" />
          </div>
          <span className={`whitespace-nowrap ${labelTransition}`}>Log Out</span>
        </button>
      </div>
    </aside>
    </>
  );
};
