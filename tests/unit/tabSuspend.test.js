// Tests for the auto-suspend rules: which idle tabs may be discarded and which are never touched. Pure logic, no Chrome APIs.
const { thresholdMsForDays, isSuspendableTab, shouldSuspendTab, selectTabsToSuspend } = require('../../tab_suspend.js');

const NOW = 1765400000000;
const THREE_DAYS = 3 * 24 * 60 * 60 * 1000;
const IDLE_TAB = { id: 1, url: 'https://example.com/page', title: 'Example', active: false, pinned: false, audible: false, discarded: false };

describe('thresholdMsForDays', () => {
  test('converts whole days to milliseconds, at least 1 day', () => {
    expect(thresholdMsForDays(3)).toBe(THREE_DAYS);
    expect(thresholdMsForDays(1)).toBe(24 * 60 * 60 * 1000);
    expect(thresholdMsForDays(0)).toBe(24 * 60 * 60 * 1000);
    expect(thresholdMsForDays('bad')).toBe(THREE_DAYS);
  });
});

describe('isSuspendableTab', () => {
  test('a normal idle web tab is suspendable', () => {
    expect(isSuspendableTab(IDLE_TAB)).toBe(true);
  });

  test('active, pinned, audible, and discarded tabs are never suspendable', () => {
    expect(isSuspendableTab({ ...IDLE_TAB, active: true })).toBe(false);
    expect(isSuspendableTab({ ...IDLE_TAB, pinned: true })).toBe(false);
    expect(isSuspendableTab({ ...IDLE_TAB, audible: true })).toBe(false);
    expect(isSuspendableTab({ ...IDLE_TAB, discarded: true })).toBe(false);
  });

  test('non-web tabs and missing tabs are never suspendable', () => {
    expect(isSuspendableTab({ ...IDLE_TAB, url: 'chrome://extensions/' })).toBe(false);
    expect(isSuspendableTab({ ...IDLE_TAB, url: 'chrome-extension://abc/options.html' })).toBe(false);
    expect(isSuspendableTab({ ...IDLE_TAB, url: '' })).toBe(false);
    expect(isSuspendableTab(null)).toBe(false);
  });
});

describe('shouldSuspendTab', () => {
  test('suspends a tab idle longer than the threshold', () => {
    expect(shouldSuspendTab(IDLE_TAB, NOW - THREE_DAYS - 1000, NOW, THREE_DAYS)).toBe(true);
    expect(shouldSuspendTab(IDLE_TAB, NOW - THREE_DAYS, NOW, THREE_DAYS)).toBe(true);
  });

  test('keeps a recently visited tab', () => {
    expect(shouldSuspendTab(IDLE_TAB, NOW - 1000, NOW, THREE_DAYS)).toBe(false);
  });

  test('skips a tab with no recorded visit, idleness cannot be proven', () => {
    expect(shouldSuspendTab(IDLE_TAB, undefined, NOW, THREE_DAYS)).toBe(false);
    expect(shouldSuspendTab(IDLE_TAB, null, NOW, THREE_DAYS)).toBe(false);
  });

  test('never suspends a protected tab even when idle', () => {
    expect(shouldSuspendTab({ ...IDLE_TAB, pinned: true }, NOW - THREE_DAYS * 2, NOW, THREE_DAYS)).toBe(false);
    expect(shouldSuspendTab({ ...IDLE_TAB, active: true }, NOW - THREE_DAYS * 2, NOW, THREE_DAYS)).toBe(false);
  });
});

describe('selectTabsToSuspend', () => {
  test('picks only the idle suspendable tabs', () => {
    const tabs = [
      IDLE_TAB,
      { ...IDLE_TAB, id: 2, url: 'https://fresh.example.com/' },
      { ...IDLE_TAB, id: 3, url: 'https://pinned.example.com/', pinned: true },
      { ...IDLE_TAB, id: 4, url: 'chrome://extensions/' }
    ];
    const visited = {
      'https://example.com/page': NOW - THREE_DAYS - 5000,
      'https://fresh.example.com/': NOW - 60000,
      'https://pinned.example.com/': NOW - THREE_DAYS * 2
    };
    expect(selectTabsToSuspend(tabs, visited, NOW, THREE_DAYS).map((t) => t.id)).toEqual([1]);
  });

  test('returns an empty list for bad input', () => {
    expect(selectTabsToSuspend(null, {}, NOW, THREE_DAYS)).toEqual([]);
    expect(selectTabsToSuspend([], {}, NOW, THREE_DAYS)).toEqual([]);
  });
});
