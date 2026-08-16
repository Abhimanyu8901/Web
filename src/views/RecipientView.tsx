import React, { useState, useEffect } from 'react';
import { SharedBirthdayRecord, ShareService } from '../services/shareService';
import { CanvasBackground } from '../components/common/CanvasBackground';
import { SecretEasterEgg } from '../components/common/SecretEasterEgg';
import { HeroSection } from '../components/sections/HeroSection';
import { PolaroidWall } from '../components/sections/PolaroidWall';
import { BirthdayMessageCard } from '../components/sections/BirthdayMessageCard';
import { LoveHeartGame } from '../components/sections/LoveHeartGame';
import { BalloonPopGame } from '../components/sections/BalloonPopGame';
import { MysteryGiftBox } from '../components/sections/MysteryGiftBox';
import { SecretLetter } from '../components/sections/SecretLetter';
import { WishGenerator } from '../components/sections/WishGenerator';
import { CountdownSection } from '../components/sections/CountdownSection';
import { InteractiveCake } from '../components/sections/InteractiveCake';
import { MemoryTimeline } from '../components/sections/MemoryTimeline';
import { SecretSurpriseMode } from '../components/surprise/SecretSurpriseMode';
import { NightTransition } from '../components/surprise/NightTransition';
import { NotFoundView } from './NotFoundView';
import { audioService } from '../services/audioService';
import { Heart, Music, Volume2, VolumeX, Sparkles, Moon, Sun } from 'lucide-react';

interface RecipientViewProps {
  birthdayId: string;
}

