import React from 'react';
import { BUSINESS_INFO, CULINARY_PILLARS, GUEST_TESTIMONIALS, IMAGES } from '../data/restaurantData';
import { EditorialButton, FourPointStar, ResilientImage } from './BrandMark';
import type { PageRoute } from './Navbar';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenReserve: () => void;
}

export function AboutPage({ onNavigate, onOpenReserve }: AboutPageProps) {
  return (
    <div className="relative z-10 pt-28 sm:pt-36 pb-16">
      {/* Header */}
      <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 pb-16 border-b border-[#ECE2DC]/15">
        <div className="animate-editorial-in max-w-4xl">
          <div className="flex items-center gap-2.5 text-sm text-[#93898C] mb-5">
            <FourPointStar className="w-3.5 h-3.5" />
            <span>About Modern Musee</span>
          </div>
          <h1 className="font-serif text-[clamp(2.6rem,5.5vw,5rem)] leading-[0.98] tracking-tight text-[#ECE2DC] [text-wrap:balance]">
            Born in Rajguru Nagar, <em className="italic font-normal">crafted for Ludhiana’s table.</em>
          </h1>
          <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#93898C] max-w-2xl">
            Modern Musee brings together the warmth of a sunlit neighborhood cafe and the depth of
            an evening dining room—pairing North Indian charcoal craft with Indo-Chinese small plates
            and European bistro classics.
          </p>
        </div>
      </section>

      {/* 2-Column Interior Story */}
      <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 overflow-hidden border border-[#ECE2DC]/15 bg-[#241A19]">
            <ResilientImage
              src={IMAGES.hero}
              alt="Modern Musee warm evening dining room in Ludhiana"
              className="w-full h-full min-h-[360px] object-cover"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <h2 className="font-serif text-3xl sm:text-5xl leading-tight text-[#ECE2DC]">
                Two atmospheres, <em className="italic font-normal">one seamless kitchen.</em>
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[#93898C]">
                From 11:00 AM onwards, tall windows fill our Rajguru Nagar dining room with soft
                daylight—welcoming remote mornings over layered iced lattes, chocolate ganache tarts,
                and crisp gyoza.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#93898C]">
                As evening settles over Ludhiana, warm pendant lights and clay-oven embers take
                center stage. Families, friends, and couples gather around velvet booths for Paneer
                Malai Tikka, Rara Chicken Handi, and hand-stretched Margherita pizzas.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-6 border-t border-[#ECE2DC]/15 pt-8">
              <div>
                <span className="block text-xs text-[#93898C]">Guest Rating</span>
                <strong className="mt-1 block font-serif text-3xl tabular-nums text-[#ECE2DC]">
                  {BUSINESS_INFO.rating} / 5
                </strong>
              </div>
              <div>
                <span className="block text-xs text-[#93898C]">Average Table</span>
                <strong className="mt-1 block font-serif text-3xl tabular-nums text-[#ECE2DC]">
                  ₹1,000
                </strong>
              </div>
              <div>
                <span className="block text-xs text-[#93898C]">Open Daily</span>
                <strong className="mt-1 block font-serif text-3xl tabular-nums text-[#ECE2DC]">
                  12 Hours
                </strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Culinary Crafts */}
      <section className="border-t border-[#ECE2DC]/15 py-16 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <span className="block text-sm text-[#93898C] mb-2">
                Kitchen Pillars
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#ECE2DC]">
                Four traditions, <em className="italic font-normal">cooked fresh to order.</em>
              </h2>
            </div>
            <EditorialButton label="Browse Full Menu" onClick={() => onNavigate('menu')} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CULINARY_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="border border-[#ECE2DC]/15 bg-[#241A19]/45 p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#93898C] mb-4">
                    <span className="tabular-nums">{pillar.index}</span>
                    <span>{pillar.featuredDish}</span>
                  </div>
                  <h3 className="font-serif text-3xl text-[#ECE2DC]">{pillar.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#93898C]">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating Light Band for Testimonials & Visit CTA */}
      <section className="bg-[#ECE2DC] text-[#160007] py-16 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex items-center gap-2.5 text-sm text-[#615257] mb-8">
            <FourPointStar className="w-3.5 h-3.5" />
            <span>Words from Ludhiana Diners</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-[#160007]/15">
            {GUEST_TESTIMONIALS.map((item) => (
              <blockquote key={item.author}>
                <p className="font-serif italic text-2xl leading-snug text-[#160007]">
                  “{item.quote}”
                </p>
                <footer className="mt-4 text-xs text-[#615257]">
                  <strong className="font-semibold text-[#160007]">{item.author}</strong> ·{' '}
                  {item.context}
                </footer>
              </blockquote>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
            <div>
              <h3 className="font-serif text-3xl text-[#160007]">
                Join us tonight at 187-A Rajguru Nagar Market.
              </h3>
              <p className="mt-1 text-sm text-[#615257]">
                Open Monday through Sunday · {BUSINESS_INFO.hoursTime}
              </p>
            </div>
            <EditorialButton
              variant="light-canvas"
              label="Reserve a Table"
              onClick={onOpenReserve}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
