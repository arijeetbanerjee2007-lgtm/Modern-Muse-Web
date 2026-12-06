import React from 'react';
import { X } from 'lucide-react';
import type { ShortlistEntry } from '../utils/restaurant';
import { FourPointStar } from './BrandMark';
import { ReservationForm } from './ReservationForm';

interface ReservationModalProps {
  open: boolean;
  onClose: () => void;
  shortlist: ShortlistEntry[];
}

export function ReservationModal({ open, onClose, shortlist }: ReservationModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Reserve a table at Modern Musee"
    >
      <div className="relative w-full max-w-2xl border border-[#ECE2DC]/20 bg-[#160007] p-6 sm:p-10 text-[#ECE2DC] my-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close reservation modal"
          className="absolute right-5 top-5 w-9 h-9 rounded-full border border-[#ECE2DC]/30 inline-flex items-center justify-center text-[#ECE2DC] hover:bg-[#D7282F] hover:border-[#D7282F] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2.5 text-sm text-[#93898C] mb-3">
          <FourPointStar className="w-3.5 h-3.5" />
          <span>Modern Musee · Rajguru Nagar</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl text-[#ECE2DC] mb-6">
          Reserve Your <em className="italic font-normal">Table</em>
        </h2>

        <ReservationForm shortlist={shortlist} compact />
      </div>
    </div>
  );
}