export const RecipientView: React.FC<RecipientViewProps> = ({ birthdayId }) => {
  const [record, setRecord] = useState<SharedBirthdayRecord | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isNotFound, setIsNotFound] = useState(false);
  const [isNightMode, setIsNightMode] = useState(false);
  const [isSurpriseMode, setIsSurpriseMode] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);

    ShareService.loadBirthday(birthdayId).then((data) => {
      if (!isMounted) return;
      if (data) {
        setRecord(data);
        ShareService.setPageMeta(data.name);
        audioService.setSoundFxEnabled(data.soundFxEnabled ?? true);
      } else {
        setIsNotFound(true);
      }
      setIsLoading(false);
    });

    return () => {
      isMounted = false;
    };
  }, [birthdayId]);

  const handleToggleMusic = () => {
    const playing = audioService.toggleMusic();
    setIsMusicPlaying(playing);
  };

  const handleToggleNightMode = () => {
    audioService.playHeartTap();
    setIsNightMode((prev) => !prev);
  };

  const handleLaunchSurprise = () => {
    audioService.playSparkleChime();
    setIsSurpriseMode(true);
  };

  // Loading Screen
  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#FFF0F5] via-[#FCE4EC] to-[#FFD1DC] text-center p-6">
        <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-birthday-rose to-birthday-primary flex items-center justify-center text-white shadow-pink-glow animate-pulse-glow mb-4">
          <Heart className="w-8 h-8 fill-white animate-bounce" />
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-birthday-darkrose mb-2">
          Unwrapping your birthday surprise...
        </h2>
        <p className="font-handwriting text-2xl text-birthday-rose animate-pulse">
          Crafted with love ✨
        </p>
      </div>
    );
  }

  // Not Found Screen
  if (isNotFound || !record) {
    return <NotFoundView />;
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-700 relative overflow-x-hidden ${
        isNightMode
          ? 'bg-[#150820] text-pink-100'
          : 'bg-gradient-to-br from-[#FFF0F5] via-[#FCE4EC] to-[#FFD1DC] text-[#4A154B]'
      }`}
    >
      {/* Dynamic Ambient Background Particles */}
      <CanvasBackground
        effect={record.backgroundEffect || 'hearts'}
        isNight={isNightMode}
      />

      {/* Cinematic Night Overlay */}
      <NightTransition isNightMode={isNightMode} />

      {/* Minimal Floating Audio & Atmosphere Controls (No Creator Navbar!) */}
      <div className="fixed top-4 right-4 z-40 flex items-center gap-2">
        <button
          onClick={handleToggleMusic}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md shadow-md transition-all ${
            isMusicPlaying
              ? 'bg-gradient-to-r from-birthday-rose to-birthday-primary text-white shadow-pink-glow'
              : 'bg-white/80 text-gray-700 border border-pink-200 hover:bg-pink-50'
          }`}
          title="Toggle Romantic Music"
          aria-label="Toggle Romantic Music"
        >
          <Music className={`w-3.5 h-3.5 ${isMusicPlaying ? 'animate-bounce' : ''}`} />
          <span className="hidden sm:inline">{isMusicPlaying ? 'Music 🎵' : 'Play Music'}</span>
        </button>

        <button
          onClick={handleToggleNightMode}
          className="p-2 rounded-full bg-white/80 text-birthday-rose border border-pink-200 hover:bg-pink-50 shadow-sm backdrop-blur-md transition-all"
          title={isNightMode ? 'Turn lights on' : 'Turn lights off 🌙'}
          aria-label="Toggle Night Mode"
        >
          {isNightMode ? <Sun className="w-4 h-4 text-yellow-300" /> : <Moon className="w-4 h-4 text-birthday-rose" />}
        </button>
      </div>

      {/* Recipient Flow (STRICTLY READ-ONLY PRESENTATION) */}
      <main className="relative z-10">
        {/* 1. Hero Screen with "Someone made a little surprise just for you... ✨" */}
        <HeroSection
          personName={record.name}
          isRecipient={true}
          onStartCelebration={() => {
            if (record.musicEnabled && !audioService.getIsMusicPlaying()) {
              audioService.startMusic();
              setIsMusicPlaying(true);
            }
          }}
        />

        {/* 2. Personalized Message Card (Read-only typewriter reveal, NO edit button) */}
        <BirthdayMessageCard
          personName={record.name}
          message={record.customMessage}
          readOnly={true}
        />

        {/* 3. Photo Memories & Polaroid Wall (Read-only, NO upload box or delete buttons) */}
        {record.photos && record.photos.length > 0 && (
          <PolaroidWall
            photos={record.photos}
            readOnly={true}
          />
        )}

        {/* 4. Interactive Love Heart Game */}
        <LoveHeartGame />

        {/* 5. Balloon Pop Game */}
        <BalloonPopGame />

        {/* 6. Mystery Gift Box */}
        <MysteryGiftBox
          personName={record.name}
          photos={record.photos || []}
        />

        {/* 7. Secret Letter */}
        <SecretLetter
          personName={record.name}
          customMessage={record.customMessage}
        />

        {/* 8. Birthday Wish Generator */}
        <WishGenerator />

        {/* 9. Countdown Section (Read-only, no date edit input) */}
        <CountdownSection
          personName={record.name}
          birthDate={record.birthDate}
          readOnly={true}
        />

        {/* 10. Interactive Birthday Cake with Candle Blowing & "Make a Wish" */}
        <InteractiveCake
          personName={record.name}
          onMakeWishAndSurprise={handleLaunchSurprise}
        />

        {/* 11. Memory Timeline (Read-only, auto-hidden if empty) */}
        {record.timeline && record.timeline.length > 0 && (
          <MemoryTimeline
            timeline={record.timeline}
            readOnly={true}
          />
        )}
      </main>

      {/* Recipient Footer */}
      <footer className="relative z-20 mt-20 pt-10 pb-14 border-t border-pink-200/60 bg-gradient-to-b from-transparent to-pink-100/50 text-center px-4">
        <div className="max-w-md mx-auto">
          <div className="inline-flex p-3 rounded-full bg-white shadow-pink-glow mb-3 text-birthday-rose animate-pulse-glow">
            <Heart className="w-5 h-5 fill-birthday-rose" />
          </div>
          <h4 className="font-serif text-xl sm:text-2xl font-bold text-birthday-darkrose mb-1">
            Made with all the love in the world for <span className="font-handwriting text-2xl sm:text-3xl text-birthday-rose">{record.name}</span> ❤️
          </h4>
          <p className="text-xs text-gray-500 font-sans mt-2">
            Wishing you the happiest birthday ever ✨
          </p>
        </div>
      </footer>

      {/* Secret Easter Egg */}
      <SecretEasterEgg name={record.name} />

      {/* Fullscreen Secret Surprise Mode Slideshow */}
      {isSurpriseMode && (
        <SecretSurpriseMode
          personName={record.name}
          photos={record.photos || []}
          onClose={() => setIsSurpriseMode(false)}
        />
      )}
    </div>
  );
};
