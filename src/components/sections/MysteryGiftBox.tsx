import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Sparkles, RotateCcw, Heart, Star, Quote } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PhotoMemory } from '../../types/birthday';
import { audioService } from '../../services/audioService';

interface MysteryGiftBoxProps {
  personName: string;
  photos: PhotoMemory[];
}

interface SurpriseItem {
  id: string;
  type: 'quote' | 'wish' | 'photo' | 'promise';
  title: string;
  body: string;
  photoUrl?: string;
  icon: string;
}

export const MysteryGiftBox: React.FC<MysteryGiftBoxProps> = ({
  personName,
  photos,
}) => {
  const [boxState, setBoxState] = useState<'closed' | 'opening' | 'opened'>('closed');
  const [currentSurprise, setCurrentSurprise] = useState<SurpriseItem | null>(null);

  const surprisesPool: SurpriseItem[] = [
    {
      id: 's-1',
      type: 'quote',
      title: 'A Golden Truth ✨',
      body: `"In all the world, there is no heart for me like yours. In all the world, there is no love for you like mine."`,
      icon: '💖',
    },
    {
      id: 's-2',
      type: 'wish',
      title: 'A Heartfelt Blessing 🌸',
      body: `May the next 365 days bring you unexpected wonders, deeper laughter, and dreams realized faster than you ever imagined!`,
      icon: '🌟',
    },
    {
      id: 's-3',
      type: 'promise',
      title: 'A Birthday Promise 💌',
      body: `I promise to always celebrate your victories, cheer you up on cloudy days, and remind you how extraordinary you truly are.`,
      icon: '🎁',
    },
    {
      id: 's-4',
      type: 'wish',
      title: 'Infinite Joy & Radiance 🎂',
      body: `Happy Birthday, ${personName || 'Sweetheart'}! May you continue to illuminate every room you walk into with your grace and kindness.`,
      icon: '✨',
    },
  ];

  // If photos exist, add random photo surprises
  if (photos && photos.length > 0) {
    const randomPhoto = photos[Math.floor(Math.random() * photos.length)];
    surprisesPool.push({
      id: `s-photo-${randomPhoto.id}`,
      type: 'photo',
      title: 'A Treasured Memory Unlocked 📸',
      body: randomPhoto.caption || 'A snapshot of pure happiness ❤️',
      photoUrl: randomPhoto.url,
      icon: '📸',
    });
  }

  const handleOpenGift = () => {
    if (boxState !== 'closed') return;

    audioService.playHeartTap();
    setBoxState('opening');

    // Pick random surprise
    const selected = surprisesPool[Math.floor(Math.random() * surprisesPool.length)];
    setCurrentSurprise(selected);

    setTimeout(() => {
      audioService.playCelebrationFanfare();
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#FF69B4', '#E91E63', '#CE93D8', '#FFD700', '#FFFFFF'],
      });
      setBoxState('opened');
    }, 900);
  };

  const handleReset = () => {
    setBoxState('closed');
    setCurrentSurprise(null);
    audioService.playSparkleChime();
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
          <Gift className="w-4 h-4 text-birthday-rose" />
          <span>Interactive Surprise</span>
        </motion.div>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3">
          There is a surprise waiting for you... <span className="font-handwriting text-4xl sm:text-5xl text-birthday-rose">🎁</span>
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto text-sm sm:text-base font-sans">
          Click the magic pink gift box below to unwrap a personalized surprise!
        </p>
      </div>

      <div className="glass-panel rounded-3xl p-8 sm:p-12 shadow-glass border border-pink-200/90 relative overflow-hidden flex flex-col items-center">
        {/* Animated Gift Box Container */}
        <AnimatePresence mode="wait">
          {boxState !== 'opened' ? (
            <motion.div
              key="closed-box"
              animate={
                boxState === 'opening'
                  ? {
                      rotate: [-5, 5, -8, 8, -3, 3, 0],
                      scale: [1, 1.1, 0.95, 1.15, 1],
                    }
                  : {
                      y: [0, -8, 0],
                    }
              }
              transition={
                boxState === 'opening'
                  ? { duration: 0.9, ease: 'easeInOut' }
                  : { duration: 3.5, repeat: Infinity, ease: 'easeInOut' }
              }
              onClick={handleOpenGift}
              className="relative cursor-pointer select-none py-6 group"
            >
              {/* 3D-styled Pink Gift Box Illustration */}
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 flex flex-col items-center justify-center">
                {/* Gift Lid */}
                <motion.div
                  animate={boxState === 'opening' ? { y: -40, opacity: 0 } : { y: 0 }}
                  className="w-48 sm:w-56 h-12 bg-gradient-to-r from-birthday-rose via-birthday-primary to-birthday-darkrose rounded-2xl shadow-lg relative z-20 flex items-center justify-center border-t-2 border-pink-200"
                >
                  {/* Ribbon Bow */}
                  <div className="absolute -top-7 left-1/2 -translate-x-1/2 flex items-center justify-center">
                    <div className="w-9 h-8 rounded-full border-4 border-yellow-300 bg-yellow-200/60 rotate-[-25deg] shadow-sm" />
                    <div className="w-9 h-8 rounded-full border-4 border-yellow-300 bg-yellow-200/60 rotate-[25deg] -ml-3 shadow-sm" />
                    <div className="w-4 h-4 rounded-full bg-yellow-400 absolute shadow-sm" />
                  </div>
                  {/* Vertical gold ribbon strip on lid */}
                  <div className="w-8 h-full bg-gradient-to-r from-yellow-300 to-yellow-400 shadow-sm" />
                </motion.div>

                {/* Gift Body */}
                <div className="w-44 sm:w-52 h-36 bg-gradient-to-b from-pink-400 via-rose-400 to-birthday-darkrose rounded-b-3xl shadow-2xl relative -mt-2 z-10 flex justify-center overflow-hidden border-b-2 border-pink-600">
                  {/* Vertical ribbon on body */}
                  <div className="w-8 h-full bg-gradient-to-r from-yellow-300 to-yellow-400 shadow-sm" />
                  {/* Horizontal ribbon on body */}
                  <div className="absolute top-1/2 -translate-y-1/2 w-full h-8 bg-gradient-to-b from-yellow-300 to-yellow-400 shadow-sm" />
                </div>
              </div>

              <div className="mt-4 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/90 text-birthday-darkrose text-xs font-bold shadow-sm group-hover:scale-105 transition-transform">
                <Sparkles className="w-3.5 h-3.5 text-birthday-rose" /> Click to Unwrap 🎁
              </div>
            </motion.div>
          ) : (
            /* Revealed Surprise Card */
            <motion.div
              key="opened-surprise"
              initial={{ scale: 0.7, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 260 }}
              className="max-w-lg w-full bg-white/95 rounded-3xl p-6 sm:p-8 shadow-2xl border border-pink-200 text-center relative"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-pink-100 to-rose-200 mx-auto flex items-center justify-center text-3xl mb-4 shadow-inner border border-pink-200">
                {currentSurprise?.icon || '🎁'}
              </div>

              <span className="text-xs font-bold uppercase tracking-wider text-birthday-rose bg-pink-50 px-3 py-1 rounded-full border border-pink-200">
                {currentSurprise?.title}
              </span>

              {currentSurprise?.photoUrl && (
                <div className="my-4 rounded-2xl overflow-hidden shadow-md max-h-56 max-w-xs mx-auto border-2 border-white">
                  <img
                    src={currentSurprise.photoUrl}
                    alt="Surprise photo"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <p className="mt-4 font-sans text-gray-800 text-base sm:text-lg italic leading-relaxed">
                {currentSurprise?.body}
              </p>

              <div className="mt-6 pt-4 border-t border-pink-100 flex items-center justify-center">
                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 rounded-full bg-gradient-to-r from-birthday-rose to-birthday-primary text-white font-semibold text-sm shadow-md hover:shadow-pink-glow inline-flex items-center gap-2 hover:scale-105 transition-all"
                >
                  <RotateCcw className="w-4 h-4" /> Open Again 🎁
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
