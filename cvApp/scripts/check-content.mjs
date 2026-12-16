// fr.json and en.json must describe the same entries, and data/media.ts may only name entry ids that exist.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

const readJson = (path) => JSON.parse(readFileSync(new URL(`../${path}`, import.meta.url), 'utf8'));
const fr = readJson('src/locales/fr.json');
const en = readJson('src/locales/en.json');

const mediaSource = readFileSync(new URL('../src/data/media.ts', import.meta.url), 'utf8');
const { outputText } = ts.transpileModule(mediaSource, { compilerOptions: { module: ts.ModuleKind.CommonJS } });
const mediaModule = { exports: {} };
new Function('require', 'exports', 'module', outputText)(() => 1, mediaModule.exports, mediaModule);
const { media } = mediaModule.exports;

const countOf = (items) => items?.length ?? 0;
const shape = (sections) => sections.map((section) => [countOf(section.entries), countOf(section.text)]);

assert.deepEqual(shape(en.sections), shape(fr.sections), 'locales/en.json does not match locales/fr.json');
const ids = (sections) => sections.flatMap((section) => section.entries?.map((entry) => entry.id) ?? []);
const frIds = ids(fr.sections);

assert.deepEqual(ids(en.sections), frIds, 'entry ids in locales/en.json do not match locales/fr.json');
assert.equal(new Set(frIds).size, frIds.length, 'entry ids in the locale files must be unique');
for (const key of Object.keys(media)) {
  assert.ok(frIds.includes(key), `data/media.ts names "${key}", which is not an entry id in the locale files`);
}
