// ── Todo Model (pure helpers, shared by dashboard.js and unit tests) ──
var TODO_MAX_CHILDREN = 10;
var TODO_MAX_TEXT_LENGTH = 500;
var TODO_MAX_TAGS = 10;
var TODO_MAX_TAG_LENGTH = 30;
var TODO_DUE_SOON_MS = 24 * 60 * 60 * 1000;

/**
 * Generates a short unique id for a todo item.
 * @returns {string}
 */
function generateTodoId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

/**
 * Trims and length-limits todo text.
 * @param {string} text
 * @returns {string}
 */
function sanitizeTodoText(text) {
  return String(text == null ? '' : text).trim().slice(0, TODO_MAX_TEXT_LENGTH);
}

/**
 * Normalizes tags from an array or comma-separated string: trims, strips leading '#',
 * removes case-insensitive duplicates and enforces count/length limits.
 * @param {string|Array<string>} raw
 * @returns {Array<string>}
 */
function normalizeTags(raw) {
  var parts = Array.isArray(raw) ? raw : String(raw == null ? '' : raw).split(',');
  var seen = {};
  var out = [];
  parts.forEach(function (p) {
    var tag = String(p == null ? '' : p).trim().replace(/^#+/, '').trim().slice(0, TODO_MAX_TAG_LENGTH);
    var key = tag.toLowerCase();
    if (!tag || seen[key] || out.length >= TODO_MAX_TAGS) return;
    seen[key] = true;
    out.push(tag);
  });
  return out;
}

/**
 * Normalizes a due timestamp; returns null for empty/invalid values.
 * @param {*} value
 * @returns {number|null}
 */
function normalizeDueAt(value) {
  if (value === null || value === undefined || value === '') return null;
  var n = Number(value);
  return isFinite(n) && n > 0 ? Math.floor(n) : null;
}

/**
 * Creates a new todo item.
 * @param {string} text
 * @returns {{id: string, text: string, done: boolean, createdAt: number, tags: Array<string>, dueAt: (number|null), children: Array}}
 */
function createTodo(text) {
  return { id: generateTodoId(), text: sanitizeTodoText(text), done: false, createdAt: Date.now(), tags: [], dueAt: null, children: [] };
}

/**
 * Creates a new child todo.
 * @param {string} text
 * @returns {{id: string, text: string, done: boolean, tags: Array<string>, dueAt: (number|null)}}
 */
function createChildTodo(text) {
  return { id: generateTodoId(), text: sanitizeTodoText(text), done: false, tags: [], dueAt: null };
}

/**
 * Coerces stored data into a valid todo list (drops malformed entries, enforces child limit).
 * @param {*} raw
 * @returns {Array}
 */
function normalizeTodos(raw) {
  if (!Array.isArray(raw)) return [];
  return raw.filter(function (t) { return t && typeof t.text === 'string' && t.id; }).map(function (t) {
    var children = Array.isArray(t.children) ? t.children : [];
    return {
      id: String(t.id),
      text: t.text,
      done: !!t.done,
      createdAt: t.createdAt || 0,
      tags: normalizeTags(t.tags || []),
      dueAt: normalizeDueAt(t.dueAt),
      children: children
        .filter(function (c) { return c && typeof c.text === 'string' && c.id; })
        .slice(0, TODO_MAX_CHILDREN)
        .map(function (c) {
          return { id: String(c.id), text: c.text, done: !!c.done, tags: normalizeTags(c.tags || []), dueAt: normalizeDueAt(c.dueAt) };
        })
    };
  });
}

/**
 * Finds a top-level todo by id.
 * @param {Array} list
 * @param {string} id
 * @returns {Object|null}
 */
function findTodo(list, id) {
  for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
  return null;
}

/**
 * Adds a top-level todo to the start of the list.
 * @param {Array} list
 * @param {string} text
 * @returns {Object|null} The created todo, or null if text is empty.
 */
function addTodo(list, text) {
  var clean = sanitizeTodoText(text);
  if (!clean) return null;
  var item = createTodo(clean);
  list.unshift(item);
  return item;
}

/**
 * Adds a child todo to a parent (max TODO_MAX_CHILDREN).
 * @param {Array} list
 * @param {string} parentId
 * @param {string} text
 * @returns {{ok: boolean, item?: Object, error?: string}}
 */
function addChildTodo(list, parentId, text) {
  var parent = findTodo(list, parentId);
  if (!parent) return { ok: false, error: 'Todo not found.' };
  var clean = sanitizeTodoText(text);
  if (!clean) return { ok: false, error: 'Text is required.' };
  if (parent.children.length >= TODO_MAX_CHILDREN) {
    return { ok: false, error: 'A todo can have at most ' + TODO_MAX_CHILDREN + ' sub-todos.' };
  }
  var child = createChildTodo(clean);
  parent.children.push(child);
  parent.done = false;
  return { ok: true, item: child };
}

/**
 * Toggles a todo or child todo. Toggling a parent applies to all children;
 * toggling a child marks the parent done only when all children are done.
 * @param {Array} list
 * @param {string} id
 * @param {string} [childId]
 * @returns {boolean} True if something changed.
 */
function toggleTodo(list, id, childId) {
  var parent = findTodo(list, id);
  if (!parent) return false;
  if (childId) {
    var child = parent.children.find(function (c) { return c.id === childId; });
    if (!child) return false;
    child.done = !child.done;
    parent.done = parent.children.length > 0 && parent.children.every(function (c) { return c.done; });
    return true;
  }
  parent.done = !parent.done;
  parent.children.forEach(function (c) { c.done = parent.done; });
  return true;
}

/**
 * Updates the text of a todo or child todo.
 * @param {Array} list
 * @param {string} id
 * @param {string|null} childId
 * @param {string} text
 * @returns {boolean} True if updated.
 */
function updateTodoText(list, id, childId, text) {
  var clean = sanitizeTodoText(text);
  if (!clean) return false;
  var parent = findTodo(list, id);
  if (!parent) return false;
  var target = childId ? parent.children.find(function (c) { return c.id === childId; }) : parent;
  if (!target) return false;
  target.text = clean;
  return true;
}

/**
 * Deletes a todo (with its children) or a single child todo.
 * @param {Array} list
 * @param {string} id
 * @param {string} [childId]
 * @returns {boolean} True if deleted.
 */
function deleteTodo(list, id, childId) {
  var idx = list.findIndex(function (t) { return t.id === id; });
  if (idx === -1) return false;
  if (!childId) { list.splice(idx, 1); return true; }
  var parent = list[idx];
  var cIdx = parent.children.findIndex(function (c) { return c.id === childId; });
  if (cIdx === -1) return false;
  parent.children.splice(cIdx, 1);
  if (parent.children.length) parent.done = parent.children.every(function (c) { return c.done; });
  return true;
}

/**
 * Removes completed top-level todos and completed children of remaining todos.
 * @param {Array} list
 * @returns {Array} New list.
 */
function clearCompletedTodos(list) {
  return list.filter(function (t) { return !t.done; }).map(function (t) {
    t.children = t.children.filter(function (c) { return !c.done; });
    return t;
  });
}

/**
 * Finds a todo or child todo.
 * @param {Array} list
 * @param {string} id
 * @param {string|null} [childId]
 * @returns {Object|null}
 */
function findTodoTarget(list, id, childId) {
  var parent = findTodo(list, id);
  if (!parent || !childId) return parent;
  return parent.children.find(function (c) { return c.id === childId; }) || null;
}

/**
 * Updates text (optional), tags and due date of a todo or child todo.
 * @param {Array} list
 * @param {string} id
 * @param {string|null} childId
 * @param {{text?: string, tags?: (string|Array<string>), dueAt?: (number|null)}} details
 * @returns {boolean} True if updated.
 */
function setTodoDetails(list, id, childId, details) {
  var target = findTodoTarget(list, id, childId);
  if (!target || !details) return false;
  if (details.text !== undefined) {
    var clean = sanitizeTodoText(details.text);
    if (!clean) return false;
    target.text = clean;
  }
  if (details.tags !== undefined) target.tags = normalizeTags(details.tags);
  if (details.dueAt !== undefined) target.dueAt = normalizeDueAt(details.dueAt);
  return true;
}

/**
 * Returns the due status of a todo item.
 * @param {Object} item
 * @param {number} now
 * @returns {'none'|'done'|'overdue'|'soon'|'later'}
 */
function getTodoDueStatus(item, now) {
  if (!item || !item.dueAt) return 'none';
  if (item.done) return 'done';
  if (item.dueAt <= now) return 'overdue';
  if (item.dueAt - now <= TODO_DUE_SOON_MS) return 'soon';
  return 'later';
}

/**
 * Builds a stable key for a todo/child todo (used to track notifications).
 * @param {string} id
 * @param {string|null} [childId]
 * @returns {string}
 */
function getTodoKey(id, childId) {
  return childId ? id + ':' + childId : id;
}

/**
 * Lists all overdue, not-done todos and child todos.
 * @param {Array} list
 * @param {number} now
 * @returns {Array<{key: string, id: string, childId: (string|null), text: string, parentText: (string|null), dueAt: number}>}
 */
function getOverdueTodos(list, now) {
  var out = [];
  list.forEach(function (t) {
    if (getTodoDueStatus(t, now) === 'overdue') {
      out.push({ key: getTodoKey(t.id), id: t.id, childId: null, text: t.text, parentText: null, dueAt: t.dueAt });
    }
    (t.children || []).forEach(function (c) {
      if (getTodoDueStatus(c, now) === 'overdue') {
        out.push({ key: getTodoKey(t.id, c.id), id: t.id, childId: c.id, text: c.text, parentText: t.text, dueAt: c.dueAt });
      }
    });
  });
  return out;
}

/**
 * Returns overdue todos that have not yet been notified for their current due time.
 * @param {Array} list
 * @param {Object<string, number>} notified Map of todo key to the dueAt it was notified for.
 * @param {number} now
 * @returns {Array}
 */
function selectTodosToNotify(list, notified, now) {
  var map = notified || {};
  return getOverdueTodos(list, now).filter(function (o) { return map[o.key] !== o.dueAt; });
}

/**
 * Drops notification records for todos that no longer exist or whose due time changed.
 * @param {Array} list
 * @param {Object<string, number>} notified
 * @returns {Object<string, number>}
 */
function pruneTodoNotified(list, notified) {
  var out = {};
  var map = notified || {};
  list.forEach(function (t) {
    var k = getTodoKey(t.id);
    if (t.dueAt && map[k] === t.dueAt) out[k] = t.dueAt;
    (t.children || []).forEach(function (c) {
      var ck = getTodoKey(t.id, c.id);
      if (c.dueAt && map[ck] === c.dueAt) out[ck] = c.dueAt;
    });
  });
  return out;
}

/**
 * Returns child completion progress for a todo.
 * @param {Object} item
 * @returns {{done: number, total: number}}
 */
function getTodoProgress(item) {
  var children = (item && item.children) || [];
  return { done: children.filter(function (c) { return c.done; }).length, total: children.length };
}

// True when a top-level todo belongs in the given status view: all, open, or done.
function todoMatchesStatusFilter(item, filter) {
  if (filter === 'open') return !item.done;
  if (filter === 'done') return !!item.done;
  return true;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    TODO_MAX_CHILDREN: TODO_MAX_CHILDREN,
    TODO_MAX_TEXT_LENGTH: TODO_MAX_TEXT_LENGTH,
    TODO_MAX_TAGS: TODO_MAX_TAGS,
    TODO_MAX_TAG_LENGTH: TODO_MAX_TAG_LENGTH,
    TODO_DUE_SOON_MS: TODO_DUE_SOON_MS,
    generateTodoId: generateTodoId,
    sanitizeTodoText: sanitizeTodoText,
    normalizeTags: normalizeTags,
    normalizeDueAt: normalizeDueAt,
    createTodo: createTodo,
    createChildTodo: createChildTodo,
    findTodoTarget: findTodoTarget,
    setTodoDetails: setTodoDetails,
    getTodoDueStatus: getTodoDueStatus,
    getTodoKey: getTodoKey,
    getOverdueTodos: getOverdueTodos,
    selectTodosToNotify: selectTodosToNotify,
    pruneTodoNotified: pruneTodoNotified,
    normalizeTodos: normalizeTodos,
    findTodo: findTodo,
    addTodo: addTodo,
    addChildTodo: addChildTodo,
    toggleTodo: toggleTodo,
    updateTodoText: updateTodoText,
    deleteTodo: deleteTodo,
    clearCompletedTodos: clearCompletedTodos,
    getTodoProgress: getTodoProgress,
    todoMatchesStatusFilter: todoMatchesStatusFilter
  };
}
