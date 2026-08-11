import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Clock, Phone, Star, Navigation, Compass } from 'lucide-react';
import { CursorMode, LocationItem } from '../types';
import { LOCATIONS_DATA } from '../data/restaurantData';
import { StoreMap } from '../components/StoreMap';

interface LocationsSectionProps {
  onCursorChange: (mode: CursorMode) => void;
  isGheeMode: boolean;
}

export const LocationsSection: React.FC<LocationsSectionProps> = ({
  onCursorChange,
  isGheeMode,
}) => {
  const [selectedLocation, setSelectedLocation] = useState<LocationItem>(LOCATIONS_DATA[0]);

  return (
    <section id="locations" className="relative min-h-screen w-full bg-[#080706] text-[#f4efe8] py-16 sm:py-24 px-3.5 sm:px-8 md:px-16 flex flex-col justify-center overflow-hidden select-none bg-noise border-b border-[#211a14]">
      <div className="max-w-7xl mx-auto w-full">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full border border-[#382b20] bg-[#14100c] text-[10px] sm:text-xs font-mono tracking-widest text-[#d4973b] uppercase mb-3 sm:mb-4">
            <Compass className="w-3.5 h-3.5" />
            <span>FIND US NEAR YOU</span>
          </div>

          <h2 className="font-serif-title text-3xl sm:text-6xl font-black uppercase tracking-tight text-[#f4efe8] mb-2 sm:mb-3">
            VISIT <span className="text-[#d4973b]">OUR STORES</span>
          </h2>
          <p className="font-editorial text-sm sm:text-lg text-[#c4b5a3] italic px-2">
            Bengaluru, Hyderabad, and Dubai Mall. Select a location to view on map.
          </p>
        </div>

        {/* Location Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 items-start">
          
          {/* Mobile-Only Horizontal Store Pills Selector */}
          <div className="lg:hidden w-full flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-[#2d2218] mb-1">
            {LOCATIONS_DATA.map((loc) => {
              const isSelected = loc.id === selectedLocation.id;
              return (
                <button
                  key={loc.id}
                  onClick={() => setSelectedLocation(loc)}
                  className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#d4973b] text-[#0b0908] border-[#d4973b] shadow-md shadow-[#d4973b]/20 scale-105'
                      : 'bg-[#14100c] text-[#a89b8d] border-[#2a2017] hover:border-[#382b20]'
                  }`}
                >
                  <MapPin className={`w-3.5 h-3.5 ${isSelected ? 'text-[#0b0908]' : 'text-[#d4973b]'}`} />
                  <span className="uppercase font-serif-title tracking-wider">{loc.name}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded ${isSelected ? 'bg-[#0b0908]/20 text-[#0b0908]' : 'bg-[#211812] text-[#d4973b]'}`}>
                    ★ {loc.rating}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Desktop Outlet Selection Sidebar (Left, hidden on mobile in favor of top pills) */}
          <div className="hidden lg:flex lg:col-span-5 flex-col gap-2.5 sm:gap-3">
            {LOCATIONS_DATA.map((loc) => {
              const isSelected = loc.id === selectedLocation.id;
              return (
                <button
                  key={loc.id}
                  onClick={() => setSelectedLocation(loc)}
                  onMouseEnter={() => onCursorChange('DISCOVER')}
                  onMouseLeave={() => onCursorChange('DEFAULT')}
                  className={`w-full text-left p-3.5 sm:p-5 rounded-2xl border transition-all duration-300 flex items-start justify-between gap-3 sm:gap-4 relative overflow-hidden cursor-pointer ${
                    isSelected
                      ? 'border-[#d4973b] bg-[#16120e] text-[#f4efe8] shadow-2xl shadow-[#d4973b]/10'
                      : 'border-[#2a2017] bg-[#100d0a]/60 text-[#a89b8d] hover:border-[#382b20] hover:bg-[#14100c]'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-serif-title font-bold text-sm sm:text-base text-[#f4efe8] uppercase leading-snug">
                        {loc.name}
                      </span>
                      {loc.isMainOutlet && (
                        <span className="px-1.5 py-0.5 rounded bg-[#d4973b] text-[#0b0908] text-[8px] sm:text-[9px] font-bold uppercase">
                          FLAGSHIP
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] sm:text-xs font-mono text-[#a89b8d] flex items-center gap-1 mb-1">
                      <MapPin className="w-3 h-3 text-[#d4973b] shrink-0" />
                      {loc.city} • {loc.area}
                    </p>
                    <span className="text-[10px] font-mono text-[#8c7b6b] flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#d4973b] shrink-0" />
                      {loc.timing}
                    </span>
                  </div>

                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <div className="flex items-center gap-1 text-xs font-bold text-[#d4973b]">
                      <Star className="w-3.5 h-3.5 fill-[#d4973b]" />
                      <span>{loc.rating}</span>
                    </div>
                    {isSelected && (
                      <span className="text-[8px] sm:text-[9px] font-mono text-[#d4973b] font-bold uppercase tracking-wider">
                        ACTIVE ON MAP
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Map & Outlet Info Card (Right / Main on mobile) */}
          <div className="lg:col-span-7 border border-[#382b20] bg-[#14100c] rounded-2xl sm:rounded-3xl p-3 sm:p-8 shadow-2xl flex flex-col gap-3 sm:gap-6 w-full">
            
            {/* Interactive Map view */}
            <StoreMap
              locations={LOCATIONS_DATA}
              selectedLocation={selectedLocation}
              onSelectLocation={setSelectedLocation}
            />

            {/* Selected Store Details */}
            <div>
              <div className="flex flex-row items-center justify-between gap-2 mb-1.5 sm:mb-2">
                <h3 className="font-serif-title text-base sm:text-2xl font-bold uppercase text-[#f4efe8]">
                  {selectedLocation.name}
                </h3>
                <span className="text-[11px] sm:text-xs font-mono text-[#d4973b] font-bold uppercase shrink-0">
                  📞 {selectedLocation.phone}
                </span>
              </div>

              <p className="font-sans text-[11px] sm:text-xs text-[#a89b8d] mb-2.5 sm:mb-4">
                {selectedLocation.address}
              </p>

              <div className="flex flex-wrap gap-1 sm:gap-2 mb-3 sm:mb-6">
                {selectedLocation.features.map((feat, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-[#1e1712] border border-[#382b20] text-[9.5px] sm:text-xs font-mono text-[#d4973b]"
                  >
                    ✓ {feat}
                  </span>
                ))}
              </div>

              <div className="pt-3 sm:pt-4 border-t border-[#2d2218] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3">
                <div className="text-[11px] sm:text-xs font-mono text-[#a89b8d]">
                  <span>TIMINGS: </span>
                  <span className="text-[#f4efe8] font-bold">{selectedLocation.timing}</span>
                </div>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${selectedLocation.coordinates.lat},${selectedLocation.coordinates.lng}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto justify-center px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-[#d4973b] text-[#0b0908] font-serif-title text-[11px] sm:text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 sm:gap-2 hover:bg-[#e5a83b] transition-all shadow-lg shadow-[#d4973b]/20"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  OPEN GOOGLE MAPS
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
