import assert from 'node:assert/strict';
import test from 'node:test';
import {
  countWords,
  ensureEditorHtml,
  hasRichHtmlTags,
  parseSafeStyleObject,
  plainTextToHtml,
  sanitizeInlineStyle,
  sanitizeSafeUrl,
  stripHtmlToText,
} from './richText';

test('sanitizeSafeUrl permits http/https/mailto and blocks unsafe schemes', () => {
  assert.equal(sanitizeSafeUrl('https://www.arisensei.web.id/'), 'https://www.arisensei.web.id/');
  assert.equal(sanitizeSafeUrl('arisensei.web.id'), 'https://arisensei.web.id/');
  assert.equal(sanitizeSafeUrl('mailto:guru@contoh.id', true), 'mailto:guru@contoh.id');
  assert.equal(sanitizeSafeUrl('mailto:guru@contoh.id', false), null);
  assert.equal(sanitizeSafeUrl('javascript:alert(1)', true), null);
  assert.equal(sanitizeSafeUrl('data:text/html,<script>alert(1)</script>', true), null);
});

test('sanitizeInlineStyle and parseSafeStyleObject allow only safe typography styles', () => {
  assert.equal(
    sanitizeInlineStyle('color: #38bdf8; position: fixed; background-color: rgb(16, 185, 129); text-align: center; background-image: url(x)'),
    'color: #38bdf8; background-color: rgb(16, 185, 129); text-align: center'
  );
  assert.deepEqual(parseSafeStyleObject('color: #f59e0b; text-align: right'), {
    color: '#f59e0b',
    textAlign: 'right',
  });
});

test('plainTextToHtml escapes raw HTML and preserves paragraphs', () => {
  assert.equal(
    plainTextToHtml('Baris 1\nBaris 2\n\nParagraf <script>x</script>'),
    '<p>Baris 1<br>Baris 2</p><p>Paragraf &lt;script&gt;x&lt;/script&gt;</p>'
  );
  assert.equal(hasRichHtmlTags('Halo dunia biasa'), false);
  assert.equal(hasRichHtmlTags('<p>Halo <strong>dunia</strong></p>'), true);
  assert.equal(ensureEditorHtml('Halo'), '<p>Halo</p>');
});

test('stripHtmlToText and countWords exclude HTML markup cleanly', () => {
  const html = '<h2>Judul Artikel</h2><p>Belajar <strong>pickleball</strong> bersama <a href="https://www.arisensei.web.id">murid</a>!</p>';
  assert.equal(stripHtmlToText(html), 'Judul Artikel Belajar pickleball bersama murid !');
  assert.equal(countWords(html), 7);
});
