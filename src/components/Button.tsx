import type { ReactNode } from 'react';
import { Arrow } from '@/components/Arrow';
import { Link } from '@/components/Link';

export function Button({
  to,
  children,
  outline = false,
  light = false,
}: {
  to: string;
  children: ReactNode;
  outline?: boolean;
  light?: boolean;
}) {
  return (
    <Link
      to={to}
      className={`group inline-flex min-h-12 items-center justify-between gap-5 rounded-full px-7 py-3 text-sm font-medium transition-all duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 ${
        outline
          ? `border ${
              light
                ? 'border-white/45 text-white hover:border-white hover:bg-white/10'
                : 'border-[#105762]/30 bg-white/80 text-[#105762] hover:border-[#105762] hover:bg-[#105762] hover:text-white'
            }`
          : 'bg-[#b9652c] text-white shadow-xs hover:bg-[#985022] hover:shadow-md'
      }`}
    >
      <span>{children}</span>
      <Arrow />
    </Link>
  );
}
