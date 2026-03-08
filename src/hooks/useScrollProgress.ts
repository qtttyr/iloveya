import { useScroll, useMotionValueEvent } from 'framer-motion';
import { useExperienceStore } from '../store/useExperienceStore';

export function useScrollProgress() {
  const { scrollYProgress } = useScroll();
  const setScrollProgress = useExperienceStore((state) => state.setScrollProgress);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setScrollProgress(latest);
  });

  return { scrollYProgress };
}
