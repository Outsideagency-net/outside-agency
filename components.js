/* ============================================================
   OUTSIDE AGENCY — COMPONENTS (Nav + Footer + Popup)
   Injects shared HTML into every page
   Nav and footer are also pre-rendered into each page for SEO.
   After editing them here, run: python3 scripts/render_components.py
   ============================================================ */

(function() {
  const path = window.location.pathname;
  const inSubfolder = path.includes('/services/') || path.includes('/blog/');
  const root = inSubfolder ? '../' : '';

  // ── NAV ───────────────────────────────────────────────────
  const navHTML = `
<a class="skip" href="#main">Skip to main content</a>
<nav id="nav" aria-label="Main">
  <div class="container">
    <a href="${root}index.html" class="nav-logo">
      <img src="${root}logo-mark.png" alt="Outside Agency" class="nav-logo-img" width="240" height="242"><span aria-hidden="true">Outside Agency</span>
    </a>
    <div class="nav-links">
      <div class="nav-dropdown">
        <a href="${root}services.html">Services</a>
        <div class="dropdown-menu">
          <a href="${root}services/paid-search-management.html">Paid Search</a>
          <a href="${root}services/social-media-marketing.html">Social Media Marketing</a>
          <a href="${root}services/creative-design-agency.html">Creative Design</a>
          <a href="${root}services/content-creation-services.html">Content Creation</a>
          <a href="${root}services/programmatic-advertising.html">Programmatic Advertising</a>
          <a href="${root}services/connected-tv-advertising.html">Connected TV</a>
          <a href="${root}services/digital-out-of-home-advertising.html">Digital Out of Home</a>
          <a href="${root}services/ai-receptionist.html">AI Receptionist</a>
        </div>
      </div>
      <a href="${root}about.html">About</a>
      <a href="${root}blog.html">Blog</a>
    </div>
    <a href="tel:+19296849710" class="nav-tel">(929) 684-9710</a>
    <a href="${root}schedule.html" class="btn btn-sm nav-cta">Schedule a call</a>
    <a href="tel:+19296849710" class="btn btn-sm nav-call" aria-label="Call (929) 684-9710">Call</a>
    <button type="button" class="hamburger" aria-expanded="false" aria-controls="mobile-nav">Menu</button>
  </div>
</nav>
<nav class="mobile-nav" id="mobile-nav" aria-label="Mobile">
  <a href="${root}index.html">Home</a>
  <div class="mobile-nav-group-label">Services</div>
  <div class="mobile-nav-sub">
    <a href="${root}services/paid-search-management.html">Paid Search</a>
    <a href="${root}services/social-media-marketing.html">Social Media Marketing</a>
    <a href="${root}services/creative-design-agency.html">Creative Design</a>
    <a href="${root}services/content-creation-services.html">Content Creation</a>
    <a href="${root}services/programmatic-advertising.html">Programmatic Advertising</a>
    <a href="${root}services/connected-tv-advertising.html">Connected TV</a>
    <a href="${root}services/digital-out-of-home-advertising.html">Digital Out of Home</a>
    <a href="${root}services/ai-receptionist.html">AI Receptionist</a>
  </div>
  <a href="${root}about.html">About</a>
  <a href="${root}blog.html">Blog</a>
  <a href="${root}smart-lead-capture.html">Smart Lead Capture</a>
  <div class="mobile-cta">
    <a href="${root}schedule.html" class="btn">Schedule a call</a>
    <a href="${root}contact.html" class="btn btn-line">Request a callback</a>
  </div>
</nav>`;

  // ── POPUP ─────────────────────────────────────────────────
  const popupHTML = `
<div id="popup-overlay">
  <div class="popup-card" role="dialog" aria-modal="true" aria-labelledby="popup-title" tabindex="-1">
    <button type="button" class="popup-close" aria-label="Close">✕</button>
    <span class="popup-tag">Free Offer</span>
    <h2 id="popup-title">Before You Go —<br>Get a Free Audit.</h2>
    <p>We'll review your campaigns, identify what's wasting budget, and show you what's possible. No commitment.</p>
    <form id="popup-form" action="https://formspree.io/f/xeelbrlr" method="POST">
      <input type="hidden" name="_subject" value="Free audit request — Outside Agency popup">
      <div class="form-group" style="margin-bottom:12px;">
        <input type="text" name="name" aria-label="Your name" autocomplete="name" placeholder="Your name" required style="width:100%;padding:11px 14px;border:1.5px solid var(--gray-light);border-radius:4px;font-family:var(--font-body);font-size:0.9rem;outline:none;">
      </div>
      <div class="form-group" style="margin-bottom:16px;">
        <input type="email" name="email" aria-label="Business email" autocomplete="email" placeholder="Business email" required style="width:100%;padding:11px 14px;border:1.5px solid var(--gray-light);border-radius:4px;font-family:var(--font-body);font-size:0.9rem;outline:none;">
      </div>
      <button type="submit" class="btn btn-primary btn-lg popup-cta" style="width:100%;justify-content:center;">Claim My Free Audit</button>
    </form>
    <div id="popup-success" role="status" style="display:none;text-align:center;padding:20px 0 8px;">
      <div style="font-size:2rem;margin-bottom:8px;">✓</div>
      <p style="font-size:0.92rem;color:var(--gray-dark);">Got it! We'll reach out within one business day.</p>
    </div>
    <button type="button" class="btn-skip">No thanks, I'll pass on free money</button>
  </div>
</div>`;

  // ── FOOTER ────────────────────────────────────────────────
  const footerHTML = `
<footer>
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="${root}index.html" class="nav-logo">
          <img src="${root}logo-white.png" alt="Outside Agency home" class="footer-logo-img" width="777" height="784" loading="lazy">
        </a>
        <p>Marketing for home service companies, local businesses and eCommerce brands.</p>
        <a href="${root}schedule.html" class="btn btn-bronze btn-sm">Schedule a call</a>
      </div>
      <div class="footer-col">
        <h2>Services</h2>
        <a href="${root}services/paid-search-management.html">Paid Search</a>
        <a href="${root}services/social-media-marketing.html">Social Media Marketing</a>
        <a href="${root}services/creative-design-agency.html">Creative Design</a>
        <a href="${root}services/content-creation-services.html">Content Creation</a>
        <a href="${root}services/programmatic-advertising.html">Programmatic Advertising</a>
        <a href="${root}services/connected-tv-advertising.html">Connected TV</a>
        <a href="${root}services/digital-out-of-home-advertising.html">Digital Out of Home</a>
        <a href="${root}services/ai-receptionist.html">AI Receptionist</a>
        <a href="${root}smart-lead-capture.html">Smart Lead Capture</a>
      </div>
      <div class="footer-col">
        <h2>Company</h2>
        <a href="${root}about.html">About</a>
        <a href="${root}blog.html">Blog</a>
        <a href="${root}contact.html">Contact</a>
        <a href="${root}schedule.html">Schedule a call</a>
        <a href="${root}privacy-policy.html">Privacy policy</a>
      </div>
      <div class="footer-col">
        <h2>Contact</h2>
        <a href="mailto:marketing@outsideagency.net">marketing@outsideagency.net</a>
        <a href="tel:+19296849710">(929) 684-9710</a>
        <address>900 Fulton Street<br>Farmingdale, NY 11735</address>
        <p>Serving clients worldwide</p>
        <a href="${root}schedule.html">Book a free audit</a>
        
      </div>
    </div>
    <div class="footer-bottom">
      <p>© ${new Date().getFullYear()} Outside Agency. All rights reserved.</p>
      <div class="footer-bottom-links">
        <a href="${root}privacy-policy.html">Privacy Policy</a>
      </div>
    </div>
  </div>
</footer>`;

  // Inject into page
  const navTarget = document.getElementById('nav-placeholder');
  if (navTarget) navTarget.outerHTML = navHTML;

  const popupTarget = document.getElementById('popup-placeholder');
  if (popupTarget) popupTarget.outerHTML = popupHTML;

  const footerTarget = document.getElementById('footer-placeholder');
  if (footerTarget) footerTarget.outerHTML = footerHTML;

  // Keep the copyright year current on pre-rendered footers
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

})();
