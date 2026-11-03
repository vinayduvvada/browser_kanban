/**
 * Unit tests for renderMarkdown() — extracted from dashboard.js.
 * Covers all supported Markdown syntax and validates the bug-fixes:
 *   - Bug 1: Links must be preserved even when surrounding text is HTML-escaped.
 *   - Bug 4: List markers must NOT match inside HTML tag attributes.
 */

function escapeHtml(str) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
  return (str || '').replace(/[&<>"]/g, c => map[c]);
}

function renderMarkdown(text) {
  if (!text) return '';
  var html = text;

  html = html.replace(/```([\s\S]*?)```/g, function (_, code) {
    return '<pre><code>' + escapeHtml(code.trim()) + '</code></pre>';
  });

  html = html.replace(/`([^`]+)`/g, function (_, code) {
    return '<code>' + escapeHtml(code) + '</code>';
  });

  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, function (_, linkText, url) {
    return '<a href="' + escapeHtml(url) + '" target="_blank" rel="noopener">' + escapeHtml(linkText) + '</a>';
  });

  html = html.replace(/^### (.+)$/gm, function (_, content) { return '<h3>' + escapeHtml(content) + '</h3>'; });
  html = html.replace(/^## (.+)$/gm, function (_, content) { return '<h2>' + escapeHtml(content) + '</h2>'; });
  html = html.replace(/^# (.+)$/gm, function (_, content) { return '<h1>' + escapeHtml(content) + '</h1>'; });

  html = html.replace(/^> (.+)$/gm, function (_, content) { return '<blockquote>' + escapeHtml(content) + '</blockquote>'; });

  html = html.replace(/^[ \t]*[-*] (.+)$/gm, function (_, content) { return '<li>' + escapeHtml(content) + '</li>'; });
  html = html.replace(/(<li>[\s\S]*?<\/li>\n?)+/g, function (match) { return '<ul>' + match + '</ul>'; });

  html = html.replace(/(?:<[^>]*>)|([^<]+)/g, function (match, plainText) {
    if (plainText !== undefined) return escapeHtml(plainText);
    return match;
  });

  html = html.replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>');
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');

  html = html.replace(/\n/g, '<br>');
  html = html.replace(/(<\/(h[123]|pre|blockquote|ul)>)<br>/g, '$1');

  return html;
}

// ── Bug 1 regression: links must survive the plain-text escape pass ──────────
describe('renderMarkdown — links (Bug 1 regression)', () => {
  test('renders a simple markdown link as an <a> tag', () => {
    const out = renderMarkdown('[GitHub](https://github.com)');
    expect(out).toContain('<a href="https://github.com"');
    expect(out).toContain('GitHub');
  });

  test('link href is correctly formed and not HTML-escaped into broken text', () => {
    const out = renderMarkdown('[Open](https://example.com/path?a=1&b=2)');
    expect(out).toContain('href="https://example.com/path?a=1&amp;b=2"');
    expect(out).not.toContain('href="https://example.com/path?a=1');
  });

  test('link text is HTML-escaped to prevent XSS', () => {
    const out = renderMarkdown('[<script>](https://x.com)');
    expect(out).not.toContain('<script>');
    expect(out).toContain('&lt;script&gt;');
  });

  test('link opens in a new tab with rel=noopener', () => {
    const out = renderMarkdown('[Link](https://example.com)');
    expect(out).toContain('target="_blank"');
    expect(out).toContain('rel="noopener"');
  });

  test('multiple links on the same line are both rendered', () => {
    const out = renderMarkdown('[A](https://a.com) and [B](https://b.com)');
    expect(out).toContain('href="https://a.com"');
    expect(out).toContain('href="https://b.com"');
  });

  test('plain text before and after a link is preserved', () => {
    const out = renderMarkdown('See [here](https://x.com) for details.');
    expect(out).toContain('See ');
    expect(out).toContain('for details.');
  });

  test('returns empty string for empty input', () => {
    expect(renderMarkdown('')).toBe('');
    expect(renderMarkdown(null)).toBe('');
  });
});

// ── Bug 4 regression: list markers must not match inside HTML attributes ─────
describe('renderMarkdown — lists (Bug 4 regression)', () => {
  test('renders a simple unordered list item', () => {
    const out = renderMarkdown('- Item one');
    expect(out).toContain('<li>Item one</li>');
    expect(out).toContain('<ul>');
  });

  test('renders * prefix as a list item', () => {
    const out = renderMarkdown('* Item two');
    expect(out).toContain('<li>Item two</li>');
  });

  test('multiple consecutive list items are wrapped in a single <ul>', () => {
    const out = renderMarkdown('- Alpha\n- Beta\n- Gamma');
    const ulCount = (out.match(/<ul>/g) || []).length;
    expect(ulCount).toBe(1);
    expect(out).toContain('<li>Alpha</li>');
    expect(out).toContain('<li>Beta</li>');
    expect(out).toContain('<li>Gamma</li>');
  });

  test('a dash inside a word (e.g. stroke-linecap) is NOT treated as a list item', () => {
    const out = renderMarkdown('stroke-linecap attribute');
    expect(out).not.toContain('<li>');
    expect(out).not.toContain('<ul>');
    expect(out).toContain('stroke-linecap');
  });

  test('a dash mid-sentence is not converted to a list item', () => {
    const out = renderMarkdown('This is a non-breaking dash.');
    expect(out).not.toContain('<li>');
  });

  test('non-list lines are not wrapped in ul/li', () => {
    const out = renderMarkdown('Just plain text here.');
    expect(out).not.toContain('<ul>');
    expect(out).not.toContain('<li>');
  });
});

// ── Headers ───────────────────────────────────────────────────────────────────
describe('renderMarkdown — headers', () => {
  test('renders # as h1', () => {
    expect(renderMarkdown('# Title')).toContain('<h1>Title</h1>');
  });

  test('renders ## as h2', () => {
    expect(renderMarkdown('## Section')).toContain('<h2>Section</h2>');
  });

  test('renders ### as h3', () => {
    expect(renderMarkdown('### Sub')).toContain('<h3>Sub</h3>');
  });

  test('header content is HTML-escaped', () => {
    const out = renderMarkdown('# <Danger>');
    expect(out).toContain('&lt;Danger&gt;');
    expect(out).not.toContain('<Danger>');
  });
});

// ── Inline code ───────────────────────────────────────────────────────────────
describe('renderMarkdown — inline code', () => {
  test('wraps backtick content in <code>', () => {
    const out = renderMarkdown('Use `const x = 1`');
    expect(out).toContain('<code>const x = 1</code>');
  });

  test('escapes HTML inside inline code', () => {
    const out = renderMarkdown('`<b>bold</b>`');
    expect(out).toContain('<code>&lt;b&gt;bold&lt;/b&gt;</code>');
  });
});

// ── Fenced code blocks ───────────────────────────────────────────────────────
describe('renderMarkdown — fenced code blocks', () => {
  test('wraps triple-backtick block in <pre><code>', () => {
    const out = renderMarkdown('```\nconst x = 1;\n```');
    expect(out).toContain('<pre><code>');
    expect(out).toContain('const x = 1;');
    expect(out).toContain('</code></pre>');
  });

  test('HTML inside a code block is escaped', () => {
    const out = renderMarkdown('```\n<script>alert(1)</script>\n```');
    expect(out).toContain('&lt;script&gt;');
    expect(out).not.toContain('<script>');
  });
});

// ── Bold / italic ─────────────────────────────────────────────────────────────
describe('renderMarkdown — bold and italic', () => {
  test('renders **text** as <strong>', () => {
    const out = renderMarkdown('**bold**');
    expect(out).toContain('<strong>bold</strong>');
  });

  test('renders *text* as <em>', () => {
    const out = renderMarkdown('*italic*');
    expect(out).toContain('<em>italic</em>');
  });

  test('renders ***text*** as <strong><em>', () => {
    const out = renderMarkdown('***both***');
    expect(out).toContain('<strong><em>both</em></strong>');
  });
});

// ── Blockquotes ───────────────────────────────────────────────────────────────
describe('renderMarkdown — blockquotes', () => {
  test('renders > prefix as <blockquote>', () => {
    const out = renderMarkdown('> A note here');
    expect(out).toContain('<blockquote>A note here</blockquote>');
  });

  test('blockquote content is HTML-escaped', () => {
    const out = renderMarkdown('> <b>bold</b>');
    expect(out).toContain('&lt;b&gt;bold&lt;/b&gt;');
  });
});

// ── Plain text safety ─────────────────────────────────────────────────────────
describe('renderMarkdown — plain text escaping', () => {
  test('plain text with & is escaped', () => {
    const out = renderMarkdown('R&D team');
    expect(out).toContain('R&amp;D team');
  });

  test('plain text with < and > is escaped', () => {
    const out = renderMarkdown('a < b > c');
    expect(out).toContain('a &lt; b &gt; c');
  });
});
