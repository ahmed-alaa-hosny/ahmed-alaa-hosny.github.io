(() => {
  if (window.__deutschSwipeNavInstalled) return;
  window.__deutschSwipeNavInstalled = true;

  const threshold = 48;
  const style = document.createElement('style');
  style.textContent = '#app .pcard{touch-action:pan-y}';
  document.head.appendChild(style);

  let gesture = null;
  let suppressClickUntil = 0;

  function recording() {
    const mic = document.getElementById('mic');
    if (mic && mic.classList.contains('rec')) return true;
    try { return typeof rec !== 'undefined' && !!rec; }
    catch (_) { return false; }
  }

  function adjacentAction(direction) {
    try {
      if (typeof route === 'undefined' || route !== 'loop' || typeof L === 'undefined' || !L || L.q) return null;
      const units = typeof UNITS !== 'undefined' ? UNITS : [];
      const currentIndex = units.findIndex(unit => unit.id === L.u);
      if (currentIndex < 0) return null;
      const current = units[currentIndex];
      const nextItemIndex = L.i + direction;
      if (nextItemIndex >= 0 && nextItemIndex < current.items.length) {
        return () => startItem(current.id, nextItemIndex);
      }
      for (let index = currentIndex + direction; index >= 0 && index < units.length; index += direction) {
        const unit = units[index];
        if (unit && Array.isArray(unit.items) && unit.items.length) {
          const itemIndex = direction < 0 ? unit.items.length - 1 : 0;
          return () => startItem(unit.id, itemIndex);
        }
      }
    } catch (_) {}
    return null;
  }

  function navigationAction(direction) {
    const dialogButton = document.getElementById(direction < 0 ? 'dprev' : 'dnext');
    if (dialogButton) return dialogButton.disabled ? null : () => dialogButton.click();

    const button = direction < 0 ? null : document.getElementById('nxt');
    if (button) return button.disabled ? null : () => button.click();
    return adjacentAction(direction);
  }

  document.addEventListener('touchstart', event => {
    if (event.touches.length !== 1 || recording()) {
      gesture = null;
      return;
    }
    const card = event.target.closest && event.target.closest('#app .pcard');
    if (!card) {
      gesture = null;
      return;
    }
    const touch = event.touches[0];
    gesture = {
      card,
      startX: touch.clientX,
      startY: touch.clientY,
      lastX: touch.clientX,
      axis: null,
      moved: false
    };
    card.style.transition = 'none';
    card.style.transform = '';
    card.style.opacity = '';
  }, { passive: true, capture: true });

  document.addEventListener('touchmove', event => {
    if (!gesture || event.touches.length !== 1 || recording()) {
      gesture = null;
      return;
    }
    const touch = event.touches[0];
    const dx = touch.clientX - gesture.startX;
    const dy = touch.clientY - gesture.startY;
    gesture.lastX = touch.clientX;

    if (!gesture.axis && (Math.abs(dx) > 7 || Math.abs(dy) > 7)) {
      gesture.axis = Math.abs(dx) > Math.abs(dy) * 1.15 ? 'x' : 'y';
    }
    if (gesture.axis === 'y') {
      gesture.card.style.transform = '';
      gesture.card.style.opacity = '';
      return;
    }
    if (gesture.axis === 'x') {
      gesture.moved = true;
      if (event.cancelable) event.preventDefault();
      const distance = Math.max(-120, Math.min(120, dx));
      gesture.card.style.transform = `translateX(${distance}px)`;
      gesture.card.style.opacity = String(1 - Math.min(Math.abs(distance) / 480, 0.18));
    }
  }, { passive: false, capture: true });

  document.addEventListener('touchend', event => {
    if (!gesture) return;
    const active = gesture;
    gesture = null;
    const touch = event.changedTouches[0];
    const dx = (touch ? touch.clientX : active.lastX) - active.startX;
    const action = active.axis === 'x' && !recording() && Math.abs(dx) >= threshold
      ? navigationAction(dx < 0 ? 1 : -1)
      : null;

    active.card.style.transition = 'transform 150ms ease, opacity 150ms ease';
    if (action) {
      active.card.style.transform = `translateX(${dx < 0 ? -72 : 72}px)`;
      active.card.style.opacity = '0.84';
      suppressClickUntil = Date.now() + 400;
      window.setTimeout(action, 90);
    } else {
      active.card.style.transform = '';
      active.card.style.opacity = '';
    }
    window.setTimeout(() => {
      if (active.card.isConnected) {
        active.card.style.transition = '';
        active.card.style.transform = '';
        active.card.style.opacity = '';
      }
    }, 180);
  }, { passive: true, capture: true });

  document.addEventListener('touchcancel', () => {
    if (!gesture) return;
    const card = gesture.card;
    gesture = null;
    card.style.transition = 'transform 150ms ease, opacity 150ms ease';
    card.style.transform = '';
    card.style.opacity = '';
  }, { passive: true, capture: true });

  document.addEventListener('click', event => {
    if (!event.isTrusted || Date.now() >= suppressClickUntil) return;
    if (event.target.closest && event.target.closest('#app .pcard')) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);
})();
