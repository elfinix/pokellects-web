import React from 'react';
import { MapPin } from 'lucide-react';
import { RegionIcon } from '@/shared/components';
import { POKEDEX_COPY, REGIONS, RegionId } from '../Pokedex.constants';

interface RegionFilterBarProps {
  selectedRegion: RegionId;
  onSelectRegion: (region: RegionId) => void;
}

export const RegionFilterBar: React.FC<RegionFilterBarProps> = ({
  selectedRegion,
  onSelectRegion,
}) => {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between px-1 text-xs">
        <div className="flex items-center gap-2 font-bold text-slate-700">
          <MapPin className="w-4 h-4 text-red-600" />
          <span className="font-display tracking-tight text-slate-900 font-bold">{POKEDEX_COPY.regionFilter.heading}</span>
        </div>
        <div className="text-[11px] font-mono text-slate-400 font-semibold">{POKEDEX_COPY.regionFilter.countLabel}</div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-2.5">
        {REGIONS.map((region) => {
          const isActive = selectedRegion === region.id;
          return (
            <button
              key={region.id}
              type="button"
              onClick={() => onSelectRegion(region.id)}
              className={`p-2.5 rounded-xl border transition-all duration-150 ease-out cursor-pointer flex items-center gap-2.5 select-none text-left relative overflow-hidden group active:scale-[0.98] ${
                isActive ? region.activeStyle : region.idleStyle
              }`}
            >
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                  isActive ? 'bg-white/20 text-white' : region.iconBg
                }`}
              >
                <RegionIcon regionId={region.id} active={isActive} />
              </div>

              <div className="min-w-0 flex-1 leading-tight">
                <span className="font-display font-black text-xs truncate block">{region.name}</span>
                <span className={`text-[10px] font-mono font-semibold truncate block mt-0.5 ${isActive ? 'text-white/80' : 'text-slate-400'}`}>
                  {region.badgeRange}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default RegionFilterBar;
