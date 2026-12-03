// Menu: the floating capsule grows to show the projects (Projects on laptops, Menu on phones).
// Escape or a tap outside closes it.
(function () {
  var nav = document.querySelector('.island');
  if (!nav) return;
  var toggles = nav.querySelectorAll('.i-toggle');

  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    toggles.forEach(function (t) { t.setAttribute('aria-expanded', String(open)); });
  }

  toggles.forEach(function (t) {
    t.addEventListener('click', function () { setOpen(!nav.classList.contains('is-open')); });
  });

  document.addEventListener('click', function (e) {
    if (nav.classList.contains('is-open') && !nav.contains(e.target)) setOpen(false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !nav.classList.contains('is-open')) return;
    setOpen(false);
    // Return focus to whichever toggle is visible at this screen size.
    for (var i = 0; i < toggles.length; i++) {
      if (toggles[i].offsetParent) { toggles[i].focus(); break; }
    }
  });
})();
