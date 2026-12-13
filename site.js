// Pax Ranch — shared behaviour: header shadow, full-screen menu, scroll reveals.
(function () {
  var nav = document.getElementById('nav');
  if (nav) window.addEventListener('scroll', function () {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  });

  var mt = document.getElementById('menuToggle');
  var overlay = document.getElementById('menuOverlay');
  if (mt && overlay) {
    var openMenu = function () {
      overlay.classList.add('open');
      document.body.classList.add('menu-open');
      mt.setAttribute('aria-expanded', 'true');
      var mc = document.getElementById('menuClose');
      if (mc) mc.focus();
    };
    var closeMenu = function () {
      overlay.classList.remove('open');
      document.body.classList.remove('menu-open');
      mt.setAttribute('aria-expanded', 'false');
      mt.focus();
    };
    mt.addEventListener('click', openMenu);
    var close = document.getElementById('menuClose');
    if (close) close.addEventListener('click', closeMenu);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay.classList.contains('open')) closeMenu();
    });
    overlay.querySelectorAll('.mo-sub-toggle').forEach(function (t) {
      t.addEventListener('click', function () {
        var sub = document.getElementById(t.getAttribute('data-sub'));
        var expanded = t.getAttribute('aria-expanded') === 'true';
        t.setAttribute('aria-expanded', String(!expanded));
        if (sub) sub.hidden = expanded;
      });
    });
    // A same-page anchor (e.g. villas.html#caritas from the villas page) must close the menu.
    overlay.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        if (overlay.classList.contains('open')) {
          overlay.classList.remove('open');
          document.body.classList.remove('menu-open');
          mt.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  var reveals = document.querySelectorAll('.reveal');
  if (reveals.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) e.target.classList.add('in'); });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }
})();
