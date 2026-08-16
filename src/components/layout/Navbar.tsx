import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, Volume2, VolumeX, Menu, X, Sparkles, Moon, Sun, Heart } from 'lucide-react';
import { audioService } from '../../services/audioService';

interface NavbarProps {
  personName: string;
  isNightMode: boolean;
  onToggleNightMode: () => void;
  onStartSurprise: () => void;
  onCreateShareLink?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  personName,
  isNightMode,
  onToggleNightMode,
  onStartSurprise,
  onCreateShareLink,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [volume, setVolume] = useState(0.6);
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleMusic = () => {
    const playing = audioService.toggleMusic();
    setIsMusicPlaying(playing);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    audioService.setVolume(val);
  };

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Memories', href: '#memories' },
    { name: 'Message', href: '#message' },
    { name: 'Wishes', href: '#wishes' },
    { name: 'Cake', href: '#cake' },
    { name: 'Countdown', href: '#countdown' },
    { name: 'Journey', href: '#timeline' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? isNightMode
            ? 'glass-panel-dark py-2.5 shadow-lg'
            : 'glass-panel py-2.5 shadow-md'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Brand / Logo */}
        <a
          href="#hero"
          className="flex items-center gap-2 group cursor-pointer focus:outline-none"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-birthday-rose to-birthday-soft flex items-center justify-center text-white shadow-pink-glow group-hover:scale-110 transition-transform">
            <Heart className="w-4 h-4 fill-white" />
          </div>
          <div className="flex flex-col">
            <span
              className={`font-serif font-bold text-lg tracking-wide ${
                isNightMode ? 'text-pink-200' : 'text-birthday-darkrose'
              }`}
            >
              Happy Birthday, <span className="text-birthday-rose font-handwriting text-2xl">{personName || 'You'}</span>
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1.5 lg:gap-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                isNightMode
                  ? 'text-pink-200 hover:text-white hover:bg-pink-900/40'
                  : 'text-gray-700 hover:text-birthday-darkrose hover:bg-pink-100/60'
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Controls (Music, Night Mode, Surprise Trigger) */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Music Toggle with Mini Equalizer */}
          <div className="relative">
            <button
              onClick={handleToggleMusic}
              onMouseEnter={() => setShowVolumeSlider(true)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                isMusicPlaying
                  ? 'bg-gradient-to-r from-birthday-rose to-birthday-primary text-white shadow-pink-glow'
                  : isNightMode
                  ? 'bg-pink-950/60 text-pink-300 border border-pink-700/50 hover:bg-pink-900/50'
                  : 'bg-white/80 text-gray-700 border border-pink-200 hover:bg-pink-50'
              }`}
              title={isMusicPlaying ? 'Pause Romantic Music' : 'Play Romantic Music'}
              aria-label="Toggle background music"
            >
              <Music className={`w-3.5 h-3.5 ${isMusicPlaying ? 'animate-bounce' : ''}`} />
              <span className="hidden sm:inline">{isMusicPlaying ? 'Playing 🎵' : 'Music 🎵'}</span>
              {isMusicPlaying && (
                <div className="flex items-end gap-0.5 h-3 ml-0.5">
                  <span className="w-0.5 bg-white rounded-full animate-[pulse_0.6s_ease-in-out_infinite] h-2" />
                  <span className="w-0.5 bg-white rounded-full animate-[pulse_0.4s_ease-in-out_infinite] h-3" />
                  <span className="w-0.5 bg-white rounded-full animate-[pulse_0.8s_ease-in-out_infinite] h-1.5" />
                </div>
              )}
            </button>

            {/* Volume Hover Dropdown */}
            {showVolumeSlider && (
              <div
                onMouseLeave={() => setShowVolumeSlider(false)}
                className="absolute right-0 top-full mt-2 p-2 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-pink-200 flex items-center gap-2 z-50 min-w-[120px]"
              >
                {volume === 0 ? (
                  <VolumeX className="w-4 h-4 text-pink-400" />
                ) : (
                  <Volume2 className="w-4 h-4 text-birthday-rose" />
                )}
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={volume}
                  onChange={handleVolumeChange}
                  className="w-16 accent-birthday-rose h-1.5 bg-pink-100 rounded-lg cursor-pointer"
                />
              </div>
            )}
          </div>

          {/* Create Shareable Link Button (Creator Mode Only) */}
          {onCreateShareLink && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onCreateShareLink}
              className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-birthday-rose to-birthday-primary text-white text-xs font-bold shadow-pink-glow hover:shadow-rose-glow transition-all flex items-center gap-1.5 cursor-pointer"
              title="Generate shareable link for recipient"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Share Link 🔗</span>
              <span className="lg:hidden">Link 🔗</span>
            </motion.button>
          )}

          {/* Night Mode Toggle */}
          <button
            onClick={onToggleNightMode}
            className={`p-2 rounded-full transition-all ${
              isNightMode
                ? 'bg-purple-900/60 text-yellow-300 border border-purple-500/50 hover:bg-purple-800/60'
                : 'bg-white/80 text-gray-700 border border-pink-200 hover:bg-pink-50'
            }`}
            title={isNightMode ? 'Turn lights on' : 'Turn lights off 🌙'}
            aria-label="Toggle Night Mode"
          >
            {isNightMode ? <Sun className="w-4 h-4 text-yellow-300" /> : <Moon className="w-4 h-4 text-birthday-rose" />}
          </button>

          {/* Secret Surprise Quick Launch Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onStartSurprise}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-birthday-rose via-birthday-primary to-birthday-purple text-white text-xs font-bold shadow-pink-glow hover:shadow-rose-glow transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Surprise Mode ❤️</span>
          </motion.button>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-white/80 text-birthday-darkrose border border-pink-200 focus:outline-none"
            aria-label="Open menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden px-4 pt-2 pb-6 glass-panel border-b border-pink-200 mt-2 mx-3 rounded-2xl shadow-xl"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-gray-800 font-medium hover:bg-pink-100/70 hover:text-birthday-darkrose transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-2 border-t border-pink-100 flex flex-col gap-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onStartSurprise();
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-birthday-rose to-birthday-primary text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-md"
                >
                  <Sparkles className="w-4 h-4" /> Open Secret Surprise Mode ❤️
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
