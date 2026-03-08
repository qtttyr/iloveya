import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useExperienceStore } from '../../store/useExperienceStore';

export function Lobby() {
  const { hasStarted, setStarted, playAudio } = useExperienceStore();
  const [isHovered, setIsHovered] = useState(false);

  const handleStart = () => {
    playAudio();
    setStarted(true);
  };

  if (hasStarted) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-[#050505] overflow-hidden">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] rounded-full bg-violet-900/20 blur-[120px]"
            animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/7/76/1k_Dissolve_Noise_Texture.png')] opacity-5 mix-blend-overlay" />
      </div>

      <AnimatePresence>
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-10 text-center space-y-12"
        >
            <div className="space-y-4">
                <motion.h2 
                    className="text-white/40 font-mono tracking-[0.5em] text-xs uppercase"
                    animate={{ opacity: [0.4, 0.8, 0.4] }}
                    transition={{ duration: 4, repeat: Infinity }}
                >
                    A Journey into the
                </motion.h2>
                <h1 className="text-6xl md:text-8xl font-serif italic text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                    Moonlight
                </h1>
            </div>

            <button 
                className="relative group px-12 py-5 bg-white/5 border border-white/10 rounded-full backdrop-blur-2xl transition-all duration-500 hover:scale-105 hover:bg-white/10 hover:border-white/30"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onClick={handleStart}
            >
                <span className="text-white/70 font-mono tracking-[0.4em] text-xs uppercase group-hover:text-white transition-colors duration-300">
                Enter the Dream
                </span>
                
                {/* Glow effect on hover */}
                <div className={`absolute inset-0 rounded-full bg-[#FF77FF]/10 blur-2xl transition-opacity duration-700 ${isHovered ? 'opacity-100' : 'opacity-0'} pointer-events-none`} />
            </button>
        </motion.div>
      </AnimatePresence>

      {/* Cinematic Border Overlay */}
      <div className="absolute inset-0 border-[40px] md:border-[80px] border-black pointer-events-none transition-all duration-1000" />
    </div>
  );
}
