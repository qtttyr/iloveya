import { useState, useEffect } from 'react';
import { Howl } from 'howler';

// Singleton instance for the audio
let sound: Howl | null = null;

export function useAudioSync(src: string) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    if (!sound) {
      sound = new Howl({
        src: [src],
        html5: true, 
        preload: true,
        onplay: () => setIsPlaying(true),
        onpause: () => setIsPlaying(false),
        onend: () => setIsPlaying(false),
      });
    }

    return () => {
      // Don't destroy singleton, just ensure it's not leaking
    };
  }, [src]);

  // Sync current time
  useEffect(() => {
    let animationFrameId: number;

    const updateCurrentTime = () => {
      if (sound && isPlaying) {
        setCurrentTime(sound.seek() as number);
      }
      animationFrameId = requestAnimationFrame(updateCurrentTime);
    };

    if (isPlaying) {
      updateCurrentTime();
    }

    return () => cancelAnimationFrame(animationFrameId);
  }, [isPlaying]);

  const togglePlay = () => {
    if (!sound) return;
    if (isPlaying) {
      sound.pause();
    } else {
      sound.play();
    }
  };

  return { isPlaying, currentTime, togglePlay, sound };
}
