import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Compass, Star, HeartHandshake, Quote } from 'lucide-react';
import { CursorMode } from '../types';
import { ASSETS } from '../data/assets';

interface KalamStorySectionProps {
  onCursorChange: (mode: CursorMode) => void;
  isGheeMode: boolean;
}

export const KalamStorySection: React.FC<KalamStorySectionProps> = ({
  onCursorChange,
}) => {
  return (
    <section className="relative w-full bg-[#080706] text-[#f4efe8] py-12 sm:py-28 px-3.5 sm:px-8 md:px-16 overflow-hidden select-none bg-noise border-b border-[#211a14]">
      
      {/* Subtle ambient light */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-[#d4973b]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto border border-[#382b20] rounded-2xl sm:rounded-3xl bg-[#120f0c] p-4 sm:p-14 lg:p-16 relative shadow-2xl overflow-hidden">
        
        {/* Top Tag */}
        <div className="flex items-center gap-2 text-[10px] sm:text-xs font-mono font-bold tracking-[0.2em] text-[#d4973b] uppercase mb-4 sm:mb-8">
          <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#d4973b]" />
          <span>OUR GUIDING LIGHT</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-14 items-center">
          
          {/* Image Frame — First on Mobile (order-1 lg:order-2) */}
          <div className="lg:col-span-5 order-1 lg:order-2 relative h-56 sm:h-96 rounded-xl sm:rounded-2xl overflow-hidden border border-[#382b20] shadow-2xl group w-full">
            <img
              src={ASSETS.story.kalamLegacy}
              alt="Dr APJ Abdul Kalam Rameshwaram Legacy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#120f0c] via-transparent to-black/30" />
            <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 p-2.5 sm:p-3 rounded-xl bg-[#0a0807]/90 backdrop-blur-md border border-[#382b20] text-[10px] sm:text-xs font-mono text-[#d4973b] flex items-center justify-between">
              <span>RAMESHWARAM SPIRIT</span>
              <HeartHandshake className="w-4 h-4 text-[#d4973b]" />
            </div>
          </div>

          {/* Left Column: Kalam Inspiration Text — Second on Mobile (order-2 lg:order-1) */}
          <div className="lg:col-span-7 order-2 lg:order-1 flex flex-col gap-4 sm:gap-6">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-serif-title text-3xl sm:text-6xl font-black uppercase tracking-tight text-[#f4efe8] leading-[0.98]"
            >
              DREAM. <br />
              BUILD. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4973b] via-[#f1ca63] to-[#d4973b]">
                SERVE.
              </span>
            </motion.h2>

            <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-[#1a140f] border border-[#382b20] flex items-start gap-2.5 sm:gap-3">
              <Quote className="w-5 h-5 sm:w-6 sm:h-6 text-[#d4973b] shrink-0 mt-0.5 opacity-80" />
              <div>
                <p className="font-editorial text-xs sm:text-lg text-[#f4efe8] italic leading-relaxed">
                  “You have to dream before your dreams can come true. Excellence is a continuous process and not an accident.”
                </p>
                <span className="block mt-1.5 sm:mt-2 text-[10px] sm:text-xs font-mono font-bold text-[#d4973b] uppercase">
                  — Dr. A.P.J. Abdul Kalam (Born in Rameshwaram)
                </span>
              </div>
            </div>

            <p className="font-sans text-xs sm:text-base text-[#c4b5a3] leading-relaxed">
              Born in the humble coastal island of Rameshwaram, India's beloved 'Missile Man' and former President, Dr. A.P.J. Abdul Kalam, taught us that true greatness lies in simplicity, unyielding discipline, and selfless service.
            </p>

            <p className="font-sans text-xs sm:text-base text-[#a89b8d] leading-relaxed">
              We carry his Rameshwaram spirit into our kitchens every single morning—cooking clean, unadulterated food with passion and serving every guest with genuine warmth and respect.
            </p>

            {/* Core Values Pillars */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-3 sm:pt-4 border-t border-[#2a2017]">
              <div className="p-2 sm:p-3 rounded-xl bg-[#18120d] border border-[#2d2218]">
                <span className="block text-[10px] sm:text-xs font-bold font-mono text-[#d4973b] uppercase">SIMPLICITY</span>
                <span className="text-[9px] sm:text-[10px] text-[#a89b8d] block truncate">Pure ingredients</span>
              </div>
              <div className="p-2 sm:p-3 rounded-xl bg-[#18120d] border border-[#2d2218]">
                <span className="block text-[10px] sm:text-xs font-bold font-mono text-[#d4973b] uppercase">EXCELLENCE</span>
                <span className="text-[9px] sm:text-[10px] text-[#a89b8d] block truncate">No compromise</span>
              </div>
              <div className="p-2 sm:p-3 rounded-xl bg-[#18120d] border border-[#2d2218]">
                <span className="block text-[10px] sm:text-xs font-bold font-mono text-[#d4973b] uppercase">SERVICE</span>
                <span className="text-[9px] sm:text-[10px] text-[#a89b8d] block truncate">Warm hospitality</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
