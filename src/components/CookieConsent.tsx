import { useEffect, useState } from 'react';
import { Link } from '@/components/Link';
import { companyInfo } from '@/data/site';
import { loadGoogleAnalytics } from '@/lib/seo';

const STORAGE_KEY = 'cholan_analytics_consent';

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'accepted' && companyInfo.gaMeasurementId) {
      loadGoogleAnalytics(companyInfo.gaMeasurementId);
      return;
    }
    if (!saved) {
      const timer = window.setTimeout(() => setVisible(true), 2200);
      return () => window.clearTimeout(timer);
    }
  }, []);

  if (!visible) return null;

  const handleChoice = (choice: 'accepted' | 'declined') => {
    localStorage.setItem(STORAGE_KEY, choice);
    if (choice === 'accepted' && companyInfo.gaMeasurementId) {
      loadGoogleAnalytics(companyInfo.gaMeasurementId);
    }
    setVisible(false);
  };

  return (
    <aside
      aria-label="Privacy and analytics preferences"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-xl rounded-2xl border border-[#C6A15B]/35 bg-[#173D32] p-5 text-[#F5F0E6] shadow-2xl sm:left-6 sm:right-auto"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C6A15B]">Privacy &amp; Analytics</p>
      <p className="mt-2 text-xs leading-5 text-[#E5DEC9]">
        We respect EU/GDPR privacy standards. Essential site functions run without tracking; optional analytics are only enabled with your consent.{' '}
        <Link to="/privacy-policy" className="underline underline-offset-2 hover:text-[#C6A15B]">
          Privacy Policy
        </Link>
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => handleChoice('accepted')}
          className="rounded-full bg-[#C6A15B] px-4 py-2 text-xs font-semibold text-[#173D32] transition-colors hover:bg-[#d6b472]"
        >
          Accept Analytics
        </button>
        <button
          type="button"
          onClick={() => handleChoice('declined')}
          className="rounded-full border border-[#F5F0E6]/30 px-4 py-2 text-xs font-medium text-[#F5F0E6] transition-colors hover:bg-white/10"
        >
          Essential Only
        </button>
      </div>
    </aside>
  );
}
