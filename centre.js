// Surrounded: glide the Recent Games row so the selected game ends up in the middle
// of the screen.
//
// Steam's own scroll only moves the row far enough to keep the selected game on screen,
// and CSS can't change where it scrolls to. So on the Recent Games row only, this script
// ignores Steam's scroll requests and does its own smooth scroll to the centre whenever
// a game in the row gets focus. Everything else in Steam scrolls as normal.
(() => {
  if (window.__surroundedGlide) return;
  window.__surroundedGlide = true;

  const ROW_ITEM = '[aria-label="Recent Games"] > [role="listitem"]';
  const DURATION_MS = 320;

  const nativeScrollLeft = Object.getOwnPropertyDescriptor(Element.prototype, 'scrollLeft');
  const getLeft = el => nativeScrollLeft.get.call(el);
  const setLeft = (el, v) => nativeScrollLeft.set.call(el, v);
  const tamed = new WeakSet();
  const frames = new WeakMap();

  // Stop Steam moving this row; we move it ourselves with setLeft().
  function tame(grid) {
    if (tamed.has(grid)) return;
    tamed.add(grid);
    Object.defineProperty(grid, 'scrollLeft', {
      configurable: true,
      get() { return getLeft(this); },
      set() { /* Steam's scroll request: ignored */ },
    });
    for (const name of ['scrollTo', 'scroll', 'scrollBy']) grid[name] = () => {};
  }

  function glide(grid, target) {
    cancelAnimationFrame(frames.get(grid));
    const from = getLeft(grid);
    if (Math.abs(target - from) < 1) return;
    const start = performance.now();
    const step = now => {
      const k = Math.min(1, (now - start) / DURATION_MS);
      const eased = 1 - Math.pow(1 - k, 3); // ease-out
      setLeft(grid, from + (target - from) * eased);
      if (k < 1) frames.set(grid, requestAnimationFrame(step));
    };
    frames.set(grid, requestAnimationFrame(step));
  }

  function centreOn(item) {
    const grid = item.closest('.ReactVirtualized__Grid');
    if (!grid) return;
    tame(grid);
    const padLeft = parseFloat(getComputedStyle(grid).paddingLeft) || 0;
    const card = item.querySelector('[role="link"]');
    const half = (card ? card.offsetWidth : item.offsetWidth) / 2;
    const max = grid.scrollWidth - grid.clientWidth;
    const target = padLeft + item.offsetLeft + half - grid.clientWidth / 2;
    glide(grid, Math.max(0, Math.min(max, target)));
  }

  document.addEventListener('focusin', e => {
    const item = e.target?.closest?.(ROW_ITEM);
    if (item) centreOn(item);
  }, true);

  // If a game in the row already has focus when this loads, centre it.
  const current = document.activeElement?.closest?.(ROW_ITEM);
  if (current) centreOn(current);
})();
