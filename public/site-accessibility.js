'use strict';

const trigger = document.getElementById('hamburger-btn');
const menu = document.getElementById('mobile-nav');
const closeButton = menu?.querySelector('.mobile-nav-close');

if (trigger && menu && closeButton) {
  const closeMenu = ({ returnFocus = true } = {}) => {
    menu.classList.remove('open');
    trigger.setAttribute('aria-expanded', 'false');
    if (returnFocus) trigger.focus();
  };
  trigger.addEventListener('click', () => {
    menu.classList.add('open');
    trigger.setAttribute('aria-expanded', 'true');
    closeButton.focus();
  });
  closeButton.addEventListener('click', () => closeMenu());
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu({ returnFocus: false });
  });
  document.addEventListener('keydown', event => {
    if (!menu.classList.contains('open')) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeMenu();
    } else if (event.key === 'Tab') {
      const items = [...menu.querySelectorAll('button, a[href]')].filter(item => item.getClientRects().length);
      const first = items[0];
      const last = items.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }
  });
  const desktop = matchMedia('(min-width: 901px)');
  desktop.addEventListener('change', event => {
    if (event.matches && menu.classList.contains('open')) closeMenu({ returnFocus: false });
  });
}

const openModuleTarget = () => {
  if (!/^#m(?:[1-9]|1[0-3])$/.test(location.hash)) return;
  const item = document.getElementById(location.hash.slice(1));
  if (item instanceof HTMLDetailsElement) {
    item.open = true;
    item.scrollIntoView({ block: 'start' });
  }
};
openModuleTarget();
window.addEventListener('hashchange', openModuleTarget);

const syncScrollableTables = () => {
  document.querySelectorAll('.table-scroll').forEach(region => {
    if (region.scrollWidth > region.clientWidth + 1) {
      region.tabIndex = 0;
      region.setAttribute('role', 'region');
      region.setAttribute('aria-label', 'Scrollable reference table');
    } else {
      for (const name of ['tabindex', 'role', 'aria-label']) region.removeAttribute(name);
    }
  });
};
syncScrollableTables();
document.fonts.ready.then(syncScrollableTables);
window.addEventListener('resize', syncScrollableTables, { passive: true });
document.querySelectorAll('details.mod-accordion').forEach(item => item.addEventListener('toggle', syncScrollableTables));
