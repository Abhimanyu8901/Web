import React, { useState } from 'react';
import { useBirthdayData } from '../hooks/useBirthdayData';
import { CanvasBackground } from '../components/common/CanvasBackground';
import { SecretEasterEgg } from '../components/common/SecretEasterEgg';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { HeroSection } from '../components/sections/HeroSection';
import { PersonalizationPanel } from '../components/sections/PersonalizationPanel';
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
import { ShareModal } from '../components/creator/ShareModal';
import { ShareService } from '../services/shareService';
import { audioService } from '../services/audioService';

export const CreatorView: React.FC = () => {
  const {
    person,
    updatePerson,
    photos,
    addUploadedFiles,
    updatePhotoCaption,
    deletePhoto,
    timeline,
    addTimelineMilestone,
    deleteTimelineMilestone,
    isNightMode,
    setIsNightMode,
    isSurpriseMode,
    setIsSurpriseMode,
  } = useBirthdayData();

  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [createdShareId, setCreatedShareId] = useState('');
  const [createdShareUrl, setCreatedShareUrl] = useState('');
  const [isGeneratingLink, setIsGeneratingLink] = useState(false);

  const handleToggleNightMode = () => {
    audioService.playHeartTap();
    setIsNightMode((prev) => !prev);
  };

  const handleLaunchSurprise = () => {
    audioService.playSparkleChime();
    setIsSurpriseMode(true);
  };

  const handleCreateShareLink = async () => {
    setIsGeneratingLink(true);
    audioService.playSparkleChime();

    try {
      const record = await ShareService.saveBirthday(person, photos, timeline);
      const url = ShareService.getShareableUrl(record.id);
      setCreatedShareId(record.id);
      setCreatedShareUrl(url);
      setIsShareModalOpen(true);
    } catch (err) {
      console.error('Failed to generate birthday link', err);
    } finally {
      setIsGeneratingLink(false);
    }
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-700 relative overflow-x-hidden ${
        isNightMode
          ? 'bg-[#150820] text-pink-100'
          : 'bg-gradient-to-br from-[#FFF0F5] via-[#FCE4EC] to-[#FFD1DC] text-[#4A154B]'
      }`}
    >
      {/* Dynamic Interactive Ambient Canvas Background */}
      <CanvasBackground
        effect={person.backgroundEffect}
        isNight={isNightMode}
      />

      {/* Cinematic Night Overlay when night mode is active */}
      <NightTransition isNightMode={isNightMode} />

      {/* Sticky Glassmorphic Navbar (Creator Mode) */}
      <Navbar
        personName={person.name}
        isNightMode={isNightMode}
        onToggleNightMode={handleToggleNightMode}
        onStartSurprise={handleLaunchSurprise}
        onCreateShareLink={handleCreateShareLink}
      />

      {/* Main Builder & Preview Sections */}
      <main className="relative z-10">
        {/* 1. Hero Landing Section */}
        <HeroSection
          personName={person.name}
          onStartCelebration={() => {
            if (person.musicEnabled && !audioService.getIsMusicPlaying()) {
              audioService.startMusic();
            }
          }}
        />

        {/* 2. Personalization Panel with Create Link Button */}
        <PersonalizationPanel
          person={person}
          onUpdate={updatePerson}
          onCreateShareLink={handleCreateShareLink}
          isGeneratingLink={isGeneratingLink}
        />

        {/* 3. Photo Memories & Polaroid Wall (with real upload & delete controls) */}
        <PolaroidWall
          photos={photos}
          onUpload={addUploadedFiles}
          onDelete={deletePhoto}
          onUpdateCaption={updatePhotoCaption}
          readOnly={false}
        />

        {/* 4. Special Message Card with Typewriter Effect & Editor */}
        <BirthdayMessageCard
          personName={person.name}
          message={person.customMessage}
          onUpdateMessage={(msg) => updatePerson({ customMessage: msg })}
          readOnly={false}
        />

        {/* 5. Love Heart Game */}
        <LoveHeartGame />

        {/* 6. Balloon Pop Game */}
        <BalloonPopGame />

        {/* 7. Mystery Gift Box */}
        <MysteryGiftBox
          personName={person.name}
          photos={photos}
        />

        {/* 8. Secret Letter */}
        <SecretLetter
          personName={person.name}
          customMessage={person.customMessage}
        />

        {/* 9. Birthday Wish Generator */}
        <WishGenerator />

        {/* 10. Countdown to Birthday */}
        <CountdownSection
          personName={person.name}
          birthDate={person.birthDate}
          onSetBirthDate={(date) => updatePerson({ birthDate: date })}
          readOnly={false}
        />

        {/* 11. Interactive Birthday Cake with Candle Blowing */}
        <InteractiveCake
          personName={person.name}
          onMakeWishAndSurprise={handleLaunchSurprise}
        />

        {/* 12. Memory Timeline Journey */}
        <MemoryTimeline
          timeline={timeline}
          onAddMilestone={addTimelineMilestone}
          onDeleteMilestone={deleteTimelineMilestone}
          readOnly={false}
        />
      </main>

      {/* Footer */}
      <Footer
        personName={person.name}
        onOpenSurprise={handleLaunchSurprise}
        onOpenLetter={() => {
          const letterElement = document.querySelector('#cake');
          if (letterElement) letterElement.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Secret Easter Egg Icon */}
      <SecretEasterEgg name={person.name} />

      {/* Fullscreen Secret Surprise Mode Overlay */}
      {isSurpriseMode && (
        <SecretSurpriseMode
          personName={person.name}
          photos={photos}
          onClose={() => setIsSurpriseMode(false)}
        />
      )}

      {/* Shareable Link Modal */}
      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        birthdayId={createdShareId}
        recipientName={person.name}
        shareUrl={createdShareUrl}
      />
    </div>
  );
};
