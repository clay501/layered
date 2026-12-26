// New clients page: keeps the form in view between its pages, and opens one booking calendar at a time.
// Without JavaScript the booking buttons are plain links to the same calendars.
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Each page of the Google Form is a fresh load. After the first, bring its top back into view.
  var frame = document.getElementById('intake-frame'), loads = 0;
  if (frame) frame.addEventListener('load', function () {
    loads += 1;
    if (loads > 1 && frame.getBoundingClientRect().top < 0) frame.scrollIntoView({ behavior: 'auto', block: 'start' });
  });

  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-book]'));
  function show(id, focus) {
    buttons.forEach(function (b) {
      var on = b.getAttribute('data-book') === id;
      var panel = document.getElementById(b.getAttribute('data-book'));
      b.setAttribute('aria-expanded', on ? 'true' : 'false');
      panel.hidden = !on;
      if (!on) return;
      var cal = panel.querySelector('iframe');
      if (!cal.src) cal.src = cal.getAttribute('data-src');
      if (focus) {
        panel.querySelector('.book-panel-title').focus({ preventScroll: true });
        panel.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      }
    });
  }
  buttons.forEach(function (b) {
    b.setAttribute('role', 'button');
    b.setAttribute('aria-controls', b.getAttribute('data-book'));
    b.setAttribute('aria-expanded', 'false');
    b.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      show(b.getAttribute('aria-expanded') === 'true' ? '' : b.getAttribute('data-book'), true);
    });
    b.addEventListener('keydown', function (e) { if (e.key === ' ') { e.preventDefault(); b.click(); } });
  });
})();
