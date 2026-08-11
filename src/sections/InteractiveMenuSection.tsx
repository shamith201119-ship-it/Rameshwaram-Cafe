import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Plus, Check, Flame, Clock } from 'lucide-react';
import { MenuItem, CursorMode } from '../types';
import { MENU_ITEMS } from '../data/restaurantData';

interface InteractiveMenuSectionProps {
  onCursorChange: (mode: CursorMode) => void;
  isGheeMode: boolean;
  onAddToCart: (item: MenuItem) => void;
}

const CATEGORIES = ['ALL', 'DOSA', 'IDLI', 'VADA', 'PONGAL', 'RICE', 'PADDU', 'BEVERAGES', 'DESSERTS'] as const;

export const InteractiveMenuSection: React.FC<InteractiveMenuSectionProps> = ({
  onCursorChange,
  isGheeMode,
  onAddToCart,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [addedItemIds, setAddedItemIds] = useState<Record<string, boolean>>({});

  const filteredItems =
    activeCategory === 'ALL'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const handleAdd = (item: MenuItem) => {
    onAddToCart(item);
    setAddedItemIds((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedItemIds((prev) => ({ ...prev, [item.id]: false }));
    }, 1500);
  };

  return (
    <section id="menu" className="relative min-h-screen w-full bg-[#090807] text-[#f4efe8] py-16 sm:py-24 px-3.5 sm:px-8 md:px-16 select-none bg-noise">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full border border-[#382b20] bg-[#14100c] text-[10px] sm:text-xs font-mono tracking-widest text-[#d4973b] uppercase mb-3 sm:mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AUTHENTIC SOUTH INDIAN MENU</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif-title text-3xl sm:text-6xl font-black uppercase tracking-tight text-[#f4efe8] mb-3"
          >
            EXPLORE <br className="sm:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4973b] via-[#f1ca63] to-[#e5a83b]">
              OUR ENTIRE MENU.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-editorial text-sm sm:text-lg text-[#c4b5a3] italic px-2"
          >
            Compact, high-speed menu — prepared fresh on roaring hot cast iron tawas with pure cow ghee.
          </motion.p>
        </div>

        {/* Horizontal Category Nav Pill Tabs */}
        <div className="flex items-center justify-start lg:justify-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar snap-x">
          {CATEGORIES.map((cat) => {
            const isActive = cat === activeCategory;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                onMouseEnter={() => onCursorChange('MENU')}
                onMouseLeave={() => onCursorChange('DEFAULT')}
                className={`px-4 py-2 sm:px-5 sm:py-2.5 rounded-full font-serif-title text-[11px] sm:text-xs font-bold tracking-widest uppercase transition-all whitespace-nowrap border shrink-0 cursor-pointer snap-start ${
                  isActive
                    ? isGheeMode
                      ? 'bg-[#f1ca63] text-[#0b0908] border-[#f1ca63] shadow-[0_0_20px_rgba(241,202,99,0.5)]'
                      : 'bg-[#d4973b] text-[#0b0908] border-[#d4973b] shadow-lg shadow-[#d4973b]/20'
                    : 'border-[#2d2218] bg-[#14100c]/80 text-[#a89b8d] hover:text-[#f4efe8] hover:border-[#d4973b]/60'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Compact No-Image Menu Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4"
          >
            {filteredItems.map((item) => {
              const isAdded = addedItemIds[item.id];
              return (
                <div
                  key={item.id}
                  onMouseEnter={() => onCursorChange('VIEW')}
                  onMouseLeave={() => onCursorChange('DEFAULT')}
                  className="group relative rounded-xl sm:rounded-2xl border border-[#2d2218] bg-[#120f0c] p-3 sm:p-5 flex flex-col justify-between hover:border-[#d4973b]/80 transition-all duration-300 shadow-xl overflow-hidden hover:bg-[#18130f]"
                >
                  <div>
                    {/* Top Header: Badge, Category & Price */}
                    <div className="flex items-center justify-between gap-2 mb-1.5 sm:mb-3">
                      <div className="flex items-center gap-1 sm:gap-2 flex-wrap">
                        <span className="px-1.5 py-0.5 rounded bg-[#1a140f] text-[#d4973b] font-mono text-[8.5px] sm:text-[10px] font-bold uppercase border border-[#382b20]">
                          {item.category}
                        </span>
                        {item.badge && (
                          <span className="px-1.5 py-0.5 rounded bg-[#d4973b]/20 text-[#f1ca63] font-mono text-[8.5px] font-bold uppercase border border-[#d4973b]/40">
                            {item.badge}
                          </span>
                        )}
                        {item.isGheeSpecial && (
                          <span className="px-1 py-0.5 rounded bg-[#e5a83b]/20 text-[#e5a83b] font-mono text-[8.5px] font-bold uppercase">
                            ✨ GHEE
                          </span>
                        )}
                      </div>
                      <span className="font-serif-title text-sm sm:text-lg font-bold text-[#f1ca63] shrink-0">
                        ₹{item.price}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-serif-title font-bold text-xs sm:text-base text-[#f4efe8] uppercase mb-1 sm:mb-2 group-hover:text-[#d4973b] transition-colors leading-snug">
                      {item.name}
                    </h3>

                    {/* Description */}
                    <p className="font-sans text-[10.5px] sm:text-xs text-[#a89b8d] leading-normal sm:leading-relaxed mb-2 sm:mb-4 line-clamp-2 sm:line-clamp-none">
                      {item.description}
                    </p>

                    {/* Metadata Tags */}
                    <div className="flex items-center gap-2 text-[9.5px] sm:text-[10px] font-mono text-[#8c7b6b] mb-2.5 sm:mb-4 flex-wrap">
                      {item.preparationTime && (
                        <span className="flex items-center gap-1">
                          <Clock className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#d4973b]" />
                          {item.preparationTime}
                        </span>
                      )}
                      {item.spiciness && (
                        <span className="flex items-center gap-1">
                          <Flame className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#d4973b]" />
                          {item.spiciness}
                        </span>
                      )}
                      {item.calories && (
                        <span className="text-[#a89b8d]">
                          {item.calories}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Add to Cart Button */}
                  <button
                    onClick={() => handleAdd(item)}
                    className={`w-full py-2 sm:py-2.5 rounded-lg sm:rounded-xl font-serif-title text-[11px] sm:text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      isAdded
                        ? 'bg-[#3b5e40] text-[#f4efe8]'
                        : 'bg-[#1e1712] text-[#f4efe8] hover:bg-[#d4973b] hover:text-[#0b0908] border border-[#382b20]'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> ADDED
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" /> ADD TO BAG
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};
