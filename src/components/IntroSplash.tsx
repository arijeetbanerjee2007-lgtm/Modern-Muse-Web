import React, { useEffect, useState } from 'react';
import { BrandMark, EditorialButton } from './BrandMark';

interface IntroSplashProps {
  visible: boolean;
  onDismiss: () => void;
}

export function IntroSplash({ visible, onDismiss }: IntroSplashProps) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!visible) return;
    const fadeTimer = window.setTimeout(() => setFading(true), 2200);
    const hideTimer = window.setTimeout(() => onDismiss(), 2750);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, [visible, onDismiss]);

  if (!visible) return null;

  const handleSkip = () => {
    setFading(true);
    window.setTimeout(() => onDismiss(), 250);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#160007] px-6 py-12 text-[#ECE2DC] transition-opacity duration-500 ease-out ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Modern Musee welcome"
    >
      <div className="h-6" aria-hidden="true" />

      <div className="animate-editorial-in flex flex-col items-center text-center max-w-2xl">
        <BrandMark size={74} />
        <h2 className="mt-7 font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.06] tracking-tight text-[#ECE2DC] [text-wrap:balance]">
          Where modern craft <em className="italic font-normal">meets timeless flavor.</em>
        </h2>
        <p className="mt-4 text-xs sm:text-sm text-[#93898C]">
          187-A Rajguru Nagar · Ludhiana
        </p>
      </div>

      <div className="animate-editorial-in">
        <EditorialButton label="Skip intro" onClick={handleSkip} />
      </div>
    </div>
  );
}
