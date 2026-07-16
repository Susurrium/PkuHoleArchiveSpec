import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const version = (await readFile(path.join(root, 'VERSION'), 'utf8')).trim();
const packageJSON = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
const packageLock = JSON.parse(await readFile(path.join(root, 'package-lock.json'), 'utf8'));
const changelog = await readFile(path.join(root, 'CHANGELOG.md'), 'utf8');
const registry = JSON.parse(await readFile(path.join(root, 'spec', 'v2', 'extensions.json'), 'utf8'));

assert.match(version, /^\d+\.\d+\.\d+$/, 'VERSION must be semantic');
assert.equal(packageJSON.version, version, 'package.json version differs from VERSION');
assert.equal(packageLock.version, version, 'package-lock.json version differs from VERSION');
assert.equal(packageLock.packages?.['']?.version, version, 'root package-lock entry differs from VERSION');
assert.match(changelog, new RegExp(`^## ${version.replaceAll('.', '\\.')}\\b`, 'm'), `CHANGELOG.md has no ${version} release section`);

for (const descriptor of Object.values(registry)) {
  if (descriptor.schema) await access(path.join(root, 'spec', 'v2', descriptor.schema));
}
for (const generated of [
  'generated/typescript/archive-v2.ts',
  'generated/typescript/media-index-v1.ts',
  'generated/go/archivev2/archive_v2.go',
  'generated/go/mediaindexv1/media_index_v1.go',
]) {
  await access(path.join(root, generated));
}

if (process.env.GITHUB_REF_TYPE === 'tag') {
  assert.equal(process.env.GITHUB_REF_NAME, `v${version}`, 'release tag differs from VERSION');
}

console.log(`PkuHole Archive Contract ${version} is ready to release.`);
