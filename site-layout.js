/**
 * טוען הידר ופוטר משותפים לדפי האתר.
 * יש לעטוף את תוכן הדף ב-<div class="site">...</div>
 */
(function () {
  const headerHTML = `
<header class="site-header">
  <nav class="site-nav" aria-label="ניווט ראשי">
    <div class="site-nav__actions">
      <a href="dashboard.html" class="nav-btn nav-btn--peach">דשבורד</a>

      <div class="nav-btn-group">
        <a href="boys.html" class="nav-btn nav-btn--blue-dark">בנים</a>
        <a href="boy-new.html" class="nav-btn nav-btn--add nav-btn--blue-dark">+</a>
      </div>

      <div class="nav-btn-group">
        <a href="girls.html" class="nav-btn nav-btn--pink">בנות</a>
        <a href="girl-new.html" class="nav-btn nav-btn--add nav-btn--pink">+</a>
      </div>

      <div class="nav-btn-group">
        <a href="tasks.html" class="nav-btn nav-btn--yellow">משימות</a>
        <a href="tasks.html" class="nav-btn nav-btn--add nav-btn--yellow">+</a>
      </div>

      <a href="offers.html" class="nav-btn nav-btn--green">הצעות</a>

      <a href="communication.html" class="nav-btn nav-btn--blue nav-btn--notify">
        תקשורת
        <span class="nav-btn__badge" aria-hidden="true"></span>
      </a>

      <a href="archive.html" class="nav-btn nav-btn--grey">ארכיון</a>
      <a href="help.html" class="nav-btn nav-btn--purple">עזרה</a>

      <input type="search" class="site-nav__search" placeholder="תיבת חיפוש מהיר" aria-label="חיפוש מהיר" />
    </div>

    <div class="site-nav__brand">
      <h1 class="site-nav__title">לוח שדכנים</h1>
      <button type="button" class="site-nav__icon" aria-label="הגדרות">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="3"/>
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
        </svg>
      </button>
      <button type="button" class="site-nav__icon" aria-label="פרופיל">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="8" r="4"/>
          <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
        </svg>
      </button>
    </div>
  </nav>
</header>`;

  const footerHTML = `
<footer class="site-footer">
  <p class="footer-copy">כל הזכויות שמורות © 2026 Delta Systems. All rights reserved |</p>
  <a href="#" class="footer-btn">תקנון אתר</a>
</footer>`;

  function initSiteLayout() {
    const site = document.querySelector(".site");
    if (!site || site.dataset.layoutInit === "true") return;

    site.insertAdjacentHTML("afterbegin", headerHTML);
    site.insertAdjacentHTML("beforeend", footerHTML);
    site.dataset.layoutInit = "true";
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSiteLayout);
  } else {
    initSiteLayout();
  }
})();
