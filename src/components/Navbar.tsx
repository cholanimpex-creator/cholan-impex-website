import { useEffect, useState } from 'react';
import { Arrow } from '@/components/Arrow';
import { Link } from '@/components/Link';
import { Wordmark } from '@/components/Wordmark';
import { nav } from '@/data/site';

export function Navbar({ path, revealed = true }: { path: string; revealed?: boolean }) {
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    setMenu(false);
  }, [path]);

  const isActive = (to: string) => (to === '/' ? path === '/' : path === to || path.startsWith(`${to}/`));

  return (
    <header
      className={`pointer-events-none fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-out ${
        revealed ? 'translate-y-0 opacity-100 delay-[1800ms]' : '-translate-y-3 opacity-0'
      }`}
    >
      <div className="mx-auto flex min-h-24 max-w-[1440px] items-center justify-between gap-6 px-6 lg:px-14">
        <div className="pointer-events-auto">
          <Wordmark />
        </div>
        <nav
          aria-label="Main navigation"
          className="pointer-events-auto hidden items-center gap-1 rounded-full bg-[#0b414a] p-1.5 shadow-sm lg:flex"
        >
          {nav.map(([label, to]) => (
            <Link
              key={to}
              to={to}
              className={`rounded-full px-4 py-2 text-[13px] font-medium whitespace-nowrap transition-colors xl:px-5 ${
                isActive(to) ? 'bg-[#b9652c] text-white' : 'text-[#e2e8df] hover:bg-white/10 hover:text-white'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#0b414a] text-xl text-white lg:hidden"
          aria-label={menu ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menu}
          onClick={() => setMenu(open => !open)}
        >
          {menu ? '×' : '☰'}
        </button>
      </div>
      {menu && (
        <nav
          aria-label="Mobile navigation"
          className="pointer-events-auto mx-6 mb-4 rounded-2xl bg-[#0b414a] p-3 text-white shadow-lg lg:hidden"
        >
          {nav.map(([label, to]) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMenu(false)}
              className={`block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                isActive(to) ? 'bg-[#b9652c] text-white' : 'text-[#e2e8df] hover:bg-white/10'
              }`}
            >
              {label}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => setMenu(false)}
            className="group mt-2 flex items-center justify-between rounded-full bg-[#b9652c] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#985022]"
          >
            <span>Request a quote</span>
            <Arrow />
          </Link>
        </nav>
      )}
    </header>
  );
}
