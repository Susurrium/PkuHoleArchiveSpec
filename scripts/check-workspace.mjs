import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const workspace = path.dirname(root);
const toolkit = process.env.PKUHOLE_TOOLKIT_ROOT || path.join(workspace, 'PkuHoleToolkit');
const studio = process.env.PKUHOLE_STUDIO_ROOT || path.join(workspace, 'PkuHoleStudio');

const contractFiles = [
  'schema-v2.json',
  'manifest-v2.schema.json',
  'data-v2.schema.json',
  'media-index-v1.schema.json',
  'studio-metadata-v1.schema.json',
  'studio-sources-v1.schema.json',
  'extensions.json',
  'SPECIFICATION.md',
];

async function assertFileEqual(source, destination) {
  const [left, right] = await Promise.all([readFile(source), readFile(destination)]);
  assert.deepEqual(right, left, `${destination} differs from ${source}`);
}

async function relativeFiles(directory, prefix = '') {
  const result = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const relative = path.join(prefix, entry.name);
    if (entry.isDirectory()) result.push(...await relativeFiles(path.join(directory, entry.name), relative));
    else result.push(relative);
  }
  return result.sort();
}

for (const filename of contractFiles) {
  const source = path.join(root, 'spec', 'v2', filename);
  await assertFileEqual(source, path.join(toolkit, 'packages', 'archive-schema', filename));
  await assertFileEqual(source, path.join(studio, 'internal', 'archive', 'testdata', 'contract', 'schemas', filename));
}

const sourceFixtureRoot = path.join(root, 'fixtures', 'v2');
const fixtureFiles = await relativeFiles(sourceFixtureRoot);
for (const relative of fixtureFiles) {
  const source = path.join(sourceFixtureRoot, relative);
  await assertFileEqual(source, path.join(toolkit, 'packages', 'archive-schema', 'fixtures', 'v2', relative));
  await assertFileEqual(source, path.join(studio, 'internal', 'archive', 'testdata', 'contract', 'v2', relative));
}

const version = (await readFile(path.join(root, 'VERSION'), 'utf8')).trim();
for (const destination of [
  path.join(toolkit, 'packages', 'archive-schema'),
  path.join(studio, 'internal', 'archive', 'testdata', 'contract'),
]) {
  assert.equal((await readFile(path.join(destination, 'VERSION'), 'utf8')).trim(), version, `${destination} has the wrong contract version`);
  const upstream = JSON.parse(await readFile(path.join(destination, 'UPSTREAM.json'), 'utf8'));
  assert.equal(upstream.version, version, `${destination} has the wrong upstream version`);
  assert.equal(upstream.ref, `v${version}`, `${destination} has the wrong upstream ref`);
}

console.log(`Toolkit and Studio vendor PkuHole Archive Contract ${version} consistently.`);
