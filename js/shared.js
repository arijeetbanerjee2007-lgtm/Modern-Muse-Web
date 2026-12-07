import { BUSINESS_INFO, MENU_ITEMS, SEATING_OPTIONS, TIME_SLOTS } from './data.js';
import {
  formatInr,
  generateBookingReference,
  validateReservationForm,
} from './logic.js';

const SHORTLIST_STORAGE_KEY = 'musee_shortlist_v1';

const ICONS = {
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  utensils: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8"/><path d="M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7"/><path d="m2.1 21.8 6.4-6.3"/><path d="m19 5-7 7"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  checkCircle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`,
  arrowRight: `<svg class="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  fourPointStar: `<svg class="four-point-star star-xs" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C12.8 7.6 16.4 11.2 24 12C16.4 12.8 12.8 16.4 12 24C11.2 16.4 7.6 12.8 0 12C7.6 11.2 11.2 7.6 12 0Z"/></svg>`,
};

export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getShortlist() {
  try {
    const raw = window.localStorage.getItem(SHORTLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const itemMap = new Map(MENU_ITEMS.map((item) => [item.id, item]));
    return parsed
      .map((entry) => {
        const canonical = itemMap.get(entry?.id);
        const qty = Number.parseInt(entry?.quantity, 10);
        if (!canonical || !Number.isFinite(qty) || qty <= 0) return null;
        return { item: canonical, quantity: qty };
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

export function saveShortlist(entries) {
  try {
    const serialized = entries.map((entry) => ({
      id: entry.item.id,
      quantity: entry.quantity,
    }));
    window.localStorage.setItem(SHORTLIST_STORAGE_KEY, JSON.stringify(serialized));
  } catch {
    // Ignore storage quota errors in private browsing
  }
  window.dispatchEvent(new CustomEvent('musee:shortlist-changed', { detail: entries }));
}

export function addToShortlist(item) {
  const current = getShortlist();
  const existing = current.find((entry) => entry.item.id === item.id);
  const next = existing
    ? current.map((entry) =>
        entry.item.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry
      )
    : [...current, { item, quantity: 1 }];
  saveShortlist(next);
  return next;
}

export function updateShortlistQty(itemId, delta) {
  const next = getShortlist()
    .map((entry) =>
      entry.item.id === itemId ? { ...entry, quantity: entry.quantity + delta } : entry
    )
    .filter((entry) => entry.quantity > 0);
  saveShortlist(next);
  return next;
}

export function clearShortlist() {
  saveShortlist([]);
  return [];
}

function getDefaultDate() {
  const tomorrow = new Date(Date.now() + 86400000);
  return tomorrow.toISOString().slice(0, 10);
}

export function mountReservationForm(container, options = {}) {
  if (!container) return;
  const compact = Boolean(options.compact);
  let shortlist = Array.isArray(options.shortlist) ? options.shortlist : getShortlist();

  const buildShortlistNotes = (entries) =>
    entries.length > 0
      ? `Pre-selected dishes: ${entries
          .map((e) => `${e.quantity}x ${e.item.name} (${formatInr(e.item.priceInr)})`)
          .join(', ')}`
      : '';

  const state = {
    values: {
      name: '',
      phone: '',
      email: '',
      date: getDefaultDate(),
      time: '7:30 PM',
      guests: 2,
      seating: 'Evening Booth',
      notes: buildShortlistNotes(shortlist),
    },
    errors: {},
    confirmation: null,
  };

  function render() {
    if (state.confirmation) {
      const { refCode, summary } = state.confirmation;
      container.innerHTML = `
        <div class="res-confirmation" role="status" aria-live="polite">
          <div class="res-confirm-badge">
            ${ICONS.checkCircle}
            <span>Reservation Request Confirmed</span>
          </div>
          <h3 class="res-confirm-title">
            We look forward to hosting you, <em class="italic-normal">${escapeHtml(summary.name)}.</em>
          </h3>
          <div class="res-confirm-grid">
            <div>
              <span class="res-confirm-label">Booking Code</span>
              <strong class="tabular-nums">${escapeHtml(refCode)}</strong>
            </div>
            <div>
              <span class="res-confirm-label">Date</span>
              <strong class="tabular-nums">${escapeHtml(summary.date)}</strong>
            </div>
            <div>
              <span class="res-confirm-label">Time</span>
              <strong class="tabular-nums">${escapeHtml(summary.time)}</strong>
            </div>
            <div>
              <span class="res-confirm-label">Guests &amp; Zone</span>
              <strong class="tabular-nums">${escapeHtml(summary.guests)} · ${escapeHtml(summary.seating)}</strong>
            </div>
          </div>
          ${
            summary.notes
              ? `<p class="res-confirm-notes">Notes: ${escapeHtml(summary.notes)}</p>`
              : ''
          }
          <p class="res-confirm-footer-copy">
            Location: ${escapeHtml(BUSINESS_INFO.addressLine1)}, ${escapeHtml(BUSINESS_INFO.addressLine2)} · Need to adjust?
            Call <a href="${BUSINESS_INFO.phoneHref}">${escapeHtml(BUSINESS_INFO.phoneDisplay)}</a>.
          </p>
          <div class="res-confirm-action">
            <button type="button" class="btn-editorial" data-action="reset-booking">
              <span class="btn-circle">${ICONS.arrowRight}</span>
              <span class="btn-editorial-label">Make Another Request</span>
            </button>
          </div>
        </div>
      `;

      const resetBtn = container.querySelector('[data-action="reset-booking"]');
      resetBtn?.addEventListener('click', () => {
        state.confirmation = null;
        state.values.name = '';
        state.values.phone = '';
        state.values.email = '';
        render();
      });
      return;
    }

    const prefix = compact ? 'modal-res' : 'page-res';
    const v = state.values;
    const err = state.errors;

    container.innerHTML = `
      <form class="res-form" novalidate>
        ${
          shortlist.length > 0
            ? `<div class="res-shortlist-banner">
                <span>Attached table shortlist: </span>
                ${escapeHtml(shortlist.map((e) => `${e.quantity}× ${e.item.name}`).join(' · '))}
              </div>`
            : ''
        }

        <div class="${compact ? 'res-grid-2 res-grid-2--compact' : 'res-grid-2'}">
          <div>
            <label for="${prefix}-name" class="field-label">Full Name *</label>
            <input
              id="${prefix}-name"
              name="name"
              type="text"
              value="${escapeHtml(v.name)}"
              placeholder="e.g. Aarav Sharma"
              aria-invalid="${err.name ? 'true' : 'false'}"
              class="field-input"
            />
            ${err.name ? `<p class="field-error">${escapeHtml(err.name)}</p>` : ''}
          </div>

          <div>
            <label for="${prefix}-phone" class="field-label">Phone Number *</label>
            <input
              id="${prefix}-phone"
              name="phone"
              type="tel"
              value="${escapeHtml(v.phone)}"
              placeholder="+91 98765 43210"
              aria-invalid="${err.phone ? 'true' : 'false'}"
              class="field-input tabular-nums"
            />
            ${err.phone ? `<p class="field-error">${escapeHtml(err.phone)}</p>` : ''}
          </div>
        </div>

        <div class="res-grid-3">
          <div>
            <label for="${prefix}-email" class="field-label">Email *</label>
            <input
              id="${prefix}-email"
              name="email"
              type="email"
              value="${escapeHtml(v.email)}"
              placeholder="you@domain.com"
              aria-invalid="${err.email ? 'true' : 'false'}"
              class="field-input"
            />
            ${err.email ? `<p class="field-error">${escapeHtml(err.email)}</p>` : ''}
          </div>

          <div>
            <label for="${prefix}-date" class="field-label">${ICONS.calendar} Date *</label>
            <input
              id="${prefix}-date"
              name="date"
              type="date"
              value="${escapeHtml(v.date)}"
              aria-invalid="${err.date ? 'true' : 'false'}"
              class="field-input field-date tabular-nums"
            />
            ${err.date ? `<p class="field-error">${escapeHtml(err.date)}</p>` : ''}
          </div>

          <div>
            <label for="${prefix}-guests" class="field-label">${ICONS.users} Party Size *</label>
            <input
              id="${prefix}-guests"
              name="guests"
              type="number"
              min="1"
              max="20"
              value="${escapeHtml(v.guests)}"
              aria-invalid="${err.guests ? 'true' : 'false'}"
              class="field-input tabular-nums"
            />
            ${err.guests ? `<p class="field-error">${escapeHtml(err.guests)}</p>` : ''}
          </div>
        </div>

        <div>
          <span class="slot-group-label">${ICONS.clock} Preferred Seating Time</span>
          <div class="time-slots">
            ${TIME_SLOTS.map(
              (slot) => `
                <button
                  type="button"
                  data-time-slot="${escapeHtml(slot)}"
                  class="slot-btn tabular-nums ${v.time === slot ? 'is-active' : ''}"
                >${escapeHtml(slot)}</button>`
            ).join('')}
          </div>
          ${err.time ? `<p class="field-error">${escapeHtml(err.time)}</p>` : ''}
        </div>

        <div>
          <span class="slot-group-label">Atmosphere Preference</span>
          <div class="seating-grid">
            ${SEATING_OPTIONS.map(
              (opt) => `
                <button
                  type="button"
                  data-seating="${escapeHtml(opt)}"
                  class="seating-btn ${v.seating === opt ? 'is-active' : ''}"
                >${escapeHtml(opt)}</button>`
            ).join('')}
          </div>
        </div>

        <div>
          <label for="${prefix}-notes" class="field-label">Special Occasion or Dietary Notes</label>
          <textarea
            id="${prefix}-notes"
            name="notes"
            rows="2"
            placeholder="Birthday table, Jain/vegan requests, or high-chair..."
            class="field-textarea"
          >${escapeHtml(v.notes)}</textarea>
        </div>

        <div class="res-submit-row">
          <button type="submit" class="btn-editorial">
            <span class="btn-circle">${ICONS.arrowRight}</span>
            <span class="btn-editorial-label">Confirm Table Request</span>
          </button>
          <span class="res-instant-note">
            ${ICONS.fourPointStar}
            Instant booking reference
          </span>
        </div>
      </form>
    `;

    const form = container.querySelector('form');
    form?.addEventListener('input', (event) => {
      const target = event.target;
      if (!target || !target.name) return;
      if (target.name === 'guests') {
        state.values.guests = Number.parseInt(target.value || '1', 10);
      } else {
        state.values[target.name] = target.value;
      }
    });

    container.querySelectorAll('[data-time-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.values.time = btn.getAttribute('data-time-slot') || '7:30 PM';
        container.querySelectorAll('[data-time-slot]').forEach((el) => {
          el.classList.toggle('is-active', el === btn);
        });
      });
    });

    container.querySelectorAll('[data-seating]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.values.seating = btn.getAttribute('data-seating') || 'Evening Booth';
        container.querySelectorAll('[data-seating]').forEach((el) => {
          el.classList.toggle('is-active', el === btn);
        });
      });
    });

    form?.addEventListener('submit', (event) => {
      event.preventDefault();
      const result = validateReservationForm(state.values);
      if (!result.valid) {
        state.errors = result.errors;
        render();
        return;
      }
      state.errors = {};
      const refCode = generateBookingReference(state.values.name, state.values.date);
      state.confirmation = { refCode, summary: { ...state.values } };
      render();
    });
  }

  render();

  return {
    syncShortlist(nextShortlist) {
      shortlist = nextShortlist;
      if (!state.confirmation && !state.values.name) {
        state.values.notes = buildShortlistNotes(shortlist);
        render();
      }
    },
  };
}

