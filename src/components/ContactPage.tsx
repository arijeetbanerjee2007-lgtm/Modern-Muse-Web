import React from 'react';
import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, IMAGES } from '../data/restaurantData';
import type { ShortlistEntry } from '../utils/restaurant';
import { EditorialButton, FourPointStar, ResilientImage } from './BrandMark';
import { ReservationForm } from './ReservationForm';

interface ContactPageProps {
  shortlist: ShortlistEntry[];
}

export function ContactPage({ shortlist }: ContactPageProps) {
  return (
    <div className="relative z-10 pt-28 sm:pt-36 pb-16">
      <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 pb-14 border-b border-[#ECE2DC]/15">
        <div className="animate-editorial-in max-w-3xl">
          <div className="flex items-center gap-2.5 text-sm text-[#93898C] mb-4">
            <FourPointStar className="w-3.5 h-3.5" />
            <span>Contact &amp; Table Reservations</span>
          </div>
          <h1 className="font-serif text-[clamp(2.8rem,5.8vw,5rem)] leading-[0.96] tracking-tight text-[#ECE2DC]">
            Reserve your <em className="italic font-normal">table in Rajguru Nagar.</em>
          </h1>
          <p className="mt-5 text-base text-[#93898C] max-w-xl leading-relaxed">
            Whether you are planning an afternoon espresso catch-up or a celebratory family dinner,
            request your preferred seating below or call our front desk directly.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Reservation Form */}
          <div className="lg:col-span-7 border border-[#ECE2DC]/15 bg-[#241A19]/35 p-6 sm:p-10">
            <h2 className="font-serif text-3xl text-[#ECE2DC] mb-2">
              Table Booking Request
            </h2>
            <p className="text-xs text-[#93898C] mb-8">
              Open daily from 11:00 AM to 11:00 PM · Instant confirmation reference
            </p>
            <ReservationForm shortlist={shortlist} />
          </div>

          {/* Right: Address, Direct Phone, Hours & Map Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="overflow-hidden border border-[#ECE2DC]/15 bg-[#241A19]">
              <ResilientImage
                src={IMAGES.ambiance}
                alt="Modern Musee dining interior at 187-A Rajguru Nagar Market, Ludhiana"
                className="w-full aspect-[16/10] object-cover"
              />
            </div>

            <div className="border border-[#ECE2DC]/15 p-7 space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#D7282F] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-xs font-medium text-[#93898C] mb-1">
                    Address
                  </strong>
                  <p className="text-base text-[#ECE2DC] leading-relaxed">
                    {BUSINESS_INFO.addressLine1}
                    <br />
                    {BUSINESS_INFO.addressLine2}
                  </p>
                  <a
                    href={BUSINESS_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#ECE2DC] border-b border-[#ECE2DC]/40 pb-0.5 hover:border-[#D7282F] hover:text-[#D7282F] transition-colors"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="border-t border-[#ECE2DC]/15 pt-5 flex items-start gap-4">
                <Phone className="w-5 h-5 text-[#D7282F] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-xs font-medium text-[#93898C] mb-1">
                    Direct Line
                  </strong>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="text-xl font-semibold tabular-nums text-[#ECE2DC] hover:text-[#D7282F] transition-colors"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="border-t border-[#ECE2DC]/15 pt-5 flex items-start gap-4">
                <Clock className="w-5 h-5 text-[#D7282F] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-xs font-medium text-[#93898C] mb-1">
                    Opening Hours
                  </strong>
                  <p className="text-sm text-[#ECE2DC] tabular-nums">
                    {BUSINESS_INFO.hoursDays} · {BUSINESS_INFO.hoursTime}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#ECE2DC]/15 pt-5">
                <EditorialButton
                  label="Join us on Instagram"
                  descriptor={BUSINESS_INFO.instagramHandle}
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
