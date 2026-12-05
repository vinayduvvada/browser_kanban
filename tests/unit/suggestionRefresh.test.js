/**
 * Static check: the group-suggestion chip must stay fresh when tabs change.
 * Suggestions used to be recomputed only when the board re-rendered, so a
 * chip never appeared for tabs opened after the dashboard loaded, and the
 * refresh button reloaded only the tab list. These checks guard the two
 * fixes: live tab listeners, and suggestion refreshes on every manual
 * tab refresh.
 */
const fs = require('fs');
const path = require('path');

const SRC = fs.readFileSync(path.join(__dirname, '..', '..', 'dashboard.js'), 'utf8');

describe('suggestion chip stays fresh when tabs change', () => {
  test('dashboard listens for tabs opening, closing and navigating', () => {
    expect(SRC.includes('chrome.tabs.onCreated.addListener')).toBe(true);
    expect(SRC.includes('chrome.tabs.onRemoved.addListener')).toBe(true);
    expect(SRC.includes('chrome.tabs.onUpdated.addListener')).toBe(true);
  });

  test('tab refreshes re-render suggestions as well as the tab list', () => {
    // Count renderSuggestedGroups() calls, ignoring the function definition.
    const body = SRC.replace('function renderSuggestedGroups() {', '');
    const calls = (body.match(/renderSuggestedGroups\(\)/g) || []).length;
    expect(calls).toBeGreaterThan(4);
  });
});
