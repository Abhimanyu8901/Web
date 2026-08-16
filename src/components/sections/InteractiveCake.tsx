import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Flame, Wind, Wand2, Cake as CakeIcon, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { audioService } from '../../services/audioService';

interface InteractiveCakeProps {
  personName: string;
  onMakeWishAndSurprise: () => void;
}

export const InteractiveCake: React.FC<InteractiveCakeProps> = ({
  personName,
  onMakeWishAndSurprise,
}) => {
  const [candlesLit, setCandlesLit] = useState(true);
  const [wishMade, setWishMade] = useState(false);
  const [smokeActive, setSmokeActive] = useState(false);

  const candleCount = 5;

  const handleBlowOut = () => {
    if (!candlesLit) return;
    audioService.playCandleBlow();
    setCandlesLit(false);
    setSmokeActive(true);

    setTimeout(() => {
      setSmokeActive(false);
    }, 2000);
  };

  const handleRelight = () => {
    audioService.playSparkleChime();
    setCandlesLit(true);
    setWishMade(false);
  };

  const handleMakeWish = () => {
    audioService.playCelebrationFanfare();
    setWishMade(true);

    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#FF69B4', '#FF1493', '#E91E63', '#FFFFFF', '#FFD700'],
    });

    setTimeout(() => {
      onMakeWishAndSurprise();
    }, 1200);
  };

  return (
    <section id="cake" className="relative py-24 px-4 sm:px-6 max-w-4xl mx-auto text-center z-10">
      <div className="text-center mb-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100/90 text-birthday-darkrose text-xs sm:text-sm font-semibold mb-3 border border-pink-200"
        >
          <CakeIcon className="w-4 h-4 text-birthday-rose" />
          <span>Interactive Centerpiece</span>
        </motion.div>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3">
          Make a Birthday Wish <span className="font-handwriting text-4xl sm:text-5xl text-birthday-rose">🎂</span>
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto text-sm sm:text-base font-sans">
          Blow out the glowing candles on your cake, make your secret wish, and step into your grand surprise!
        </p>
      </div>

      <div
        className={`rounded-3xl p-8 sm:p-14 shadow-glass border border-pink-200/90 relative overflow-hidden transition-all duration-700 ${
          !candlesLit ? 'bg-pink-950/20 backdrop-blur-md' : 'glass-panel'
        }`}
      >
        {/* Animated 3-tier Pink Birthday Cake Illustration */}
        <div className="relative py-8 flex flex-col items-center justify-center select-none">
          {/* Candle Flames Row */}
          <div className="flex items-end justify-center gap-5 sm:gap-7 relative z-20 -mb-2">
            {Array.from({ length: candleCount }).map((_, idx) => (
              <div key={idx} className="flex flex-col items-center">
                {/* Flame with flickering animation */}
                <AnimatePresence>
                  {candlesLit && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0, y: -10 }}
                      className="w-4 h-8 bg-gradient-to-t from-orange-500 via-yellow-400 to-yellow-100 rounded-full candle-flame shadow-[0_0_15px_#FF8C00] cursor-pointer"
                      onClick={handleBlowOut}
                      title="Click to blow out"
                    />
                  )}
                </AnimatePresence>

                {/* Smoke particle when blown out */}
                {smokeActive && !candlesLit && (
                  <motion.div
                    initial={{ opacity: 0.8, y: 0, scale: 0.5 }}
                    animate={{ opacity: 0, y: -30, scale: 2 }}
                    transition={{ duration: 1.5 }}
                    className="text-xs text-gray-400 font-bold"
                  >
                    💨
                  </motion.div>
                )}

                {/* Candle Stick */}
                <div className="w-3 h-10 sm:h-12 bg-gradient-to-b from-white via-pink-200 to-pink-300 rounded-t-sm shadow-sm border border-pink-300/60" />
              </div>
            ))}
          </div>

          {/* 3 Tier Cake Stack */}
          <div className="relative flex flex-col items-center z-10">
            {/* Top Tier */}
            <div className="w-36 sm:w-44 h-14 bg-gradient-to-r from-pink-300 via-pink-200 to-pink-300 rounded-t-2xl shadow-md relative overflow-hidden border-2 border-white flex items-center justify-center">
              {/* Dripping Frosting */}
              <div className="absolute top-0 w-full h-4 bg-white rounded-b-xl shadow-inner" />
              <div className="text-birthday-rose font-handwriting text-sm font-bold mt-2">
                For {personName || 'You'} ❤️
              </div>
            </div>

            {/* Middle Tier */}
            <div className="w-52 sm:w-64 h-16 bg-gradient-to-r from-pink-400 via-rose-300 to-pink-400 rounded-t-2xl shadow-lg relative overflow-hidden border-2 border-white -mt-1 flex items-center justify-center">
              {/* Dripping Frosting */}
              <div className="absolute top-0 w-full h-5 bg-white/95 rounded-b-xl shadow-inner flex justify-around">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="w-3 h-4 bg-white rounded-b-full -mt-0.5" />
                ))}
              </div>
              {/* Sprinkles */}
              <div className="flex gap-4 mt-2">
                <span className="w-2 h-2 rounded-full bg-yellow-300 shadow-sm" />
                <span className="w-2 h-2 rounded-full bg-white shadow-sm" />
                <span className="w-2 h-2 rounded-full bg-purple-400 shadow-sm" />
                <span className="w-2 h-2 rounded-full bg-rose-500 shadow-sm" />
                <span className="w-2 h-2 rounded-full bg-yellow-300 shadow-sm" />
              </div>
            </div>

            {/* Bottom Tier */}
            <div className="w-68 sm:w-80 h-20 bg-gradient-to-r from-rose-400 via-birthday-primary to-rose-400 rounded-t-2xl shadow-xl relative overflow-hidden border-2 border-white -mt-1 flex items-center justify-center">
              {/* Dripping Frosting */}
              <div className="absolute top-0 w-full h-6 bg-white rounded-b-2xl shadow-inner flex justify-around">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="w-3.5 h-5 bg-white rounded-b-full -mt-0.5" />
                ))}
              </div>
              <p className="font-handwriting text-xl sm:text-2xl text-white font-bold drop-shadow-md mt-2">
                Happy Birthday! 🎂✨
              </p>
            </div>

            {/* Cake Plate / Stand */}
            <div className="w-80 sm:w-96 h-5 bg-gradient-to-r from-gray-200 via-white to-gray-200 rounded-full shadow-2xl border border-pink-200 -mt-1" />
          </div>
        </div>

        {/* Action Controls */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          {candlesLit ? (
            <button
              onClick={handleBlowOut}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 text-white font-bold text-base sm:text-lg shadow-pink-glow hover:shadow-rose-glow hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
            >
              <Wind className="w-5 h-5" /> Blow Out Candles 🕯️
            </button>
          ) : (
            <button
              onClick={handleRelight}
              className="px-6 py-3.5 rounded-full bg-white text-birthday-darkrose border border-pink-200 text-sm font-semibold hover:bg-pink-50 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 shadow-sm"
            >
              <RotateCcw className="w-4 h-4 text-birthday-rose" /> Relight Candles 🔥
            </button>
          )}

          <button
            onClick={handleMakeWish}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-yellow-400 via-amber-500 to-rose-500 text-white font-bold text-base sm:text-lg shadow-lg hover:shadow-rose-glow hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
          >
            <Wand2 className="w-5 h-5 animate-spin-slow" /> Make a Wish & Launch Surprise ✨
          </button>
        </div>
      </div>
    </section>
  );
};
