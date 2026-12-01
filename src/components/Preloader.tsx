import { useEffect, useRef, useState } from 'react';
import { companyInfo, heroBackground } from '@/data/site';

const MIN_PRELOADER_MS = 2200;

export function Preloader({ onReveal }: { onReveal?: () => void }) {
  const [imageReady, setImageReady] = useState(false);
  const [minDelayDone, setMinDelayDone] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const onRevealRef = useRef(onReveal);
  onRevealRef.current = onReveal;

  const canExit = imageReady && minDelayDone;

  useEffect(() => {
    let active = true;
    const img = new Image();

    const finishImage = () => {
      if (active) setImageReady(true);
    };

    const handleLoad = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(finishImage, finishImage);
      } else {
        finishImage();
      }
    };

    img.addEventListener('load', handleLoad, { once: true });
    img.addEventListener('error', finishImage, { once: true });
    img.src = heroBackground;

    if (img.complete) {
      handleLoad();
    }

    const minTimer = window.setTimeout(() => {
      if (active) setMinDelayDone(true);
    }, MIN_PRELOADER_MS);

    // Fallback guard so slow or blocked networks never trap the visitor
    const fallbackTimer = window.setTimeout(finishImage, 8_000);

    return () => {
      active = false;
      window.clearTimeout(minTimer);
      window.clearTimeout(fallbackTimer);
      img.removeEventListener('load', handleLoad);
      img.removeEventListener('error', finishImage);
    };
  }, []);

  useEffect(() => {
    if (!canExit) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }

    document.body.style.overflow = '';
    const revealTimer = window.setTimeout(() => onRevealRef.current?.(), 350);
    const dismissTimer = window.setTimeout(() => setDismissed(true), 850);

    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(dismissTimer);
    };
  }, [canExit]);

  if (dismissed) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Cholan Impex"
      className={`fixed inset-0 z-[100] flex items-end justify-center bg-[#173D32] px-4 pb-6 transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] sm:px-8 sm:pb-10 ${
        canExit ? 'pointer-events-none -translate-y-full' : 'translate-y-0'
      }`}
    >
      <div className="relative w-full select-none text-center">
        <p className="font-sans text-[clamp(34px,11vw,190px)] font-bold uppercase leading-[0.88] tracking-[-0.02em] whitespace-nowrap text-[#F5F0E6]/15">
          {companyInfo.shortName}
        </p>
        <p
          aria-hidden="true"
          className="animate-[preloader-text-fill_2s_cubic-bezier(0.22,1,0.36,1)_both] absolute inset-0 font-sans text-[clamp(34px,11vw,190px)] font-bold uppercase leading-[0.88] tracking-[-0.02em] whitespace-nowrap text-[#C6A15B]"
        >
          {companyInfo.shortName}
        </p>
      </div>
    </div>
  );
}
