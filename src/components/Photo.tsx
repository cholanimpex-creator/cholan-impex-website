import { useState } from 'react';

export function Photo({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);

  return failed ? (
    <div className={`flex items-center justify-center bg-[#dbe0d2] p-8 text-center text-sm font-medium text-[#105762] ${className}`}>
      {alt}
    </div>
  ) : (
    <img src={src} alt={alt} decoding="async" className={`object-cover ${className}`} onError={() => setFailed(true)} />
  );
}
