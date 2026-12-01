import { useCallback, useRef, useState } from 'react';
import { extractYouTubeId } from '../lib/env';

/**
 * Background music from a hidden YouTube embed.
 *
 * The player is NOT preloaded muted: browsers pause a cross-origin video that is
 * unmuted later, because the guest's tap happened on our page, not inside the
 * YouTube frame. Instead the iframe is created on the guest's first tap with
 * autoplay + sound, which the browser allows right after a user gesture
 * (the iframe gets allow="autoplay").
 */
export function useYouTubeAudio(youtubeUrl: string, startSeconds = 0) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const videoId = extractYouTubeId(youtubeUrl);

  const postCommand = useCallback((func: string) => {
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: 'command', func, args: [] }),
      'https://www.youtube.com'
    );
  }, []);

  /** Start playback — call from a user gesture (tap). */
  const play = useCallback(() => {
    if (!videoId) return;
    if (!started) {
      setStarted(true); // mounts the iframe with autoplay + sound
    } else {
      postCommand('unMute');
      postCommand('playVideo');
    }
    setIsPlaying(true);
  }, [postCommand, started, videoId]);

  const toggle = useCallback(() => {
    if (!videoId) return;
    if (isPlaying) {
      postCommand('pauseVideo');
      setIsPlaying(false);
    } else {
      play();
    }
  }, [isPlaying, play, postCommand, videoId]);

  /** Embed URL — only rendered once `started` is true. */
  const embedSrc = videoId ?
  `https://www.youtube.com/embed/${videoId}?enablejsapi=1&autoplay=1&loop=1&playlist=${videoId}&playsinline=1&controls=0&start=${Math.floor(startSeconds)}` :
  null;

  return { iframeRef, videoId, isPlaying, toggle, play, started, embedSrc };
}
