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
      closeMenu();
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
  const themeToggle = document.querySelector('.theme-toggle');
  const syncTheme = () => {
    if (!themeToggle) return;
    const light = document.documentElement.dataset.theme === 'light';
    themeToggle.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
    themeToggle.textContent = light ? 'Dark mode' : 'Light mode';
  };
  syncTheme();
  themeToggle?.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('portfolio-theme', theme); } catch {}
    syncTheme();
  });

  // Fade before navigating in browsers without cross-document view transitions.
  if (!reduceMotion && !('onpagereveal' in window)) {
    document.addEventListener('click', (event) => {
      const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!(link instanceof HTMLAnchorElement) || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target || link.hasAttribute('download')) return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      event.preventDefault();
      document.documentElement.classList.add('route-leaving');
      window.setTimeout(() => location.assign(url.href), 160);
    });
    window.addEventListener('pageshow', () => document.documentElement.classList.remove('route-leaving'));
  }

  // Show the introduction whenever Home loads.
  const intro = document.querySelector('#intro');
  document.querySelector('#invert-toggle')?.addEventListener('click', (event) => {
    const button = event.currentTarget;
    const shutter = document.querySelector('#shutter');
    const inverted = shutter?.classList.toggle('inverted') ?? false;
    button.setAttribute('aria-pressed', String(inverted));
    button.textContent = inverted ? 'RESTORE' : 'INVERT';
  });
  const isHome = body.dataset.route === 'home';
  if (intro && isHome) {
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

  // Reveal the same painting and open the contact menu after all choices.
  const art = document.querySelector('#look-art');
  const checks = [...document.querySelectorAll('.look-checks input[type="checkbox"]')];
  if (art && checks.length) {
    const stateText = document.querySelector('.look-state') ?? document.createElement('p');
    stateText.className = 'look-state visually-hidden';
    stateText.setAttribute('aria-live', 'polite');
    if (!stateText.isConnected) art.append(stateText);
    const update = () => {
      const selected = checks.filter((item) => item.checked).map((item) => item.value);
      const key = selected.length ? selected.join('-') : 'none';
      art.dataset.state = key;
      art.dataset.count = String(selected.length);
      art.classList.toggle('has-selection', selected.length > 0);
      const descriptions = ['Painting will appear when a quality is selected', 'A small figure appears in the painting', 'More of the woodland scene appears', 'The complete woodland painting with flowers'];
      art.setAttribute('aria-label', descriptions[selected.length]);
      stateText.textContent = `${selected.length} of 3 qualities selected`;
      const menu = document.querySelector('.look-connect-menu');
      if (menu instanceof HTMLDetailsElement) {
        const allSelected = selected.length === checks.length;
        if (allSelected && menu.hidden) {
          menu.hidden = false;
          menu.open = true;
        } else if (!allSelected) {
          menu.open = false;
          menu.hidden = true;
        }
      }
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
    document.querySelectorAll('.project, .resume-summary article, .case-block, .pathway-card').forEach((element) => {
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
