import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Wand2, Heart, Copy, Check } from 'lucide-react';
import { audioService } from '../../services/audioService';

const WISHES = [
  "May every dream you chase bring you closer to happiness and extraordinary fulfillment.",
  "May your year be filled with laughter that echoes, love that anchors, and unforgettable memories.",
  "May this new chapter be your most radiant, daring, and beautiful adventure yet.",
  "May peace embrace your days and immense joy accompany every step you take.",
  "May you continue to touch lives with your kindness, radiant warmth, and unstoppable spirit.",
  "May the universe conspire to shower you with blessings, boundless love, and sweet surprises.",
  "May every candle on your cake represent a thousand reasons to celebrate being uniquely you.",
  "May today remind you of just how deeply valued, admired, and cherished you are by everyone around you.",
  "May your heart be light, your smiles be wide, and your days be filled with endless good fortune.",
  "May this birthday mark the beginning of your greatest triumphs and happiest milestones.",
  "May you always find beauty in small moments and strength in the love that surrounds you.",
  "May your path ahead be paved with sunshine, sweet miracles, and true serendipity."
];

export const WishGenerator: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const handleNextWish = () => {
    audioService.playSparkleChime();
    setCurrentIndex((prev) => (prev + 1) % WISHES.length);
    setCopied(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(WISHES[currentIndex]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    audioService.playHeartTap();
  };

  return (
    <section id="wishes" className="relative py-20 px-4 sm:px-6 max-w-4xl mx-auto text-center z-10">
      <div className="text-center mb-8">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100/90 text-birthday-darkrose text-xs sm:text-sm font-semibold mb-3 border border-pink-200"
        >
          <Wand2 className="w-4 h-4 text-birthday-rose" />
          <span>Inspirational Blessings</span>
        </motion.div>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3">
          Need a Birthday Wish? <span className="font-handwriting text-4xl sm:text-5xl text-birthday-rose">✨</span>
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto text-sm sm:text-base font-sans">
          Click the button below to generate meaningful, poetic birthday wishes and blessings.
        </p>
      </div>

      <div className="glass-panel rounded-3xl p-8 sm:p-12 shadow-glass border border-pink-200/90 relative overflow-hidden flex flex-col items-center">
        {/* Wish Card */}
        <div className="w-full max-w-2xl min-h-[160px] flex items-center justify-center p-6 sm:p-8 bg-white/80 rounded-2xl border border-pink-200/80 shadow-inner relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: -12 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="text-center"
            >
              <span className="text-xs uppercase tracking-widest text-birthday-rose font-bold block mb-2">
                Wish #{currentIndex + 1} of {WISHES.length}
              </span>
              <p className="font-serif text-xl sm:text-2xl text-gray-800 italic leading-relaxed">
                "{WISHES[currentIndex]}"
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={handleNextWish}
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-birthday-rose to-birthday-primary text-white font-bold text-base shadow-md hover:shadow-pink-glow hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
          >
            <Sparkles className="w-5 h-5 animate-spin-slow" /> Give Me a Wish
          </button>

          <button
            onClick={handleCopy}
            className="px-5 py-3.5 rounded-full bg-white text-birthday-darkrose border border-pink-200 text-sm font-semibold hover:bg-pink-50 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 shadow-sm"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" /> Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-birthday-rose" /> Copy Wish
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
};
