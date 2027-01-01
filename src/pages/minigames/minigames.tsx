import React, { useEffect, useMemo, useState } from 'react';
import { Flame, Gamepad2, LayoutGrid, Rows3, Search, Trophy, X } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import storageService, { ArenaSessionRecord } from '@/services/storageService';
import { ARENA_GAMES_METADATA } from '@/services/mockdata';
import { ArenaGameType, GameMetadata } from '@/types/game';
import { useDatabaseVersion } from '@/hooks/useDatabaseVersion';
import { MINIGAMES_STYLES } from './minigames.styles';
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
    <div className="space-y-7 sm:space-y-8 pb-6 relative">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-1">
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-slate-100 font-display tracking-tight flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-600 flex items-center justify-center text-white shrink-0 shadow-xs">
              <Gamepad2 className="w-5 h-5" />
            </div>
            <span>Minigames</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-xl leading-relaxed">
            Win challenges to register undiscovered Pokémon into your Pokédex.
          </p>
        </div>

        <div className="grid grid-cols-2 w-full sm:w-auto gap-3 shrink-0 self-start sm:self-auto sm:pt-0.5">
          <div className="px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 flex items-center gap-3 shadow-2xs">
            <div className="w-8 h-8 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-900/60 flex items-center justify-center text-amber-600 dark:text-amber-400">
              <Trophy className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Victories</div>
              <div className="text-sm font-black text-slate-900 dark:text-slate-100 font-mono leading-none mt-0.5">{totalVictories}</div>
            </div>
          </div>

          <div className="px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 flex items-center gap-3 shadow-2xs">
            <div className="w-8 h-8 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200/80 dark:border-red-900/60 flex items-center justify-center text-red-600 dark:text-red-400">
              <Flame className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Played</div>
              <div className="text-sm font-black text-slate-900 dark:text-slate-100 font-mono leading-none mt-0.5">{totalPlayed}</div>
            </div>
          </div>
        </div>
      </div>

      <div className={MINIGAMES_STYLES.toolbarCard}>
        <div className="relative flex-1 min-w-0 group">
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 dark:text-slate-500 group-focus-within:text-red-500 transition-colors">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search minigames..."
            className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-50/80 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 font-medium focus:outline-hidden focus:border-red-500/80 focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-red-500/10 transition-all"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 justify-end shrink-0">
          {[
            { id: 'grid' as const, label: 'Grid', icon: LayoutGrid },
            { id: 'row' as const, label: 'Row', icon: Rows3 },
          ].map((btn) => {
            const Icon = btn.icon;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => handleViewModeChange(btn.id)}
                aria-label={`${btn.label} view`}
                className={`w-10 sm:w-auto h-10 flex items-center justify-center gap-2 sm:px-3.5 rounded-xl border transition-all duration-150 cursor-pointer select-none text-xs font-bold ${
                  viewMode === btn.id
                    ? 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100'
                    : 'bg-slate-50/80 dark:bg-slate-950/60 hover:bg-slate-100 dark:hover:bg-slate-800 border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                <Icon className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                <span className="hidden sm:inline">{btn.label}</span>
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
        <div className="text-center py-14 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-8 space-y-3">
          <Search className="w-8 h-8 text-slate-400 dark:text-slate-600 mx-auto" />
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">No minigames found</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">Try adjusting your search keywords.</p>
          <button
            type="button"
            onClick={() => setSearch('')}
            className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-semibold text-xs cursor-pointer hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors"
          >
            Clear Search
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

