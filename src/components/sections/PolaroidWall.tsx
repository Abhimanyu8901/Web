import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Maximize2, Sparkles, Camera, Edit2 } from 'lucide-react';
import { PhotoMemory } from '../../types/birthday';
import { PhotoUploader } from './PhotoUploader';
import { PhotoLightbox } from './PhotoLightbox';
import { audioService } from '../../services/audioService';

interface PolaroidWallProps {
  photos: PhotoMemory[];
  onUpload?: (files: FileList | File[]) => void;
  onDelete?: (id: string) => void;
  onUpdateCaption?: (id: string, caption: string) => void;
  readOnly?: boolean;
}

export const PolaroidWall: React.FC<PolaroidWallProps> = ({
  photos,
  onUpload,
  onDelete,
  onUpdateCaption,
  readOnly = false,
}) => {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    audioService.playHeartTap();
    setSelectedPhotoIndex(index);
  };

  return (
    <section id="memories" className="relative py-24 px-4 sm:px-6 max-w-7xl mx-auto z-10">
      {/* Section Header */}
      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100/90 text-birthday-darkrose text-xs sm:text-sm font-semibold mb-3 border border-pink-200"
        >
          <Camera className="w-4 h-4 text-birthday-rose" />
          <span>Treasured Moments</span>
        </motion.div>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3">
          Our Beautiful Memories <span className="font-handwriting text-4xl sm:text-5xl text-birthday-rose">📸</span>
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto text-sm sm:text-base">
          Every snapshot tells a story of smiles, shared secrets, and moments that make life so uniquely magical.
        </p>
      </div>

      {/* Real Photo Upload Component (Creator Mode Only) */}
      {!readOnly && onUpload && (
        <PhotoUploader onUpload={onUpload} photoCount={photos.length} />
      )}

      {/* Polaroid Wall Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 sm:gap-6 pt-4">
        {photos.map((photo, index) => {
          const rot = photo.rotation ?? ((index % 4) * 2 - 3);
          return (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 6) * 0.1 }}
              style={{ transform: `rotate(${rot}deg)` }}
              className="polaroid-card rounded-2xl cursor-pointer group relative border border-pink-100/80 bg-white"
              onClick={() => openLightbox(index)}
            >
              {/* Top Pin / Tape Decal */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-10 h-4 bg-pink-200/80 rounded-sm shadow-sm opacity-80 rotate-2 z-20" />

              {/* Photo Area */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-pink-50 flex items-center justify-center">
                <img
                  src={photo.url}
                  alt={photo.caption || 'Memory photo'}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Overlay hover badge */}
                <div className="absolute inset-0 bg-pink-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <span className="p-2 rounded-full bg-white/90 text-birthday-rose shadow-md transform scale-75 group-hover:scale-100 transition-transform">
                    <Maximize2 className="w-5 h-5" />
                  </span>
                </div>
              </div>

              {/* Caption Area (Polaroid Bottom) */}
              <div className="mt-3.5 px-1 text-center">
                <p className="font-handwriting text-xl sm:text-2xl text-gray-800 line-clamp-2 leading-tight">
                  {photo.caption || 'A beautiful memory ❤️'}
                </p>
                <div className="mt-2 flex items-center justify-between text-[11px] text-gray-400 font-sans px-1">
                  <span>{photo.dateAdded || 'Cherished'}</span>
                  <span className="flex items-center gap-1 text-birthday-rose">
                    <Heart className="w-3 h-3 fill-birthday-rose" /> Love
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Lightbox Viewer */}
      {selectedPhotoIndex !== null && (
        <PhotoLightbox
          photos={photos}
          initialIndex={selectedPhotoIndex}
          onClose={() => setSelectedPhotoIndex(null)}
          onDelete={onDelete}
          onUpdateCaption={onUpdateCaption}
        />
      )}
    </section>
  );
};
