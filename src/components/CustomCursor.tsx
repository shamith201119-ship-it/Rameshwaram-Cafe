import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { CursorMode } from '../types';

interface CustomCursorProps {
  cursorMode: CursorMode;
  isGheeMode?: boolean;
}

export const CustomCursor: React.FC<CustomCursorProps> = ({ cursorMode }) => {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      setIsTouchDevice(true);
      return;
    }

    document.body.classList.add('custom-cursor-enabled');

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.body.classList.remove('custom-cursor-enabled');
    };
  }, [isVisible]);

  if (isTouchDevice || !isVisible || mousePos.x < 0 || mousePos.y < 0) return null;

  const isHovered = cursorMode !== 'DEFAULT';

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]">
      {/* Outer Subtle Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-[#d4973b]/40 bg-[#d4973b]/5 pointer-events-none"
        animate={{
          x: mousePos.x - (isHovered ? 24 : 12),
          y: mousePos.y - (isHovered ? 24 : 12),
          width: isHovered ? 48 : 24,
          height: isHovered ? 48 : 24,
        }}
        transition={{
          type: 'spring',
          damping: 30,
          stiffness: 400,
          mass: 0.2,
        }}
      />

      {/* Center Precision Dot */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#d4973b] pointer-events-none"
        animate={{
          x: mousePos.x - 3,
          y: mousePos.y - 3,
          scale: isHovered ? 1.5 : 1,
        }}
        transition={{
          type: 'spring',
          damping: 35,
          stiffness: 600,
        }}
      />
    </div>
  );
};
