import { BirthdayPerson, PhotoMemory, TimelineMilestone } from '../types/birthday';

const SETTINGS_KEY = 'hbd_surprise_settings_v1';
const TIMELINE_KEY = 'hbd_surprise_timeline_v1';
const DB_NAME = 'BirthdayMemoriesDB';
const DB_VERSION = 1;
const STORE_NAME = 'photos';

// Default initial person data
export const DEFAULT_PERSON_DATA: BirthdayPerson = {
  name: 'Sophia',
  birthDate: new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() + 1).toISOString().split('T')[0],
  customMessage: "To the most incredible person who brings boundless joy, love, and light into every single day: May this birthday be as radiant, enchanting, and unforgettable as you are. Thank you for being my favorite reason to smile!",
  romanticTitle: "My Favorite Human",
  themeIntensity: 'romantic',
  backgroundEffect: 'hearts',
  musicEnabled: true,
  soundFxEnabled: true,
};

// Default starter memories (High quality aesthetic royalty-free Unsplash photos)
export const DEFAULT_MEMORIES: PhotoMemory[] = [
  {
    id: 'default-1',
    url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1000&q=80',
    caption: 'That radiant smile that lights up the entire room ✨',
    dateAdded: '2024-05-12',
    rotation: -3,
  },
  {
    id: 'default-2',
    url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=80',
    caption: 'Golden hour moments we wish could last forever 🌅',
    dateAdded: '2024-07-20',
    rotation: 2.5,
  },
  {
    id: 'default-3',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80',
    caption: 'Pure laughter, spontaneous adventures, and zero worries 💕',
    dateAdded: '2024-09-15',
    rotation: -2,
  },
  {
    id: 'default-4',
    url: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1000&q=80',
    caption: 'Every second with you is a memory I treasure forever ❤️',
    dateAdded: '2024-11-03',
    rotation: 3.5,
  },
];

export const DEFAULT_TIMELINE: TimelineMilestone[] = [
  {
    id: 't-1',
    date: 'The Very First Day',
    title: 'When Our Story Began ✨',
    description: 'The unforgettable day we met. Little did I know that meeting you would change everything for the best.',
    tag: 'Beginning'
  },
  {
    id: 't-2',
    date: 'Summer Getaway',
    title: 'Unforgettable Adventures 🌊',
    description: 'Late night walks by the beach, endless car karaoke sessions, and conversations that stretched until 4 AM.',
    tag: 'Adventure'
  },
  {
    id: 't-3',
    date: 'A Milestone Moment',
    title: 'Always By Your Side 💕',
    description: 'Celebrating every achievement, big or small, and discovering new reasons every day to appreciate you.',
    tag: 'Milestone'
  },
  {
    id: 't-4',
    date: 'Today & Beyond',
    title: 'Happy Birthday, Beautiful Soul! 🎂',
    description: 'Here is to celebrating another year of your wonderful existence, endless smiles, and countless new dreams.',
    tag: 'Celebration'
  }
];

// Open IndexedDB
function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

// Storage Helpers
export const StorageService = {
  // Settings
  loadSettings(): BirthdayPerson {
    try {
      const data = localStorage.getItem(SETTINGS_KEY);
      if (data) {
        return { ...DEFAULT_PERSON_DATA, ...JSON.parse(data) };
      }
    } catch (e) {
      console.warn('Failed to load settings from localStorage', e);
    }
    return DEFAULT_PERSON_DATA;
  },

  saveSettings(settings: BirthdayPerson): void {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (e) {
      console.error('Failed to save settings to localStorage', e);
    }
  },

  // Timeline
  loadTimeline(): TimelineMilestone[] {
    try {
      const data = localStorage.getItem(TIMELINE_KEY);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.warn('Failed to load timeline from localStorage', e);
    }
    return DEFAULT_TIMELINE;
  },

  saveTimeline(timeline: TimelineMilestone[]): void {
    try {
      localStorage.setItem(TIMELINE_KEY, JSON.stringify(timeline));
    } catch (e) {
      console.error('Failed to save timeline to localStorage', e);
    }
  },

  // Photos (IndexedDB + fallback)
  async loadPhotos(): Promise<PhotoMemory[]> {
    try {
      const db = await openDB();
      return new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.getAll();
        req.onsuccess = () => {
          const list = req.result as PhotoMemory[];
          if (list && list.length > 0) {
            resolve(list);
          } else {
            // Seed defaults into IndexedDB
            this.savePhotos(DEFAULT_MEMORIES);
            resolve(DEFAULT_MEMORIES);
          }
        };
        req.onerror = () => resolve(DEFAULT_MEMORIES);
      });
    } catch {
      return DEFAULT_MEMORIES;
    }
  },

  async savePhotos(photos: PhotoMemory[]): Promise<void> {
    try {
      const db = await openDB();
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.clear();
      for (const photo of photos) {
        store.put(photo);
      }
    } catch (e) {
      console.error('Error saving photos to IndexedDB', e);
    }
  },

  async addPhoto(photo: PhotoMemory): Promise<void> {
    try {
      const db = await openDB();
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(photo);
    } catch (e) {
      console.error('Error adding photo to IndexedDB', e);
    }
  },

  async deletePhoto(id: string): Promise<void> {
    try {
      const db = await openDB();
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(id);
    } catch (e) {
      console.error('Error deleting photo from IndexedDB', e);
    }
  },

  // Image file compression / resizing to ensure fast rendering & manageable storage
  compressImage(file: File, maxWidth = 1600, maxHeight = 1600, quality = 0.85): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          let width = img.width;
          let height = img.height;

          if (width > maxWidth || height > maxHeight) {
            if (width > height) {
              height = Math.round((height * maxWidth) / width);
              width = maxWidth;
            } else {
              width = Math.round((width * maxHeight) / height);
              height = maxHeight;
            }
          }

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(reader.result as string);
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.onerror = () => reject(new Error('Image failed to load'));
        img.src = e.target?.result as string;
      };
      reader.onerror = (err) => reject(err);
      reader.readAsDataURL(file);
    });
  }
};
