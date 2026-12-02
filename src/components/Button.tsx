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
      className={`group inline-flex min-h-12 items-center justify-center gap-4 rounded-full px-7 py-3 text-sm font-semibold whitespace-nowrap transition-all duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 ${
        outline
          ? `border ${
              light
                ? 'border-[#F5F0E6]/45 text-[#F5F0E6] hover:border-[#C6A15B] hover:bg-[#C6A15B]/15'
                : 'border-[#173D32]/30 bg-white/85 text-[#173D32] hover:border-[#173D32] hover:bg-[#173D32] hover:text-[#F5F0E6]'
            }`
          : 'bg-[#173D32] text-[#F5F0E6] shadow-xs hover:bg-[#0F2B23] hover:shadow-md'
      }`}
    >
      <span>{children}</span>
      <Arrow />
    </Link>
  );
}
