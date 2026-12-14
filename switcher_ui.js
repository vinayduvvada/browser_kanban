// Shared Quick Switcher panel for the sidebar and popup: the same Ctrl+K fuzzy tab search as the dashboard, wired to any page that includes the overlay markup. No storage here; tabs are read fresh on every open.
var switcherTabs = [];
var switcherResults = [];
var switcherSelected = 0;

// Labels windows by first-seen order (Window 1, Window 2, ...) so the meta line stays readable without raw window ids.
function getSwitcherWindowLabel(windowId, tabs) {
  var order = [], seen = {};
  (tabs || []).forEach(function (t) {
    if (!seen[t.windowId]) { seen[t.windowId] = true; order.push(t.windowId); }
  });
  var idx = order.indexOf(windowId);
  return idx === -1 ? '' : 'Window ' + (idx + 1);
}

// Same escaping as the dashboard helper: escapeHtml is defined in the page scripts, so this copy keeps the switcher independent of load order.
function escapeHtmlForSwitcher(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function getSwitcherDomain(url) {
  if (!url) return '';
  try { return new URL(url).hostname.replace(/^www\./, ''); } catch (_) { return ''; }
}

function openTabSwitcher() {
  var overlay = document.getElementById('quick-switcher');
  var input = document.getElementById('quick-switcher-input');
  if (!overlay || !input || typeof chrome === 'undefined' || !chrome.tabs) return;
  chrome.tabs.query({}, function (tabs) {
    switcherTabs = tabs || [];
    overlay.style.display = '';
    input.value = '';
    renderTabSwitcherList('');
    input.focus();
  });
}

function closeTabSwitcher() {
  var overlay = document.getElementById('quick-switcher');
  if (overlay) overlay.style.display = 'none';
}

function renderTabSwitcherList(query, keepSelection) {
  var list = document.getElementById('quick-switcher-list');
  if (!list) return;
  var results = (typeof searchTabs === 'function')
    ? searchTabs(query, switcherTabs, 8)
    : switcherTabs.filter(function (t) {
        var q = String(query || '').toLowerCase();
        return !q || (t.title || '').toLowerCase().indexOf(q) !== -1 || (t.url || '').toLowerCase().indexOf(q) !== -1;
      }).slice(0, 8);
  switcherResults = results;
  if (!keepSelection) switcherSelected = 0;
  if (switcherSelected >= results.length) switcherSelected = Math.max(0, results.length - 1);
  if (!switcherTabs.length) {
    list.innerHTML = '<div class="quick-switcher-empty">No open tabs</div>';
    return;
  }
  if (!results.length) {
    list.innerHTML = '<div class="quick-switcher-empty">No tabs match &ldquo;' + escapeHtmlForSwitcher(query) + '&rdquo;</div>';
    return;
  }
  list.innerHTML = results.map(function (tab, idx) {
    var domain = getSwitcherDomain(tab.url);
    var favicon = tab.favIconUrl
      ? '<img src="' + escapeHtmlForSwitcher(tab.favIconUrl) + '" alt="">'
      : '<span class="qs-favicon-fallback"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>';
    return '<div class="quick-switcher-row' + (idx === switcherSelected ? ' quick-switcher-row-selected' : '') + '" data-index="' + idx + '">' +
      favicon +
      '<div class="qs-info"><div class="qs-title">' + escapeHtmlForSwitcher(tab.title || tab.url) + '</div>' +
      '<div class="qs-meta">' + escapeHtmlForSwitcher(domain) + ' · ' + escapeHtmlForSwitcher(getSwitcherWindowLabel(tab.windowId, switcherTabs)) + '</div></div></div>';
  }).join('');
}

// Switches to the tab and focuses its window, then closes the panel.
function activateTabSwitcherTab(tab) {
  if (!tab || typeof chrome === 'undefined' || !chrome.tabs) return;
  closeTabSwitcher();
  chrome.tabs.update(tab.id, { active: true });
  if (tab.windowId != null && chrome.windows) chrome.windows.update(tab.windowId, { focused: true });
}

// Wires the panel: Ctrl+K opens it from anywhere (including filter inputs), the footer button opens it, Esc or a backdrop click closes it.
function initTabSwitcher() {
  var overlay = document.getElementById('quick-switcher');
  var input = document.getElementById('quick-switcher-input');
  var list = document.getElementById('quick-switcher-list');
  if (!overlay || !input || !list) return;
  var btn = document.getElementById('quick-switcher-btn');
  if (btn) btn.addEventListener('click', openTabSwitcher);
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) closeTabSwitcher();
  });
  input.addEventListener('input', function () { renderTabSwitcherList(input.value); });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      switcherSelected = Math.min(switcherResults.length - 1, switcherSelected + 1);
      renderTabSwitcherList(input.value, true);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      switcherSelected = Math.max(0, switcherSelected - 1);
      renderTabSwitcherList(input.value, true);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      activateTabSwitcherTab(switcherResults[switcherSelected]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeTabSwitcher();
    }
  });
  list.addEventListener('click', function (e) {
    var row = e.target.closest('.quick-switcher-row');
    if (!row) return;
    activateTabSwitcherTab(switcherResults[parseInt(row.dataset.index, 10)]);
  });
  list.addEventListener('mouseover', function (e) {
    var row = e.target.closest('.quick-switcher-row');
    if (!row) return;
    var idx = parseInt(row.dataset.index, 10);
    if (idx !== switcherSelected) {
      switcherSelected = idx;
      renderTabSwitcherList(input.value, true);
    }
  });
  // Broken favicons fall back to the globe icon instead of logging a CSP violation (no inline onerror handlers).
  list.addEventListener('error', function (e) {
    if (!e.target || e.target.tagName !== 'IMG') return;
    var fallback = document.createElement('span');
    fallback.className = 'qs-favicon-fallback';
    fallback.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>';
    e.target.replaceWith(fallback);
  }, true);
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
      e.preventDefault();
      if (overlay.style.display === 'none') openTabSwitcher(); else closeTabSwitcher();
    }
  });
}

if (typeof module !== 'undefined') {
  module.exports = { getSwitcherWindowLabel: getSwitcherWindowLabel };
}
