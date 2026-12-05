// Static checks for the dashboard help tutorial (first run, replayable from the Help button). Run: npx jest tests/unit/tutorial.test.js No Chrome APIs, no DOM: reads the shipped files as text.
const fs = require('fs');
const path = require('path');

const DIR = path.join(__dirname, '..', '..');
const html = fs.readFileSync(path.join(DIR, 'dashboard.html'), 'utf8');
const js = fs.readFileSync(path.join(DIR, 'dashboard.js'), 'utf8');

describe('help tutorial', () => {
  test('dashboard has a Help button in the top bar', () => {
    expect(html).toContain('id="help-btn"');
  });

  test('dashboard has the tutorial overlay markup with all controls', () => {
    expect(html).toContain('id="tutorial-overlay"');
    expect(html).toContain('id="tutorial-icon"');
    expect(html).toContain('id="tutorial-title"');
    expect(html).toContain('id="tutorial-body"');
    expect(html).toContain('id="tutorial-dots"');
    expect(html).toContain('id="tutorial-next"');
    expect(html).toContain('id="tutorial-skip"');
    expect(html).toContain('id="tutorial-close"');
  });

  test('the tutorial covers the board, Quick Switcher, suggestions and to-dos', () => {
    expect(js).toContain('Welcome to Browser Kanban!');
    expect(js).toContain('Quick Switcher');
    expect(js).toContain('Smart Group Suggestions');
    expect(js).toContain('To-Do Column & More');
  });

  test('the tutorial shows on first run and remembers it was seen', () => {
    expect(js).toContain('kanbanTutorialSeen');
    expect(js).toContain('function showTutorial()');
    expect(js).toContain('function closeTutorial()');
  });

  test('the to-do column has a visible Add button and a status filter', () => {
    expect(js).toContain('todo-add-submit');
    expect(js).toContain('todo-status-filter-btn');
    expect(js).toContain("todoStatusFilter = 'all'");
  });
});
