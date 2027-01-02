export const SETTINGS_COPY = {
  title: 'Settings',
  subtitle: 'Configure display preferences, appearance mode, and game behaviors.',
  sectionTitle: 'Display Configurations',
  sectionSubtitle: 'Personalize how minigames, cards, and UI themes appear across the app.',
  minigamesViewTitle: 'Default View in Minigames',
  minigamesViewDescription: 'Choose whether Minigames launcher cards render as a 2x2 Grid or stacked Rows.',
  appearanceTitle: 'Appearance Theme',
  appearanceDescription: 'Select your preferred visual aesthetic theme for day or night sessions.',
  soundTitle: 'Audio Cries & Sound Effects',
  soundDescription: 'Play genuine Pokémon audio cries on card inspection and minigame sound trials.',
  reducedMotionTitle: 'Reduced Motion & Dynamic Transitions',
  reducedMotionDescription: 'Minimize sliding card animations and smooth scroll transitions for high efficiency.',
  savedToast: 'Preferences saved successfully!',
  saveButton: 'Save Preferences',
} as const;

export const SETTINGS_VIEW_OPTIONS = [
  { id: 'grid' as const, label: 'Grid (2x2)' },
  { id: 'row' as const, label: 'Row / List' },
];

export const SETTINGS_APPEARANCE_OPTIONS = [
  { id: 'light' as const, label: 'Light Mode' },
  { id: 'dark' as const, label: 'Dark Mode' },
];
