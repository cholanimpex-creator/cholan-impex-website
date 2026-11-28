import { useEffect, useRef, useState, type ReactNode } from 'react';

export type RevealVariant = 'up' | 'down' | 'left' | 'right' | 'scale' | 'fade';

const hiddenStyles: Record<RevealVariant, string> = {
  up: 'translate-y-7 opacity-0',
  down: '-translate-y-6 opacity-0',
  left: 'translate-x-7 opacity-0',
  right: '-translate-x-7 opacity-0',
  scale: 'scale-[0.96] opacity-0',
  fade: 'opacity-0',
};

const visibleStyles: Record<RevealVariant, string> = {
  up: 'translate-y-0 opacity-100',
  down: 'translate-y-0 opacity-100',
  left: 'translate-x-0 opacity-100',
  right: 'translate-x-0 opacity-100',
  scale: 'scale-100 opacity-100',
  fade: 'opacity-100',
};

export function Reveal({
  children,
  variant = 'up',
  delay = 0,
  duration = 700,
  className = '',
}: {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: visible && delay ? `${delay}ms` : '0ms',
      }}
      className={`transition-[opacity,transform] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] ${
        visible ? visibleStyles[variant] : hiddenStyles[variant]
      } ${className}`}
    >
      {children}
    </div>
  );
}
