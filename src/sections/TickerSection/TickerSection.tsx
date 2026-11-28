import { tickerItems } from '@/data/site';

export function TickerSection({ revealed = true }: { revealed?: boolean }) {
  return (
    <div
      className={`overflow-hidden bg-[#faf8f2] py-6 transition-all duration-700 ease-out ${
        revealed ? 'translate-y-0 opacity-100 delay-[2100ms]' : 'translate-y-4 opacity-0'
      }`}
    >
      <div className="flex w-max animate-[marquee-rtl_45s_linear_infinite] hover:[animation-play-state:paused]">
        {[0, 1].map(copy => (
          <div key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center gap-12 pr-12">
            {tickerItems.map((t, i) => (
              <p key={`${copy}-${t}`} className="flex shrink-0 items-center gap-3 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.1em]">
                <span aria-hidden="true" className="text-[#a45d32]">
                  {['✧', '✳', '◎', '↗'][i % 4]}
                </span>
                {t}
              </p>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
