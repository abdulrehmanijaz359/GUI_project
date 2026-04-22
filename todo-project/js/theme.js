// ─────────────────────────────────────────
//  theme.js — Light / Dark mode toggle
// ─────────────────────────────────────────

let currentTheme = 'light';

/**
 * Toggle between light and dark theme.
 * Updates the data-theme attribute on <html>
 * and flips the button icon.
 */
function toggleTheme() {
  currentTheme = currentTheme === 'light' ? 'dark' : 'light';

  if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    document.getElementById('theme-btn').textContent = '🌙';
  } else {
    document.documentElement.removeAttribute('data-theme');
    document.getElementById('theme-btn').textContent = '☀';
  }
}
