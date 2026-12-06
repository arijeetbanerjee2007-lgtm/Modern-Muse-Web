import React, { useState } from 'react';
import { ArrowRight, UtensilsCrossed } from 'lucide-react';

export function FourPointStar({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={`text-[#D7282F] shrink-0 ${className}`}
    >
      <path d="M12 0C12.8 7.6 16.4 11.2 24 12C16.4 12.8 12.8 16.4 12 24C11.2 16.4 7.6 12.8 0 12C7.6 11.2 11.2 7.6 12 0Z" />
    </svg>
  );
}

export function BrandMark({ size = 56 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="60" cy="60" r="56" stroke="#D7282F" strokeWidth="1.75" />
      <circle cx="60" cy="60" r="49" stroke="#D7282F" strokeWidth="0.75" strokeDasharray="2 3" />
      {/* Architectural gallery arch & modern flame silhouette */}
      <path
        d="M39 84V52C39 40.402 48.402 31 60 31C71.598 31 81 40.402 81 52V84"
        stroke="#D7282F"
        strokeWidth="1.75"
      />
      <path
        d="M47 84V54C47 46.82 52.82 41 60 41C67.18 41 73 46.82 73 54V84"
        stroke="#D7282F"
        strokeWidth="1.2"
      />
      {/* Central 4-point star emblem */}
      <path
        d="M60 48C61 54.5 64 57.5 70.5 58.5C64 59.5 61 62.5 60 69C59 62.5 56 59.5 49.5 58.5C56 57.5 59 54.5 60 48Z"
        fill="#D7282F"
      />
      <line x1="33" y1="84" x2="87" y2="84" stroke="#D7282F" strokeWidth="1.5" />
      <text
        x="60"
        y="99"
        textAnchor="middle"
        fill="#D7282F"
        fontSize="8.5"
        fontWeight="600"
        letterSpacing="2.4"
        fontFamily="DM Sans, sans-serif"
      >
        MUSEE
      </text>
    </svg>
  );
}

export function GeometricBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full opacity-[0.06]"
      >
        {/* Left Giant Circle */}
        <circle cx="140" cy="480" r="320" stroke="#ECE2DC" strokeWidth="1" />
        {/* Center Giant 4-Point Star */}
        <path
          d="M720 110C738 355 845 462 1090 480C845 498 738 605 720 850C702 605 595 498 350 480C595 462 702 355 720 110Z"
          stroke="#ECE2DC"
          strokeWidth="1"
        />
        {/* Right 8-Point Star */}
        <polygon
          points="1320,190 1370,310 1490,330 1400,420 1420,540 1320,480 1220,540 1240,420 1150,330 1270,310"
          stroke="#ECE2DC"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

interface EditorialButtonProps {
  label: string;
  descriptor?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  className?: string;
  variant?: 'dark-canvas' | 'light-canvas';
  type?: 'button' | 'submit';
}

export function EditorialButton({
  label,
  descriptor,
  onClick,
  href,
  target,
  className = '',
  variant = 'dark-canvas',
  type = 'button',
}: EditorialButtonProps) {
  const baseText = variant === 'dark-canvas' ? 'text-[#ECE2DC]' : 'text-[#160007]';
  const mutedText = variant === 'dark-canvas' ? 'text-[#93898C]' : 'text-[#615257]';

  const content = (
    <>
      <span className="btn-circle">
        <ArrowRight className="w-3.5 h-3.5 btn-arrow" />
      </span>
      <span className="font-medium tracking-tight whitespace-nowrap shrink-0">{label}</span>
      {descriptor && (
        <span className="hidden sm:inline-flex items-center gap-2 ml-1">
          <FourPointStar className="w-3.5 h-3.5" />
          <span className={`font-serif italic text-lg ${mutedText}`}>{descriptor}</span>
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        className={`btn-editorial ${baseText} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7282F] ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`btn-editorial cursor-pointer ${baseText} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7282F] ${className}`}
    >
      {content}
    </button>
  );
}

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Modern Musee',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#29040B] via-[#241A19] to-[#160007] text-[#ECE2DC] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <UtensilsCrossed className="w-7 h-7 text-[#D7282F] mb-2" />
        <span className="font-serif italic text-xl">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
