# Browser Kanban

Organize open Chrome tabs on a visual board. Drag tabs into project groups, save sessions, and find what you need faster.

👉 **[Install Browser Kanban from the Chrome Web Store](https://chromewebstore.google.com/detail/browser-kanban-%E2%80%93-visual-t/achgbkoodbkbbmjlmmhcmcnbnbokkepm)**

![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-blue?logo=google-chrome)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-green)
![License](https://img.shields.io/badge/License-MIT-yellow)

**7 users** on the Chrome Web Store · no ratings yet · v1.4.0, updated Dec 5, 2026 (checked Dec 8, 2026).

## ✨ Features

### Core
- **Kanban Board Dashboard**: Organize tab groups into configurable workflow state columns (e.g., Backlog → In Progress → Review → Done).
- **Drag & Drop**: Drag open tabs from the left panel into group cards, onto state columns, or into the board to create new groups. Drag group cards between state columns. Drag column headers to **reorder board columns**.
- **Tab Groups**: Create named groups, assign colors, and collect related tabs together.
- **Group Actions**: Rename, archive, delete, pin, deduplicate, remove stale tabs, or open all tabs in a group with one click.
- **Group Notes**: Attach a freeform note to any tab group.
- **Configurable States**: Up to 5 custom workflow states with names and colors, configured in Settings.
- **Color-Coded Groups**: Each group gets an auto-assigned or custom color for visual identification.
- **Save/Restore Sessions**: Save all current tabs as a named session from the popup or sidebar.
- **Trash & Archive**: Deleted groups go to trash (configurable retention). Archived groups can be restored anytime.
- **Light/Dark/System Theme**: Full theme support across all pages, synced via `chrome.storage.sync`.
- **Auto-Snapshot**: Periodic automatic snapshots of your open tabs (interval and max count configurable).
- **Export/Import**: Export and import both sessions and tag groups as JSON.

### To-Do Column
- **Built-in To-Do list**: A dedicated To-Do column is shown as the first column on the Kanban board (can be hidden in Settings — hiding keeps your todos).
- **Sub-todos**: Each todo can have up to **10 sub-todos** with a live `done/total` progress counter.
- **Smart completion**: Checking a parent checks all its sub-todos; a parent auto-completes when all sub-todos are done.
- **Tags**: Add up to 10 comma-separated tags per todo (leading `#` stripped, case-insensitive dedup). Click a tag to filter the column; existing tags are suggested in the details dialog.
- **Complete-by date/time**: Set a due date with quick presets (In 1 hour, Today 6 PM, Tomorrow 9 AM, In 1 week). Items show **Due soon** (within 24h) and **Overdue** indicators, and the column header shows an overdue count. Indicators refresh every 30 seconds.
- **Overdue notifications**: A browser notification is shown once per due time when a todo or sub-todo becomes overdue and isn't done. More than 3 overdue items are combined into a single summary notification. Clicking a notification opens the dashboard.
- **Inline editing**: Double-click a todo (or use the edit button) to rename it; `Enter` saves, `Escape` cancels.
- **Clear done**: Remove all completed todos and sub-todos with one click.
- **Distinct look**: The To-Do column stands apart from group columns with a purple tint, a colored top border, and a checkmark badge in the header, so it is easy to spot at a glance.
- **Quick Add button**: A visible **Add** button next to the input (in addition to pressing Enter) so adding a todo never depends on knowing the shortcut.
- **Progress bar**: The header shows a completion bar with a "N of M done" count that updates as todos are checked off.
- **All / Open / Done filter**: A segmented filter under the add box to focus on open work, review completed todos, or see everything.

### UI/UX Enhancements
- **Sidebar & Popup modes**: Choose whether the toolbar icon opens a **sidebar panel** or a **popup tab** — configurable in Settings.
- **Extension Badge Count**: The extension icon shows your total open tab count in real-time.
- **Tab Count Badge**: Sidebar/popup header displays a live badge with your current open tab count.
- **Clickable Tag Groups**: Click any tag group to instantly open all its tabs in a new window.
- **Stats Dashboard**: Left panel shows live stats — total tabs, groups, windows, and duplicate count.
- **Duplicate Tab Detection**: Duplicate tabs are highlighted with a yellow border and "DUP" badge. One-click bulk close of all duplicates.
- **Tab Aging Indicators**: Tabs idle beyond a configurable threshold are marked warm → stale → ancient.
- **Auto-Suspend Idle Tabs**: An opt-in memory saver in Settings (Tab Aging section). Tabs idle longer than the aging threshold are discarded every 30 minutes; discarded tabs reload when clicked. Pinned, audible, and active tabs are never suspended. Off by default.
- **Stale Tab Cleanup**: Group cards show a broom button with the number of saved tabs idle beyond the aging threshold; one click removes them.
- **Large Group Warning**: Groups with 30 or more tabs get a warning ring and a "⚠ N tabs" badge suggesting splitting or archiving.
- **Kanban Search**: Filter groups across all Kanban columns by name using the search bar.
- **Quick Switcher**: Press `Ctrl/Cmd+K` anywhere on the dashboard, sidebar, or popup to fuzzy-search open tabs by title, domain, or URL, then press `Enter` to switch to the tab.
- **Smart Group Suggestions**: When 3 or more ungrouped tabs share one domain, a chip appears above the board with a one-click **Create group** button (or dismiss, which is remembered).
- **Help Tutorial**: A step-by-step first-run tour of the dashboard, replayable anytime from the **Help** button in the top bar.
- **Group Pinning**: Pin important groups to keep them at the top of the board.
- **Collapse/Expand All Windows**: Toggle all window groups open or closed with one click.
- **Save Animation**: Visual feedback with green flash animation on successful save.
- **Card Hover Effects**: Group cards lift with a larger shadow on hover; smooth scale animation while dragging.
- **Card Entry Animation**: New group cards slide in with a subtle fade animation on board render.
- **Improved Empty States**: Column empty states now show a title and contextual hint text.
- **Gradient Logo**: Top bar features a branded purple gradient logo badge.
- **Theme Cycle Button**: One-click theme toggle button in the top bar (cycles Light → Dark → System).
- **Board Scroll Snap**: Kanban board uses scroll-snap for clean horizontal column scrolling.
- **Refined Top Bar**: Transparent button borders that activate on hover, visual divider separating actions from navigation.
- **Polished Add-Group Button**: Primary button with a drop shadow and press-scale active state.

### Keyboard Shortcuts

| Shortcut | Action | Page |
|----------|--------|------|
| `Ctrl/Cmd + S` | Add tab to group | Popup / Sidebar |
| `Enter` | Add tab to group (in group field) | Popup / Sidebar |
| `N` | Focus new group input | Dashboard |
| `/` | Focus tab filter search | Dashboard |
| `R` | Refresh open tabs | Dashboard |
| `Ctrl/Cmd + K` | Open the Quick Switcher to find and jump to a tab | Dashboard |
| `Ctrl/Cmd + K` | Open the Quick Switcher to find and jump to a tab | Popup / Sidebar |
| `T` | Cycle theme (Light → Dark → System) | Dashboard |
| `Escape` | Close open color-swatch popover | Dashboard |
| `Enter` | Add todo (in To-Do add, tags, or due field) | Dashboard |
| `Enter` / `Escape` | Save / cancel inline todo edit or todo details dialog | Dashboard |

## 🚀 Installation

### From Chrome Web Store
[Browser Kanban – Visual Tab Manager & Tab Organizer](https://chromewebstore.google.com/detail/browser-kanban-%E2%80%93-visual-t/achgbkoodbkbbmjlmmhcmcnbnbokkepm)

### Manual Installation (Developer Mode)

1. Download or clone this repository.
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable **Developer mode** (toggle in top-right corner)
4. Click **Load unpacked**
5. Select the `browser_kanban` directory
6. The extension icon should appear in your toolbar!

## 📖 Usage

### Sidebar / Popup (Extension Icon)

By default, clicking the toolbar icon opens the **sidebar panel**. You can switch to **popup tab** mode in Settings → Appearance → "Toolbar icon opens".

- Select or type a group name, then click **Add Page to Group** (or press `Ctrl+S`) to add the current tab to that group.
- Switch to **Multiple Tabs** mode to batch-add tabs from the current window (or all windows — configurable in Settings).
- Search tag groups with the inline search field.
- **Click a tag group** to open all its tabs in a new window.
- Navigate to the **Dashboard** from the footer button.

### Dashboard (Kanban Board)
- **Left Panel**: Shows all open browser tabs grouped by window. Filter tabs with the search bar.
- **Stats Bar**: Live counters for tabs, groups, windows, and duplicate tabs.
- **Right Panel**: Kanban board with state columns. Search groups with the filter bar.
- **Drag tabs** from the left panel onto group cards to add them directly.
- **Drag tabs onto a column** (not a card) to open a group picker — choose an existing group or create a new one. New groups are automatically placed in the target column's state.
- **Drag group cards** between state columns to change their workflow state.
- **Reorder columns** by grabbing the ⠿ grip handle in a column header and dragging it to a new position. The new order is saved automatically.
- **Click a group card** to open a detail modal showing all tabs with open/remove actions and a notes editor.
- **Group actions** (hover a card): Rename, Pin, Open All, Deduplicate, Remove Stale Tabs, Note, Archive, Delete.
- **Duplicate Detection**: Tabs open in multiple windows are flagged with a yellow "DUP" badge.

### To-Do Column
- Type in **Add a todo…** and press `Enter`. Click the calendar toggle next to the input to optionally set tags and a complete-by date while adding.
- Hover a todo to **add a sub-todo** (`+`), open **details** (calendar icon: title, tags, complete-by), **edit**, or **delete**. Deleting a todo with sub-todos asks for confirmation.
- Click any `#tag` chip to filter the column by that tag; click it again or the ✕ in the filter bar to clear.
- Use **Clear done** in the column header to remove completed items.

### Trash & Archive
- **Trash Page**: Deleted groups are kept for a configurable number of days (default 15). Restore or permanently delete them.
- **Archive Page**: View and restore previously archived groups.

## ⚙️ Settings

Open Settings via the Dashboard toolbar or the options page (`chrome://extensions/` → Details → Extension options).

| Setting | Default | Description |
|---------|---------|-------------|
| **Toolbar icon opens** | Sidebar | Choose between **Sidebar** panel or **Popup tab** when clicking the extension icon |
| **Theme** | System | Light, Dark, or follow the OS system preference |
| **Default project tag** | _(none)_ | Pre-fills the project tag when saving sessions |
| **Show [TAG] prefix in tab title** | Off | Prepends group name badges to browser tab titles |
| **Multiple tabs scope** | Current window | Tabs listed in "Multiple Tabs" mode: current window or all windows |
| **Auto-Snapshot** | Off | Periodically save all open tabs as a backup session |
| **Snapshot interval** | 30 min | How often to take automatic snapshots (1–1440 min) |
| **Max snapshots kept** | 10 | Older auto-snapshots are purged when the limit is reached |
| **Trash retention** | 15 days | Deleted groups are purged after this many days |
| **Show badge count** | On | Real-time tab count badge on the toolbar icon |
| **Tab aging** | On | Visually mark tabs idle beyond the threshold |
| **Aging threshold** | 3 days | Tabs idle this long are marked warm; 2× stale; 3× ancient |
| **Highlight duplicate tabs** | On | Show "DUP" badge and yellow border on duplicate open tabs |
| **Card tab preview count** | 4 | Number of tab chips shown per group card (1–10) |
| **Show To-Do column** | On | Display the To-Do column on the dashboard (todos are kept when hidden) |
| **Notify when a todo is overdue** | On | Browser notification when a todo's complete-by time passes and it isn't done (requires the To-Do column to be enabled) |
| **Toast duration** | 2.8 sec | How long toast notifications remain visible |
| **Kanban states** | 4 defaults | Up to 5 workflow columns with custom name and color |

## 🛠️ Development

### Project Structure

```
browser_kanban/
├── manifest.json        # Extension configuration and permissions
├── background.js        # Service worker: tab events, badge, snapshots, side panel behavior
├── sidebar.html         # Sidebar panel UI (default toolbar action)
├── sidebar.js           # Logic for the sidebar panel
├── popup.html           # Popup tab UI (alternate toolbar action)
├── popup.js             # Logic for the popup tab
├── dashboard.html       # Main Kanban board UI
├── dashboard.js         # Logic for the Kanban board
├── options.html         # Settings page UI
├── options.js           # Logic for settings
├── archive.html         # UI for archived groups
├── archive.js           # Logic for the archive page
├── trash.html           # UI for deleted groups
├── trash.js             # Logic for the trash page
├── theme.js             # Shared theme manager (light/dark/system)
├── todo.js              # Pure To-Do model helpers (shared by background.js, dashboard.js and tests)
├── icons/               # Extension icons (16/48/128)
├── tests/               # Jest unit + Playwright integration tests
├── package.json         # Test scripts and dev dependencies
├── jest.config.js       # Jest configuration (unit tests)
├── playwright.config.js # Playwright configuration (integration tests)
├── TESTING.md           # Detailed testing guide
├── LICENSE              # MIT License
└── README.md            # This file
```

### Key Files
- **manifest.json**: Defines permissions (`tabs`, `storage`, `alarms`, `scripting`, `sidePanel`, `notifications`), the background service worker, the default side panel path (`sidebar.html`), and the options page.
- **background.js**: Core service worker. Manages tab badge count, auto-snapshots via `chrome.alarms`, tag badge injection via `chrome.scripting`, session/group CRUD, side panel vs. popup mode switching based on the `popupMode` setting, and overdue To-Do checks (1-minute `todo-due-check` alarm plus storage-change triggers, serialized to avoid duplicate notifications).
- **todo.js**: Framework-free To-Do model — create/add/toggle/edit/delete, tags, due-date status, overdue detection and notification de-duplication (`todoNotified` map). Loaded via `importScripts` in the service worker and exported via `module.exports` for Jest.
- **sidebar.js / popup.js**: Identical feature set — add tabs to groups, browse tag groups, switch to multi-tab mode. `sidebar.js` is rendered in the Chrome side panel; `popup.html` opens as a regular tab when popup mode is selected.
- **dashboard.js**: Main application logic for the Kanban board — drag-and-drop, state management, group pinning, notes, deduplication, stale-tab cleanup, filtering, and the To-Do column UI (persisted in `chrome.storage.local` under `todos`).
- **options.js**: Manages all user-configurable settings, including the popup/sidebar mode toggle, Kanban states, auto-snapshot intervals, and To-Do column/notification toggles.
- **theme.js**: Shared IIFE module that applies and cross-page syncs the selected theme (`light`/`dark`/`system`) via `chrome.storage.sync`.

### Permissions
- `tabs`: Read all open tabs and track activation for aging.
- `storage`: Persist groups, sessions, settings, and notes via `chrome.storage.local`; theme via `chrome.storage.sync`.
- `alarms`: Schedule periodic auto-snapshots and the periodic overdue To-Do check.
- `scripting`: Inject tag badge prefixes into tab titles.
- `sidePanel`: Open and control the Chrome side panel.
- `notifications`: Show overdue To-Do reminders.
- `host_permissions` (`<all_urls>`): Required by `scripting` to run on any page.

## 🧪 Testing

Tests live in the `tests/` directory. Unit tests run with **Jest**; integration tests run with **Playwright** against a real Chrome instance with the extension loaded. See `TESTING.md` for full setup and troubleshooting.

```
tests/
├── unit/
│   ├── generateId.test.js            # ID generation uniqueness and format
│   ├── buildUrlToTagMap.test.js      # URL→tag mapping from background.js
│   ├── deleteProjectSessions.test.js # Session filter logic
│   ├── importExportSessions.test.js  # Session import/export data transforms
│   ├── sidebarHelpers.test.js        # getGroupColor, escapeHtml, getGroupStateName
│   ├── tagGroupImportExport.test.js  # Tag group import/export, rename, dedup
│   ├── renderMarkdown.test.js        # Markdown renderer (Bug 1 & 4 regressions)
│   ├── trashAndArchive.test.js       # Trash restore + archive cleanup (Bug 2 & 5)
│   └── todo.test.js                  # To-Do model: sub-todos, toggle, tags, due status, overdue notifications
└── integration/
    ├── helpers/
    │   └── extensionHelper.js        # Launch Chrome with extension, seed/read storage, open sidebar
    ├── sessions.test.js
    ├── sidebar.test.js
    ├── storage.test.js
    └── tagGroups.test.js
```

```bash
npm install                          # first time only
npx playwright install chromium      # first time only (integration tests)

npm run test:unit                    # Jest unit tests
npm run test:integration             # Playwright integration tests
npm test                             # unit, then integration
```

## 📊 Version History

### v1.5.0 — Quick Switcher Everywhere & Auto-Suspend

#### New Features
- **Quick Switcher in the sidebar and popup**: The same `Ctrl/Cmd+K` fuzzy tab search from the dashboard now works in the sidebar and the popup, with a **Quick Switch** button in the footer, matching the dashboard. It searches tabs across all windows and switches to the selected tab (and its window) on `Enter`.
- **Auto-suspend idle tabs**: A new opt-in setting in the Tab Aging section of Settings. When on, a 30-minute background check discards tabs idle longer than the aging threshold (default 3 days) to free memory. Discarded tabs reload when clicked; pinned, audible, active, and non-web tabs are never suspended, and tabs with no recorded visit are left alone. Off by default, no new permissions.

#### Internal
- New shared modules `switcher_ui.js` (panel wiring, reused by sidebar and popup) and `switcher.css`, plus `tab_suspend.js` (pure suspend rules, loaded by the background worker). Covered by `tests/unit/switcherEverywhere.test.js` and `tests/unit/tabSuspend.test.js`.

### v1.4.0 — Quick Switcher & Smart Group Suggestions

#### New Features
- **Quick Switcher**: Press `Ctrl/Cmd+K` anywhere on the dashboard to fuzzy-search open tabs by title, domain, or URL. Arrow keys move through results, `Enter` switches to the selected tab (and its window).
- **Smart Group Suggestions**: When 3 or more ungrouped tabs share one domain, a chip appears above the board (e.g. "GitHub — github.com — 3 tabs"). One click creates the group; dismissing a domain is remembered and never auto-creates groups.
- **Help Tutorial**: A step-by-step first-run tour covering open tabs, the board, the Quick Switcher, group suggestions, and the To-Do column. It shows once on first run and is replayable anytime from the **Help** button in the top bar.
- **To-Do column redesign**: The column now stands apart from group columns with a purple tint, a colored top border, and a checkmark badge in the header. It also has a visible **Add** button, a completion progress bar with a "N of M done" count, and an **All / Open / Done** filter.

#### Fixes
- **Favicon errors violating the Content Security Policy**: Favicon `<img>` tags used inline `onerror` handlers, which Manifest V3 blocks, so every failed favicon logged a CSP violation and the globe fallback never showed. All inline handlers were removed in favor of one delegated error listener; a regression test scans every shipped file for inline handlers.
- **Suggestion chips not appearing on new tabs**: Suggestions were only recomputed when the board re-rendered, so opening a third same-domain tab (or pressing Refresh / `R`) never showed the chip. Tab open/close/navigate events and refresh actions now re-render suggestions live.

#### Internal
- New shared pure-logic modules `tab_search.js` and `group_suggestions.js`, covered by `tests/unit/tabSearch.test.js` and `tests/unit/groupSuggestions.test.js`; regression tests for the CSP fix (`noInlineHandlers.test.js`) and live suggestion refresh (`suggestionRefresh.test.js`).

### v1.3.0 — To-Do Column & Overdue Notifications

#### New Features
- **To-Do column** on the dashboard with up to 10 sub-todos per todo, progress counter, inline editing, and "Clear done".
- **Tags** on todos and sub-todos with click-to-filter and tag suggestions.
- **Complete-by date/time** with quick presets, due-soon/overdue indicators, and an overdue count in the column header.
- **Overdue browser notifications** (new `notifications` permission), de-duplicated per due time, summarized when more than 3 are overdue; clicking opens the dashboard.
- **Settings**: "Show To-Do column" and "Notify when a todo is overdue" toggles.
- **Stale tab cleanup** button on group cards and a **large group warning** for groups with 30+ tabs.

#### Internal
- New shared `todo.js` model loaded by the service worker and dashboard, covered by `tests/unit/todo.test.js`.

### v1.2.0 — UI/UX Overhaul & Drag-and-Drop Improvements

#### New Features
- **Column reordering via drag-and-drop**: Grab the ⠿ grip handle in any column header and drag it to a new position. Order is persisted via settings.
- **Tab drop onto columns**: Dragging a tab from the left panel onto an empty area of a state column opens a group picker. The picked/created group is automatically placed in that column's state.
- **Theme cycle button**: A sun/moon icon button in the top bar cycles through Light → Dark → System themes with a single click.
- **`T` keyboard shortcut**: Cycles theme from anywhere on the dashboard (when not typing in an input).
- **`Escape` keyboard shortcut**: Closes any open color-swatch popover.

#### UI/UX Polish
- Gradient purple logo badge in the top bar.
- Card entry animation — new cards fade and slide in smoothly.
- Card hover lifts with `translateY(-2px)` and a larger drop shadow; dragging card shows tilt+scale effect.
- Column insert indicator: target column highlights with a left-side primary border and subtle scale when a column is dragged over it.
- Dragging column fades to 40% opacity so the reorder position is visually clear.
- Improved empty-state layout with a title and hint text instead of a plain italic string.
- Board uses `scroll-snap-type: x proximity` for cleaner horizontal scrolling between columns.
- Refined top bar: transparent borders on buttons that appear on hover, visual divider separating utility actions.
- Add-group button has a drop shadow and press-scale active state.
- Archive hover color now uses the warning yellow theme color.
- Stat chip hover turns the primary accent color for visual feedback.
- Toast notifications use a spring easing curve and rounded `border-radius-lg`.
- Scrollbar thumbs use a pill shape (`border-radius: 10px`).
- CSS `--transition` variable unifies animation timing across all interactive elements.
- Dark mode background darkened to `#0a0f1e` for higher contrast.
- `--shadow-lg` variable added for card hover and toast shadows.

### v1.1.1 — Bug Fixes
- **Fix: Markdown links broken in group notes** — Links written as `[text](url)` were silently dropped because the HTML-escape pass ran before the link regex, mangling URL delimiters. Links, headers, blockquotes, and list items are now processed before the plain-text escape.
- **Fix: List markers matching inside HTML attributes** — The unordered list regex could accidentally match `-` or `*` characters inside HTML tag attributes (e.g. `stroke-linecap`), corrupting rendered output. The regex is now anchored to the start of the line.
- **Fix: Trash restore losing group color, state and pinned status** — Restoring a group from Trash would bring back its tabs but not its `tagGroupMeta` (kanban state, color, pinned flag). The group always reappeared in "Backlog" with the wrong color. The delete step now saves `meta` into the trashed item, and restore writes it back.
- **Fix: Double-submit race on Add to Group button** — `loadData()` was called without `await` after saving a tab, causing the Save button to be re-enabled before the data reload finished. A rapid second click could create duplicate entries. Fixed in both `popup.js` and `sidebar.js`.
- **Fix: Archive leaving orphaned icons and stale tab-title badges** — Archiving a group did not remove its entry from `tagGroupIcons` or its URL→tag mappings in `taggedTabs`. Over time this caused storage bloat and stale `[TAG]` prefixes in tab titles. Both are now cleaned up in the `ARCHIVE_TAG_GROUP` handler.

### v1.1.0
- Sidebar panel and popup tab modes (user-selectable in Settings)
- Group pinning, notes, and deduplication
- Tab aging indicators
- Duplicate tab detection and bulk close
- Export/Import for sessions and tag groups
- Kanban search bar
- Multi-window tab grouping
- Card hover effects and improved empty states

### v1.0.0
- Initial release
- Kanban board for tab group management
- Drag-and-drop groups and tabs
- Configurable workflow states
- Session saving and restoration
- Trash and Archive system
- Light/Dark/System theme support
- Auto-Snapshot with alarm scheduling

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

```
MIT License

Copyright (c) 2025 Vinay Chowdary Duvvada

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
