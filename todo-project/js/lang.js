// ─────────────────────────────────────────
//  lang.js — Language switching (EN / FI)
// ─────────────────────────────────────────

let currentLang = 'en';

/**
 * Open / close the language dropdown.
 */
function toggleLangDropdown() {
  document.getElementById('lang-dropdown').classList.toggle('open');
}

/**
 * Set the active language and re-render the UI.
 * @param {string} lang - 'en' | 'fi'
 */
function setLang(lang) {
  currentLang = lang;
  document.getElementById('lang-dropdown').classList.remove('open');
  renderUI();
}

/**
 * Close dropdown when clicking anywhere outside it.
 */
document.addEventListener('click', function (e) {
  if (!e.target.closest('.lang-wrap')) {
    document.getElementById('lang-dropdown').classList.remove('open');
  }
});
