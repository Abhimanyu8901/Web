import { BirthdayPerson, PhotoMemory, TimelineMilestone } from '../types/birthday';

export interface SharedBirthdayRecord {
  id: string;
  name: string;
  birthDate: string;
  customMessage: string;
  romanticTitle?: string;
  themeIntensity: 'soft' | 'romantic' | 'vibrant';
  backgroundEffect: 'hearts' | 'petals' | 'sparkles' | 'stars' | 'balloons';
  musicEnabled: boolean;
  soundFxEnabled: boolean;
  photos: PhotoMemory[];
  timeline: TimelineMilestone[];
  createdAt: number;
}

export const ShareService = {
  // Generate unique slug id: e.g. "gulnohar-8f42"
  generateId(name: string): string {
    const cleanName = (name || 'birthday')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'birthday';
    const randSuffix = Math.random().toString(16).substring(2, 6);
    return `${cleanName}-${randSuffix}`;
  },

  // Save birthday to server API & localStorage backup
  async saveBirthday(
    person: BirthdayPerson,
    photos: PhotoMemory[],
    timeline: TimelineMilestone[],
    customId?: string
  ): Promise<SharedBirthdayRecord> {
    const id = customId || this.generateId(person.name);

    const record: SharedBirthdayRecord = {
      id,
      name: person.name,
      birthDate: person.birthDate,
      customMessage: person.customMessage,
      romanticTitle: person.romanticTitle,
      themeIntensity: person.themeIntensity,
      backgroundEffect: person.backgroundEffect,
      musicEnabled: person.musicEnabled,
      soundFxEnabled: person.soundFxEnabled,
      photos: photos.map((p) => ({
        id: p.id,
        url: p.url,
        caption: p.caption,
        dateAdded: p.dateAdded,
        rotation: p.rotation,
      })),
      timeline,
      createdAt: Date.now(),
    };

    // 1. Save to LocalStorage backup
    try {
      localStorage.setItem(`shared_birthday_${id}`, JSON.stringify(record));
    } catch (e) {
      console.warn('LocalStorage full for backup, skipping localStorage cache', e);
    }

    // 2. Save to Server API endpoint
    try {
      const res = await fetch('/api/birthday', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record),
      });
      if (!res.ok) {
        throw new Error(`Server returned ${res.status}`);
      }
    } catch (apiErr) {
      console.warn('API save failed, using local storage fallback', apiErr);
    }

    return record;
  },

  // Load birthday by ID
  async loadBirthday(id: string): Promise<SharedBirthdayRecord | null> {
    // 1. Try server API first
    try {
      const res = await fetch(`/api/birthday/${id}`);
      if (res.ok) {
        const data = await res.json();
        return data as SharedBirthdayRecord;
      }
    } catch (e) {
      console.warn('Failed to load from API, checking local fallback', e);
    }

    // 2. Fallback to LocalStorage
    try {
      const localData = localStorage.getItem(`shared_birthday_${id}`);
      if (localData) {
        return JSON.parse(localData) as SharedBirthdayRecord;
      }
    } catch (e) {
      console.warn('Error reading from localStorage', e);
    }

    return null;
  },

  // Build shareable full URL
  getShareableUrl(id: string): string {
    const origin = window.location.origin;
    return `${origin}/birthday/${id}`;
  },

  // Set document title and meta description dynamically for social preview
  setPageMeta(name: string) {
    document.title = `A Special Birthday Surprise for ${name || 'You'} ❤️`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        `Someone created a special birthday surprise just for ${name || 'you'}. 🎂✨ Open to explore!`
      );
    }
  },
};
