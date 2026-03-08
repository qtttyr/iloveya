interface OverlaySectionProps {
  children: React.ReactNode;
  zIndex?: number;
  className?: string;
}

export function OverlaySection({ children, zIndex = 1, className = '' }: OverlaySectionProps) {
  return (
    <section 
      style={{ zIndex }} 
      className={`sticky top-0 h-screen w-full overflow-hidden pointer-events-none ${className}`}
    >
      <div className="relative w-full h-full">
        {children}
      </div>
    </section>
  );
}
