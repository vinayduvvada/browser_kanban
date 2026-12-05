// ── Quick Switcher: fuzzy tab search (shared pure logic) ─────────────
// Loaded by dashboard.html as a classic script (before dashboard.js) and by Jest via require(). No Chrome APIs, no network, no storage here. Scoring (deterministic, higher is better; 0 means "does not match"): exact title match ................. +500 (on top of the per-token score) per token, title substring ........ 100 + word-start bonus .............. +50  (token starts a word in the title, e.g. "git" matches "GitHub" at a word start, "hub" does not) per token, domain substring .......  60  (only when the title has no match) per token, URL substring ..........  30  (only when neither title nor domain has a match) A tab only matches when EVERY query token matches somewhere in its title, domain or URL (AND semantics), so multi-word queries narrow down.

function getTabDomainForSearch(url) {
  if (!url) return '';
  try { return new URL(url).hostname.replace(/^www\./, '').toLowerCase(); } catch (_) { return ''; }
}

// True when `token` starts a word inside `text` (start of string, or the previous character is not a letter/digit).
function isWordStart(text, token) {
  var idx = text.indexOf(token);
  while (idx !== -1) {
    if (idx === 0 || !/[a-z0-9]/.test(text[idx - 1])) return true;
    idx = text.indexOf(token, idx + 1);
  }
  return false;
}

function fuzzyScore(query, tab) {
  if (!query || !tab) return 0;
  var q = String(query).trim().toLowerCase();
  if (!q) return 0;
  var tokens = q.split(/\s+/);
  var title = String(tab.title || '').toLowerCase();
  var url = String(tab.url || '').toLowerCase();
  var domain = getTabDomainForSearch(tab.url);
  var score = 0;
  for (var i = 0; i < tokens.length; i++) {
    var token = tokens[i];
    if (title.indexOf(token) !== -1) {
      score += 100;
      if (isWordStart(title, token)) score += 50;
    } else if (domain && domain.indexOf(token) !== -1) {
      score += 60;
    } else if (url.indexOf(token) !== -1) {
      score += 30;
    } else {
      return 0;
    }
  }
  if (title === q) score += 500;
  return score;
}

function searchTabs(query, tabs, limit) {
  if (!Array.isArray(tabs)) return [];
  var max = (limit == null) ? 8 : limit;
  if (max <= 0) return [];
  var q = (query == null) ? '' : String(query).trim();
  if (!q) return tabs.slice(0, max);
  var scored = [];
  for (var i = 0; i < tabs.length; i++) {
    var score = fuzzyScore(q, tabs[i]);
    if (score > 0) scored.push({ tab: tabs[i], score: score });
  }
  scored.sort(function (a, b) {
    if (b.score !== a.score) return b.score - a.score;
    var ta = String(a.tab.title || '').toLowerCase();
    var tb = String(b.tab.title || '').toLowerCase();
    if (ta < tb) return -1;
    if (ta > tb) return 1;
    return 0;
  });
  return scored.slice(0, max).map(function (entry) { return entry.tab; });
}

if (typeof module !== 'undefined') {
  module.exports = { fuzzyScore: fuzzyScore, searchTabs: searchTabs };
}
