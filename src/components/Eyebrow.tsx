import type { ReactNode } from 'react';

export function Eyebrow({
  children,
  light = false,
  center = false,
}: {
  children: ReactNode;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <p
      className={`mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] ${
        center ? 'justify-center' : ''
      } ${light ? 'text-[#C6A15B]' : 'text-[#A88442]'}`}
    >
      <span className="h-px w-7 bg-current" />
      {children}
      {center && <span className="h-px w-7 bg-current" />}
    </p>
  );
}
