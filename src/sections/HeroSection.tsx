import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Leaf, Flame, Heart, Sparkles } from 'lucide-react';
import { ASSETS } from '../data/assets';
import { CursorMode } from '../types';

interface HeroSectionProps {
  onCursorChange: (mode: CursorMode) => void;
  onOpenCart?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onCursorChange }) => {
  // Mouse position offset for 3D parallax depth
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    // Normalized offset from center between -1 and 1
    const x = (clientX - innerWidth / 2) / (innerWidth / 2);
    const y = (clientY - innerHeight / 2) / (innerHeight / 2);
    setMouseOffset({ x, y });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-screen bg-[#080706] text-[#f4efe8] overflow-hidden flex flex-col justify-between pt-20 sm:pt-24 pb-8 sm:pb-12 select-none"
    >
      {/* Background Atmosphere & Interactive Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-[#080706] to-[#080706] z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-noise opacity-20 pointer-events-none z-10" />

      {/* Parallax Ambient Radial Light */}
      <div
        className="absolute w-[600px] sm:w-[800px] h-[600px] sm:h-[800px] rounded-full pointer-events-none opacity-25 blur-[120px] sm:blur-[150px] transition-transform duration-300 ease-out z-0"
        style={{
          top: '20%',
          left: '30%',
          background: 'radial-gradient(circle, #d4973b 0%, #b84d16 50%, transparent 70%)',
          transform: `translate(${mouseOffset.x * 60}px, ${mouseOffset.y * 60}px)`,
        }}
      />

      {/* Main Hero Container */}
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 w-full relative z-20 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Headline & Action with Parallax Shift */}
          <motion.div
            style={{
              x: mouseOffset.x * 15,
              y: mouseOffset.y * 15,
            }}
            transition={{ type: 'spring', damping: 25, stiffness: 120 }}
            className="lg:col-span-5 flex flex-col items-start gap-4 sm:gap-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#d4973b]/40 bg-[#18130e]/80 text-[10px] sm:text-[11px] font-mono font-bold tracking-[0.2em] text-[#d4973b] uppercase backdrop-blur-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#d4973b] animate-pulse" />
              <span>SOUTH INDIAN SOUL</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display-hero text-3xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight uppercase leading-[0.98] text-[#f4efe8]"
            >
              HOT. <br />
              CRISPY. <br />
              <span className="text-[#d4973b]">MADE FRESH.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xs sm:text-sm text-[#b3a495] max-w-md leading-relaxed"
            >
              Crispy golden ghee dosas, pillow-soft podi idlis, and authentic South Indian soul food crafted fresh every minute on blazing cast-iron tawas.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="pt-1 sm:pt-2 w-full sm:w-auto"
            >
              <a
                href="#menu"
                onMouseEnter={() => onCursorChange('MENU')}
                onMouseLeave={() => onCursorChange('DEFAULT')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full border border-[#d4973b]/60 bg-[#16120e]/90 text-[#f4efe8] hover:bg-[#d4973b] hover:text-[#0b0908] font-bold text-xs tracking-[0.2em] uppercase transition-all duration-300 shadow-xl shadow-[#d4973b]/10 group"
              >
                <span>EXPLORE MENU</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column: Hero Food Photography Frame with Opposite 3D Parallax Shift */}
          <motion.div
            style={{
              x: mouseOffset.x * -25,
              y: mouseOffset.y * -25,
            }}
            transition={{ type: 'spring', damping: 25, stiffness: 120 }}
            className="lg:col-span-7 relative w-full"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full h-[270px] sm:h-[460px] lg:h-[520px] rounded-2xl sm:rounded-3xl overflow-hidden border border-[#2d2218] shadow-2xl bg-[#120f0c] group"
            >
              <img
                src={ASSETS.hero.dosaMain}
                alt="Golden Crispy Dosa on Hot Tawa"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080706] via-transparent to-black/20" />

              {/* Parallax Floating Badge */}
              <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-30 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-[#0e0c0a]/90 backdrop-blur-md border border-[#d4973b]/50 text-[9px] sm:text-[10px] font-mono font-bold text-[#d4973b] uppercase tracking-widest flex items-center gap-1.5 sm:gap-2 shadow-lg">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#d4973b] animate-ping" />
                <span>HOT OFF THE TAWA</span>
              </div>

              {/* Featured Dishes Overlay Bar inside frame bottom */}
              <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-4 sm:left-4 sm:right-4 z-30 p-1.5 sm:p-3 rounded-xl sm:rounded-2xl bg-[#0e0c0a]/90 backdrop-blur-md border border-[#382b20]/80 flex items-center gap-2 overflow-x-auto no-scrollbar">
                <a href="#menu" className="flex items-center gap-2 p-1.5 sm:p-2 rounded-lg sm:rounded-xl bg-[#18130e] hover:bg-[#261d15] transition-colors shrink-0 min-w-[130px] sm:min-w-[140px]">
                  <img src={ASSETS.food.gheePodiMasalaDosa} alt="Dosa" referrerPolicy="no-referrer" className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg object-cover" />
                  <div>
                    <span className="block font-bold text-[10px] sm:text-[11px] text-[#f4efe8] uppercase leading-tight truncate">Benne Dosa</span>
                    <span className="block text-[8px] sm:text-[9px] text-[#a89b8d] truncate">Crispy. Buttery.</span>
                  </div>
                </a>

                <a href="#menu" className="flex items-center gap-2 p-1.5 sm:p-2 rounded-lg sm:rounded-xl bg-[#18130e] hover:bg-[#261d15] transition-colors shrink-0 min-w-[130px] sm:min-w-[140px]">
                  <img src={ASSETS.food.gheePodiIdli} alt="Idli" referrerPolicy="no-referrer" className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg object-cover" />
                  <div>
                    <span className="block font-bold text-[10px] sm:text-[11px] text-[#f4efe8] uppercase leading-tight truncate">Podi Idli</span>
                    <span className="block text-[8px] sm:text-[9px] text-[#a89b8d] truncate">Soft. Spicy.</span>
                  </div>
                </a>

                <a href="#coffee" className="flex items-center gap-2 p-1.5 sm:p-2 rounded-lg sm:rounded-xl bg-[#18130e] hover:bg-[#261d15] transition-colors shrink-0 min-w-[130px] sm:min-w-[140px]">
                  <img src={ASSETS.coffee.brassTumbler} alt="Coffee" referrerPolicy="no-referrer" className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg object-cover" />
                  <div>
                    <span className="block font-bold text-[10px] sm:text-[11px] text-[#f4efe8] uppercase leading-tight truncate">Filter Coffee</span>
                    <span className="block text-[8px] sm:text-[9px] text-[#a89b8d] truncate">Hot. Strong.</span>
                  </div>
                </a>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* Sub-Hero Split Feature Cards */}
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 w-full relative z-20 mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-[#211a14]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
          
          {/* Card 1: Good Food. Simple as that. */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-[#2d2218] bg-[#120f0c] p-5 sm:p-8 flex flex-col justify-between relative overflow-hidden group hover:border-[#d4973b]/40 transition-colors"
          >
            <div className="relative z-10 max-w-md">
              <h3 className="font-display-hero text-xl sm:text-3xl font-bold uppercase tracking-tight text-[#f4efe8] mb-2 sm:mb-3">
                GOOD FOOD. <br />
                <span className="text-[#d4973b] italic font-serif">SIMPLE AS THAT.</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#a89b8d] leading-relaxed mb-4 sm:mb-6">
                We keep it simple. Fresh ingredients, time-tested recipes and lots of love. That's how we cook.
              </p>
              <a
                href="#story"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#f4efe8] uppercase tracking-widest hover:text-[#d4973b] transition-colors"
              >
                <span>OUR STORY</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Coffee Tumbler Preview Image */}
            <div className="absolute right-0 bottom-0 top-0 w-1/2 opacity-25 group-hover:opacity-40 transition-opacity pointer-events-none">
              <img src={ASSETS.coffee.brassTumbler} alt="Filter Coffee" referrerPolicy="no-referrer" className="w-full h-full object-cover object-center" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#120f0c] to-transparent" />
            </div>
          </motion.div>

          {/* Card 2: From Rameshwaram To Bengaluru */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl border border-[#2d2218] bg-[#120f0c] p-5 sm:p-8 flex flex-col justify-between relative overflow-hidden group hover:border-[#d4973b]/40 transition-colors"
          >
            <div className="relative z-10 max-w-md">
              <span className="text-[10px] font-mono tracking-widest text-[#d4973b] uppercase block mb-1">
                FROM RAMESHWARAM
              </span>
              <h3 className="font-display-hero text-xl sm:text-3xl font-bold uppercase tracking-tight text-[#f4efe8] mb-2 sm:mb-3">
                TO BENGALURU
              </h3>
              <p className="text-xs sm:text-sm text-[#a89b8d] leading-relaxed mb-4 sm:mb-6">
                From a small beginning with big dreams, to becoming a part of your everyday life.
              </p>
              <a
                href="#story"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#f4efe8] uppercase tracking-widest hover:text-[#d4973b] transition-colors"
              >
                <span>OUR JOURNEY</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Bengaluru Image */}
            <div className="absolute right-0 bottom-0 top-0 w-1/2 opacity-25 group-hover:opacity-40 transition-opacity pointer-events-none">
              <img src={ASSETS.story.bengaluruCity} alt="Bengaluru" referrerPolicy="no-referrer" className="w-full h-full object-cover object-center" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#120f0c] to-transparent" />
            </div>
          </motion.div>
        </div>

        {/* Bottom Feature Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-3 sm:pt-4 border-t border-[#1a140e] text-center sm:text-left">
          <div className="flex items-center justify-start sm:justify-start gap-3 p-2.5 sm:p-3 rounded-xl bg-[#0d0b09] border border-[#1c1610]">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#1c1610] text-[#d4973b] flex items-center justify-center shrink-0">
              <Leaf className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
            <div>
              <span className="block font-bold text-xs uppercase text-[#f4efe8]">MADE FRESH</span>
              <span className="block text-[10px] text-[#a89b8d]">Every day. Every hour.</span>
            </div>
          </div>

          <div className="flex items-center justify-start sm:justify-start gap-3 p-2.5 sm:p-3 rounded-xl bg-[#0d0b09] border border-[#1c1610]">
            <div className="w-8 h-8 rounded-full bg-[#1c1610] text-[#d4973b] flex items-center justify-center shrink-0">
              <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
            <div>
              <span className="block font-bold text-xs uppercase text-[#f4efe8]">NO SHORTCUTS</span>
              <span className="block text-[10px] text-[#a89b8d]">We cook it the right way.</span>
            </div>
          </div>

          <div className="flex items-center justify-start sm:justify-start gap-3 p-2.5 sm:p-3 rounded-xl bg-[#0d0b09] border border-[#1c1610]">
            <div className="w-8 h-8 rounded-full bg-[#1c1610] text-[#d4973b] flex items-center justify-center shrink-0">
              <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
            <div>
              <span className="block font-bold text-xs uppercase text-[#f4efe8]">MADE WITH CARE</span>
              <span className="block text-[10px] text-[#a89b8d]">For you. Always.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
