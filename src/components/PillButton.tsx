import type { ReactNode } from 'react';
import { Arrow } from '@/components/Arrow';
import { Link } from '@/components/Link';

export function PillButton({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-5 rounded-full bg-[#0b414a] py-2 pl-7 pr-2 text-[15px] font-medium whitespace-nowrap text-white shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#105762] hover:shadow-md active:translate-y-0"
    >
      <span>{children}</span>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#b9652c] text-white transition-transform duration-300 ease-out group-hover:scale-105 group-hover:translate-x-0.5">
        <Arrow className="h-5 w-5" />
      </span>
    </Link>
  );
}
