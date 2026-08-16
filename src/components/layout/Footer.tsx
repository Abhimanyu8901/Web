import React from 'react';
import { Heart, Sparkles, ArrowUp, Gift, Camera } from 'lucide-react';

interface FooterProps {
  personName: string;
  onOpenSurprise: () => void;
  onOpenLetter: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  personName,
  onOpenSurprise,
  onOpenLetter,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-20 mt-20 pt-12 pb-16 border-t border-pink-200/60 bg-gradient-to-b from-transparent via-pink-100/40 to-pink-200/60 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
        {/* Heart Icon Badge */}
        <div className="inline-flex p-3 rounded-full bg-white shadow-pink-glow mb-4 text-birthday-rose animate-pulse-glow">
          <Heart className="w-6 h-6 fill-birthday-rose" />
        </div>

        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-birthday-darkrose mb-2">
          Celebrating the Wonderful <span className="font-handwriting text-3xl sm:text-4xl text-birthday-rose">{personName || 'You'}</span>
        </h3>
        
        <p className="max-w-md mx-auto text-sm sm:text-base text-gray-600 mb-8 font-sans">
          May your year ahead be as bright, joyful, and magnificent as the happiness you bring to everyone around you.
        </p>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-10">
          <button
            onClick={onOpenSurprise}
            className="px-5 py-2 rounded-full bg-gradient-to-r from-birthday-rose to-birthday-primary text-white text-sm font-semibold shadow-md hover:shadow-pink-glow hover:scale-105 transition-all flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" /> Secret Surprise Mode
          </button>
          <button
            onClick={onOpenLetter}
            className="px-5 py-2 rounded-full bg-white text-birthday-darkrose border border-pink-300 text-sm font-medium hover:bg-pink-50 hover:scale-105 transition-all flex items-center gap-2 shadow-sm"
          >
            <Gift className="w-4 h-4 text-birthday-rose" /> Read Secret Letter
          </button>
          <a
            href="#memories"
            className="px-5 py-2 rounded-full bg-white text-birthday-darkrose border border-pink-300 text-sm font-medium hover:bg-pink-50 hover:scale-105 transition-all flex items-center gap-2 shadow-sm"
          >
            <Camera className="w-4 h-4 text-birthday-rose" /> Photo Wall
          </a>
        </div>

        {/* Back to top button */}
        <div className="flex flex-col items-center justify-center gap-3 text-xs text-gray-500">
          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-full bg-white/80 hover:bg-white text-birthday-darkrose shadow-sm hover:shadow-md transition-all group"
            title="Scroll to top"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          </button>
          <p className="font-handwriting text-lg text-birthday-darkrose">
            Crafted with all the love in the world ❤️ ✨
          </p>
        </div>
      </div>
    </footer>
  );
};