export function openReservationModal() {
  const modal = document.getElementById('reservation-modal');
  const body = document.getElementById('reservation-modal-body');
  if (!modal || !body) return;
  mountReservationForm(body, { compact: true, shortlist: getShortlist() });
  modal.classList.remove('is-hidden');
  document.body.style.overflow = 'hidden';
}

export function closeReservationModal() {
  const modal = document.getElementById('reservation-modal');
  if (!modal) return;
  modal.classList.add('is-hidden');
  document.body.style.overflow = '';
}

function initImageFallbacks() {
  document.querySelectorAll('img[data-resilient]').forEach((img) => {
    const swapToFallback = () => {
      if (!img.parentElement) return;
      const fallback = document.createElement('div');
      fallback.className = 'resilient-fallback';
      fallback.setAttribute('role', 'img');
      fallback.setAttribute('aria-label', img.getAttribute('alt') || 'Modern Musee');
      fallback.innerHTML = `${ICONS.utensils}<span>${escapeHtml(
        img.getAttribute('data-fallback-title') || 'Modern Musee'
      )}</span>`;
      img.replaceWith(fallback);
    };

    img.addEventListener('error', swapToFallback, { once: true });
    if (img.complete && img.naturalWidth === 0) {
      swapToFallback();
    }
  });
}

