// Jest tests for the Quick Switcher fuzzy tab search. Run: npx jest tests/unit/tabSearch.test.js Pure logic only: no Chrome APIs, no DOM.
const { fuzzyScore, searchTabs } = require('../../tab_search.js');

const TABS = [
  { id: 1, title: 'GitHub - Pull Requests', url: 'https://github.com/pulls', windowId: 1 },
  { id: 2, title: 'React Documentation', url: 'https://react.dev/learn', windowId: 1 },
  { id: 3, title: 'Something Else', url: 'https://example.com/react-hooks', windowId: 2 },
  { id: 4, title: 'GitHub Issues', url: 'https://github.com/issues', windowId: 1 },
  { id: 5, title: 'Stack Overflow - React', url: 'https://stackoverflow.com/questions/1', windowId: 2 },
  { id: 6, title: 'YouTube', url: 'https://www.youtube.com/watch?v=x', windowId: 1 },
  { id: 7, title: 'News', url: 'https://news.ycombinator.com/item?id=1', windowId: 1 },
  { id: 8, title: 'Docs', url: 'https://docs.google.com/document/d/1', windowId: 1 },
  { id: 9, title: 'Mail', url: 'https://mail.google.com/mail/u/0/', windowId: 1 },
  { id: 10, title: 'Calendar', url: 'https://calendar.google.com/', windowId: 1 }
];

describe('searchTabs', () => {
  test('empty query returns the first N tabs in given order (default limit 8)', () => {
    const results = searchTabs('', TABS);
    expect(results).toHaveLength(8);
    expect(results.map((t) => t.id)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });

  test('blank query behaves like an empty query', () => {
    expect(searchTabs('   ', TABS).map((t) => t.id)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });

  test('multi-token query requires ALL tokens to match (AND)', () => {
    // Only tab 1 has both "github" and "pull" in title/url.
    const results = searchTabs('github pull', TABS);
    expect(results.map((t) => t.id)).toEqual([1]);
    // "github issues" matches tab 4 only, not tab 1.
    expect(searchTabs('github issues', TABS).map((t) => t.id)).toEqual([4]);
  });

  test('title match ranks above URL-only match', () => {
    // "react" is in the title of tabs 2 and 5, but only in the URL of tab 3.
    const results = searchTabs('react', TABS);
    expect(results.map((t) => t.id)).toEqual([2, 5, 3]);
  });

  test('no match returns an empty array', () => {
    expect(searchTabs('zzz-no-such-tab', TABS)).toEqual([]);
    expect(searchTabs('github zzz', TABS)).toEqual([]);
  });

  test('limit is respected', () => {
    const results = searchTabs('github', TABS, 1);
    expect(results).toHaveLength(1);
    expect(searchTabs('', TABS, 2).map((t) => t.id)).toEqual([1, 2]);
  });

  test('matching is case-insensitive', () => {
    expect(searchTabs('GITHUB', TABS).map((t) => t.id)).toEqual([1, 4]);
    expect(searchTabs('ReAcT', TABS).map((t) => t.id)).toEqual([2, 5, 3]);
  });

  test('empty tab list returns an empty array', () => {
    expect(searchTabs('github', [])).toEqual([]);
    expect(searchTabs('', [])).toEqual([]);
  });
});

describe('fuzzyScore', () => {
  test('exact title match scores highest', () => {
    const exact = fuzzyScore('youtube', { title: 'YouTube', url: 'https://www.youtube.com/' });
    const partial = fuzzyScore('youtube', { title: 'YouTube - Home', url: 'https://www.youtube.com/' });
    expect(exact).toBeGreaterThan(partial);
    expect(exact).toBeGreaterThan(0);
  });

  test('word-start match in the title beats a mid-word match', () => {
    const wordStart = fuzzyScore('git', { title: 'GitHub', url: 'https://example.com/' });
    const midWord = fuzzyScore('hub', { title: 'GitHub', url: 'https://example.com/' });
    expect(wordStart).toBeGreaterThan(midWord);
  });

  test('returns 0 when any token does not match', () => {
    expect(fuzzyScore('github nope', { title: 'GitHub', url: 'https://github.com/' })).toBe(0);
    expect(fuzzyScore('', { title: 'GitHub', url: 'https://github.com/' })).toBe(0);
  });
});
