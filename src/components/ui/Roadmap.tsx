import { motion, MotionValue, useTransform } from 'framer-motion';
import { config } from '../../data/config';
import type { RoadmapItem } from '../../data/config';

interface RoadmapProps {
  progress: MotionValue<number>;
}

export function Roadmap({ progress }: RoadmapProps) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[#050505] perspective-1000">
      <div className="relative w-full max-w-4xl px-4 md:px-8 h-full flex flex-col justify-center">
        {/* Central timeline line */}
        <motion.div 
          className="absolute left-[30px] md:left-1/2 top-0 bottom-0 w-px bg-linear-to-b from-transparent via-[#FF77FF]/50 to-transparent"
          style={{ opacity: useTransform(progress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]) }}
        />

        {config.roadmap.map((item: RoadmapItem, index: number) => (
          <RoadmapItemComponent 
            key={index} 
            item={item} 
            index={index} 
            total={config.roadmap.length} 
            progress={progress} 
          />
        ))}
      </div>
    </div>
  );
}

function RoadmapItemComponent({ item, index, total, progress }: { 
  item: RoadmapItem; 
  index: number; 
  total: number; 
  progress: MotionValue<number> 
}) {
  const slice = 1 / total;
  const start = index * slice;
  const end = (index + 1) * slice;

  const opacity = useTransform(progress, [start, start + slice * 0.2, end - slice * 0.2, end], [0, 1, 1, 0]);
  
  // Responsive animations: simple fade + slide up on mobile, side-to-side on desktop
  const x = useTransform(progress, 
    [start, start + slice * 0.5, end], 
    [index % 2 === 0 ? -30 : 30, 0, index % 2 === 0 ? -30 : 30]
  );
  
  const scale = useTransform(progress, [start, start + slice * 0.5, end], [0.95, 1, 0.95]);

  return (
    <motion.div
      className={`absolute w-full flex md:items-center ${index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}
      style={{ opacity, x, scale, zIndex: total - index }}
    >
      <div className={`relative w-full md:max-w-sm pl-16 md:pl-0 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
        {/* Connection point (Dot on the line) */}
        <div className={`absolute top-1/2 -translate-y-1/2 left-[30px] md:left-auto ${index % 2 === 0 ? 'md:right-[-4px]' : 'md:left-[-4px]'} w-2 h-2 rounded-full bg-[#FF77FF] shadow-[0_0_10px_#FF77FF]`} />
        
        <span className="text-[#FF77FF] font-mono text-2xl md:text-4xl font-black mb-1 md:mb-2 block leading-none">{item.year}</span>
        <h3 className="text-lg md:text-2xl font-serif italic text-white mb-1 md:mb-3">{item.title}</h3>
        <p className="text-white/60 text-sm md:text-base leading-relaxed font-light line-clamp-3 md:line-clamp-none">
          {item.description}
        </p>
      </div>
    </motion.div>
  );
}
