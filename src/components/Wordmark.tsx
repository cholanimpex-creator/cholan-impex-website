import { Link } from '@/components/Link';
import { companyInfo } from '@/data/site';

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className={`flex shrink-0 items-center gap-3 ${light ? 'text-white' : 'text-[#105762]'}`}>
      <img
        src="/images/logo/Logo.webp?v=2"
        alt=""
        aria-hidden="true"
        className={`h-14 w-14 shrink-0 object-contain sm:h-[72px] sm:w-[72px] ${light ? 'rounded-full bg-[#faf8f2] p-1' : ''}`}
      />
      <span className="font-sans text-[20px] font-bold uppercase leading-none tracking-[0.02em] sm:text-[22px]">
        {companyInfo.shortName}
      </span>
    </Link>
  );
}
