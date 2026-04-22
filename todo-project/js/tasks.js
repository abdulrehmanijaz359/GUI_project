// ─────────────────────────────────────────
//  tasks.js — Task data & CRUD operations
// ─────────────────────────────────────────

let tasks = [
  { id: 1, name_en: 'Do Dishes',          name_fi: 'Tiskaa astiat', status: 'completed'  },
  { id: 2, name_en: 'Take out the trash', name_fi: 'Vie roskat',    status: 'inProgress' },
  { id: 3, name_en: 'Take out the trash', name_fi: 'Vie roskat',    status: 'inProgress' },
  { id: 4, name_en: 'Take out the trash', name_fi: 'Vie roskat',    status: 'inProgress' },
  { id: 5, name_en: 'Take out the trash', name_fi: 'Vie roskat',    status: 'inProgress' },
  { id: 6, name_en: 'Take out the trash', name_fi: 'Vie roskat',    status: 'inProgress' },
];

let nextId = 7;

/**
 * Add a new task (always starts as In Progress).
 * @param {string} nameValue - The raw text the user typed.
 */
function addTask(nameValue) {
  const trimmed = nameValue.trim();
  if (!trimmed) return false;

  tasks.push({
    id:      nextId++,
    name_en: trimmed,
    name_fi: trimmed,   // user input stored as-is for both languages
    status:  'inProgress',
  });
  return true;
}

/**
 * Remove a task by its id.
 * @param {number} id
 */
function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
}

/**
 * Get the localised task name.
 * @param {object} task
 * @param {string} lang - 'en' | 'fi'
 * @returns {string}
 */
function getTaskName(task, lang) {
  return lang === 'fi' ? task.name_fi : task.name_en;
}
