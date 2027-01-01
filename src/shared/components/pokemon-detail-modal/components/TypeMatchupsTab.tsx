import React from 'react';
import { motion } from 'motion/react';
import { Scale, Shield, Zap } from 'lucide-react';
import { PokemonType } from '@/types/pokemon';
import { POKEMON_TYPE_THEMES } from '@/styles/theme';
import { computeDefensiveMatchups } from '../pokemon-detail-modal.utils';

interface TypeMatchupsTabProps {
  types: PokemonType[];
}

const MultiplierGroup: React.FC<{
  label: string;
  labelClass: string;
  badgeText: string;
  types: PokemonType[];
}> = ({ label, labelClass, badgeText, types }) => {
  if (types.length === 0) return null;
  return (
    <div className="space-y-1.5">
      <span className={`text-[10px] font-mono uppercase tracking-wider font-bold block ${labelClass}`}>
        {label}
      </span>
      <div className="flex flex-wrap gap-1.5">
        {types.map((t) => (
          <div
            key={t}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold text-white shadow-2xs"
            style={{ backgroundColor: POKEMON_TYPE_THEMES[t].accentHex }}
          >
            <span className="capitalize">{t}</span>
            <span className="bg-black/30 text-[10px] font-mono px-1 rounded-sm">{badgeText}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const TypeMatchupsTab: React.FC<TypeMatchupsTabProps> = ({ types }) => {
  const {
    quadWeaknesses,
    doubleWeaknesses,
    halfResistances,
    quadResistances,
    immunities,
    regularDamageTypes,
  } = computeDefensiveMatchups(types);

  return (
    <motion.div
      key="matchups"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      className="flex flex-col sm:justify-between gap-3 text-left pt-0.5 sm:h-full"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 shrink-0 px-0.5">
        <div className="space-y-0.5">
          <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200">Defensive Type Matchups</h3>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">Damage multipliers when attacked by move types:</p>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap font-mono text-[10px] font-bold shrink-0">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-900/60 whitespace-nowrap shadow-2xs">
            <span className="font-extrabold">{quadWeaknesses.length + doubleWeaknesses.length}</span> Weak
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900/60 whitespace-nowrap shadow-2xs">
            <span className="font-extrabold">{quadResistances.length + halfResistances.length}</span> Resist
          </span>
          {immunities.length > 0 && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-900/60 whitespace-nowrap shadow-2xs">
              <span className="font-extrabold">{immunities.length}</span> Immune
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="p-3.5 sm:p-4 rounded-2xl bg-rose-50/40 dark:bg-rose-950/20 border border-rose-200/70 dark:border-rose-900/50 flex flex-col gap-2.5 sm:h-full">
          <div className="flex items-center justify-between pb-1 border-b border-rose-200/60 dark:border-rose-900/40 shrink-0">
            <div className="flex items-center gap-1.5 text-xs font-bold text-rose-800 dark:text-rose-300">
              <Zap className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
              <span>Vulnerabilities</span>
            </div>
            <span className="text-[10px] font-mono font-bold text-rose-600 dark:text-rose-400">Takes &gt; 1× DMG</span>
          </div>

          <MultiplierGroup
            label="Extreme Weakness (4×)"
            labelClass="text-rose-700 dark:text-rose-400"
            badgeText="4×"
            types={quadWeaknesses}
          />
          <MultiplierGroup
            label="Weaknesses (2×)"
            labelClass="text-rose-700 dark:text-rose-400"
            badgeText="2×"
            types={doubleWeaknesses}
          />

          {quadWeaknesses.length === 0 && doubleWeaknesses.length === 0 && (
            <div className="flex items-center justify-center text-center p-3 text-xs text-rose-600/80 dark:text-rose-400/80 italic font-medium sm:flex-1">
              No known elemental weaknesses.
            </div>
          )}
        </div>

        <div className="p-3.5 sm:p-4 rounded-2xl bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-200/70 dark:border-emerald-900/50 flex flex-col gap-2.5 sm:h-full">
          <div className="flex items-center justify-between pb-1 border-b border-emerald-200/60 dark:border-emerald-900/40 shrink-0">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
              <Shield className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Resistances & Defenses</span>
            </div>
            <span className="text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400">Takes &le; ½× DMG</span>
          </div>

          <MultiplierGroup
            label="Immunities (0×)"
            labelClass="text-sky-700 dark:text-sky-400"
            badgeText="0×"
            types={immunities}
          />
          <MultiplierGroup
            label="Double Resistance (¼×)"
            labelClass="text-teal-700 dark:text-teal-400"
            badgeText="¼×"
            types={quadResistances}
          />
          <MultiplierGroup
            label="Resistances (½×)"
            labelClass="text-emerald-700 dark:text-emerald-400"
            badgeText="½×"
            types={halfResistances}
          />

          {immunities.length === 0 && quadResistances.length === 0 && halfResistances.length === 0 && (
            <div className="flex items-center justify-center text-center p-3 text-xs text-emerald-600/80 dark:text-emerald-400/80 italic font-medium sm:flex-1">
              No elemental resistances or immunities.
            </div>
          )}
        </div>
      </div>

      <div className="p-2.5 sm:px-3.5 sm:py-2.5 rounded-2xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 shadow-2xs flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 shrink-0">
          <Scale className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
          <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Neutral (1×)</span>
          <span className="font-mono text-[10px] font-bold text-slate-500 dark:text-slate-400 px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            {regularDamageTypes.length}
          </span>
        </div>

        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5 flex-wrap sm:flex-nowrap">
          {regularDamageTypes.map((t) => (
            <span
              key={t}
              className="px-1.5 py-0.5 rounded-md text-[9px] font-bold text-white uppercase tracking-wider shrink-0"
              style={{ backgroundColor: POKEMON_TYPE_THEMES[t].accentHex }}
              title={`${POKEMON_TYPE_THEMES[t].name}: Takes 1× Normal Damage`}
            >
              {t.slice(0, 3)}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

