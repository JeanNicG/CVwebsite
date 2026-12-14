// Entries in fr.json, en.json and data/media.ts are matched by position: fail the build when the shapes differ.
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
assert.deepEqual(
  media.map(countOf),
  fr.sections.map((section) => countOf(section.entries)),
  'media in data/media.ts does not match the entries in locales/fr.json',
);
