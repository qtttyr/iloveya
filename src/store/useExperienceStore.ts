import { create } from 'zustand';
import { Howl } from 'howler';

interface ExperienceState {
  hasStarted: boolean;
  audioPlaying: boolean;
  scrollProgress: number;
  currentTime: number;
  setStarted: (started: boolean) => void;
  setAudioPlaying: (playing: boolean) => void;
  setScrollProgress: (progress: number) => void;
  setCurrentTime: (time: number) => void;
  
  // Audio actions
  initAudio: (src: string) => void;
  playAudio: () => void;
  pauseAudio: () => void;
  toggleAudio: () => void;
}

// Module-level singleton to survive HMR better and ensure strict one-instance policy
let globalSound: Howl | null = null;

export const useExperienceStore = create<ExperienceState>((set) => ({
  hasStarted: false,
  audioPlaying: false,
  scrollProgress: 0,
  currentTime: 0,

  setStarted: (started) => set({ hasStarted: started }),
  setAudioPlaying: (playing) => set({ audioPlaying: playing }),
  setScrollProgress: (progress) => set({ scrollProgress: progress }),
  setCurrentTime: (time) => set({ currentTime: time }),

  initAudio: (src) => {
    if (globalSound) {
      globalSound.unload();
      globalSound = null;
    }
    
    globalSound = new Howl({
      src: [src],
      html5: true,
      preload: true,
      onplay: () => set({ audioPlaying: true }),
      onpause: () => set({ audioPlaying: false }),
      onend: () => set({ audioPlaying: false }),
    });

    // Update current time continuously
    const update = () => {
      if (globalSound && globalSound.playing()) {
        set({ currentTime: globalSound.seek() as number });
        requestAnimationFrame(update);
      }
    };
    globalSound.on('play', () => requestAnimationFrame(update));
  },

  playAudio: () => {
    if (globalSound && !globalSound.playing()) {
      globalSound.play();
    }
  },

  pauseAudio: () => {
    if (globalSound && globalSound.playing()) {
      globalSound.pause();
    }
  },

  toggleAudio: () => {
    if (!globalSound) return;
    if (globalSound.playing()) {
      globalSound.pause();
    } else {
      globalSound.play();
    }
  }
}));
