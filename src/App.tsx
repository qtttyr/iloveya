import { useEffect } from 'react';
import { useExperienceStore } from './store/useExperienceStore';

import { Lobby } from './components/ui/Lobby';
import './App.css';
import { ExperienceTimeline } from './components/layout/ExperienceTimeline';

function App() {
  const { initAudio, hasStarted } = useExperienceStore();
  
  useEffect(() => {
    initAudio('/assets/song.mp3');
  }, [initAudio]);

  return (
    <div className={`relative w-full bg-[#050505] text-white ${hasStarted ? 'min-h-screen' : 'h-screen overflow-hidden'}`}>
      <Lobby />
      {hasStarted && <ExperienceTimeline />}
    </div>
  );
}

export default App;
