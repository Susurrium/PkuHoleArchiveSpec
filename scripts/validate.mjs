import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import { readStoredZIP } from './stored-zip.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const schemaDirectory = path.join(root, 'spec', 'v2');
const ajv = new Ajv2020({ allErrors: true, strict: true });
addFormats(ajv);

for (const filename of [
  'manifest-v2.schema.json',
  'data-v2.schema.json',
  'media-index-v1.schema.json',
  'studio-metadata-v1.schema.json',
  'studio-sources-v1.schema.json',
]) {
  ajv.addSchema(JSON.parse(await readFile(path.join(schemaDirectory, filename), 'utf8')));
}
const validate = ajv.compile(JSON.parse(await readFile(path.join(schemaDirectory, 'schema-v2.json'), 'utf8')));
const validateMedia = ajv.getSchema('https://github.com/Susurrium/PkuHoleArchiveSpec/spec/v2/media-index-v1.schema.json');

for (const expectation of ['valid', 'invalid']) {
  const directory = path.join(root, 'fixtures', 'v2', expectation);
  for (const filename of (await readdir(directory)).filter((name) => name.endsWith('.json')).sort()) {
    const fixture = JSON.parse(await readFile(path.join(directory, filename), 'utf8'));
    const accepted = validate(fixture);
    if ((expectation === 'valid') !== accepted) {
      throw new Error(`${expectation}/${filename}: ${ajv.errorsText(validate.errors, { separator: '\n' })}`);
    }
  }
}

const archiveDirectory = path.join(root, 'fixtures', 'v2', 'archives', 'valid');
const archiveNames = (await readdir(archiveDirectory)).filter((name) => name.endsWith('.treehole.zip')).sort();
if (archiveNames.length < 2) throw new Error('Toolkit and Studio golden archives are both required');
for (const filename of archiveNames) {
  const entries = readStoredZIP(await readFile(path.join(archiveDirectory, filename)));
  if (!entries.has('manifest.json') || !entries.has('data.json')) throw new Error(`${filename}: missing base entries`);
  const manifest = JSON.parse(entries.get('manifest.json').toString('utf8'));
  const data = JSON.parse(entries.get('data.json').toString('utf8'));
  if (!validate({ manifest, data })) throw new Error(`${filename}: ${ajv.errorsText(validate.errors, { separator: '\n' })}`);
  const expectedProducer = filename.startsWith('toolkit-') ? 'PkuHoleToolkit' : filename.startsWith('studio-') ? 'PkuHoleStudio' : null;
  if (!expectedProducer || manifest.producer?.name !== expectedProducer) throw new Error(`${filename}: producer does not match filename`);
  if (entries.has('media/index.json')) {
    const media = JSON.parse(entries.get('media/index.json').toString('utf8'));
    if (!validateMedia(media)) throw new Error(`${filename}: ${ajv.errorsText(validateMedia.errors, { separator: '\n' })}`);
    for (const item of media.filter((value) => value.status === 'available')) {
      const content = entries.get(item.path);
      if (!content) throw new Error(`${filename}: missing ${item.path}`);
      if (createHash('sha256').update(content).digest('hex') !== item.sha256.toLowerCase()) throw new Error(`${filename}: media hash mismatch for ${item.path}`);
    }
  }
}

console.log(`PkuHole Archive Contract 2.1.0 schemas and ${archiveNames.length} producer archives are consistent.`);
