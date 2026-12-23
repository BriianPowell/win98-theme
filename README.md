# win98-theme

Windows 98 styles for bare HTML elements. Add the stylesheet and a plain `<button>`, `<input>`,
`<table>` or `<dialog>` looks like it came from 1998. No classes.

Live demo (every element and state, with a Light/Dark switch): https://briianpowell.github.io/win98-theme/

It styles elements only. There is no font, wallpaper or image in the package: bring your own
`@font-face` for `'Windows 95'` (a Windows 95 pixel font; Tahoma and other system fonts are the
fallback stack if you do not).

## Use it

From a git tag (the `prepare` script builds `dist/` on install):

```sh
npm install git+https://github.com/BriianPowell/win98-theme.git#v0.1.0
```

Use the `git+https` form: npm turns the `github:` shorthand into an SSH URL in the lockfile, which a
CI runner without a key cannot clone.

```css
/* Your own font, then the theme. */
@font-face {
  font-family: 'Windows 95';
  src: url('/fonts/w-95-sans-serif.woff2') format('woff2');
}
@import '@briianpowell/win98-theme/win98.css';
```

Or copy `dist/win98.css` into your project. It is one file of about 22 KB, with no dependencies.

| File | What it is |
| --- | --- |
| `win98.css` | everything below, in one file |
| `tokens.css` | colours, the font stack and sizes (CSS variables) |
| `elements.css` | the element styles (needs the tokens) |
| `scrollbar.css` | an opt-in `.win95Scrollbar` class for scrollable areas |

## How it behaves

- **Layered.** Element styles are in `@layer win98`, so your own unlayered CSS (or a framework's)
  overrides them with no specificity fight. A framework with its own button classes needs a small
  adapter that applies these looks to its classes.
- **Light and dark.** Light by default; dark follows `prefers-color-scheme`. Set
  `data-theme="light"` or `data-theme="dark"` on `<html>` to force one.
- **Tokens.** Override any variable on `:root` (`--chrome-title-start`, `--content-link`, ...). A
  violet title bar is two variables.
- **One font weight.** The Windows 95 font has no bold, so bold text is drawn by doubling the glyph.
  With another font, set `--font-weight-bold: 700` and `--bold-shadow: none`.

## Elements covered

Headings, paragraphs, links, lists, blockquote, `hr`, `code`, `kbd`, `pre`, `mark`; `button` and
`input` buttons (hover, pressed, default, disabled); text, number, date and password fields,
`textarea`, `select` (dropdown and list box), checkbox, radio, range, colour and file inputs, with
read-only, disabled and invalid states; `fieldset`, `table`, `details`, `progress`, `meter`,
`dialog` (with a `<header>` title bar) and `iframe`.

## Dropdown lists in Firefox and Safari

A `<select>` opens a list the operating system draws, which CSS cannot restyle. Chrome and Edge 135+
support customizable selects, so the theme styles that list in CSS alone. For Firefox and Safari,
import the optional script once:

```js
import '@briianpowell/win98-theme/dropdown.js';
```

It does nothing where CSS already handles the list. Elsewhere it shows a Windows 98 list in place of
the system one, and choosing a row fires `input` and `change` on the select as usual. Multi-selects
and list boxes are untouched.

## Develop

```sh
npm install
npm run storybook        # http://localhost:6006
npm run check            # builds dist/ and the Storybook site (what CI runs)
```

Stories are plain HTML in `stories/`. The Pages workflow publishes the Storybook from `main`.

## Release

Run the Release workflow and choose the bump (Actions > Release > Run workflow, or
`gh workflow run release.yml -f bump=minor`; `major`, `minor` or `patch`). The git tag is the
version: the workflow works the next version out from the latest `vX.Y.Z` tag, stamps it into
`package.json` for that run only, reruns the checks, publishes to npm and creates the GitHub release
and tag on the commit it built, with notes generated from the merged pull requests (grouped by
label), the package tarball and `dist/win98.css`. Nothing is pushed to `main`, so no credential can
bypass the branch ruleset. `package.json` in the repository keeps the placeholder version
`0.0.0-development`; read the real version from the tags, the releases page or npm.

- npm publishing needs an `NPM_TOKEN` repository secret (a token that can publish
  `@briianpowell/*`); without it that step is skipped.
- If a release job fails, use "Re-run failed jobs": the version is decided once, and one already on
  npm is skipped.
- Installing from a git tag (`git+https://...#vX.Y.Z`) works but reports the placeholder version;
  install from npm to get the real one.

## Credits

The palette and font stack follow [powell.place](https://powell.place)
([source](https://github.com/BriianPowell/powell-place)). Licensed under Apache-2.0 (see
`LICENSE`). The font is not covered by this licence and is not distributed here: the Storybook demo
site loads a copy for display only.
