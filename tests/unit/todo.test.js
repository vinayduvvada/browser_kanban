/**
 * Unit tests for the todo model in todo.js.
 */
const T = require('../../todo.js');

function listWithParent(text) {
  const list = [];
  const parent = T.addTodo(list, text || 'Parent');
  return { list, parent };
}

describe('addTodo', () => {
  test('adds a trimmed todo to the start of the list', () => {
    const list = [];
    T.addTodo(list, 'first');
    const item = T.addTodo(list, '  second  ');
    expect(list[0]).toBe(item);
    expect(item.text).toBe('second');
    expect(item.done).toBe(false);
    expect(item.children).toEqual([]);
  });

  test('ignores blank text', () => {
    const list = [];
    expect(T.addTodo(list, '   ')).toBeNull();
    expect(list).toHaveLength(0);
  });

  test('truncates overly long text', () => {
    const list = [];
    const item = T.addTodo(list, 'x'.repeat(T.TODO_MAX_TEXT_LENGTH + 50));
    expect(item.text).toHaveLength(T.TODO_MAX_TEXT_LENGTH);
  });
});

describe('addChildTodo', () => {
  test('adds a child to the parent', () => {
    const { list, parent } = listWithParent();
    const res = T.addChildTodo(list, parent.id, 'child');
    expect(res.ok).toBe(true);
    expect(parent.children).toHaveLength(1);
    expect(parent.children[0].text).toBe('child');
  });

  test('allows exactly 10 children and rejects the 11th', () => {
    const { list, parent } = listWithParent();
    for (let i = 0; i < 10; i++) expect(T.addChildTodo(list, parent.id, 'c' + i).ok).toBe(true);
    const res = T.addChildTodo(list, parent.id, 'overflow');
    expect(res.ok).toBe(false);
    expect(res.error).toMatch(/10/);
    expect(parent.children).toHaveLength(10);
  });

  test('rejects unknown parent and blank text', () => {
    const { list, parent } = listWithParent();
    expect(T.addChildTodo(list, 'nope', 'x').ok).toBe(false);
    expect(T.addChildTodo(list, parent.id, '  ').ok).toBe(false);
  });

  test('adding a child to a done parent reopens it', () => {
    const { list, parent } = listWithParent();
    T.toggleTodo(list, parent.id);
    T.addChildTodo(list, parent.id, 'new');
    expect(parent.done).toBe(false);
  });
});

describe('toggleTodo', () => {
  test('toggling a parent applies to all children', () => {
    const { list, parent } = listWithParent();
    T.addChildTodo(list, parent.id, 'a');
    T.addChildTodo(list, parent.id, 'b');
    T.toggleTodo(list, parent.id);
    expect(parent.done).toBe(true);
    expect(parent.children.every(c => c.done)).toBe(true);
    T.toggleTodo(list, parent.id);
    expect(parent.children.some(c => c.done)).toBe(false);
  });

  test('parent becomes done only when all children are done', () => {
    const { list, parent } = listWithParent();
    const a = T.addChildTodo(list, parent.id, 'a').item;
    const b = T.addChildTodo(list, parent.id, 'b').item;
    T.toggleTodo(list, parent.id, a.id);
    expect(parent.done).toBe(false);
    T.toggleTodo(list, parent.id, b.id);
    expect(parent.done).toBe(true);
    T.toggleTodo(list, parent.id, a.id);
    expect(parent.done).toBe(false);
  });

  test('returns false for unknown ids', () => {
    const { list, parent } = listWithParent();
    expect(T.toggleTodo(list, 'nope')).toBe(false);
    expect(T.toggleTodo(list, parent.id, 'nope')).toBe(false);
  });
});

describe('updateTodoText', () => {
  test('updates parent and child text', () => {
    const { list, parent } = listWithParent();
    const child = T.addChildTodo(list, parent.id, 'c').item;
    expect(T.updateTodoText(list, parent.id, null, 'P2')).toBe(true);
    expect(T.updateTodoText(list, parent.id, child.id, 'C2')).toBe(true);
    expect(parent.text).toBe('P2');
    expect(child.text).toBe('C2');
  });

  test('rejects blank text', () => {
    const { list, parent } = listWithParent('keep');
    expect(T.updateTodoText(list, parent.id, null, ' ')).toBe(false);
    expect(parent.text).toBe('keep');
  });
});

