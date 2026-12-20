(function () {
  const key = 'stem-stone-signup-dismissed-until';
  let overlay, dialog, frame, priorFocus, pendingOpen = false;
  function expiry() { try { return Number(localStorage.getItem(key)) || 0; } catch (_) { return 0; } }
  function saveDays(days) {
    try { localStorage.setItem(key, String(Math.max(expiry(), Date.now() + days * 86400000))); } catch (_) {}
  }
  function closePopup() {
    if (!overlay) return;
    overlay.hidden = true;
    document.body.classList.remove('signup-open');
    if (priorFocus && priorFocus.isConnected) priorFocus.focus();
  }
  function dismiss() { saveDays(30); closePopup(); }
  function openPopup() {
    if (!overlay) { pendingOpen = true; return; }
    if (!overlay.hidden) return;
    priorFocus = document.activeElement;
    // Load the Brevo-hosted form only when a visitor opens the popup.
    if (!frame.hasAttribute('src')) frame.src = frame.dataset.src;
    overlay.hidden = false;
    document.body.classList.add('signup-open');
    dialog.focus();
  }
  document.addEventListener('click', function (event) {
    const trigger = event.target.closest('[data-open-signup]');
    if (trigger) { event.preventDefault(); openPopup(); }
  });
  document.addEventListener('keydown', function (event) {
    if (!overlay || overlay.hidden) return;
    if (event.key === 'Escape') { dismiss(); return; }
    if (event.key !== 'Tab') return;
    const elements = [...dialog.querySelectorAll('button:not([disabled]), a[href], iframe')].filter(el => el.getClientRects().length);
    if (!elements.length) { event.preventDefault(); return; }
    if (event.shiftKey && (document.activeElement === elements[0] || document.activeElement === dialog)) {
      event.preventDefault(); elements.at(-1).focus();
    }
    if (!event.shiftKey && document.activeElement === elements.at(-1)) {
      event.preventDefault(); elements[0].focus();
    }
  });
  // Resolve relative to this script so both root and nested article pages work.
  fetch(new URL('signup-popup.html?v=hosted-20261220', document.currentScript.src), { cache: 'no-cache' }).then(response => {
    if (!response.ok) throw new Error('Signup form template unavailable');
    return response.text();
  }).then(markup => {
    document.body.insertAdjacentHTML('beforeend', markup);
    overlay = document.getElementById('orchard-signup');
    dialog = overlay.querySelector('.signup-dialog');
    frame = dialog.querySelector('.signup-form-frame');
    document.getElementById('signup-close').addEventListener('click', dismiss);
    overlay.addEventListener('click', event => { if (event.target === overlay) dismiss(); });
    // Brevo manages submission and confirmation within its cross-origin iframe.
    // The parent website does not infer a successful subscription from iframe navigation.
    if (pendingOpen || (document.body.dataset.page === 'home' && Date.now() >= expiry())) openPopup();
  }).catch(error => console.error('Could not load orchard signup:', error));
})();
