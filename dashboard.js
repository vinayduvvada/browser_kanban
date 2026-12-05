// ── SVG Icons ─────────────────────────────────────────────────────────
var ICONS = {
  globe: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
  grip: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="5" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="19" r="1"/></svg>',
  trash: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
  x: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  xSm: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  window: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg>',
  chevron: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
  externalLink: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
  edit: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
  archive: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>',
  openAll: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg>',
  clock: '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  note: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>',
  dedup: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="13" height="13" rx="2"/><path d="M3 22v-1a2 2 0 0 1 2-2h1"/><path d="M3 13V7a2 2 0 0 1 2-2h1"/><path d="M3 6V5a2 2 0 0 1 2-2h1"/></svg>',
  colGrip: '<svg width="12" height="16" viewBox="0 0 12 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="4" cy="3" r="0.8" fill="currentColor" stroke="none"/><circle cx="8" cy="3" r="0.8" fill="currentColor" stroke="none"/><circle cx="4" cy="7" r="0.8" fill="currentColor" stroke="none"/><circle cx="8" cy="7" r="0.8" fill="currentColor" stroke="none"/><circle cx="4" cy="11" r="0.8" fill="currentColor" stroke="none"/><circle cx="8" cy="11" r="0.8" fill="currentColor" stroke="none"/></svg>',
  pin: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7"/><rect x="9" y="2" width="6" height="5" rx="1"/></svg>',
  palette: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>',
  broom: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v10M12 12C6 12 2 16 2 16s4 6 10 6 10-6 10-6-4-4-10-4z"/></svg>',
  upload: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
  download: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  plus: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>',
  calendar: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
  tag: '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>',
  check: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  help: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>'
};

function escapeHtml(str) { return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }

// ── State ─────────────────────────────────────────────────────────────
var openTabs = [], tagGroups = {}, tagGroupMeta = {}, knownTags = [], trashedGroups = [], kanbanStates = [];
var isSelectMode = false;
var tabLastVisited = {}, groupNotes = {};
var todos = [], todoEditing = null, todoAddingChildFor = null, todoRendering = false, todoTagFilter = '', todoStatusFilter = 'all';
var todoAddOptionsOpen = false;
var TODO_COLOR = '#8b5cf6';
var DEFAULT_TAG = 'Other', windowsCollapsed = false;
var TAB_LIMIT_WARN = 30;
// Domains the user dismissed in Smart Group Suggestions (persisted in chrome.storage.local under `dismissedGroupSuggestions`).
var dismissedGroupSuggestions = [];
// Quick Switcher state (current result list + highlighted row).
var quickSwitcherSelected = 0;
var quickSwitcherResults = [];
var currentSettings = {
  trashRetentionDays: 15,
  showDuplicateBadges: true,
  cardPreviewCount: 4,
  toastDurationMs: 2800,
  tabAgingEnabled: true,
  tabAgingDays: 3,
  todoColumnEnabled: true
};
var DEFAULT_STATES = [
  { id: 'backlog', name: 'Backlog', color: '#94a3b8' },
  { id: 'in_progress', name: 'In Progress', color: '#3b82f6' },
  { id: 'review', name: 'Review', color: '#f59e0b' },
  { id: 'done', name: 'Done', color: '#10b981' }
];
var GROUP_COLORS = ['#4f46e5','#3b82f6','#10b981','#f59e0b','#ef4444','#8b5cf6','#ec4899','#06b6d4','#84cc16','#f97316'];

// ── Service Worker Message Helper ────────────────────────────────────
async function sendMsg(msg, retries, delay) {
  retries = retries || 3;
  delay = delay || 300;
  for (var i = 0; i < retries; i++) {
    try {
      var resp = await chrome.runtime.sendMessage(msg);
      if (resp !== undefined && resp !== null) return resp;
    } catch (_e) {
      // Service worker not ready yet
    }
    if (i < retries - 1) await new Promise(function (r) { setTimeout(r, delay); });
  }
  return null;
}

// ── Data Loading ─────────────────────────────────────────────────────
async function loadOpenTabs() {
  var resp = await sendMsg({ type: 'GET_OPEN_TABS' });
  if (resp && resp.ok) openTabs = resp.tabs;
}

async function loadData() {
  var resp = await sendMsg({ type: 'GET_TAG_GROUPS' });
  if (resp && resp.ok) tagGroups = resp.tagGroups || {};
  if (!tagGroups[DEFAULT_TAG]) tagGroups[DEFAULT_TAG] = [];
  var metaResp = await sendMsg({ type: 'GET_TAG_GROUP_META' });
  if (metaResp && metaResp.ok) tagGroupMeta = metaResp.tagGroupMeta || {};
  var dataResp = await sendMsg({ type: 'GET_DATA' });
  var knownTagsSrc = (dataResp && dataResp.knownTags) ? dataResp.knownTags : [];
  knownTags = knownTagsSrc;
  var settings = (dataResp && dataResp.settings) ? dataResp.settings : {};
  kanbanStates = (settings.kanbanStates && settings.kanbanStates.length) ? settings.kanbanStates : DEFAULT_STATES;
  currentSettings.trashRetentionDays = settings.trashRetentionDays || 15;
  currentSettings.showDuplicateBadges = settings.showDuplicateBadges !== false;
  currentSettings.cardPreviewCount = settings.cardPreviewCount || 4;
  currentSettings.toastDurationMs = settings.toastDurationMs || 2800;
  currentSettings.tabAgingEnabled = settings.tabAgingEnabled !== false;
  currentSettings.tabAgingDays = settings.tabAgingDays || 3;
  currentSettings.todoColumnEnabled = settings.todoColumnEnabled !== false;
  // Load tab aging data
  var visitedResp = await sendMsg({ type: 'GET_TAB_LAST_VISITED' });
  if (visitedResp && visitedResp.ok) tabLastVisited = visitedResp.tabLastVisited || {};
  // Load group notes
  var notesResp = await sendMsg({ type: 'GET_GROUP_NOTES' });
  if (notesResp && notesResp.ok) groupNotes = notesResp.groupNotes || {};
  var stored = await chrome.storage.local.get({ trashedGroups: [], todos: [], dismissedGroupSuggestions: [] });
  trashedGroups = stored.trashedGroups || [];
  dismissedGroupSuggestions = stored.dismissedGroupSuggestions || [];
  todos = normalizeTodos(stored.todos);
  var now = Date.now(), cutoff = currentSettings.trashRetentionDays * 86400000, before = trashedGroups.length;
  trashedGroups = trashedGroups.filter(function (i) { return (now - i.deletedAt) < cutoff; });
  if (trashedGroups.length !== before) await chrome.storage.local.set({ trashedGroups: trashedGroups });
}

async function saveTagGroups() { await chrome.runtime.sendMessage({ type: 'SAVE_TAG_GROUPS', tagGroups: tagGroups }); }
async function saveTagGroupMeta() { await chrome.runtime.sendMessage({ type: 'SAVE_TAG_GROUP_META', tagGroupMeta: tagGroupMeta }); }
async function syncKnownTags() { var t = Object.keys(tagGroups).filter(function (n) { return n !== DEFAULT_TAG; }).sort(); knownTags = t; await chrome.storage.local.set({ knownTags: t }); }

// ── Tab Aging helpers ────────────────────────────────────────────────
function getTabAgeDays(url) {
  var lastVisit = tabLastVisited[url];
  if (!lastVisit) return -1;
  return (Date.now() - lastVisit) / 86400000;
}

function getAgeBadgeHtml(url) {
  if (!currentSettings.tabAgingEnabled) return '';
  var days = getTabAgeDays(url);
  var threshold = currentSettings.tabAgingDays;
  if (days < 0) return '';
  if (days >= threshold * 3) return '<span class="age-badge age-ancient" title="' + Math.floor(days) + ' days idle">' + ICONS.clock + Math.floor(days) + 'd</span>';
  if (days >= threshold * 2) return '<span class="age-badge age-stale" title="' + Math.floor(days) + ' days idle">' + ICONS.clock + Math.floor(days) + 'd</span>';
  if (days >= threshold) return '<span class="age-badge age-warm" title="' + Math.floor(days) + ' days idle">' + ICONS.clock + Math.floor(days) + 'd</span>';
  return '';
}

function getAgeClass(url) {
  if (!currentSettings.tabAgingEnabled) return '';
  var days = getTabAgeDays(url);
  var threshold = currentSettings.tabAgingDays;
  if (days >= threshold * 3) return ' aging-ancient';
  if (days >= threshold * 2) return ' aging-stale';
  if (days >= threshold) return ' aging-warm';
  return '';
}

