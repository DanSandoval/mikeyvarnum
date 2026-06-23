/* ============================================================
   Single source of truth for the site navbar.
   Each page sets <body data-page="..."> and this script builds
   the nav and marks the matching link as the current page.
   ============================================================ */
(function () {
  const BRAND = { label: 'Mikey Varnum', href: 'index.html' };
  const LINKS = [
    { id: 'home',    label: 'Home',    href: 'index.html' },
    { id: 'design',  label: 'Design',  href: 'design.html' },
    { id: 'artwork', label: 'Artwork', href: 'artwork.html' },
    { id: 'about',   label: 'About',   href: 'about.html' },
    { id: 'contact', label: 'Contact', href: 'mailto:hello@mikeyvarnum.com', cta: true },
  ];

  function build() {
    const current = document.body.dataset.page;

    const nav = document.createElement('nav');
    nav.className = 'nav';

    const brand = document.createElement('a');
    brand.className = 'brand';
    brand.href = BRAND.href;
    brand.innerHTML = BRAND.label + '<span class="dot">.</span>';

    const wrap = document.createElement('div');
    wrap.className = 'nav-links';

    LINKS.forEach(function (l) {
      const a = document.createElement('a');
      a.href = l.href;
      a.textContent = l.label;
      if (l.cta) a.classList.add('cta');
      if (l.id === current) a.classList.add('active');  // current page stays highlighted + bold
      wrap.appendChild(a);
    });

    nav.append(brand, wrap);
    document.body.insertBefore(nav, document.body.firstChild);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})();
