# win98-theme

A CSS-only package that styles bare HTML elements as Windows 98 (bevelled buttons, sunken fields,
title-bar dialogs, list-view tables). No classes needed. It ships no font and no images; each app brings
its own `@font-face` for `'Windows 95'` and its own wallpaper.

## Verify before you finish

Run these and fix failures before reporting a task done. Report which ones you ran.

- `npx playwright install chromium firefox`: one-time browser setup for the regression tests.
- `npm run check`: builds `dist/`, tests an installed npm tarball, and builds Storybook. This is what CI runs.
- `pre-commit run --all-files`: whitespace, merge markers, private keys, secrets, local-only files.
- Look at the change. A passing build says nothing about how it renders: run `npm run storybook`
  (port 6006) or serve `storybook-static/` and screenshot the stories you touched, in both the Light
  and Dark toolbar themes.
- Changed a `select` rule? Open the list in headless Chrome (`select.showPicker()` through the
  DevTools protocol, with a user gesture) and look at it: a static screenshot never shows the list.
- Node is not on the default PATH here; run `nix shell nixpkgs#nodejs_22 -c npm ...` or use direnv.

## Layout

- `src/tokens.css`: colours, font stack, sizes, and the root `color-scheme` (also in the class-only bundle).
- `src/tokens.css` also exports the three bevel recipes as `--bevel-*` values; every file uses them
  instead of repeating the border and shadow lists, and non-package markup (Keycloak's PatternFly
  adapter) uses them directly. Changing one changes every consumer.
- `src/elements.css`: the element styles, all inside `@layer win98`.
- `src/scrollbar.css`: opt-in `.win95Scrollbar` class.
- `src/classes.css`: opt-in `.win98-button`, `.win98-raised`, `.win98-inset`, `.win98-inset-chrome`
  and `.win98-sr-only` (the bevels by class; nothing changes until an element has one).
- `src/window.css`: opt-in window chrome classes (`.win98-window`, `.win98-titlebar`, `.win98-toolbar`,
  `.win98-tabs`, `.win98-statusbar`, `.win98-taskbar`, ...), used with `classes.css`. Look only: the app
  positions the window and supplies icons and behaviour.
- `src/widgets.css`: opt-in menus, tree view, list view, tooltip and message box layout, styled from the
  ARIA attributes (`aria-expanded`, `aria-checked`, `aria-selected`, `aria-disabled`). Look only. The check
  marks and arrows are masks filled with `currentColor` and need `forced-color-adjust: none` in the
  forced-colors block, or they vanish in High Contrast.
- `src/dropdown.js`: deprecated no-op for existing imports. Selects use their browser's picker.
- `src/color-picker.js`: optional custom color dialog. It needs `elements.css` for the dialog styling.
- `scripts/build.mjs`: concatenates `src/` into `dist/`. No dependencies.
- `scripts/test-package.mjs`: smoke-tests the published exports and CSS in Chromium and Firefox.
- `stories/`: one Storybook story file per element group; each story is plain HTML.
- `.storybook/`: config; `assets/` holds the demo font, which is deliberately not in the package.
- `.github/workflows/pages.yml`: the `check` job (pre-commit, then `npm run check`) runs on pull
  requests and `renovate/**` pushes; `deploy` publishes the Storybook to GitHub Pages from `main`.
- `.github/workflows/release.yml` and `.github/release.yml`: run the workflow with a `bump` input
  (`gh workflow run release.yml -f bump=minor`). The tag is the version: the workflow derives it from
  the latest `vX.Y.Z` tag, stamps it into `package.json` inside the job only (the build banner uses
  it), publishes to npm with trusted publishing, no token (the Trusted Publisher on npmjs.com must name
  `release.yml` exactly; a version already on npm is skipped) and
  creates the release and tag with generated notes (grouped by pull request label), the `npm pack`
  tarball and `dist/win98.css`. `package.json` keeps `0.0.0-development`: do not bump it by hand,
  and do not add a credential that can push to `main`. Never put a token or key in a file.
- `.github/rulesets/main.json` and `scripts/github-setup.sh [-n]`: the `main` branch ruleset and the
  repo merge settings, applied with `gh`. The ruleset requires a status check named `check`, so
  renaming that job means editing the ruleset too. Install the Renovate app on the repo before
  running the script, or GitHub rejects the ruleset with a 422.

## Conventions

- Style elements, not classes. A new look goes on the element (`button`, `dialog > header`), with a
  story showing every state it has (hover is by hand; disabled, readonly, invalid, checked are
  shown statically).
- Everything stays in `@layer win98` so an app's own unlayered CSS always wins. Do not add
  `!important`.
- Colours come from the tokens in `tokens.css`. No raw colours in `elements.css` except inside the
  inline SVG data URIs (named colours there: `black`, `white`, `gray`, `silver`).
- The font has one weight. Bold is drawn with `--bold-shadow`, not `font-weight`.
- Do not add the font, wallpapers or any other asset to the package or to `files` in
  `package.json`. The demo font under `.storybook/assets/` is for the Storybook site only.
- A dropdown's open list can only be styled with customizable selects (`appearance: base-select`),
  so those rules sit inside `@supports (appearance: base-select)`. Other browsers open a native list.
- A file input needs `font: inherit` of its own: the browser gives it a font, and its button
  inherits that one.
- Framework glue (PatternFly, Homepage) belongs in the consuming repo, not here.
- Do not commit or push unless asked.
