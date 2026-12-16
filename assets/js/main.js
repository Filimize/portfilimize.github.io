/* ==========================================================================
   Honeymoon — behaviour (vanilla JS, no dependencies)
   1. header state on scroll     4. unroll long notebooks
   2. contents menu (dialog)     5. keepsake viewer (lazy iframes)
   3. slow scroll reveals        6. postcard form (Formspree, progressive)
   ========================================================================== */
(() => {
  const root = document.documentElement;
  root.classList.remove('no-js');
  root.classList.add('js');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Header gains a soft paper backdrop once you start scrolling */
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* 2. Contents menu: a native <dialog> gives focus trapping and Esc for free */
  const menu = document.getElementById('menu');
  const openers = document.querySelectorAll('[data-open-menu]');
  if (menu && typeof menu.showModal === 'function') {
    openers.forEach((btn) => btn.addEventListener('click', () => {
      menu.showModal();
      openers.forEach((b) => b.setAttribute('aria-expanded', 'true'));
    }));
    menu.addEventListener('close', () => openers.forEach((b) => b.setAttribute('aria-expanded', 'false')));
    menu.querySelectorAll('[data-close-menu]').forEach((b) => b.addEventListener('click', () => menu.close()));
    // Close after choosing a same-page chapter so the page can scroll to it
    menu.querySelectorAll('a[href*="#"]').forEach((a) => a.addEventListener('click', () => menu.close()));
    // Old links pointed at "#menu": keep them working
    if (location.hash === '#menu') menu.showModal();
  }

  /* 3. Reveal sections slowly as they drift into view */
  const reveals = document.querySelectorAll('.reveal');
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* 4. Long notebooks sit in a scrolling frame; let visitors unroll the whole reel */
  document.querySelectorAll('[data-unroll]').forEach((btn) => {
    const target = document.getElementById(btn.getAttribute('aria-controls'));
    if (!target) return;
    btn.addEventListener('click', () => {
      const open = target.classList.toggle('is-unrolled');
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Roll it back up' : 'Unroll the full reel';
    });
  });

  /* 5. Keepsake viewer: the certificate preview loads only when asked for */
  const viewer = document.getElementById('keepsake-viewer');
  if (viewer && typeof viewer.showModal === 'function') {
    const frame = viewer.querySelector('iframe');
    const title = viewer.querySelector('[data-viewer-title]');
    const external = viewer.querySelector('[data-viewer-link]');
    document.querySelectorAll('[data-keepsake]').forEach((btn) => {
      btn.hidden = false;
      btn.addEventListener('click', () => {
        const id = btn.dataset.keepsake;
        title.textContent = btn.dataset.title;
        frame.title = btn.dataset.title + ' (certificate preview)';
        frame.src = 'https://drive.google.com/file/d/' + id + '/preview';
        external.href = 'https://drive.google.com/file/d/' + id + '/view';
        viewer.showModal();
      });
    });
    viewer.querySelectorAll('[data-close-viewer]').forEach((b) => b.addEventListener('click', () => viewer.close()));
    viewer.addEventListener('click', (e) => { if (e.target === viewer) viewer.close(); });
    viewer.addEventListener('close', () => { frame.src = 'about:blank'; });
  }

  /* 6. Postcard form: sends without leaving the page; falls back to a normal post */
  document.querySelectorAll('form[data-postcard]').forEach((form) => {
    const status = form.querySelector('.form-status');
    const submit = form.querySelector('[type="submit"]');
    form.addEventListener('submit', async (e) => {
      if (!window.fetch || !window.FormData) return;
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      const label = submit.textContent;
      submit.disabled = true;
      submit.textContent = 'Sealing…';
      status.dataset.state = '';
      status.textContent = '';
      try {
        const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        status.textContent = 'Your postcard is on its way. Thank you, I’ll write back soon.';
      } catch (err) {
        status.dataset.state = 'error';
        status.textContent = 'The tide pulled it back. Please try again, or email me directly.';
      } finally {
        submit.disabled = false;
        submit.textContent = label;
      }
    });
  });

  /* Year in the footer */
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
