import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Layers, Droplets, Flame, Check, FlameKindling, UtensilsCrossed } from 'lucide-react';
import { CursorMode } from '../types';
import { ASSETS } from '../data/assets';

interface MainDosaHeroSectionProps {
  onCursorChange: (mode: CursorMode) => void;
  isGheeMode: boolean;
}

const DOSA_LAYERS = [
  {
    id: 'shell',
    title: 'CRISPY CREPE SHELL',
    subtitle: 'Aged Fermented Rice & Urad Batter',
    description: 'Ground fresh daily from parboiled rice, whole black gram, and a touch of fenugreek. Spread ultra-thin over heavy cast-iron tawas and seared until golden, shattering-crisp on the outside.',
    image: ASSETS.hero.dosaMain,
    spec: 'Golden Fermented Crust',
    highlights: ['Natural 14-Hour Fermentation', 'Zero Preservatives or Additives', 'Cast-Iron High Heat Seared']
  },
  {
    id: 'ghee',
    title: '100% PURE DESI GHEE',
    subtitle: 'Golden Sizzling Clarified Butter',
    description: 'Generous ladlefuls of unadulterated hot ghee drizzled directly onto the bubbling dosa. It sizzles into every pore, creating an unforgettable rich aroma and buttery golden crispness.',
    image: ASSETS.ingredients.ghee,
    spec: 'Pure Clarified Butter',
    highlights: ['100% Pure Cow Ghee', 'Sizzling Aromatics', 'Rich Golden Crust']
  },
  {
    id: 'podi',
    title: 'FIERY GUNPOWDER PODI',
    subtitle: 'Signature House-Roasted Spice Blend',
    description: 'Our proprietary blend of toasted lentils, dried Byadgi chilies, roasted sesame seeds, hing, and fresh curry leaves. Stone-ground daily to provide the iconic spicy, smoky crunch.',
    image: ASSETS.food.podi,
    spec: '12-Spice Gunpowder Blend',
    highlights: ['Stone-Ground Every Morning', 'Authentic Byadgi Chili Heat', 'Smoky Toasted Lentil Crunch']
  },
  {
    id: 'chutney',
    title: 'FRESH COCONUT & TOMATO CHUTNEYS',
    subtitle: 'Made Fresh Every 30 Minutes',
    description: 'Served alongside three freshly ground chutneys—creamy coconut with mustard tempering, tangy red tomato garlic chutney, and vibrant mint cilantro—plus piping hot shallot sambar.',
    image: ASSETS.food.chutneys,
    spec: 'Trio Chutney & Hot Sambar',
    highlights: ['Fresh Coconut Ground Every 30 Mins', 'Mustard & Curry Leaf Tempering', 'Served Boiling Hot']
  }
];

