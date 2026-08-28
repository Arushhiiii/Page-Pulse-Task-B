import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeUrl, parseHtmlReport, AuditError } from '../../Task_A/src/audit.js';

test('parseHtmlReport extracts core page audit fields', () => {
  const html = `
    <!doctype html>
    <html>
      <head>
        <title>  Example Page  </title>
        <meta name="description" content="A compact test page">
      </head>
      <body>
        <h1>Main heading</h1>
        <h1>Second heading</h1>
        <p>Hello world from Page Pulse.</p>
        <img src="/hero.jpg">
        <img src="/team.jpg" alt="">
        <img src="/logo.jpg" alt="Company logo">
      </body>
    </html>
  `;

  const report = parseHtmlReport(html, 'https://example.com/', {
    status: 200,
    responseTimeMs: 123
  });

  assert.deepEqual(report, {
    url: 'https://example.com/',
    status: 200,
    responseTimeMs: 123,
    title: 'Example Page',
    metaDescription: 'A compact test page',
    h1Count: 2,
    imagesMissingAlt: 2,
    approximateWordCount: 9
  });
});

test('normalizeUrl rejects non-absolute URLs', () => {
  assert.throws(
    () => normalizeUrl('example.com/about'),
    (error) => error instanceof AuditError && error.code === 'INVALID_URL'
  );
});

test('normalizeUrl rejects unsupported protocols', () => {
  assert.throws(
    () => normalizeUrl('ftp://example.com/file.txt'),
    (error) => error instanceof AuditError && error.code === 'UNSUPPORTED_PROTOCOL'
  );
});

test('parseHtmlReport rejects empty HTML', () => {
  assert.throws(
    () => parseHtmlReport('   ', 'https://example.com/', { status: 200, responseTimeMs: 1 }),
    (error) => error instanceof AuditError && error.code === 'EMPTY_HTML'
  );
});