describe('deleteTodo', () => {
  test('deletes a parent with its children', () => {
    const { list, parent } = listWithParent();
    T.addChildTodo(list, parent.id, 'c');
    expect(T.deleteTodo(list, parent.id)).toBe(true);
    expect(list).toHaveLength(0);
  });

  test('deletes a single child and recomputes parent done', () => {
    const { list, parent } = listWithParent();
    const a = T.addChildTodo(list, parent.id, 'a').item;
    const b = T.addChildTodo(list, parent.id, 'b').item;
    T.toggleTodo(list, parent.id, a.id);
    expect(T.deleteTodo(list, parent.id, b.id)).toBe(true);
    expect(parent.children).toHaveLength(1);
    expect(parent.done).toBe(true);
  });
});

describe('clearCompletedTodos', () => {
  test('removes done parents and done children', () => {
    const list = [];
    const p1 = T.addTodo(list, 'p1');
    const p2 = T.addTodo(list, 'p2');
    const c1 = T.addChildTodo(list, p2.id, 'c1').item;
    T.addChildTodo(list, p2.id, 'c2');
    T.toggleTodo(list, p1.id);
    T.toggleTodo(list, p2.id, c1.id);
    const result = T.clearCompletedTodos(list);
    expect(result.map(t => t.text)).toEqual(['p2']);
    expect(result[0].children.map(c => c.text)).toEqual(['c2']);
  });
});

describe('normalizeTodos', () => {
  test('returns [] for non-arrays', () => {
    expect(T.normalizeTodos(undefined)).toEqual([]);
    expect(T.normalizeTodos({})).toEqual([]);
  });

  test('drops malformed entries and caps children at 10', () => {
    const children = Array.from({ length: 12 }, (_, i) => ({ id: 'c' + i, text: 't' + i }));
    const result = T.normalizeTodos([null, { text: 'no id' }, { id: 'a', text: 'ok', children }]);
    expect(result).toHaveLength(1);
    expect(result[0].children).toHaveLength(T.TODO_MAX_CHILDREN);
    expect(result[0].done).toBe(false);
  });
});

describe('normalizeTags', () => {
  test('parses comma-separated string, strips # and dedupes case-insensitively', () => {
    expect(T.normalizeTags(' #work, Home ,work, , ##urgent')).toEqual(['work', 'Home', 'urgent']);
  });

  test('enforces tag count and length limits', () => {
    const many = Array.from({ length: 15 }, (_, i) => 't' + i);
    expect(T.normalizeTags(many)).toHaveLength(T.TODO_MAX_TAGS);
    expect(T.normalizeTags(['x'.repeat(50)])[0]).toHaveLength(T.TODO_MAX_TAG_LENGTH);
  });
});

describe('normalizeDueAt', () => {
  test('returns null for empty/invalid values and floors numbers', () => {
    expect(T.normalizeDueAt('')).toBeNull();
    expect(T.normalizeDueAt(null)).toBeNull();
    expect(T.normalizeDueAt('abc')).toBeNull();
    expect(T.normalizeDueAt(-5)).toBeNull();
    expect(T.normalizeDueAt(1000.7)).toBe(1000);
  });
});

describe('new todos have tags and dueAt fields', () => {
  test('parent and child defaults', () => {
    const { list, parent } = listWithParent();
    const child = T.addChildTodo(list, parent.id, 'c').item;
    expect(parent.tags).toEqual([]);
    expect(parent.dueAt).toBeNull();
    expect(child.tags).toEqual([]);
    expect(child.dueAt).toBeNull();
  });

  test('normalizeTodos output matches freshly-created shape', () => {
    const { list, parent } = listWithParent();
    T.addChildTodo(list, parent.id, 'c');
    expect(JSON.stringify(T.normalizeTodos(JSON.parse(JSON.stringify(list))))).toBe(JSON.stringify(list));
  });
});

