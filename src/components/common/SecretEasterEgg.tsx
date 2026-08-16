import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, X, Lock } from 'lucide-react';
import confetti from 'canvas-confetti';
import { audioService } from '../../services/audioService';

interface SecretEasterEggProps {
  name: string;
}

export const SecretEasterEgg: React.FC<SecretEasterEggProps> = ({ name }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleOpen = () => {
    audioService.playSparkleChime();
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.9, x: 0.95 },
      colors: ['#FF69B4', '#E91E63', '#CE93D8', '#FFD700'],
    });
    setIsOpen(true);
  };

  return (
    <>
      {/* Hidden floating mysterious icon in bottom corner with soft shimmer */}
      <div className="fixed bottom-5 right-5 z-40">
        <motion.button
          onClick={handleOpen}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          whileHover={{ scale: 1.25, rotate: 15 }}
          whileTap={{ scale: 0.9 }}
          className="relative w-9 h-9 rounded-full bg-gradient-to-tr from-birthday-rose to-birthday-primary p-2 text-white shadow-pink-glow flex items-center justify-center cursor-pointer group opacity-75 hover:opacity-100 transition-opacity"
          title="✨"
          aria-label="Secret surprise easter egg"
        >
          <Sparkles className="w-4 h-4 text-white animate-spin-slow" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-yellow-300 rounded-full animate-ping" />
        </motion.button>
      </div>

      {/* Secret Popup Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative max-w-md w-full glass-panel rounded-3xl p-6 sm:p-8 text-center shadow-2xl border border-pink-200"
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-pink-100 hover:bg-pink-200 text-pink-700 transition-colors"
                aria-label="Close secret popup"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-tr from-birthday-rose to-birthday-soft flex items-center justify-center mb-4 text-white shadow-pink-glow">
                <Heart className="w-8 h-8 fill-white animate-heartbeat" />
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-100/80 text-birthday-darkrose text-xs font-semibold uppercase tracking-wider mb-2">
                <Lock className="w-3.5 h-3.5" /> Secret Easter Egg Unlocked
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-birthday-darkrose mb-3">
                You found a secret! 🤫❤️
              </h3>

              <div className="bg-pink-50/70 border border-pink-200/80 rounded-2xl p-5 mb-5 text-gray-700 text-sm sm:text-base leading-relaxed font-sans shadow-inner">
                <p className="italic font-handwriting text-2xl text-birthday-rose mb-2">
                  Dear {name || 'Lovely'},
                </p>
                <p>
                  "Out of 8 billion people on this planet, having you in my life is my favorite miracle. 
                  May every wish you make today come true tenfold!"
                </p>
                <div className="mt-3 text-right font-handwriting text-xl text-birthday-darkrose">
                  Forever cheering for you 🌸
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setIsOpen(false)}
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-birthday-rose to-birthday-primary text-white font-medium shadow-md hover:shadow-pink-glow transition-shadow text-sm"
              >
                Keep the secret ❤️
              </motion.button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
