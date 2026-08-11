import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { CursorMode } from '../types';

interface NavbarProps {
  onCursorChange: (mode: CursorMode) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onCursorChange,
  cartCount,
  onOpenCart,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'MENU', href: '#menu' },
    { label: 'COFFEE', href: '#coffee' },
    { label: 'STORY', href: '#story' },
    { label: 'LOCATIONS', href: '#locations' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#080706]/95 backdrop-blur-md border-b border-[#211a14]/60 py-3 sm:py-4 shadow-2xl'
            : 'bg-gradient-to-b from-black/90 via-black/50 to-transparent py-4 sm:py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo - Top Left */}
          <a
            href="#"
            onMouseEnter={() => onCursorChange('ENTER')}
            onMouseLeave={() => onCursorChange('DEFAULT')}
            className="flex items-center gap-2.5 sm:gap-3 group"
          >
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-[#d4973b]/60 bg-[#16120e] text-[#d4973b] flex items-center justify-center font-serif-title text-[11px] sm:text-xs font-bold transition-transform duration-300 group-hover:scale-105 shrink-0">
              RC
            </div>
            <div className="flex flex-col">
              <span className="font-serif-title text-[11px] sm:text-sm font-bold tracking-[0.2em] text-[#f4efe8] uppercase leading-tight truncate">
                THE RAMESHWARAM CAFE
              </span>
              <span className="text-[8px] sm:text-[9px] font-mono tracking-[0.18em] text-[#d4973b] uppercase">
                • BENGALURU •
              </span>
            </div>
          </a>

          {/* Nav Links + Order Button - Desktop Right */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onMouseEnter={() => onCursorChange('DISCOVER')}
                onMouseLeave={() => onCursorChange('DEFAULT')}
                className="text-xs font-bold tracking-[0.2em] uppercase text-[#c4b5a3] hover:text-[#f4efe8] transition-colors py-1"
              >
                {link.label}
              </a>
            ))}

            {/* Order Now Button */}
            <button
              onClick={onOpenCart}
              onMouseEnter={() => onCursorChange('MENU')}
              onMouseLeave={() => onCursorChange('DEFAULT')}
              className="px-5 py-2.5 rounded-full bg-[#d4973b] text-[#0b0908] hover:bg-[#e5a83b] transition-all font-bold text-xs tracking-[0.15em] uppercase flex items-center gap-2 shadow-lg shadow-[#d4973b]/20 hover:scale-105"
            >
              <span>ORDER NOW</span>
              {cartCount > 0 && (
                <span className="w-4 h-4 rounded-full bg-[#0b0908] text-[#f1ca63] text-[9px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Hamburgers */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={onOpenCart}
              className="px-3 py-1.5 rounded-full bg-[#d4973b] text-[#0b0908] font-bold text-xs flex items-center gap-1.5 shadow-md"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              {cartCount > 0 && (
                <span className="text-[10px] font-mono font-bold">({cartCount})</span>
              )}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg border border-[#382b20] bg-[#16120e] text-[#f4efe8] active:scale-95 transition-transform"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5 text-[#d4973b]" /> : <Menu className="w-5 h-5 text-[#f4efe8]" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[#080706]/98 backdrop-blur-2xl flex flex-col justify-between p-8 pt-28 md:hidden"
          >
            <div className="flex flex-col gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-serif-title text-2xl font-bold tracking-widest uppercase text-[#f4efe8] hover:text-[#d4973b] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="pt-8 border-t border-[#2d2218]">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenCart();
                }}
                className="w-full py-4 rounded-xl bg-[#d4973b] text-[#0b0908] font-bold text-sm tracking-widest uppercase flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                ORDER NOW ({cartCount})
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
