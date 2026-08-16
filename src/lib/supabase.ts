import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { SharedBirthdayRecord } from '../services/shareService';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = (): boolean => {
  return (
    Boolean(supabaseUrl) &&
    Boolean(supabaseKey) &&
    !supabaseUrl.includes('your-project-id') &&
    !supabaseKey.includes('your-supabase')
  );
};

export const supabase: SupabaseClient | null = isSupabaseConfigured()
  ? createClient(supabaseUrl, supabaseKey)
  : null;

// Convert base64 data URL to Blob for Supabase Storage upload
function base64ToBlob(base64Data: string): { blob: Blob; mimeType: string } {
  const parts = base64Data.split(';base64,');
  const mimeType = parts[0].replace('data:', '') || 'image/jpeg';
  const byteCharacters = atob(parts[1]);
  const byteNumbers = new Array(byteCharacters.length);
  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }
  const byteArray = new Uint8Array(byteNumbers);
  return { blob: new Blob([byteArray], { type: mimeType }), mimeType };
}

// Upload photo to Supabase Storage bucket: birthday-photos
export async function uploadPhotoToSupabase(
  photoUrlOrBase64: string,
  birthdayId: string,
  photoId: string
): Promise<string> {
  if (!supabase) return photoUrlOrBase64;

  // If already an HTTP/HTTPS public URL, return as-is
  if (photoUrlOrBase64.startsWith('http://') || photoUrlOrBase64.startsWith('https://')) {
    return photoUrlOrBase64;
  }

  // If base64 data URL, upload to Supabase Storage
  if (photoUrlOrBase64.startsWith('data:image/')) {
    try {
      const { blob, mimeType } = base64ToBlob(photoUrlOrBase64);
      const ext = mimeType.split('/')[1] || 'jpg';
      const filePath = `${birthdayId}/${photoId}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from('birthday-photos')
        .upload(filePath, blob, {
          contentType: mimeType,
          upsert: true,
        });

      if (uploadError) {
        console.warn('Supabase storage upload error, using local fallback:', uploadError.message);
        return photoUrlOrBase64;
      }

      const { data: publicUrlData } = supabase.storage
        .from('birthday-photos')
        .getPublicUrl(filePath);

      return publicUrlData.publicUrl || photoUrlOrBase64;
    } catch (e) {
      console.warn('Failed to upload image to Supabase storage', e);
      return photoUrlOrBase64;
    }
  }

  return photoUrlOrBase64;
}

// Save complete customized birthday record to Supabase table: birthdays
export async function saveBirthdayToSupabase(record: SharedBirthdayRecord): Promise<boolean> {
  if (!supabase) return false;

  try {
    // 1. Upload photos to Supabase Storage and replace base64 with public URLs
    const uploadedPhotos = await Promise.all(
      record.photos.map(async (photo) => {
        const publicUrl = await uploadPhotoToSupabase(photo.url, record.id, photo.id);
        return {
          ...photo,
          url: publicUrl,
        };
      })
    );

    // 2. Upsert to `birthdays` table
    const payload = {
      birthday_id: record.id,
      name: record.name,
      birthday_date: record.birthDate,
      message: record.customMessage,
      photos: uploadedPhotos,
      memories: record.timeline || [],
      theme: {
        themeIntensity: record.themeIntensity,
        backgroundEffect: record.backgroundEffect,
        romanticTitle: record.romanticTitle || '',
      },
      music_settings: {
        musicEnabled: record.musicEnabled,
        soundFxEnabled: record.soundFxEnabled,
      },
    };

    const { error } = await supabase
      .from('birthdays')
      .upsert(payload, { onConflict: 'birthday_id' });

    if (error) {
      console.error('Supabase DB error saving birthday:', error.message);
      return false;
    }

    return true;
  } catch (err) {
    console.error('Failed to save to Supabase:', err);
    return false;
  }
}

// Fetch birthday record from Supabase table: birthdays
export async function fetchBirthdayFromSupabase(birthdayId: string): Promise<SharedBirthdayRecord | null> {
  if (!supabase) return null;

  try {
    const { data, error } = await supabase
      .from('birthdays')
      .select('*')
      .eq('birthday_id', birthdayId)
      .maybeSingle();

    if (error) {
      console.warn('Supabase DB fetch error:', error.message);
      return null;
    }

    if (!data) return null;

    return {
      id: data.birthday_id,
      name: data.name,
      birthDate: data.birthday_date,
      customMessage: data.message,
      romanticTitle: data.theme?.romanticTitle || '',
      themeIntensity: data.theme?.themeIntensity || 'romantic',
      backgroundEffect: data.theme?.backgroundEffect || 'hearts',
      musicEnabled: data.music_settings?.musicEnabled ?? true,
      soundFxEnabled: data.music_settings?.soundFxEnabled ?? true,
      photos: data.photos || [],
      timeline: data.memories || [],
      createdAt: new Date(data.created_at || Date.now()).getTime(),
    };
  } catch (err) {
    console.warn('Failed to fetch birthday from Supabase:', err);
    return null;
  }
}
