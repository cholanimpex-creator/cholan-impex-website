import { Arrow } from '@/components/Arrow';
import { Link } from '@/components/Link';
import { Reveal } from '@/components/Reveal';
import { Wordmark } from '@/components/Wordmark';
import { useCatalogue } from '@/lib/catalogueStore';
import { useProducts } from '@/lib/productsStore';
import { companyInfo, nav } from '@/data/site';

export function Footer() {
  const { products } = useProducts();
  const { catalogueUrl } = useCatalogue();
  return (
    <footer className="bg-[#173D32] text-[#F5F0E6]">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-14">
        <Reveal variant="up">
          <div className="flex flex-col justify-between gap-8 border-b border-[#F5F0E6]/15 pt-16 pb-12 lg:flex-row lg:items-center">
            <div>
              <Wordmark light />
              <p className="mt-4 max-w-md text-sm leading-6 text-[#E5DEC9]">
                Indian coffee, cardamom and spices for international markets. Built on quality, integrity and lasting trade relationships.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/quote"
                className="group inline-flex h-14 items-center gap-4 rounded-full bg-[#C6A15B] py-2 pl-6 pr-2 text-sm font-semibold whitespace-nowrap text-[#173D32] transition-colors hover:bg-[#d6b472]"
              >
                <span>Request a Quote</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#173D32] text-[#F5F0E6] transition-transform duration-200 group-hover:scale-105">
                  <Arrow className="h-4 w-4" />
                </span>
              </Link>
              <a
                href={catalogueUrl}
                download="Cholan-Impex-Product-Catalogue.pdf"
                className="group inline-flex h-14 items-center gap-3 rounded-full border border-[#C6A15B]/45 px-7 text-sm font-medium whitespace-nowrap text-[#F5F0E6] transition-colors hover:border-[#C6A15B] hover:bg-[#C6A15B]/15"
              >
                <span>Download Catalogue</span>
                <Arrow />
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal variant="up" delay={100}>
          <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.15fr_0.75fr_0.85fr_1.25fr]">
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">Export Operations</h3>
              <p className="mt-5 max-w-xs text-sm leading-7 text-[#E5DEC9]">
                Pre shipment inspection, export grade packaging, and customs documentation coordinated from Chennai for European and global buyers.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {['FOB', 'CIF', 'CFR', 'EXW', 'Sea & Air'].map(term => (
                  <span key={term} className="rounded-full border border-[#C6A15B]/30 bg-white/5 px-3 py-1 text-[11px] font-medium text-[#F5F0E6]">
                    {term}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">Quick Links</h3>
              <ul className="mt-4 space-y-1">
                {nav.map(([label, to]) => (
                  <li key={to}>
                    <Link to={to} className="inline-flex min-h-8 items-center text-sm text-[#E5DEC9] transition-colors hover:text-[#C6A15B]">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">Product Categories</h3>
              <ul className="mt-4 space-y-1">
                {products.map(p => (
                  <li key={p.id}>
                    <Link
                      to={`/products/${p.id}`}
                      className="inline-flex min-h-8 items-center text-sm text-[#E5DEC9] transition-colors hover:text-[#C6A15B]"
                    >
                      {p.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/sourcing" className="inline-flex min-h-8 items-center text-sm text-[#E5DEC9] transition-colors hover:text-[#C6A15B]">
                    Custom Spices
                  </Link>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-[#C6A15B]/25 bg-[#0F2B23] p-6">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">Business Contact</h3>
              <p className="mt-4 text-sm leading-6 text-[#E5DEC9]">
                {companyInfo.name}
                <br />
                126/2-02 (269/02-2), Thambu Chetty Street,
                <br />
                George Town, Mannady, Chennai,
                <br />
                Tamil Nadu – 600001, India.
              </p>
              <div className="mt-4 space-y-1 border-t border-white/15 pt-4 text-sm">
                <a href={`mailto:${companyInfo.email}`} className="block py-0.5 text-[#F5F0E6] transition-colors hover:text-[#C6A15B]">
                  {companyInfo.email}
                </a>
                <a href={`mailto:${companyInfo.infoEmail}`} className="block py-0.5 text-xs text-[#E5DEC9] transition-colors hover:text-[#C6A15B]">
                  {companyInfo.infoEmail}
                </a>
                <a href={companyInfo.phoneHref} className="block py-0.5 text-[#E5DEC9] transition-colors hover:text-[#C6A15B]">
                  {companyInfo.phoneDisplay}
                </a>
              </div>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-white/15 pt-4 text-xs font-medium uppercase tracking-[0.12em] text-[#C6A15B]">
                {[
                  ['WhatsApp', companyInfo.whatsappHref],
                  ['Telegram', companyInfo.telegramHref],
                  ['LinkedIn', companyInfo.linkedinHref],
                  ['Facebook', companyInfo.facebookHref],
                  ['Instagram', companyInfo.instagramHref],
                ].map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1 transition-colors hover:text-[#F5F0E6]"
                  >
                    <span>{label}</span>
                    <Arrow className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 py-6 text-[12px] text-[#E5DEC9]">
          <p>
            © {new Date().getFullYear()} {companyInfo.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="transition-colors hover:text-[#C6A15B]">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-[#C6A15B]">
              Terms &amp; Conditions
            </Link>
            <span>Chennai, Tamil Nadu, India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
