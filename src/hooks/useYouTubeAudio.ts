import { useCallback, useRef, useState } from 'react';
import { extractYouTubeId } from '../lib/env';

export function useYouTubeAudio(youtubeUrl: string) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoId = extractYouTubeId(youtubeUrl);

  const postCommand = useCallback((func: string) => {
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: 'command', func, args: [] }),
      'https://www.youtube.com'
    );
  }, []);

  const toggle = useCallback(() => {
    if (!videoId) return;
    if (isPlaying) {
      postCommand('pauseVideo');
    } else {
      postCommand('unMute');
      postCommand('playVideo');
    }
    setIsPlaying((prev) => !prev);
  }, [isPlaying, postCommand, videoId]);

  /** Start playback (call from a user gesture so the browser allows sound). */
  const play = useCallback(() => {
    if (!videoId || isPlaying) return;
    postCommand('unMute');
    postCommand('playVideo');
    setIsPlaying(true);
  }, [isPlaying, postCommand, videoId]);

  return { iframeRef, videoId, isPlaying, toggle, play };
}
