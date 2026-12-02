// Menus: the phone hamburger and the Projects dropdown.
// Each toggle opens its own panel; Escape or a tap outside closes it.
(function () {
  var pairs = [];

  function wire(toggle, panel) {
    if (!toggle || !panel) return;
    function setOpen(open) {
      toggle.setAttribute('aria-expanded', String(open));
      panel.classList.toggle('is-open', open);
    }
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    pairs.push({ toggle: toggle, panel: panel, setOpen: setOpen });
  }

  wire(document.querySelector('.menu-toggle'), document.getElementById('site-nav'));
  wire(document.querySelector('.submenu-toggle'), document.getElementById('projects-menu'));

  document.addEventListener('click', function (e) {
    pairs.forEach(function (p) {
      if (p.panel.classList.contains('is-open') && !p.panel.contains(e.target) && !p.toggle.contains(e.target)) {
        p.setOpen(false);
      }
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    // Close the innermost open panel first and return focus to its button.
    for (var i = pairs.length - 1; i >= 0; i--) {
      if (pairs[i].panel.classList.contains('is-open')) {
        pairs[i].setOpen(false);
        pairs[i].toggle.focus();
        break;
      }
    }
  });
})();