function initIntroSplash() {
  const splash = document.getElementById('intro-splash');
  if (!splash) return;

  const params = new URLSearchParams(window.location.search);
  const skipImmediate =
    params.get('autostart') === '1' || window.sessionStorage.getItem('musee_intro_seen') === '1';

  if (skipImmediate) {
    splash.classList.add('is-hidden');
    return;
  }

  splash.classList.remove('is-hidden');
  let dismissed = false;

  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    window.sessionStorage.setItem('musee_intro_seen', '1');
    splash.classList.add('is-hidden');
  };

  const fadeTimer = window.setTimeout(() => splash.classList.add('is-fading'), 2200);
  const hideTimer = window.setTimeout(dismiss, 2750);

  const skipBtn = document.getElementById('skip-intro-btn');
  skipBtn?.addEventListener('click', () => {
    window.clearTimeout(fadeTimer);
    window.clearTimeout(hideTimer);
    splash.classList.add('is-fading');
    window.setTimeout(dismiss, 250);
  });
}

function initHeaderScrollAndDrawer() {
  const header = document.getElementById('site-header');
  const toggleBtn = document.getElementById('nav-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (!header) return;

  let menuOpen = false;

  const updateScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 36);
  };
  updateScroll();
  window.addEventListener('scroll', updateScroll, { passive: true });

  const setDrawerState = (open) => {
    menuOpen = open;
    header.classList.toggle('is-menu-open', open);
    drawer?.classList.toggle('is-hidden', !open);
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggleBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      toggleBtn.innerHTML = open ? ICONS.close : ICONS.menu;
    }
  };

  toggleBtn?.addEventListener('click', () => setDrawerState(!menuOpen));

  drawer?.querySelectorAll('a, button').forEach((el) => {
    el.addEventListener('click', () => setDrawerState(false));
  });
}

