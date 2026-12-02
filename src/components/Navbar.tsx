import { useEffect, useState } from 'react';
import { Arrow } from '@/components/Arrow';
import { Link } from '@/components/Link';
import { Wordmark } from '@/components/Wordmark';
import { navItems } from '@/data/site';
import { useCatalogue } from '@/lib/catalogueStore';

export function Navbar({ path, revealed = true }: { path: string; revealed?: boolean }) {
  const [menu, setMenu] = useState(false);
  const { catalogueUrl } = useCatalogue();

  useEffect(() => {
    setMenu(false);
  }, [path]);

  const isActive = (to: string) => (to === '/' ? path === '/' : path === to || path.startsWith(`${to}/`));

  const primaryLinks = navItems.filter(item => !item.isDownload && !item.isCta);

  return (
    <header
      className={`pointer-events-none fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-out ${
        revealed ? 'translate-y-0 opacity-100 delay-[1800ms]' : '-translate-y-3 opacity-0'
      }`}
    >
      <div className="mx-auto flex min-h-24 max-w-[1440px] items-center justify-between gap-4 px-6 lg:px-10 xl:px-14">
        <div className="pointer-events-auto">
          <Wordmark />
        </div>

        <nav
          aria-label="Main navigation"
          className="pointer-events-auto hidden items-center gap-0.5 rounded-full bg-[#173D32] p-1.5 shadow-md ring-1 ring-[#C6A15B]/25 lg:flex"
        >
          {primaryLinks.map(item => (
            <Link
              key={item.to}
              to={item.to}
              className={`rounded-full px-3 py-2 text-[12px] font-medium whitespace-nowrap transition-colors xl:px-3.5 xl:text-[13px] ${
                isActive(item.to)
                  ? 'bg-[#C6A15B] text-[#173D32] font-semibold'
                  : 'text-[#F5F0E6] hover:bg-white/10 hover:text-[#C6A15B]'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={catalogueUrl}
            download="Cholan-Impex-Product-Catalogue.pdf"
            className="rounded-full px-3 py-2 text-[12px] font-medium whitespace-nowrap text-[#F5F0E6] transition-colors hover:bg-white/10 hover:text-[#C6A15B] xl:px-3.5 xl:text-[13px]"
          >
            Download Catalogue
          </a>
          <Link
            to="/quote"
            className={`ml-1 rounded-full px-3.5 py-2 text-[12px] font-semibold whitespace-nowrap transition-colors xl:px-4 xl:text-[13px] ${
              isActive('/quote')
                ? 'bg-[#F5F0E6] text-[#173D32]'
                : 'bg-[#C6A15B] text-[#173D32] hover:bg-[#d6b472]'
            }`}
          >
            Request a Quote
          </Link>
        </nav>

        <button
          type="button"
          className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#173D32] text-xl text-[#F5F0E6] ring-1 ring-[#C6A15B]/30 lg:hidden"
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
          className="pointer-events-auto mx-6 mb-4 rounded-2xl border border-[#C6A15B]/25 bg-[#173D32] p-3 text-[#F5F0E6] shadow-xl lg:hidden"
        >
          {primaryLinks.map(item => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMenu(false)}
              className={`block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                isActive(item.to) ? 'bg-[#C6A15B] text-[#173D32] font-semibold' : 'text-[#F5F0E6] hover:bg-white/10'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={catalogueUrl}
            download="Cholan-Impex-Product-Catalogue.pdf"
            onClick={() => setMenu(false)}
            className="block rounded-xl px-4 py-3 text-sm font-medium text-[#C6A15B] transition-colors hover:bg-white/10"
          >
            Download Catalogue (PDF)
          </a>
          <Link
            to="/quote"
            onClick={() => setMenu(false)}
            className="group mt-2 flex items-center justify-between rounded-full bg-[#C6A15B] px-5 py-3 text-sm font-semibold text-[#173D32] transition-colors hover:bg-[#d6b472]"
          >
            <span>Request a Quote</span>
            <Arrow />
          </Link>
        </nav>
      )}
    </header>
  );
}
