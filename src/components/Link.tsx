import type { MouseEvent, ReactNode } from 'react';
import { navigate, resolveHref } from '@/lib/router';

export function Link({
  to,
  children,
  className = '',
  onClick,
}: {
  to: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }
    e.preventDefault();
    onClick?.();
    navigate(to);
  };

  return (
    <a href={resolveHref(to)} className={className} onClick={handleClick}>
      {children}
    </a>
  );
}
