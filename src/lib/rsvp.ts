import { rsvpEndpoint } from './env';

export type RsvpInput = {
  name: string;
  attending: boolean;
  guests: number;
  /** Honeypot — must stay empty for real guests. */
  website?: string;
};

export type SavedRsvp = { name: string; attending: boolean; guests: number; at: number };

const STORAGE_KEY = 'rsvp:sadaka-fathima';

export const isRsvpConfigured = Boolean(rsvpEndpoint);

/**
 * Sends the RSVP to the Google Apps Script web app. Uses a form-encoded body so
 * the browser makes a "simple" request (no CORS preflight, which Apps Script
 * can't answer). Throws on network errors, timeouts and non-ok replies.
 */
export async function submitRsvp(input: RsvpInput): Promise<void> {
  if (!rsvpEndpoint) throw new Error('RSVP endpoint not configured');

  const body = new URLSearchParams({
    name: input.name.trim(),
    attending: input.attending ? 'Yes' : 'No',
    guests: String(input.attending ? input.guests : 0),
    website: input.website ?? ''
  });

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(rsvpEndpoint, { method: 'POST', body, signal: controller.signal });
    if (!res.ok) throw new Error(`RSVP failed (${res.status})`);
    const data = await res.json().catch(() => null);
    if (!data || data.ok !== true) throw new Error('RSVP was not saved');
  } finally {
    clearTimeout(timer);
  }
}

export function loadSavedRsvp(): SavedRsvp | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) as SavedRsvp : null;
  } catch {
    return null;
  }
}

export function saveRsvp(rsvp: Omit<SavedRsvp, 'at'>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...rsvp, at: Date.now() }));
  } catch {
    // storage unavailable (private mode etc.) — nothing else depends on it
  }
}
