// Jest tests for Smart Group Suggestions by domain. Run: npx jest tests/unit/groupSuggestions.test.js Pure logic only: no Chrome APIs, no DOM.
const {
  getSuggestionDomain,
  domainToGroupName,
  suggestGroupsByDomain
} = require('../../group_suggestions.js');

function tab(url, title) {
  return { url, title: title || url, favIconUrl: '' };
}

const GITHUB_TABS = [
  tab('https://github.com/a', 'Repo A'),
  tab('https://github.com/b', 'Repo B'),
  tab('https://github.com/c', 'Repo C')
];

describe('suggestGroupsByDomain', () => {
  test('groups ungrouped tabs by domain once count reaches minTabs', () => {
    const tabs = GITHUB_TABS.concat([
      tab('https://example.com/1', 'Ex 1'),
      tab('https://example.com/2', 'Ex 2')
    ]);
    const suggestions = suggestGroupsByDomain(tabs, {}, { minTabs: 3 });
    expect(suggestions).toHaveLength(1);
    expect(suggestions[0].domain).toBe('github.com');
    expect(suggestions[0].name).toBe('GitHub');
    expect(suggestions[0].count).toBe(3);
    expect(suggestions[0].tabs).toHaveLength(3);
  });

  test('tabs already in a group are excluded from the count', () => {
    // Two of the three GitHub tabs are already filed in "Work".
    const existing = { Work: [GITHUB_TABS[0], GITHUB_TABS[1]] };
    expect(suggestGroupsByDomain(GITHUB_TABS, existing, { minTabs: 3 })).toEqual([]);
    // With minTabs 1 the one remaining tab still suggests.
    const suggestions = suggestGroupsByDomain(GITHUB_TABS, existing, { minTabs: 1 });
    expect(suggestions).toHaveLength(1);
    expect(suggestions[0].tabs).toHaveLength(1);
    expect(suggestions[0].tabs[0].url).toBe('https://github.com/c');
  });

  test('dismissed domains are skipped', () => {
    const suggestions = suggestGroupsByDomain(GITHUB_TABS, {}, { minTabs: 3, dismissed: ['github.com'] });
    expect(suggestions).toEqual([]);
    // Dismissal is case-insensitive.
    const suggestions2 = suggestGroupsByDomain(GITHUB_TABS, {}, { minTabs: 3, dismissed: ['GitHub.COM'] });
    expect(suggestions2).toEqual([]);
  });

  test('an existing group named after the domain skips that domain', () => {
    const existing = { GitHub: [tab('https://github.com/old', 'Old')] };
    expect(suggestGroupsByDomain(GITHUB_TABS, existing, { minTabs: 3 })).toEqual([]);
  });

  test('sorts by count desc, then domain asc', () => {
    const tabs = [
      tab('https://b.com/1'), tab('https://b.com/2'), tab('https://b.com/3'),
      tab('https://a.com/1'), tab('https://a.com/2'), tab('https://a.com/3'),
      tab('https://c.com/1'), tab('https://c.com/2'), tab('https://c.com/3'),
      tab('https://c.com/4'), tab('https://c.com/5')
    ];
    const suggestions = suggestGroupsByDomain(tabs, {}, { minTabs: 3 });
    expect(suggestions.map((s) => s.domain)).toEqual(['c.com', 'a.com', 'b.com']);
  });

  test('limit caps the number of suggestions', () => {
    const tabs = [];
    ['a.com', 'b.com', 'c.com'].forEach((d) => {
      for (let i = 0; i < 3; i++) tabs.push(tab('https://' + d + '/' + i));
    });
    expect(suggestGroupsByDomain(tabs, {}, { minTabs: 3, limit: 2 })).toHaveLength(2);
  });

  test('chrome:// and other non-web tabs never suggest', () => {
    const tabs = [
      tab('chrome://extensions/', 'Extensions'),
      tab('chrome://extensions/', 'Extensions'),
      tab('chrome://extensions/', 'Extensions'),
      tab('chrome-extension://abc/popup.html', 'Popup'),
      tab('about:blank', 'Blank')
    ];
    expect(suggestGroupsByDomain(tabs, {}, { minTabs: 3 })).toEqual([]);
  });

  test('default options are minTabs 3 and limit 5', () => {
    expect(suggestGroupsByDomain(GITHUB_TABS, {})).toHaveLength(1);
    expect(suggestGroupsByDomain([tab('https://x.com/1'), tab('https://x.com/2')], {})).toEqual([]);
  });
});

describe('getSuggestionDomain', () => {
  test('strips www. and lowercases', () => {
    expect(getSuggestionDomain('https://WWW.GitHub.com/a')).toBe('github.com');
  });

  test('returns empty string for chrome://, chrome-extension://, about: and invalid URLs', () => {
    expect(getSuggestionDomain('chrome://extensions/')).toBe('');
    expect(getSuggestionDomain('chrome-extension://abc/popup.html')).toBe('');
    expect(getSuggestionDomain('about:blank')).toBe('');
    expect(getSuggestionDomain('not a url')).toBe('');
    expect(getSuggestionDomain('')).toBe('');
    expect(getSuggestionDomain(null)).toBe('');
  });
});

describe('domainToGroupName', () => {
  test('known domains use friendly names', () => {
    expect(domainToGroupName('github.com')).toBe('GitHub');
    expect(domainToGroupName('stackoverflow.com')).toBe('Stack Overflow');
    expect(domainToGroupName('youtube.com')).toBe('YouTube');
  });

  test('unknown domains Title-Case the first label', () => {
    expect(domainToGroupName('example.com')).toBe('Example');
    expect(domainToGroupName('news.ycombinator.com')).toBe('News');
  });
});
