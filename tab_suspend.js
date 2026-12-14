// Pure rules for auto-suspend: which idle tabs may be discarded to save memory. No Chrome APIs here; the background worker applies these rules on a timer. A discarded tab reloads when clicked, nothing is closed.
const MS_PER_DAY = 24 * 60 * 60 * 1000;

// Idle time in milliseconds for a threshold in whole days (at least 1 day).
function thresholdMsForDays(days) {
  const d = parseInt(days, 10);
  return Math.max(1, isNaN(d) ? 3 : d) * MS_PER_DAY;
}

// A tab can only be suspended when it is a normal web page that nobody is looking at or listening to. Active, pinned, audible, already-discarded, and non-web tabs are never touched.
function isSuspendableTab(tab) {
  if (!tab || !tab.url) return false;
  if (tab.active || tab.pinned || tab.audible || tab.discarded) return false;
  return tab.url.startsWith('http://') || tab.url.startsWith('https://');
}

// True when the tab may be suspended right now: suspendable, with a recorded last visit at least thresholdMs ago. Tabs with no recorded visit are skipped, idleness cannot be proven for them.
function shouldSuspendTab(tab, lastVisitedMs, nowMs, thresholdMs) {
  if (!isSuspendableTab(tab)) return false;
  if (typeof lastVisitedMs !== 'number' || !isFinite(lastVisitedMs)) return false;
  return nowMs - lastVisitedMs >= thresholdMs;
}

// Picks the suspendable tabs out of a full tab list. lastVisitedByUrl maps tab URLs to their last-visit timestamps, as recorded by the background worker.
function selectTabsToSuspend(tabs, lastVisitedByUrl, nowMs, thresholdMs) {
  if (!Array.isArray(tabs)) return [];
  const visited = lastVisitedByUrl || {};
  return tabs.filter((tab) => shouldSuspendTab(tab, visited[tab.url], nowMs, thresholdMs));
}

if (typeof module !== 'undefined') {
  module.exports = { MS_PER_DAY, thresholdMsForDays, isSuspendableTab, shouldSuspendTab, selectTabsToSuspend };
}
