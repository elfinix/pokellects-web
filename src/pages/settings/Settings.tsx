import React, { useEffect, useState } from 'react';
import { Check, Eye, LayoutGrid, List, Moon, Save, Settings, Sun } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import storageService from '@/services/storageService';
import { useDatabaseVersion } from '@/hooks/useDatabaseVersion';
import {
  SETTINGS_APPEARANCE_OPTIONS,
  SETTINGS_COPY,
  SETTINGS_VIEW_OPTIONS,
} from './Settings.constants';
import { SETTINGS_STYLES } from './Settings.styles';

const ToggleSwitch: React.FC<{ checked: boolean; onToggle: () => void }> = ({ checked, onToggle }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    onClick={onToggle}
    className={`${SETTINGS_STYLES.toggleTrackBase} ${
      checked ? SETTINGS_STYLES.toggleTrackOn : SETTINGS_STYLES.toggleTrackOff
    }`}
  >
    <span
      className={`${SETTINGS_STYLES.toggleKnobBase} ${
        checked ? SETTINGS_STYLES.toggleKnobOn : SETTINGS_STYLES.toggleKnobOff
      }`}
    />
  </button>
);

export interface SettingsPageProps {
  embedded?: boolean;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ embedded = false }) => {
  const { currentUser } = useAuth();
  const { theme, setTheme } = useTheme();
  const databaseVersion = useDatabaseVersion();

  const [minigamesView, setMinigamesView] = useState<'grid' | 'row'>('grid');
  const [appearance, setAppearance] = useState<'light' | 'dark'>(theme);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    setAppearance(theme);
  }, [theme]);

  useEffect(() => {
    if (!currentUser) return;
    const settings = storageService.getUserSettings(currentUser.id);
    setMinigamesView(settings.minigamesView);
    setSoundEnabled(settings.soundEnabled);
    setReducedMotion(settings.reducedMotion);
  }, [currentUser?.id, databaseVersion]);

  const handleSavePreferences = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    storageService.updateUserSettings(currentUser.id, {
      theme: appearance,
      minigamesView,
      soundEnabled,
      reducedMotion,
    });

    setTheme(appearance);
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 2500);
  };

  const formContent = (
    <form onSubmit={handleSavePreferences} className={SETTINGS_STYLES.card}>
      <div>
        <h2 className={SETTINGS_STYLES.sectionHeading}>
          <Eye className={SETTINGS_STYLES.sectionIcon} />
          <span>{SETTINGS_COPY.sectionTitle}</span>
        </h2>
        <p className={SETTINGS_STYLES.sectionSubheading}>{SETTINGS_COPY.sectionSubtitle}</p>
      </div>

      <div className={SETTINGS_STYLES.row}>
        <div className={SETTINGS_STYLES.rowTextWrap}>
          <span className={SETTINGS_STYLES.rowTitle}>{SETTINGS_COPY.minigamesViewTitle}</span>
          <span className={SETTINGS_STYLES.rowDesc}>{SETTINGS_COPY.minigamesViewDescription}</span>
        </div>

        <div className={SETTINGS_STYLES.segmentedGroup}>
          {SETTINGS_VIEW_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setMinigamesView(option.id)}
              className={`${SETTINGS_STYLES.segmentedButtonBase} ${
                minigamesView === option.id ? SETTINGS_STYLES.segmentedActiveRed : SETTINGS_STYLES.segmentedIdle
              }`}
            >
              {option.id === 'grid' ? (
                <LayoutGrid className={SETTINGS_STYLES.optionIcon} />
              ) : (
                <List className={SETTINGS_STYLES.optionIcon} />
              )}
              <span>{option.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className={SETTINGS_STYLES.row}>
        <div className={SETTINGS_STYLES.rowTextWrap}>
          <span className={SETTINGS_STYLES.rowTitle}>{SETTINGS_COPY.appearanceTitle}</span>
          <span className={SETTINGS_STYLES.rowDesc}>{SETTINGS_COPY.appearanceDescription}</span>
        </div>

        <div className={SETTINGS_STYLES.segmentedGroup}>
          {SETTINGS_APPEARANCE_OPTIONS.map((option) => {
            const activeClass =
              option.id === 'light'
                ? SETTINGS_STYLES.segmentedActiveAmber
                : SETTINGS_STYLES.segmentedActiveDark;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setAppearance(option.id)}
                className={`${SETTINGS_STYLES.segmentedButtonBase} ${
                  appearance === option.id ? activeClass : SETTINGS_STYLES.segmentedIdle
                }`}
              >
                {option.id === 'light' ? (
                  <Sun className={SETTINGS_STYLES.optionIcon} />
                ) : (
                  <Moon className={SETTINGS_STYLES.optionIcon} />
                )}
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className={SETTINGS_STYLES.switchRow}>
        <div className={SETTINGS_STYLES.rowTextWrap}>
          <span className={SETTINGS_STYLES.rowTitle}>{SETTINGS_COPY.soundTitle}</span>
          <span className={SETTINGS_STYLES.rowDesc}>{SETTINGS_COPY.soundDescription}</span>
        </div>
        <ToggleSwitch checked={soundEnabled} onToggle={() => setSoundEnabled(!soundEnabled)} />
      </div>

      <div className={SETTINGS_STYLES.switchRow}>
        <div className={SETTINGS_STYLES.rowTextWrap}>
          <span className={SETTINGS_STYLES.rowTitle}>{SETTINGS_COPY.reducedMotionTitle}</span>
          <span className={SETTINGS_STYLES.rowDesc}>{SETTINGS_COPY.reducedMotionDescription}</span>
        </div>
        <ToggleSwitch checked={reducedMotion} onToggle={() => setReducedMotion(!reducedMotion)} />
      </div>

      <div className={SETTINGS_STYLES.footerRow}>
        <span
          className={`${SETTINGS_STYLES.toastBase} ${
            savedToast ? SETTINGS_STYLES.toastVisible : SETTINGS_STYLES.toastHidden
          }`}
        >
          <Check className={SETTINGS_STYLES.actionIcon} />
          <span>{SETTINGS_COPY.savedToast}</span>
        </span>
        <button type="submit" className={SETTINGS_STYLES.saveButton}>
          <Save className={SETTINGS_STYLES.actionIcon} />
          <span>{SETTINGS_COPY.saveButton}</span>
        </button>
      </div>
    </form>
  );

  if (embedded) return formContent;

  return (
    <div className={SETTINGS_STYLES.page}>
      <div className={SETTINGS_STYLES.headerWrap}>
        <h1 className={SETTINGS_STYLES.heading}>
          <div className={SETTINGS_STYLES.headingBadge}>
            <Settings className={SETTINGS_STYLES.headingIcon} />
          </div>
          <span>{SETTINGS_COPY.title}</span>
        </h1>
        <p className={SETTINGS_STYLES.subheading}>{SETTINGS_COPY.subtitle}</p>
      </div>
      {formContent}
    </div>
  );
};

export default SettingsPage;
