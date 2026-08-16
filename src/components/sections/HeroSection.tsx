import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Gift, ArrowDown, Cake } from 'lucide-react';
import confetti from 'canvas-confetti';
import { audioService } from '../../services/audioService';

interface HeroSectionProps {
  personName: string;
  onStartCelebration: () => void;
  isRecipient?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  personName,
  onStartCelebration,
  isRecipient = false,
}) => {
  const handleStartCelebration = () => {
    audioService.playCelebrationFanfare();
    audioService.playSparkleChime();

    // Trigger multi-point colorful confetti bursts
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      colors: ['#FF69B4', '#FFB6C1', '#E91E63', '#CE93D8', '#FFD700', '#FFFFFF'],
    };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });

    onStartCelebration();

    // Smooth scroll down to celebration content
    const target = isRecipient ? document.getElementById('message') : document.getElementById('personalize');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-24 pb-16 overflow-hidden"
    >
      {/* Decorative ambient blurred glowing orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-tr from-pink-300/40 via-rose-300/30 to-purple-300/40 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse-glow" />
      <div className="absolute top-1/3 left-10 w-64 h-64 bg-pink-200/50 rounded-full blur-2xl pointer-events-none -z-10 animate-float-slow" />
      <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-rose-200/40 rounded-full blur-2xl pointer-events-none -z-10 animate-float-medium" />

      <div className="max-w-4xl mx-auto z-10 flex flex-col items-center">
        {/* Sweet Intro Pill */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-pill text-birthday-darkrose font-semibold text-xs sm:text-sm tracking-wide shadow-sm mb-6 border border-pink-200/80"
        >
          <Sparkles className="w-4 h-4 text-birthday-rose animate-spin-slow" />
          <span>
            {isRecipient
              ? 'Someone made a little surprise just for you... ✨'
              : "It's a very special day today! ✨"}
          </span>
          <Heart className="w-3.5 h-3.5 fill-birthday-rose text-birthday-rose" />
        </motion.div>

        {/* Animated Cake Art */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, type: 'spring', bounce: 0.4 }}
          className="relative mb-6 group cursor-pointer"
          onClick={handleStartCelebration}
          title="Click the cake!"
        >
          <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-gradient-to-tr from-pink-200 via-rose-100 to-white p-4 shadow-glass flex items-center justify-center border-2 border-white group-hover:scale-105 transition-transform">
            <div className="relative">
              {/* Flame */}
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-4 h-7 bg-gradient-to-t from-orange-500 via-yellow-400 to-yellow-100 rounded-full candle-flame shadow-[0_0_12px_#FF8C00]" />
              {/* Candle */}
              <div className="w-2.5 h-5 bg-gradient-to-b from-white to-pink-200 mx-auto rounded-t-sm shadow-sm" />
              {/* Cake body SVG */}
              <svg
                viewBox="0 0 100 80"
                className="w-16 h-14 sm:w-20 sm:h-16 drop-shadow-md"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Cake Bottom Layer */}
                <rect x="10" y="45" width="80" height="30" rx="8" fill="#FFB6C1" />
                <path d="M10 50 Q 20 60 30 50 Q 40 60 50 50 Q 60 60 70 50 Q 80 60 90 50 L 90 45 L 10 45 Z" fill="#FFFFFF" />
                {/* Cake Middle Frosting */}
                <rect x="20" y="25" width="60" height="25" rx="6" fill="#FF69B4" />
                <path d="M20 30 Q 30 38 40 30 Q 50 38 60 30 Q 70 38 80 30 L 80 25 L 20 25 Z" fill="#FFF0F5" />
                {/* Decorative Sprinkles */}
                <circle cx="28" cy="60" r="2.5" fill="#E91E63" />
                <circle cx="45" cy="63" r="2.5" fill="#FFFFFF" />
                <circle cx="62" cy="58" r="2.5" fill="#FFD700" />
                <circle cx="75" cy="62" r="2.5" fill="#CE93D8" />
                <circle cx="35" cy="38" r="2" fill="#FFFFFF" />
                <circle cx="50" cy="40" r="2" fill="#FFD700" />
                <circle cx="65" cy="38" r="2" fill="#FFFFFF" />
              </svg>
            </div>
          </div>
          {/* Subtle floating heart icons around cake */}
          <span className="absolute -top-2 -right-2 text-xl animate-float-fast">💖</span>
          <span className="absolute -bottom-1 -left-3 text-lg animate-float-medium">🌸</span>
        </motion.div>

        {/* Main Hero Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-gray-900 leading-tight mb-4"
        >
          Happy Birthday,{' '}
          <span className="block sm:inline font-handwriting text-5xl sm:text-7xl md:text-8xl bg-gradient-to-r from-birthday-rose via-birthday-primary to-birthday-darkrose bg-clip-text text-transparent drop-shadow-sm">
            {personName || 'Sweetheart'} ❤️
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="max-w-2xl text-lg sm:text-xl md:text-2xl text-gray-700 font-sans leading-relaxed mb-8"
        >
          Wishing you a day filled with boundless love, endless happiness, and beautiful memories that linger forever ✨
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <button
            onClick={handleStartCelebration}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-birthday-rose via-birthday-primary to-birthday-rose bg-size-200 text-white font-bold text-lg shadow-pink-glow hover:shadow-rose-glow hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 cursor-pointer group"
          >
            <Gift className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            <span>Start the Celebration 🎉</span>
          </button>

          <a
            href="#cake"
            className="w-full sm:w-auto px-6 py-4 rounded-full glass-panel text-birthday-darkrose font-semibold text-base hover:bg-pink-100/70 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 border border-pink-200"
          >
            <Cake className="w-5 h-5 text-birthday-rose" />
            <span>Blow Out Candles 🕯️</span>
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.a
          href="#personalize"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="mt-14 inline-flex flex-col items-center gap-1 text-birthday-darkrose hover:text-birthday-rose transition-colors cursor-pointer group text-xs font-medium"
        >
          <span>Explore Your Surprises</span>
          <ArrowDown className="w-4 h-4 animate-bounce group-hover:translate-y-1 transition-transform" />
        </motion.a>
      </div>
    </section>
  );
};
