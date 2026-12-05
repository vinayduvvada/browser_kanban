/**
 * Static check: no shipped file may contain an inline event handler
 * attribute (onclick, onerror, ...) or a javascript: URL. The extension
 * content security policy blocks inline handlers, so favicon fallbacks and
 * clicks must all go through addEventListener. A favicon <img> with an
 * onerror attribute logs a CSP violation every time the image fails to
 * load, and the fallback never runs.
 */
const fs = require('fs');
const path = require('path');

const DIR = path.join(__dirname, '..', '..');
const FILES = [
  'dashboard.js', 'dashboard.html',
  'sidebar.js', 'sidebar.html',
  'popup.js', 'popup.html',
  'background.js', 'tab_search.js', 'group_suggestions.js',
  'todo.js', 'theme.js', 'options.js', 'options.html',
  'trash.js', 'trash.html', 'archive.js', 'archive.html',
];

const INLINE_HANDLER = /\s(onclick|ondblclick|oncontextmenu|onmousedown|onmouseup|onmouseover|onmouseout|onmouseenter|onmouseleave|onkeydown|onkeyup|onkeypress|onfocus|onblur|onchange|oninput|onsubmit|onerror|onload|ondragstart|ondragover|ondragleave|ondrop|ondragend|onscroll|onresize|onwheel|oncopy|onpaste|oncut)\s*=/i;

describe('no inline event handlers in shipped files', () => {
  FILES.forEach((file) => {
    test(file + ' has no inline event handler attribute', () => {
      const full = path.join(DIR, file);
      if (!fs.existsSync(full)) return;
      const src = fs.readFileSync(full, 'utf8');
      expect(INLINE_HANDLER.test(src)).toBe(false);
    });

    test(file + ' has no javascript: URL', () => {
      const full = path.join(DIR, file);
      if (!fs.existsSync(full)) return;
      const src = fs.readFileSync(full, 'utf8');
      expect(src.toLowerCase().includes('javascript:')).toBe(false);
    });
  });
});
