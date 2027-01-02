const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', !isExpanded);
    if (isExpanded) {
      mobileMenu.hidden = true;
      document.body.style.overflow = '';
    } else {
      mobileMenu.hidden = false;
      document.body.style.overflow = 'hidden';
      const firstLink = mobileMenu.querySelector('a, summary');
      if (firstLink) firstLink.focus();
    }
  });

  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileMenu.hidden = true;
      document.body.style.overflow = '';
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1000) {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileMenu.hidden = true;
      document.body.style.overflow = '';
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileMenu.hidden = true;
      document.body.style.overflow = '';
      menuToggle.focus();
    }
  });
}

// Dropdown Services untuk desktop: buka saat hover/fokus, tetap dapat dipakai tanpa JavaScript.
const navGroup = document.querySelector('.nav-group');
const desktopHover = window.matchMedia('(min-width: 1001px) and (hover: hover) and (pointer: fine)');
if (navGroup) {
  const summary = navGroup.querySelector('summary');
  let closeTimer = null;

  const openMenu = () => {
    if (!desktopHover.matches) return;
    window.clearTimeout(closeTimer);
    navGroup.open = true;
  };
  const scheduleClose = () => {
    if (!desktopHover.matches) return;
    window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(() => {
      if (desktopHover.matches) navGroup.open = false;
    }, 150);
  };

  navGroup.addEventListener('mouseenter', openMenu);
  navGroup.addEventListener('mouseleave', scheduleClose);

  if (summary) {
    summary.addEventListener('click', (e) => {
      // Klik mouse di desktop sudah ditangani hover; klik keyboard tetap toggle native.
      if (desktopHover.matches && e.detail !== 0) {
        e.preventDefault();
        navGroup.open = true;
      }
    });
  }

  document.addEventListener('click', (e) => {
    if (!navGroup.contains(e.target)) navGroup.open = false;
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navGroup.open) {
      navGroup.open = false;
      if (summary) summary.focus();
    }
  });
  navGroup.addEventListener('focusout', (e) => {
    if (!navGroup.contains(e.relatedTarget)) navGroup.open = false;
  });

  const onModeChange = () => {
    if (!desktopHover.matches) navGroup.open = false;
  };
  if (desktopHover.addEventListener) desktopHover.addEventListener('change', onModeChange);
  else if (desktopHover.addListener) desktopHover.addListener(onModeChange);
}
