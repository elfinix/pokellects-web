import React from 'react';
import { ArrowRight, Lock, Play, Trophy } from 'lucide-react';
import { GameMetadata } from '@/types/game';
import { ArenaSessionRecord } from '@/services/storageService';
import { GAME_THEMES, MINIGAMES_COPY } from '../Minigames.constants';

interface GameLaunchCardsProps {
  games: GameMetadata[];
  sessions: ArenaSessionRecord[];
  viewMode: 'grid' | 'row';
  onSelectGame: (game: GameMetadata) => void;
}

export const GameLaunchCards: React.FC<GameLaunchCardsProps> = ({
  games,
  sessions,
  viewMode,
  onSelectGame,
}) => {
  if (viewMode === 'grid') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {games.map((game) => {
          const theme = GAME_THEMES[game.id];
          const IconComponent = theme.icon;
          const gameSessions = sessions.filter((s) => s.gameType === game.id);
          const gameWins = gameSessions.filter((s) => s.isWon).length;

          return (
            <div
              key={game.id}
              className={`bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border ${theme.cardBorder} transition-colors flex flex-col justify-between space-y-5 relative overflow-hidden bg-gradient-to-br ${theme.cardBgGradient}`}
            >
              <div className="space-y-3.5 relative z-10">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${theme.iconBg}`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-slate-900 dark:text-slate-100 font-display tracking-tight leading-tight">
                        {game.title}
                      </h3>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 leading-tight mt-0.5">
                        {game.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full border ${theme.badgeBg} ${theme.badgeText}`}>
                      {game.difficulty}
                    </span>
                    {!game.isAvailable && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">
                        <Lock className="w-2.5 h-2.5" />
                        <span>{MINIGAMES_COPY.launchCards.inDevBadge}</span>
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                  {game.description}
                </p>

                {theme.specs.length > 0 ? (
                  <div className="flex flex-wrap items-center gap-2 pt-0.5">
                    {theme.specs.map((spec, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 shadow-2xs"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                ) : (
                  <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50/80 dark:bg-slate-950/60 border border-dashed border-slate-200 dark:border-slate-800 text-xs text-slate-400 dark:text-slate-500 font-medium">
                    <Lock className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
                    <span>{MINIGAMES_COPY.launchCards.mechanicsInDev}</span>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-slate-100/90 dark:border-slate-800 space-y-3 relative z-10">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-medium">
                  <div className="flex items-center gap-1.5">
                    <Trophy className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span>
                      {game.isAvailable ? (
                        <>
                          <strong className="font-semibold text-slate-700 dark:text-slate-200">{MINIGAMES_COPY.launchCards.rewardHighlight}</strong>
                          {MINIGAMES_COPY.launchCards.rewardSuffix}
                        </>
                      ) : (
                        MINIGAMES_COPY.launchCards.devCooking
                      )}
                    </span>
                  </div>

                  {gameSessions.length > 0 && (
                    <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500 font-medium">
                      {MINIGAMES_COPY.launchCards.winsPrefix}{gameWins}/{gameSessions.length}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  disabled={!game.isAvailable}
                  onClick={() => onSelectGame(game)}
                  className={`w-full py-3 px-4 rounded-2xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors ${
                    game.isAvailable ? `${theme.buttonGradient} cursor-pointer active:scale-[0.99]` : theme.buttonGradient
                  }`}
                >
                  {game.isAvailable ? (
                    <>
                      <Play className="w-4 h-4 fill-white" />
                      <span>{MINIGAMES_COPY.launchCards.playChallenge}</span>
                      <ArrowRight className="w-4 h-4 opacity-75" />
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                      <span>{MINIGAMES_COPY.launchCards.inDevelopment}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      {games.map((game) => {
        const theme = GAME_THEMES[game.id];
        const IconComponent = theme.icon;
        const gameSessions = sessions.filter((s) => s.gameType === game.id);
        const gameWins = gameSessions.filter((s) => s.isWon).length;

        return (
          <div
            key={game.id}
            className={`bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border ${theme.cardBorder} transition-colors flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden bg-gradient-to-r ${theme.cardBgGradient}`}
          >
            <div className="flex items-start gap-4 sm:gap-5 flex-1 min-w-0 relative z-10">
              <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border flex items-center justify-center shrink-0 mt-0.5 ${theme.iconBg}`}>
                <IconComponent className="w-7 h-7 sm:w-8 sm:h-8" />
              </div>

              <div className="space-y-2 flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                  <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-slate-100 font-display tracking-tight leading-none">
                    {game.title}
                  </h3>
                  <span className="text-xs text-slate-400 dark:text-slate-600 font-medium hidden lg:inline">•</span>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 hidden lg:inline truncate">
                    {game.tagline}
                  </span>
                  <div className="flex items-center gap-1.5 ml-auto sm:ml-0">
                    <span className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full border ${theme.badgeBg} ${theme.badgeText}`}>
                      {game.difficulty}
                    </span>
                    {!game.isAvailable && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">
                        <Lock className="w-2.5 h-2.5" />
                        <span>{MINIGAMES_COPY.launchCards.inDevBadge}</span>
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal max-w-lg lg:max-w-xl">
                  {game.description}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  {theme.specs.map((spec, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 shadow-2xs"
                    >
                      {spec}
                    </span>
                  ))}
                  {theme.specs.length > 0 && <span className="text-slate-300 dark:text-slate-700 hidden sm:inline">|</span>}
                  <div className="flex items-center gap-1.5 text-xs text-amber-600 dark:text-amber-400 font-semibold bg-amber-50/80 dark:bg-amber-950/40 px-2.5 py-1 rounded-lg border border-amber-200/60 dark:border-amber-900/60">
                    <Trophy className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span>{game.isAvailable ? MINIGAMES_COPY.launchCards.rewardFull : MINIGAMES_COPY.launchCards.devCooking}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center md:flex-col md:items-end justify-between md:justify-center md:self-center gap-2.5 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100/90 dark:border-slate-800 relative z-10">
              {gameSessions.length > 0 && (
                <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500 font-medium">
                  {MINIGAMES_COPY.launchCards.winsPrefix}{gameWins}/{gameSessions.length}
                </span>
              )}

              <button
                type="button"
                disabled={!game.isAvailable}
                onClick={() => onSelectGame(game)}
                className={`py-3 px-6 rounded-2xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors shrink-0 ${
                  game.isAvailable ? `${theme.buttonGradient} cursor-pointer active:scale-[0.98]` : theme.buttonGradient
                }`}
              >
                {game.isAvailable ? (
                  <>
                    <Play className="w-4 h-4 fill-white" />
                    <span>Play Challenge</span>
                    <ArrowRight className="w-4 h-4 opacity-75" />
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                    <span>In Development</span>
                  </>
                )}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

