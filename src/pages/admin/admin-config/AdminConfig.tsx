import React, { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import storageService, { AdminDisplayConfiguration } from '@/services/storageService';
import { FeatureFlags, GameConfiguration } from '@/types/game';
import { ADMIN_CONFIG_COPY } from './AdminConfig.constants';
import { ADMIN_CONFIG_STYLES } from './AdminConfig.styles';
import { DisplayConfigSection } from './components/DisplayConfigSection';
import { FeatureFlagsSection } from './components/FeatureFlagsSection';
import { EnabledGenerationsSection } from './components/EnabledGenerationsSection';
import { MinigameRulesSection } from './components/MinigameRulesSection';

export const AdminConfigPage: React.FC = () => {
  const { setAdminTheme } = useTheme();
  const [config, setConfig] = useState<GameConfiguration>(() => storageService.getGameConfig());
  const [flags, setFlags] = useState<FeatureFlags>(() => storageService.getFeatureFlags());
  const [displayConfig, setDisplayConfig] = useState<AdminDisplayConfiguration>(() =>
    storageService.getAdminDisplayConfig(),
  );
  const [savedNotice, setSavedNotice] = useState(false);
  const [resetNotice, setResetNotice] = useState(false);

  const handleSave = () => {
    storageService.updateGameConfig(config);
    storageService.updateFeatureFlags(flags);
    storageService.updateAdminDisplayConfig(displayConfig);
    setAdminTheme(displayConfig.theme);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleReset = async () => {
    if (!window.confirm(ADMIN_CONFIG_COPY.resetConfirmMessage)) {
      return;
    }
    await storageService.resetToDefaults();
    setConfig(storageService.getGameConfig());
    setFlags(storageService.getFeatureFlags());
    setDisplayConfig(storageService.getAdminDisplayConfig());
    setResetNotice(true);
    setTimeout(() => setResetNotice(false), 2500);
  };

  const toggleGeneration = (gen: number) => {
    const currentGens = config.general?.enabledGenerations || [1, 2, 3, 4, 5, 6, 7, 8, 9];
    const exists = currentGens.includes(gen);
    const updated = exists ? currentGens.filter((g) => g !== gen) : [...currentGens, gen].sort();
    if (updated.length === 0) return;

    setConfig({
      ...config,
      general: {
        ...config.general,
        allowAnyGeneration: updated.length === 9,
        enabledGenerations: updated,
      },
    });
  };

  return (
    <div className={ADMIN_CONFIG_STYLES.page}>
      <div className={ADMIN_CONFIG_STYLES.headerRow}>
        <div className={ADMIN_CONFIG_STYLES.headerTitleGroup}>
          <h1 className={ADMIN_CONFIG_STYLES.heading}>{ADMIN_CONFIG_COPY.heading}</h1>
          <p className={ADMIN_CONFIG_STYLES.subheading}>{ADMIN_CONFIG_COPY.subheading}</p>
        </div>

        <div className={ADMIN_CONFIG_STYLES.headerActions}>
          <button type="button" onClick={handleReset} className={ADMIN_CONFIG_STYLES.resetButton}>
            <RotateCcw className={ADMIN_CONFIG_STYLES.resetIcon} />
            <span>{ADMIN_CONFIG_COPY.resetDefaultsButton}</span>
          </button>
          <button type="button" onClick={handleSave} className={ADMIN_CONFIG_STYLES.saveButton}>
            <Check className={ADMIN_CONFIG_STYLES.saveIcon} />
            <span>{ADMIN_CONFIG_COPY.saveChangesButton}</span>
          </button>
        </div>
      </div>

      {savedNotice && (
        <div className={ADMIN_CONFIG_STYLES.savedBanner}>
          <Check className={ADMIN_CONFIG_STYLES.savedBannerIcon} />
          <span>{ADMIN_CONFIG_COPY.savedNotice}</span>
        </div>
      )}

      {resetNotice && (
        <div className={ADMIN_CONFIG_STYLES.resetBanner}>
          <RotateCcw className={ADMIN_CONFIG_STYLES.resetBannerIcon} />
          <span>{ADMIN_CONFIG_COPY.resetNotice}</span>
        </div>
      )}

      <DisplayConfigSection displayConfig={displayConfig} onChange={setDisplayConfig} />
      <FeatureFlagsSection flags={flags} onChange={setFlags} />
      <EnabledGenerationsSection
        enabledGenerations={config.general?.enabledGenerations || [1, 2, 3, 4, 5, 6, 7, 8, 9]}
        onToggleGeneration={toggleGeneration}
      />
      <MinigameRulesSection config={config} onChange={setConfig} />
    </div>
  );
};

export default AdminConfigPage;