describe('setTodoDetails', () => {
  test('sets text, tags and dueAt on a parent', () => {
    const { list, parent } = listWithParent();
    expect(T.setTodoDetails(list, parent.id, null, { text: 'New', tags: 'a, b', dueAt: 5000 })).toBe(true);
    expect(parent.text).toBe('New');
    expect(parent.tags).toEqual(['a', 'b']);
    expect(parent.dueAt).toBe(5000);
  });

  test('sets details on a child and can clear dueAt', () => {
    const { list, parent } = listWithParent();
    const child = T.addChildTodo(list, parent.id, 'c').item;
    T.setTodoDetails(list, parent.id, child.id, { dueAt: 100 });
    expect(child.dueAt).toBe(100);
    T.setTodoDetails(list, parent.id, child.id, { dueAt: null });
    expect(child.dueAt).toBeNull();
  });

  test('rejects blank text and unknown targets', () => {
    const { list, parent } = listWithParent('keep');
    expect(T.setTodoDetails(list, parent.id, null, { text: '  ' })).toBe(false);
    expect(parent.text).toBe('keep');
    expect(T.setTodoDetails(list, 'nope', null, { tags: 'x' })).toBe(false);
  });
});

describe('getTodoDueStatus', () => {
  const now = 1_000_000_000;
  test('classifies due states', () => {
    expect(T.getTodoDueStatus({ dueAt: null }, now)).toBe('none');
    expect(T.getTodoDueStatus({ dueAt: now - 1, done: true }, now)).toBe('done');
    expect(T.getTodoDueStatus({ dueAt: now }, now)).toBe('overdue');
    expect(T.getTodoDueStatus({ dueAt: now + 1000 }, now)).toBe('soon');
    expect(T.getTodoDueStatus({ dueAt: now + T.TODO_DUE_SOON_MS + 1 }, now)).toBe('later');
  });
});

describe('overdue notifications', () => {
  const now = 1_000_000_000;

  function buildList() {
    const list = [];
    const p = T.addTodo(list, 'parent');
    const c1 = T.addChildTodo(list, p.id, 'child overdue').item;
    const c2 = T.addChildTodo(list, p.id, 'child future').item;
    p.dueAt = now - 10;
    c1.dueAt = now - 5;
    c2.dueAt = now + 10_000;
    return { list, p, c1, c2 };
  }

  test('getOverdueTodos returns overdue parents and children only', () => {
    const { list, p, c1 } = buildList();
    const keys = T.getOverdueTodos(list, now).map(o => o.key);
    expect(keys).toEqual([p.id, p.id + ':' + c1.id]);
  });

  test('done items are not overdue', () => {
    const { list, p } = buildList();
    T.toggleTodo(list, p.id);
    expect(T.getOverdueTodos(list, now)).toHaveLength(0);
  });

  test('selectTodosToNotify skips items already notified for the same dueAt', () => {
    const { list, p, c1 } = buildList();
    const notified = { [p.id]: p.dueAt };
    const toNotify = T.selectTodosToNotify(list, notified, now);
    expect(toNotify.map(o => o.key)).toEqual([p.id + ':' + c1.id]);
    expect(toNotify[0].parentText).toBe('parent');
  });

  test('changing dueAt makes an item notifiable again', () => {
    const { list, p } = buildList();
    const notified = { [p.id]: p.dueAt };
    p.dueAt = now - 1;
    expect(T.selectTodosToNotify(list, notified, now).some(o => o.key === p.id)).toBe(true);
  });

  test('pruneTodoNotified drops stale and deleted entries', () => {
    const { list, p, c1 } = buildList();
    const notified = { [p.id]: p.dueAt, [p.id + ':' + c1.id]: 123, gone: 5 };
    expect(T.pruneTodoNotified(list, notified)).toEqual({ [p.id]: p.dueAt });
  });
});

describe('getTodoProgress', () => {
  test('counts completed children', () => {
    const { list, parent } = listWithParent();
    const a = T.addChildTodo(list, parent.id, 'a').item;
    T.addChildTodo(list, parent.id, 'b');
    T.toggleTodo(list, parent.id, a.id);
    expect(T.getTodoProgress(parent)).toEqual({ done: 1, total: 2 });
  });
});
