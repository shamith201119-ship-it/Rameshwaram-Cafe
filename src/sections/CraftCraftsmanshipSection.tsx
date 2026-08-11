import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Flame, Droplet, Clock, Sparkles, ShieldCheck } from 'lucide-react';
import { CursorMode } from '../types';
import { ASSETS } from '../data/assets';

interface CraftCraftsmanshipSectionProps {
  onCursorChange: (mode: CursorMode) => void;
  isGheeMode: boolean;
}

const CRAFT_PILLARS = [
  {
    id: 'ghee',
    title: 'PURE DESI GHEE',
    subtitle: '100% Clarified Butter',
    tag: 'THE SOUL',
    description: 'We exclusively use unadulterated, fragrant pure desi ghee. Every dosa is sizzled in rich golden butter that crisps the rice flour to a fragrant perfection without feeling heavy.',
    icon: Droplet,
    image: ASSETS.ingredients.ghee,
    stat: '100%',
    statLabel: 'Pure Desi Ghee',
  },
  {
    id: 'podi',
    title: 'GUNPOWDER PODI',
    subtitle: 'House-Roasted Spice Blend',
    tag: 'THE FIRE',
    description: 'Hand-ground daily from toasted chana dal, urad dal, dried Byadgi red chilies, roasted sesame, and curry leaves. Smearing it hot over melting ghee creates our legendary addictive crunch.',
    icon: Sparkles,
    image: ASSETS.ingredients.podi,
    stat: 'Daily',
    statLabel: 'Fresh Stone Batch',
  },
  {
    id: 'fire',
    title: 'HOT TAWA FIRE',
    subtitle: 'Seasoned Cast Iron',
    tag: 'THE CRUST',
    description: 'Our heavy-gauge cast iron tawas stay red-hot 18 hours a day. High-heat searing locks in steam inside while rendering the outer crepe paper-thin and shattering-crisp.',
    icon: Flame,
    image: ASSETS.ingredients.fire,
    stat: '350°C',
    statLabel: 'Iron Tawa Searing',
  },
  {
    id: 'sambar',
    title: 'SLOW SLOW SAMBAR',
    subtitle: 'Traditional Copper Handi',
    tag: 'THE NECTAR',
    description: 'Simmered in copper handis with small sambar onions, sweet pumpkin, drumsticks, and freshly bruised spices. Balanced perfectly between sweet tamarind and aromatic warmth.',
    icon: Clock,
    image: ASSETS.ingredients.sambar,
    stat: '4 Hours',
    statLabel: 'Slow Simmered',
  },
];

export const CraftCraftsmanshipSection: React.FC<CraftCraftsmanshipSectionProps> = ({
  onCursorChange,
}) => {
  return (
    <section id="details" className="relative w-full bg-[#080706] text-[#f4efe8] py-12 sm:py-28 px-3 sm:px-8 md:px-16 overflow-hidden select-none bg-noise">
      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full border border-[#3d2c1e] bg-[#140f0c] text-[9.5px] sm:text-xs font-mono font-bold tracking-[0.18em] text-[#d4973b] uppercase mb-2.5 sm:mb-4"
          >
            <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#d4973b]" />
            <span>UNCOMPROMISING STANDARDS</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif-title text-2xl sm:text-6xl font-black uppercase tracking-tight text-[#f4efe8]"
          >
            WHY IT TASTES GOOD. <br />
            <span className="text-[#d4973b]">SCROLL THE CRAFT.</span>
          </motion.h2>

          <p className="mt-2 sm:mt-4 text-[11px] sm:text-base text-[#a89b8d] max-w-xl mx-auto px-2">
            No shortcuts, no artificial flavors. Just four unyielding pillars of South Indian culinary perfection.
          </p>
        </div>

        {/* Scrollable Animated Vertical Pillars */}
        <div className="flex flex-col gap-4 sm:gap-16 md:gap-24">
          {CRAFT_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            const isEven = idx % 2 === 0;

            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => onCursorChange('DISCOVER')}
                onMouseLeave={() => onCursorChange('DEFAULT')}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-8 lg:gap-12 items-center rounded-xl sm:rounded-3xl border border-[#2d2218] bg-[#120f0c] p-3.5 sm:p-10 hover:border-[#d4973b]/40 transition-colors shadow-2xl relative overflow-hidden group ${
                  isEven ? '' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Text Content */}
                <div className={`lg:col-span-6 flex flex-col items-start gap-2 sm:gap-4 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="px-2 py-0.5 rounded-full bg-[#211812] text-[8.5px] sm:text-[10px] font-mono font-bold tracking-widest text-[#d4973b] uppercase">
                      {pillar.tag}
                    </span>
                    <span className="text-[9.5px] sm:text-xs font-mono text-[#a89b8d] uppercase">PILLAR 0{idx + 1}</span>
                  </div>

                  <h3 className="font-display-hero text-lg sm:text-5xl font-extrabold uppercase tracking-tight text-[#f4efe8] leading-tight">
                    {pillar.title}
                  </h3>

                  <span className="text-[10px] sm:text-xs font-mono text-[#d4973b] uppercase tracking-wider font-semibold">
                    {pillar.subtitle}
                  </span>

                  <p className="text-[11px] sm:text-base text-[#c7b8a8] leading-relaxed">
                    {pillar.description}
                  </p>

                  <div className="mt-1 sm:mt-4 pt-2 sm:pt-4 border-t border-[#231a12] w-full flex items-center justify-between">
                    <div>
                      <span className="text-base sm:text-3xl font-bold font-mono text-[#d4973b]">{pillar.stat}</span>
                      <span className="block text-[8.5px] sm:text-[10px] font-mono text-[#a89b8d] uppercase">{pillar.statLabel}</span>
                    </div>
                    <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-[#1e1610] border border-[#382a1d] text-[#d4973b] flex items-center justify-center shrink-0">
                      <Icon className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
                    </div>
                  </div>
                </div>

                {/* Image Frame */}
                <div className={`lg:col-span-6 w-full ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="relative w-full h-32 sm:h-80 lg:h-96 rounded-lg sm:rounded-2xl overflow-hidden border border-[#382b20] bg-[#1a140f] group">
                    <img
                      src={pillar.image}
                      alt={pillar.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#120f0c] via-transparent to-black/20 pointer-events-none" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
