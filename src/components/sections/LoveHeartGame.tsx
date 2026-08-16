import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { audioService } from '../../services/audioService';

export const LoveHeartGame: React.FC = () => {
  const [clickCount, setClickCount] = useState(0);
  const [floatingHearts, setFloatingHearts] = useState<{ id: number; x: number; y: number }[]>([]);
  const isGoalReached = clickCount >= 10;

  const handleHeartClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    audioService.playHeartTap();

    // Spawn mini floating heart near click coordinates
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - 20;
    const y = e.clientY - rect.top - 20;
    const newHeartId = Date.now() + Math.random();

    setFloatingHearts((prev) => [...prev, { id: newHeartId, x, y }]);
    setTimeout(() => {
      setFloatingHearts((prev) => prev.filter((h) => h.id !== newHeartId));
    }, 1000);

    const nextCount = clickCount + 1;
    setClickCount(nextCount);

    if (nextCount === 10) {
      audioService.playCelebrationFanfare();
      confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#FF69B4', '#FF1493', '#E91E63', '#FFFFFF', '#FFD700'],
      });
    }
  };

  const handleReset = () => {
    setClickCount(0);
    audioService.playHeartTap();
  };

  return (
    <section className="relative py-16 px-4 sm:px-6 max-w-3xl mx-auto text-center z-10">
      <div className="glass-panel rounded-3xl p-8 sm:p-12 shadow-glass border border-pink-200/90 relative overflow-hidden">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100/90 text-birthday-darkrose text-xs sm:text-sm font-semibold mb-4 border border-pink-200">
          <Sparkles className="w-4 h-4 text-birthday-rose animate-spin-slow" />
          <span>Interactive Love Meter</span>
        </div>

        <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2">
          Tap The Heart <span className="font-handwriting text-3xl sm:text-4xl text-birthday-rose">❤️</span>
        </h3>

        <p className="text-gray-600 text-sm sm:text-base max-w-md mx-auto mb-8 font-sans">
          Tap the big heart to send love! Fill up the meter to unlock a special anniversary blessing.
        </p>

        {/* Big Heart Button */}
        <div className="relative inline-block my-4">
          <motion.button
            onClick={handleHeartClick}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.88 }}
            className={`relative p-8 sm:p-12 rounded-full cursor-pointer focus:outline-none transition-all duration-300 ${
              isGoalReached
                ? 'bg-gradient-to-tr from-birthday-darkrose via-birthday-rose to-birthday-primary shadow-rose-glow animate-heartbeat'
                : 'bg-gradient-to-tr from-pink-200 via-rose-100 to-pink-100 shadow-pink-glow hover:shadow-rose-glow'
            }`}
            aria-label="Tap to add love"
          >
            <Heart
              className={`w-20 h-20 sm:w-28 sm:h-28 transition-colors duration-300 ${
                isGoalReached
                  ? 'fill-white text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]'
                  : 'fill-birthday-rose text-birthday-rose'
              }`}
            />
          </motion.button>

          {/* Floating mini hearts on tap */}
          {floatingHearts.map((h) => (
            <motion.span
              key={h.id}
              initial={{ opacity: 1, y: h.y, x: h.x, scale: 0.8 }}
              animate={{ opacity: 0, y: h.y - 120, x: h.x + (Math.random() * 60 - 30), scale: 1.5 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              className="absolute pointer-events-none text-2xl z-30"
            >
              💖
            </motion.span>
          ))}
        </div>

        {/* Counter Badge */}
        <div className="mt-6 flex flex-col items-center gap-3">
          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-pink-50 border border-pink-200 shadow-inner">
            <span className="font-handwriting text-2xl sm:text-3xl text-birthday-darkrose font-bold">
              ❤️ {clickCount} {clickCount === 1 ? 'Heart' : 'Hearts'}
            </span>
          </div>

          {/* Goal Reached Celebration Banner */}
          <AnimatePresence>
            {isGoalReached && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="mt-4 p-5 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 text-white shadow-xl max-w-md w-full"
              >
                <p className="font-handwriting text-2xl sm:text-3xl font-bold mb-1">
                  10 hearts for 10,000 beautiful moments! ❤️✨
                </p>
                <p className="text-xs sm:text-sm text-pink-100 mb-3">
                  Every beat of your heart brings sunshine into this world!
                </p>
                <button
                  onClick={handleReset}
                  className="px-4 py-1.5 rounded-full bg-white/90 text-birthday-darkrose hover:bg-white text-xs font-semibold shadow-sm inline-flex items-center gap-1.5 transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Tap Again
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
