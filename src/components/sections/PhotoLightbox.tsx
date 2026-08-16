import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Trash2, Edit3, Check, Calendar, Heart } from 'lucide-react';
import { PhotoMemory } from '../../types/birthday';
import { audioService } from '../../services/audioService';

interface PhotoLightboxProps {
  photos: PhotoMemory[];
  initialIndex: number;
  onClose: () => void;
  onDelete?: (id: string) => void;
  onUpdateCaption?: (id: string, caption: string) => void;
  readOnly?: boolean;
}

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({
  photos,
  initialIndex,
  onClose,
  onDelete,
  onUpdateCaption,
  readOnly = false,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isEditing, setIsEditing] = useState(false);
  const [captionInput, setCaptionInput] = useState(photos[initialIndex]?.caption || '');

  if (!photos || photos.length === 0) return null;

  const currentPhoto = photos[currentIndex];

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % photos.length;
    setCurrentIndex(nextIdx);
    setCaptionInput(photos[nextIdx]?.caption || '');
    setIsEditing(false);
    audioService.playHeartTap();
  };

  const handlePrev = () => {
    const prevIdx = (currentIndex - 1 + photos.length) % photos.length;
    setCurrentIndex(prevIdx);
    setCaptionInput(photos[prevIdx]?.caption || '');
    setIsEditing(false);
    audioService.playHeartTap();
  };

  const handleSaveCaption = () => {
    if (currentPhoto && onUpdateCaption) {
      onUpdateCaption(currentPhoto.id, captionInput);
      setIsEditing(false);
      audioService.playSparkleChime();
    }
  };

  const handleDeleteCurrent = () => {
    if (currentPhoto && onDelete) {
      if (confirm('Are you sure you want to remove this photo memory?')) {
        onDelete(currentPhoto.id);
        if (photos.length <= 1) {
          onClose();
        } else {
          const nextIdx = Math.max(0, currentIndex - 1);
          setCurrentIndex(nextIdx);
          setCaptionInput(photos[nextIdx]?.caption || '');
        }
      }
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          aria-label="Close Lightbox"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Navigation Arrows */}
        {photos.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all hover:scale-110 active:scale-95"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-7 h-7" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all hover:scale-110 active:scale-95"
              aria-label="Next photo"
            >
              <ChevronRight className="w-7 h-7" />
            </button>
          </>
        )}

        {/* Main Lightbox Frame */}
        <motion.div
          key={currentPhoto.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.25 }}
          className="relative max-w-4xl max-h-[90vh] w-full flex flex-col items-center"
        >
          {/* Image Container */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-pink-500/20 max-h-[70vh] flex items-center justify-center bg-black/40">
            <img
              src={currentPhoto.url}
              alt={currentPhoto.caption || 'Memory'}
              className="max-h-[65vh] w-auto max-w-full object-contain select-none"
            />
          </div>

          {/* Caption & Controls Bar */}
          <div className="w-full max-w-2xl mt-4 px-5 py-3.5 glass-panel-dark rounded-2xl border border-pink-400/30 text-white flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg">
            <div className="flex-1 w-full text-center sm:text-left">
              {!readOnly && isEditing ? (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={captionInput}
                    onChange={(e) => setCaptionInput(e.target.value)}
                    className="flex-1 px-3 py-1.5 rounded-lg bg-pink-950/60 border border-pink-400 text-white text-sm focus:outline-none"
                    placeholder="Enter memory caption..."
                    autoFocus
                  />
                  <button
                    onClick={handleSaveCaption}
                    className="p-1.5 rounded-lg bg-pink-600 hover:bg-pink-500 text-white"
                    title="Save caption"
                  >
                    <Check className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div
                  className={`flex items-center gap-2 justify-center sm:justify-start ${
                    !readOnly ? 'group cursor-pointer' : ''
                  }`}
                  onClick={() => !readOnly && setIsEditing(true)}
                >
                  <p className="font-handwriting text-xl sm:text-2xl text-pink-200">
                    "{currentPhoto.caption || 'A beautiful memory ❤️'}"
                  </p>
                  {!readOnly && (
                    <Edit3 className="w-4 h-4 text-pink-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  )}
                </div>
              )}
              <div className="flex items-center justify-center sm:justify-start gap-3 text-xs text-pink-300/80 mt-1">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> {currentPhoto.dateAdded || 'Recently added'}
                </span>
                <span>•</span>
                <span>Photo {currentIndex + 1} of {photos.length}</span>
              </div>
            </div>

            {/* Action buttons (Creator mode only) */}
            {!readOnly && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="p-2 rounded-xl bg-pink-900/40 hover:bg-pink-800/60 text-pink-200 text-xs flex items-center gap-1 transition-colors"
                  title="Edit caption"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  onClick={handleDeleteCurrent}
                  className="p-2 rounded-xl bg-rose-950/60 hover:bg-rose-900/80 text-rose-300 text-xs flex items-center gap-1 transition-colors"
                  title="Delete photo"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
