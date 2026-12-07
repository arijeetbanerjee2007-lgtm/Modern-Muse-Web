import { getShortlist, mountReservationForm } from './shared.js';

function initContactPage() {
  const container = document.getElementById('contact-reservation-form');
  if (!container) return;

  const controller = mountReservationForm(container, {
    compact: false,
    shortlist: getShortlist(),
  });

  window.addEventListener('musee:shortlist-changed', (event) => {
    const next = Array.isArray(event.detail) ? event.detail : getShortlist();
    controller?.syncShortlist(next);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initContactPage);
} else {
  initContactPage();
}
