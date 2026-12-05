// ── Smart Group Suggestions by domain (shared pure logic) ────────────
// Loaded by dashboard.html as a classic script (before dashboard.js) and by Jest via require(). No Chrome APIs, no network, no storage here. Suggests a group only when at least `minTabs` open tabs share a domain and none of those tabs is already in a group. Suggestions are never applied automatically: the dashboard shows them as chips and the user creates the group with one explicit click (or dismisses the domain).

var KNOWN_DOMAIN_NAMES = {
  'github.com': 'GitHub',
  'stackoverflow.com': 'Stack Overflow',
  'youtube.com': 'YouTube',
  'reddit.com': 'Reddit',
  'docs.google.com': 'Google Docs',
  'drive.google.com': 'Google Drive'
};

// Hostname without a leading "www.", or '' for non-web URLs (chrome://, chrome-extension://, about:, file: handled the same way) and bad input.
function getSuggestionDomain(url) {
  if (!url || typeof url !== 'string') return '';
  var parsed;
  try { parsed = new URL(url); } catch (_) { return ''; }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return '';
  return parsed.hostname.replace(/^www\./, '').toLowerCase();
}

// Human label for a domain: a known friendly name when we have one, otherwise the Title-Cased first label ("news.ycombinator.com" -> "News", "example.com" -> "Example", "my-site.com" -> "My Site").
function domainToGroupName(domain) {
  if (!domain) return '';
  var lower = String(domain).toLowerCase();
  if (KNOWN_DOMAIN_NAMES[lower]) return KNOWN_DOMAIN_NAMES[lower];
  var first = lower.split('.')[0] || lower;
  return first.split('-').map(function (word) {
    return word ? word.charAt(0).toUpperCase() + word.slice(1) : word;
  }).join(' ');
}

function suggestGroupsByDomain(tabs, existingGroups, options) {
  var opts = options || {};
  var minTabs = (opts.minTabs == null) ? 3 : opts.minTabs;
  var limit = (opts.limit == null) ? 5 : opts.limit;
  var dismissed = {};
  (opts.dismissed || []).forEach(function (d) { dismissed[String(d).toLowerCase()] = true; });

  // URLs already filed in a group do not count towards a suggestion.
  var groupedUrls = {};
  var existingNames = {};
  if (existingGroups) {
    Object.keys(existingGroups).forEach(function (name) {
      existingNames[name.toLowerCase()] = true;
      (existingGroups[name] || []).forEach(function (t) { if (t && t.url) groupedUrls[t.url] = true; });
    });
  }

  var byDomain = {};
  (Array.isArray(tabs) ? tabs : []).forEach(function (tab) {
    if (!tab || !tab.url || groupedUrls[tab.url]) return;
    var domain = getSuggestionDomain(tab.url);
    if (!domain) return;
    if (!byDomain[domain]) byDomain[domain] = [];
    byDomain[domain].push({ url: tab.url, title: tab.title || tab.url, favIconUrl: tab.favIconUrl || '' });
  });

  var suggestions = [];
  Object.keys(byDomain).forEach(function (domain) {
    var domainTabs = byDomain[domain];
    if (domainTabs.length < minTabs) return;
    if (dismissed[domain]) return;
    // A group already named after this domain covers it: do not suggest it.
    if (existingNames[domainToGroupName(domain).toLowerCase()]) return;
    suggestions.push({ domain: domain, name: domainToGroupName(domain), tabs: domainTabs, count: domainTabs.length });
  });

  suggestions.sort(function (a, b) {
    if (b.count !== a.count) return b.count - a.count;
    if (a.domain < b.domain) return -1;
    if (a.domain > b.domain) return 1;
    return 0;
  });
  return suggestions.slice(0, limit);
}

if (typeof module !== 'undefined') {
  module.exports = {
    getSuggestionDomain: getSuggestionDomain,
    domainToGroupName: domainToGroupName,
    suggestGroupsByDomain: suggestGroupsByDomain
  };
}
