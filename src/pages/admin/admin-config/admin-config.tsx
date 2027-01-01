import React, { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import storageService, { AdminDisplayConfiguration } from '@/services/storageService';
import { FeatureFlags, GameConfiguration } from '@/types/game';
import { ADMIN_CONFIG_STYLES } from './admin-config.styles';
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
    if (!window.confirm('Reset all minigame rules and feature flags to factory defaults?')) {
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
        <div className="space-y-2">
          <h1 className={ADMIN_CONFIG_STYLES.heading}>Minigames Configuration</h1>
          <p className={ADMIN_CONFIG_STYLES.subheading}>
            Configure each game’s difficulty cues, visual presentation, and Pokémon selection pool.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button type="button" onClick={handleReset} className={ADMIN_CONFIG_STYLES.resetButton}>
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>
          <button type="button" onClick={handleSave} className={ADMIN_CONFIG_STYLES.saveButton}>
            <Check className="w-4 h-4" />
            <span>Save Changes</span>
          </button>
        </div>
      </div>

      {savedNotice && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
          <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>System configurations successfully updated and saved.</span>
        </div>
      )}

      {resetNotice && (
        <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
          <RotateCcw className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          <span>Restored factory default configurations and reset feature flags.</span>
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

