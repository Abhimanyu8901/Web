import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface NightTransitionProps {
  isNightMode: boolean;
}

export const NightTransition: React.FC<NightTransitionProps> = ({ isNightMode }) => {
  return (
    <AnimatePresence>
      {isNightMode && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          className="fixed inset-0 pointer-events-none z-0 bg-gradient-to-b from-[#160624]/90 via-[#220830]/90 to-[#0e0217]/95 backdrop-blur-[2px]"
        >
          {/* Ambient Night Stars */}
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              style={{
                top: `${(i * 23) % 100}%`,
                left: `${(i * 31) % 100}%`,
                animationDelay: `${(i % 5) * 0.4}s`,
              }}
              className="absolute w-1 h-1 bg-pink-200 rounded-full animate-sparkle-twinkle opacity-60"
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
