import React, { useMemo, useState } from 'react';
import { Minus, Plus, Search, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  CULINARY_PILLARS,
  MENU_ITEMS,
  type DietaryFilter,
  type MenuCategoryId,
  type MenuItem,
} from '../data/restaurantData';
import {
  computeShortlistSummary,
  filterMenuItems,
  formatInr,
  type ShortlistEntry,
} from '../utils/restaurant';
import { EditorialButton, FourPointStar, ResilientImage } from './BrandMark';

interface MenuPageProps {
  initialCategory: MenuCategoryId;
  shortlist: ShortlistEntry[];
  onAddToShortlist: (item: MenuItem) => void;
  onUpdateShortlistQty: (itemId: string, delta: number) => void;
  onClearShortlist: () => void;
  onReserveWithShortlist: () => void;
}

const CATEGORY_TABS: { id: MenuCategoryId; label: string }[] = [
  { id: 'all', label: 'All Plates' },
  { id: 'tandoor-indian', label: 'Tandoor & Indian' },
  { id: 'indo-chinese', label: 'Indo-Chinese' },
  { id: 'continental', label: 'Continental & Pizza' },
  { id: 'cafe-desserts', label: 'Coffee & Desserts' },
];

const DIETARY_OPTIONS: { id: DietaryFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'veg', label: 'Veg' },
  { id: 'non-veg', label: 'Non-Veg' },
];

