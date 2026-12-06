import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, Star } from 'lucide-react';
import {
  BUSINESS_INFO,
  CULINARY_PILLARS,
  GUEST_TESTIMONIALS,
  IMAGES,
  type MenuCategoryId,
} from '../data/restaurantData';
import { EditorialButton, FourPointStar, ResilientImage } from './BrandMark';
import type { PageRoute } from './Navbar';

interface HomePageProps {
  onNavigate: (page: PageRoute, category?: MenuCategoryId) => void;
  onOpenReserve: () => void;
}

export function HomePage({ onNavigate, onOpenReserve }: HomePageProps) {
  const [hoveredPillar, setHoveredPillar] = useState<string | null>(null);

  return (
    <div className="relative z-10">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[92vh] flex items-end pb-14 sm:pb-20 pt-28 overflow-hidden border-b border-[#ECE2DC]/15">
        {/* Background Photography + Measured Scrim */}
        <div className="absolute inset-0 z-0">
          <ResilientImage
            src={IMAGES.hero}
            alt="Evening ambiance inside Modern Musee restaurant in Rajguru Nagar, Ludhiana"
            className="w-full h-full object-cover object-center scale-[1.02]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#160007] via-[#160007]/70 to-[#160007]/45"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#160007]/85 via-[#160007]/35 to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="animate-editorial-in max-w-4xl">
            {/* Unboxed Metadata Line (Zero-Pill Discipline) */}
            <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm text-[#ECE2DC]/80 mb-5">
              <span>187-A Rajguru Nagar, Ludhiana</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Daily 11:00 AM – 11:00 PM</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{BUSINESS_INFO.rating}★ Rated Kitchen &amp; Cafe</span>
            </div>

            <h1 className="font-serif text-[clamp(2.85rem,6.6vw,6.25rem)] leading-[0.96] tracking-tight text-[#ECE2DC] [text-wrap:balance]">
              Where modern craft <em className="italic font-normal">meets timeless flavor.</em>
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#ECE2DC]/85">
              A contemporary bistro and cafe in Rajguru Nagar uniting charcoal tandoor classics,
              crisp Indo-Chinese small plates, wood-fired continental fare, and single-origin brews.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-7">
              <EditorialButton
                label="Explore the Menu"
                descriptor="Kitchen & Cafe"
                onClick={() => onNavigate('menu', 'all')}
              />
              <button
                type="button"
                onClick={onOpenReserve}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#ECE2DC] border-b border-[#ECE2DC]/45 pb-1 hover:border-[#D7282F] hover:text-[#D7282F] transition-colors cursor-pointer"
              >
                <span>Reserve a Table</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL PHILOSOPHY & DUAL SPIRIT SHOWCASE */}
      <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 text-sm text-[#93898C] mb-5">
                <FourPointStar className="w-3.5 h-3.5" />
                <span>Our Philosophy</span>
              </div>
              <h2 className="font-serif text-[clamp(2.2rem,4.2vw,3.9rem)] leading-[1.06] tracking-tight text-[#ECE2DC] [text-wrap:balance]">
                Bright by morning, <em className="italic font-normal">candlelit by dusk.</em>
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[#93898C] max-w-2xl">
                Designed as a welcoming sanctuary in the heart of Rajguru Nagar Market, Modern
                Musee shifts effortlessly from sun-drenched espresso afternoons to intimate evening
                dinners centered around smoke, spice, and conversation.
              </p>
            </div>

            {/* Secondary Tandoor Photo Card */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 items-end">
              <div className="overflow-hidden border border-[#ECE2DC]/15 bg-[#241A19]">
                <ResilientImage
                  src={IMAGES.tandoor}
                  alt="Charred Paneer Malai Tikka platter with mint chutney at Modern Musee"
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="pb-2">
                <span className="block text-xs text-[#93898C] mb-2">
                  Signature Charcoal Craft · {BUSINESS_INFO.costForTwo}
                </span>
                <p className="font-serif italic text-2xl text-[#ECE2DC] leading-snug mb-5">
                  From clay-oven malai tikka to slow-simmered ragù, every plate is cooked to order.
                </p>
                <EditorialButton
                  label="Read Our Story"
                  onClick={() => onNavigate('about')}
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[380px] overflow-hidden border border-[#ECE2DC]/15 bg-[#241A19]">
              <ResilientImage
                src={IMAGES.ambiance}
                alt="Sunlit daytime seating corner at Modern Musee Ludhiana"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#160007]/90 via-[#160007]/45 to-transparent p-6">
                <span className="block text-xs text-[#ECE2DC]/75">Daylight Lounge</span>
                <span className="font-serif italic text-2xl text-[#ECE2DC]">
                  187-A Rajguru Nagar Market
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. NIDABA-INSPIRED "MENU OF THE DAY" HORIZONTAL PILLARS */}
      <section className="border-t border-[#ECE2DC]/15 py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          {/* Header Split matching nidabaspirit.it/menu/ */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end pb-14">
            <div className="md:col-span-6">
              <h2 className="font-serif text-[clamp(3rem,6vw,5.25rem)] leading-[0.94] tracking-tight text-[#ECE2DC]">
                <em className="italic font-normal block">Menu</em>
                <span className="block">of the Day</span>
              </h2>
              <div className="mt-5 flex items-center gap-3 text-xs sm:text-sm">
                <span className="text-[#ECE2DC]">Explore all dishes</span>
                <FourPointStar className="w-3.5 h-3.5" />
                <span className="font-serif italic text-base text-[#93898C]">
                  Freshly prepared daily
                </span>
              </div>
            </div>

            <div className="md:col-span-6 md:pb-2 flex flex-col md:items-end justify-end">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#ECE2DC]/45 text-[#ECE2DC] mb-4">
                <ArrowDown className="w-4 h-4" />
              </span>
              <p className="text-sm sm:text-base text-[#93898C] max-w-sm md:text-right leading-relaxed">
                Let yourself be guided through four distinct kitchens under one roof—crafted for
                leisurely lunches and vibrant Ludhiana nights.
              </p>
            </div>
          </div>

          {/* Horizontal Hairline Rows (Nidaba section.meals signature) */}
          <div className="border-t border-[#ECE2DC]/15">
            {CULINARY_PILLARS.map((pillar) => {
              const isHovered = hoveredPillar === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => onNavigate('menu', pillar.id)}
                  onMouseEnter={() => setHoveredPillar(pillar.id)}
                  onMouseLeave={() => setHoveredPillar(null)}
                  className="w-full text-left border-b border-[#ECE2DC]/15 py-7 sm:py-9 group cursor-pointer transition-colors hover:bg-[#241A19]/40 px-2 sm:px-4 focus-visible:outline-2 focus-visible:outline-[#D7282F]"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                    <div className="lg:col-span-6 flex items-baseline gap-4 sm:gap-6">
                      <span className="text-xs tabular-nums text-[#93898C]">{pillar.index}</span>
                      <h3 className="font-serif text-3xl sm:text-5xl lg:text-[3.35rem] leading-none tracking-tight text-[#ECE2DC] group-hover:text-[#D7282F] transition-colors duration-300">
                        {pillar.title}
                      </h3>
                    </div>

                    <div className="lg:col-span-3 hidden sm:flex items-center">
                      <div
                        className={`overflow-hidden border border-[#ECE2DC]/20 transition-all duration-500 ${
                          isHovered ? 'opacity-100 scale-100' : 'opacity-80 scale-95'
                        }`}
                      >
                        <ResilientImage
                          src={pillar.image}
                          alt={pillar.title}
                          className="w-32 h-20 object-cover"
                        />
                      </div>
                    </div>

                    <div className="lg:col-span-3 flex items-center lg:justify-end">
                      <span className="btn-editorial text-sm text-[#ECE2DC]">
                        <span className="btn-circle">
                          <ArrowUpRight className="w-3.5 h-3.5 btn-arrow" />
                        </span>
                        <span className="font-medium">Discover</span>
                        <FourPointStar className="w-3.5 h-3.5" />
                        <span className="font-serif italic text-lg text-[#93898C] group-hover:text-[#ECE2DC] transition-colors truncate max-w-[160px]">
                          {pillar.featuredDish}
                        </span>
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. ALTERNATING LIGHT ALABASTER BAND (#ECE2DC bg / #160007 ink — Nidaba section.follow!) */}
      <section className="bg-[#ECE2DC] text-[#160007] py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5 text-sm text-[#615257] mb-4">
                <FourPointStar className="w-3.5 h-3.5" />
                <span>At the Table &amp; On Instagram</span>
              </div>
              <h2 className="font-serif text-[clamp(2.25rem,4.5vw,4.25rem)] leading-[1.02] tracking-tight text-[#160007] [text-wrap:balance]">
                Plates worth lingering over, <em className="italic font-normal">shared every evening.</em>
              </h2>
            </div>

            <div className="lg:col-span-5 flex flex-col lg:items-end justify-end gap-4">
              <div className="flex items-center gap-2 text-sm font-medium text-[#160007]">
                <Star className="w-4 h-4 fill-[#D7282F] text-[#D7282F]" />
                <span className="tabular-nums">
                  {BUSINESS_INFO.rating} / 5 Rating · {BUSINESS_INFO.ratingCount}
                </span>
              </div>
              <EditorialButton
                variant="light-canvas"
                label="View Full Menu"
                descriptor="17+ Curated Dishes"
                onClick={() => onNavigate('menu', 'all')}
              />
            </div>
          </div>

          {/* 3-Photo Editorial Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                src: IMAGES.continental,
                kicker: 'Continental · Wood-Fired',
                title: 'Spaghetti Bolognese & Blistered Margherita',
                cat: 'continental' as MenuCategoryId,
              },
              {
                src: IMAGES.indoChinese,
                kicker: 'Small Plates · High-Flame Wok',
                title: 'Pan-Seared Crispy Gyoza & Glazed Wings',
                cat: 'indo-chinese' as MenuCategoryId,
              },
              {
                src: IMAGES.cafe,
                kicker: 'Cafe Bar · Desserts',
                title: 'Layered Iced Espresso & Dark Ganache Tart',
                cat: 'cafe-desserts' as MenuCategoryId,
              },
            ].map((card) => (
              <button
                key={card.title}
                type="button"
                onClick={() => onNavigate('menu', card.cat)}
                className="group flex flex-col items-stretch justify-start text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D7282F]"
              >
                <div className="w-full overflow-hidden border border-[#160007]/15 bg-[#160007]/5">
                  <ResilientImage
                    src={card.src}
                    alt={card.title}
                    className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <span className="block mt-4 text-xs text-[#615257]">{card.kicker}</span>
                <h3 className="mt-1 font-serif text-2xl leading-snug text-[#160007] group-hover:text-[#D7282F] transition-colors">
                  {card.title}
                </h3>
              </button>
            ))}
          </div>

          {/* Guest Voices adjacent to 4.4 rating proof */}
          <div className="mt-16 pt-12 border-t border-[#160007]/15 grid grid-cols-1 md:grid-cols-3 gap-8">
            {GUEST_TESTIMONIALS.map((t) => (
              <blockquote key={t.author} className="flex flex-col justify-between">
                <p className="font-serif italic text-xl sm:text-2xl leading-snug text-[#160007]">
                  “{t.quote}”
                </p>
                <footer className="mt-5 text-xs text-[#615257]">
                  <strong className="font-semibold text-[#160007]">{t.author}</strong> · {t.context}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
