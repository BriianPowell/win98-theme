#!/usr/bin/env node
// Builds dist/ from src/: one bundle (win98.css) plus each file on its own.
//
//   win98.css      tokens + elements + scrollbar + classes + window + widgets, for an app that wants all of it
//   tokens.css     colours and the font stack only
//   elements.css   the element styles (needs tokens.css loaded first)
//   scrollbar.css  opt-in .win95Scrollbar class (needs tokens.css)
//   classes.css    opt-in .win98-button, .win98-inset, ... classes (needs tokens.css)
//   window.css     opt-in window chrome: title bar, toolbar, tabs, status bar, taskbar (needs
//                  tokens.css and classes.css)
//   widgets.css    opt-in menus, tree view, list view, tooltip, message box (needs tokens.css and
//                  classes.css)
//   dropdown.js    opt-in: the styled open list for browsers without customizable selects
//
// No dependencies, so `npm install` from a git tag (which runs `prepare`) also works anywhere.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'));
const parts = ['tokens', 'elements', 'scrollbar', 'classes', 'window', 'widgets'];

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

await writeFile(
  join(root, 'dist', 'dropdown.js'),
  banner + (await readFile(join(root, 'src', 'dropdown.js'), 'utf8')),
);

console.log(`built dist/ (${parts.length + 2} files, ${pkg.version})`);
