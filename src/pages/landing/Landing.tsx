import React, { useEffect, useRef, useState } from 'react';
import { Pokemon } from '@/types/pokemon';
import { createPokemonStub, fetchPokemon } from '@/services/pokeapi';
import { SmoothScrollProvider } from '@/shared/components';
import { STARTER_SHOWCASE_IDS } from './Landing.constants';
import { LANDING_STYLES } from './Landing.styles';
import { BackgroundSystem } from './components/BackgroundSystem';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ArenaSection } from './components/ArenaSection';
import { DeveloperSection } from './components/DeveloperSection';
import { Footer } from './components/Footer';

interface LandingPageProps {
  onNavigateToLogin: () => void;
  onNavigateToMinigames?: () => void;
}

function pickRandomTrio(): Pokemon[] {
  const shuffled = [...STARTER_SHOWCASE_IDS].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 3).map((id) => createPokemonStub(id));
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onNavigateToLogin,
  onNavigateToMinigames,
}) => {
  const [revealedPokemonList, setRevealedPokemonList] = useState<Pokemon[]>([]);
  const [revealCount, setRevealCount] = useState(0);
  const nextTrioRef = useRef<Pokemon[]>([]);

  const prepareNextTrio = () => {
    const nextThree = pickRandomTrio();
    nextThree.forEach((poke) => {
      const img = new Image();
      img.src = poke.spriteUrl;
      fetchPokemon(poke.id).then((full) => {
        if (full) Object.assign(poke, full);
      });
    });
    nextTrioRef.current = nextThree;
  };

  useEffect(() => {
    STARTER_SHOWCASE_IDS.forEach((id) => {
      const img = new Image();
      img.src = createPokemonStub(id).spriteUrl;
    });
    prepareNextTrio();
  }, []);

  const handleBallClick = () => {
    setRevealedPokemonList(nextTrioRef.current.length === 3 ? nextTrioRef.current : pickRandomTrio());
    setRevealCount((c) => c + 1);
    prepareNextTrio();
  };

  return (
    <SmoothScrollProvider>
      <div className={LANDING_STYLES.pageRoot}>
        <BackgroundSystem />

        <div className={LANDING_STYLES.contentWrapper}>
          <Header onNavigateToLogin={onNavigateToLogin} />
          <main className={LANDING_STYLES.main}>
            <Hero
              onNavigateToLogin={onNavigateToLogin}
              revealedPokemonList={revealedPokemonList}
              revealCount={revealCount}
              onBallClick={handleBallClick}
            />
            <AboutSection />
            <ArenaSection
              onNavigateToLogin={onNavigateToLogin}
              onLaunchMinigames={onNavigateToMinigames || onNavigateToLogin}
            />
            <DeveloperSection />
          </main>
          <Footer onNavigateToLogin={onNavigateToLogin} />
        </div>
      </div>
    </SmoothScrollProvider>
  );
};

export default LandingPage;
