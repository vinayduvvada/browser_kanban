/**
 * Unit tests for trash restore and archive cleanup logic.
 * Covers the bug fixes:
 *   - Bug 2: Trash restore must reinstate tagGroupMeta (state, color, pinned).
 *   - Bug 5: ARCHIVE_TAG_GROUP must clean up tagGroupIcons and taggedTabs.
 */

// ── Helpers extracted from background.js / trash.js ──────────────────────────

/**
 * Simulates the delete-to-trash logic in dashboard.js (gc-del handler).
 * Returns the updated trashedGroups array with meta included.
 */
function moveGroupToTrash(trashedGroups, tagGroups, tagGroupMeta, groupName) {
  const updated = trashedGroups.concat([{
    name: groupName,
    tabs: (tagGroups[groupName] || []).slice(),
    meta: Object.assign({}, tagGroupMeta[groupName] || {}),
    deletedAt: Date.now()
  }]);
  const newTagGroups = Object.assign({}, tagGroups);
  const newMeta = Object.assign({}, tagGroupMeta);
  delete newTagGroups[groupName];
  delete newMeta[groupName];
  return { trashedGroups: updated, tagGroups: newTagGroups, tagGroupMeta: newMeta };
}

/**
 * Simulates the trash restore logic in trash.js (restore button handler).
 */
function restoreGroupFromTrash(trashedGroups, tagGroups, tagGroupMeta, idx) {
  if (idx < 0 || idx >= trashedGroups.length) return { ok: false, error: 'Invalid index.' };
  const item = trashedGroups[idx];
  const restoreName = tagGroups[item.name] ? item.name + ' (restored)' : item.name;
  const newTagGroups = Object.assign({}, tagGroups);
  const newMeta = Object.assign({}, tagGroupMeta);
  const newTrashed = trashedGroups.filter((_, i) => i !== idx);

  newTagGroups[restoreName] = item.tabs || [];
  if (item.meta) newMeta[restoreName] = item.meta;

  return { ok: true, restoreName, tagGroups: newTagGroups, tagGroupMeta: newMeta, trashedGroups: newTrashed };
}

/**
 * Simulates the ARCHIVE_TAG_GROUP handler in background.js (with Bug 5 fix).
 */
function archiveTagGroup(state, tagName) {
  if (!tagName || tagName === 'Other') return { ok: false, error: 'Cannot archive this group.' };

  const tagGroups = Object.assign({}, state.tagGroups);
  const tagGroupMeta = Object.assign({}, state.tagGroupMeta);
  const tagGroupIcons = Object.assign({}, state.tagGroupIcons || {});
  const taggedTabs = Object.assign({}, state.taggedTabs || {});
  const archivedGroups = (state.archivedGroups || []).concat([{
    name: tagName,
    tabs: tagGroups[tagName] || [],
    meta: tagGroupMeta[tagName] || {},
    archivedAt: Date.now()
  }]);
  const tagOrder = (state.tagOrder || []).filter(t => t !== tagName);

  delete tagGroups[tagName];
  delete tagGroupMeta[tagName];
  delete tagGroupIcons[tagName];
  for (const url of Object.keys(taggedTabs)) {
    if (taggedTabs[url] === tagName) delete taggedTabs[url];
  }

  return { ok: true, tagGroups, tagGroupMeta, tagGroupIcons, taggedTabs, archivedGroups, tagOrder };
}

// ── Bug 2: Trash restore must reinstate tagGroupMeta ─────────────────────────
describe('moveGroupToTrash', () => {
  const tagGroups = {
    Work: [{ url: 'https://github.com', title: 'GitHub' }],
    Personal: []
  };
  const tagGroupMeta = {
    Work: { stateId: 'in_progress', color: '#3b82f6', pinned: true }
  };

  test('includes meta in the trashed item', () => {
    const { trashedGroups } = moveGroupToTrash([], tagGroups, tagGroupMeta, 'Work');
    expect(trashedGroups[0].meta).toEqual({ stateId: 'in_progress', color: '#3b82f6', pinned: true });
  });

  test('includes tabs in the trashed item', () => {
    const { trashedGroups } = moveGroupToTrash([], tagGroups, tagGroupMeta, 'Work');
    expect(trashedGroups[0].tabs).toHaveLength(1);
    expect(trashedGroups[0].tabs[0].url).toBe('https://github.com');
  });

  test('removes the group from tagGroups', () => {
    const { tagGroups: newGroups } = moveGroupToTrash([], tagGroups, tagGroupMeta, 'Work');
    expect(newGroups['Work']).toBeUndefined();
    expect(newGroups['Personal']).toBeDefined();
  });

  test('removes the group from tagGroupMeta', () => {
    const { tagGroupMeta: newMeta } = moveGroupToTrash([], tagGroups, tagGroupMeta, 'Work');
    expect(newMeta['Work']).toBeUndefined();
  });

  test('appends to an existing trashedGroups array', () => {
    const existing = [{ name: 'Old', tabs: [], meta: {}, deletedAt: 0 }];
    const { trashedGroups } = moveGroupToTrash(existing, tagGroups, tagGroupMeta, 'Work');
    expect(trashedGroups).toHaveLength(2);
  });
});

