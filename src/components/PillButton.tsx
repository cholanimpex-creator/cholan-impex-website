import type { ReactNode } from 'react';
import { Arrow } from '@/components/Arrow';
import { Link } from '@/components/Link';

export function PillButton({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-5 rounded-full bg-[#173D32] py-2 pl-7 pr-2 text-[15px] font-medium whitespace-nowrap text-[#F5F0E6] shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#0F2B23] hover:shadow-md active:translate-y-0"
    >
      <span>{children}</span>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#C6A15B] text-[#173D32] transition-transform duration-300 ease-out group-hover:scale-105 group-hover:translate-x-0.5">
        <Arrow className="h-5 w-5" />
      </span>
    </Link>
  );
}
