import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Coffee, Sparkles, Flame, Droplets, Volume2, Award, Zap, Check } from 'lucide-react';
import { CursorMode, MenuItem } from '../types';
import { ASSETS } from '../data/assets';
import { MENU_ITEMS } from '../data/restaurantData';

interface DegreeCoffeeCraftSectionProps {
  onCursorChange: (mode: CursorMode) => void;
  isGheeMode: boolean;
  onAddToCart?: (item: MenuItem) => void;
}

export const DegreeCoffeeCraftSection: React.FC<DegreeCoffeeCraftSectionProps> = ({
  onCursorChange,
  onAddToCart,
}) => {
  const [frothLevel, setFrothLevel] = useState(80);
  const coffeeItem = MENU_ITEMS.find((m) => m.id === 'bev-1') || MENU_ITEMS[0];

  return (
    <section id="coffee" className="relative min-h-screen w-full bg-[#120a06] text-[#f4efe8] py-12 sm:py-28 px-3.5 sm:px-8 md:px-16 flex flex-col justify-center overflow-hidden select-none bg-noise border-y border-[#331c10]">
      
      {/* Background Coffee Warm Light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[700px] h-[400px] sm:h-[700px] bg-[#e5a83b]/10 rounded-full blur-[120px] sm:blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full border border-[#4d2d1b] bg-[#22130b] text-[10px] sm:text-xs font-mono font-bold tracking-[0.18em] sm:tracking-[0.2em] text-[#e5a83b] uppercase mb-3 sm:mb-4"
          >
            <Coffee className="w-3.5 h-3.5 text-[#e5a83b]" />
            <span>SOUTH INDIAN MORNING RITUAL</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif-title text-2xl sm:text-6xl font-black uppercase tracking-tight text-[#f4efe8]"
          >
            THE 5 AM DEGREE COFFEE. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e5a83b] via-[#f1ca63] to-[#d4973b]">
              BREWED TO PERFECTION.
            </span>
          </motion.h2>

          <p className="mt-2 sm:mt-4 text-xs sm:text-base text-[#c7b5a5] max-w-xl mx-auto font-editorial italic px-2">
            Heavy brass tumblers, 80/20 Chicory-Arabi blend decoction, and boiling full-cream milk poured from shoulder height to create signature velvety foam.
          </p>
        </div>

        {/* Central Interactive Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-center">
          
          {/* Tumbler Artwork & Dynamic Froth Layer (First on Mobile!) */}
          <div className="lg:col-span-6 flex justify-center order-1 lg:order-2 w-full">
            <motion.div
              onMouseEnter={() => onCursorChange('COFFEE')}
              onMouseLeave={() => onCursorChange('DEFAULT')}
              className="relative w-full max-w-md h-64 sm:h-[480px] rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-[#e5a83b]/60 bg-[#22130b] shadow-[0_0_50px_rgba(229,168,59,0.25)] p-2.5 sm:p-4 group"
            >
              <img
                src={ASSETS.coffee.brassTumbler}
                alt="South Indian Degree Filter Coffee"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-xl sm:rounded-2xl group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#120a06] via-transparent to-black/30 pointer-events-none" />

              {/* Dynamic Froth Layer Overlay */}
              <div
                className="absolute inset-x-2.5 bottom-2.5 sm:inset-x-4 sm:bottom-4 rounded-b-xl sm:rounded-b-2xl bg-gradient-to-t from-[#f1ca63]/90 via-[#e5a83b]/70 to-transparent transition-all duration-300 pointer-events-none flex items-end p-3 sm:p-5 text-[#0b0908] font-bold font-mono text-[10px] sm:text-xs uppercase shadow-2xl"
                style={{ height: `${frothLevel}%` }}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-bold tracking-wider truncate">AERATED DEGREE FROTH</span>
                  <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin shrink-0 ml-1" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Left Column: Specs & Coffee Science (Second on Mobile) */}
          <div className="lg:col-span-6 flex flex-col gap-4 sm:gap-6 order-2 lg:order-1">
            
            {/* Main Info Card */}
            <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl border border-[#422618] bg-[#1e110a] shadow-2xl relative overflow-hidden">
              <span className="text-[10px] sm:text-xs font-mono font-bold text-[#e5a83b] uppercase tracking-widest block mb-1.5 sm:mb-2">
                HERITAGE DECOCTION BREW
              </span>
              <h3 className="font-serif-title text-xl sm:text-3xl font-bold uppercase text-[#f4efe8] mb-2 sm:mb-4">
                SOUTH INDIAN DEGREE COFFEE
              </h3>
              <p className="text-xs sm:text-sm text-[#c7b5a5] leading-relaxed mb-4 sm:mb-6">
                Freshly roasted Chikmagalur coffee beans ground coarse and slow-dripped overnight through traditional brass filters. Poured back and forth between Davarah and Tumbler for optimal aeration.
              </p>

              <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-3 sm:pt-6 border-t border-[#3d2315] text-[10px] sm:text-xs font-mono">
                <div className="p-2 sm:p-3 rounded-xl bg-[#28170d] border border-[#452716]">
                  <span className="text-[#a89382] block text-[8.5px] sm:text-[10px] uppercase">BEAN ORIGIN</span>
                  <span className="text-[#e5a83b] font-bold text-[10px] sm:text-xs truncate block">Chikmagalur</span>
                </div>
                <div className="p-2 sm:p-3 rounded-xl bg-[#28170d] border border-[#452716]">
                  <span className="text-[#a89382] block text-[8.5px] sm:text-[10px] uppercase">MILK TEMP</span>
                  <span className="text-[#e5a83b] font-bold text-[10px] sm:text-xs truncate block">92°C Boiling</span>
                </div>
                <div className="p-2 sm:p-3 rounded-xl bg-[#28170d] border border-[#452716]">
                  <span className="text-[#a89382] block text-[8.5px] sm:text-[10px] uppercase">CONTAINER</span>
                  <span className="text-[#e5a83b] font-bold text-[10px] sm:text-xs truncate block">Brass Davarah</span>
                </div>
              </div>
            </div>

            {/* Interactive Froth Meter */}
            <div className="p-3.5 sm:p-6 rounded-xl sm:rounded-2xl border border-[#422618] bg-[#1e110a] flex flex-col gap-2.5 sm:gap-4">
              <div className="flex justify-between items-center text-[11px] sm:text-xs font-mono font-bold text-[#e5a83b]">
                <span className="flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5" />
                  <span>SIMULATE FROTH & AERATION</span>
                </span>
                <span>{frothLevel}% FOAM</span>
              </div>
              <input
                type="range"
                min="40"
                max="100"
                value={frothLevel}
                onChange={(e) => setFrothLevel(Number(e.target.value))}
                className="w-full accent-[#e5a83b] cursor-pointer"
              />
            </div>

            {/* Order Action Button */}
            {onAddToCart && (
              <button
                onClick={() => onAddToCart(coffeeItem)}
                className="w-full py-3.5 sm:py-4 rounded-xl sm:rounded-2xl bg-[#e5a83b] text-[#0b0908] font-serif-title font-extrabold text-xs sm:text-sm uppercase tracking-widest flex items-center justify-center gap-2.5 hover:bg-[#f1ca63] transition-all shadow-xl shadow-[#e5a83b]/20 cursor-pointer active:scale-95"
              >
                <Coffee className="w-4 h-4" />
                <span>ORDER HOT FILTER COFFEE — ₹50</span>
              </button>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};
