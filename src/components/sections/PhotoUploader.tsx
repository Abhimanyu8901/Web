import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { UploadCloud, Image as ImageIcon, Sparkles, Plus, AlertCircle } from 'lucide-react';
import { audioService } from '../../services/audioService';

interface PhotoUploaderProps {
  onUpload: (files: FileList | File[]) => void;
  photoCount: number;
}

export const PhotoUploader: React.FC<PhotoUploaderProps> = ({
  onUpload,
  photoCount,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setErrorMsg(null);
    setIsProcessing(true);

    const validFiles: File[] = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (file.type.startsWith('image/')) {
        validFiles.push(file);
      } else {
        setErrorMsg('Some files were skipped because they are not valid images.');
      }
    }

    if (validFiles.length > 0) {
      audioService.playSparkleChime();
      await onUpload(validFiles);
    }
    setIsProcessing(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files) {
      handleFiles(e.dataTransfer.files);
    }
  };

  return (
    <div className="w-full mb-10">
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*"
        onChange={(e) => handleFiles(e.target.files)}
        className="hidden"
      />

      {/* Drag and Drop Zone */}
      <motion.div
        whileHover={{ scale: 1.008 }}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative cursor-pointer rounded-3xl p-8 sm:p-12 border-2 border-dashed transition-all duration-300 text-center flex flex-col items-center justify-center ${
          isDragging
            ? 'border-birthday-rose bg-pink-100/90 shadow-pink-glow scale-[1.02]'
            : 'border-pink-300/80 bg-white/60 hover:bg-white/90 hover:border-birthday-primary shadow-sm'
        }`}
      >
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-tr from-pink-200 via-rose-100 to-white flex items-center justify-center text-birthday-rose mb-4 shadow-glass border border-white group-hover:scale-110 transition-transform">
          {isProcessing ? (
            <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 animate-spin text-birthday-rose" />
          ) : isDragging ? (
            <Plus className="w-8 h-8 sm:w-10 sm:h-10 text-birthday-darkrose animate-bounce" />
          ) : (
            <UploadCloud className="w-8 h-8 sm:w-10 sm:h-10 text-birthday-rose" />
          )}
        </div>

        <h3 className="font-serif text-xl sm:text-2xl font-bold text-gray-900 mb-1.5">
          {isProcessing
            ? 'Optimizing and adding your photos...'
            : isDragging
            ? 'Drop your photos here! 💕'
            : 'Add Your Favorite Memories 📸'}
        </h3>

        <p className="text-gray-600 text-xs sm:text-sm max-w-md mb-4 font-sans">
          Drag & drop your photos here, or click to browse files. Multi-photo upload supported with local offline saving.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="px-4 py-2 rounded-full bg-gradient-to-r from-birthday-rose to-birthday-primary text-white text-xs sm:text-sm font-semibold shadow-sm hover:shadow-pink-glow flex items-center gap-1.5 transition-all">
            <ImageIcon className="w-4 h-4" /> Browse Photos
          </span>
          <span className="px-3 py-1.5 rounded-full bg-pink-100 text-birthday-darkrose text-xs font-medium">
            {photoCount} {photoCount === 1 ? 'Memory' : 'Memories'} uploaded
          </span>
        </div>

        {errorMsg && (
          <div className="mt-4 inline-flex items-center gap-1.5 text-xs text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
            <AlertCircle className="w-3.5 h-3.5" />
            {errorMsg}
          </div>
        )}
      </motion.div>
    </div>
  );
};
