// Regression test: escapeHtml must escape double and single quotes, not just & < >. Run: npx jest tests/unit/escapeHtml.test.js The dashboard builds tab rows with innerHTML, putting tab titles, URLs and favicon URLs inside double-quoted attributes. The old helper used textContent/innerHTML, which leaves quotes raw, so a favicon URL containing a quote (for example an inline SVG data URL) broke out of its src attribute and created a real inline onerror handler, which the extension content security policy then blocked on every render. Pure logic only: the helper is extracted from each shipped file and run in node.
const fs = require('fs');
const path = require('path');

const DIR = path.join(__dirname, '..', '..');

function loadEscapeHtml(file) {
  const src = fs.readFileSync(path.join(DIR, file), 'utf8');
  const m = src.match(/function escapeHtml\(str\) \{[^}]+\}/);
  expect(m).not.toBeNull();
  const fn = eval('(' + m[0].replace('function escapeHtml', 'function') + ')');
  return fn;
}

describe('escapeHtml', () => {
  ['dashboard.js', 'sidebar.js', 'popup.js'].forEach((file) => {
    test(file + ' escapes quotes as well as & < >', () => {
      const escapeHtml = loadEscapeHtml(file);
      expect(escapeHtml('a"b\'c<d>&e')).toBe('a&quot;b&#39;c&lt;d&gt;&amp;e');
      expect(escapeHtml(null)).toBe('');
      expect(escapeHtml(undefined)).toBe('');
    });

    test(file + ' keeps a quoted favicon URL inside one attribute', () => {
      const escapeHtml = loadEscapeHtml(file);
      const fav = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" onerror="alert(1)"><text>x</text></svg>';
      const escaped = escapeHtml(fav);
      expect(escaped).not.toContain('"');
      expect(escaped).toContain('&quot;');
    });
  });
});
