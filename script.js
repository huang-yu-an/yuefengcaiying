(function () {
  var header = document.getElementById('siteHeader');
  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('nav');

  function onScroll() {
    if (window.scrollY > 24) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function closeMenu() {
    document.body.classList.remove('menu-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', '打开菜单');
  }

  function openMenu() {
    document.body.classList.add('menu-open');
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.setAttribute('aria-label', '关闭菜单');
  }

  menuBtn.addEventListener('click', function () {
    if (document.body.classList.contains('menu-open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && document.body.classList.contains('menu-open')) {
      closeMenu();
      menuBtn.focus();
    }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 920) {
      closeMenu();
    }
  });

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealItems = document.querySelectorAll('.reveal');

  if (!reduceMotion && 'IntersectionObserver' in window) {
    document.body.classList.add('reveal-ready');

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add('is-visible');
    });
  }

  var newyear = document.getElementById('newyear');
  if (newyear && !reduceMotion) {
    var newyearSeen = false;
    try {
      newyearSeen = sessionStorage.getItem('yf-newyear-2027') === '1';
    } catch (error) {}

    var forceNewyear = /[?&]greet=1/.test(window.location.search);
    if (!newyearSeen || forceNewyear) {
      newyear.classList.add('is-active');
      try {
        sessionStorage.setItem('yf-newyear-2027', '1');
      } catch (error) {}

      var newyearCardOut = window.setTimeout(function () {
        newyear.classList.add('is-sheep-only');
      }, 3000);

      var newyearTimer = window.setTimeout(function () {
        newyear.classList.remove('is-active');
      }, 5600);

      var dismissNewyear = function () {
        window.clearTimeout(newyearCardOut);
        window.clearTimeout(newyearTimer);
        newyear.classList.remove('is-active');
      };

      newyear.addEventListener('click', dismissNewyear);
      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
          dismissNewyear();
        }
      });
    }
  }
})();
