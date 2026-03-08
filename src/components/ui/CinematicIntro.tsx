import { useTransform, motion, MotionValue } from 'framer-motion';
import { useExperienceStore } from '../../store/useExperienceStore';

export function CinematicIntro({ progress }: { progress: MotionValue<number> }) {
  const { hasStarted } = useExperienceStore();

  // Text is visible 0→0.6, fades + scales out 0.6→0.85
  const textOpacity = useTransform(progress, [0, 0.05, 0.6, 0.85], [1, 1, 1, 0]);
  const textScale   = useTransform(progress, [0, 0.6, 0.85], [1, 1, 1.15]);
  const textBlur    = useTransform(progress, [0, 0.65, 0.85], [0, 0, 20]);

  const subOpacity  = useTransform(progress, [0, 0.1, 0.55, 0.75], [0, 1, 1, 0]);
  const subY        = useTransform(progress, [0, 0.1, 0.55, 0.75], [20, 0, 0, -20]);

  // Sailor Moon gif replacement fades in as text fades out
  const bgOpacity   = useTransform(progress, [0.55, 0.75, 0.92, 1], [0, 0.45, 0.45, 0]);

  // Scroll indicator fades out quickly
  const indicatorOpacity = useTransform(progress, [0, 0.12], [1, 0]);

  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-[#050505]">

      {/* Ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(139,92,246,0.12)_0%,_transparent_70%)] pointer-events-none" />

      {/* Ambient animated background */}
      <motion.div
        className="absolute inset-0 bg-linear-to-br from-[#050505] via-[#1a1033] to-[#050505]"
        style={{ opacity: bgOpacity }}
        animate={{
          background: [
            'radial-gradient(circle at 20% 30%, rgba(255,119,255,0.15) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 70%, rgba(139,92,246,0.15) 0%, transparent 50%)',
            'radial-gradient(circle at 20% 30%, rgba(255,119,255,0.15) 0%, transparent 50%)'
          ]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />

      {/* Main content */}
      <div className="relative z-10 w-full max-w-5xl px-4 md:px-6 text-center">
        <motion.h1
          className="text-5xl md:text-9xl lg:text-[10rem] font-bold text-white tracking-tighter leading-[0.9] md:leading-none"
          style={{
            scale: textScale,
            opacity: textOpacity,
            filter: useTransform(textBlur, (v) => `blur(${v}px)`),
            textShadow: '0 0 60px rgba(255,119,255,0.2)',
          }}
        >
          YOU&apos;RE THE
          <br />
          <span className="italic font-serif bg-clip-text text-transparent bg-linear-to-b from-white via-[#FF77FF] to-[#8B5CF6]">
            UNIVERSE
          </span>
        </motion.h1>

        <motion.p
          className="mt-4 md:mt-8 text-lg md:text-2xl text-white/60 font-light tracking-[0.2em] md:tracking-widest uppercase"
          style={{ opacity: subOpacity, y: subY }}
        >
          Happy 8th of March
        </motion.p>
      </div>

      {/* Scroll indicator */}
      {hasStarted && (
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
          style={{ opacity: indicatorOpacity }}
        >
          <span className="text-[10px] tracking-[0.3em] text-white/40 uppercase">Scroll</span>
          <motion.div
            className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent"
            animate={{ scaleY: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          />
        </motion.div>
      )}
    </div>
  );
}
