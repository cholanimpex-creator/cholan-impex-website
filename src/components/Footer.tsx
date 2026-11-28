import { Arrow } from '@/components/Arrow';
import { Link } from '@/components/Link';
import { Reveal } from '@/components/Reveal';
import { Wordmark } from '@/components/Wordmark';
import { products } from '@/data/products';
import { companyInfo, nav } from '@/data/site';

export function Footer() {
  return (
    <footer className="bg-[#0b414a] text-[#faf8f2]">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-14">
        <Reveal variant="up">
          <div className="flex flex-col justify-between gap-8 border-b border-white/15 pt-16 pb-12 lg:flex-row lg:items-center">
          <div>
            <Wordmark light />
            <p className="mt-4 max-w-md text-sm leading-6 text-[#d1dcd5]">
              South India’s finest coffee, spices, and custom sourcing, connecting trusted Indian origins with global buyers.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-4 rounded-full bg-[#b9652c] py-2 pl-6 pr-2 text-sm font-medium text-white transition-colors hover:bg-[#985022]"
            >
              <span>Request a quote</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0b414a] text-white transition-transform duration-200 group-hover:scale-105">
                <Arrow className="h-4 w-4" />
              </span>
            </Link>
            <a
              href={companyInfo.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/50 hover:bg-white/10"
            >
              <span>WhatsApp</span>
              <Arrow />
            </a>
          </div>
        </div>
        </Reveal>

        <Reveal variant="up" delay={100}>
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.75fr_0.85fr_1.2fr]">
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e8c39d]">Trade &amp; Logistics</h3>
            <p className="mt-5 max-w-xs text-sm leading-7 text-[#d1dcd5]">
              Export-standard packing, grade verification, and complete trade documentation coordinated from Chennai for every shipment.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {['FOB', 'CIF', 'CFR', 'EXW', 'Sea & Air'].map(term => (
                <span key={term} className="rounded-full border border-white/18 bg-white/5 px-3 py-1 text-[11px] font-medium text-[#e2e8df]">
                  {term}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e8c39d]">Company</h3>
            <ul className="mt-4 space-y-1">
              {nav.map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="inline-flex min-h-9 items-center text-sm text-[#e2e8df] transition-colors hover:text-[#e8c39d]">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e8c39d]">Our Collection</h3>
            <ul className="mt-4 space-y-1">
              {products.map(p => (
                <li key={p.id}>
                  <Link
                    to={`/products/${p.id}`}
                    className="inline-flex min-h-9 items-center text-sm text-[#e2e8df] transition-colors hover:text-[#e8c39d]"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/sourcing" className="inline-flex min-h-9 items-center text-sm text-[#e2e8df] transition-colors hover:text-[#e8c39d]">
                  Custom Sourcing
                </Link>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-white/12 bg-[#105762]/55 p-6">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e8c39d]">Chennai Office</h3>
            <p className="mt-4 text-sm leading-6 text-[#e2e8df]">
              {companyInfo.name}
              <br />
              126/2-02 (269/02-2), Thambu Chetty Street,
              <br />
              George Town, Mannady, Chennai,
              <br />
              Tamil Nadu – 600001, India.
            </p>
            <div className="mt-4 space-y-1.5 border-t border-white/15 pt-4 text-sm">
              <a href={`mailto:${companyInfo.email}`} className="block py-1 text-white transition-colors hover:text-[#e8c39d]">
                {companyInfo.email}
              </a>
              <a href={companyInfo.phoneHref} className="block py-1 text-[#e2e8df] transition-colors hover:text-[#e8c39d]">
                {companyInfo.phoneDisplay}
              </a>
            </div>
            <div className="mt-4 flex flex-wrap gap-4 border-t border-white/15 pt-4 text-xs font-medium uppercase tracking-[0.14em] text-[#e8c39d]">
              <a
                href={companyInfo.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <span>WhatsApp</span>
                <Arrow className="h-3.5 w-3.5" />
              </a>
              <a
                href={companyInfo.instagramHref}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <span>Instagram</span>
                <Arrow className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
        </Reveal>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 py-6 text-[12px] text-[#d1dcd5]">
          <p>
            © {new Date().getFullYear()} {companyInfo.name}. All rights reserved.
          </p>
          <p>Established 2026 · Chennai, Tamil Nadu, India</p>
        </div>
      </div>
    </footer>
  );
}
