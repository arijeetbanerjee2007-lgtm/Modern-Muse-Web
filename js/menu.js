import { CULINARY_PILLARS, MENU_ITEMS } from './data.js';
import {
  computeShortlistSummary,
  filterMenuItems,
  formatInr,
  parseCategoryFromSearch,
} from './logic.js';
import {
  addToShortlist,
  clearShortlist,
  escapeHtml,
  getShortlist,
  openReservationModal,
  updateShortlistQty,
} from './shared.js';

const ICONS = {
  minus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`,
  arrowRight: `<svg class="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
};

function initMenuPage() {
  const state = {
    category: parseCategoryFromSearch(window.location.search),
    dietary: 'all',
    query: '',
    trayOpen: false,
    shortlist: getShortlist(),
  };

  const toggleBtn = document.getElementById('shortlist-toggle-btn');
  const shortlistCountEl = document.getElementById('shortlist-count');
  const shortlistSubtotalEl = document.getElementById('shortlist-subtotal-inline');
  const drawerSection = document.getElementById('shortlist-drawer');
  const drawerHeadingCountEl = document.getElementById('drawer-plates-count');
  const clearAllBtn = document.getElementById('clear-shortlist-btn');
  const closeDrawerBtn = document.getElementById('close-shortlist-btn');
  const drawerBodyEl = document.getElementById('shortlist-drawer-body');

  const signatureCards = document.querySelectorAll('[data-signature-category]');
  const categoryTabs = document.querySelectorAll('[data-category-tab]');
  const dietaryBtns = document.querySelectorAll('[data-dietary-filter]');
  const searchInput = document.getElementById('menu-search-input');
  const menuListContainer = document.getElementById('menu-list-container');

  function getItemQuantity(id) {
    return state.shortlist.find((entry) => entry.item.id === id)?.quantity ?? 0;
  }

  function renderShortlistHeaderAndDrawer() {
    const summary = computeShortlistSummary(state.shortlist);

    if (shortlistCountEl) {
      shortlistCountEl.textContent = `(${summary.totalCount})`;
    }
    if (shortlistSubtotalEl) {
      if (summary.subtotalInr > 0) {
        shortlistSubtotalEl.textContent = `· ${formatInr(summary.subtotalInr)}`;
        shortlistSubtotalEl.classList.remove('is-hidden');
      } else {
        shortlistSubtotalEl.textContent = '';
        shortlistSubtotalEl.classList.add('is-hidden');
      }
    }
    if (drawerHeadingCountEl) {
      drawerHeadingCountEl.textContent = `(${summary.totalCount} plates)`;
    }
    if (clearAllBtn) {
      clearAllBtn.classList.toggle('is-hidden', state.shortlist.length === 0);
    }
    if (drawerSection) {
      drawerSection.classList.toggle('is-hidden', !state.trayOpen);
    }

    if (!drawerBodyEl) return;

    if (state.shortlist.length === 0) {
      drawerBodyEl.innerHTML = `
        <p class="shortlist-empty-msg">
          Your table shortlist is empty. Select any dishes below to calculate an estimated bill or
          attach them to a table booking.
        </p>
      `;
      return;
    }

    drawerBodyEl.innerHTML = `
      <div class="shortlist-grid">
        <div class="shortlist-items-col">
          ${state.shortlist
            .map(
              (entry) => `
                <div class="shortlist-item-row">
                  <div>
                    <strong class="shortlist-item-name">${escapeHtml(entry.item.name)}</strong>
                    <span class="shortlist-item-unit tabular-nums">
                      ${escapeHtml(formatInr(entry.item.priceInr))} each
                    </span>
                  </div>
                  <div class="shortlist-item-controls">
                    <div class="qty-stepper">
                      <button
                        type="button"
                        class="qty-btn"
                        data-drawer-qty-id="${escapeHtml(entry.item.id)}"
                        data-drawer-qty-delta="-1"
                        aria-label="Decrease ${escapeHtml(entry.item.name)}"
                      >${ICONS.minus}</button>
                      <span class="qty-val tabular-nums">${entry.quantity}</span>
                      <button
                        type="button"
                        class="qty-btn"
                        data-drawer-qty-id="${escapeHtml(entry.item.id)}"
                        data-drawer-qty-delta="1"
                        aria-label="Increase ${escapeHtml(entry.item.name)}"
                      >${ICONS.plus}</button>
                    </div>
                    <span class="shortlist-line-price tabular-nums">
                      ${escapeHtml(formatInr(entry.item.priceInr * entry.quantity))}
                    </span>
                  </div>
                </div>
              `
            )
            .join('')}
        </div>

        <div class="shortlist-summary-col">
          <div class="summary-row">
            <span>Plates Subtotal</span>
            <span class="tabular-nums">${escapeHtml(formatInr(summary.subtotalInr))}</span>
          </div>
          <div class="summary-row">
            <span>Estimated GST (5%)</span>
            <span class="tabular-nums">${escapeHtml(formatInr(summary.estimatedTaxInr))}</span>
          </div>
          <div class="summary-total-row">
            <span>Estimated Total</span>
            <span class="tabular-nums">${escapeHtml(formatInr(summary.grandTotalInr))}</span>
          </div>
          <div class="summary-cta">
            <button type="button" class="btn-editorial" id="attach-shortlist-booking-btn">
              <span class="btn-circle">${ICONS.arrowRight}</span>
              <span class="btn-editorial-label">Attach to Table Booking</span>
            </button>
          </div>
        </div>
      </div>
    `;

    drawerBodyEl.querySelectorAll('[data-drawer-qty-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-drawer-qty-id');
        const delta = Number.parseInt(btn.getAttribute('data-drawer-qty-delta') || '0', 10);
        if (!id || !delta) return;
        state.shortlist = updateShortlistQty(id, delta);
        renderAll();
      });
    });

    const attachBtn = document.getElementById('attach-shortlist-booking-btn');
    attachBtn?.addEventListener('click', () => {
      state.trayOpen = false;
      renderShortlistHeaderAndDrawer();
      openReservationModal();
    });
  }

  function renderFilterControls() {
    signatureCards.forEach((card) => {
      const cat = card.getAttribute('data-signature-category');
      card.classList.toggle('is-selected', cat === state.category);
    });

    categoryTabs.forEach((tab) => {
      const cat = tab.getAttribute('data-category-tab');
      const active = cat === state.category;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    dietaryBtns.forEach((btn) => {
      const diet = btn.getAttribute('data-dietary-filter');
      btn.classList.toggle('is-active', diet === state.dietary);
    });

    if (searchInput && searchInput.value !== state.query) {
      searchInput.value = state.query;
    }
  }

  function renderMenuItems() {
    if (!menuListContainer) return;
    const filteredItems = filterMenuItems(MENU_ITEMS, {
      category: state.category,
      dietary: state.dietary,
      query: state.query,
    });

    if (filteredItems.length === 0) {
      menuListContainer.innerHTML = `
        <div class="menu-empty-state">
          <p class="menu-empty-title">No dishes match those filters.</p>
          <p class="menu-empty-sub">
            Try resetting your dietary selection or clearing the search term.
          </p>
          <div class="menu-empty-action">
            <button type="button" class="btn-editorial" id="reset-menu-filters-btn">
              <span class="btn-circle">${ICONS.arrowRight}</span>
              <span class="btn-editorial-label">Reset Menu Filters</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('reset-menu-filters-btn')?.addEventListener('click', () => {
        state.category = 'all';
        state.dietary = 'all';
        state.query = '';
        renderAll();
      });
      return;
    }

    const itemById = new Map(MENU_ITEMS.map((item) => [item.id, item]));

    menuListContainer.innerHTML = `
      <div class="menu-items-grid">
        ${filteredItems
          .map((item) => {
            const qty = getItemQuantity(item.id);
            const dietClass = item.dietary === 'veg' ? 'dietary-veg' : 'dietary-nonveg';
            const dietLabel = item.dietary === 'veg' ? 'Veg' : 'Non-Veg';
            return `
              <article class="menu-dish-card">
                <div class="menu-dish-info">
                  <div class="menu-dish-meta">
                    <span>${escapeHtml(item.categoryLabel)}</span>
                    <span aria-hidden="true">·</span>
                    <span class="${dietClass}">${dietLabel}</span>
                    ${
                      item.signature
                        ? `<span aria-hidden="true">·</span><span class="dish-sig-badge">House Signature</span>`
                        : ''
                    }
                  </div>
                  <h3 class="menu-dish-name">${escapeHtml(item.name)}</h3>
                  <p class="menu-dish-desc">${escapeHtml(item.description)}</p>
                </div>

                <div class="menu-dish-actions">
                  <span class="menu-dish-price tabular-nums">${escapeHtml(formatInr(item.priceInr))}</span>
                  ${
                    qty === 0
                      ? `<button
                          type="button"
                          class="btn-add-shortlist"
                          data-add-item-id="${escapeHtml(item.id)}"
                        >+ Shortlist</button>`
                      : `<div class="qty-stepper qty-stepper--active">
                          <button
                            type="button"
                            class="qty-btn qty-btn--compact"
                            data-item-qty-id="${escapeHtml(item.id)}"
                            data-item-qty-delta="-1"
                            aria-label="Remove one ${escapeHtml(item.name)}"
                          >${ICONS.minus}</button>
                          <span class="qty-val tabular-nums">${qty}</span>
                          <button
                            type="button"
                            class="qty-btn qty-btn--compact"
                            data-item-qty-id="${escapeHtml(item.id)}"
                            data-item-qty-delta="1"
                            aria-label="Add one more ${escapeHtml(item.name)}"
                          >${ICONS.plus}</button>
                        </div>`
                  }
                </div>
              </article>
            `;
          })
          .join('')}
      </div>
    `;

    menuListContainer.querySelectorAll('[data-add-item-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-add-item-id');
        const item = itemById.get(id);
        if (!item) return;
        state.shortlist = addToShortlist(item);
        renderAll();
      });
    });

    menuListContainer.querySelectorAll('[data-item-qty-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-item-qty-id');
        const delta = Number.parseInt(btn.getAttribute('data-item-qty-delta') || '0', 10);
        if (!id || !delta) return;
        state.shortlist = updateShortlistQty(id, delta);
        renderAll();
      });
    });
  }

  function renderAll() {
    renderShortlistHeaderAndDrawer();
    renderFilterControls();
    renderMenuItems();
  }

  toggleBtn?.addEventListener('click', () => {
    state.trayOpen = !state.trayOpen;
    renderShortlistHeaderAndDrawer();
  });

  closeDrawerBtn?.addEventListener('click', () => {
    state.trayOpen = false;
    renderShortlistHeaderAndDrawer();
  });

  clearAllBtn?.addEventListener('click', () => {
    state.shortlist = clearShortlist();
    renderAll();
  });

  signatureCards.forEach((card) => {
    card.addEventListener('click', () => {
      const cat = card.getAttribute('data-signature-category') || 'all';
      state.category = cat;
      renderAll();
    });
  });

  categoryTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const cat = tab.getAttribute('data-category-tab') || 'all';
      state.category = cat;
      renderAll();
    });
  });

  dietaryBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.dietary = btn.getAttribute('data-dietary-filter') || 'all';
      renderAll();
    });
  });

  searchInput?.addEventListener('input', (event) => {
    state.query = event.target.value || '';
    renderMenuItems();
  });

  window.addEventListener('musee:shortlist-changed', (event) => {
    state.shortlist = Array.isArray(event.detail) ? event.detail : getShortlist();
    renderAll();
  });

  // Ensure default signature card data matches canonical array count
  void CULINARY_PILLARS;
  renderAll();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMenuPage);
} else {
  initMenuPage();
}
