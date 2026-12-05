// Jest tests for the to-do status filter (All / Open / Done). Run: npx jest tests/unit/todoStatusFilter.test.js Pure logic only: no Chrome APIs, no DOM.
const { todoMatchesStatusFilter } = require('../../todo.js');

describe('todoMatchesStatusFilter', () => {
  const openTodo = { id: 'a', text: 'Open', done: false, children: [] };
  const doneTodo = { id: 'b', text: 'Done', done: true, children: [] };

  test('all shows both open and done todos', () => {
    expect(todoMatchesStatusFilter(openTodo, 'all')).toBe(true);
    expect(todoMatchesStatusFilter(doneTodo, 'all')).toBe(true);
  });

  test('open shows open todos and hides done ones', () => {
    expect(todoMatchesStatusFilter(openTodo, 'open')).toBe(true);
    expect(todoMatchesStatusFilter(doneTodo, 'open')).toBe(false);
  });

  test('done shows done todos and hides open ones', () => {
    expect(todoMatchesStatusFilter(doneTodo, 'done')).toBe(true);
    expect(todoMatchesStatusFilter(openTodo, 'done')).toBe(false);
  });

  test('an unknown filter value falls back to showing the todo', () => {
    expect(todoMatchesStatusFilter(openTodo, 'bogus')).toBe(true);
    expect(todoMatchesStatusFilter(doneTodo, 'bogus')).toBe(true);
  });
});
