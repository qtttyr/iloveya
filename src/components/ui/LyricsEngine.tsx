import { motion, AnimatePresence } from 'framer-motion';
import { config } from '../../data/config';

export function LyricsEngine({ currentTime }: { currentTime: number }) {
  // Compute active lyric during render to avoid useEffect/setState issues
  const activeLyric = config.lyrics.reduce((prev, curr) => {
    if (currentTime >= curr.time) {
      return curr;
    }
    return prev;
  }, { time: 0, text: null } as { time: number, text: string | null });

  const currentLyric = activeLyric.text;

  return (
    <div className="fixed inset-0 pointer-events-none flex items-center justify-center z-50">
      <AnimatePresence mode="wait">
        {currentLyric && (
          <motion.div
            key={currentLyric}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center px-4"
          >
            <p className="text-4xl md:text-6xl lg:text-8xl font-serif italic text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.8)]"
               style={{ 
                 textShadow: '0 0 50px rgba(255,119,255,0.6), 0 0 100px rgba(255,119,255,0.3)',
                 padding: '20px'
               }}>
              {currentLyric}
            </p>
            <motion.div 
              className="absolute inset-0 bg-white/20 blur-3xl rounded-full"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: [0, 0.3, 0], scale: [0.5, 1.5, 2] }}
              transition={{ duration: 1 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
