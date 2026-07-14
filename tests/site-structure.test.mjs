import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { access } from 'node:fs/promises';
import test from 'node:test';

const root = new URL('../', import.meta.url);

test('page includes the portfolio landmarks and current resume link', async () => {
  const html = await readFile(new URL('index.html', root), 'utf8');

  for (const expected of [
    '<header',
    '<main',
    'id="work"',
    'id="resume"',
    'id="about"',
    'id="contact"',
    'id="project-dialog"',
    'Jonathan_Chronister_Resume_2026.pdf'
  ]) {
    assert.ok(html.includes(expected), `Missing ${expected}`);
  }
});

test('project source exposes the evidence-backed exhibits', async () => {
  const source = await readFile(new URL('projects.js', root), 'utf8');

  for (const projectId of [
    'production-intelligence',
    'visual-twin',
    'ai-search',
    'windmill-agent-platform',
    'avalanche-iot',
    'google-photos-dedupe',
    'everydollar-sorter',
    'claude-cockpit',
    'flashcards',
    'independent-tools'
  ]) {
    assert.ok(source.includes(`id: '${projectId}'`), `Missing ${projectId}`);
  }
});

test('public copy preserves evidence boundaries', async () => {
  const files = await Promise.all([
    readFile(new URL('index.html', root), 'utf8'),
    readFile(new URL('projects.js', root), 'utf8')
  ]);
  const publicCopy = files.join('\n').toLowerCase();

  assert.ok(publicCopy.includes('windmill agent platform'));
  assert.ok(publicCopy.includes('microcontroller-based iot control system'));
  assert.ok(publicCopy.includes('full-time developer'));

  for (const forbidden of [
    'independent saas consulting',
    'avalanche escape rooms - developer and consultant',
    'production-scale multi-tenant agent platform',
    'complete production rag'
  ]) {
    assert.ok(!publicCopy.includes(forbidden), `Forbidden public wording: ${forbidden}`);
  }
});

test('all public media and resume artifacts exist', async () => {
  for (const relativePath of [
    'assets/portrait.jpg',
    'assets/kartorium-production.png',
    'assets/kartorium-visual-twin.png',
    'assets/kartorium-ai-search.png',
    'assets/tie-that-binds.png',
    'Jonathan_Chronister_Resume_2026.pdf',
    'resume.html'
  ]) {
    await access(new URL(relativePath, root));
  }
});
