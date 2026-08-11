import React from 'react';
import { motion } from 'motion/react';
import { Compass, Sparkles } from 'lucide-react';
import { CursorMode } from '../types';
import { ASSETS } from '../data/assets';

interface RameshwaramToBengaluruSectionProps {
  onCursorChange: (mode: CursorMode) => void;
  isGheeMode: boolean;
}

export const RameshwaramToBengaluruSection: React.FC<RameshwaramToBengaluruSectionProps> = ({
  onCursorChange,
}) => {
  return (
    <section id="story" className="relative w-full bg-[#0a0807] text-[#f4efe8] py-24 px-4 sm:px-8 md:px-16 overflow-hidden select-none bg-noise border-b border-[#211a14]">
      
      {/* Background glow path */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] bg-[#d4973b]/10 rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full relative z-10 flex flex-col items-center text-center">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#3d2c1e] bg-[#140f0c] text-xs font-mono font-bold tracking-[0.2em] text-[#d4973b] uppercase mb-4"
        >
          <Compass className="w-3.5 h-3.5 text-[#d4973b]" />
          <span>OUR CULINARY ODYSSEY</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif-title text-4xl sm:text-6xl font-black uppercase tracking-tight text-[#f4efe8] mb-10"
        >
          RAMESHWARAM <span className="text-[#d4973b]">→</span> BENGALURU
        </motion.h2>

        {/* AI Transition Artwork Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          onMouseEnter={() => onCursorChange('DISCOVER')}
          onMouseLeave={() => onCursorChange('DEFAULT')}
          className="relative w-full max-w-5xl rounded-3xl overflow-hidden border-2 border-[#3d2c1e] bg-[#120f0c] shadow-[0_0_80px_rgba(212,151,59,0.15)] group mb-10"
        >
          <img
            src={ASSETS.story.transitionArtwork}
            alt="Rameshwaram to Bengaluru Journey Transition"
            referrerPolicy="no-referrer"
            className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0807] via-transparent to-black/20 pointer-events-none" />

          {/* Subtle Label Overlay */}
          <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 p-4 rounded-2xl bg-[#0a0807]/85 backdrop-blur-md border border-[#382b20] flex items-center justify-between text-xs font-mono text-[#d4973b]">
            <span className="font-bold tracking-widest uppercase flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#d4973b]" />
              COASTAL HERITAGE MEETS METRO PULSE
            </span>
            <span className="text-[#a89b8d] hidden sm:inline">RAMESHWARAM ISLE • BENGALURU HUB</span>
          </div>
        </motion.div>

        {/* Small Note */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto p-6 sm:p-8 rounded-2xl bg-[#120f0c] border border-[#2d2218] text-center shadow-xl"
        >
          <p className="font-editorial text-base sm:text-xl text-[#f4efe8] italic leading-relaxed">
            “From the quiet, holy shores of Rameshwaram island to the energetic avenues of Bengaluru, our journey is guided by one unyielding promise: pure 100% cow ghee, stone-ground batter, and high-heat cast iron tawas served with timeless South Indian warmth.”
          </p>
          <span className="block mt-4 text-xs font-mono font-bold text-[#d4973b] tracking-widest uppercase">
            — THE RAMESHWARAM CAFE NOTE
          </span>
        </motion.div>

      </div>
    </section>
  );
};
