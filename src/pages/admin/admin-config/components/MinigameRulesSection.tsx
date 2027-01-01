import React from 'react';
import { Database, HardDrive, Layers, Sliders, Sparkles } from 'lucide-react';
import { GameConfiguration } from '@/types/game';
import { POKEMON_FETCH_MODES } from '../admin-config.constants';
import { ToggleRow } from './ToggleRow';

interface MinigameRulesSectionProps {
  config: GameConfiguration;
  onChange: (next: GameConfiguration) => void;
}

export const MinigameRulesSection: React.FC<MinigameRulesSectionProps> = ({ config, onChange }) => {
  const wtpHintsEnabled =
    (config.whosThatPokemon.showTypeHint ?? true) ||
    (config.whosThatPokemon.showGenerationHint ?? true);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100">
          <Sliders className="w-4 h-4 text-purple-600 dark:text-purple-400" />
          <h2 className="text-base font-bold">Minigames Configuration</h2>
        </div>
        <span className="text-[11px] text-slate-400 dark:text-slate-500 font-medium leading-relaxed text-right max-w-xs">
          Changes are applied to new rounds after you save.
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
        {/* Who's That Pokémon */}
        <div className="p-4 rounded-2xl border border-purple-200/70 dark:border-purple-900/50 bg-purple-50/50 dark:bg-purple-950/20 space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-purple-600 flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-xs font-bold text-slate-900 dark:text-slate-100">Who's That Pokémon?</span>
          </div>
          <div className="space-y-2">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Image size
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(['normal', 'smaller'] as const).map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() =>
                    onChange({
                      ...config,
                      whosThatPokemon: { ...config.whosThatPokemon, imageSize: size },
                    })
                  }
                  className={`h-11 px-3 rounded-xl border text-xs font-bold capitalize cursor-pointer transition-colors ${
                    (config.whosThatPokemon.imageSize ?? 'normal') === size
                      ? 'bg-purple-600 border-purple-600 text-white'
                      : 'bg-white/70 dark:bg-slate-900/50 border-purple-200 dark:border-purple-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
          <ToggleRow
            label="Hints"
            description="Show generation and type cues beside the silhouette."
            enabled={wtpHintsEnabled}
            onToggle={() =>
              onChange({
                ...config,
                whosThatPokemon: {
                  ...config.whosThatPokemon,
                  showTypeHint: !wtpHintsEnabled,
                  showGenerationHint: !wtpHintsEnabled,
                },
              })
            }
          />
        </div>

        {/* Hangmon */}
        <div className="p-4 rounded-2xl border border-blue-200/70 dark:border-blue-900/50 bg-blue-50/50 dark:bg-blue-950/20 space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-blue-600 flex items-center justify-center">
              <Database className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-xs font-bold text-slate-900 dark:text-slate-100">Hangmon</span>
          </div>
          <div className="space-y-2">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Max strikes
            </label>
            <input
              type="number"
              min="1"
              max="12"
              value={config.hangmon.maxStrikes ?? 6}
              onChange={(event) =>
                onChange({
                  ...config,
                  hangmon: {
                    ...config.hangmon,
                    maxStrikes: Math.min(12, Math.max(1, Number(event.target.value) || 1)),
                  },
                })
              }
              className="w-full h-11 px-3 rounded-xl bg-white/70 dark:bg-slate-900/50 border border-blue-200 dark:border-blue-800 text-sm font-bold text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
          <ToggleRow
            label="Hints"
            description="Show generation and unique-letter cues."
            enabled={config.hangmon.showCategoryHint ?? true}
            onToggle={() =>
              onChange({
                ...config,
                hangmon: {
                  ...config.hangmon,
                  showCategoryHint: !(config.hangmon.showCategoryHint ?? true),
                },
              })
            }
          />
        </div>

        {/* Identicry */}
        <div className="p-4 rounded-2xl border border-amber-200/70 dark:border-amber-900/50 bg-amber-50/50 dark:bg-amber-950/20 space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-amber-500 flex items-center justify-center">
              <HardDrive className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-xs font-bold text-slate-900 dark:text-slate-100">Identicry</span>
          </div>
          <ToggleRow
            label="Hints"
            description="Show first letter, length, generation, and types."
            enabled={config.identicry.showHints ?? true}
            onToggle={() =>
              onChange({
                ...config,
                identicry: {
                  ...config.identicry,
                  showHints: !(config.identicry.showHints ?? true),
                },
              })
            }
          />
        </div>

        {/* Biolo-gist */}
        <div className="p-4 rounded-2xl border border-teal-200/70 dark:border-teal-900/50 bg-teal-50/50 dark:bg-teal-950/20 space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-teal-600 flex items-center justify-center">
              <Layers className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-xs font-bold text-slate-900 dark:text-slate-100">Biolo-gist</span>
          </div>
          <ToggleRow
            label="Hints"
            description="Show generation and type cues with the excerpt."
            enabled={config.biologist?.showHints ?? true}
            onToggle={() =>
              onChange({
                ...config,
                biologist: {
                  ...(config.biologist ?? { showHints: true }),
                  showHints: !(config.biologist?.showHints ?? true),
                },
              })
            }
          />
        </div>
      </div>

      <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
          Global Pokémon fetch
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {POKEMON_FETCH_MODES.map(([value, label, description]) => (
            <button
              key={value}
              type="button"
              onClick={() =>
                onChange({
                  ...config,
                  general: { ...config.general, pokemonFetch: value },
                })
              }
              className={`p-3 rounded-xl text-left border transition-colors cursor-pointer ${
                (config.general.pokemonFetch ?? 'undiscovered') === value
                  ? 'bg-purple-50 dark:bg-purple-950/40 border-purple-300 dark:border-purple-800'
                  : 'bg-slate-50/70 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800'
              }`}
            >
              <span className="block text-xs font-bold text-slate-900 dark:text-slate-100">{label}</span>
              <span className="block text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{description}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

