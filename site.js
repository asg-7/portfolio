(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const body = document.body;
  const root = body.dataset.root || './';
  const menu = document.querySelector('.menu-toggle');
  const mobile = document.querySelector('#mobile-nav');
  const closeMenu = () => {
    if (!menu || !mobile || mobile.hidden) return;
    mobile.hidden = true;
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  };
  menu?.addEventListener('click', () => {
    const opening = mobile?.hidden;
    if (!mobile) return;
    mobile.hidden = !opening;
    menu.setAttribute('aria-expanded', String(Boolean(opening)));
    if (opening) mobile.querySelector('a')?.focus();
  });
  mobile?.addEventListener('click', (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      if (new URL(event.target.href).pathname === new URL(root, location.href).pathname) sessionStorage.setItem('portfolio-skip-intro', '1');
      closeMenu();
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
  document.querySelectorAll('.primary-nav a, .site-head .brand, .site-foot .brand').forEach((link) => {
    link.addEventListener('click', () => {
      if (link instanceof HTMLAnchorElement && new URL(link.href).pathname === new URL(root, location.href).pathname) sessionStorage.setItem('portfolio-skip-intro', '1');
    });
  });

  // The entry is shown on a fresh Home entry only. Normal category navigation stays immediate.
  const intro = document.querySelector('#intro');
  document.querySelector('#invert-toggle')?.addEventListener('click', (event) => {
    const button = event.currentTarget;
    const shutter = document.querySelector('#shutter');
    const inverted = shutter?.classList.toggle('inverted') ?? false;
    button.setAttribute('aria-pressed', String(inverted));
    button.textContent = inverted ? 'RESTORE' : 'INVERT';
  });
  const isHome = location.pathname.replace(/\/$/, '').endsWith('/portfolio') || location.pathname === '/' || location.pathname.endsWith('/portfolio/');
  const skipIntro = sessionStorage.getItem('portfolio-skip-intro') === '1';
  if (intro && isHome && !skipIntro) {
    intro.classList.add('intro-active');
    document.documentElement.classList.add('has-intro');
    const shutter = intro.querySelector('#shutter');
    const picker = intro.querySelector('#picker');
    const enterPicker = intro.querySelector('.enter-picker');
    const finish = () => {
      intro.classList.add('intro-done');
      document.documentElement.classList.remove('has-intro');
      window.setTimeout(() => intro.remove(), reduceMotion ? 0 : 280);
      document.querySelector('main h1')?.focus({ preventScroll: true });
    };
    const openPicker = () => {
      shutter?.setAttribute('aria-hidden', 'true');
      picker?.classList.add('picker-open');
      picker?.removeAttribute('aria-hidden');
      const heading = picker?.querySelector('h2');
      heading?.setAttribute('tabindex', '-1');
      heading?.focus({ preventScroll: true });
    };
    intro.querySelector('.skip-intro')?.addEventListener('click', finish);
    enterPicker?.addEventListener('click', openPicker);
    intro.querySelector('.close-picker')?.addEventListener('click', () => {
      picker?.classList.remove('picker-open');
      picker?.setAttribute('aria-hidden', 'true');
      shutter?.removeAttribute('aria-hidden');
      enterPicker?.focus();
    });
    intro.querySelectorAll('.pick-card').forEach((card) => {
      card.addEventListener('click', () => {
        intro.querySelectorAll('.pick-card').forEach((item) => item.classList.remove('selected'));
        card.classList.add('selected');
      });
    });
    // Automatically move to the picker after the shutter settles; visitors can skip immediately.
    window.setTimeout(openPicker, reduceMotion ? 0 : 1200);
  } else if (intro) {
    intro.remove();
    document.documentElement.classList.remove('has-intro');
  }

  // One shared, accessible three-choice state model for all eight combinations.
  const art = document.querySelector('#look-art');
  const checks = [...document.querySelectorAll('.look-checks input[type="checkbox"]')];
  if (art && checks.length) {
    const stateText = art.querySelector('.look-state') ?? document.createElement('p');
    stateText.className = 'look-state visually-hidden';
    stateText.setAttribute('aria-live', 'polite');
    if (!stateText.isConnected) art.append(stateText);
    const labels = { impact: 'Impactful work', meaning: 'Meaningful work', diverse: 'Diverse team of talented folks' };
    const pictures = ['../assets/look-for/zero.jpg', '../assets/look-for/one.jpg', '../assets/look-for/two.jpg', '../assets/look-for/three.jpg'];
    pictures.forEach((source) => { const preload = new Image(); preload.src = source; });
    let artChangeTimer = 0;
    const update = () => {
      const selected = checks.filter((item) => item.checked).map((item) => item.value);
      const key = selected.length ? selected.join('-') : 'none';
      const image = art.querySelector('.look-painting');
      art.dataset.state = key;
      art.dataset.count = String(selected.length);
      art.setAttribute('aria-label', `${selected.length} of 3 qualities selected: ${selected.length ? selected.map((value) => labels[value]).join(', ') : 'none'}`);
      stateText.textContent = `${selected.length} of 3 qualities selected`;
      if (image instanceof HTMLImageElement && !image.getAttribute('src')?.endsWith(pictures[selected.length])) {
        window.clearTimeout(artChangeTimer);
        art.classList.add('art-changing');
        image.src = pictures[selected.length];
        image.alt = `${selected.length} of 3 qualities selected in the What I Look For illustration`;
        artChangeTimer = window.setTimeout(() => art.classList.remove('art-changing'), reduceMotion ? 0 : 220);
      }
      const banner = art.querySelector('.look-connect-banner');
      const allSelected = selected.length === 3;
      art.classList.toggle('all-selected', allSelected);
      banner?.setAttribute('aria-hidden', String(!allSelected));
      if (banner instanceof HTMLElement) banner.inert = !allSelected;
    };
    checks.forEach((item) => item.addEventListener('change', update));
    update();
  }

  // Scroll reveals never hide content if scripting or IntersectionObserver is unavailable.
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        } else {
          entry.target.classList.remove('is-visible');
        }
      });
    }, { threshold: 0.18 });
    document.querySelectorAll('.section, .project, .resume-summary article, .case-block, .pathway-card').forEach((element) => {
      element.classList.add('reveal');
      observer.observe(element);
    });
  }

  // Dialog search, when the home document includes the quick-navigation control.
  const dialog = document.querySelector('#command-dialog');
  const trigger = document.querySelector('.palette-trigger');
  const search = document.querySelector('#command-search');
  const results = document.querySelector('#command-results');
  if (dialog && trigger && search && results) {
    const choices = [
      ['Home', root], ['About', `${root}about/`], ['Resume', `${root}resume/`], ['Connect', `${root}connect/`],
      ['Projects', `${root}projects/`], ['Experience', `${root}experience/`], ['Certificates', `${root}certificates/`], ['Accomplishments', `${root}accomplishments/`],
    ];
    trigger.addEventListener('click', () => { dialog.showModal(); search.focus(); });
    dialog.querySelector('.dialog-close')?.addEventListener('click', () => dialog.close());
    const render = () => {
      const value = search.value.toLowerCase().trim();
      results.replaceChildren(...choices.filter(([label]) => label.toLowerCase().includes(value)).map(([label, href]) => {
        const link = document.createElement('a'); link.href = href; link.textContent = label; return link;
      }));
    };
    search.addEventListener('input', render); render();
    dialog.addEventListener('close', () => trigger.focus());
  }
})();
