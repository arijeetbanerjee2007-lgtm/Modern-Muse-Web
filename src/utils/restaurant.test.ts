import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_ITEMS } from '../data/restaurantData';
import {
  computeShortlistSummary,
  filterMenuItems,
  formatInr,
  generateBookingReference,
  parsePageFromHash,
  validateReservationForm,
} from './restaurant';

test('filterMenuItems filters by category, dietary preference, and search query', () => {
  const vegContinental = filterMenuItems(MENU_ITEMS, {
    category: 'continental',
    dietary: 'veg',
    query: '',
  });
  assert.ok(vegContinental.length >= 2);
  assert.ok(vegContinental.every((item) => item.category === 'continental' && item.dietary === 'veg'));

  const gyozaSearch = filterMenuItems(MENU_ITEMS, {
    category: 'all',
    dietary: 'all',
    query: 'gyoza',
  });
  assert.equal(gyozaSearch.length, 1);
  assert.equal(gyozaSearch[0].id, 'crispy-gyoza');
});

test('computeShortlistSummary calculates counts, 5% GST, and grand total accurately', () => {
  const summary = computeShortlistSummary([
    { item: MENU_ITEMS[0], quantity: 2 }, // 365 * 2 = 730
    { item: MENU_ITEMS[1], quantity: 1 }, // 495 * 1 = 495
  ]);
  assert.equal(summary.totalCount, 3);
  assert.equal(summary.subtotalInr, 1225);
  assert.equal(summary.estimatedTaxInr, 61);
  assert.equal(summary.grandTotalInr, 1286);
  assert.equal(formatInr(summary.grandTotalInr), '₹1,286');
});

test('validateReservationForm rejects invalid inputs and accepts complete booking', () => {
  const invalid = validateReservationForm({
    name: 'A',
    phone: '123',
    email: 'bad-email',
    date: '',
    time: '',
    guests: 0,
    seating: 'Indoor Cafe',
    notes: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.date);
  assert.ok(invalid.errors.time);
  assert.ok(invalid.errors.guests);

  const valid = validateReservationForm({
    name: 'Aarav Sharma',
    phone: '+91 98765 43210',
    email: 'aarav@example.com',
    date: '2026-12-20',
    time: '7:30 PM',
    guests: 4,
    seating: 'Evening Booth',
    notes: 'Window table if possible',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('generateBookingReference produces deterministic MM-prefixed codes', () => {
  const ref = generateBookingReference('Aarav Sharma', '2026-12-20');
  assert.match(ref, /^MM-AA\d{4}$/);
  assert.equal(ref, generateBookingReference('Aarav Sharma', '2026-12-20'));
});

test('parsePageFromHash maps GitHub Pages hashes safely', () => {
  assert.equal(parsePageFromHash('#menu'), 'menu');
  assert.equal(parsePageFromHash('#/about'), 'about');
  assert.equal(parsePageFromHash('#contact'), 'contact');
  assert.equal(parsePageFromHash(''), 'home');
  assert.equal(parsePageFromHash('#unknown'), 'home');
});
