import React, { useState, useEffect } from 'react';
import { Play, Pause, ChevronLeft, ChevronRight, X, Music, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { audioService } from '../../services/audioService';

interface SlideshowControlsProps {
  currentIndex: number;
  totalSlides: number;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
  onClose: () => void;
  onJumpToSlide: (idx: number) => void;
}

export const SlideshowControls: React.FC<SlideshowControlsProps> = ({
  currentIndex,
  totalSlides,
  isPlaying,
  onTogglePlay,
  onNext,
  onPrev,
  onClose,
  onJumpToSlide,
}) => {
  const [isMusicPlaying, setIsMusicPlaying] = useState(audioService.getIsMusicPlaying());
  const [visualizerLevels, setVisualizerLevels] = useState<number[]>([40, 60, 85, 50, 70, 90, 45, 65]);

  useEffect(() => {
    // Auto-update visualizer bars from audioService
    const interval = setInterval(() => {
      if (audioService.getIsMusicPlaying()) {
        const data = audioService.getVisualizerData();
        const sample = [
          (data[2] || 30) / 2.5,
          (data[5] || 60) / 2.5,
          (data[8] || 90) / 2.5,
          (data[12] || 45) / 2.5,
          (data[15] || 75) / 2.5,
          (data[18] || 85) / 2.5,
          (data[22] || 50) / 2.5,
          (data[26] || 65) / 2.5,
        ];
        setVisualizerLevels(sample);
        setIsMusicPlaying(true);
      } else {
        setIsMusicPlaying(false);
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const handleToggleMusic = () => {
    const playing = audioService.toggleMusic();
    setIsMusicPlaying(playing);
  };

  return (
    <div className="flex flex-col items-center gap-3 select-none">
      {/* Slide dots and counter */}
      <div className="flex items-center gap-3">
        <span className="text-xs font-semibold text-pink-200 uppercase tracking-widest bg-pink-950/60 px-3 py-1 rounded-full border border-pink-500/30">
          Memory {currentIndex + 1} of {totalSlides}
        </span>

        {/* Dots */}
        <div className="hidden sm:flex items-center gap-1.5">
          {Array.from({ length: totalSlides }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => onJumpToSlide(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                idx === currentIndex
                  ? 'w-6 bg-gradient-to-r from-birthday-rose to-pink-300 shadow-pink-glow'
                  : 'bg-white/30 hover:bg-white/60'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Main Glass Control Bar */}
      <div className="flex items-center gap-2 sm:gap-4 px-5 py-2.5 rounded-full glass-panel-dark border border-pink-400/40 shadow-2xl backdrop-blur-xl">
        {/* Prev Button */}
        <button
          onClick={onPrev}
          className="p-2 sm:p-2.5 rounded-full text-pink-200 hover:text-white hover:bg-pink-900/40 transition-all active:scale-95"
          title="Previous Memory"
          aria-label="Previous Memory"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Play/Pause Button */}
        <button
          onClick={onTogglePlay}
          className="p-3 sm:p-3.5 rounded-full bg-gradient-to-tr from-birthday-rose to-birthday-primary text-white shadow-pink-glow hover:scale-105 active:scale-95 transition-all"
          title={isPlaying ? 'Pause Slideshow' : 'Play Slideshow'}
          aria-label={isPlaying ? 'Pause Slideshow' : 'Play Slideshow'}
        >
          {isPlaying ? <Pause className="w-5 h-5 sm:w-6 sm:h-6 fill-white" /> : <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-white ml-0.5" />}
        </button>

        {/* Next Button */}
        <button
          onClick={onNext}
          className="p-2 sm:p-2.5 rounded-full text-pink-200 hover:text-white hover:bg-pink-900/40 transition-all active:scale-95"
          title="Next Memory"
          aria-label="Next Memory"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <div className="w-px h-6 bg-pink-700/50 mx-1" />

        {/* Music Equalizer Visualizer & Toggle */}
        <button
          onClick={handleToggleMusic}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
            isMusicPlaying
              ? 'bg-pink-900/60 text-pink-200 border border-pink-500/40'
              : 'bg-white/10 text-gray-400 hover:text-white'
          }`}
          title="Toggle Background Music"
        >
          <Music className="w-4 h-4 text-birthday-rose" />
          <div className="flex items-end gap-0.5 h-3.5">
            {visualizerLevels.map((lvl, i) => (
              <span
                key={i}
                style={{ height: isMusicPlaying ? `${Math.max(3, Math.min(14, lvl / 6))}px` : '3px' }}
                className="w-0.5 bg-gradient-to-t from-birthday-rose to-pink-300 rounded-full transition-all duration-75"
              />
            ))}
          </div>
        </button>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="p-2 rounded-full text-pink-300 hover:text-white hover:bg-rose-900/40 transition-all ml-1"
          title="Exit Secret Surprise Mode"
          aria-label="Exit Secret Surprise Mode"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
