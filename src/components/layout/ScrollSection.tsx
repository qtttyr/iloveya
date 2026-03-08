import { useRef } from 'react';
import { useScroll, MotionValue } from 'framer-motion';

interface ScrollSectionProps {
  heightVh: number;
  children: (progress: MotionValue<number>) => React.ReactNode;
  zIndex?: number;
}

export function ScrollSection({ heightVh, children, zIndex = 1 }: ScrollSectionProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });

  return (
    <div ref={ref} className="relative w-full" style={{ height: `${heightVh}vh` }}>
      <div
        className="sticky top-0 h-screen w-full overflow-hidden"
        style={{ zIndex }}
      >
        {children(scrollYProgress)}
      </div>
    </div>
  );
}
