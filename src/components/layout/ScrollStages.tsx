import { useScroll, useTransform, useSpring, motion, MotionValue } from 'framer-motion';
import { type CSSProperties } from 'react';
import { CinematicIntro } from '../ui/CinematicIntro';
import { MemoryCards } from '../ui/MemoryCards';
import { Roadmap } from '../ui/Roadmap';
import { ComplimentsGalaxy } from '../ui/ComplimentsGalaxy';
import { NYUSection } from '../ui/NYUSection';
import { FinalMessage } from '../ui/FinalMessage';

export function ScrollStages() {
  const { scrollYProgress } = useScroll();
  
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 30,
    restDelta: 0.001
  });

  // Re-mapped progress for 1500vh total (6 sections)
  const introProgress = useTransform(smoothProgress, [0, 0.15], [0, 1]);
  const memoryProgress = useTransform(smoothProgress, [0.13, 0.28], [0, 1]);
  const roadmapProgress = useTransform(smoothProgress, [0.26, 0.41], [0, 1]);
  const complimentsProgress = useTransform(smoothProgress, [0.39, 0.54], [0, 1]);
  const nyuProgress = useTransform(smoothProgress, [0.52, 0.82], [0, 1]);
  const finalProgress = useTransform(smoothProgress, [0.8, 1.0], [0, 1]);

  // Opacity layers transition
  const introOp = useTransform(smoothProgress, [0, 0.1, 0.15], [1, 1, 0]);
  const memoryOp = useTransform(smoothProgress, [0.1, 0.15, 0.28, 0.33], [0, 1, 1, 0]);
  const roadmapOp = useTransform(smoothProgress, [0.23, 0.28, 0.41, 0.46], [0, 1, 1, 0]);
  const complimentsOp = useTransform(smoothProgress, [0.36, 0.41, 0.54, 0.59], [0, 1, 1, 0]);
  const nyuOp = useTransform(smoothProgress, [0.49, 0.54, 0.8, 0.85], [0, 1, 1, 0]);
  const finalOp = useTransform(smoothProgress, [0.77, 0.82, 1], [0, 1, 1]);

  const introPE = useTransform(smoothProgress, (v) => (v < 0.15 ? 'auto' : 'none') as CSSProperties['pointerEvents']);
  const memoryPE = useTransform(smoothProgress, (v) => (v >= 0.15 && v < 0.28 ? 'auto' : 'none') as CSSProperties['pointerEvents']);
  const roadmapPE = useTransform(smoothProgress, (v) => (v >= 0.28 && v < 0.41 ? 'auto' : 'none') as CSSProperties['pointerEvents']);
  const complimentsPE = useTransform(smoothProgress, (v) => (v >= 0.41 && v < 0.54 ? 'auto' : 'none') as CSSProperties['pointerEvents']);
  const nyuPE = useTransform(smoothProgress, (v) => (v >= 0.54 && v < 0.82 ? 'auto' : 'none') as CSSProperties['pointerEvents']);
  const finalPE = useTransform(smoothProgress, (v) => (v >= 0.82 ? 'auto' : 'none') as CSSProperties['pointerEvents']);

  return (
    <div className="relative w-full h-[1500vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#050505]">
        
        <Layer opacity={introOp} pointerEvents={introPE} z={10}>
          <CinematicIntro progress={introProgress} />
        </Layer>

        <Layer opacity={memoryOp} pointerEvents={memoryPE} z={20}>
          <MemoryCards progress={memoryProgress} />
        </Layer>

        <Layer opacity={roadmapOp} pointerEvents={roadmapPE} z={30}>
          <Roadmap progress={roadmapProgress} />
        </Layer>

        <Layer opacity={complimentsOp} pointerEvents={complimentsPE} z={40}>
          <ComplimentsGalaxy progress={complimentsProgress} />
        </Layer>

        <Layer opacity={nyuOp} pointerEvents={nyuPE} z={50}>
          <NYUSection progress={nyuProgress} />
        </Layer>

        <Layer opacity={finalOp} pointerEvents={finalPE} z={60}>
          <FinalMessage progress={finalProgress} />
        </Layer>
        
      </div>
    </div>
  );
}

function Layer({ children, opacity, pointerEvents, z }: { 
  children: React.ReactNode, 
  opacity: MotionValue<number>, 
  pointerEvents: MotionValue<CSSProperties['pointerEvents']>,
  z: number
}) {
  return (
    <motion.div 
      className="absolute inset-0" 
      style={{ opacity, pointerEvents, zIndex: z }}
    >
      {children}
    </motion.div>
  );
}
