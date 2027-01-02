import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { useStarterGreeting } from '@/hooks/useStarterGreeting';
import { PokemonDetailModal, WorkspaceTab } from '@/shared/components';
import { DASHBOARD_STYLES } from './Dashboard.styles';
import { useDashboardMetrics } from './hooks/useDashboardMetrics';
import { WelcomeBanner } from './components/WelcomeBanner';
import { MetricCardsGrid } from './components/MetricCardsGrid';
import { DashboardCharts } from './components/DashboardCharts';
import { RecentlyRegisteredSection } from './components/RecentlyRegisteredSection';

interface DashboardPageProps {
  onNavigate: (tab: WorkspaceTab) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigate }) => {
  useStarterGreeting();
  const { isDark } = useTheme();
  const {
    firstName,
    unlockedIds,
    displayedMetrics,
    unlockedPokemonList,
    recentlyRegisteredList,
    genData,
    typePieData,
    featuredPokemon,
    selectedPokemon,
    isModalOpen,
    isNewlyRegistered,
    openDetailModal,
    closeDetailModal,
  } = useDashboardMetrics();

  return (
    <div className={DASHBOARD_STYLES.page}>
      <WelcomeBanner firstName={firstName} onNavigate={onNavigate} />
      <MetricCardsGrid displayedMetrics={displayedMetrics} featuredPokemon={featuredPokemon} />
      <DashboardCharts isDark={isDark} genData={genData} typePieData={typePieData} />
      <RecentlyRegisteredSection
        recentlyRegisteredList={recentlyRegisteredList}
        onOpenModal={(p) => openDetailModal(p)}
        onNavigate={onNavigate}
      />

      <PokemonDetailModal
        pokemon={selectedPokemon}
        isOpen={isModalOpen}
        isNewlyRegistered={isNewlyRegistered}
        isRegistered={selectedPokemon ? unlockedIds.includes(selectedPokemon.id) : false}
        onClose={closeDetailModal}
        registeredPokemonList={unlockedPokemonList}
        unlockedIds={unlockedIds}
        onNavigatePokemon={(p) => openDetailModal(p, false)}
      />
    </div>
  );
};

export default DashboardPage;
