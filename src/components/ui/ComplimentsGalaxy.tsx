import { motion, MotionValue, useTransform } from 'framer-motion';
import { config } from '../../data/config';

export function ComplimentsGalaxy({ progress }: { progress: MotionValue<number> }) {
  const { compliments } = config;

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[#050505] overflow-hidden">
      {/* Background stardust */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,119,255,0.05)_0%,transparent_70%)]" />
      
      <div className="relative w-full max-w-4xl h-full flex flex-col items-center justify-center px-6">
        {compliments.map((text, i) => (
          <ComplimentItem 
            key={i} 
            text={text} 
            index={i} 
            total={compliments.length} 
            progress={progress} 
          />
        ))}

        {/* Floating background elements */}
        <motion.div 
            className="absolute top-1/4 left-1/4 w-32 h-32 bg-[#FF77FF]/10 blur-3xl rounded-full"
            style={{ opacity: useTransform(progress, [0, 0.5, 1], [0, 1, 0]) }}
            animate={{ scale: [1, 1.5, 1], x: [0, 50, 0] }}
            transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div 
            className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-[#8B5CF6]/10 blur-3xl rounded-full"
            style={{ opacity: useTransform(progress, [0, 0.5, 1], [0, 1, 0]) }}
            animate={{ scale: [1.2, 0.8, 1.2], y: [0, -40, 0] }}
            transition={{ duration: 12, repeat: Infinity }}
        />
      </div>
    </div>
  );
}

function ComplimentItem({ text, index, total, progress }: { 
  text: string; 
  index: number; 
  total: number; 
  progress: MotionValue<number> 
}) {
  const sliceSize = 1 / total;
  const start = index * sliceSize;
  const end = (index + 1) * sliceSize;

  const opacity = useTransform(progress, [start, start + sliceSize * 0.2, end - sliceSize * 0.2, end], [0, 1, 1, 0]);
  const scale = useTransform(progress, [start, start + sliceSize * 0.5, end], [0.8, 1.1, 0.8]);
  const y = useTransform(progress, [start, end], [40, -40]);

  return (
    <motion.div
      className="absolute text-center max-w-lg"
      style={{ opacity, scale, y }}
    >
      <span className="text-[#FF77FF] font-mono text-[10px] uppercase tracking-[0.6em] mb-4 block opacity-50">
        Thinking of you
      </span>
      <h3 className="text-3xl md:text-5xl lg:text-6xl font-serif italic text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.3)] leading-tight">
        {text}
      </h3>
    </motion.div>
  );
}
