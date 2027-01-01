import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LogOut, Menu, X } from 'lucide-react';
import { PokellectsLogo } from '../PokellectsLogo';
import { TrainerAvatar } from '../TrainerAvatar';
import { ProfileBanner } from './ProfileBanner';
import { ShellNavItem, WorkspaceTab } from './app-shell.constants';

interface MobileNavProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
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

export const MobileNav: React.FC<MobileNavProps> = ({
  isOpen,
  onOpen,
  onClose,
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
    <>
      <header className="md:hidden sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-3 sm:px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 flex items-center justify-between shadow-2xs">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpen}
            className="w-10 h-10 inline-flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <PokellectsLogo size={28} className="shadow-xs shadow-red-200 dark:shadow-none" />
            <span className="font-extrabold text-sm tracking-tight text-slate-900 dark:text-white font-display">
              Pokellects
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectTab('profile')}
            className="cursor-pointer transition-transform hover:scale-105 active:scale-95"
            title={`Trainer Profile: @${username}`}
          >
            <TrainerAvatar initials={userInitials} size="md" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="md:hidden fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, x: -260 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -260 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden fixed inset-y-0 left-0 z-50 w-[min(18rem,calc(100vw-2.5rem))] bg-white dark:bg-slate-900 shadow-2xl px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))] flex flex-col justify-between border-r border-slate-200 dark:border-slate-800"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <PokellectsLogo size={32} className="shadow-xs shadow-red-200 dark:shadow-none" />
                    <span className="font-extrabold text-base tracking-tight text-slate-900 dark:text-white font-display">
                      Pokellects
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="py-4 space-y-1">
                  {isAdmin && (
                    <span className="text-[10px] font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider block px-3 mb-2">
                      Admin Vault
                    </span>
                  )}
                  {navItems.map((item) => {
                    const isActive = activeTab === item.id;
                    const Icon = item.icon;
                    const activeClass = isAdmin
                      ? 'bg-purple-600 text-white shadow-xs'
                      : 'bg-red-600 text-white shadow-xs';
                    const idleClass = isAdmin
                      ? 'text-slate-700 dark:text-slate-300 hover:bg-purple-50 dark:hover:bg-purple-950/40'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800';

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onSelectTab(item.id)}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-semibold text-xs transition-all ${
                          isActive ? activeClass : idleClass
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className="w-4 h-4" />
                          <span>{item.label}</span>
                        </div>
                        {item.badge && <span className="text-[10px] opacity-80 font-mono">{item.badge}</span>}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                <ProfileBanner
                  initials={userInitials}
                  firstName={firstName}
                  lastName={lastName}
                  username={username}
                  isDark={isDark}
                  isProfileActive={activeTab === 'profile'}
                  variant="mobile"
                  onToggleTheme={onToggleTheme}
                  onOpenSettings={() => onSelectTab(isAdmin ? 'admin-config' : 'profile')}
                />

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onLogout();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-red-50 dark:bg-red-950/50 hover:bg-red-100 dark:hover:bg-red-900/50 text-red-700 dark:text-red-300 font-semibold text-xs transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Log Out</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

