import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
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
  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 80 : 256 }}
      transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
      className={APP_SHELL_STYLES.sidebar}
    >
      <button
        type="button"
        onClick={onToggleCollapse}
        className={APP_SHELL_STYLES.collapseButton}
        title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        <motion.div
          initial={false}
          animate={{ rotate: isCollapsed ? 180 : 0 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          className="flex items-center justify-center"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </motion.div>
      </button>

      <div>
        <div className="p-4 border-b border-slate-100 dark:border-slate-800/80 flex items-center h-18 overflow-hidden">
          <div
            className={`flex items-center min-w-0 ${
              isCollapsed ? 'justify-center w-full cursor-pointer' : 'gap-3 w-full'
            }`}
            onClick={isCollapsed ? onToggleCollapse : undefined}
            title={isCollapsed ? 'Click to expand sidebar' : undefined}
          >
            <PokellectsLogo size={36} className="shadow-xs shadow-red-200 dark:shadow-none" />
            <AnimatePresence initial={false}>
              {!isCollapsed && (
                <motion.div
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  transition={{ duration: 0.2, ease: 'easeInOut' }}
                  className="min-w-0 flex flex-col justify-center overflow-hidden whitespace-nowrap"
                >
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
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="py-4 px-3 space-y-6 overflow-y-auto max-h-[calc(100vh-190px)] overflow-x-hidden">
          <div className="space-y-1.5">
            {isAdmin &&
              (isCollapsed ? (
                <div className="w-1.5 h-1.5 rounded-full bg-purple-300 dark:bg-purple-600 mx-auto my-2" />
              ) : (
                <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 mb-2 flex items-center gap-1.5 overflow-hidden whitespace-nowrap">
                  <Shield className="w-3 h-3 shrink-0" />
                  <span>Admin Vault</span>
                </div>
              ))}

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
                  className={`flex items-center h-10 rounded-xl font-semibold text-xs transition-colors cursor-pointer ${
                    isActive ? activeTheme : idleTheme
                  } ${
                    isCollapsed
                      ? 'w-10 mx-auto justify-center px-0'
                      : isAdmin
                        ? 'w-full px-3 justify-start'
                        : 'w-full px-3 justify-between'
                  }`}
                  title={isCollapsed ? item.label : undefined}
                >
                  <div className="flex items-center min-w-0">
                    <Icon className="w-4 h-4 shrink-0" />
                    <AnimatePresence initial={false}>
                      {!isCollapsed && (
                        <motion.span
                          initial={{ opacity: 0, width: 0 }}
                          animate={{ opacity: 1, width: 'auto' }}
                          exit={{ opacity: 0, width: 0 }}
                          transition={{ duration: 0.2, ease: 'easeInOut' }}
                          className="ml-3 overflow-hidden whitespace-nowrap text-left"
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                  <AnimatePresence initial={false}>
                    {!isCollapsed && item.badge && (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.15 }}
                        className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono shrink-0 ml-1.5 ${
                          isActive
                            ? 'bg-red-700 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {item.badge}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200/80 dark:border-slate-800/80 p-3 space-y-2 bg-slate-50/50 dark:bg-slate-950/40 overflow-hidden">
        {isCollapsed ? (
          <div className="flex justify-center py-1">
            <button
              type="button"
              onClick={() => onSelectTab(isAdmin ? 'admin-config' : 'profile')}
              className="cursor-pointer transition-transform hover:scale-105 active:scale-95"
              title={`Trainer Profile: ${firstName} ${lastName || ''} (@${username})`}
            >
              <TrainerAvatar initials={userInitials} size="md" />
            </button>
          </div>
        ) : (
          <ProfileBanner
            initials={userInitials}
            firstName={firstName}
            lastName={lastName}
            username={username}
            isDark={isDark}
            isProfileActive={activeTab === 'profile'}
            variant="desktop"
            onToggleTheme={onToggleTheme}
            onOpenSettings={() => onSelectTab(isAdmin ? 'admin-config' : 'profile')}
          />
        )}

        <button
          type="button"
          onClick={onLogout}
          className={`flex items-center h-10 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 border border-transparent hover:border-red-100 dark:hover:border-red-900/40 transition-colors cursor-pointer group ${
            isCollapsed ? 'w-10 mx-auto justify-center px-0' : 'w-full gap-2.5 px-3'
          }`}
          title="Log out from Pokellects"
        >
          <LogOut className="w-4 h-4 text-slate-400 group-hover:text-red-600 dark:group-hover:text-red-400 shrink-0 transition-colors" />
          <AnimatePresence initial={false}>
            {!isCollapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2, ease: 'easeInOut' }}
                className="overflow-hidden whitespace-nowrap"
              >
                Log Out
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.aside>
  );
};