export function MenuPage({
  initialCategory,
  shortlist,
  onAddToShortlist,
  onUpdateShortlistQty,
  onClearShortlist,
  onReserveWithShortlist,
}: MenuPageProps) {
  const [category, setCategory] = useState<MenuCategoryId>(initialCategory);
  const [dietary, setDietary] = useState<DietaryFilter>('all');
  const [query, setQuery] = useState('');
  const [trayOpen, setTrayOpen] = useState(false);

  const filteredItems = useMemo(
    () => filterMenuItems(MENU_ITEMS, { category, dietary, query }),
    [category, dietary, query]
  );

  const summary = useMemo(() => computeShortlistSummary(shortlist), [shortlist]);

  const getItemQuantity = (id: string) =>
    shortlist.find((entry) => entry.item.id === id)?.quantity ?? 0;

  return (
    <div className="relative z-10 pt-28 sm:pt-36 pb-20">
      {/* Header */}
      <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 pb-12 border-b border-[#ECE2DC]/15">
        <div className="animate-editorial-in flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <div className="flex items-center gap-2.5 text-sm text-[#93898C] mb-4">
              <FourPointStar className="w-3.5 h-3.5" />
              <span>Daily Kitchen &amp; Cafe</span>
            </div>
            <h1 className="font-serif text-[clamp(2.8rem,6vw,5.25rem)] leading-[0.95] tracking-tight text-[#ECE2DC]">
              <em className="italic font-normal">Curated</em> Menu
            </h1>
            <p className="mt-4 max-w-xl text-sm sm:text-base text-[#93898C]">
              Cooked fresh to order in Rajguru Nagar Market. Build your table shortlist to bring
              your selections straight to your reservation.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setTrayOpen((prev) => !prev)}
            className="inline-flex items-center gap-3 self-start lg:self-end border border-[#ECE2DC]/30 bg-[#241A19]/70 px-5 py-3 text-sm text-[#ECE2DC] hover:border-[#D7282F] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4 text-[#D7282F]" />
            <span>Table Shortlist</span>
            <span className="tabular-nums font-semibold text-[#ECE2DC]">
              ({summary.totalCount})
            </span>
            {summary.subtotalInr > 0 && (
              <span className="tabular-nums text-xs text-[#93898C]">
                · {formatInr(summary.subtotalInr)}
              </span>
            )}
          </button>
        </div>
      </section>

      {/* Expandable Table Shortlist Drawer/Panel */}
      {trayOpen && (
        <section
          aria-label="Table Shortlist"
          className="border-b border-[#ECE2DC]/20 bg-[#241A19]/85 py-8"
        >
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-3xl text-[#ECE2DC]">
                Your Table Shortlist <em className="italic font-normal">({summary.totalCount} plates)</em>
              </h2>
              <div className="flex items-center gap-4">
                {shortlist.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearShortlist}
                    className="inline-flex items-center gap-1.5 text-xs text-[#93898C] hover:text-[#DF7274] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear all</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setTrayOpen(false)}
                  aria-label="Close shortlist panel"
                  className="p-1.5 text-[#93898C] hover:text-[#ECE2DC] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {shortlist.length === 0 ? (
              <p className="text-sm text-[#93898C]">
                Your table shortlist is empty. Select any dishes below to calculate an estimated
                bill or attach them to a table booking.
              </p>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-8 divide-y divide-[#ECE2DC]/15 border-y border-[#ECE2DC]/15">
                  {shortlist.map((entry) => (
                    <div
                      key={entry.item.id}
                      className="py-3.5 flex items-center justify-between gap-4 text-sm"
                    >
                      <div>
                        <strong className="font-medium text-[#ECE2DC]">{entry.item.name}</strong>
                        <span className="block text-xs text-[#93898C] tabular-nums">
                          {formatInr(entry.item.priceInr)} each
                        </span>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="inline-flex items-center border border-[#ECE2DC]/25">
                          <button
                            type="button"
                            onClick={() => onUpdateShortlistQty(entry.item.id, -1)}
                            aria-label={`Decrease ${entry.item.name}`}
                            className="p-2 text-[#ECE2DC] hover:bg-[#D7282F] transition-colors cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 text-xs tabular-nums">{entry.quantity}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateShortlistQty(entry.item.id, 1)}
                            aria-label={`Increase ${entry.item.name}`}
                            className="p-2 text-[#ECE2DC] hover:bg-[#D7282F] transition-colors cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="w-20 text-right font-medium tabular-nums">
                          {formatInr(entry.item.priceInr * entry.quantity)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="lg:col-span-4 border border-[#ECE2DC]/20 bg-[#160007] p-6 space-y-3 text-sm">
                  <div className="flex justify-between text-[#93898C]">
                    <span>Plates Subtotal</span>
                    <span className="tabular-nums">{formatInr(summary.subtotalInr)}</span>
                  </div>
                  <div className="flex justify-between text-[#93898C]">
                    <span>Estimated GST (5%)</span>
                    <span className="tabular-nums">{formatInr(summary.estimatedTaxInr)}</span>
                  </div>
                  <div className="pt-3 border-t border-[#ECE2DC]/15 flex justify-between text-base font-semibold text-[#ECE2DC]">
                    <span>Estimated Total</span>
                    <span className="tabular-nums">{formatInr(summary.grandTotalInr)}</span>
                  </div>
                  <div className="pt-4">
                    <EditorialButton
                      label="Attach to Table Booking"
                      onClick={() => {
                        setTrayOpen(false);
                        onReserveWithShortlist();
                      }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Signature Visual Strip */}
      <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CULINARY_PILLARS.map((pillar) => (
            <button
              key={pillar.id}
              type="button"
              onClick={() => setCategory(pillar.id)}
              className={`group text-left border transition-colors cursor-pointer ${
                category === pillar.id
                  ? 'border-[#D7282F] bg-[#29040B]/70'
                  : 'border-[#ECE2DC]/15 bg-[#241A19]/40 hover:border-[#ECE2DC]/40'
              }`}
            >
              <div className="overflow-hidden">
                <ResilientImage
                  src={pillar.image}
                  alt={pillar.featuredDish}
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <span className="text-xs text-[#93898C] tabular-nums">{pillar.index} · Signature</span>
                <h2 className="mt-1 font-serif text-xl text-[#ECE2DC] group-hover:text-[#D7282F] transition-colors">
                  {pillar.title}
                </h2>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Filter Bar */}
      <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 pb-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-y border-[#ECE2DC]/15 py-5">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Menu categories">
            {CATEGORY_TABS.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab.id)}
                  className={`px-4 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#ECE2DC] text-[#160007]'
                      : 'text-[#93898C] hover:text-[#ECE2DC] border border-[#ECE2DC]/15'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Dietary Filter */}
            <div className="inline-flex border border-[#ECE2DC]/20 p-0.5" role="group" aria-label="Dietary filter">
              {DIETARY_OPTIONS.map((opt) => {
                const active = dietary === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDietary(opt.id)}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active ? 'bg-[#D7282F] text-[#ECE2DC]' : 'text-[#93898C] hover:text-[#ECE2DC]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#93898C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search menu dishes"
                placeholder="Search gyoza, tikka, pizza..."
                className="w-56 sm:w-64 border border-[#ECE2DC]/20 bg-transparent pl-9 pr-3 py-2 text-xs text-[#ECE2DC] placeholder:text-[#7A6E72] focus:border-[#D7282F] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Itemized Menu List */}
      <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {filteredItems.length === 0 ? (
          <div className="border border-[#ECE2DC]/15 py-16 text-center">
            <p className="font-serif text-3xl text-[#ECE2DC]">No dishes match those filters.</p>
            <p className="mt-2 text-sm text-[#93898C]">
              Try resetting your dietary selection or clearing the search term.
            </p>
            <div className="mt-6 flex justify-center">
              <EditorialButton
                label="Reset Menu Filters"
                onClick={() => {
                  setCategory('all');
                  setDietary('all');
                  setQuery('');
                }}
              />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 divide-y divide-[#ECE2DC]/15 border-b border-[#ECE2DC]/15">
            {filteredItems.map((item) => {
              const qty = getItemQuantity(item.id);
              return (
                <article
                  key={item.id}
                  className="py-6 flex items-start justify-between gap-5"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#93898C] mb-1.5">
                      <span>{item.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className={item.dietary === 'veg' ? 'text-emerald-300' : 'text-[#DF7274]'}>
                        {item.dietary === 'veg' ? 'Veg' : 'Non-Veg'}
                      </span>
                      {item.signature && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#ECE2DC]">House Signature</span>
                        </>
                      )}
                    </div>
                    <h3 className="font-serif text-2xl sm:text-[1.75rem] leading-tight text-[#ECE2DC]">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#93898C]">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-3 shrink-0">
                    <span className="text-base font-medium tabular-nums text-[#ECE2DC]">
                      {formatInr(item.priceInr)}
                    </span>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => onAddToShortlist(item)}
                        className="border border-[#ECE2DC]/30 px-3.5 py-1.5 text-xs text-[#ECE2DC] hover:bg-[#D7282F] hover:border-[#D7282F] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        + Shortlist
                      </button>
                    ) : (
                      <div className="inline-flex items-center border border-[#D7282F]">
                        <button
                          type="button"
                          onClick={() => onUpdateShortlistQty(item.id, -1)}
                          aria-label={`Remove one ${item.name}`}
                          className="px-2.5 py-1.5 text-[#ECE2DC] hover:bg-[#D7282F] transition-colors cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs tabular-nums text-[#ECE2DC]">{qty}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateShortlistQty(item.id, 1)}
                          aria-label={`Add one more ${item.name}`}
                          className="px-2.5 py-1.5 text-[#ECE2DC] hover:bg-[#D7282F] transition-colors cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
