import { useCallback, useEffect, useRef, useState } from 'react';
import { extractYouTubeId } from '../lib/env';

// YouTube IFrame player states
const PLAYING = 1;
const BUFFERING = 3;

/**
 * Background music from a hidden YouTube embed.
 *
 * - The player is loaded up front, NOT autoplaying and NOT muted. On the guest's
 *   tap we send `playVideo` straight away, inside the tap handler. iOS Safari
 *   only allows sound when play is requested during the gesture itself, so the
 *   player must already exist by then. (Creating it on tap fails on iPhone, and
 *   preloading it muted then unmuting makes Chrome pause it.)
 * - We subscribe to the player's own state messages so `isPlaying` reflects what
 *   is really happening. If the browser blocks playback, the Music button shows
 *   "off" and a single tap starts it.
 */
export function useYouTubeAudio(youtubeUrl: string, startSeconds = 0) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoId = extractYouTubeId(youtubeUrl);
  const confirmTimer = useRef<number>();
  const lastStateAt = useRef(0);

  const post = useCallback((payload: object) => {
    iframeRef.current?.contentWindow?.postMessage(JSON.stringify(payload), 'https://www.youtube.com');
  }, []);
  const command = useCallback((func: string, args: unknown[] = []) => post({ event: 'command', func, args }), [post]);

  // Listen for state updates from the player.
  useEffect(() => {
    if (!videoId) return;
    const onMessage = (e: MessageEvent) => {
      if (!/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin)) return;
      if (e.source !== iframeRef.current?.contentWindow) return;
      let data: {event?: string;info?: unknown;};
      try {
        data = typeof e.data === 'string' ? JSON.parse(e.data) : e.data;
      } catch {
        return;
      }
      const info = data.info as {playerState?: number;} | number | undefined;
      const state =
      data.event === 'onStateChange' && typeof info === 'number' ? info :
      info && typeof info === 'object' && typeof info.playerState === 'number' ? info.playerState :
      undefined;
      if (state === undefined) return;
      lastStateAt.current = Date.now();
      setIsPlaying(state === PLAYING || state === BUFFERING);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [videoId]);

  // Once the iframe has loaded, ask the player to send us its state events.
  const listenTimer = useRef<number>();
  const onIframeLoad = useCallback(() => {
    let tries = 0;
    window.clearInterval(listenTimer.current);
    listenTimer.current = window.setInterval(() => {
      post({ event: 'listening', id: 'bg-music', channel: 'widget' });
      if (++tries >= 20 || lastStateAt.current) window.clearInterval(listenTimer.current);
    }, 250);
  }, [post]);
  useEffect(() => () => {
    window.clearInterval(listenTimer.current);
    window.clearTimeout(confirmTimer.current);
  }, []);

  /** Start playback — must be called directly from a tap/click handler. */
  const play = useCallback(() => {
    if (!videoId) return;
    command('unMute');
    command('playVideo');
    setIsPlaying(true); // optimistic; corrected by the player's state messages
    const requestedAt = Date.now();
    window.clearTimeout(confirmTimer.current);
    confirmTimer.current = window.setTimeout(() => {
      // No state update since the request: the browser didn't start it.
      if (lastStateAt.current < requestedAt) setIsPlaying(false);
    }, 2500);
  }, [command, videoId]);

  const pause = useCallback(() => {
    command('pauseVideo');
    setIsPlaying(false);
  }, [command]);

  const toggle = useCallback(() => {
    if (isPlaying) pause();else
    play();
  }, [isPlaying, pause, play]);

  const embedSrc = videoId ?
  `https://www.youtube.com/embed/${videoId}?enablejsapi=1&loop=1&playlist=${videoId}` +
  `&playsinline=1&controls=0&start=${Math.floor(startSeconds)}` +
  `&origin=${encodeURIComponent(window.location.origin)}` :
  null;

  return { iframeRef, videoId, isPlaying, toggle, play, embedSrc, onIframeLoad };
}
