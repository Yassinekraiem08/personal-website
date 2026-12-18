(() => {
  'use strict';

  const root = document.documentElement;
  const toolbar = document.querySelector('.toolbar');
  const sections = [...document.querySelectorAll('main > section')];
  const links = [...document.querySelectorAll('nav a')];

  const themeButton = document.getElementById('theme-button');
  // Leave the full navigation row available to the section labels on phones.
  const compact = window.matchMedia('(max-width: 450px)');
  function placeThemeButton() {
    if (compact.matches) document.querySelector('.identity').after(themeButton);
    else toolbar.append(themeButton);
  }
  placeThemeButton();
  compact.addEventListener('change', placeThemeButton);

  const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
  const systemTheme = () => systemDark.matches ? 'dark' : 'light';
  const nextTheme = () => (root.dataset.theme || systemTheme()) === 'dark' ? 'light' : 'dark';

  function updateThemeLabel() {
    const label = 'Switch to ' + nextTheme() + ' mode';
    themeButton.setAttribute('aria-label', label);
    themeButton.title = label;
  }
  themeButton.addEventListener('click', () => {
    const next = nextTheme();
    // Switching back to the device appearance restores automatic changes.
    if (next === systemTheme()) delete root.dataset.theme;
    else root.dataset.theme = next;
    updateThemeLabel();
    try {
      if (root.dataset.theme) localStorage.setItem('yk.theme', next);
      else localStorage.removeItem('yk.theme');
    } catch { /* The toggle also works without storage. */ }
  });
  systemDark.addEventListener('change', updateThemeLabel);
  updateThemeLabel();

  // Native dialog keeps focus inside and handles Escape without a route change.
  const contact = document.getElementById('contact-dialog');
  const contactButton = document.getElementById('contact-button');
  contactButton.addEventListener('click', () => {
    contact.showModal();
    contact.scrollTop = 0;
  });
  document.getElementById('contact-close').addEventListener('click', () => contact.close());
  contact.addEventListener('click', event => {
    if (event.target === contact) contact.close();
  });
  contact.addEventListener('close', () => contactButton.focus({preventScroll: true}));

  // Prefer the section crossing the reading line below the sticky bar.
  // The final section can end before its heading reaches that line.
  let activeId = '';
  let queued = false;
  function updateSection() {
    queued = false;
    const line = toolbar.offsetHeight + Math.min(125, window.innerHeight * .18);
    let current = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top > line) break;
      current = section;
    }
    if (window.scrollY + window.innerHeight >= root.scrollHeight - 2) current = sections.at(-1);
    if (current.id === activeId) return;
    activeId = current.id;
    links.forEach(link => {
      if (link.hash === '#' + activeId) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  function queueUpdate() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(updateSection);
  }
  window.addEventListener('scroll', queueUpdate, {passive:true});
  window.addEventListener('resize', queueUpdate);
  window.addEventListener('pageshow', queueUpdate);
  new ResizeObserver(queueUpdate).observe(document.querySelector('main'));
  queueUpdate();

  // Keep long essays addressable without creating extra pages or a history entry per click.
  function revealHash() {
    if (location.hash === '#contact') {
      history.replaceState(null, '', location.pathname + location.search);
      if (!contact.open) contactButton.click();
      return;
    }
    if (location.hash === '#essays') {
      history.replaceState(null, '', '#writing');
      document.getElementById('writing').scrollIntoView({behavior:'instant'});
      return;
    }
    const target = document.getElementById(location.hash.slice(1));
    if (target?.matches('details')) {
      target.open = true;
      target.scrollIntoView({behavior:'instant'});
    }
  }
  window.addEventListener('hashchange', revealHash);
  revealHash();
  // Keep expanded project descriptions visible near the bottom of the viewport.
  document.querySelectorAll('.project').forEach(project => {
    project.addEventListener('toggle', () => {
      if (project.open && project.getBoundingClientRect().bottom > window.innerHeight - 20) {
        project.scrollIntoView({block:'nearest'});
      }
    });
  });
  document.querySelectorAll('.essay').forEach(essay => {
    const summary = essay.querySelector('summary');
    essay.addEventListener('toggle', () => {
      if (essay.open && location.hash !== '#' + essay.id) {
        history.replaceState(null, '', '#' + essay.id);
        essay.scrollIntoView({block:'start'});
      } else if (!essay.open && location.hash === '#' + essay.id) {
        history.replaceState(null, '', '#writing');
      }
    });
    essay.querySelector('.collapse').addEventListener('click', () => {
      essay.open = false;
      summary.focus({preventScroll: true});
      essay.scrollIntoView({behavior:'instant'});
    });
  });

  // Use New York time year-round, including daylight saving changes.
  const time = document.getElementById('clock');
  const format = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit', hour12: true
  });
  function tick() {
    const now = new Date();
    time.dateTime = now.toISOString();
    time.textContent = format.format(now);
    time.previousElementSibling.hidden = false;
    setTimeout(tick, 60010 - (now.getTime() % 60000));
  }
  tick();
})();

// Keep the existing analytics property off localhost and preview deployments.
if (['yassinekraiem.com', 'www.yassinekraiem.com', 'yassine-kraiem.com', 'www.yassine-kraiem.com'].includes(location.hostname)) {
  const measurementId = 'G-GHR3HZHWQX';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', measurementId);
  const analytics = document.createElement('script');
  analytics.async = true;
  analytics.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.append(analytics);
}
