// Static checks for Quick Switcher everywhere (sidebar + popup) and the auto-suspend setting. No Chrome APIs, no DOM: reads the shipped files as text.
const fs = require('fs');
const path = require('path');
const { getSwitcherWindowLabel } = require('../../switcher_ui.js');

const DIR = path.join(__dirname, '..', '..');
const sidebarHtml = fs.readFileSync(path.join(DIR, 'sidebar.html'), 'utf8');
const popupHtml = fs.readFileSync(path.join(DIR, 'popup.html'), 'utf8');
const sidebarJs = fs.readFileSync(path.join(DIR, 'sidebar.js'), 'utf8');
const popupJs = fs.readFileSync(path.join(DIR, 'popup.js'), 'utf8');
const switcherJs = fs.readFileSync(path.join(DIR, 'switcher_ui.js'), 'utf8');
const optionsHtml = fs.readFileSync(path.join(DIR, 'options.html'), 'utf8');
const optionsJs = fs.readFileSync(path.join(DIR, 'options.js'), 'utf8');
const backgroundJs = fs.readFileSync(path.join(DIR, 'background.js'), 'utf8');

describe('Quick Switcher in sidebar and popup', () => {
  test('both pages load the shared search engine and switcher UI', () => {
    expect(sidebarHtml).toContain('<script src="tab_search.js"></script>');
    expect(sidebarHtml).toContain('<script src="switcher_ui.js"></script>');
    expect(popupHtml).toContain('<script src="tab_search.js"></script>');
    expect(popupHtml).toContain('<script src="switcher_ui.js"></script>');
  });

  test('both pages include the switcher styles and overlay markup', () => {
    expect(sidebarHtml).toContain('switcher.css');
    expect(popupHtml).toContain('switcher.css');
    expect(sidebarHtml).toContain('id="quick-switcher"');
    expect(popupHtml).toContain('id="quick-switcher"');
    expect(sidebarHtml).toContain('id="quick-switcher-input"');
    expect(popupHtml).toContain('id="quick-switcher-input"');
    expect(sidebarHtml).toContain('id="quick-switcher-list"');
    expect(popupHtml).toContain('id="quick-switcher-list"');
  });

  test('both pages have a Quick Switcher button in the footer', () => {
    expect(sidebarHtml).toContain('id="quick-switcher-btn"');
    expect(popupHtml).toContain('id="quick-switcher-btn"');
  });

  test('the footer button matches the dashboard button label and hint chip', () => {
    expect(sidebarHtml).toContain('Quick Switch <span class="kbd">');
    expect(popupHtml).toContain('Quick Switch <span class="kbd">');
  });

  test('both page scripts initialise the switcher', () => {
    expect(sidebarJs).toContain('initTabSwitcher()');
    expect(popupJs).toContain('initTabSwitcher()');
  });

  test('the switcher opens on Ctrl+K and activates tabs with chrome.tabs', () => {
    expect(switcherJs).toContain("e.key === 'k'");
    expect(switcherJs).toContain('chrome.tabs.update');
    expect(switcherJs).toContain('chrome.windows.update');
    expect(switcherJs).toContain('searchTabs');
  });

  test('the switcher has no inline event handlers', () => {
    expect(switcherJs).not.toContain('onerror=');
    expect(sidebarHtml).not.toContain('onerror=');
    expect(popupHtml).not.toContain('onerror=');
  });
});

describe('getSwitcherWindowLabel', () => {
  const tabs = [
    { id: 1, windowId: 10 },
    { id: 2, windowId: 20 },
    { id: 3, windowId: 10 }
  ];

  test('labels windows by first-seen order', () => {
    expect(getSwitcherWindowLabel(10, tabs)).toBe('Window 1');
    expect(getSwitcherWindowLabel(20, tabs)).toBe('Window 2');
    expect(getSwitcherWindowLabel(99, tabs)).toBe('');
  });
});

describe('auto-suspend setting', () => {
  test('options page has the auto-suspend checkbox in the aging section', () => {
    expect(optionsHtml).toContain('id="autoSuspendEnabled"');
    expect(optionsHtml).toContain('Auto-suspend idle tabs');
  });

  test('options and background defaults turn auto-suspend off', () => {
    expect(optionsJs).toContain('autoSuspendEnabled: false');
    expect(backgroundJs).toContain('autoSuspendEnabled: false');
  });

  test('background runs the suspend check on its own alarm and discards tabs', () => {
    expect(backgroundJs).toContain('tab-auto-suspend');
    expect(backgroundJs).toContain('suspendIdleTabs');
    expect(backgroundJs).toContain('chrome.tabs.discard');
  });
});
