export const googleMapsUrl =
  import.meta.env.VITE_GOOGLE_MAPS_URL ||
  'https://www.google.com/maps/place/Kozhikode+Beach/@11.2497,75.7735,15z';

export const youtubeMusicUrl = import.meta.env.VITE_YOUTUBE_MUSIC_URL || '';

export const googleDriveUrl = import.meta.env.VITE_GOOGLE_DRIVE_URL || '';

export const brideContact = {
  name: import.meta.env.VITE_BRIDE_FATHER_NAME || "Bride's Father",
  phone: import.meta.env.VITE_BRIDE_FATHER_PHONE || ''
};

export const groomContact = {
  name: import.meta.env.VITE_GROOM_FATHER_NAME || "Groom's Father",
  phone: import.meta.env.VITE_GROOM_FATHER_PHONE || ''
};

export function extractYouTubeId(url: string): string | null {
  if (!url) return null;
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

export function toMapEmbedUrl(url: string): string | null {
  if (!url || !url.includes('google.com/maps')) return null;
  try {
    const embed = new URL(url);
    embed.searchParams.set('output', 'embed');
    return embed.toString();
  } catch {
    return null;
  }
}

export function toTelLink(phone: string): string {
  return `tel:${phone.replace(/[^0-9+]/g, '')}`;
}

export function toWhatsAppLink(phone: string): string {
  return `https://wa.me/${phone.replace(/[^0-9]/g, '')}`;
}
