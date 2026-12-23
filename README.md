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
`gh workflow run release.yml -f bump=minor`; `major`, `minor` or `patch`). It raises the version in
`package.json`, pushes the commit `Release vX.Y.Z` to `main` (so the repository's version always
matches what is published), reruns the checks, publishes to npm and creates the GitHub release and
tag, with notes generated from the merged pull requests (grouped by label), the package tarball and
`dist/win98.css`.

- npm publishing needs an `NPM_TOKEN` repository secret (a token that can publish
  `@briianpowell/*`); without it that step is skipped.
- The version commit goes straight to `main` using a repository deploy key (write access), which is
  on the `main` ruleset's bypass list. Its private key is the `RELEASE_DEPLOY_KEY` secret of the
  `release` environment, which only runs from `main`. To rotate it, delete the deploy key, create a
  new one with `gh repo deploy-key add`, and set the secret again with `gh secret set
  RELEASE_DEPLOY_KEY --env release`.
- If a release job fails, use "Re-run failed jobs": a version already on npm or already released is
  skipped.
- A version with a hyphen (`0.3.0-rc.1`, set in a pull request by hand) is a pre-release and goes
  to the `next` dist-tag, never `latest`.

## Credits

The palette and font stack follow [powell.place](https://powell.place)
([source](https://github.com/BriianPowell/powell-place)). Licensed under Apache-2.0 (see
`LICENSE`). The font is not covered by this licence and is not distributed here: the Storybook demo
site loads a copy for display only.