// ── Simple Markdown Renderer ─────────────────────────────────────────
function renderMarkdown(text) {
  if (!text) return '';
  var html = text;

  // 1. Fenced code blocks — escape content and replace before anything else
  html = html.replace(/```([\s\S]*?)```/g, function (_, code) {
    return '<pre><code>' + escapeHtml(code.trim()) + '</code></pre>';
  });

  // 2. Inline code — escape content and replace before anything else
  html = html.replace(/`([^`]+)`/g, function (_, code) {
    return '<code>' + escapeHtml(code) + '</code>';
  });

  // 3. Links [text](url) — must run before plain-text escaping to preserve raw URL
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, function (_, linkText, url) {
    return '<a href="' + escapeHtml(url) + '" target="_blank" rel="noopener">' + escapeHtml(linkText) + '</a>';
  });

  // 4. Headers (line-start patterns, safe to match before escaping)
  html = html.replace(/^### (.+)$/gm, function (_, content) { return '<h3>' + escapeHtml(content) + '</h3>'; });
  html = html.replace(/^## (.+)$/gm, function (_, content) { return '<h2>' + escapeHtml(content) + '</h2>'; });
  html = html.replace(/^# (.+)$/gm, function (_, content) { return '<h1>' + escapeHtml(content) + '</h1>'; });

  // 5. Blockquotes (line-start)
  html = html.replace(/^> (.+)$/gm, function (_, content) { return '<blockquote>' + escapeHtml(content) + '</blockquote>'; });

  // 6. Unordered lists — only match lines that start with "- " or "* " (anchored, avoids matching inside tags)
  html = html.replace(/^[ \t]*[-*] (.+)$/gm, function (_, content) { return '<li>' + escapeHtml(content) + '</li>'; });
  html = html.replace(/(<li>[\s\S]*?<\/li>\n?)+/g, function (match) { return '<ul>' + match + '</ul>'; });

  // 7. Escape remaining plain text (runs of text outside already-converted HTML tags)
  html = html.replace(/(?:<[^>]*>)|([^<]+)/g, function (match, plainText) {
    if (plainText !== undefined) return escapeHtml(plainText);
    return match;
  });

  // 8. Bold & italic (applied after plain-text escape so * chars in content are already safe)
  html = html.replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>');
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');

  // 9. Line breaks
  html = html.replace(/\n/g, '<br>');

  // 10. Clean up extra <br> after block elements
  html = html.replace(/(<\/(h[123]|pre|blockquote|ul)>)<br>/g, '$1');

  return html;
}

function renderMarkdownSnippet(text, maxLen) {
  if (!text) return '';
  var snippet = text.length > (maxLen || 80) ? text.substring(0, maxLen || 80) + '...' : text;
  return renderMarkdown(snippet);
}

// ── Group helpers ────────────────────────────────────────────────────
function getGroupState(name) { var m = tagGroupMeta[name]; return (m && m.stateId) ? m.stateId : (kanbanStates.length ? kanbanStates[0].id : 'backlog'); }
function getGroupColor(name) {
  var m = tagGroupMeta[name];
  if (m && m.color) return m.color;
  var h = 0; for (var i = 0; i < name.length; i++) h = ((h << 5) - h) + name.charCodeAt(i);
  return GROUP_COLORS[Math.abs(h) % GROUP_COLORS.length];
}
function setGroupState(name, stateId) { if (!tagGroupMeta[name]) tagGroupMeta[name] = {}; tagGroupMeta[name].stateId = stateId; return saveTagGroupMeta(); }
function getStateName(stateId) { for (var i = 0; i < kanbanStates.length; i++) { if (kanbanStates[i].id === stateId) return kanbanStates[i].name; } return stateId; }

// ── Left Panel: Tab Tags ─────────────────────────────────────────────
function getTabTags(url) {
  var tags = [];
  for (var name in tagGroups) { for (var i = 0; i < tagGroups[name].length; i++) { if (tagGroups[name][i].url === url) { tags.push(name); break; } } }
  return tags;
}

function groupTabsByWindow(tabs) {
  var windows = {}, order = [];
  for (var i = 0; i < tabs.length; i++) { var w = tabs[i].windowId; if (!windows[w]) { windows[w] = []; order.push(w); } windows[w].push(tabs[i]); }
  return order.map(function (w, idx) { return { windowId: w, index: idx + 1, tabs: windows[w] }; });
}

function detectDuplicates(tabs) {
  var urlCount = {};
  tabs.forEach(function (t) { urlCount[t.url] = (urlCount[t.url] || 0) + 1; });
  return urlCount;
}

function renderTabItem(tab, dupMap) {
  var fav = tab.favIconUrl
    ? '<img class="tab-favicon" src="' + escapeHtml(tab.favIconUrl) + '"><span class="tab-favicon-placeholder" style="display:none">' + ICONS.globe + '</span>'
    : '<span class="tab-favicon-placeholder">' + ICONS.globe + '</span>';
  var tags = getTabTags(tab.url);
  var tagHtml = tags.map(function (t) { return '<span class="tab-tag-indicator">' + escapeHtml(t) + '</span>'; }).join(' ');
  var isDup = currentSettings.showDuplicateBadges && dupMap && dupMap[tab.url] > 1;
  var dupHtml = isDup ? '<span class="dup-badge" title="Duplicate tab">DUP</span>' : '';
  var dupClass = isDup ? ' duplicate-tab' : '';
  var ageHtml = getAgeBadgeHtml(tab.url);
  var ageClass = getAgeClass(tab.url);
  return '<div class="tab-item' + dupClass + ageClass + '" draggable="true" data-url="' + escapeHtml(tab.url) + '" data-title="' + escapeHtml(tab.title) + '" data-favicon="' + escapeHtml(tab.favIconUrl || '') + '">' +
    '<input type="checkbox" class="tab-cb" data-url="' + escapeHtml(tab.url) + '" data-title="' + escapeHtml(tab.title) + '" data-favicon="' + escapeHtml(tab.favIconUrl || '') + '">' +
    '<span class="drag-handle">' + ICONS.grip + '</span>' + fav +
    '<div class="tab-info"><div class="tab-title">' + escapeHtml(tab.title) + '</div><div class="tab-url">' + escapeHtml(tab.url) + '</div></div>' + ageHtml + dupHtml + tagHtml + '</div>';
}

// Favicon fallback: when a favicon image fails to load, hide it and show the globe placeholder next to it where one exists. Inline onerror attributes cannot be used here: the extension content security policy blocks inline event handlers, so this is registered once on document in the capture phase (img error events do not bubble).
function onFaviconError(event) {
  var img = event.target;
  if (!img || img.tagName !== 'IMG') return;
  img.style.display = 'none';
  var next = img.nextElementSibling;
  if (next && (next.classList.contains('tab-favicon-placeholder') || next.classList.contains('qs-favicon-fallback'))) {
    next.style.display = 'flex';
  }
}

function updateStats() {
  var groupCount = Object.keys(tagGroups).filter(function (n) { return n !== DEFAULT_TAG; }).length;
  var windowSet = {};
  openTabs.forEach(function (t) { windowSet[t.windowId] = true; });
  var dupMap = detectDuplicates(openTabs);
  var dupCount = 0;
  for (var url in dupMap) { if (dupMap[url] > 1) dupCount += dupMap[url] - 1; }

  document.getElementById('stat-tabs').textContent = String(openTabs.length);
  document.getElementById('stat-groups').textContent = String(groupCount);
  document.getElementById('stat-windows').textContent = String(Object.keys(windowSet).length);

  var dupsChip = document.getElementById('stat-dups-chip');
  if (currentSettings.showDuplicateBadges && dupCount > 0) {
    document.getElementById('stat-dups').textContent = String(dupCount);
    dupsChip.style.display = '';
  } else {
    dupsChip.style.display = 'none';
  }
}

function renderTabList(filterQuery) {
  var el = document.getElementById('tab-list'), countEl = document.getElementById('tab-count');
  var tabs = openTabs;
  var dupMap = detectDuplicates(openTabs);
  if (filterQuery) { var q = filterQuery.toLowerCase(); tabs = tabs.filter(function (t) { return t.title.toLowerCase().includes(q) || t.url.toLowerCase().includes(q); }); }
  countEl.textContent = String(tabs.length);
  if (!tabs.length) { el.innerHTML = '<div style="padding:32px 16px;text-align:center;color:var(--text-muted);font-size:12px;">' + (filterQuery ? 'No tabs match.' : 'No open tabs.') + '</div>'; return; }
  var wg = groupTabsByWindow(tabs);
  if (wg.length === 1) { el.innerHTML = wg[0].tabs.map(function (t) { return renderTabItem(t, dupMap); }).join(''); }
  else {
    el.innerHTML = wg.map(function (g) {
      return '<div class="window-group"><div class="window-header" data-window-id="' + g.windowId + '"><span class="window-toggle' + (windowsCollapsed ? '' : ' open') + '">' + ICONS.chevron + '</span>' + ICONS.window +
        '<span class="window-label">Window ' + g.index + '</span><span class="window-count">' + g.tabs.length + '</span>' +
        '<button class="window-add-btn" data-window-id="' + g.windowId + '" title="Add all tabs in this window to a group"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg> Group</button>' +
        '</div><div class="window-tabs"' + (windowsCollapsed ? ' style="display:none"' : '') + '>' + g.tabs.map(function (t) { return renderTabItem(t, dupMap); }).join('') + '</div></div>';
    }).join('');
    document.querySelectorAll('.window-header').forEach(function (h) {
      h.addEventListener('click', function () {
        var grp = h.closest('.window-group'), tc = grp.querySelector('.window-tabs'), tg = grp.querySelector('.window-toggle');
        var open = tg.classList.contains('open'); tg.classList.toggle('open', !open); tc.style.display = open ? 'none' : 'block';
      });
    });
    document.querySelectorAll('.window-add-btn').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var wid = parseInt(btn.dataset.windowId, 10);
        var windowTabs = openTabs.filter(function (t) { return t.windowId === wid; });
        openAddToGroupPicker(windowTabs);
      });
    });
  }
  updateStats();
  // Attach tab drag
  document.querySelectorAll('.tab-item[draggable]').forEach(function (item) {
    item.addEventListener('dragstart', function (e) {
      item.classList.add('dragging');
      e.dataTransfer.setData('application/x-tab-data', JSON.stringify({ url: item.dataset.url, title: item.dataset.title, favIconUrl: item.dataset.favicon }));
      e.dataTransfer.effectAllowed = 'copy';
    });
    item.addEventListener('dragend', function () {
      item.classList.remove('dragging');
      document.querySelectorAll('.card-drag-over').forEach(function (c) { c.classList.remove('card-drag-over'); });
      document.querySelectorAll('.drag-over-column').forEach(function (c) { c.classList.remove('drag-over-column'); });
    });
  });
}

// ── Kanban Board ─────────────────────────────────────────────────────
function isGroupPinned(name) { var m = tagGroupMeta[name]; return !!(m && m.pinned); }

function getGroupsForState(stateId) {
  var groups = Object.keys(tagGroups).filter(function (n) { return n !== DEFAULT_TAG && getGroupState(n) === stateId; });
  // Pinned groups always appear first within each column
  groups.sort(function (a, b) {
    var pa = isGroupPinned(a) ? 0 : 1;
    var pb = isGroupPinned(b) ? 0 : 1;
    return pa - pb;
  });
  return groups;
}

function getStaleTabCount(groupName) {
  if (!currentSettings.tabAgingEnabled) return 0;
  var tabs = tagGroups[groupName] || [];
  var threshold = currentSettings.tabAgingDays;
  return tabs.filter(function (t) { return getTabAgeDays(t.url) >= threshold; }).length;
}

function renderGroupCard(name) {
  var previewMax = currentSettings.cardPreviewCount || 4;
  var tabs = tagGroups[name] || [], color = getGroupColor(name), preview = tabs.slice(0, previewMax), more = tabs.length - preview.length;
  var overLimitHtml = tabs.length >= TAB_LIMIT_WARN
    ? '<div class="group-card-overlimit" title="Large group — consider splitting or archiving">⚠ ' + tabs.length + ' tabs</div>'
    : '';
  var chips = preview.map(function (t) {
    var f = t.favIconUrl ? '<img src="' + escapeHtml(t.favIconUrl) + '">' : '';
    return '<span class="group-tab-chip">' + f + escapeHtml(t.title || t.url) + '</span>';
  }).join('');
  var moreHtml = more > 0 ? '<div class="group-card-more" data-group="' + escapeHtml(name) + '">+ ' + more + ' more</div>' : '';
  var bodyHtml = tabs.length
    ? '<div class="group-card-tabs">' + chips + '</div>' + moreHtml
    : '<div style="padding:8px 12px;font-size:11px;color:var(--text-muted);font-style:italic">Drop tabs here</div>';
  var noteText = groupNotes[name] || '';
  var noteHtml = noteText
    ? '<div class="group-card-note" data-group="' + escapeHtml(name) + '">' + renderMarkdownSnippet(noteText, 100) + '</div>'
    : '<div class="group-card-note-hint gc-note-add" data-group="' + escapeHtml(name) + '">+ Add note</div>';
  var pinned = isGroupPinned(name);
  var pinClass = pinned ? ' group-card-pinned' : '';
  var pinBadge = pinned ? '<span class="group-card-pin-badge" title="Pinned">' + ICONS.pin + '</span>' : '';
  var staleCount = getStaleTabCount(name);
  var staleBtn = staleCount > 0
    ? '<button class="gc-btn gc-remove-stale" data-group="' + escapeHtml(name) + '" title="Remove ' + staleCount + ' stale tab' + (staleCount !== 1 ? 's' : '') + '">' + ICONS.broom + '<span style="font-size:9px;margin-left:2px">' + staleCount + '</span></button>'
    : '';
  return '<div class="group-card' + pinClass + (tabs.length >= TAB_LIMIT_WARN ? ' group-card-overlimit-ring' : '') + '" draggable="true" data-group="' + escapeHtml(name) + '">' +
    '<div class="group-card-header">' +
    '<div class="group-card-title-row">' +
    '<span class="group-card-color gc-color-dot" data-group="' + escapeHtml(name) + '" style="background:' + color + ';cursor:pointer" title="Change color"></span>' +
    pinBadge +
    '<span class="group-card-name" title="' + escapeHtml(name) + '">' + escapeHtml(name) + '</span><span class="group-card-count">' + tabs.length + '</span>' + overLimitHtml +
    '</div>' +
    '<div class="group-card-actions">' +
      '<button class="gc-btn gc-pin' + (pinned ? ' gc-pin-active' : '') + '" data-group="' + escapeHtml(name) + '" title="' + (pinned ? 'Unpin' : 'Pin to top') + '">' + ICONS.pin + '</button>' +
      '<button class="gc-btn gc-note" data-group="' + escapeHtml(name) + '" title="Edit note">' + ICONS.note + '</button>' +
      '<button class="gc-btn gc-rename" data-group="' + escapeHtml(name) + '" title="Rename">' + ICONS.edit + '</button>' +
      '<button class="gc-btn gc-open" data-group="' + escapeHtml(name) + '" title="Open all">' + ICONS.openAll + '</button>' +
      staleBtn +
      '<button class="gc-btn gc-dedup" data-group="' + escapeHtml(name) + '" title="Remove duplicate URLs">' + ICONS.dedup + '</button>' +
      '<button class="gc-btn gc-archive" data-group="' + escapeHtml(name) + '" title="Archive">' + ICONS.archive + '</button>' +
      '<button class="gc-btn gc-del" data-group="' + escapeHtml(name) + '" title="Delete">' + ICONS.trash + '</button>' +
    '</div></div>' + noteHtml + bodyHtml + '</div>';
}

function filterKanbanBoard(query) {
  if (!query) {
    document.querySelectorAll('.group-card.hidden-by-search').forEach(function (c) { c.classList.remove('hidden-by-search'); });
    updateKanbanCounts();
    return;
  }
  var q = query.toLowerCase();
  document.querySelectorAll('.group-card').forEach(function (card) {
    var name = (card.dataset.group || '').toLowerCase();
    var match = name.includes(q);
    card.classList.toggle('hidden-by-search', !match);
  });
  updateKanbanCounts();
}

function updateKanbanCounts() {
  document.querySelectorAll('.kanban-column[data-state-id]').forEach(function (col) {
    var visible = col.querySelectorAll('.group-card:not(.hidden-by-search)').length;
    var countEl = col.querySelector('.kanban-col-count');
    if (countEl) countEl.textContent = String(visible);
  });
}

function renderKanbanBoard() {
  var board = document.getElementById('kanban-board');
  board.innerHTML = (currentSettings.todoColumnEnabled ? renderTodoColumnHtml() : '') + kanbanStates.map(function (state) {
    var groups = getGroupsForState(state.id);
    var emptyIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>';
    var cards = groups.length
      ? groups.map(renderGroupCard).join('')
      : '<div class="kanban-col-empty">' + emptyIcon + '<div class="kanban-col-empty-title">No groups yet</div><div class="kanban-col-empty-hint">Drop a card here or create a group above</div></div>';
    return '<div class="kanban-column" data-state-id="' + escapeHtml(state.id) + '">' +
      '<div class="kanban-col-header">' +
      '<span class="col-drag-handle" title="Drag to reorder column">' + ICONS.colGrip + '</span>' +
      '<div class="kanban-col-color" style="background:' + state.color + '"></div>' +
      '<span class="kanban-col-name">' + escapeHtml(state.name) + '</span>' +
      '<span class="kanban-col-count">' + groups.length + '</span>' +
      '</div>' +
      '<div class="kanban-col-body">' + cards + '</div></div>';
  }).join('');
  attachAllBoardListeners();
  var todoCol = document.getElementById('todo-column');
  if (todoCol) attachTodoListeners(todoCol);
  updateTrashBadge();
  updateStats();
  // Re-apply kanban search if active
  var ks = document.getElementById('kanban-search');
  if (ks && ks.value.trim()) filterKanbanBoard(ks.value.trim());
  // Refresh Smart Group Suggestions (pure re-render of #suggested-groups)
  renderSuggestedGroups();
}

function attachAllBoardListeners() {
  // ── Column drag-and-drop reordering ──────────────────────────────
  // Strategy: grip handle mousedown makes the column draggable; mouseup/dragend removes it so cards/tabs inside can drag freely.
  var draggedColStateId = null;

  document.querySelectorAll('.col-drag-handle').forEach(function (grip) {
    var col = grip.closest('.kanban-column');
    if (!col) return;

    grip.addEventListener('mousedown', function () {
      col.setAttribute('draggable', 'true');
    });
    // If mouseup happens before a drag starts, remove draggable immediately
    grip.addEventListener('mouseup', function () {
      col.setAttribute('draggable', 'false');
    });

    col.addEventListener('dragstart', function (e) {
      // Only intercept when this column element itself is the drag source (bubbled dragstart from child cards/tabs should pass through untouched)
      if (e.target !== col) return;
      if (col.getAttribute('draggable') !== 'true') {
        e.preventDefault();
        return;
      }
      draggedColStateId = col.dataset.stateId;
      e.dataTransfer.setData('application/x-column-move', draggedColStateId);
      e.dataTransfer.effectAllowed = 'move';
      col.classList.add('dragging-column');
    });

    col.addEventListener('dragend', function () {
      col.setAttribute('draggable', 'false');
      col.classList.remove('dragging-column');
      document.querySelectorAll('.drag-over-column-insert').forEach(function (c) { c.classList.remove('drag-over-column-insert'); });
      draggedColStateId = null;
    });
  });

  // Card drag (group between columns)
  document.querySelectorAll('.group-card[draggable]').forEach(function (card) {
    card.addEventListener('dragstart', function (e) {
      e.dataTransfer.setData('application/x-group-move', card.dataset.group);
      e.dataTransfer.effectAllowed = 'move';
      card.classList.add('dragging-card');
    });
    card.addEventListener('dragend', function () {
      card.classList.remove('dragging-card');
      document.querySelectorAll('.drag-over-column').forEach(function (c) { c.classList.remove('drag-over-column'); });
    });
  });

  // Column drop zones (handles column-move, group-move, and tab-data)
  document.querySelectorAll('.kanban-column[data-state-id]').forEach(function (col) {
    col.addEventListener('dragover', function (e) {
      var types = e.dataTransfer.types;
      if (types.includes('application/x-column-move')) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        if (col.dataset.stateId !== draggedColStateId) {
          document.querySelectorAll('.drag-over-column-insert').forEach(function (c) { c.classList.remove('drag-over-column-insert'); });
          col.classList.add('drag-over-column-insert');
        }
      } else if (types.includes('application/x-group-move') || types.includes('application/x-tab-data')) {
        e.preventDefault();
        e.dataTransfer.dropEffect = types.includes('application/x-tab-data') ? 'copy' : 'move';
        col.classList.add('drag-over-column');
      }
    });
    col.addEventListener('dragleave', function (e) {
      if (!col.contains(e.relatedTarget)) {
        col.classList.remove('drag-over-column');
        col.classList.remove('drag-over-column-insert');
      }
    });
    col.addEventListener('drop', function (e) {
      col.classList.remove('drag-over-column');
      col.classList.remove('drag-over-column-insert');

      if (e.dataTransfer.types.includes('application/x-column-move')) {
        e.preventDefault();
        var fromId = e.dataTransfer.getData('application/x-column-move');
        var toId = col.dataset.stateId;
        if (!fromId || fromId === toId) return;
        var fromIdx = kanbanStates.findIndex(function (s) { return s.id === fromId; });
        var toIdx = kanbanStates.findIndex(function (s) { return s.id === toId; });
        if (fromIdx === -1 || toIdx === -1) return;
        var moved = kanbanStates.splice(fromIdx, 1)[0];
        kanbanStates.splice(toIdx, 0, moved);
        chrome.runtime.sendMessage({ type: 'GET_DATA' }, function (data) {
          var settings = (data && data.settings) ? Object.assign({}, data.settings) : {};
          settings.kanbanStates = kanbanStates;
          chrome.runtime.sendMessage({ type: 'SAVE_SETTINGS', settings: settings }, function () {
            renderKanbanBoard();
            showToast('Column order saved.');
          });
        });
        return;
      }

      if (e.dataTransfer.types.includes('application/x-group-move')) {
        e.preventDefault();
        var gn = e.dataTransfer.getData('application/x-group-move');
        var sid = col.dataset.stateId;
        if (!gn || getGroupState(gn) === sid) return;
        setGroupState(gn, sid).then(function () {
          renderKanbanBoard();
          renderTabList(document.getElementById('tab-filter').value.trim());
          showToast('"' + gn + '" moved to ' + getStateName(sid));
        });
        return;
      }

      if (e.dataTransfer.types.includes('application/x-tab-data')) {
        e.preventDefault();
        var tabData;
        try { tabData = JSON.parse(e.dataTransfer.getData('application/x-tab-data')); } catch (_) { return; }
        if (!tabData || !tabData.url) return;
        // If the drop landed directly on a card body (not the column backdrop), let the card handler take it
        if (e.target.closest('.group-card')) return;
        // Open the group picker pre-filtered to groups in this column state
        openAddToGroupPicker([tabData], col.dataset.stateId);
      }
    });
  });

  // Tab drop on card
  document.querySelectorAll('.group-card').forEach(function (card) {
    card.addEventListener('dragover', function (e) {
      if (e.dataTransfer.types.includes('application/x-tab-data')) { e.preventDefault(); e.stopPropagation(); e.dataTransfer.dropEffect = 'copy'; card.classList.add('card-drag-over'); }
    });
    card.addEventListener('dragleave', function (e) { if (!card.contains(e.relatedTarget)) card.classList.remove('card-drag-over'); });
    card.addEventListener('drop', function (e) {
      if (!e.dataTransfer.types.includes('application/x-tab-data')) return;
      e.preventDefault(); e.stopPropagation(); card.classList.remove('card-drag-over');
      var gn = card.dataset.group, data;
      try { data = JSON.parse(e.dataTransfer.getData('application/x-tab-data')); } catch (err) { return; }
      if (!data || !data.url) return;
      if (!tagGroups[gn]) tagGroups[gn] = [];
      if (tagGroups[gn].some(function (t) { return t.url === data.url; })) { showToast('Tab already in "' + gn + '".', true); return; }
      tagGroups[gn].push({ url: data.url, title: data.title, favIconUrl: data.favIconUrl || '' });
      saveTagGroups().then(function () { renderKanbanBoard(); renderTabList(document.getElementById('tab-filter').value.trim()); showToast('Tab added to "' + gn + '".'); });
    });
  });

  // Card actions: rename, open all, archive, delete Note edit button
  document.querySelectorAll('.gc-note').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      openNoteEditor(btn.dataset.group);
    });
  });
  // Note hint ("+ Add note") click
  document.querySelectorAll('.gc-note-add').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.stopPropagation();
      openNoteEditor(el.dataset.group);
    });
  });
  // Note preview click to edit
  document.querySelectorAll('.group-card-note').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.stopPropagation();
      openNoteEditor(el.dataset.group);
    });
  });
  // Pin / unpin
  document.querySelectorAll('.gc-pin').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var gn = btn.dataset.group;
      chrome.runtime.sendMessage({ type: 'PIN_GROUP', groupName: gn }, function (r) {
        if (r && r.ok) {
          if (!tagGroupMeta[gn]) tagGroupMeta[gn] = {};
          tagGroupMeta[gn].pinned = r.pinned;
          renderKanbanBoard();
          showToast(r.pinned ? '"' + gn + '" pinned.' : '"' + gn + '" unpinned.');
        } else {
          showToast((r && r.error) || 'Pin failed.', true);
        }
      });
    });
  });

  // Color dot click — open inline swatch popover
  document.querySelectorAll('.gc-color-dot').forEach(function (dot) {
    dot.addEventListener('click', function (e) {
      e.stopPropagation();
      // Close any existing popover
      var existing = document.querySelector('.color-swatch-popover');
      if (existing) { existing.remove(); return; }
      var gn = dot.dataset.group;
      var pop = document.createElement('div');
      pop.className = 'color-swatch-popover';
      GROUP_COLORS.forEach(function (hex) {
        var swatch = document.createElement('button');
        swatch.className = 'color-swatch' + (getGroupColor(gn) === hex ? ' selected' : '');
        swatch.style.background = hex;
        swatch.title = hex;
        swatch.addEventListener('click', function (ev) {
          ev.stopPropagation();
          if (!tagGroupMeta[gn]) tagGroupMeta[gn] = {};
          tagGroupMeta[gn].color = hex;
          saveTagGroupMeta().then(function () {
            pop.remove();
            renderKanbanBoard();
          });
        });
        pop.appendChild(swatch);
      });
      // Also offer native color input for custom color
      var custom = document.createElement('input');
      custom.type = 'color';
      custom.className = 'color-swatch-custom';
      custom.value = getGroupColor(gn);
      custom.title = 'Custom color';
      custom.addEventListener('input', function () {
        if (!tagGroupMeta[gn]) tagGroupMeta[gn] = {};
        tagGroupMeta[gn].color = custom.value;
        saveTagGroupMeta().then(function () { renderKanbanBoard(); });
      });
      custom.addEventListener('click', function (ev) { ev.stopPropagation(); });
      pop.appendChild(custom);
      // Position popover below the dot
      var rect = dot.getBoundingClientRect();
      pop.style.left = rect.left + 'px';
      pop.style.top = (rect.bottom + window.scrollY + 4) + 'px';
      document.body.appendChild(pop);
      // Close on outside click
      setTimeout(function () {
        document.addEventListener('click', function closePop() {
          pop.remove();
          document.removeEventListener('click', closePop);
        });
      }, 0);
    });
  });

  // Remove stale tabs
  document.querySelectorAll('.gc-remove-stale').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var gn = btn.dataset.group;
      var threshold = currentSettings.tabAgingDays;
      var before = (tagGroups[gn] || []).length;
      tagGroups[gn] = (tagGroups[gn] || []).filter(function (t) { return getTabAgeDays(t.url) < threshold; });
      var removed = before - tagGroups[gn].length;
      saveTagGroups().then(function () {
        renderKanbanBoard();
        showToast('Removed ' + removed + ' stale tab' + (removed !== 1 ? 's' : '') + ' from "' + gn + '".');
      });
    });
  });

  document.querySelectorAll('.gc-dedup').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var gn = btn.dataset.group;
      var dupes = [];
      if (tagGroups[gn]) {
        var seen = {};
        tagGroups[gn].forEach(function (t) { if (seen[t.url]) dupes.push(t.url); else seen[t.url] = true; });
      }
      if (!dupes.length) { showToast('No duplicates in "' + gn + '".'); return; }
      chrome.runtime.sendMessage({ type: 'DEDUP_GROUP', groupName: gn }, function (r) {
        if (r && r.ok) {
          if (tagGroups[gn]) {
            var seen2 = new Set();
            tagGroups[gn] = tagGroups[gn].filter(function (t) { if (seen2.has(t.url)) return false; seen2.add(t.url); return true; });
          }
          renderKanbanBoard();
          showToast('Removed ' + r.removed + ' duplicate' + (r.removed !== 1 ? 's' : '') + ' from "' + gn + '".');
        } else {
          showToast((r && r.error) || 'Dedup failed.', true);
        }
      });
    });
  });

  document.querySelectorAll('.gc-rename').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation(); var old = btn.dataset.group, nw = prompt('Rename "' + old + '":', old);
      if (!nw || nw.trim() === old) return; nw = nw.trim();
      chrome.runtime.sendMessage({ type: 'RENAME_TAG_GROUP', oldName: old, newName: nw }, function (r) {
        if (r && r.ok) {
          tagGroups[nw] = tagGroups[old]; delete tagGroups[old];
          if (tagGroupMeta[old]) { tagGroupMeta[nw] = tagGroupMeta[old]; delete tagGroupMeta[old]; }
          // Rename note too
          if (groupNotes[old]) { groupNotes[nw] = groupNotes[old]; delete groupNotes[old]; chrome.runtime.sendMessage({ type: 'RENAME_GROUP_NOTE', oldName: old, newName: nw }); }
          renderKanbanBoard(); renderTabList(document.getElementById('tab-filter').value.trim()); showToast('Renamed to "' + nw + '".');
        }
        else showToast((r && r.error) || 'Rename failed.', true);
      });
    });
  });
  document.querySelectorAll('.gc-open').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation(); var gn = btn.dataset.group, tabs = tagGroups[gn] || [];
      if (!tabs.length) { showToast('No tabs.', true); return; }
      var urls = tabs.map(function (t) { return t.url; });
      chrome.windows.create({ url: urls[0], focused: true }, function (w) { for (var k = 1; k < urls.length; k++) chrome.tabs.create({ windowId: w.id, url: urls[k], active: false }); });
      showToast('Opened ' + tabs.length + ' tab(s).');
    });
  });
  document.querySelectorAll('.gc-archive').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation(); var gn = btn.dataset.group;
      if (!confirm('Archive "' + gn + '"?')) return;
      chrome.runtime.sendMessage({ type: 'ARCHIVE_TAG_GROUP', tagName: gn }, function (r) {
        if (r && r.ok) { delete tagGroups[gn]; delete tagGroupMeta[gn]; renderKanbanBoard(); renderTabList(document.getElementById('tab-filter').value.trim()); showToast('"' + gn + '" archived.'); }
        else showToast((r && r.error) || 'Failed.', true);
      });
    });
  });
  document.querySelectorAll('.gc-del').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation(); var gn = btn.dataset.group;
      if (!confirm('Move "' + gn + '" to trash?')) return;
      trashedGroups.push({ name: gn, tabs: tagGroups[gn] || [], meta: tagGroupMeta[gn] || {}, deletedAt: Date.now() });
      delete tagGroups[gn]; delete tagGroupMeta[gn];
      // Delete note too
      if (groupNotes[gn]) { delete groupNotes[gn]; chrome.runtime.sendMessage({ type: 'DELETE_GROUP_NOTE', groupName: gn }); }
      Promise.all([saveTagGroups(), saveTagGroupMeta(), syncKnownTags(), chrome.storage.local.set({ trashedGroups: trashedGroups })])
        .then(function () { renderKanbanBoard(); renderTabList(document.getElementById('tab-filter').value.trim()); showToast('"' + gn + '" trashed.'); });
    });
  });

  // Click card to open modal
  document.querySelectorAll('.group-card').forEach(function (card) {
    card.addEventListener('click', function (e) {
      if (e.target.closest('.gc-btn') || e.target.closest('.group-card-more') || e.target.closest('.group-card-note') || e.target.closest('.gc-note-add')) return;
      openGroupModal(card.dataset.group);
    });
  });
  document.querySelectorAll('.group-card-more').forEach(function (el) {
    el.addEventListener('click', function (e) { e.stopPropagation(); openGroupModal(el.dataset.group); });
  });
}

// ── Group Modal ──────────────────────────────────────────────────────
function openGroupModal(groupName) {
  closeGroupModal();
  var tabs = tagGroups[groupName] || [], color = getGroupColor(groupName);
  var root = document.getElementById('modal-root');
  var tabsHtml = tabs.map(function (tab, idx) {
    var fav = tab.favIconUrl ? '<img src="' + escapeHtml(tab.favIconUrl) + '">' : '<span style="width:16px;height:16px;display:inline-block"></span>';
    return '<div class="modal-tab">' + fav + '<div class="tab-info"><div class="tab-title">' + escapeHtml(tab.title) + '</div><div class="tab-url">' + escapeHtml(tab.url) + '</div></div>' +
      '<div class="modal-tab-btns"><button data-url="' + escapeHtml(tab.url) + '" title="Open">' + ICONS.externalLink + '</button>' +
      '<button class="rm" data-group="' + escapeHtml(groupName) + '" data-index="' + idx + '" title="Remove">' + ICONS.xSm + '</button></div></div>';
  }).join('');
  if (!tabs.length) tabsHtml = '<div style="padding:32px;text-align:center;color:var(--text-muted);font-size:13px;">No tabs in this group yet.<br>Drag tabs from the left panel.</div>';

  root.innerHTML = '<div class="modal-overlay" id="modal-overlay"><div class="modal">' +
    '<div class="modal-header"><h2><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:' + color + '"></span> ' + escapeHtml(groupName) + ' <span style="font-weight:400;font-size:12px;color:var(--text-muted)">(' + tabs.length + ' tabs)</span></h2>' +
    '<button class="modal-close" id="modal-close">' + ICONS.x + '</button></div>' +
    '<div class="modal-body">' + tabsHtml + '</div></div></div>';

  document.getElementById('modal-close').addEventListener('click', closeGroupModal);
  document.getElementById('modal-overlay').addEventListener('click', function (e) { if (e.target === this) closeGroupModal(); });
  // Open tab buttons
  root.querySelectorAll('.modal-tab-btns button:not(.rm)').forEach(function (btn) {
    btn.addEventListener('click', function () { chrome.tabs.create({ url: btn.dataset.url, active: false }); });
  });
  // Remove tab buttons
  root.querySelectorAll('.modal-tab-btns button.rm').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var gn = btn.dataset.group, idx = parseInt(btn.dataset.index, 10);
      if (tagGroups[gn] && tagGroups[gn][idx]) {
        tagGroups[gn].splice(idx, 1);
        saveTagGroups().then(function () { openGroupModal(gn); renderKanbanBoard(); renderTabList(document.getElementById('tab-filter').value.trim()); });
      }
    });
  });
}

function closeGroupModal() { document.getElementById('modal-root').innerHTML = ''; }

// ── Note Editor Modal ───────────────────────────────────────────────
function openNoteEditor(groupName) {
  closeGroupModal();
  var noteText = groupNotes[groupName] || '';
  var color = getGroupColor(groupName);
  var root = document.getElementById('modal-root');
  root.innerHTML = '<div class="modal-overlay" id="modal-overlay"><div class="modal" style="width:560px">' +
    '<div class="modal-header"><h2><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:' + color + '"></span> Note: ' + escapeHtml(groupName) + '</h2>' +
    '<button class="modal-close" id="modal-close">' + ICONS.x + '</button></div>' +
    '<div class="modal-body" style="padding:16px 20px">' +
      '<div class="note-editor-tabs">' +
        '<button class="note-editor-tab active" id="note-tab-edit">Edit</button>' +
        '<button class="note-editor-tab" id="note-tab-preview">Preview</button>' +
      '</div>' +
      '<textarea class="note-editor-area" id="note-editor-textarea" placeholder="Write your notes in Markdown...\n\n# Heading\n**Bold** *Italic* `code`\n- List items\n> Blockquotes\n[Link](url)">' + escapeHtml(noteText) + '</textarea>' +
      '<div class="note-preview" id="note-preview-area" style="display:none"></div>' +
    '</div>' +
    '<div class="note-modal-footer">' +
      '<button class="btn btn-cancel" id="note-cancel">Cancel</button>' +
      '<button class="btn btn-save" id="note-save">Save Note</button>' +
    '</div>' +
  '</div></div>';

  var textarea = document.getElementById('note-editor-textarea');
  var previewArea = document.getElementById('note-preview-area');
  var tabEdit = document.getElementById('note-tab-edit');
  var tabPreview = document.getElementById('note-tab-preview');

  tabEdit.addEventListener('click', function () {
    tabEdit.classList.add('active'); tabPreview.classList.remove('active');
    textarea.style.display = ''; previewArea.style.display = 'none';
  });
  tabPreview.addEventListener('click', function () {
    tabPreview.classList.add('active'); tabEdit.classList.remove('active');
    previewArea.innerHTML = renderMarkdown(textarea.value) || '<span style="color:var(--text-muted);font-style:italic">Nothing to preview</span>';
    textarea.style.display = 'none'; previewArea.style.display = '';
  });

  document.getElementById('modal-close').addEventListener('click', closeGroupModal);
  document.getElementById('modal-overlay').addEventListener('click', function (e) { if (e.target === this) closeGroupModal(); });
  document.getElementById('note-cancel').addEventListener('click', closeGroupModal);
  document.getElementById('note-save').addEventListener('click', function () {
    var newNote = textarea.value;
    if (newNote && newNote.trim()) {
      groupNotes[groupName] = newNote;
    } else {
      delete groupNotes[groupName];
    }
    chrome.runtime.sendMessage({ type: 'SAVE_GROUP_NOTE', groupName: groupName, note: newNote }, function () {
      closeGroupModal();
      renderKanbanBoard();
      showToast('Note saved.');
    });
  });

  textarea.focus();
}

// ── Multi-Tab Add Helpers ──────────────────────────────────────────
function enterSelectMode() {
  isSelectMode = true;
  document.querySelector('.left-panel').classList.add('select-mode');
  document.getElementById('select-mode-btn').classList.add('active');
  document.getElementById('bulk-action-bar').style.display = '';
  populateBulkGroupSelect();
  updateBulkBar();
}

function exitSelectMode() {
  isSelectMode = false;
  document.querySelector('.left-panel').classList.remove('select-mode');
  document.getElementById('select-mode-btn').classList.remove('active');
  document.getElementById('bulk-action-bar').style.display = 'none';
  document.querySelectorAll('.tab-cb').forEach(function (cb) {
    cb.checked = false;
    var item = cb.closest('.tab-item');
    if (item) item.classList.remove('tab-selected');
  });
}

function getSelectedTabsData() {
  var tabs = [];
  document.querySelectorAll('.tab-cb:checked').forEach(function (cb) {
    tabs.push({ url: cb.dataset.url, title: cb.dataset.title, favIconUrl: cb.dataset.favicon || '' });
  });
  return tabs;
}

function updateBulkBar() {
  var count = document.querySelectorAll('.tab-cb:checked').length;
  document.getElementById('bulk-count').textContent = count + ' tab' + (count !== 1 ? 's' : '') + ' selected';
  document.getElementById('bulk-add-btn').disabled = count === 0;
}

function populateBulkGroupSelect() {
  var sel = document.getElementById('bulk-group-select');
  var groupNames = Object.keys(tagGroups).filter(function (n) { return n !== DEFAULT_TAG; }).sort();
  sel.innerHTML = '';
  if (groupNames.length > 0) {
    var ph = document.createElement('option');
    ph.value = ''; ph.disabled = true; ph.textContent = '— Select a group —';
    sel.appendChild(ph);
    groupNames.forEach(function (name) {
      var opt = document.createElement('option');
      opt.value = name; opt.textContent = name;
      sel.appendChild(opt);
    });
    var div = document.createElement('option');
    div.disabled = true; div.textContent = '──────────';
    sel.appendChild(div);
  }
  var newOpt = document.createElement('option');
  newOpt.value = '__new__';
  newOpt.textContent = groupNames.length > 0 ? '＋ Create new group…' : '＋ Create your first group…';
  sel.appendChild(newOpt);
  if (groupNames.length === 0) {
    sel.value = '__new__';
    document.getElementById('bulk-new-group-row').style.display = '';
  } else {
    sel.value = '';
    document.getElementById('bulk-new-group-row').style.display = 'none';
  }
}

// Opens a modal to pick or create a group, then adds tabsToAdd to it. Used by the "+ Group" window-header button and tab-drop-on-column. @param {Array} tabsToAdd - [{url, title, favIconUrl}] @param {string} [preferredStateId] - When set, new groups are placed in this column state.
function openAddToGroupPicker(tabsToAdd, preferredStateId) {
  closeGroupModal();
  var root = document.getElementById('modal-root');
  var groupNames = Object.keys(tagGroups).filter(function (n) { return n !== DEFAULT_TAG; }).sort();
  var optionsHtml = groupNames.length
    ? '<option value="" disabled selected>— Select a group —</option>' +
      groupNames.map(function (n) { return '<option value="' + escapeHtml(n) + '">' + escapeHtml(n) + '</option>'; }).join('') +
      '<option disabled>──────────</option><option value="__new__">＋ Create new group…</option>'
    : '<option value="__new__">＋ Create your first group…</option>';
  var previewHtml = tabsToAdd.slice(0, 5).map(function (t) {
    return '<div style="display:flex;align-items:center;gap:6px;padding:4px 0;border-bottom:1px solid var(--border-light)">' +
      (t.favIconUrl ? '<img src="' + escapeHtml(t.favIconUrl) + '" width="12" height="12" style="border-radius:2px;flex-shrink:0">' : '') +
      '<span style="font-size:11px;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + escapeHtml(t.title || t.url) + '</span></div>';
  }).join('') + (tabsToAdd.length > 5 ? '<div style="font-size:11px;color:var(--text-muted);padding:4px 0">…and ' + (tabsToAdd.length - 5) + ' more</div>' : '');

  root.innerHTML = '<div class="modal-overlay" id="modal-overlay"><div class="modal" style="width:420px">' +
    '<div class="modal-header"><h2>Add ' + tabsToAdd.length + ' Tab' + (tabsToAdd.length !== 1 ? 's' : '') + ' to Group</h2>' +
    '<button class="modal-close" id="modal-close">' + ICONS.x + '</button></div>' +
    '<div class="modal-body" style="padding:14px 20px;display:flex;flex-direction:column;gap:10px">' +
      '<select class="add-group-select" id="picker-group-select">' + optionsHtml + '</select>' +
      '<div id="picker-new-group-row" style="display:none"><input type="text" class="new-tag-input" id="picker-new-group-input" placeholder="New group name…" maxlength="60" style="width:100%"></div>' +
      (preferredStateId ? '<div style="font-size:11px;color:var(--text-muted);margin-top:-4px">New groups will be placed in <strong>' + escapeHtml(getStateName(preferredStateId)) + '</strong>.</div>' : '') +
      '<div style="max-height:140px;overflow-y:auto">' + previewHtml + '</div>' +
    '</div>' +
    '<div class="note-modal-footer">' +
      '<button class="btn btn-cancel" id="picker-cancel">Cancel</button>' +
      '<button class="btn btn-save" id="picker-add">Add to Group</button>' +
    '</div></div></div>';

  var sel = document.getElementById('picker-group-select');
  var newRow = document.getElementById('picker-new-group-row');
  var newInput = document.getElementById('picker-new-group-input');
  if (groupNames.length === 0) { sel.value = '__new__'; newRow.style.display = ''; }
  sel.addEventListener('change', function () {
    var isNew = sel.value === '__new__';
    newRow.style.display = isNew ? '' : 'none';
    if (isNew) { newInput.value = ''; newInput.focus(); }
  });
  document.getElementById('modal-close').addEventListener('click', closeGroupModal);
  document.getElementById('modal-overlay').addEventListener('click', function (e) { if (e.target === this) closeGroupModal(); });
  document.getElementById('picker-cancel').addEventListener('click', closeGroupModal);
  document.getElementById('picker-add').addEventListener('click', function () {
    var groupName = sel.value === '__new__' ? newInput.value.trim() : sel.value;
    if (!groupName) { if (sel.value === '__new__') newInput.focus(); else sel.focus(); return; }
    doAddTabsToGroup(tabsToAdd, groupName, preferredStateId);
    closeGroupModal();
  });
  newInput.addEventListener('keydown', function (e) { if (e.key === 'Enter') document.getElementById('picker-add').click(); });
}

// Adds an array of tab objects to a group, creating the group if needed. Skips duplicate URLs and reports result via toast. @param {Array} tabsToAdd - [{url, title, favIconUrl}] @param {string} groupName @param {string} [preferredStateId] - Column state for newly created groups.
function doAddTabsToGroup(tabsToAdd, groupName, preferredStateId) {
  if (!tagGroups[groupName]) {
    tagGroups[groupName] = [];
    if (!tagGroupMeta[groupName]) tagGroupMeta[groupName] = {};
    tagGroupMeta[groupName].stateId = preferredStateId || (kanbanStates.length ? kanbanStates[0].id : 'backlog');
    tagGroupMeta[groupName].color = GROUP_COLORS[Object.keys(tagGroups).length % GROUP_COLORS.length];
  }
  var added = 0, skipped = 0;
  tabsToAdd.forEach(function (tab) {
    if (tagGroups[groupName].some(function (t) { return t.url === tab.url; })) { skipped++; }
    else { tagGroups[groupName].push({ url: tab.url, title: tab.title, favIconUrl: tab.favIconUrl || '' }); added++; }
  });
  var msg = added + ' tab' + (added !== 1 ? 's' : '') + ' added to "' + groupName + '"';
  if (skipped) msg += ' (' + skipped + ' duplicate' + (skipped !== 1 ? 's' : '') + ' skipped)';
  Promise.all([saveTagGroups(), saveTagGroupMeta(), syncKnownTags()]).then(function () {
    renderKanbanBoard();
    renderTabList(document.getElementById('tab-filter').value.trim());
    showToast(msg + '.');
  });
}

function updateTrashBadge() {
  var badge = document.getElementById('trash-badge');
  if (trashedGroups.length > 0) { badge.textContent = String(trashedGroups.length); badge.style.display = ''; }
  else badge.style.display = 'none';
}

// ── Export / Import Tag Groups ──────────────────────────────────────
function exportTagGroups() {
  chrome.runtime.sendMessage({ type: 'EXPORT_TAG_GROUPS' }, function (r) {
    if (!r || !r.ok) { showToast('Export failed.', true); return; }
    var blob = new Blob([JSON.stringify(r.data, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    var ts = new Date().toISOString().slice(0, 10);
    a.href = url; a.download = 'tab-manager-groups-' + ts + '.json';
    document.body.appendChild(a); a.click();
    setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(url); }, 1000);
    showToast('Groups exported.');
  });
}

function importTagGroups() {
  var input = document.createElement('input');
  input.type = 'file'; input.accept = '.json,application/json';
  input.addEventListener('change', function () {
    var file = input.files && input.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function (ev) {
      var data;
      try { data = JSON.parse(ev.target.result); } catch (_) { showToast('Invalid JSON file.', true); return; }
      chrome.runtime.sendMessage({ type: 'IMPORT_TAG_GROUPS', data: data }, function (r) {
        if (r && r.ok) {
          var msg = r.imported + ' group' + (r.imported !== 1 ? 's' : '') + ' imported';
          if (r.skipped) msg += ', ' + r.skipped + ' skipped (already exist)';
          loadData().then(function () { renderKanbanBoard(); renderTabList(document.getElementById('tab-filter').value.trim()); showToast(msg + '.'); });
        } else {
          showToast((r && r.error) || 'Import failed.', true);
        }
      });
    };
    reader.readAsText(file);
  });
  input.click();
}

// ── Create New Group ─────────────────────────────────────────────────
function createNewGroup() {
  var input = document.getElementById('new-tag-input'), name = input.value.trim();
  if (!name) return;
  if (tagGroups[name]) { showToast('"' + name + '" already exists.', true); return; }
  tagGroups[name] = [];
  // Assign to first state, auto-color
  if (!tagGroupMeta[name]) tagGroupMeta[name] = {};
  tagGroupMeta[name].stateId = kanbanStates.length ? kanbanStates[0].id : 'backlog';
  tagGroupMeta[name].color = GROUP_COLORS[Object.keys(tagGroups).length % GROUP_COLORS.length];
  input.value = '';
  Promise.all([saveTagGroups(), saveTagGroupMeta(), syncKnownTags()]).then(function () { renderKanbanBoard(); showToast('"' + name + '" created.'); });
}

// ── To-Do Column ──────────────────────────────────────────────────────
function formatTodoDue(ts) {
  var d = new Date(ts), now = new Date();
  var time = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  var dayDiff = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000);
  if (dayDiff === 0) return 'Today, ' + time;
  if (dayDiff === 1) return 'Tomorrow, ' + time;
  if (dayDiff === -1) return 'Yesterday, ' + time;
  var opts = { month: 'short', day: 'numeric' };
  if (d.getFullYear() !== now.getFullYear()) opts.year = 'numeric';
  return d.toLocaleDateString([], opts) + ', ' + time;
}

function toDatetimeLocalValue(ts) {
  if (!ts) return '';
  var d = new Date(ts);
  function pad(n) { return String(n).padStart(2, '0'); }
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes());
}

function todoHasTag(item, tag) {
  var t = tag.toLowerCase();
  return (item.tags || []).some(function (x) { return x.toLowerCase() === t; });
}

function todoMatchesTagFilter(item) {
  if (!todoTagFilter) return true;
  return todoHasTag(item, todoTagFilter) || item.children.some(function (c) { return todoHasTag(c, todoTagFilter); });
}

function getAllTodoTags() {
  var seen = {}, out = [];
  todos.forEach(function (t) {
    [t].concat(t.children).forEach(function (x) {
      (x.tags || []).forEach(function (tag) {
        var k = tag.toLowerCase();
        if (!seen[k]) { seen[k] = true; out.push(tag); }
      });
    });
  });
  return out.sort(function (a, b) { return a.localeCompare(b); });
}

function renderTodoMeta(item) {
  var now = Date.now();
  var status = getTodoDueStatus(item, now);
  var html = '';
  if (status !== 'none') {
    var label = status === 'overdue' ? 'Overdue · ' + formatTodoDue(item.dueAt) : 'Due ' + formatTodoDue(item.dueAt);
    html += '<span class="todo-due todo-due-' + status + '" title="' + escapeHtml(new Date(item.dueAt).toLocaleString()) + '">' + ICONS.clock + escapeHtml(label) + '</span>';
  }
  (item.tags || []).forEach(function (tag) {
    var active = todoTagFilter && tag.toLowerCase() === todoTagFilter.toLowerCase();
    html += '<button class="todo-tag' + (active ? ' active' : '') + '" data-tag="' + escapeHtml(tag) + '" title="Filter by tag">#' + escapeHtml(tag) + '</button>';
  });
  return html ? '<div class="todo-meta">' + html + '</div>' : '';
}

function renderTodoRow(item, parentId) {
  var isChild = !!parentId;
  var id = isChild ? parentId : item.id;
  var childId = isChild ? item.id : null;
  var editing = !!todoEditing && todoEditing.id === id && todoEditing.childId === childId;
  var textHtml = '<div class="todo-main">' + (editing
    ? '<input type="text" class="todo-edit-input" maxlength="' + TODO_MAX_TEXT_LENGTH + '" value="' + escapeHtml(item.text) + '">'
    : '<span class="todo-text" title="Double-click to edit">' + escapeHtml(item.text) + '</span>') +
    renderTodoMeta(item) + '</div>';
  var overdue = getTodoDueStatus(item, Date.now()) === 'overdue';
  var progressHtml = '', addChildBtn = '';
  if (!isChild) {
    var p = getTodoProgress(item);
    if (p.total) progressHtml = '<span class="todo-progress" title="Sub-todos completed">' + p.done + '/' + p.total + '</span>';
    var full = item.children.length >= TODO_MAX_CHILDREN;
    addChildBtn = '<button class="todo-btn todo-add-child"' + (full ? ' disabled' : '') + ' title="' +
      (full ? 'Limit of ' + TODO_MAX_CHILDREN + ' sub-todos reached' : 'Add sub-todo (' + item.children.length + '/' + TODO_MAX_CHILDREN + ')') + '">' + ICONS.plus + '</button>';
  }
  return '<div class="todo-row' + (isChild ? ' todo-row-child' : '') + (item.done ? ' todo-done' : '') + (overdue ? ' todo-overdue' : '') + '" data-id="' + escapeHtml(id) + '"' +
    (isChild ? ' data-child-id="' + escapeHtml(childId) + '"' : '') + '>' +
    '<input type="checkbox" class="todo-check"' + (item.done ? ' checked' : '') + ' title="Mark as ' + (item.done ? 'not done' : 'done') + '">' +
    textHtml + progressHtml +
    '<div class="todo-actions">' + addChildBtn +
      '<button class="todo-btn todo-details" title="Tags &amp; complete-by date">' + ICONS.calendar + '</button>' +
      '<button class="todo-btn todo-edit" title="Edit">' + ICONS.edit + '</button>' +
      '<button class="todo-btn todo-del" title="Delete">' + ICONS.trash + '</button>' +
    '</div></div>';
}

function renderTodoItem(item) {
  var childrenHtml = item.children.map(function (c) { return renderTodoRow(c, item.id); }).join('');
  var addChildHtml = (todoAddingChildFor === item.id && item.children.length < TODO_MAX_CHILDREN)
    ? '<div class="todo-child-form"><input type="text" class="todo-child-input" data-id="' + escapeHtml(item.id) + '" maxlength="' + TODO_MAX_TEXT_LENGTH +
      '" placeholder="Sub-todo ' + (item.children.length + 1) + '/' + TODO_MAX_CHILDREN + ' — Enter to add, Esc to close"></div>'
    : '';
  return '<div class="todo-item' + (item.done ? ' todo-item-done' : '') + '">' + renderTodoRow(item, null) +
    ((childrenHtml || addChildHtml) ? '<div class="todo-children">' + childrenHtml + addChildHtml + '</div>' : '') + '</div>';
}

function renderTodoColumnHtml() {
  var openCount = todos.filter(function (t) { return !t.done; }).length;
  var overdueCount = getOverdueTodos(todos, Date.now()).length;
  var hasDone = todos.some(function (t) { return t.done || t.children.some(function (c) { return c.done; }); });
  var totalCount = todos.length;
  var doneCount = todos.filter(function (t) { return t.done; }).length;
  var progressPct = totalCount ? Math.round(doneCount / totalCount * 100) : 0;
  var visible = todos.filter(todoMatchesTagFilter).filter(function (t) { return todoMatchesStatusFilter(t, todoStatusFilter); });
  var listHtml;
  if (visible.length) listHtml = visible.map(renderTodoItem).join('');
  else if (!todos.length) listHtml = '<div class="kanban-col-empty"><div class="kanban-col-empty-title">No todos yet</div><div class="kanban-col-empty-hint">Type above and press Enter to add one</div></div>';
  else if (todoTagFilter) listHtml = '<div class="kanban-col-empty"><div class="kanban-col-empty-title">No todos tagged #' + escapeHtml(todoTagFilter) + '</div></div>';
  else if (todoStatusFilter === 'done') listHtml = '<div class="kanban-col-empty"><div class="kanban-col-empty-title">No completed todos yet</div><div class="kanban-col-empty-hint">Check off a todo to see it here</div></div>';
  else if (todoStatusFilter === 'open') listHtml = '<div class="kanban-col-empty"><div class="kanban-col-empty-title">All done — nice work</div><div class="kanban-col-empty-hint">Switch to All to see completed todos</div></div>';
  else listHtml = '<div class="kanban-col-empty"><div class="kanban-col-empty-title">No todos yet</div><div class="kanban-col-empty-hint">Type above and press Enter to add one</div></div>';
  var filterHtml = todoTagFilter
    ? '<div class="todo-filter-bar">' + ICONS.tag + ' Filtered by <strong>#' + escapeHtml(todoTagFilter) + '</strong><button class="todo-filter-clear" title="Clear tag filter">' + ICONS.xSm + '</button></div>'
    : '';
  var statusFilterHtml = '<div class="todo-status-filter" role="group" aria-label="Filter todos by status">' +
    ['all', 'open', 'done'].map(function (f) {
      return '<button class="todo-status-filter-btn' + (todoStatusFilter === f ? ' active' : '') + '" data-filter="' + f + '">' + f.charAt(0).toUpperCase() + f.slice(1) + '</button>';
    }).join('') + '</div>';
  return '<div class="kanban-column todo-column" id="todo-column">' +
    '<div class="kanban-col-header todo-col-header">' +
    '<span class="todo-col-icon" title="To-Do list">' + ICONS.check + '</span>' +
    '<span class="kanban-col-name">To-Do</span>' +
    '<span class="todo-col-sub">Tasks</span>' +
    (overdueCount ? '<span class="todo-overdue-count" title="Overdue todos">' + overdueCount + ' overdue</span>' : '') +
    (hasDone ? '<button class="todo-clear-done" title="Remove completed todos">Clear done</button>' : '') +
    '<span class="kanban-col-count" title="Open todos">' + openCount + ' open</span>' +
    '</div>' +
    '<div class="todo-progress" title="' + doneCount + ' of ' + totalCount + ' todos done">' +
    '<div class="todo-progress-track"><div class="todo-progress-fill" style="width:' + progressPct + '%"></div></div>' +
    '<span class="todo-progress-text">' + doneCount + ' of ' + totalCount + ' done</span>' +
    '</div>' +
    '<div class="todo-add-form">' +
      '<div class="todo-add-row">' +
        '<input type="text" class="todo-add-input" id="todo-add-input" maxlength="' + TODO_MAX_TEXT_LENGTH + '" placeholder="Add a todo…">' +
        '<button class="todo-add-submit" title="Add todo">Add</button>' +
        '<button class="todo-add-options-toggle' + (todoAddOptionsOpen ? ' active' : '') + '" title="Tags &amp; complete-by (optional)">' + ICONS.calendar + '</button>' +
      '</div>' +
      '<div class="todo-add-options"' + (todoAddOptionsOpen ? '' : ' style="display:none"') + '>' +
        '<input type="text" class="todo-add-input todo-add-extra" id="todo-add-tags" placeholder="Tags (optional), e.g. work, urgent">' +
        '<input type="datetime-local" class="todo-add-input todo-add-extra" id="todo-add-due" title="Complete by (optional)">' +
      '</div>' +
    '</div>' +
    statusFilterHtml +
    filterHtml +
    '<div class="kanban-col-body todo-list">' + listHtml + '</div></div>';
}

// ── To-Do Details Modal (tags + complete-by date/time) ───────────────
function openTodoDetails(id, childId) {
  var target = findTodoTarget(todos, id, childId);
  if (!target) return;
  closeGroupModal();
  var suggestions = getAllTodoTags();
  var root = document.getElementById('modal-root');
  root.innerHTML = '<div class="modal-overlay" id="modal-overlay"><div class="modal" style="width:480px">' +
    '<div class="modal-header"><h2>' + ICONS.calendar + ' ' + (childId ? 'Sub-todo' : 'Todo') + ' details</h2>' +
    '<button class="modal-close" id="modal-close">' + ICONS.x + '</button></div>' +
    '<div class="modal-body todo-detail-body">' +
      '<label class="todo-detail-label" for="todo-detail-text">Title</label>' +
      '<input type="text" class="todo-detail-input" id="todo-detail-text" maxlength="' + TODO_MAX_TEXT_LENGTH + '" value="' + escapeHtml(target.text) + '">' +
      '<label class="todo-detail-label" for="todo-detail-tags">Tags</label>' +
      '<input type="text" class="todo-detail-input" id="todo-detail-tags" placeholder="e.g. work, urgent" value="' + escapeHtml((target.tags || []).join(', ')) + '">' +
      '<div class="todo-detail-hint">Comma-separated, up to ' + TODO_MAX_TAGS + ' tags.</div>' +
      (suggestions.length ? '<div class="todo-detail-suggestions">' + suggestions.map(function (t) {
        return '<button type="button" class="todo-tag todo-tag-suggest" data-tag="' + escapeHtml(t) + '">#' + escapeHtml(t) + '</button>';
      }).join('') + '</div>' : '') +
      '<label class="todo-detail-label" for="todo-detail-due">Complete by</label>' +
      '<div class="todo-detail-due-row">' +
        '<input type="datetime-local" class="todo-detail-input" id="todo-detail-due" value="' + toDatetimeLocalValue(target.dueAt) + '">' +
        '<button type="button" class="btn btn-cancel todo-detail-clear" id="todo-detail-clear">Clear</button>' +
      '</div>' +
      '<div class="todo-detail-quick">' +
        '<button type="button" class="todo-quick" data-quick="1h">In 1 hour</button>' +
        '<button type="button" class="todo-quick" data-quick="eod">Today 6 PM</button>' +
        '<button type="button" class="todo-quick" data-quick="tom">Tomorrow 9 AM</button>' +
        '<button type="button" class="todo-quick" data-quick="week">In 1 week</button>' +
      '</div>' +
      '<div class="todo-detail-hint">You\'ll get a browser notification when this time passes and the todo is not done.</div>' +
    '</div>' +
    '<div class="note-modal-footer">' +
      '<button class="btn btn-cancel" id="todo-detail-cancel">Cancel</button>' +
      '<button class="btn btn-save" id="todo-detail-save">Save</button>' +
    '</div>' +
  '</div></div>';

  var textEl = document.getElementById('todo-detail-text');
  var tagsEl = document.getElementById('todo-detail-tags');
  var dueEl = document.getElementById('todo-detail-due');

  root.querySelectorAll('.todo-tag-suggest').forEach(function (btn) {
    btn.addEventListener('click', function () {
      tagsEl.value = normalizeTags(tagsEl.value + ',' + btn.dataset.tag).join(', ');
    });
  });
  root.querySelectorAll('.todo-quick').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var d = new Date();
      if (btn.dataset.quick === '1h') d = new Date(Date.now() + 3600000);
      else if (btn.dataset.quick === 'eod') d.setHours(18, 0, 0, 0);
      else if (btn.dataset.quick === 'tom') { d.setDate(d.getDate() + 1); d.setHours(9, 0, 0, 0); }
      else if (btn.dataset.quick === 'week') d = new Date(Date.now() + 7 * 86400000);
      dueEl.value = toDatetimeLocalValue(d.getTime());
    });
  });
  document.getElementById('todo-detail-clear').addEventListener('click', function () { dueEl.value = ''; });
  document.getElementById('modal-close').addEventListener('click', closeGroupModal);
  document.getElementById('modal-overlay').addEventListener('click', function (e) { if (e.target === this) closeGroupModal(); });
  document.getElementById('todo-detail-cancel').addEventListener('click', closeGroupModal);

  function save() {
    if (!textEl.value.trim()) { showToast('Title is required.', true); textEl.focus(); return; }
    var dueAt = dueEl.value ? new Date(dueEl.value).getTime() : null;
    if (dueEl.value && isNaN(dueAt)) { showToast('Invalid date/time.', true); dueEl.focus(); return; }
    if (!setTodoDetails(todos, id, childId, { text: textEl.value, tags: tagsEl.value, dueAt: dueAt })) {
      showToast('Todo no longer exists.', true);
      closeGroupModal();
      return;
    }
    closeGroupModal();
    commitTodos();
    showToast(dueAt && dueAt <= Date.now() ? 'Saved — this todo is already overdue.' : 'Todo saved.');
  }
  document.getElementById('todo-detail-save').addEventListener('click', save);
  root.querySelectorAll('.todo-detail-input').forEach(function (el) {
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); save(); }
      else if (e.key === 'Escape') { e.preventDefault(); closeGroupModal(); }
    });
  });
  textEl.focus();
}

function saveTodos() {
  return chrome.storage.local.set({ todos: todos }).catch(function (e) { showToast('Failed to save todos: ' + (e.message || e), true); });
}

function refreshTodoColumn(focus) {
  var col = document.getElementById('todo-column');
  if (!col) return;
  var list = col.querySelector('.todo-list');
  var scrollTop = list ? list.scrollTop : 0;
  var addFieldIds = ['todo-add-input', 'todo-add-tags', 'todo-add-due'];
  var pendingAddValues = {};
  var focusedAddId = null;
  addFieldIds.forEach(function (fid) {
    var f = col.querySelector('#' + fid);
    if (!f) return;
    pendingAddValues[fid] = focus === 'add' ? '' : f.value;
    if (document.activeElement === f) focusedAddId = fid;
  });
  todoRendering = true;
  col.outerHTML = renderTodoColumnHtml();
  todoRendering = false;
  col = document.getElementById('todo-column');
  col.querySelector('.todo-list').scrollTop = scrollTop;
  addFieldIds.forEach(function (fid) {
    if (pendingAddValues[fid]) col.querySelector('#' + fid).value = pendingAddValues[fid];
  });
  attachTodoListeners(col);
  var el = null;
  if (todoEditing) el = col.querySelector('.todo-edit-input');
  else if (todoAddingChildFor) el = col.querySelector('.todo-child-input');
  else if (focus === 'add') el = col.querySelector('#todo-add-input');
  else if (focusedAddId) el = col.querySelector('#' + focusedAddId);
  if (el) {
    el.focus();
    if (el.classList.contains('todo-edit-input')) el.select();
  }
}

function commitTodos(focus) {
  refreshTodoColumn(focus);
  saveTodos();
}

// Applies any in-progress inline edit to the model before another action re-renders the column
function captureOpenTodoEdit(col) {
  if (!todoEditing) return;
  var input = col.querySelector('.todo-edit-input');
  if (input) updateTodoText(todos, todoEditing.id, todoEditing.childId, input.value);
  todoEditing = null;
}

function attachTodoListeners(col) {
  var addInput = col.querySelector('#todo-add-input');
  var addTagsInput = col.querySelector('#todo-add-tags');
  var addDueInput = col.querySelector('#todo-add-due');

  function submitNewTodo() {
    if (!addInput.value.trim()) { showToast('Enter a todo title.', true); addInput.focus(); return; }
    var dueAt = addDueInput.value ? new Date(addDueInput.value).getTime() : null;
    if (addDueInput.value && isNaN(dueAt)) { showToast('Invalid date/time.', true); addDueInput.focus(); return; }
    captureOpenTodoEdit(col);
    var item = addTodo(todos, addInput.value);
    if (!item) return;
    setTodoDetails(todos, item.id, null, { tags: addTagsInput.value, dueAt: dueAt });
    todoAddingChildFor = null;
    commitTodos('add');
    if (dueAt && dueAt <= Date.now()) showToast('Todo added — it is already overdue.');
  }

  [addInput, addTagsInput, addDueInput].forEach(function (field) {
    field.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        submitNewTodo();
      } else if (e.key === 'Escape') {
        field.value = '';
        field.blur();
      }
    });
  });

  col.addEventListener('change', function (e) {
    if (!e.target.classList.contains('todo-check')) return;
    var row = e.target.closest('.todo-row');
    captureOpenTodoEdit(col);
    if (toggleTodo(todos, row.dataset.id, row.dataset.childId || null)) commitTodos();
  });

  col.addEventListener('click', function (e) {
    var btn = e.target.closest('button');
    if (!btn || btn.disabled) return;
    if (btn.classList.contains('todo-add-submit')) {
      submitNewTodo();
      return;
    }
    if (btn.classList.contains('todo-status-filter-btn')) {
      todoStatusFilter = btn.dataset.filter;
      refreshTodoColumn();
      return;
    }
    if (btn.classList.contains('todo-add-options-toggle')) {
      todoAddOptionsOpen = !todoAddOptionsOpen;
      btn.classList.toggle('active', todoAddOptionsOpen);
      col.querySelector('.todo-add-options').style.display = todoAddOptionsOpen ? '' : 'none';
      (todoAddOptionsOpen && addInput.value.trim() ? addTagsInput : addInput).focus();
      return;
    }
    if (btn.classList.contains('todo-tag')) {
      captureOpenTodoEdit(col);
      var tag = btn.dataset.tag;
      todoTagFilter = (todoTagFilter && todoTagFilter.toLowerCase() === tag.toLowerCase()) ? '' : tag;
      refreshTodoColumn();
      return;
    }
    if (btn.classList.contains('todo-filter-clear')) {
      todoTagFilter = '';
      refreshTodoColumn();
      return;
    }
    if (btn.classList.contains('todo-clear-done')) {
      captureOpenTodoEdit(col);
      todoAddingChildFor = null;
      todos = clearCompletedTodos(todos);
      commitTodos();
      showToast('Cleared completed todos.');
      return;
    }
    var row = btn.closest('.todo-row');
    if (!row) return;
    var id = row.dataset.id, childId = row.dataset.childId || null;
    if (btn.classList.contains('todo-add-child')) {
      captureOpenTodoEdit(col);
      todoAddingChildFor = todoAddingChildFor === id ? null : id;
      commitTodos();
    } else if (btn.classList.contains('todo-details')) {
      captureOpenTodoEdit(col);
      todoAddingChildFor = null;
      commitTodos();
      openTodoDetails(id, childId);
    } else if (btn.classList.contains('todo-edit')) {
      captureOpenTodoEdit(col);
      todoAddingChildFor = null;
      todoEditing = { id: id, childId: childId };
      commitTodos();
    } else if (btn.classList.contains('todo-del')) {
      var parent = findTodo(todos, id);
      if (!childId && parent && parent.children.length &&
          !confirm('Delete this todo and its ' + parent.children.length + ' sub-todo(s)?')) return;
      captureOpenTodoEdit(col);
      if (!childId && todoAddingChildFor === id) todoAddingChildFor = null;
      if (deleteTodo(todos, id, childId)) commitTodos();
    }
  });

  col.addEventListener('dblclick', function (e) {
    if (!e.target.classList.contains('todo-text')) return;
    var row = e.target.closest('.todo-row');
    captureOpenTodoEdit(col);
    todoAddingChildFor = null;
    todoEditing = { id: row.dataset.id, childId: row.dataset.childId || null };
    commitTodos();
  });

  var editInput = col.querySelector('.todo-edit-input');
  if (editInput) {
    var finishEdit = function (save) {
      if (todoRendering || !todoEditing || !document.contains(editInput)) return;
      var ed = todoEditing;
      todoEditing = null;
      if (save && updateTodoText(todos, ed.id, ed.childId, editInput.value)) commitTodos();
      else refreshTodoColumn();
    };
    editInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); finishEdit(true); }
      else if (e.key === 'Escape') { e.preventDefault(); finishEdit(false); }
    });
    // Deferred so clicks on other todo controls are handled first
    editInput.addEventListener('blur', function () { setTimeout(function () { finishEdit(true); }, 150); });
  }

  var childInput = col.querySelector('.todo-child-input');
  if (childInput) {
    childInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (!childInput.value.trim()) return;
        var res = addChildTodo(todos, childInput.dataset.id, childInput.value);
        if (!res.ok) { showToast(res.error, true); return; }
        var parent = findTodo(todos, childInput.dataset.id);
        if (parent && parent.children.length >= TODO_MAX_CHILDREN) {
          todoAddingChildFor = null;
          showToast('Reached the limit of ' + TODO_MAX_CHILDREN + ' sub-todos.');
        }
        commitTodos();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        todoAddingChildFor = null;
        refreshTodoColumn();
      }
    });
    childInput.addEventListener('blur', function () {
      setTimeout(function () {
        if (todoRendering || !document.contains(childInput) || childInput.value.trim()) return;
        todoAddingChildFor = null;
        refreshTodoColumn();
      }, 150);
    });
  }
}

// ── Toast ─────────────────────────────────────────────────────────────
function showToast(msg, isError) {
  var toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = 'toast show' + (isError ? ' error' : '');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(function () { toast.className = 'toast'; }, currentSettings.toastDurationMs || 2800);
}

// ── Quick Switcher ────────────────────────────────────────────
// Fuzzy tab search over openTabs (see tab_search.js). Enter switches to the highlighted tab; Esc or a backdrop click closes. Works with an empty tab list and with no matches (shows an empty state, never crashes).
function getQuickSwitcherWindowLabel(windowId) {
  var order = [], seen = {};
  openTabs.forEach(function (t) {
    if (!seen[t.windowId]) { seen[t.windowId] = true; order.push(t.windowId); }
  });
  var idx = order.indexOf(windowId);
  return idx === -1 ? '' : 'Window ' + (idx + 1);
}

function openQuickSwitcher() {
  var overlay = document.getElementById('quick-switcher');
  var input = document.getElementById('quick-switcher-input');
  if (!overlay || !input) return;
  overlay.style.display = '';
  input.value = '';
  renderQuickSwitcherList('');
  input.focus();
}

function closeQuickSwitcher() {
  var overlay = document.getElementById('quick-switcher');
  if (overlay) overlay.style.display = 'none';
}

function renderQuickSwitcherList(query, keepSelection) {
  var list = document.getElementById('quick-switcher-list');
  if (!list) return;
  var results = (typeof searchTabs === 'function')
    ? searchTabs(query, openTabs, 8)
    : openTabs.filter(function (t) {
        var q = String(query || '').toLowerCase();
        return !q || t.title.toLowerCase().indexOf(q) !== -1 || t.url.toLowerCase().indexOf(q) !== -1;
      }).slice(0, 8);
  quickSwitcherResults = results;
  if (!keepSelection) quickSwitcherSelected = 0;
  if (quickSwitcherSelected >= results.length) quickSwitcherSelected = Math.max(0, results.length - 1);
  if (!openTabs.length) {
    list.innerHTML = '<div class="quick-switcher-empty">No open tabs</div>';
    return;
  }
  if (!results.length) {
    list.innerHTML = '<div class="quick-switcher-empty">No tabs match &ldquo;' + escapeHtml(query) + '&rdquo;</div>';
    return;
  }
  var dupMap = detectDuplicates(openTabs);
  list.innerHTML = results.map(function (tab, idx) {
    var fav = tab.favIconUrl
      ? '<img src="' + escapeHtml(tab.favIconUrl) + '"><span class="qs-favicon-fallback" style="display:none">' + ICONS.globe + '</span>'
      : '<span class="qs-favicon-fallback">' + ICONS.globe + '</span>';
    var domain = '';
    try { domain = new URL(tab.url).hostname.replace(/^www\./, ''); } catch (_) { domain = tab.url; }
    var dupHtml = (currentSettings.showDuplicateBadges && dupMap && dupMap[tab.url] > 1)
      ? ' <span class="dup-badge" title="Duplicate tab">DUP</span>' : '';
    return '<div class="quick-switcher-row' + (idx === quickSwitcherSelected ? ' quick-switcher-row-selected' : '') + '" data-index="' + idx + '">' +
      fav + '<div class="qs-info"><div class="qs-title">' + escapeHtml(tab.title || tab.url) + '</div>' +
      '<div class="qs-meta">' + escapeHtml(domain) + ' · ' + escapeHtml(getQuickSwitcherWindowLabel(tab.windowId)) + '</div></div>' + dupHtml + '</div>';
  }).join('');
  list.querySelectorAll('.quick-switcher-row').forEach(function (row) {
    row.addEventListener('click', function () { activateQuickSwitcherTab(quickSwitcherResults[parseInt(row.dataset.index, 10)]); });
    row.addEventListener('mousemove', function () {
      var idx = parseInt(row.dataset.index, 10);
      if (idx !== quickSwitcherSelected) { quickSwitcherSelected = idx; renderQuickSwitcherList(document.getElementById('quick-switcher-input').value, true); }
    });
  });
}

function activateQuickSwitcherTab(tab) {
  if (!tab) return;
  closeQuickSwitcher();
  chrome.tabs.update(tab.id, { active: true });
  if (tab.windowId != null) chrome.windows.update(tab.windowId, { focused: true });
}

// ── Smart Group Suggestions ────────────────────────────────────
// One chip per domain with >= 3 ungrouped open tabs (see group_suggestions.js). Never creates a group on its own: "Create group" is one explicit click; "Dismiss" hides that domain until the user clears the stored `dismissedGroupSuggestions` list (no UI for that yet).
function renderSuggestedGroups() {
  var container = document.getElementById('suggested-groups');
  if (!container) return;
  var suggestions = (typeof suggestGroupsByDomain === 'function')
    ? suggestGroupsByDomain(openTabs, tagGroups, { minTabs: 3, dismissed: dismissedGroupSuggestions, limit: 5 })
    : [];
  if (!suggestions.length) { container.style.display = 'none'; container.innerHTML = ''; return; }
  container.style.display = '';
  container.innerHTML = suggestions.map(function (s, idx) {
    return '<div class="suggestion-chip" data-domain="' + escapeHtml(s.domain) + '">' +
      '<span class="suggestion-label">💡 <strong>' + escapeHtml(s.name) + '</strong> <span>' + escapeHtml(s.domain) + ' — ' + s.count + ' tabs</span></span>' +
      '<button class="suggestion-create" data-index="' + idx + '">Create group</button>' +
      '<button class="suggestion-dismiss" data-domain="' + escapeHtml(s.domain) + '" title="Dismiss this suggestion">✕</button></div>';
  }).join('');
  container.querySelectorAll('.suggestion-create').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var s = suggestions[parseInt(btn.dataset.index, 10)];
      if (!s) return;
      // doAddTabsToGroup re-renders the board, which re-renders suggestions, so the chip disappears once its tabs are grouped.
      doAddTabsToGroup(s.tabs, s.name);
    });
  });
  container.querySelectorAll('.suggestion-dismiss').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var domain = btn.dataset.domain;
      if (dismissedGroupSuggestions.indexOf(domain) === -1) dismissedGroupSuggestions.push(domain);
      chrome.storage.local.set({ dismissedGroupSuggestions: dismissedGroupSuggestions }).then(function () {
        renderSuggestedGroups();
      });
    });
  });
}

// ── Live-refresh when storage changes externally (e.g. from popup) ────
var _storageRefreshTimer = null;
chrome.storage.onChanged.addListener(function (changes, area) {
  if (area !== 'local') return;
  if (changes.todos && JSON.stringify(normalizeTodos(changes.todos.newValue)) !== JSON.stringify(todos)) {
    todos = normalizeTodos(changes.todos.newValue);
    refreshTodoColumn();
  }
  if (changes.settings) {
    var todoEnabled = ((changes.settings.newValue || {}).todoColumnEnabled) !== false;
    if (todoEnabled !== currentSettings.todoColumnEnabled) {
      currentSettings.todoColumnEnabled = todoEnabled;
      renderKanbanBoard();
    }
  }
  if (changes.tagGroups || changes.tagGroupMeta) {
    // Debounce to avoid multiple rapid refreshes
    clearTimeout(_storageRefreshTimer);
    _storageRefreshTimer = setTimeout(function () {
      loadData().then(function () {
        renderKanbanBoard();
        renderTabList(document.getElementById('tab-filter').value.trim());
      }).catch(console.error);
    }, 300);
  }
});

// ── Live-refresh when tabs open, close or navigate ────────────────────
// The suggestion chip has to appear as soon as a third tab on one domain opens, with no manual refresh: tab opens used to update only the tab list, while suggestions were recomputed only when the board re-rendered.
var _tabRefreshTimer = null;
function scheduleTabRefresh() {
  clearTimeout(_tabRefreshTimer);
  _tabRefreshTimer = setTimeout(function () {
    loadOpenTabs().then(function () {
      renderTabList(document.getElementById('tab-filter').value.trim());
      renderSuggestedGroups();
    }).catch(console.error);
  }, 300);
}
chrome.tabs.onCreated.addListener(scheduleTabRefresh);
chrome.tabs.onRemoved.addListener(scheduleTabRefresh);
chrome.tabs.onUpdated.addListener(function (tabId, changeInfo) {
  if (changeInfo.url || changeInfo.status === 'complete') scheduleTabRefresh();
});

// ── Help Tutorial (first run, replayable from the Help button) ─────────
var TUTORIAL_STEPS = [
  { icon: '👋', title: 'Welcome to Browser Kanban!', body: '<p>This quick tour walks you through the essentials so you can get started in under a minute.</p>' },
  { icon: '📑', title: 'Open Tabs', body: '<p>Every open tab is listed in the panel on the left, grouped by window.</p><ul class="tutorial-tip-list"><li>Filter tabs with the search box</li><li>Drag a tab onto a group card to file it</li><li>Use Select to act on several tabs at once</li></ul>' },
  { icon: '🗂️', title: 'Kanban Board', body: '<p>Groups live in workflow columns such as Backlog, In Progress and Review.</p><ul class="tutorial-tip-list"><li>Drag a card to another column to change its state</li><li>Drag a column header to reorder columns</li><li>Use Add Group or the search box up top to find a group</li></ul>' },
  { icon: '⚡', title: 'Quick Switcher', body: '<p>Press <code>Ctrl/Cmd+K</code> anywhere on the dashboard to fuzzy-search open tabs by title, domain or URL. Use the arrow keys to move and <code>Enter</code> to switch to the tab.</p>' },
  { icon: '💡', title: 'Smart Group Suggestions', body: '<p>When 3 or more ungrouped tabs share one domain, a chip appears above the board.</p><ul class="tutorial-tip-list"><li>Click Create group to file them in one click</li><li>Click the ✕ to dismiss that domain</li></ul>' },
  { icon: '✅', title: 'To-Do Column & More', body: '<p>The first column is your to-do list: add tasks, break them into sub-todos, tag them, and set a complete-by date with reminders. Use the All / Open / Done filter to focus.</p><ul class="tutorial-tip-list"><li><strong>Import / Export</strong> — back up groups as JSON from the top bar</li><li><strong>Archive & Trash</strong> — restore groups you set aside or deleted</li><li><strong>Help</strong> — click the Help button anytime to replay this tour</li></ul>' }
];

var tutorialStep = 0;

function renderTutorialStep() {
  var step = TUTORIAL_STEPS[tutorialStep];
  document.getElementById('tutorial-icon').textContent = step.icon;
  document.getElementById('tutorial-title').textContent = step.title;
  document.getElementById('tutorial-body').innerHTML = step.body;
  document.getElementById('tutorial-dots').innerHTML = TUTORIAL_STEPS.map(function (_, i) {
    var cls = i < tutorialStep ? 'tutorial-step-dot done' : i === tutorialStep ? 'tutorial-step-dot active' : 'tutorial-step-dot';
    return '<div class="' + cls + '"></div>';
  }).join('');
  var isLast = tutorialStep === TUTORIAL_STEPS.length - 1;
  var nextBtn = document.getElementById('tutorial-next');
  nextBtn.innerHTML = isLast
    ? 'Get Started <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>'
    : 'Next <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>';
  var skipBtn = document.getElementById('tutorial-skip');
  skipBtn.textContent = isLast ? '' : 'Skip tutorial';
  skipBtn.style.visibility = isLast ? 'hidden' : 'visible';
}

function showTutorial() {
  tutorialStep = 0;
  renderTutorialStep();
  document.getElementById('tutorial-overlay').classList.remove('hidden');
}

function closeTutorial() {
  document.getElementById('tutorial-overlay').classList.add('hidden');
  chrome.storage.local.set({ kanbanTutorialSeen: true });
}

// ── Init ──────────────────────────────────────────────────────────────
function initialRender() {
  return Promise.all([loadOpenTabs(), loadData()]).then(function () {
    renderTabList();
    renderKanbanBoard();
  });
}

document.addEventListener('DOMContentLoaded', function () {
  // Failed favicon images are handled by onFaviconError above.
  document.addEventListener('error', onFaviconError, true);
  initialRender().then(function () {
    // If service worker was dormant, tabs/board may be empty — retry once
    if (!openTabs.length || !kanbanStates.length) {
      setTimeout(function () {
        initialRender().catch(console.error);
      }, 600);
    }
  }).catch(function (err) {
    console.error('Dashboard init failed, retrying...', err);
    setTimeout(function () {
      initialRender().catch(console.error);
    }, 800);
  });

  document.getElementById('tab-filter').addEventListener('input', function (e) { renderTabList(e.target.value.trim()); });
  document.getElementById('refresh-btn').addEventListener('click', function () { loadOpenTabs().then(function () { renderTabList(document.getElementById('tab-filter').value.trim()); renderSuggestedGroups(); showToast('Refreshed.'); }); });
  document.getElementById('add-tag-btn').addEventListener('click', createNewGroup);
  document.getElementById('new-tag-input').addEventListener('keydown', function (e) { if (e.key === 'Enter') createNewGroup(); });
  document.getElementById('settings-btn').addEventListener('click', function () { window.location.href = 'options.html'; });
  document.getElementById('help-btn').addEventListener('click', showTutorial);
  document.getElementById('tutorial-next').addEventListener('click', function () {
    if (tutorialStep < TUTORIAL_STEPS.length - 1) { tutorialStep++; renderTutorialStep(); } else { closeTutorial(); }
  });
  document.getElementById('tutorial-skip').addEventListener('click', closeTutorial);
  document.getElementById('tutorial-close').addEventListener('click', closeTutorial);
  document.getElementById('tutorial-overlay').addEventListener('click', function (e) {
    if (e.target === document.getElementById('tutorial-overlay')) closeTutorial();
  });
  chrome.storage.local.get({ kanbanTutorialSeen: false }, function (data) {
    if (!data.kanbanTutorialSeen) showTutorial();
  });
  document.getElementById('export-groups-btn').addEventListener('click', exportTagGroups);
  document.getElementById('import-groups-btn').addEventListener('click', importTagGroups);
  document.getElementById('trash-btn').addEventListener('click', function () { window.location.href = 'trash.html'; });
  document.getElementById('archive-btn').addEventListener('click', function () { window.location.href = 'archive.html'; });

  // Duplicate cleanup button
  document.getElementById('dup-cleanup-btn').addEventListener('click', function () {
    if (!confirm('Close all duplicate tabs? This will keep one copy of each and close the rest.')) return;
    chrome.runtime.sendMessage({ type: 'CLOSE_DUPLICATE_TABS' }, function (resp) {
      if (resp && resp.ok) {
        showToast('Closed ' + resp.closed + ' duplicate tab(s).');
        // Refresh tab list after short delay to let tabs close
        setTimeout(function () {
          loadOpenTabs().then(function () {
            renderTabList(document.getElementById('tab-filter').value.trim());
            renderSuggestedGroups();
          });
        }, 500);
      } else {
        showToast((resp && resp.error) || 'Failed to close duplicates.', true);
      }
    });
  });

  // Kanban search
  document.getElementById('kanban-search').addEventListener('input', function (e) { filterKanbanBoard(e.target.value.trim()); });

  // Quick Switcher (Ctrl/Cmd+K)
  document.getElementById('quick-switcher-btn').addEventListener('click', openQuickSwitcher);
  document.getElementById('quick-switcher').addEventListener('click', function (e) { if (e.target === this) closeQuickSwitcher(); });
  var qsInput = document.getElementById('quick-switcher-input');
  qsInput.addEventListener('input', function () { renderQuickSwitcherList(qsInput.value); });
  qsInput.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (quickSwitcherResults.length) { quickSwitcherSelected = (quickSwitcherSelected + 1) % quickSwitcherResults.length; renderQuickSwitcherList(qsInput.value, true); }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (quickSwitcherResults.length) { quickSwitcherSelected = (quickSwitcherSelected - 1 + quickSwitcherResults.length) % quickSwitcherResults.length; renderQuickSwitcherList(qsInput.value, true); }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      activateQuickSwitcherTab(quickSwitcherResults[quickSwitcherSelected]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeQuickSwitcher();
    }
  });

  // Keep To-Do due/overdue indicators current (skip while inline editing)
  setInterval(function () {
    if (!todoEditing && !todoAddingChildFor) refreshTodoColumn();
  }, 30000);

  // Multi-tab select mode
  document.getElementById('select-mode-btn').addEventListener('click', function () {
    if (isSelectMode) exitSelectMode(); else enterSelectMode();
  });
  document.getElementById('bulk-group-select').addEventListener('change', function () {
    var isNew = this.value === '__new__';
    document.getElementById('bulk-new-group-row').style.display = isNew ? '' : 'none';
    if (isNew) { document.getElementById('bulk-new-group-input').value = ''; document.getElementById('bulk-new-group-input').focus(); }
  });
  document.getElementById('bulk-add-btn').addEventListener('click', function () {
    var sel = document.getElementById('bulk-group-select');
    var groupName = sel.value === '__new__'
      ? document.getElementById('bulk-new-group-input').value.trim()
      : sel.value;
    if (!groupName) {
      if (sel.value === '__new__') document.getElementById('bulk-new-group-input').focus();
      else sel.focus();
      return;
    }
    var tabs = getSelectedTabsData();
    if (!tabs.length) { showToast('No tabs selected.', true); return; }
    doAddTabsToGroup(tabs, groupName);
    exitSelectMode();
  });
  document.getElementById('bulk-cancel-btn').addEventListener('click', exitSelectMode);
  document.getElementById('bulk-new-group-input').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') document.getElementById('bulk-add-btn').click();
  });
  // Delegated: checkbox change and tab-item click in select mode
  document.getElementById('tab-list').addEventListener('change', function (e) {
    if (e.target.classList.contains('tab-cb')) {
      e.target.closest('.tab-item').classList.toggle('tab-selected', e.target.checked);
      updateBulkBar();
    }
  });
  document.getElementById('tab-list').addEventListener('click', function (e) {
    if (!isSelectMode) return;
    if (e.target.classList.contains('tab-cb')) return;
    var tabItem = e.target.closest('.tab-item');
    if (tabItem) {
      var cb = tabItem.querySelector('.tab-cb');
      if (cb) { cb.checked = !cb.checked; tabItem.classList.toggle('tab-selected', cb.checked); updateBulkBar(); }
    }
  });

  // Collapse/expand all windows
  document.getElementById('collapse-all-btn').addEventListener('click', function () {
    windowsCollapsed = !windowsCollapsed;
    document.querySelectorAll('.window-group').forEach(function (grp) {
      var tc = grp.querySelector('.window-tabs');
      var tg = grp.querySelector('.window-toggle');
      if (tc) tc.style.display = windowsCollapsed ? 'none' : 'block';
      if (tg) tg.classList.toggle('open', !windowsCollapsed);
    });
    this.title = windowsCollapsed ? 'Expand all windows' : 'Collapse all windows';
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', function (e) {
    // Ctrl/Cmd+K opens the Quick Switcher from anywhere on the dashboard, including while typing in a filter input.
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
      e.preventDefault();
      openQuickSwitcher();
      return;
    }
    // Skip if user is typing in an input
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.key === 'n' || e.key === 'N') {
      // Focus new group input
      e.preventDefault();
      document.getElementById('new-tag-input').focus();
    } else if (e.key === '/') {
      // Focus tab filter
      e.preventDefault();
      document.getElementById('tab-filter').focus();
    } else if (e.key === 'r' || e.key === 'R') {
      // Refresh tabs
      e.preventDefault();
      loadOpenTabs().then(function () { renderTabList(document.getElementById('tab-filter').value.trim()); renderSuggestedGroups(); showToast('Refreshed.'); });
    } else if (e.key === 't' || e.key === 'T') {
      // Cycle theme
      e.preventDefault();
      var tcBtn = document.getElementById('theme-cycle-btn');
      if (tcBtn) tcBtn.click();
    } else if (e.key === 'Escape') {
      // Close any open swatch popover
      var pop = document.querySelector('.color-swatch-popover');
      if (pop) { pop.remove(); return; }
      // Close the Quick Switcher if it is open
      var qs = document.getElementById('quick-switcher');
      if (qs && qs.style.display !== 'none') { closeQuickSwitcher(); return; }
    }
  });
});
