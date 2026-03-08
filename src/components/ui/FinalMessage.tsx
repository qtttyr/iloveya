import { useTransform, motion, MotionValue } from 'framer-motion';
import { config } from '../../data/config';

export function FinalMessage({ progress }: { progress: MotionValue<number> }) {
  const { finalMessage } = config;

  // Orb grows from nothing
  const orbScale   = useTransform(progress, [0, 0.4], [0, 1]);
  const orbOpacity = useTransform(progress, [0, 0.35], [0, 0.7]);

  // Text fades in 0.25 → 0.65, stays visible
  const textOpacity = useTransform(progress, [0.25, 0.6], [0, 1]);
  const textY       = useTransform(progress, [0.25, 0.6], [40, 0]);

  // Button appears last
  const btnOpacity = useTransform(progress, [0.75, 0.95], [0, 1]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden bg-[#050505]">

      {/* Moon glow orb */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[600px] md:h-[600px] rounded-full pointer-events-none blur-2xl md:blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(255,119,255,0.6) 25%, rgba(139,92,246,0) 65%)',
          scale: orbScale,
          opacity: orbOpacity,
        }}
      />

      {/* Text */}
      <motion.div
        className="relative z-10 text-center space-y-4 md:space-y-10 flex flex-col items-center pointer-events-none max-w-[90vw]"
        style={{ opacity: textOpacity, y: textY }}
      >
        <p className="text-[#FF77FF] font-mono tracking-[0.3em] md:tracking-[0.5em] text-[10px] md:text-xs uppercase opacity-80">
          {finalMessage.subtitle}
        </p>

        <h2 className="text-4xl md:text-8xl lg:text-[9rem] font-serif italic text-white leading-tight md:leading-[0.85] drop-shadow-[0_0_60px_rgba(255,119,255,0.4)] whitespace-pre-line px-4">
          {finalMessage.title}
        </h2>

        <p className="text-sm md:text-xl text-white/70 font-light max-w-xl mx-auto leading-relaxed font-mono tracking-tight whitespace-pre-line px-6">
          {finalMessage.description}
        </p>
      </motion.div>

      {/* Replay button */}
      <motion.div
        className="absolute bottom-14 z-10"
        style={{ opacity: btnOpacity }}
      >
        <button
          onClick={scrollToTop}
          className="px-10 py-4 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 backdrop-blur-xl transition-all uppercase tracking-[0.4em] text-xs text-white font-bold cursor-pointer hover:scale-105 hover:shadow-[0_0_40px_rgba(255,119,255,0.4)]"
        >
          Replay Memory
        </button>
      </motion.div>
    </div>
  );
}
