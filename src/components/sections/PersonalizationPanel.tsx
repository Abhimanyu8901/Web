import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Calendar, User, MessageSquare, Volume2, Palette, CheckCircle2, Wand2 } from 'lucide-react';
import { BirthdayPerson, ThemeIntensity, BackgroundEffect } from '../../types/birthday';
import { audioService } from '../../services/audioService';

interface PersonalizationPanelProps {
  person: BirthdayPerson;
  onUpdate: (updated: Partial<BirthdayPerson>) => void;
  onCreateShareLink?: () => void;
  isGeneratingLink?: boolean;
}

export const PersonalizationPanel: React.FC<PersonalizationPanelProps> = ({
  person,
  onUpdate,
  onCreateShareLink,
  isGeneratingLink = false,
}) => {
  const [name, setName] = useState(person.name);
  const [birthDate, setBirthDate] = useState(person.birthDate);
  const [customMessage, setCustomMessage] = useState(person.customMessage);
  const [savedToast, setSavedToast] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate({
      name: name.trim() || 'Sweetheart',
      birthDate,
      customMessage: customMessage.trim() || 'Wishing you the happiest birthday filled with joy and magic!',
    });
    audioService.playSparkleChime();
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  const handleIntensityChange = (intensity: ThemeIntensity) => {
    audioService.playHeartTap();
    onUpdate({ themeIntensity: intensity });
  };

  const handleBackgroundChange = (effect: BackgroundEffect) => {
    audioService.playHeartTap();
    onUpdate({ backgroundEffect: effect });
  };

  const handleToggleMusic = () => {
    const newState = !person.musicEnabled;
    onUpdate({ musicEnabled: newState });
    if (newState) {
      audioService.startMusic();
    } else {
      audioService.stopMusic();
    }
  };

  const handleToggleSoundFx = () => {
    const newState = !person.soundFxEnabled;
    onUpdate({ soundFxEnabled: newState });
    audioService.setSoundFxEnabled(newState);
    if (newState) audioService.playHeartTap();
  };

  const quickPresets = [
    { label: 'For Partner ❤️', name: 'My Love', msg: "Happy Birthday to my favorite person in the entire universe. Every day with you is a gift, and I can't wait to make a million more memories together!" },
    { label: 'For Best Friend ✨', name: 'Bestie', msg: "Happy Birthday to my partner in crime, my confidant, and the most fun human ever! Here's to another year of unstoppable laughter and epic adventures!" },
    { label: 'For Sister / Family 🌸', name: 'Sweetheart', msg: "Happy Birthday to someone who brings pure warmth and sunshine wherever they go! May all your heartfelt wishes come true today!" },
  ];

  const applyPreset = (preset: typeof quickPresets[0]) => {
    setName(preset.name);
    setCustomMessage(preset.msg);
    onUpdate({
      name: preset.name,
      customMessage: preset.msg,
    });
    audioService.playSparkleChime();
  };

  return (
    <section id="personalize" className="relative py-20 px-4 sm:px-6 max-w-5xl mx-auto z-10">
      <div className="text-center mb-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100/90 text-birthday-darkrose text-xs sm:text-sm font-semibold mb-3 border border-pink-200"
        >
          <Wand2 className="w-4 h-4 text-birthday-rose" />
          <span>Interactive Customizer</span>
        </motion.div>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3">
          Make It Personal <span className="font-handwriting text-4xl sm:text-5xl text-birthday-rose">💕</span>
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto text-sm sm:text-base">
          Customize the birthday person's name, message, date, and visual vibes. Everything updates instantly across the entire experience!
        </p>
      </div>

      {/* Main Glassmorphic Settings Box */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-panel rounded-3xl p-6 sm:p-10 shadow-glass border border-pink-200/90 relative overflow-hidden"
      >
        {/* Quick Presets row */}
        <div className="mb-8">
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2.5">
            Quick Inspiration Presets:
          </label>
          <div className="flex flex-wrap gap-2">
            {quickPresets.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => applyPreset(p)}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-pink-50 hover:bg-pink-100 text-birthday-darkrose border border-pink-200 hover:scale-105 transition-all shadow-sm flex items-center gap-1.5"
              >
                <Sparkles className="w-3 h-3 text-birthday-rose" />
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Birthday Person's Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <User className="w-4 h-4 text-birthday-rose" />
                Birthday Person's Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  onUpdate({ name: e.target.value });
                }}
                placeholder="e.g. Sophia, Alexander, Bestie"
                className="w-full px-4 py-3 rounded-2xl bg-white/90 border border-pink-200 focus:border-birthday-rose focus:ring-2 focus:ring-pink-200 outline-none text-gray-800 text-sm sm:text-base font-medium shadow-inner transition-all"
                maxLength={40}
              />
            </div>

            {/* Birthday Date */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-birthday-rose" />
                Birthday Date
              </label>
              <input
                type="date"
                value={birthDate}
                onChange={(e) => {
                  setBirthDate(e.target.value);
                  onUpdate({ birthDate: e.target.value });
                }}
                className="w-full px-4 py-3 rounded-2xl bg-white/90 border border-pink-200 focus:border-birthday-rose focus:ring-2 focus:ring-pink-200 outline-none text-gray-800 text-sm sm:text-base font-medium shadow-inner transition-all"
              />
            </div>
          </div>

          {/* Personalized Message */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-birthday-rose" />
              Personalized Birthday Message
            </label>
            <textarea
              rows={3}
              value={customMessage}
              onChange={(e) => {
                setCustomMessage(e.target.value);
                onUpdate({ customMessage: e.target.value });
              }}
              placeholder="Write something heartfelt that will appear in the secret letter and animated message cards..."
              className="w-full px-4 py-3 rounded-2xl bg-white/90 border border-pink-200 focus:border-birthday-rose focus:ring-2 focus:ring-pink-200 outline-none text-gray-800 text-sm sm:text-base leading-relaxed shadow-inner resize-none transition-all"
              maxLength={500}
            />
          </div>

          {/* Theme & Particle Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4 border-t border-pink-100">
            {/* Background Style */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-birthday-rose" />
                Floating Particles
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {(['hearts', 'petals', 'sparkles', 'stars', 'balloons'] as BackgroundEffect[]).map((eff) => (
                  <button
                    key={eff}
                    type="button"
                    onClick={() => handleBackgroundChange(eff)}
                    className={`py-2 px-2 rounded-xl text-xs font-medium capitalize transition-all border ${
                      person.backgroundEffect === eff
                        ? 'bg-gradient-to-r from-birthday-rose to-birthday-primary text-white border-transparent shadow-sm'
                        : 'bg-white/80 text-gray-700 border-pink-200 hover:bg-pink-50'
                    }`}
                  >
                    {eff === 'hearts' ? '❤️ Hearts' : eff === 'petals' ? '🌸 Petals' : eff === 'sparkles' ? '✨ Sparkles' : eff === 'stars' ? '⭐ Stars' : '🎈 Balloons'}
                  </button>
                ))}
              </div>
            </div>

            {/* Theme Intensity */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-birthday-rose" />
                Pink Intensity
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {(['soft', 'romantic', 'vibrant'] as ThemeIntensity[]).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => handleIntensityChange(lvl)}
                    className={`py-2 px-2 rounded-xl text-xs font-medium capitalize transition-all border ${
                      person.themeIntensity === lvl
                        ? 'bg-gradient-to-r from-birthday-rose to-birthday-primary text-white border-transparent shadow-sm'
                        : 'bg-white/80 text-gray-700 border-pink-200 hover:bg-pink-50'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            {/* Audio Toggles */}
            <div className="sm:col-span-2 lg:col-span-1">
              <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Volume2 className="w-3.5 h-3.5 text-birthday-rose" />
                Audio Atmosphere
              </label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleToggleMusic}
                  className={`flex-1 py-2 px-3 rounded-xl text-xs font-medium border transition-all ${
                    person.musicEnabled
                      ? 'bg-pink-100 text-birthday-darkrose border-pink-300 font-semibold'
                      : 'bg-white/80 text-gray-500 border-pink-200'
                  }`}
                >
                  {person.musicEnabled ? '🎵 Music: On' : '🔇 Music: Off'}
                </button>
                <button
                  type="button"
                  onClick={handleToggleSoundFx}
                  className={`flex-1 py-2 px-3 rounded-xl text-xs font-medium border transition-all ${
                    person.soundFxEnabled
                      ? 'bg-pink-100 text-birthday-darkrose border-pink-300 font-semibold'
                      : 'bg-white/80 text-gray-500 border-pink-200'
                  }`}
                >
                  {person.soundFxEnabled ? '🔔 SFX: On' : '🔕 SFX: Off'}
                </button>
              </div>
            </div>
          </div>

          {/* Save Status Banner & Create Birthday Link */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <Heart className="w-3 h-3 text-birthday-rose fill-birthday-rose" />
              Auto-saved to your draft
            </span>

            <div className="flex items-center gap-3">
              {savedToast && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="inline-flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200 font-medium"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  Draft saved!
                </motion.div>
              )}

              {onCreateShareLink && (
                <button
                  type="button"
                  disabled={isGeneratingLink}
                  onClick={onCreateShareLink}
                  className="px-6 py-2.5 rounded-full bg-gradient-to-r from-birthday-rose via-birthday-primary to-birthday-darkrose text-white text-sm font-bold shadow-pink-glow hover:shadow-rose-glow hover:scale-105 active:scale-95 transition-all flex items-center gap-2 disabled:opacity-75 disabled:cursor-not-allowed"
                >
                  <Sparkles className={`w-4 h-4 ${isGeneratingLink ? 'animate-spin' : ''}`} />
                  {isGeneratingLink ? 'Saving Surprise...' : 'Create Birthday Link 🔗'}
                </button>
              )}
            </div>
          </div>
        </form>
      </motion.div>
    </section>
  );
};
