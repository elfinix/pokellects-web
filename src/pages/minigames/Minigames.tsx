import React, { useEffect, useMemo, useState } from 'react';
import { Flame, Gamepad2, Search, Trophy, X } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import storageService, { ArenaSessionRecord } from '@/services/storageService';
import { ARENA_GAMES_METADATA } from '@/services/mockdata';
import { ArenaGameType, GameMetadata } from '@/types/game';
import { useDatabaseVersion } from '@/hooks/useDatabaseVersion';
import { MINIGAMES_COPY, MINIGAMES_VIEW_OPTIONS } from './Minigames.constants';
import { MINIGAMES_STYLES } from './Minigames.styles';
import { GameLaunchCards } from './components/GameLaunchCards';
import { GameBriefingModal } from './components/GameBriefingModal';
import { WhosThatPokemon } from './whos-that-pokemon';
import { Hangmon } from './hangmon';
import { Identicry } from './identicry';
import { Biologist } from './biologist';

interface MinigamesPageProps {
  onPlayGame?: (gameId: ArenaGameType) => void;
}

export const MinigamesPage: React.FC<MinigamesPageProps> = ({ onPlayGame }) => {
  const { currentUser } = useAuth();
  const databaseVersion = useDatabaseVersion();
  const [selectedGame, setSelectedGame] = useState<GameMetadata | null>(null);
  const [activeGame, setActiveGame] = useState<ArenaGameType | null>(null);
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'row'>('grid');
  const [sessions, setSessions] = useState<ArenaSessionRecord[]>([]);

  const handleViewModeChange = (mode: 'grid' | 'row') => {
    setViewMode(mode);
    if (currentUser) storageService.updateUserSettings(currentUser.id, { minigamesView: mode });
  };

  useEffect(() => {
    setSessions(storageService.getArenaSessions(currentUser?.id));
    if (currentUser) setViewMode(storageService.getUserSettings(currentUser.id).minigamesView);
  }, [currentUser?.id, databaseVersion]);

  const totalVictories = useMemo(() => sessions.filter((s) => s.isWon).length, [sessions]);
  const totalPlayed = useMemo(() => sessions.length, [sessions]);

  const filteredGames = useMemo(() => {
    const flags = storageService.getFeatureFlags();
    const games = ARENA_GAMES_METADATA.map((game) => ({
      ...game,
      isAvailable:
        game.id === 'whos_that_pokemon'
          ? flags.enableWhosThatPokemon
          : game.id === 'hangmon'
            ? flags.enableHangmon
            : game.id === 'identicry'
              ? flags.enableIdenticry
              : game.id === 'pokedle'
                ? flags.enablePokedlePreview && game.isAvailable
                : game.isAvailable,
    }));

    if (!search.trim()) return games;
    const q = search.toLowerCase();
    return games.filter(
      (game) =>
        game.title.toLowerCase().includes(q) ||
        game.description.toLowerCase().includes(q) ||
        game.tagline.toLowerCase().includes(q)
    );
  }, [search, databaseVersion]);

  const handleLaunchGame = (gameId: ArenaGameType) => {
    setSelectedGame(null);
    if (
      gameId === 'whos_that_pokemon' ||
      gameId === 'hangmon' ||
      gameId === 'identicry' ||
      gameId === 'biologist'
    ) {
      setActiveGame(gameId);
    }
    onPlayGame?.(gameId);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedGame) return;
      if (e.key === 'Escape') setSelectedGame(null);
      else if (e.key === 'Enter' && selectedGame.isAvailable) handleLaunchGame(selectedGame.id);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedGame, onPlayGame]);

  const handleBackFromGame = () => {
    setActiveGame(null);
    setSessions(storageService.getArenaSessions(currentUser?.id));
  };

  if (activeGame === 'whos_that_pokemon') return <WhosThatPokemon onBack={handleBackFromGame} />;
  if (activeGame === 'hangmon') return <Hangmon onBack={handleBackFromGame} />;
  if (activeGame === 'identicry') return <Identicry onBack={handleBackFromGame} />;
  if (activeGame === 'biologist') return <Biologist onBack={handleBackFromGame} />;

  return (
    <div className={MINIGAMES_STYLES.pageContainer}>
      <div className={MINIGAMES_STYLES.headerRow}>
        <div className={MINIGAMES_STYLES.headerTitleGroup}>
          <h1 className={MINIGAMES_STYLES.pageTitle}>
            <div className={MINIGAMES_STYLES.titleBadge}>
              <Gamepad2 className={MINIGAMES_STYLES.titleIcon} />
            </div>
            <span>{MINIGAMES_COPY.title}</span>
          </h1>
          <p className={MINIGAMES_STYLES.pageSubtitle}>{MINIGAMES_COPY.subtitle}</p>
        </div>

        <div className={MINIGAMES_STYLES.statsGrid}>
          <div className={MINIGAMES_STYLES.statCard}>
            <div className={MINIGAMES_STYLES.victoriesIconBox}>
              <Trophy className={MINIGAMES_STYLES.statIcon} />
            </div>
            <div>
              <div className={MINIGAMES_STYLES.statLabel}>{MINIGAMES_COPY.victoriesLabel}</div>
              <div className={MINIGAMES_STYLES.statValue}>{totalVictories}</div>
            </div>
          </div>

          <div className={MINIGAMES_STYLES.statCard}>
            <div className={MINIGAMES_STYLES.playedIconBox}>
              <Flame className={MINIGAMES_STYLES.statIcon} />
            </div>
            <div>
              <div className={MINIGAMES_STYLES.statLabel}>{MINIGAMES_COPY.playedLabel}</div>
              <div className={MINIGAMES_STYLES.statValue}>{totalPlayed}</div>
            </div>
          </div>
        </div>
      </div>

      <div className={MINIGAMES_STYLES.toolbarCard}>
        <div className={MINIGAMES_STYLES.searchWrapper}>
          <div className={MINIGAMES_STYLES.searchIconWrap}>
            <Search className={MINIGAMES_STYLES.searchIcon} />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={MINIGAMES_COPY.searchPlaceholder}
            className={MINIGAMES_STYLES.searchInput}
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              className={MINIGAMES_STYLES.clearButton}
            >
              <X className={MINIGAMES_STYLES.clearIcon} />
            </button>
          )}
        </div>

        <div className={MINIGAMES_STYLES.viewToggleGroup}>
          {MINIGAMES_VIEW_OPTIONS.map((btn) => {
            const Icon = btn.icon;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => handleViewModeChange(btn.id)}
                aria-label={btn.ariaLabel}
                className={`${MINIGAMES_STYLES.viewToggleButtonBase} ${
                  viewMode === btn.id
                    ? MINIGAMES_STYLES.viewToggleButtonActive
                    : MINIGAMES_STYLES.viewToggleButtonInactive
                }`}
              >
                <Icon className={MINIGAMES_STYLES.viewToggleIcon} />
                <span className={MINIGAMES_STYLES.viewToggleLabel}>{btn.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <GameLaunchCards
        games={filteredGames}
        sessions={sessions}
        viewMode={viewMode}
        onSelectGame={setSelectedGame}
      />

      {filteredGames.length === 0 && (
        <div className={MINIGAMES_STYLES.emptyCard}>
          <Search className={MINIGAMES_STYLES.emptyIcon} />
          <h3 className={MINIGAMES_STYLES.emptyTitle}>{MINIGAMES_COPY.emptyTitle}</h3>
          <p className={MINIGAMES_STYLES.emptySubtitle}>{MINIGAMES_COPY.emptySubtitle}</p>
          <button
            type="button"
            onClick={() => setSearch('')}
            className={MINIGAMES_STYLES.emptyButton}
          >
            {MINIGAMES_COPY.clearSearchButton}
          </button>
        </div>
      )}

      <GameBriefingModal
        selectedGame={selectedGame}
        onClose={() => setSelectedGame(null)}
        onLaunch={handleLaunchGame}
      />
    </div>
  );
};

export default MinigamesPage;
