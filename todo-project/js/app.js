// ─────────────────────────────────────────
//  app.js — Main entry point
//  Wires up events and renders the UI.
//  Depends on: strings.js, tasks.js,
//              theme.js, lang.js
// ─────────────────────────────────────────

/* ── Render ── */

/**
 * Re-render the entire UI using current language & task state.
 * Called on load, after language change, after add/delete task.
 */
function renderUI() {
  const s = STRINGS[currentLang];

  /* Labels */
  document.getElementById('home-label').textContent  = s.home;
  document.getElementById('lang-label').textContent  = s.langBtn;
  document.getElementById('dd-label').textContent    = s.langLabel;
  document.getElementById('task-input').placeholder  = s.placeholder;
  document.getElementById('submit-btn').textContent  = s.submit;
  document.getElementById('col-name').textContent    = s.colName;
  document.getElementById('col-status').textContent  = s.colStatus;

  /* Language option text */
  document.querySelector('#opt-en .opt-text').textContent = s.optEn;
  document.querySelector('#opt-fi .opt-text').textContent = s.optFi;

  /* Checkmarks — show tick on the active language */
  document.getElementById('check-en').textContent = currentLang === 'en' ? '✓' : '';
  document.getElementById('check-fi').textContent = currentLang === 'fi' ? '✓' : '';

  /* Task list */
  renderTaskList(s);
}

/**
 * Build and inject the task rows into #task-list.
 * @param {object} s - Current language strings object.
 */
function renderTaskList(s) {
  const list = document.getElementById('task-list');

  if (tasks.length === 0) {
    list.innerHTML = `<div class="empty-row">${s.empty}</div>`;
    return;
  }

  list.innerHTML = tasks.map(task => {
    const name       = getTaskName(task, currentLang);
    const badgeLabel = task.status === 'completed' ? s.completed : s.inProgress;

    return `
      <div class="task-row">
        <span class="task-name">${escapeHTML(name)}</span>
        <span class="badge">${badgeLabel}</span>
        <button class="delete-btn" data-id="${task.id}" title="Delete">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none"
               stroke="currentColor" stroke-width="1.8">
            <polyline points="3 4 13 4"/>
            <path d="M5 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1"/>
            <path d="M4 4l1 9a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1l1-9"/>
            <line x1="8"   y1="7"  x2="8"   y2="11"/>
            <line x1="6"   y1="7"  x2="6.2" y2="11"/>
            <line x1="10"  y1="7"  x2="9.8" y2="11"/>
          </svg>
        </button>
      </div>`;
  }).join('');

  /* Attach delete handlers */
  list.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      deleteTask(Number(this.dataset.id));
      renderUI();
    });
  });
}

/* ── Helpers ── */

/**
 * Prevent XSS when inserting user-typed content.
 * @param {string} str
 * @returns {string}
 */
function escapeHTML(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ── Event Wiring ── */

document.addEventListener('DOMContentLoaded', function () {

  /* Submit button */
  document.getElementById('submit-btn').addEventListener('click', function () {
    const input = document.getElementById('task-input');
    if (addTask(input.value)) {
      input.value = '';
      renderUI();
    }
  });

  /* Enter key in input */
  document.getElementById('task-input').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      if (addTask(this.value)) {
        this.value = '';
        renderUI();
      }
    }
  });

  /* Language button */
  document.getElementById('lang-btn').addEventListener('click', function (e) {
    e.stopPropagation();
    toggleLangDropdown();
  });

  /* Language options */
  document.getElementById('opt-en').addEventListener('click', function () { setLang('en'); });
  document.getElementById('opt-fi').addEventListener('click', function () { setLang('fi'); });

  /* Theme button */
  document.getElementById('theme-btn').addEventListener('click', toggleTheme);

  /* Initial render */
  renderUI();
});