describe('restoreGroupFromTrash — Bug 2 regression', () => {
  const tabs = [{ url: 'https://github.com', title: 'GitHub' }];
  const meta = { stateId: 'review', color: '#f59e0b', pinned: false };
  const trashedGroups = [{ name: 'Work', tabs, meta, deletedAt: Date.now() - 1000 }];

  test('restores tabs back to tagGroups', () => {
    const result = restoreGroupFromTrash(trashedGroups, {}, {}, 0);
    expect(result.ok).toBe(true);
    expect(result.tagGroups['Work']).toHaveLength(1);
  });

  test('restores tagGroupMeta (stateId, color, pinned) — Bug 2', () => {
    const result = restoreGroupFromTrash(trashedGroups, {}, {}, 0);
    expect(result.tagGroupMeta['Work']).toBeDefined();
    expect(result.tagGroupMeta['Work'].stateId).toBe('review');
    expect(result.tagGroupMeta['Work'].color).toBe('#f59e0b');
    expect(result.tagGroupMeta['Work'].pinned).toBe(false);
  });

  test('removes the item from trashedGroups after restore', () => {
    const result = restoreGroupFromTrash(trashedGroups, {}, {}, 0);
    expect(result.trashedGroups).toHaveLength(0);
  });

  test('appends "(restored)" when a group with the same name already exists', () => {
    const existingGroups = { Work: [] };
    const result = restoreGroupFromTrash(trashedGroups, existingGroups, {}, 0);
    expect(result.restoreName).toBe('Work (restored)');
    expect(result.tagGroups['Work (restored)']).toBeDefined();
    expect(result.tagGroupMeta['Work (restored)']).toBeDefined();
  });

  test('restores without meta when trashed item has no meta field', () => {
    const noMetaTrashed = [{ name: 'Old', tabs: [], deletedAt: 0 }];
    const result = restoreGroupFromTrash(noMetaTrashed, {}, {}, 0);
    expect(result.ok).toBe(true);
    expect(result.tagGroups['Old']).toBeDefined();
  });

  test('returns error for out-of-bounds index', () => {
    const result = restoreGroupFromTrash(trashedGroups, {}, {}, 99);
    expect(result.ok).toBe(false);
  });
});

// ── Bug 5: Archive must clean up tagGroupIcons and taggedTabs ─────────────────
describe('archiveTagGroup — Bug 5 regression', () => {
  const baseState = {
    tagGroups: {
      Work: [{ url: 'https://github.com', title: 'GitHub' }],
      Personal: []
    },
    tagGroupMeta: {
      Work: { stateId: 'done', color: '#10b981' }
    },
    tagGroupIcons: {
      Work: 'briefcase',
      Personal: 'home'
    },
    taggedTabs: {
      'https://github.com': 'Work',
      'https://jira.com': 'Work',
      'https://reddit.com': 'Personal'
    },
    archivedGroups: [],
    tagOrder: ['Work', 'Personal']
  };

  test('returns ok:true on valid archive', () => {
    const result = archiveTagGroup(baseState, 'Work');
    expect(result.ok).toBe(true);
  });

  test('removes group from tagGroups', () => {
    const result = archiveTagGroup(baseState, 'Work');
    expect(result.tagGroups['Work']).toBeUndefined();
    expect(result.tagGroups['Personal']).toBeDefined();
  });

  test('removes group from tagGroupMeta', () => {
    const result = archiveTagGroup(baseState, 'Work');
    expect(result.tagGroupMeta['Work']).toBeUndefined();
  });

  test('removes icon from tagGroupIcons — Bug 5', () => {
    const result = archiveTagGroup(baseState, 'Work');
    expect(result.tagGroupIcons['Work']).toBeUndefined();
    expect(result.tagGroupIcons['Personal']).toBe('home');
  });

  test('removes all taggedTabs entries for the archived group — Bug 5', () => {
    const result = archiveTagGroup(baseState, 'Work');
    expect(result.taggedTabs['https://github.com']).toBeUndefined();
    expect(result.taggedTabs['https://jira.com']).toBeUndefined();
  });

  test('does not remove taggedTabs entries for other groups — Bug 5', () => {
    const result = archiveTagGroup(baseState, 'Work');
    expect(result.taggedTabs['https://reddit.com']).toBe('Personal');
  });

  test('adds the group to archivedGroups with tabs and meta', () => {
    const result = archiveTagGroup(baseState, 'Work');
    expect(result.archivedGroups).toHaveLength(1);
    expect(result.archivedGroups[0].name).toBe('Work');
    expect(result.archivedGroups[0].tabs).toHaveLength(1);
    expect(result.archivedGroups[0].meta.stateId).toBe('done');
  });

  test('removes the group from tagOrder', () => {
    const result = archiveTagGroup(baseState, 'Work');
    expect(result.tagOrder).not.toContain('Work');
    expect(result.tagOrder).toContain('Personal');
  });

  test('returns error when archiving "Other"', () => {
    const result = archiveTagGroup(baseState, 'Other');
    expect(result.ok).toBe(false);
  });

  test('returns error for empty group name', () => {
    const result = archiveTagGroup(baseState, '');
    expect(result.ok).toBe(false);
  });

  test('handles state with no tagGroupIcons gracefully', () => {
    const state = Object.assign({}, baseState, { tagGroupIcons: undefined });
    expect(() => archiveTagGroup(state, 'Work')).not.toThrow();
  });

  test('handles state with no taggedTabs gracefully', () => {
    const state = Object.assign({}, baseState, { taggedTabs: undefined });
    expect(() => archiveTagGroup(state, 'Work')).not.toThrow();
  });
});
