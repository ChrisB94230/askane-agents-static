(() => {
  const header = document.querySelector('.site-header');
  const button = document.querySelector('.mobile-menu-button');
  const panel = document.getElementById('menu-mobile');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 0);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });
  const setMenu = open => { panel.hidden = !open; button.setAttribute('aria-expanded', open); };
  button.addEventListener('click', () => setMenu(panel.hidden));
  panel.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { setMenu(false); button.focus(); } });
  document.addEventListener('click', e => { if (!panel.hidden && !header.contains(e.target)) setMenu(false); });

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-toggle]').forEach(control => {
    const target = document.querySelector(control.dataset.target);
    const invert = control.hasAttribute('data-invert');
    let playing = !reduced;
    const render = () => {
      target.classList.toggle(control.dataset.toggle, invert ? !playing : playing);
      control.textContent = playing ? '❚❚ ' + control.dataset.on : '▶ ' + control.dataset.off;
      control.setAttribute('aria-label', (playing ? 'Suspendre ' : 'Reprendre ') + control.dataset.what);
    };
    control.addEventListener('click', () => { playing = !playing; render(); });
    control.hidden = false;
    render();
  });
  document.querySelectorAll('[data-add]').forEach(b => b.addEventListener('click', () => { b.textContent = 'Ajouté (exemple) ✓'; }));

  const openTarget = () => { if (location.hash === '#tarifs') document.getElementById('tarifs')?.scrollIntoView(); };
  addEventListener('load', openTarget);
})();
