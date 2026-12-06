import React, { useState } from 'react';
import { BUSINESS_INFO } from '../data/restaurantData';
import { BrandMark, EditorialButton, FourPointStar } from './BrandMark';
import type { PageRoute } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onOpenReserve: () => void;
}

export function Footer({ onNavigate, onOpenReserve }: FooterProps) {
  const [policyModal, setPolicyModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <footer className="relative z-10 mt-16 border-t border-[#ECE2DC]/15 bg-[#160007] text-[#ECE2DC]">
      {/* Reservation Marquee Lead-in */}
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 pt-16 pb-10 text-center flex flex-col items-center">
        <BrandMark size={64} />
        <FourPointStar className="w-5 h-5 mt-6 mb-5" />
        <p className="text-sm sm:text-base text-[#ECE2DC]/85 max-w-xs leading-relaxed">
          Why wait?
          <br />
          Request your table at Rajguru Nagar now
        </p>
      </div>

      {/* Signature Nidaba Giant Continuous Marquee */}
      <button
        type="button"
        onClick={onOpenReserve}
        aria-label="Reserve your table at Modern Musee"
        className="w-full overflow-hidden py-4 sm:py-6 cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#D7282F]"
      >
        <div className="animate-marquee-slow items-baseline gap-10">
          {[0, 1, 2, 3].map((idx) => (
            <span
              key={idx}
              className="inline-flex items-baseline gap-10 font-serif text-6xl sm:text-8xl lg:text-[7.5rem] leading-none tracking-tight text-[#ECE2DC] group-hover:text-[#D7282F] transition-colors duration-500 whitespace-nowrap"
            >
              <span>Reserve Your Table</span>
              <em className="italic font-normal">Reserve Your Table</em>
            </span>
          ))}
        </div>
      </button>

      {/* 2-Column Architectural Hours Band */}
      <div className="mt-10 border-t border-[#ECE2DC]/15 grid grid-cols-1 md:grid-cols-2">
        <div className="px-6 py-7 text-center border-b md:border-b-0 md:border-r border-[#ECE2DC]/15">
          <span className="text-sm sm:text-base text-[#ECE2DC]/90">{BUSINESS_INFO.hoursDays}</span>
        </div>
        <div className="px-6 py-7 text-center">
          <span className="text-sm sm:text-base tabular-nums text-[#ECE2DC]/90">
            {BUSINESS_INFO.hoursTime}
          </span>
        </div>
      </div>

      {/* 3-Column Contact Grid */}
      <div className="border-t border-[#ECE2DC]/15 grid grid-cols-1 md:grid-cols-3">
        <div className="px-6 py-9 text-center border-b md:border-b-0 md:border-r border-[#ECE2DC]/15">
          <strong className="block text-sm font-semibold tracking-wide text-[#ECE2DC] mb-2">
            Address
          </strong>
          <address className="not-italic text-sm leading-relaxed text-[#93898C]">
            {BUSINESS_INFO.addressLine1}
            <br />
            {BUSINESS_INFO.addressLine2}
          </address>
        </div>

        <div className="px-6 py-9 text-center border-b md:border-b-0 md:border-r border-[#ECE2DC]/15">
          <strong className="block text-sm font-semibold tracking-wide text-[#ECE2DC] mb-2">
            Phone
          </strong>
          <a
            href={BUSINESS_INFO.phoneHref}
            className="text-xl sm:text-2xl font-semibold tracking-tight tabular-nums text-[#ECE2DC] hover:text-[#D7282F] transition-colors"
          >
            {BUSINESS_INFO.phoneDisplay}
          </a>
        </div>

        <div className="px-6 py-9 text-center">
          <strong className="block text-sm font-semibold tracking-wide text-[#ECE2DC] mb-2">
            Reservations &amp; Mail
          </strong>
          <button
            type="button"
            onClick={() => {
              onNavigate('contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-sm text-[#93898C] hover:text-[#ECE2DC] transition-colors cursor-pointer"
          >
            {BUSINESS_INFO.email}
          </button>
        </div>
      </div>

      {/* Social & Neighbourhood Strip */}
      <div className="border-t border-[#ECE2DC]/15">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <EditorialButton
            label="Join Modern Musee on Instagram"
            descriptor={BUSINESS_INFO.instagramHandle}
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
          />

          <div className="flex items-center gap-3 text-sm text-[#ECE2DC]">
            <span>Discover</span>
            <FourPointStar className="w-3.5 h-3.5" />
            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-serif italic text-lg text-[#93898C] hover:text-[#ECE2DC] transition-colors"
            >
              Rajguru Nagar Market
            </a>
          </div>
        </div>
      </div>

      {/* Copyright & Legal Band */}
      <div className="border-t border-[#ECE2DC]/15 grid grid-cols-1 md:grid-cols-2 text-xs sm:text-sm text-[#93898C]">
        <div className="px-6 py-6 text-center border-b md:border-b-0 md:border-r border-[#ECE2DC]/15">
          © 2026 {BUSINESS_INFO.name} — {BUSINESS_INFO.city}, Punjab
        </div>
        <div className="px-6 py-6 text-center flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setPolicyModal('privacy')}
            className="hover:text-[#ECE2DC] transition-colors cursor-pointer"
          >
            Privacy
          </button>
          <span aria-hidden="true">–</span>
          <button
            type="button"
            onClick={() => setPolicyModal('terms')}
            className="hover:text-[#ECE2DC] transition-colors cursor-pointer"
          >
            Dining Terms
          </button>
        </div>
      </div>

      {policyModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4"
          role="dialog"
          aria-modal="true"
          aria-label={policyModal === 'privacy' ? 'Privacy Policy' : 'Dining Terms'}
        >
          <div className="w-full max-w-md border border-[#ECE2DC]/20 bg-[#160007] p-7 text-left text-[#ECE2DC]">
            <h3 className="font-serif text-3xl mb-3">
              {policyModal === 'privacy' ? 'Guest Privacy' : 'Dining & Reservation Terms'}
            </h3>
            <p className="text-sm leading-relaxed text-[#93898C]">
              {policyModal === 'privacy'
                ? 'Modern Musee uses reservation details solely to confirm your table and prepare dietary requests at 187-A Rajguru Nagar Market, Ludhiana. We never share guest contact information with third parties.'
                : 'Tables are held for 15 minutes past the reserved time. For groups of 8 or more, please call +91 62397 13559 directly so our kitchen and floor team can prepare your seating.'}
            </p>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                className="rounded-full border border-[#ECE2DC]/40 px-5 py-2 text-xs font-medium hover:bg-[#D7282F] hover:border-[#D7282F] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
