import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { audioService } from '../../services/audioService';

interface Balloon {
  id: number;
  word: string;
  color: string;
  isPopped: boolean;
}

const INITIAL_BALLOONS: Balloon[] = [
  { id: 1, word: 'LOVE ❤️', color: 'from-pink-400 to-rose-500', isPopped: false },
  { id: 2, word: 'HAPPINESS ✨', color: 'from-rose-300 to-pink-500', isPopped: false },
  { id: 3, word: 'SUCCESS 🌟', color: 'from-purple-300 to-pink-400', isPopped: false },
  { id: 4, word: 'SMILES 😊', color: 'from-pink-300 to-rose-400', isPopped: false },
  { id: 5, word: 'DREAMS 🌈', color: 'from-pink-400 to-purple-400', isPopped: false },
  { id: 6, word: 'HEALTH 🌿', color: 'from-rose-400 to-pink-600', isPopped: false },
  { id: 7, word: 'MEMORIES 📸', color: 'from-purple-400 to-rose-500', isPopped: false },
];

export const BalloonPopGame: React.FC = () => {
  const [balloons, setBalloons] = useState<Balloon[]>(INITIAL_BALLOONS);

  const allPopped = balloons.every((b) => b.isPopped);

  const handlePop = (id: number, e: React.MouseEvent) => {
    const b = balloons.find((item) => item.id === id);
    if (!b || b.isPopped) return;

    audioService.playBalloonPop();

    // Spawn tiny localized confetti
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    confetti({
      particleCount: 25,
      spread: 60,
      origin: {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight,
      },
      colors: ['#FF69B4', '#E91E63', '#CE93D8', '#FFD700'],
    });

    setBalloons((prev) => {
      const updated = prev.map((item) => (item.id === id ? { ...item, isPopped: true } : item));
      if (updated.every((item) => item.isPopped)) {
        setTimeout(() => {
          audioService.playCelebrationFanfare();
          confetti({
            particleCount: 100,
            spread: 80,
            origin: { y: 0.6 },
            colors: ['#FF69B4', '#FF1493', '#E91E63', '#FFFFFF', '#FFD700'],
          });
        }, 300);
      }
      return updated;
    });
  };

  const handleReset = () => {
    setBalloons(INITIAL_BALLOONS.map((b) => ({ ...b, isPopped: false })));
    audioService.playSparkleChime();
  };

  return (
    <section className="relative py-20 px-4 sm:px-6 max-w-5xl mx-auto text-center z-10">
      <div className="text-center mb-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100/90 text-birthday-darkrose text-xs sm:text-sm font-semibold mb-3 border border-pink-200"
        >
          <Sparkles className="w-4 h-4 text-birthday-rose" />
          <span>Interactive Mini Game</span>
        </motion.div>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3">
          Pop The Birthday Balloons <span className="font-handwriting text-4xl sm:text-5xl text-birthday-rose">🎈</span>
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto text-sm sm:text-base">
          Every balloon holds a hidden gift of love and positivity. Tap each balloon to reveal what this year holds for you!
        </p>
      </div>

      {/* Balloons Stage */}
      <div className="glass-panel rounded-3xl p-6 sm:p-10 shadow-glass border border-pink-200/90 relative">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 sm:gap-6 items-end justify-items-center min-h-[220px]">
          {balloons.map((balloon, index) => {
            const floatDelays = [0, 0.4, 0.2, 0.6, 0.1, 0.5, 0.3];
            const floatDurations = [3.2, 3.8, 3.5, 4.0, 3.4, 3.9, 3.6];

            return (
              <div key={balloon.id} className="flex flex-col items-center">
                <AnimatePresence mode="wait">
                  {!balloon.isPopped ? (
                    <motion.div
                      key="balloon"
                      animate={{
                        y: [0, -12, 0],
                        rotate: [-2, 2, -2],
                      }}
                      transition={{
                        duration: floatDurations[index % floatDurations.length],
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: floatDelays[index % floatDelays.length],
                      }}
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => handlePop(balloon.id, e)}
                      className="cursor-pointer flex flex-col items-center group select-none"
                    >
                      {/* Balloon Shape */}
                      <div
                        className={`w-16 h-20 sm:w-20 sm:h-24 rounded-[50%_50%_50%_50%/40%_40%_60%_60%] bg-gradient-to-tr ${balloon.color} shadow-pink-glow relative flex items-center justify-center border-t border-white/40 group-hover:brightness-110 transition-all`}
                      >
                        {/* Light Reflection */}
                        <div className="absolute top-2 left-3 w-3 h-5 bg-white/40 rounded-full rotate-[-30deg]" />
                        <span className="text-white text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                          Pop! 🎈
                        </span>
                      </div>
                      {/* Knot */}
                      <div className="w-2.5 h-2 bg-pink-400 -mt-0.5 rounded-b-sm" />
                      {/* String */}
                      <div className="w-0.5 h-10 bg-pink-300/60" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="word"
                      initial={{ scale: 0, opacity: 0, y: 10 }}
                      animate={{ scale: 1, opacity: 1, y: 0 }}
                      className="h-28 sm:h-32 flex flex-col items-center justify-center p-3 rounded-2xl bg-white/90 border border-pink-200 shadow-md text-center max-w-[120px]"
                    >
                      <span className="font-handwriting text-xl sm:text-2xl font-bold text-birthday-darkrose">
                        {balloon.word}
                      </span>
                      <span className="text-[10px] text-gray-500 font-sans mt-1">Unlocked ✨</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* All Popped Grand Banner */}
        <AnimatePresence>
          {allPopped && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20 }}
              className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 text-white shadow-xl text-center"
            >
              <h4 className="font-handwriting text-3xl sm:text-4xl font-bold mb-2">
                You deserve all of these and so much more! 💖
              </h4>
              <p className="text-sm sm:text-base text-pink-100 mb-4 max-w-lg mx-auto font-sans">
                May your birthday and every single day ahead be blessed with unlimited love, laughter, and endless good fortune!
              </p>
              <button
                onClick={handleReset}
                className="px-6 py-2.5 rounded-full bg-white text-birthday-darkrose hover:bg-pink-50 font-semibold text-sm shadow-md inline-flex items-center gap-2 transition-all hover:scale-105"
              >
                <RotateCcw className="w-4 h-4" /> Replay Balloon Game
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
