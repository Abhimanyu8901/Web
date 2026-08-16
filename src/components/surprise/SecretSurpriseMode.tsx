import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Star } from 'lucide-react';
import { PhotoMemory } from '../../types/birthday';
import { SlideshowControls } from './SlideshowControls';
import { FinalCelebration } from './FinalCelebration';
import { FireworksCanvas } from '../common/FireworksCanvas';
import { audioService } from '../../services/audioService';

interface SecretSurpriseModeProps {
  personName: string;
  photos: PhotoMemory[];
  onClose: () => void;
}

type SlideType =
  | { type: 'photo'; photo: PhotoMemory }
  | { type: 'quote'; text: string; subtext?: string };

export const SecretSurpriseMode: React.FC<SecretSurpriseModeProps> = ({
  personName,
  photos,
  onClose,
}) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showControls, setShowControls] = useState(true);
  const [isFinished, setIsFinished] = useState(false);
  const hideControlsTimeoutRef = useRef<number | null>(null);

  // Generate interweaved slides: Photo -> Quote -> Photo -> Quote
  const emotionalQuotes = [
    `Every moment becomes a beautiful memory when shared with someone as special as you. ❤️`,
    `May your smile always shine this brightly and illuminate the world around you. ✨`,
    `May this new chapter bring you endless happiness, serendipity, and dreams fulfilled. 🌸`,
    `You deserve all the happiness, warmth, and magic in the entire universe. 💖`,
    `Happy Birthday, ${personName || 'Sweetheart'}! Here is to you, always & forever. 🎂❤️`,
  ];

  const slides: SlideType[] = [];
  const maxItems = Math.max(photos.length, 1);
  for (let i = 0; i < maxItems; i++) {
    if (photos[i]) {
      slides.push({ type: 'photo', photo: photos[i] });
    }
    if (emotionalQuotes[i]) {
      slides.push({ type: 'quote', text: emotionalQuotes[i] });
    }
  }

  // Ensure music starts if not playing
  useEffect(() => {
    if (!audioService.getIsMusicPlaying()) {
      audioService.startMusic();
    }
  }, []);

  // Auto advance timer
  useEffect(() => {
    if (!isPlaying || isFinished) return;

    const timer = setInterval(() => {
      setCurrentSlideIndex((prev) => {
        if (prev + 1 >= slides.length) {
          setIsFinished(true);
          return prev;
        }
        return prev + 1;
      });
    }, 5500);

    return () => clearInterval(timer);
  }, [isPlaying, isFinished, slides.length]);

  // Auto-hide controls after inactivity
  const handleMouseMove = () => {
    setShowControls(true);
    if (hideControlsTimeoutRef.current) {
      clearTimeout(hideControlsTimeoutRef.current);
    }
    hideControlsTimeoutRef.current = window.setTimeout(() => {
      setShowControls(false);
    }, 3500);
  };

  const handleNext = () => {
    if (currentSlideIndex + 1 >= slides.length) {
      setIsFinished(true);
    } else {
      setCurrentSlideIndex((prev) => prev + 1);
    }
    audioService.playHeartTap();
  };

  const handlePrev = () => {
    setCurrentSlideIndex((prev) => Math.max(0, prev - 1));
    audioService.playHeartTap();
  };

  const handleReplay = () => {
    setIsFinished(false);
    setCurrentSlideIndex(0);
    setIsPlaying(true);
    audioService.playSparkleChime();
  };

  const currentSlide = slides[currentSlideIndex];

  return (
    <div
      onMouseMove={handleMouseMove}
      className="fixed inset-0 z-50 bg-[#0e0417] text-white flex flex-col justify-between overflow-hidden select-none"
    >
      {/* Cinematic Night Background with Stars and Ambient Fireworks */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#180824] via-[#280a36] to-[#0a0212] -z-20 pointer-events-none" />
      <FireworksCanvas active={true} intensity="ambient" />

      {/* Floating Starfield Canvas / Glow */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        {Array.from({ length: 40 }).map((_, i) => (
          <div
            key={i}
            style={{
              top: `${(i * 17) % 95}%`,
              left: `${(i * 23) % 95}%`,
              animationDuration: `${(i % 3) + 2}s`,
            }}
            className="absolute w-1 h-1 bg-pink-200 rounded-full animate-sparkle-twinkle opacity-70"
          />
        ))}
      </div>

      {/* If finished, show grand celebration */}
      {isFinished ? (
        <FinalCelebration
          personName={personName}
          onReplay={handleReplay}
          onClose={onClose}
        />
      ) : (
        <>
          {/* Top minimal header */}
          <header className="relative z-30 pt-6 px-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-pink-300 animate-spin-slow" />
              <span className="font-handwriting text-2xl text-pink-200">
                Secret Birthday Memories ✨
              </span>
            </div>

            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-pink-200 text-xs font-semibold backdrop-blur-md border border-pink-500/30 transition-all"
            >
              Exit ✕
            </button>
          </header>

          {/* Main Stage: Photo or Quote slide */}
          <main className="relative flex-1 flex items-center justify-center p-4 sm:p-8 z-20">
            <AnimatePresence mode="wait">
              {currentSlide?.type === 'photo' ? (
                <motion.div
                  key={`photo-${currentSlide.photo.id}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 1, ease: 'easeInOut' }}
                  className="relative max-w-4xl w-full flex flex-col items-center justify-center"
                >
                  {/* Photo with Ken Burns slow zoom & soft pink aura */}
                  <div className="relative max-h-[68vh] max-w-full rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(255,105,180,0.35)] border-2 border-pink-400/40 bg-black/50">
                    <img
                      src={currentSlide.photo.url}
                      alt={currentSlide.photo.caption || 'Memory'}
                      className="max-h-[64vh] w-auto max-w-full object-contain ken-burns"
                    />
                  </div>

                  {/* Caption */}
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="mt-5 text-center max-w-xl"
                  >
                    <p className="font-handwriting text-2xl sm:text-4xl text-pink-200 drop-shadow-md">
                      "{currentSlide.photo.caption || 'A beautiful memory ❤️'}"
                    </p>
                  </motion.div>
                </motion.div>
              ) : (
                /* Quote Interlude Slide */
                <motion.div
                  key={`quote-${currentSlideIndex}`}
                  initial={{ opacity: 0, scale: 0.88, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.08, y: -20 }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                  className="max-w-2xl text-center px-6 py-10 glass-panel-dark rounded-3xl border border-pink-400/40 shadow-2xl"
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-birthday-rose to-birthday-primary mx-auto flex items-center justify-center text-white shadow-pink-glow mb-6">
                    <Heart className="w-8 h-8 fill-white animate-pulse" />
                  </div>
                  <p className="font-serif text-2xl sm:text-4xl text-white font-bold leading-relaxed sm:leading-relaxed mb-4">
                    "{currentSlide?.text}"
                  </p>
                  <p className="font-handwriting text-2xl text-pink-300">
                    With all my heart 🌸
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </main>

          {/* Bottom Slideshow Controls (Fade out on inactivity) */}
          <footer
            className={`relative z-30 pb-8 px-4 flex justify-center transition-opacity duration-500 ${
              showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <SlideshowControls
              currentIndex={currentSlideIndex}
              totalSlides={slides.length}
              isPlaying={isPlaying}
              onTogglePlay={() => setIsPlaying(!isPlaying)}
              onNext={handleNext}
              onPrev={handlePrev}
              onClose={onClose}
              onJumpToSlide={(idx) => {
                setCurrentSlideIndex(idx);
                audioService.playHeartTap();
              }}
            />
          </footer>
        </>
      )}
    </div>
  );
};
