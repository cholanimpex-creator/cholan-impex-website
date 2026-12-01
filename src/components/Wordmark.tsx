import { Link } from '@/components/Link';
import { companyInfo } from '@/data/site';

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className={`flex shrink-0 items-center gap-3 ${light ? 'text-[#F5F0E6]' : 'text-[#173D32]'}`}>
      <img
        src="/images/logo/Logo.webp?v=2"
        alt="Cholan Impex logo"
        className={`h-14 w-14 shrink-0 object-contain sm:h-[68px] sm:w-[68px] ${light ? 'rounded-full bg-[#F5F0E6] p-1' : ''}`}
      />
      <span className="font-sans text-[19px] font-bold uppercase leading-none tracking-[0.04em] sm:text-[21px]">
        {companyInfo.shortName}
      </span>
    </Link>
  );
}
