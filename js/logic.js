const VALID_CATEGORIES = new Set([
  'all',
  'tandoor-indian',
  'indo-chinese',
  'continental',
  'cafe-desserts',
]);

export function filterMenuItems(items, filter) {
  const normalizedQuery = (filter.query || '').trim().toLowerCase();

  return items.filter((item) => {
    if (filter.category && filter.category !== 'all' && item.category !== filter.category) {
      return false;
    }
    if (filter.dietary && filter.dietary !== 'all' && item.dietary !== filter.dietary) {
      return false;
    }
    if (normalizedQuery.length > 0) {
      const haystack = `${item.name} ${item.description} ${item.categoryLabel}`.toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });
}

export function computeShortlistSummary(entries) {
  const totalCount = entries.reduce((sum, entry) => sum + Math.max(0, entry.quantity), 0);
  const subtotalInr = entries.reduce(
    (sum, entry) => sum + entry.item.priceInr * Math.max(0, entry.quantity),
    0
  );
  const estimatedTaxInr = Math.round(subtotalInr * 0.05);
  return {
    totalCount,
    subtotalInr,
    estimatedTaxInr,
    grandTotalInr: subtotalInr + estimatedTaxInr,
  };
}

export function formatInr(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}

export function validateReservationForm(values) {
  const errors = {};

  if (!values.name || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const digits = String(values.phone || '').replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 13) {
    errors.phone = 'Enter a valid 10-digit phone number.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email || !emailRegex.test(values.email.trim())) {
    errors.email = 'Enter a valid email address for your confirmation.';
  }

  if (!values.date || !/^\d{4}-\d{2}-\d{2}$/.test(values.date)) {
    errors.date = 'Select a reservation date.';
  }

  if (!values.time || values.time.trim().length === 0) {
    errors.time = 'Select a preferred dining time.';
  }

  if (!Number.isFinite(values.guests) || values.guests < 1 || values.guests > 20) {
    errors.guests = 'Party size must be between 1 and 20 guests.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateBookingReference(name, date) {
  const clean = String(name || '').trim().toUpperCase().replace(/[^A-Z]/g, '');
  const prefix = (clean.slice(0, 2) || 'MM').padEnd(2, 'M');
  let hash = 0;
  const seed = `${name}:${date}`;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 9000;
  }
  const num = 1000 + hash;
  return `MM-${prefix}${num}`;
}

export function parseCategoryFromSearch(search) {
  const params = new URLSearchParams(search || '');
  const cat = (params.get('category') || 'all').trim().toLowerCase();
  return VALID_CATEGORIES.has(cat) ? cat : 'all';
}
