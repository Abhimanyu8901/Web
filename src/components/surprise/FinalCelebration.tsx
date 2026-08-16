import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, RotateCcw, Home, Gift, PartyPopper } from 'lucide-react';
import confetti from 'canvas-confetti';
import { FireworksCanvas } from '../common/FireworksCanvas';
import { audioService } from '../../services/audioService';

interface FinalCelebrationProps {
  personName: string;
  onReplay: () => void;
  onClose: () => void;
}

export const FinalCelebration: React.FC<FinalCelebrationProps> = ({
  personName,
  onReplay,
  onClose,
}) => {
  useEffect(() => {
    audioService.playCelebrationFanfare();

    // Trigger grand fireworks and confetti flurry
    const duration = 4000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#FF69B4', '#FF1493', '#E91E63', '#CE93D8', '#FFD700', '#FFFFFF'],
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#FF69B4', '#FF1493', '#E91E63', '#CE93D8', '#FFD700', '#FFFFFF'],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center text-center px-4 sm:px-6 py-12 z-30">
      {/* Background Fireworks */}
      <FireworksCanvas active={true} intensity="intense" />

      {/* Center glowing orb */}
      <div className="absolute w-[500px] h-[500px] bg-gradient-to-tr from-pink-600/30 via-rose-600/20 to-purple-600/30 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse-glow" />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, type: 'spring' }}
        className="max-w-2xl w-full glass-panel-dark rounded-3xl p-8 sm:p-14 border border-pink-400/40 shadow-2xl relative z-20"
      >
        {/* Animated Big Heart Badge */}
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-birthday-rose via-birthday-primary to-birthday-darkrose mx-auto flex items-center justify-center text-white shadow-rose-glow mb-6"
        >
          <Heart className="w-10 h-10 sm:w-12 sm:h-12 fill-white animate-pulse" />
        </motion.div>

        {/* Heading */}
        <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-white mb-4 leading-tight">
          Happy Birthday,{' '}
          <span className="block font-handwriting text-5xl sm:text-7xl text-pink-300 drop-shadow-[0_0_20px_rgba(255,105,180,0.8)] mt-2">
            {personName || 'My Favorite'} ❤️
          </span>
        </h1>

        {/* Emotional Message */}
        <p className="font-sans text-lg sm:text-xl text-pink-100/90 leading-relaxed mb-4">
          "May your life be filled with beautiful moments, endless happiness, and dreams that come true. ✨"
        </p>

        <p className="font-handwriting text-2xl sm:text-3xl text-pink-300 font-bold mb-8">
          This little surprise was made just for you. 💖
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onReplay}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-birthday-rose to-birthday-primary text-white font-bold text-base shadow-pink-glow hover:shadow-rose-glow hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" /> Replay Memories 🔄
          </button>

          <button
            onClick={onClose}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-base border border-pink-400/40 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <Home className="w-5 h-5 text-pink-300" /> Back to Birthday Page 💕
          </button>
        </div>
      </motion.div>
    </div>
  );
};
