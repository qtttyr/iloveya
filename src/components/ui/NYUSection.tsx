import { motion, MotionValue, useTransform } from 'framer-motion';
import { config } from '../../data/config';

export function NYUSection({ progress }: { progress: MotionValue<number> }) {
  const { nyuSection } = config;

  // 0.0 -> 0.5: Fake letter
  // 0.5 -> 1.0: Real heart-to-heart message

  const fakeOp = useTransform(progress, [0, 0.1, 0.45, 0.55], [0, 1, 1, 0]);
  const realOp = useTransform(progress, [0.45, 0.55, 0.9, 1], [0, 1, 1, 0]);
  
  const letterY = useTransform(progress, [0, 0.5], [50, 0]);
  const realY = useTransform(progress, [0.5, 1], [50, 0]);

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[#050505] p-6">
      
      {/* 1. The Fake NYU Letter */}
      <motion.div 
        className="max-w-xl w-full bg-white text-black p-8 md:p-12 shadow-2xl rounded-sm font-serif"
        style={{ opacity: fakeOp, y: letterY }}
      >
        <div className="border-b border-black/10 pb-4 mb-6 flex justify-between items-center">
            <span className="font-bold text-xl tracking-tighter">NYU</span>
            <span className="text-xs text-gray-400 uppercase">Office of Admissions</span>
        </div>
        
        <h3 className="text-2xl font-bold mb-4">{nyuSection.fakeTitle}</h3>
        <p className="text-sm leading-relaxed whitespace-pre-line text-gray-800">
            {nyuSection.fakeContent}
        </p>
        
        <div className="mt-12 pt-6 border-t border-black/5 text-xs text-gray-400 italic">
            Sent via official university portal • March 2026
        </div>
      </motion.div>

      {/* 2. The Real Message */}
      <motion.div 
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-8"
        style={{ opacity: realOp, y: realY }}
      >
        <div className="mb-6">
            <motion.div 
              className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
                <div className="text-3xl">✨</div>
            </motion.div>
        </div>
        
        <h3 className="text-2xl md:text-4xl font-serif italic text-white mb-6 leading-relaxed max-w-2xl px-4">
            {nyuSection.realMessage}
        </h3>
        
        <motion.div 
          className="text-[#FF77FF] font-mono text-xs tracking-[0.4em] uppercase"
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ repeat: Infinity, duration: 3 }}
        >
          Keep reaching for the stars
        </motion.div>
      </motion.div>

    </div>
  );
}
