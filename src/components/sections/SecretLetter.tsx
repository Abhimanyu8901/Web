import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Sparkles, X, Heart, Stamp } from 'lucide-react';
import { audioService } from '../../services/audioService';

interface SecretLetterProps {
  personName: string;
  customMessage: string;
}

export const SecretLetter: React.FC<SecretLetterProps> = ({
  personName,
  customMessage,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenLetter = () => {
    audioService.playSparkleChime();
    setIsOpen(true);
  };

  const handleClose = () => {
    audioService.playHeartTap();
    setIsOpen(false);
  };

  return (
    <section className="relative py-20 px-4 sm:px-6 max-w-4xl mx-auto text-center z-10">
      <div className="text-center mb-8">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100/90 text-birthday-darkrose text-xs sm:text-sm font-semibold mb-3 border border-pink-200"
        >
          <Mail className="w-4 h-4 text-birthday-rose" />
          <span>Sealed With Love</span>
        </motion.div>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3">
          You have one special letter <span className="font-handwriting text-4xl sm:text-5xl text-birthday-rose">💌</span>
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto text-sm sm:text-base font-sans">
          A confidential love letter written exclusively for your birthday. Tap the wax-sealed envelope to unseal it.
        </p>
      </div>

      {/* Envelope Card Container */}
      <div className="glass-panel rounded-3xl p-8 sm:p-14 shadow-glass border border-pink-200/90 flex flex-col items-center justify-center">
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleOpenLetter}
          className="relative w-64 sm:w-80 h-44 sm:h-52 bg-gradient-to-br from-pink-200 via-rose-100 to-pink-300 rounded-2xl shadow-xl cursor-pointer p-4 flex flex-col items-center justify-center border-2 border-white/80 group select-none"
        >
          {/* Envelope Flap Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 320 200" fill="none">
            <path d="M 0 0 L 160 110 L 320 0" stroke="rgba(233, 30, 99, 0.25)" strokeWidth="2" fill="rgba(255, 255, 255, 0.4)" />
            <path d="M 0 200 L 120 90" stroke="rgba(233, 30, 99, 0.15)" strokeWidth="1.5" />
            <path d="M 320 200 L 200 90" stroke="rgba(233, 30, 99, 0.15)" strokeWidth="1.5" />
          </svg>

          {/* Wax Stamp Seal */}
          <div className="relative z-10 w-14 h-14 rounded-full bg-gradient-to-tr from-rose-600 via-red-500 to-rose-700 shadow-rose-glow flex items-center justify-center text-white border-2 border-yellow-200 group-hover:scale-110 transition-transform">
            <Heart className="w-6 h-6 fill-white" />
          </div>

          <div className="relative z-10 mt-3 text-center">
            <span className="font-handwriting text-2xl text-birthday-darkrose font-bold block">
              For {personName || 'You'} ❤️
            </span>
            <span className="text-[11px] font-sans text-gray-600 uppercase tracking-widest bg-white/80 px-3 py-0.5 rounded-full shadow-sm">
              Tap to unseal
            </span>
          </div>
        </motion.div>
      </div>

      {/* Fullscreen Unfolded Letter Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 260 }}
              className="relative max-w-2xl w-full paper-texture rounded-3xl p-8 sm:p-12 text-left border-4 border-pink-200/90 shadow-2xl my-8"
            >
              {/* Close X button */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-pink-100 hover:bg-pink-200 text-birthday-darkrose transition-colors"
                aria-label="Close Letter"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Top Postage Stamp Decoration */}
              <div className="flex items-start justify-between border-b border-pink-200/80 pb-6 mb-6">
                <div>
                  <span className="text-xs uppercase tracking-widest text-birthday-rose font-bold block">
                    Confidential Birthday Dispatch 💌
                  </span>
                  <h3 className="font-handwriting text-3xl sm:text-4xl text-birthday-darkrose font-bold mt-1">
                    My Dearest {personName || 'Sweetheart'},
                  </h3>
                </div>

                <div className="w-14 h-16 border-2 border-dashed border-pink-300 rounded-lg flex flex-col items-center justify-center bg-pink-50 text-birthday-rose shadow-sm">
                  <Stamp className="w-5 h-5 mb-0.5" />
                  <span className="text-[9px] font-bold uppercase">Love Mail</span>
                </div>
              </div>

              {/* Letter Content */}
              <div className="space-y-4 font-sans text-gray-800 text-base sm:text-lg leading-relaxed sm:leading-loose">
                <p className="font-handwriting text-2xl sm:text-3xl text-gray-900 leading-snug">
                  Happy Birthday to the one who makes this world infinitely softer, brighter, and more meaningful.
                </p>
                <p className="italic text-gray-700">
                  {customMessage}
                </p>
                <p>
                  As you celebrate another incredible revolution around the sun, remember that you are profoundly loved, admired, and cherished beyond measure. May this upcoming chapter bring every happiness you so richly deserve.
                </p>
              </div>

              {/* Letter Sign-off */}
              <div className="mt-8 pt-6 border-t border-pink-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <p className="font-handwriting text-2xl sm:text-3xl text-birthday-rose font-bold">
                    With all my love, always & forever ❤️
                  </p>
                </div>

                <button
                  onClick={handleClose}
                  className="px-6 py-2.5 rounded-full bg-gradient-to-r from-birthday-rose to-birthday-primary text-white font-semibold text-sm shadow-md hover:shadow-pink-glow transition-all"
                >
                  Close Letter ❤️
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
