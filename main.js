/* ============================================================
   OUTSIDE AGENCY — SHARED JAVASCRIPT
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Sticky nav scroll behavior ─────────────────────────────
  const nav = document.getElementById('nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  // ── Mobile hamburger ───────────────────────────────────────
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', mobileNav.classList.contains('open'));
      hamburger.textContent = mobileNav.classList.contains('open') ? 'Close' : 'Menu';
      document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    });
  }

  // ── Scroll fade-in animations ──────────────────────────────
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

  // ── Counter animation ──────────────────────────────────────
  function animateCounter(el, target, suffix = '') {
    const start = performance.now();
    const duration = 1800;
    const isDecimal = target % 1 !== 0;
    const startVal = 0;

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = startVal + (target - startVal) * eased;

      if (isDecimal) {
        el.textContent = value.toFixed(1) + suffix;
      } else {
        el.textContent = Math.floor(value) + suffix;
      }
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const raw = el.dataset.count;
        const suffix = el.dataset.suffix || '';
        const prefix = el.dataset.prefix || '';
        const val = parseFloat(raw);

        if (prefix) {
          const prefixSpan = document.createElement('span');
          prefixSpan.className = 'counter-prefix';
          prefixSpan.textContent = prefix;
          el.textContent = '';
          el.appendChild(prefixSpan);
          const numSpan = document.createElement('span');
          numSpan.textContent = '0';
          el.appendChild(numSpan);
          if (suffix) el.appendChild(document.createTextNode(suffix));
          animateCounter(numSpan, val, '');
        } else {
          animateCounter(el, val, suffix);
        }
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

  // ── FAQ accordion ──────────────────────────────────────────
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  // ── Smart Lead Capture Popup ───────────────────────────────
  const overlay = document.getElementById('popup-overlay');
  if (overlay) {
    let converted = false;
    let reEngageTimer = null;

    // Check if converted within last 6 months (localStorage persists across sessions)
    const convertedAt = localStorage.getItem('oa-popup-converted-at');
    if (convertedAt) {
      const sixMonths = 6 * 30 * 24 * 60 * 60 * 1000;
      if (Date.now() - parseInt(convertedAt) < sixMonths) {
        converted = true;
      } else {
        // 6 months has passed — reset
        localStorage.removeItem('oa-popup-converted-at');
      }
    }

    if (converted) return; // Don't run any popup logic if converted recently

    const card = overlay.querySelector('.popup-card');
    let returnFocus = null;
    const typing = () => /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '');

    const showPopup = () => {
      if (converted) return;
      // Never interrupt someone who is filling in a form: try again shortly
      if (typing()) { reEngageTimer = setTimeout(showPopup, 5000); return; }
      returnFocus = document.activeElement;
      overlay.classList.add('visible');
      card.focus({ preventScroll: true });
      document.body.style.overflow = 'hidden';
    };

    const closePopup = () => {
      overlay.classList.remove('visible');
      document.body.style.overflow = '';
      if (returnFocus && returnFocus.focus) returnFocus.focus({ preventScroll: true });
      // Re-engage every 60 seconds until they convert
      reEngageTimer = setTimeout(() => {
        if (!converted) showPopup();
      }, 60000);
    };

    // Keyboard: Escape closes, Tab stays inside while open
    overlay.addEventListener('keydown', e => {
      if (e.key === 'Escape') { closePopup(); return; }
      if (e.key !== 'Tab') return;
      const f = [...overlay.querySelectorAll('button, input:not([type=hidden])')].filter(x => x.offsetParent);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1], at = document.activeElement;
      if (e.shiftKey && (at === first || at === card)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && at === last) { e.preventDefault(); first.focus(); }
    });

    // First appearance after 60 seconds
    setTimeout(showPopup, 60000);

    // Close button
    const closeBtn = overlay.querySelector('.popup-close');
    const skipBtn = overlay.querySelector('.btn-skip');
    if (closeBtn) closeBtn.addEventListener('click', closePopup);
    if (skipBtn) skipBtn.addEventListener('click', closePopup);
    overlay.addEventListener('click', e => {
      if (e.target === overlay) closePopup();
    });

    // On conversion — suppress for 6 months
    const popupForm = overlay.querySelector('#popup-form');
    if (popupForm) {
      popupForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        const btn = popupForm.querySelector('button[type="submit"]');
        btn.textContent = 'Sending...';
        btn.disabled = true;
        try {
          const res = await fetch(popupForm.action, {
            method: 'POST',
            body: new FormData(popupForm),
            headers: { 'Accept': 'application/json' }
          });
          if (res.ok) {
            converted = true;
            clearTimeout(reEngageTimer);
            localStorage.setItem('oa-popup-converted-at', Date.now().toString());
            popupForm.style.display = 'none';
            const successEl = overlay.querySelector('#popup-success');
            if (successEl) successEl.style.display = 'block';
            // Close after 2.5 seconds
            setTimeout(() => {
              overlay.classList.remove('visible');
              document.body.style.overflow = '';
            }, 2500);
          } else {
            btn.textContent = 'Try again';
            btn.disabled = false;
          }
        } catch {
          btn.textContent = 'Try again';
          btn.disabled = false;
        }
      });
    }
  }

  // ── Active nav link ────────────────────────────────────────
  const currentPath = window.location.pathname;
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
    if (a.getAttribute('href') === currentPath ||
        (currentPath.includes('/services') && a.getAttribute('href') === 'services.html')) {
      a.classList.add('active');
    }
  });

  // ── Smooth scroll for anchor links ────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 90;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top, behavior: calm ? 'auto' : 'smooth' });
        // Move keyboard focus too, so Tab continues from the new place
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        history.replaceState(null, '', a.getAttribute('href'));
      }
    });
  });

});

/* ── Tabs, menus and current page ─────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[role="tablist"]').forEach(list => {
    const tabs = [...list.querySelectorAll('[role="tab"]')];
    const pick = (t, focus) => {
      tabs.forEach(x => {
        const on = x === t;
        x.setAttribute('aria-selected', on);
        x.tabIndex = on ? 0 : -1;
        document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) t.focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => pick(t));
      t.addEventListener('keydown', e => {
        const go = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (go === undefined) return;
        e.preventDefault();
        pick(tabs[(go + tabs.length) % tabs.length], true);
      });
    });
    pick(tabs[0]);
  });

  const here = location.pathname.replace(/index\.html$/, '');
  document.querySelectorAll('#nav a, .mobile-nav a, .where a').forEach(a => {
    if (a.classList.contains('nav-logo') || a.hash) return;
    if (new URL(a.href).pathname.replace(/index\.html$/, '') === here) a.setAttribute('aria-current', 'page');
  });

  // Escape closes the services menu and the phone menu
  const drop = document.querySelector('.nav-dropdown'), burger = document.querySelector('.hamburger');
  if (drop) ['mouseleave', 'focusout'].forEach(n => drop.addEventListener(n, () => drop.classList.remove('shut')));
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (drop) drop.classList.add('shut');
    if (burger && burger.getAttribute('aria-expanded') === 'true') { burger.click(); burger.focus(); }
  });
});
