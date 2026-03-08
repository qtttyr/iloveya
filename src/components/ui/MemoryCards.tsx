import { useTransform, motion, MotionValue } from 'framer-motion';
import { useMemo } from 'react';
import { config } from '../../data/config';

export function MemoryCards({ progress }: { progress: MotionValue<number> }) {
  const photos = useMemo(() =>
    config.assets.photos.map((src, i) => ({
      src,
      angle: (i % 2 === 0 ? -1 : 1) * ((i * 3) % 7 + 3),
      xOffset: ((i * 17) % 60) - 30,
      yOffset: ((i * 13) % 40) - 20,
    })),
  []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#050505]">
      {/* Photos phase: progress 0 → 1 */}
      <PhotosPhase progress={progress} photos={photos} />
    </div>
  );
}

// ─── Photos ────────────────────────────────────────────────────────────────

interface PhotoData {
  src: string;
  angle: number;
  xOffset: number;
  yOffset: number;
}

function PhotosPhase({ progress, photos }: { progress: MotionValue<number>; photos: PhotoData[] }) {
  // Whole phase fades out at the very end 0.85 → 1.0
  const phaseOpacity = useTransform(progress, [0.85, 1], [1, 0]);

  // Text fades in 0.1 → 0.3
  const textOp = useTransform(progress, [0, 0.15, 0.35], [0, 1, 1]);
  const textY = useTransform(progress, [0, 0.15, 0.35], [20, 0, 0]);

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-start pt-20 md:pt-32 pointer-events-none"
      style={{ opacity: phaseOpacity }}
    >
      <motion.div 
        className="mb-8 md:mb-16 px-6 text-center z-50 transition-all"
        style={{ opacity: textOp, y: textY }}
      >
        <h2 className="text-3xl md:text-6xl font-serif italic text-white drop-shadow-[0_0_20px_rgba(255,119,255,0.4)]">
          Самая красивая девушка <br className="md:hidden" /> во вселенной
        </h2>
        <div className="w-24 h-px bg-linear-to-r from-transparent via-[#FF77FF] to-transparent mx-auto mt-4" />
      </motion.div>

      {/* The polaroid stack container - centered in the remaining space */}
      <div className="relative flex-1 w-full flex items-center justify-center -mt-10 md:mt-0">
        {photos.map((photo, i) => (
          <Polaroid key={i} photo={photo} index={i} total={photos.length} progress={progress} />
        ))}
      </div>
    </motion.div>
  );
}

function Polaroid({ photo, index, total, progress }: { photo: PhotoData; index: number; total: number; progress: MotionValue<number> }) {
  // Each photo gets a slice of 0 → 0.9 (make it longer to avoid gaps)
  const sliceSize = 0.9 / total;
  const start = index * sliceSize;

  // Reduced springy entry for mobile: 300px instead of 900px
  const y   = useTransform(progress, [start, start + sliceSize * 0.5], [400, photo.yOffset]);
  const op  = useTransform(progress, [start, start + sliceSize * 0.35], [0, 1]);
  const scale = useTransform(progress, [start, start + sliceSize * 0.5], [0.8, 1]);

  return (
    <motion.div
      className="absolute"
      style={{
        y,
        opacity: op,
        scale,
        rotate: photo.angle,
        x: photo.xOffset,
        zIndex: index,
      }}
    >
      <div className="bg-white p-2 md:p-3 pb-10 md:pb-14 shadow-2xl rounded-sm relative">
        <img
          src={photo.src}
          className="w-40 h-40 md:w-72 md:h-72 object-cover"
          alt=""
          draggable={false}
        />
        {/* tape strip */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-4 md:w-20 md:h-6 bg-yellow-100/40 backdrop-blur-sm rotate-2 border border-white/20" />
      </div>
    </motion.div>
  );
}