export const MainDosaHeroSection: React.FC<MainDosaHeroSectionProps> = ({
  onCursorChange,
  isGheeMode,
}) => {
  const [activeLayerIndex, setActiveLayerIndex] = useState(0);

  const activeLayer = DOSA_LAYERS[activeLayerIndex];

  return (
    <section className="relative min-h-screen w-full bg-[#0a0807] text-[#f4efe8] py-24 px-4 sm:px-8 md:px-16 overflow-hidden select-none bg-noise border-y border-[#211a14]">
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#d4973b]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-[#2d2218] pb-8">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 text-xs font-mono font-bold tracking-[0.25em] text-[#d4973b] uppercase mb-2"
            >
              <Layers className="w-4 h-4 text-[#d4973b]" />
              <span>THE RAMESHWARAM ARCHITECTURE</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-serif-title text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-[#f4efe8]"
            >
              WHAT'S INSIDE. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4973b] via-[#f1ca63] to-[#d4973b]">
                EVERY LAYER EXPLAINED.
              </span>
            </motion.h2>
          </div>

          <p className="font-editorial text-sm sm:text-base text-[#c4b5a3] max-w-md italic">
            Select each element below to uncover the exact ingredients, techniques, and secret spices that give our dosa its legendary crunch and aroma.
          </p>
        </div>

        {/* Interactive Layer Explorer Layout */}
        {/* Mobile Horizontal Layer Tabs (Phone Screen view) */}
        <div className="flex lg:hidden items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-6">
          {DOSA_LAYERS.map((layer, idx) => {
            const isActive = idx === activeLayerIndex;
            return (
              <button
                key={layer.id}
                onClick={() => setActiveLayerIndex(idx)}
                className={`px-4 py-2.5 rounded-xl font-mono text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 border ${
                  isActive
                    ? 'bg-[#d4973b] text-[#0b0908] border-[#d4973b] shadow-lg shadow-[#d4973b]/20'
                    : 'bg-[#14100c] text-[#a89b8d] border-[#2a2017]'
                }`}
              >
                0{idx + 1}. {layer.title.split(' ')[0]}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          
          {/* Left Column: Layer Selection Buttons (Desktop view) */}
          <div className="hidden lg:flex lg:col-span-5 flex-col gap-4">
            {DOSA_LAYERS.map((layer, idx) => {
              const isActive = idx === activeLayerIndex;
              return (
                <button
                  key={layer.id}
                  onClick={() => setActiveLayerIndex(idx)}
                  onMouseEnter={() => onCursorChange('DISCOVER')}
                  onMouseLeave={() => onCursorChange('DEFAULT')}
                  className={`w-full text-left p-5 sm:p-6 rounded-2xl border transition-all duration-300 flex items-start justify-between gap-4 relative overflow-hidden group cursor-pointer ${
                    isActive
                      ? isGheeMode
                        ? 'border-[#f1ca63] bg-[#f1ca63]/15 text-[#f4efe8] shadow-[0_0_30px_rgba(241,202,99,0.25)]'
                        : 'border-[#d4973b] bg-[#16120e] text-[#f4efe8] shadow-2xl'
                      : 'border-[#2a2017] bg-[#100d0a]/60 text-[#a89b8d] hover:border-[#423325] hover:bg-[#14100c]'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span className={`w-8 h-8 rounded-xl flex items-center justify-center font-mono font-bold text-xs shrink-0 transition-colors ${
                      isActive ? 'bg-[#d4973b] text-[#0b0908]' : 'bg-[#1e1711] text-[#a89b8d]'
                    }`}>
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-serif-title font-bold text-sm sm:text-base uppercase tracking-wider mb-1">
                        {layer.title}
                      </h3>
                      <p className="text-xs font-mono text-[#a89b8d]">
                        {layer.subtitle}
                      </p>
                    </div>
                  </div>

                  {isActive && (
                    <Sparkles className="w-5 h-5 text-[#d4973b] shrink-0 animate-pulse mt-1" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Column: Layer Visual & Detail Showcase */}
          <div className="lg:col-span-7 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLayer.id}
                initial={{ opacity: 0, x: 25 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -25 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[#382b20] bg-[#14100c] p-4 sm:p-8 shadow-2xl"
              >
                {/* Background Image Container */}
                <div className="relative w-full h-52 sm:h-96 rounded-xl sm:rounded-2xl overflow-hidden mb-4 sm:mb-6 border border-[#2d2218]">
                  <img
                    src={activeLayer.image}
                    alt={activeLayer.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14100c] via-transparent to-black/20" />

                  {/* Spec Tag */}
                  <div className="absolute top-3 left-3 sm:top-4 sm:left-4 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#0a0807]/90 backdrop-blur-md border border-[#382b20] text-[10px] sm:text-xs font-mono font-bold text-[#d4973b] flex items-center gap-1.5 sm:gap-2 shadow-lg">
                    <Droplets className="w-3.5 h-3.5" />
                    <span>{activeLayer.spec}</span>
                  </div>
                </div>

                {/* Layer Description */}
                <div className="flex flex-col gap-3 sm:gap-4">
                  <div className="flex items-center gap-2 text-[10px] sm:text-xs font-mono text-[#d4973b] uppercase">
                    <UtensilsCrossed className="w-3.5 h-3.5" />
                    <span>LAYER BREAKDOWN</span>
                  </div>
                  
                  <h3 className="font-serif-title text-xl sm:text-3xl font-extrabold uppercase text-[#f4efe8]">
                    {activeLayer.title}
                  </h3>

                  <p className="font-sans text-xs sm:text-base text-[#c4b5a3] leading-relaxed">
                    {activeLayer.description}
                  </p>

                  {/* Bullet Highlights */}
                  <div className="pt-3 sm:pt-4 border-t border-[#281e15] grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
                    {activeLayer.highlights.map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-[11px] sm:text-xs font-mono text-[#f4efe8] bg-[#1a140f] p-2 sm:p-2.5 rounded-xl border border-[#2e2319]">
                        <Check className="w-3.5 h-3.5 text-[#d4973b] shrink-0" />
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};
