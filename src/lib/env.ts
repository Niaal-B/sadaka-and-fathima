export const googleMapsUrl =
  import.meta.env.VITE_GOOGLE_MAPS_URL ||
  'https://www.google.com/maps/search/KT+Manzil,+Koottampara,+Kerala';

export const youtubeMusicUrl = import.meta.env.VITE_YOUTUBE_MUSIC_URL || '';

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
