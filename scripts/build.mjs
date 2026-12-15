#!/usr/bin/env node
// Builds dist/ from src/: one bundle (win98.css) plus each file on its own.
//
//   win98.css      tokens + elements + scrollbar, for an app that wants all of it
//   tokens.css     colours and the font stack only
//   elements.css   the element styles (needs tokens.css loaded first)
//   scrollbar.css  opt-in .win95Scrollbar class (needs tokens.css)
//
// No dependencies, so `npm install` from a git tag (which runs `prepare`) works anywhere.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'));
const parts = ['tokens', 'elements', 'scrollbar'];

const read = (name) => readFile(join(root, 'src', `${name}.css`), 'utf8');
const banner = `/*! ${pkg.name} ${pkg.version} - ${pkg.homepage ?? ''} */\n`;

await mkdir(join(root, 'dist'), { recursive: true });

const sources = Object.fromEntries(await Promise.all(parts.map(async (n) => [n, await read(n)])));

for (const name of parts) {
  await writeFile(join(root, 'dist', `${name}.css`), banner + sources[name]);
}
await writeFile(
  join(root, 'dist', 'win98.css'),
  banner + parts.map((n) => sources[n]).join('\n'),
);

console.log(`built dist/ (${parts.length + 1} files, ${pkg.version})`);
