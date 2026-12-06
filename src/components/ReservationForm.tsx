import React, { useState } from 'react';
import { Calendar, CheckCircle2, Clock, Users } from 'lucide-react';
import { BUSINESS_INFO } from '../data/restaurantData';
import {
  formatInr,
  generateBookingReference,
  validateReservationForm,
  type ReservationFormValues,
  type ShortlistEntry,
} from '../utils/restaurant';
import { EditorialButton, FourPointStar } from './BrandMark';

interface ReservationFormProps {
  shortlist?: ShortlistEntry[];
  onConfirmed?: (refCode: string) => void;
  compact?: boolean;
}

const TIME_SLOTS = [
  '12:00 PM',
  '1:30 PM',
  '3:30 PM',
  '5:30 PM',
  '7:30 PM',
  '8:30 PM',
  '9:30 PM',
];

const SEATING_OPTIONS: ReservationFormValues['seating'][] = [
  'Indoor Cafe',
  'Evening Booth',
  'Family Table',
];

function getDefaultDate(): string {
  const tomorrow = new Date(Date.now() + 86400000);
  return tomorrow.toISOString().slice(0, 10);
}

export function ReservationForm({
  shortlist = [],
  onConfirmed,
  compact = false,
}: ReservationFormProps) {
  const shortlistText =
    shortlist.length > 0
      ? `Pre-selected dishes: ${shortlist
          .map((e) => `${e.quantity}x ${e.item.name} (${formatInr(e.item.priceInr)})`)
          .join(', ')}`
      : '';

  const [values, setValues] = useState<ReservationFormValues>({
    name: '',
    phone: '',
    email: '',
    date: getDefaultDate(),
    time: '7:30 PM',
    guests: 2,
    seating: 'Evening Booth',
    notes: shortlistText,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ReservationFormValues, string>>>({});
  const [confirmation, setConfirmation] = useState<{
    refCode: string;
    summary: ReservationFormValues;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateReservationForm(values);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    const refCode = generateBookingReference(values.name, values.date);
    setConfirmation({ refCode, summary: { ...values } });
    if (onConfirmed) onConfirmed(refCode);
  };

  if (confirmation) {
    return (
      <div
        className="border border-[#ECE2DC]/25 bg-[#241A19]/70 p-7 sm:p-9 text-[#ECE2DC]"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-center gap-3 text-[#D7282F]">
          <CheckCircle2 className="w-6 h-6 shrink-0" />
          <span className="text-xs font-medium tracking-wide">
            Reservation Request Confirmed
          </span>
        </div>

        <h3 className="mt-4 font-serif text-3xl sm:text-4xl leading-tight">
          We look forward to hosting you, <em className="italic">{confirmation.summary.name}.</em>
        </h3>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-[#ECE2DC]/15 py-5 text-sm">
          <div>
            <span className="block text-xs text-[#93898C] mb-1">Booking Code</span>
            <strong className="font-semibold tabular-nums text-[#ECE2DC]">
              {confirmation.refCode}
            </strong>
          </div>
          <div>
            <span className="block text-xs text-[#93898C] mb-1">Date</span>
            <strong className="font-semibold tabular-nums text-[#ECE2DC]">
              {confirmation.summary.date}
            </strong>
          </div>
          <div>
            <span className="block text-xs text-[#93898C] mb-1">Time</span>
            <strong className="font-semibold tabular-nums text-[#ECE2DC]">
              {confirmation.summary.time}
            </strong>
          </div>
          <div>
            <span className="block text-xs text-[#93898C] mb-1">Guests &amp; Zone</span>
            <strong className="font-semibold tabular-nums text-[#ECE2DC]">
              {confirmation.summary.guests} · {confirmation.summary.seating}
            </strong>
          </div>
        </div>

        {confirmation.summary.notes && (
          <p className="mt-4 text-xs sm:text-sm text-[#93898C]">
            Notes: {confirmation.summary.notes}
          </p>
        )}

        <p className="mt-4 text-xs text-[#93898C]">
          Location: {BUSINESS_INFO.addressLine1}, {BUSINESS_INFO.addressLine2} · Need to adjust?
          Call{' '}
          <a href={BUSINESS_INFO.phoneHref} className="text-[#ECE2DC] underline">
            {BUSINESS_INFO.phoneDisplay}
          </a>
          .
        </p>

        <div className="mt-7">
          <EditorialButton
            label="Make Another Request"
            onClick={() => {
              setConfirmation(null);
              setValues((prev) => ({ ...prev, name: '', phone: '', email: '' }));
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {shortlist.length > 0 && (
        <div className="border border-[#ECE2DC]/20 bg-[#241A19]/60 px-4 py-3 text-xs text-[#ECE2DC]/90">
          <span className="text-[#93898C]">Attached table shortlist: </span>
          {shortlist.map((e) => `${e.quantity}× ${e.item.name}`).join(' · ')}
        </div>
      )}
      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'} gap-5`}>
        <div>
          <label htmlFor="res-name" className="block text-xs font-medium text-[#93898C] mb-2">
            Full Name *
          </label>
          <input
            id="res-name"
            name="name"
            type="text"
            value={values.name}
            onChange={(e) => setValues((p) => ({ ...p, name: e.target.value }))}
            placeholder="e.g. Aarav Sharma"
            aria-invalid={Boolean(errors.name)}
            className="w-full border-b border-[#ECE2DC]/30 bg-transparent px-1 py-2.5 text-sm text-[#ECE2DC] placeholder:text-[#7A6E72] focus:border-[#D7282F] focus:outline-none transition-colors"
          />
          {errors.name && <p className="mt-1.5 text-xs text-[#DF7274]">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="res-phone" className="block text-xs font-medium text-[#93898C] mb-2">
            Phone Number *
          </label>
          <input
            id="res-phone"
            name="phone"
            type="tel"
            value={values.phone}
            onChange={(e) => setValues((p) => ({ ...p, phone: e.target.value }))}
            placeholder="+91 98765 43210"
            aria-invalid={Boolean(errors.phone)}
            className="w-full border-b border-[#ECE2DC]/30 bg-transparent px-1 py-2.5 text-sm tabular-nums text-[#ECE2DC] placeholder:text-[#7A6E72] focus:border-[#D7282F] focus:outline-none transition-colors"
          />
          {errors.phone && <p className="mt-1.5 text-xs text-[#DF7274]">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div>
          <label htmlFor="res-email" className="block text-xs font-medium text-[#93898C] mb-2">
            Email *
          </label>
          <input
            id="res-email"
            name="email"
            type="email"
            value={values.email}
            onChange={(e) => setValues((p) => ({ ...p, email: e.target.value }))}
            placeholder="you@domain.com"
            aria-invalid={Boolean(errors.email)}
            className="w-full border-b border-[#ECE2DC]/30 bg-transparent px-1 py-2.5 text-sm text-[#ECE2DC] placeholder:text-[#7A6E72] focus:border-[#D7282F] focus:outline-none transition-colors"
          />
          {errors.email && <p className="mt-1.5 text-xs text-[#DF7274]">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="res-date" className="flex items-center gap-1.5 text-xs font-medium text-[#93898C] mb-2">
            <Calendar className="w-3.5 h-3.5 text-[#D7282F]" /> Date *
          </label>
          <input
            id="res-date"
            name="date"
            type="date"
            value={values.date}
            onChange={(e) => setValues((p) => ({ ...p, date: e.target.value }))}
            aria-invalid={Boolean(errors.date)}
            className="w-full border-b border-[#ECE2DC]/30 bg-transparent px-1 py-2.5 text-sm tabular-nums text-[#ECE2DC] focus:border-[#D7282F] focus:outline-none transition-colors [color-scheme:dark]"
          />
          {errors.date && <p className="mt-1.5 text-xs text-[#DF7274]">{errors.date}</p>}
        </div>

        <div>
          <label htmlFor="res-guests" className="flex items-center gap-1.5 text-xs font-medium text-[#93898C] mb-2">
            <Users className="w-3.5 h-3.5 text-[#D7282F]" /> Party Size *
          </label>
          <input
            id="res-guests"
            name="guests"
            type="number"
            min={1}
            max={20}
            value={values.guests}
            onChange={(e) =>
              setValues((p) => ({ ...p, guests: Number.parseInt(e.target.value || '1', 10) }))
            }
            aria-invalid={Boolean(errors.guests)}
            className="w-full border-b border-[#ECE2DC]/30 bg-transparent px-1 py-2.5 text-sm tabular-nums text-[#ECE2DC] focus:border-[#D7282F] focus:outline-none transition-colors"
          />
          {errors.guests && <p className="mt-1.5 text-xs text-[#DF7274]">{errors.guests}</p>}
        </div>
      </div>

      {/* Time Slot Selector */}
      <div>
        <span className="flex items-center gap-1.5 text-xs font-medium text-[#93898C] mb-3">
          <Clock className="w-3.5 h-3.5 text-[#D7282F]" /> Preferred Seating Time
        </span>
        <div className="flex flex-wrap gap-2">
          {TIME_SLOTS.map((slot) => {
            const active = values.time === slot;
            return (
              <button
                key={slot}
                type="button"
                onClick={() => setValues((p) => ({ ...p, time: slot }))}
                className={`px-3.5 py-2 text-xs tabular-nums border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-[#D7282F] bg-[#D7282F] text-[#ECE2DC]'
                    : 'border-[#ECE2DC]/20 text-[#ECE2DC]/80 hover:border-[#ECE2DC]/60'
                }`}
              >
                {slot}
              </button>
            );
          })}
        </div>
        {errors.time && <p className="mt-1.5 text-xs text-[#DF7274]">{errors.time}</p>}
      </div>

      {/* Seating Preference */}
      <div>
        <span className="block text-xs font-medium text-[#93898C] mb-3">
          Atmosphere Preference
        </span>
        <div className="grid grid-cols-3 gap-2.5">
          {SEATING_OPTIONS.map((opt) => {
            const active = values.seating === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setValues((p) => ({ ...p, seating: opt }))}
                className={`px-3 py-2.5 text-xs text-center border transition-colors cursor-pointer whitespace-nowrap truncate ${
                  active
                    ? 'border-[#ECE2DC] bg-[#ECE2DC] text-[#160007] font-medium'
                    : 'border-[#ECE2DC]/20 text-[#ECE2DC]/80 hover:border-[#ECE2DC]/50'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label htmlFor="res-notes" className="block text-xs font-medium text-[#93898C] mb-2">
          Special Occasion or Dietary Notes
        </label>
        <textarea
          id="res-notes"
          name="notes"
          rows={2}
          value={values.notes}
          onChange={(e) => setValues((p) => ({ ...p, notes: e.target.value }))}
          placeholder="Birthday table, Jain/vegan requests, or high-chair..."
          className="w-full border-b border-[#ECE2DC]/30 bg-transparent px-1 py-2 text-sm text-[#ECE2DC] placeholder:text-[#7A6E72] focus:border-[#D7282F] focus:outline-none transition-colors resize-none"
        />
      </div>

      <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
        <EditorialButton type="submit" label="Confirm Table Request" />
        <span className="inline-flex items-center gap-2 text-xs text-[#93898C]">
          <FourPointStar className="w-3 h-3" />
          Instant booking reference
        </span>
      </div>
    </form>
  );
}
