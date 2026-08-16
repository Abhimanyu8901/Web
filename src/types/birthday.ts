export type ThemeIntensity = 'soft' | 'romantic' | 'vibrant';
export type BackgroundEffect = 'hearts' | 'petals' | 'sparkles' | 'stars' | 'balloons';

export interface BirthdayPerson {
  name: string;
  birthDate: string; // YYYY-MM-DD
  customMessage: string;
  themeIntensity: ThemeIntensity;
  backgroundEffect: BackgroundEffect;
  musicEnabled: boolean;
  soundFxEnabled: boolean;
  romanticTitle: string;
}

export interface PhotoMemory {
  id: string;
  url: string;
  caption: string;
  dateAdded: string;
  rotation?: number; // visual tilt for Polaroid
  tags?: string[];
}

export interface TimelineMilestone {
  id: string;
  date: string;
  title: string;
  description: string;
  photoUrl?: string;
  tag?: string;
}

export interface BirthdayWish {
  id: string;
  text: string;
  category: 'love' | 'joy' | 'dreams' | 'future';
  badge?: string;
}

export interface SurpriseGift {
  id: string;
  title: string;
  type: 'message' | 'photo' | 'wish' | 'promise' | 'quote';
  content: string;
  subtext?: string;
  icon: string;
}

export interface BalloonItem {
  id: number;
  word: string;
  color: string;
  isPopped: boolean;
  poppedAt?: number;
}
