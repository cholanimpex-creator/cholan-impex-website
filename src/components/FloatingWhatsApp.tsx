import { companyInfo } from '@/data/site';

export function FloatingWhatsApp({ visible = true }: { visible?: boolean }) {
  return (
    <a
      href={companyInfo.whatsappHref}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Cholan Impex on WhatsApp"
      className={`group fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#C6A15B]/40 bg-[#173D32] p-3.5 text-[#F5F0E6] shadow-[0_14px_30px_-8px_rgba(23,61,50,0.5)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:bg-[#0F2B23] hover:shadow-[0_18px_36px_-8px_rgba(23,61,50,0.6)] sm:right-7 sm:bottom-7 sm:pr-5 sm:pl-4 ${
        visible ? 'translate-y-0 scale-100 opacity-100 delay-[2100ms]' : 'pointer-events-none translate-y-4 scale-95 opacity-0'
      }`}
    >
      <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xs transition-transform duration-300 group-hover:scale-110">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-3.5 w-3.5">
          <path d="M12.04 2a9.9 9.9 0 0 0-8.46 15.08L2 22l5.08-1.52A9.92 9.92 0 1 0 12.04 2Zm5.78 14.08c-.24.68-1.4 1.3-1.94 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.82-4.2-4.96-4.4-.15-.2-1.18-1.57-1.18-3s.75-2.12 1.02-2.41c.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.24.59.82 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.07.18-.2.75-.88.95-1.18.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.56.34.08.13.08.73-.16 1.4Z" />
        </svg>
      </span>
      <span className="hidden text-[13px] font-medium tracking-[0.01em] text-[#F5F0E6] sm:inline">WhatsApp Enquiry</span>
    </a>
  );
}
