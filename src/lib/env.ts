// Full google.com/maps URL — used for the in-app map preview (short links can't be embedded).
export const googleMapsUrl =
  import.meta.env.VITE_GOOGLE_MAPS_URL ||
  'https://www.google.com/maps?q=11.2603701,76.2750684';

// Link opened by "Get Directions" — a share link (maps.app.goo.gl) is fine here.
export const googleMapsLink =
  import.meta.env.VITE_GOOGLE_MAPS_LINK ||
  'https://maps.app.goo.gl/BMr2RaezuySherY46';

export const youtubeMusicUrl = import.meta.env.VITE_YOUTUBE_MUSIC_URL || 'https://youtu.be/r9k74AGYZoU';

// Second of the song where the music starts (skips the intro).
export const youtubeMusicStart = Math.max(0, Number(import.meta.env.VITE_YOUTUBE_MUSIC_START) || 27);

// Google Apps Script web-app URL (…/exec) that saves RSVPs to the Sheet.
// See docs/RSVP_SETUP.md. If this is empty, the RSVP form shows "not set up yet".
export const rsvpEndpoint = import.meta.env.VITE_RSVP_ENDPOINT ||
  'https://script.google.com/macros/s/AKfycbzy5IvlqKlRUTM8a4ru4LRQHISJn1qRxFcnwkf7C_sJ9BXDSHuWTmYp4M9nRmgdHd6HQQ/exec';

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
