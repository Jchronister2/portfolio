import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const ignoredDirectories = new Set(['.git', 'node_modules', 'test-results', 'playwright-report']);
const textExtensions = new Set(['.css', '.html', '.js', '.json', '.md', '.mjs', '.txt']);

async function collectTextFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    if (ignoredDirectories.has(entry.name)) continue;
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await collectTextFiles(fullPath));
    if (entry.isFile() && textExtensions.has(path.extname(entry.name))) files.push(fullPath);
  }

  return files;
}

test('public repository text excludes private client names and credential patterns', async () => {
  const forbiddenNames = [
    ['beaded', ' cloud'].join(''),
    ['beaded', ' stream'].join(''),
    ['edwards', ' vacuum'].join('')
  ];
  const credentialPatterns = [
    /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/i,
    /\bghp_[a-z0-9]{20,}\b/i,
    /\bsk-[a-z0-9_-]{20,}\b/i
  ];
  const files = await collectTextFiles(root);

  for (const file of files) {
    const content = await readFile(file, 'utf8');
    const lowered = content.toLowerCase();
    for (const name of forbiddenNames) {
      assert.ok(!lowered.includes(name), `${path.relative(root, file)} contains a private client name`);
    }
    for (const pattern of credentialPatterns) {
      assert.ok(!pattern.test(content), `${path.relative(root, file)} contains a credential-like value`);
    }
  }
});
