/* Small, optional improvements. Every page reads fine without this file. */
(function () {
  document.documentElement.classList.add('js');

  /* Close the mobile menu after a link is picked. */
  var toggle = document.querySelector('.nav-toggle');
  if (toggle) {
    toggle.addEventListener('click', function (e) {
      if (e.target.closest('a')) toggle.removeAttribute('open');
    });
    document.addEventListener('click', function (e) {
      if (toggle.open && !toggle.contains(e.target)) toggle.removeAttribute('open');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.open) toggle.removeAttribute('open');
    });
  }

  /* Gentle reveal on scroll. */
  var items = document.querySelectorAll('.reveal');
  if (!items.length) return;
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach(function (el) { io.observe(el); });
})();
