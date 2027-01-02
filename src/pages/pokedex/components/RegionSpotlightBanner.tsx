import React, { useRef, useState } from 'react';
import { Check, ChevronDown, MapPin } from 'lucide-react';
import { RegionIcon } from '@/shared/components';
import { Pokemon } from '@/types/pokemon';
import { POKEDEX_COPY, REGION_ID_RANGES, REGIONS, RegionId, RegionIdentity } from '../Pokedex.constants';

interface RegionSpotlightBannerProps {
  selectedRegion: RegionId;
  onSelectRegion: (region: RegionId) => void;
  currentRegionInfo: RegionIdentity & { totalInRegion: number; unlockedInRegion: number; pct: number };
  unlockedCountByRegion: Record<RegionId, number>;
  allPokemon: Pokemon[];
}

export const RegionSpotlightBanner: React.FC<RegionSpotlightBannerProps> = ({
  selectedRegion,
  onSelectRegion,
  currentRegionInfo,
  unlockedCountByRegion,
  allPokemon,
}) => {
  const [isRegionDropdownOpen, setIsRegionDropdownOpen] = useState(false);
  const regionDropdownRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative z-30 p-5 sm:p-6 pl-6 sm:pl-8 rounded-3xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200/90 dark:border-slate-800 cursor-default select-none isolate">
      <div
        className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none z-0"
        style={{ WebkitMaskImage: '-webkit-radial-gradient(white, black)', transform: 'translateZ(0)' }}
      >
        <div
          className="absolute inset-y-0 left-0 w-16 sm:w-24 pointer-events-none opacity-10"
          style={{ background: `linear-gradient(to right, ${currentRegionInfo.accentHex}, transparent)` }}
        />
        <div
          className="absolute -top-4 -left-4 w-16 h-16 rounded-full blur-md pointer-events-none opacity-10"
          style={{ backgroundColor: currentRegionInfo.accentHex }}
        />
        <div
          className="absolute inset-y-0 left-0 -translate-x-full w-full pointer-events-none"
        >
          <div className="absolute -right-[24px] top-0 w-[30px] h-[200%] pointer-events-none overflow-visible">
            <svg
              className="absolute top-0 left-0 w-full h-full fill-current animate-liquid-wave-v2"
              style={{ color: `${currentRegionInfo.accentHex}40` }}
              viewBox="0 0 120 1200"
              preserveAspectRatio="none"
            >
              <path d="M 0,0 L 50,0 Q 95,150 50,300 T 50,600 Q 95,750 50,900 T 50,1200 L 0,1200 Z" />
            </svg>
            <svg
              className="absolute top-0 left-0.5 w-full h-full fill-current animate-liquid-wave-v1"
              style={{ color: currentRegionInfo.accentHex }}
              viewBox="0 0 120 1200"
              preserveAspectRatio="none"
            >
              <path d="M 0,0 L 40,0 Q 85,150 40,300 T 40,600 Q 85,750 40,900 T 40,1200 L 0,1200 Z" />
            </svg>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 select-none"
              style={{
                backgroundColor: `${currentRegionInfo.accentHex}18`,
                color: currentRegionInfo.accentHex,
              }}
            >
              <RegionIcon regionId={currentRegionInfo.id} active={false} />
            </div>

            <div ref={regionDropdownRef} className="relative flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => setIsRegionDropdownOpen(!isRegionDropdownOpen)}
                  className="group inline-flex items-center gap-2 px-2.5 py-1 -ml-2 rounded-xl text-lg sm:text-xl font-black font-display tracking-tight active:scale-[0.98] transition-colors cursor-pointer select-none text-slate-900 dark:text-white hover:bg-slate-100/90 dark:hover:bg-slate-800"
                  title={POKEDEX_COPY.spotlight.switchTitle}
                >
                  <span>
                    {currentRegionInfo.name === 'National'
                      ? POKEDEX_COPY.spotlight.nationalTitle
                      : `${currentRegionInfo.name}${POKEDEX_COPY.spotlight.regionSuffix}`}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-300 ${isRegionDropdownOpen ? 'rotate-180 text-red-600 dark:text-red-400' : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-700 dark:group-hover:text-slate-200'}`}
                  />
                </button>

                <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700">
                  {currentRegionInfo.badgeRange}
                </span>
                <span
                  className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg"
                  style={{
                    backgroundColor: `${currentRegionInfo.accentHex}15`,
                    color: currentRegionInfo.accentHex,
                  }}
                >
                  {currentRegionInfo.era}
                </span>
              </div>

              {isRegionDropdownOpen && (
                <div className="absolute top-full mt-2.5 left-0 z-50 bg-white/98 dark:bg-slate-900/98 backdrop-blur-xl rounded-2xl border border-slate-200/90 dark:border-slate-800 p-3 sm:p-3.5 w-[calc(100vw-3rem)] sm:w-[580px] md:w-[660px] max-h-[320px] sm:max-h-[340px] overflow-y-auto animate-in fade-in zoom-in-95 duration-150 text-slate-900 dark:text-white shadow-2xl">
                  <div className="flex items-center justify-between px-2 py-1 mb-2 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200 font-display">
                        {POKEDEX_COPY.spotlight.dropdownHeading}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono font-semibold text-slate-400 dark:text-slate-500">{POKEDEX_COPY.spotlight.archivesCount}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                    {REGIONS.map((region) => {
                      const isSelected = region.id === selectedRegion;
                      const count = unlockedCountByRegion[region.id] || 0;
                      const [minId, maxId] = REGION_ID_RANGES[region.id];
                      const total =
                        region.id === 'national'
                          ? allPokemon.length
                          : allPokemon.filter((p) => p.id >= minId && p.id <= maxId).length;

                      return (
                        <button
                          key={region.id}
                          type="button"
                          onClick={() => {
                            onSelectRegion(region.id);
                            setIsRegionDropdownOpen(false);
                          }}
                          style={
                            isSelected
                              ? {
                                  backgroundColor: `${region.accentHex}16`,
                                  borderColor: `${region.accentHex}55`,
                                }
                              : undefined
                          }
                          className={`relative overflow-hidden flex items-center justify-between p-2 sm:p-2.5 pl-3.5 sm:pl-4 rounded-xl text-left transition-colors cursor-pointer group isolate border ${
                            isSelected ? '' : 'hover:bg-slate-50 dark:hover:bg-slate-800/80 border-transparent'
                          }`}
                        >
                          <div className="absolute inset-y-0 left-0 w-6 pointer-events-none overflow-hidden select-none z-0">
                            <svg
                              className="absolute inset-y-0 left-0 h-full w-5 opacity-30 pointer-events-none"
                              viewBox="0 0 30 100"
                              preserveAspectRatio="none"
                            >
                              <path d="M 0,0 C 16,20 22,45 14,70 C 8,85 15,95 0,100 Z" fill={region.accentHex} />
                            </svg>
                            <svg
                              className="absolute inset-y-0 left-0 h-full w-2.5 opacity-80 pointer-events-none"
                              viewBox="0 0 20 100"
                              preserveAspectRatio="none"
                            >
                              <path d="M 0,0 C 12,18 15,45 7,72 C 4,86 10,96 0,100 Z" fill={region.accentHex} />
                            </svg>
                          </div>

                          <div className="flex items-center gap-2.5 min-w-0 relative z-10">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${region.iconBg}`}>
                              <RegionIcon regionId={region.id} active={false} />
                            </div>
                            <div className="min-w-0 leading-tight">
                              <span className="text-xs sm:text-sm font-black font-display text-slate-900 dark:text-white truncate block">
                                {region.name}
                              </span>
                              <div className="flex items-center gap-1.5 mt-1">
                                <span
                                  className={`text-[9px] font-bold px-1.5 py-0.5 rounded font-mono ${
                                    isSelected
                                      ? 'bg-white/70 dark:bg-slate-900/60 text-slate-700 dark:text-slate-200'
                                      : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                                  }`}
                                >
                                  {region.era}
                                </span>
                                <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 truncate">
                                  {count}/{total}
                                </span>
                              </div>
                            </div>
                          </div>

                          {isSelected && (
                            <Check
                              className="w-4 h-4 shrink-0 ml-1.5 relative z-10"
                              style={{ color: region.accentHex }}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          <p className="text-xs sm:text-sm leading-relaxed pl-0 sm:pl-13 font-normal text-slate-500 dark:text-slate-400">
            {currentRegionInfo.blurb}
          </p>
        </div>

        <div className="w-full md:w-auto flex flex-col shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-slate-800">
          <div className="w-full space-y-1.5 md:text-right">
            <span className="text-[10px] uppercase font-bold tracking-wider block text-slate-400 dark:text-slate-500">
              {POKEDEX_COPY.spotlight.regionalMastery}
            </span>
            <div className="flex items-center gap-3 w-full">
              <div className="w-full md:w-44 h-2.5 rounded-full overflow-hidden flex-1 md:flex-initial border bg-slate-100 dark:bg-slate-800 border-slate-200/60 dark:border-slate-700">
                <div
                  className="h-full rounded-full transition-all duration-500 ease-out"
                  style={{
                    width: `${Math.max(currentRegionInfo.pct > 0 ? 6 : 0, currentRegionInfo.pct)}%`,
                    backgroundColor: currentRegionInfo.accentHex,
                  }}
                />
              </div>
              <span
                className="text-xs font-black font-mono px-2 py-0.5 rounded-lg shrink-0 text-white"
                style={{ backgroundColor: currentRegionInfo.accentHex }}
              >
                {currentRegionInfo.pct}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