function initCustomCursor() {
  const cursor = document.getElementById('custom-cursor');
  if (!cursor) return;
  if (!window.matchMedia('(pointer: fine)').matches) return;

  window.addEventListener(
    'mousemove',
    (event) => {
      const target = event.target instanceof HTMLElement ? event.target : null;
      const active = Boolean(target?.closest('a, button, input, select, textarea'));
      const offset = active ? 17 : 10;
      cursor.classList.toggle('is-active', active);
      cursor.style.opacity = '1';
      cursor.style.transform = `translate3d(${event.clientX - offset}px, ${event.clientY - offset}px, 0)`;
    },
    { passive: true }
  );
}

function initModalsAndPolicies() {
  document.addEventListener('click', (event) => {
    const target = event.target instanceof HTMLElement ? event.target : null;
    if (!target) return;

    if (target.closest('[data-open-reserve]')) {
      openReservationModal();
      return;
    }

    if (target.closest('[data-close-reserve]')) {
      closeReservationModal();
      return;
    }

    const resModal = document.getElementById('reservation-modal');
    if (resModal && target === resModal) {
      closeReservationModal();
      return;
    }

    const policyTrigger = target.closest('[data-policy-open]');
    if (policyTrigger) {
      const mode = policyTrigger.getAttribute('data-policy-open');
      openPolicyModal(mode === 'terms' ? 'terms' : 'privacy');
      return;
    }

    const policyModal = document.getElementById('policy-modal');
    if (target.closest('[data-close-policy]') || (policyModal && target === policyModal)) {
      closePolicyModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeReservationModal();
      closePolicyModal();
    }
  });
}

function openPolicyModal(kind) {
  const modal = document.getElementById('policy-modal');
  const titleEl = document.getElementById('policy-modal-title');
  const bodyEl = document.getElementById('policy-modal-body');
  if (!modal || !titleEl || !bodyEl) return;

  if (kind === 'privacy') {
    modal.setAttribute('aria-label', 'Privacy Policy');
    titleEl.textContent = 'Guest Privacy';
    bodyEl.textContent =
      'Modern Musee uses reservation details solely to confirm your table and prepare dietary requests at 187-A Rajguru Nagar Market, Ludhiana. We never share guest contact information with third parties.';
  } else {
    modal.setAttribute('aria-label', 'Dining Terms');
    titleEl.textContent = 'Dining & Reservation Terms';
    bodyEl.textContent =
      'Tables are held for 15 minutes past the reserved time. For groups of 8 or more, please call +91 62397 13559 directly so our kitchen and floor team can prepare your seating.';
  }

  modal.classList.remove('is-hidden');
  document.body.style.overflow = 'hidden';
}

function closePolicyModal() {
  const modal = document.getElementById('policy-modal');
  if (!modal) return;
  modal.classList.add('is-hidden');
  document.body.style.overflow = '';
}

export function initSiteChrome() {
  initIntroSplash();
  initHeaderScrollAndDrawer();
  initCustomCursor();
  initImageFallbacks();
  initModalsAndPolicies();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSiteChrome);
} else {
  initSiteChrome();
}
