import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { TrainerAvatar } from '../TrainerAvatar';
import { APP_SHELL_STYLES } from './app-shell.styles';

interface ProfileBannerProps {
  initials: string;
  firstName?: string;
  lastName?: string;
  username?: string;
  isDark: boolean;
  isProfileActive?: boolean;
  variant: 'desktop' | 'mobile';
  onToggleTheme: () => void;
  onOpenSettings?: () => void;
}

export const ProfileBanner: React.FC<ProfileBannerProps> = ({
  initials,
  firstName,
  lastName,
  username,
  isDark,
  variant,
  onToggleTheme,
}) => {
  const idleClass =
    variant === 'desktop'
      ? APP_SHELL_STYLES.bannerCardIdleDesktop
      : APP_SHELL_STYLES.bannerCardIdleMobile;

  return (
    <div
      className={`w-full flex items-center gap-2.5 p-2 rounded-2xl border select-none cursor-default ${
        variant === 'desktop' ? 'shadow-2xs overflow-hidden' : ''
      } ${idleClass}`}
    >
      <TrainerAvatar initials={initials} size="sm" />
      <div
        className={`min-w-0 flex-1 text-left ${
          variant === 'desktop' ? 'leading-tight overflow-hidden' : ''
        }`}
      >
        <div
          className={`text-xs font-bold text-slate-900 dark:text-white truncate ${
            variant === 'desktop' ? 'whitespace-nowrap' : ''
          }`}
        >
          {firstName} {lastName || ''}
        </div>
        <div
          className={`text-[10px] text-slate-400 font-mono truncate ${
            variant === 'desktop' ? 'whitespace-nowrap' : ''
          }`}
        >
          @{username}
        </div>
      </div>

      <button
        type="button"
        onClick={onToggleTheme}
        className={`w-7 h-7 rounded-full border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
          isDark ? APP_SHELL_STYLES.themeToggleDark : APP_SHELL_STYLES.themeToggleLight
        }`}
        title={isDark ? 'Dark mode active — switch to Light Mode' : 'Light mode active — switch to Dark Mode'}
        aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      >
        {isDark ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
      </button>
    </div>
  );
};
