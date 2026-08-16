import { useState, useEffect, useCallback } from 'react';
import { BirthdayPerson, PhotoMemory, TimelineMilestone } from '../types/birthday';
import { StorageService, DEFAULT_PERSON_DATA, DEFAULT_TIMELINE, DEFAULT_MEMORIES } from '../services/storageService';
import { audioService } from '../services/audioService';

export function useBirthdayData() {
  const [person, setPerson] = useState<BirthdayPerson>(DEFAULT_PERSON_DATA);
  const [photos, setPhotos] = useState<PhotoMemory[]>(DEFAULT_MEMORIES);
  const [timeline, setTimeline] = useState<TimelineMilestone[]>(DEFAULT_TIMELINE);
  const [isLoading, setIsLoading] = useState(true);
  const [isNightMode, setIsNightMode] = useState(false);
  const [isSurpriseMode, setIsSurpriseMode] = useState(false);
  const [isEasterEggOpen, setIsEasterEggOpen] = useState(false);

  // Load initial data
  useEffect(() => {
    const loadedSettings = StorageService.loadSettings();
    const loadedTimeline = StorageService.loadTimeline();
    setPerson(loadedSettings);
    setTimeline(loadedTimeline);

    StorageService.loadPhotos().then((loadedPhotos) => {
      setPhotos(loadedPhotos);
      setIsLoading(false);
    });

    audioService.setSoundFxEnabled(loadedSettings.soundFxEnabled);
  }, []);

  // Update Settings
  const updatePerson = useCallback((newValues: Partial<BirthdayPerson>) => {
    setPerson((prev) => {
      const updated = { ...prev, ...newValues };
      StorageService.saveSettings(updated);
      if (newValues.soundFxEnabled !== undefined) {
        audioService.setSoundFxEnabled(newValues.soundFxEnabled);
      }
      return updated;
    });
  }, []);

  // Photo handlers
  const addUploadedFiles = useCallback(async (files: FileList | File[]) => {
    const newPhotos: PhotoMemory[] = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!file.type.startsWith('image/')) continue;
      try {
        const compressedBase64 = await StorageService.compressImage(file);
        const newPhoto: PhotoMemory = {
          id: `photo-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
          url: compressedBase64,
          caption: 'A precious memory with you ❤️',
          dateAdded: new Date().toISOString().split('T')[0],
          rotation: (Math.random() * 8 - 4), // -4 to +4 deg tilt
        };
        newPhotos.push(newPhoto);
        await StorageService.addPhoto(newPhoto);
      } catch (err) {
        console.error('Error compressing and storing image', err);
      }
    }

    if (newPhotos.length > 0) {
      setPhotos((prev) => [...newPhotos, ...prev]);
    }
  }, []);

  const updatePhotoCaption = useCallback(async (id: string, newCaption: string) => {
    setPhotos((prev) => {
      const updated = prev.map((p) => (p.id === id ? { ...p, caption: newCaption } : p));
      StorageService.savePhotos(updated);
      return updated;
    });
  }, []);

  const deletePhoto = useCallback(async (id: string) => {
    await StorageService.deletePhoto(id);
    setPhotos((prev) => {
      const updated = prev.filter((p) => p.id !== id);
      return updated;
    });
  }, []);

  // Timeline handlers
  const addTimelineMilestone = useCallback((item: Omit<TimelineMilestone, 'id'>) => {
    const newItem: TimelineMilestone = {
      ...item,
      id: `milestone-${Date.now()}`
    };
    setTimeline((prev) => {
      const updated = [...prev, newItem];
      StorageService.saveTimeline(updated);
      return updated;
    });
  }, []);

  const deleteTimelineMilestone = useCallback((id: string) => {
    setTimeline((prev) => {
      const updated = prev.filter((t) => t.id !== id);
      StorageService.saveTimeline(updated);
      return updated;
    });
  }, []);

  return {
    person,
    updatePerson,
    photos,
    addUploadedFiles,
    updatePhotoCaption,
    deletePhoto,
    timeline,
    addTimelineMilestone,
    deleteTimelineMilestone,
    isLoading,
    isNightMode,
    setIsNightMode,
    isSurpriseMode,
    setIsSurpriseMode,
    isEasterEggOpen,
    setIsEasterEggOpen,
  };
}
