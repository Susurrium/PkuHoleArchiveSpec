import assert from 'node:assert/strict';
import { copyFile, cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const workspace = path.dirname(root);
const toolkit = path.resolve(process.env.PKUHOLE_TOOLKIT_ROOT || path.join(workspace, 'PkuHoleToolkit'));
const studio = path.resolve(process.env.PKUHOLE_STUDIO_ROOT || path.join(workspace, 'PkuHoleStudio'));
const version = (await readFile(path.join(root, 'VERSION'), 'utf8')).trim();

const toolkitPackage = JSON.parse(await readFile(path.join(toolkit, 'package.json'), 'utf8'));
assert.equal(toolkitPackage.name, 'pku-hole-toolkit', `refusing to vendor into unexpected Toolkit root ${toolkit}`);
assert.match(await readFile(path.join(studio, 'go.mod'), 'utf8'), /^module github\.com\/Susurrium\/PkuHoleStudio/m, `refusing to vendor into unexpected Studio root ${studio}`);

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
const upstream = `${JSON.stringify({
  repository: 'https://github.com/Susurrium/PkuHoleArchiveSpec',
  version,
  ref: `v${version}`,
  vendored: true,
}, null, 2)}\n`;

async function syncTarget({ destinationRoot, schemaDirectory, fixtureDirectory }) {
  await mkdir(schemaDirectory, { recursive: true });
  for (const filename of contractFiles) {
    await copyFile(path.join(root, 'spec', 'v2', filename), path.join(schemaDirectory, filename));
  }
  await rm(fixtureDirectory, { recursive: true, force: true });
  await mkdir(path.dirname(fixtureDirectory), { recursive: true });
  await cp(path.join(root, 'fixtures', 'v2'), fixtureDirectory, { recursive: true });
  await writeFile(path.join(destinationRoot, 'VERSION'), `${version}\n`, 'utf8');
  await writeFile(path.join(destinationRoot, 'UPSTREAM.json'), upstream, 'utf8');
}

await syncTarget({
  destinationRoot: path.join(toolkit, 'packages', 'archive-schema'),
  schemaDirectory: path.join(toolkit, 'packages', 'archive-schema'),
  fixtureDirectory: path.join(toolkit, 'packages', 'archive-schema', 'fixtures', 'v2'),
});
await syncTarget({
  destinationRoot: path.join(studio, 'internal', 'archive', 'testdata', 'contract'),
  schemaDirectory: path.join(studio, 'internal', 'archive', 'testdata', 'contract', 'schemas'),
  fixtureDirectory: path.join(studio, 'internal', 'archive', 'testdata', 'contract', 'v2'),
});

console.log(`Vendored PkuHole Archive Contract ${version} into Toolkit and Studio.`);
