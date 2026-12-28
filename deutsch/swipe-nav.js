(() => {
  if (window.__deutschSwipeNavInstalled) return;
  window.__deutschSwipeNavInstalled = true;

  const threshold = 48;
  const flickDistance = 18;
  const flickVelocity = 0.55;
  const settleMs = 220;
  const easeOut = 'cubic-bezier(0.22, 1, 0.36, 1)';
  const appRoot = document.getElementById('app');
  if (!appRoot) return;

  const style = document.createElement('style');
  style.textContent = '#app .pcard{touch-action:pan-y} #app .pcard.swipe-incoming{will-change:transform,opacity}';
  document.head.appendChild(style);

  let gesture = null;
  let animationFrame = 0;
  let pendingIncomingDirection = 0;
  let pendingIncomingToken = 0;
  let suppressedClickTarget = null;
  let suppressClickUntil = 0;
  let lastCard = appRoot.querySelector('.pcard');

  function isRecording() {
    const mic = document.getElementById('mic');
    if (mic && mic.classList.contains('rec')) return true;
    try { return typeof rec !== 'undefined' && !!rec; }
    catch (_) { return false; }
  }

  function setTransform(card, x, opacity) {
    card.style.transform = `translate3d(${x}px, 0, 0)`;
    card.style.opacity = String(opacity);
  }

  function cleanCard(card) {
    if (!card || !card.isConnected) return;
    card.style.transition = '';
    card.style.transform = '';
    card.style.opacity = '';
    card.style.willChange = '';
    card.classList.remove('swipe-incoming');
  }

  function settleCard(card) {
    card.style.transition = `transform ${settleMs}ms ${easeOut}, opacity ${settleMs}ms ease-out`;
    setTransform(card, 0, 1);
    card.style.willChange = 'transform, opacity';
    window.setTimeout(() => cleanCard(card), settleMs + 40);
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

    const nextButton = direction > 0 ? document.getElementById('nxt') : null;
    if (nextButton) return nextButton.disabled ? null : () => nextButton.click();
    return adjacentAction(direction);
  }

  function animateIncomingCard() {
    const card = appRoot.querySelector('.pcard');
    if (!card || card === lastCard) return;
    lastCard = card;
    if (!pendingIncomingDirection) return;

    const direction = pendingIncomingDirection;
    pendingIncomingDirection = 0;
    pendingIncomingToken++;
    const startX = direction > 0 ? 30 : -30;
    card.classList.add('swipe-incoming');
    card.style.transition = 'none';
    setTransform(card, startX, 0.76);
    card.style.willChange = 'transform, opacity';

    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (!card.isConnected) return;
      card.style.transition = `transform ${settleMs}ms ${easeOut}, opacity ${settleMs}ms ease-out`;
      setTransform(card, 0, 1);
    }));
    window.setTimeout(() => cleanCard(card), settleMs + 50);
  }

  const cardObserver = new MutationObserver(animateIncomingCard);
  cardObserver.observe(appRoot, {childList: true, subtree: true});

  function scheduleFrame() {
    if (animationFrame || !gesture) return;
    animationFrame = requestAnimationFrame(() => {
      animationFrame = 0;
      const current = gesture;
      if (!current || current.axis !== 'x') return;
      setTransform(current.card, current.renderX, 1 - Math.min(Math.abs(current.renderX) / 700, 0.12));
    });
  }

  function cancelGesture() {
    const current = gesture;
    gesture = null;
    if (animationFrame) cancelAnimationFrame(animationFrame);
    animationFrame = 0;
    if (current) settleCard(current.card);
  }

  document.addEventListener('touchstart', event => {
    if (event.touches.length !== 1 || isRecording()) {
      cancelGesture();
      return;
    }
    const target = event.target;
    const card = target && target.closest ? target.closest('#app .pcard') : null;
    if (!card) {
      cancelGesture();
      return;
    }

    const touch = event.touches[0];
    const now = performance.now();
    gesture = {
      card,
      target,
      startX: touch.clientX,
      startY: touch.clientY,
      startTime: now,
      lastX: touch.clientX,
      lastY: touch.clientY,
      lastTime: now,
      velocityX: 0,
      deltaX: 0,
      renderX: 0,
      axis: null
    };
    card.style.transition = 'none';
    card.style.willChange = 'transform, opacity';
    setTransform(card, 0, 1);
  }, {passive: true, capture: true});

  document.addEventListener('touchmove', event => {
    if (!gesture || event.touches.length !== 1 || isRecording()) {
      cancelGesture();
      return;
    }
    const current = gesture;
    const touch = event.touches[0];
    const now = performance.now();
    const dx = touch.clientX - current.startX;
    const dy = touch.clientY - current.startY;
    const delta = touch.clientX - current.lastX;
    const elapsed = Math.max(8, now - current.lastTime);

    if (!current.axis && (Math.abs(dx) > 7 || Math.abs(dy) > 7)) {
      current.axis = Math.abs(dx) > Math.abs(dy) * 1.15 ? 'x' : 'y';
    }
    current.velocityX = delta / elapsed;
    current.lastX = touch.clientX;
    current.lastY = touch.clientY;
    current.lastTime = now;
    current.deltaX = dx;

    if (current.axis === 'y') return;
    if (current.axis === 'x') {
      if (event.cancelable) event.preventDefault();
      current.renderX = Math.max(-160, Math.min(160, dx));
      scheduleFrame();
    }
  }, {passive: false, capture: true});

  document.addEventListener('touchend', event => {
    if (!gesture) return;
    const current = gesture;
    gesture = null;
    if (animationFrame) cancelAnimationFrame(animationFrame);
    animationFrame = 0;

    const touch = event.changedTouches[0];
    const now = performance.now();
    const finalX = touch ? touch.clientX : current.lastX;
    const finalY = touch ? touch.clientY : current.lastY;
    const dx = finalX - current.startX;
    const dy = finalY - current.startY;
    const axis = current.axis || ((Math.abs(dx) > 7 || Math.abs(dy) > 7)
      ? (Math.abs(dx) > Math.abs(dy) * 1.15 ? 'x' : 'y')
      : null);
    const deltaSinceMove = finalX - current.lastX;
    const elapsed = Math.max(8, now - current.lastTime);
    const releaseVelocity = deltaSinceMove ? deltaSinceMove / elapsed : current.velocityX;
    const averageVelocity = dx / Math.max(8, now - current.startTime);
    const velocity = Math.abs(averageVelocity) > Math.abs(releaseVelocity) ? averageVelocity : releaseVelocity;
    const flick = Math.abs(dx) >= flickDistance && Math.abs(velocity) >= flickVelocity;
    const crossedDistance = Math.abs(dx) >= threshold;
    const direction = dx < 0 ? 1 : -1;
    const action = axis === 'x' && !isRecording() && (crossedDistance || flick)
      ? navigationAction(direction)
      : null;

    if (!action) {
      settleCard(current.card);
      return;
    }

    const exitX = Math.sign(dx) * Math.max(64, Math.min(Math.abs(dx), 140));
    current.card.style.transition = `transform ${settleMs}ms ${easeOut}, opacity ${settleMs}ms ease-out`;
    setTransform(current.card, exitX, 0.78);
    current.card.style.willChange = 'transform, opacity';
    pendingIncomingDirection = direction;
    const token = ++pendingIncomingToken;
    window.setTimeout(() => {
      if (token !== pendingIncomingToken) return;
      action();
      window.setTimeout(() => {
        if (token === pendingIncomingToken) pendingIncomingDirection = 0;
      }, settleMs + 100);
    }, 95);
    suppressedClickTarget = current.target;
    suppressClickUntil = Date.now() + 320;
    window.setTimeout(() => {
      if (Date.now() >= suppressClickUntil) suppressedClickTarget = null;
    }, 340);
    window.setTimeout(() => cleanCard(current.card), settleMs + 50);
  }, {passive: true, capture: true});

  document.addEventListener('touchcancel', cancelGesture, {passive: true, capture: true});

  document.addEventListener('click', event => {
    if (!event.isTrusted || Date.now() >= suppressClickUntil || !suppressedClickTarget) return;
    const target = event.target;
    const sameTarget = target === suppressedClickTarget ||
      (target && target.contains && target.contains(suppressedClickTarget)) ||
      (suppressedClickTarget.contains && suppressedClickTarget.contains(target));
    if (sameTarget && target && target.closest && target.closest('#app .pcard')) {
      event.preventDefault();
      event.stopImmediatePropagation();
      suppressedClickTarget = null;
    }
  }, true);
})();
