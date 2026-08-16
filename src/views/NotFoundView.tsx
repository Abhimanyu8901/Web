import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Plus, Home } from 'lucide-react';

export const NotFoundView: React.FC = () => {
  const handleGoCreate = () => {
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#FFF0F5] via-[#FCE4EC] to-[#FFD1DC] text-center p-6 select-none relative overflow-hidden">
      {/* Decorative ambient glowing orbs */}
      <div className="absolute w-96 h-96 bg-pink-300/40 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse-glow" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-md w-full glass-panel rounded-3xl p-8 sm:p-12 shadow-glass border border-pink-200 text-center"
      >
        <div className="w-20 h-20 rounded-full bg-pink-100 mx-auto flex items-center justify-center text-3xl mb-4 border border-pink-200 shadow-sm">
          🎂💔
        </div>

        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
          Oops! This birthday surprise couldn't be found <span className="font-handwriting text-3xl text-birthday-rose">💕</span>
        </h2>

        <p className="text-gray-600 text-sm sm:text-base font-sans mb-8 leading-relaxed">
          The link may have expired, been mistyped, or removed. You can create a new personalized birthday surprise anytime!
        </p>

        <div className="flex flex-col gap-3">
          <button
            onClick={handleGoCreate}
            className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-birthday-rose via-birthday-primary to-birthday-darkrose text-white font-bold text-sm shadow-pink-glow hover:shadow-rose-glow hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" /> Create a Birthday Surprise ✨
          </button>
        </div>
      </motion.div>
    </div>
  );
};
