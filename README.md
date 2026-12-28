# win98-theme

Windows 98 styles for bare HTML elements. Add the stylesheet and a plain `<button>`, `<input>`,
`<table>` or `<dialog>` looks like it came from 1998. No classes.

Live demo (every element and state, with a Light/Dark switch): <https://briianpowell.github.io/win98-theme/>

It styles elements only. There is no font, wallpaper or image in the package: bring your own
`@font-face` for `'Windows 95'` (a Windows 95 pixel font; Tahoma and other system fonts are the
fallback stack if you do not).

## Use it

From npm ([`@briianpowell/win98-theme`](https://www.npmjs.com/package/@briianpowell/win98-theme)):

```sh
npm install @briianpowell/win98-theme
```

```css
/* Your own font, then the theme. */
@font-face {
  font-family: 'Windows 95';
  src: url('/fonts/w-95-sans-serif.woff2') format('woff2');
}
@import '@briianpowell/win98-theme/win98.css';
```

Or copy `dist/win98.css` into your project. It is one file of about 55 KB, with no dependencies.

| File | What it is |
| --- | --- |
| `win98.css` | everything below, in one file |
| `tokens.css` | colours, the font stack and sizes (CSS variables) |
| `elements.css` | the element styles (needs the tokens) |
| `scrollbar.css` | an opt-in `.win95Scrollbar` class for scrollable areas |
| `classes.css` | opt-in classes (`.win98-button`, `.win98-raised`, `.win98-inset`, `.win98-inset-chrome`, `.win98-sr-only`): the bevels by class, for an app that does not load `elements.css` |
| `window.css` | opt-in window chrome (`.win98-window`, `.win98-titlebar`, `.win98-toolbar`, `.win98-tabs`, `.win98-statusbar`, `.win98-desktop`, `.win98-taskbar`, ...): includes CSS-drawn caption glyphs and a resize grip. Load it after `classes.css`; it ships no image files or behaviour |
| `widgets.css` | opt-in menus (`.win98-menubar`, `.win98-menu`), tree view (`.win98-tree`), list view (`.win98-listview`), tooltip and message box layout. States are drawn from ARIA attributes (`aria-expanded`, `aria-checked`, `aria-selected`, `aria-disabled`). Load it after `classes.css`; opening, positioning and keyboard handling are the app's |
| `win98-classes.css` | `tokens.css` plus every opt-in file (`scrollbar`, `classes`, `window`, `widgets`) in one file, with nothing that restyles bare elements. For an app with its own markup that wants the classes and tokens without `elements.css` (about 34 KB) |

## How it behaves

- **Layered.** Element styles are in `@layer win98`, so your own unlayered CSS (or a framework's)
  overrides them with no specificity fight. A framework with its own button classes needs a small
  adapter that applies these looks to its classes.
- **Light and dark.** Light by default; dark follows `prefers-color-scheme`. Set
  `data-theme="light"` or `data-theme="dark"` on `<html>` to force one.
  The token sheet also sets `color-scheme: light dark` on the root, including in the class-only
  bundle. Override `color-scheme` on the root if native browser controls should use a specific scheme.
- **Tokens.** Override any variable on `:root` (`--chrome-title-start`, `--content-link`, ...). A
  violet title bar is two variables.
- **High contrast.** In Windows High Contrast (forced colors) borders and focus outlines still draw,
  and the controls that rely on background images (checkboxes, radios, ranges, meters, the select
  arrow) fall back to their native look, which follows the system colours.
- **One font weight.** The Windows 95 font has no bold, so bold text is drawn by doubling the glyph.
  With another font, set `--font-weight-bold: 700` and `--bold-shadow: none`.

## Using the look in your own markup

A framework's components (PatternFly, Bootstrap) cannot take the `.win98-*` classes, and the element
styles do not reach them. `tokens.css` therefore exports the bevels as values:

```css
.my-button {
  border: 2px solid;
  border-color: var(--bevel-raised-border);
  box-shadow: var(--bevel-raised-shadow);
}
.my-button:active {
  border-color: var(--bevel-sunken-border);
  box-shadow: var(--bevel-pressed-shadow);
}
.my-field {
  border: 2px solid;
  border-color: var(--bevel-sunken-border);
  box-shadow: var(--bevel-sunken-shadow);
}
```

The package's own CSS uses the same tokens. They are computed on `:root`, so change the
`--chrome-*` colours there, not on a descendant.

For a custom checkbox, use the same 7×7 tick as the package. `--checkbox-tick-image` is available
in both `tokens.css` and `win98-classes.css`:

```css
.my-checkbox:checked {
  background-image: var(--checkbox-tick-image);
  background-position: center;
  background-repeat: no-repeat;
  background-size: 7px 7px;
}
```

For an app-drawn scrollbar, use `background: var(--scrollbar-track-background)` on its track.
The token includes the face color, both checkerboard layers, and their size and position.
It is available in `tokens.css` and both bundles; the app still handles scrolling and sizing.

If your app draws a wallpaper on the desktop, dim it at night with `--desktop-wallpaper-filter` and
`--desktop-wallpaper-overlay`. Both are neutral by day. Put the filter on the picture and the overlay
on a layer above it, so the filter does not dim the overlay twice:

```css
.wallpaper {
  background: url('wallpaper.webp') center / cover no-repeat;
  filter: var(--desktop-wallpaper-filter);
}
.wallpaper-overlay {
  background: var(--desktop-wallpaper-overlay);
}
```

## Elements covered

Headings, paragraphs, links, lists, blockquote, `hr`, `code`, `kbd`, `pre`, `mark`; `button` and
`input` buttons (hover, pressed, default, disabled); text, number, date and password fields,
`textarea`, `select` (dropdown and list box), checkbox, radio, range, colour and file inputs, with
read-only, disabled and invalid states; `fieldset`, `table`, `details`, `progress`, `meter`,
`dialog` (with a `<header>` title bar) and `iframe`.

## Start menu banner

Put `.win98-start-menu-banner` beside the menu items in a flex row, with the label in a
direct child `<span>`. The banner stretches to the menu height and reads upward from the
bottom, like the [original Windows 98 Start menu](https://www.digibarn.com/collections/screenshots/Win%20v98%20-%204-1/bwin98start.gif).
Use `aria-hidden="true"` when the banner is decorative, and keep it outside the element with
`role="menu"`. The app supplies the text, menu items, placement, and keyboard behavior.

```html
<div class="win98-start-menu-banner" aria-hidden="true">
  <span>Windows 98</span>
</div>
```

## Caption buttons and resize grip

Set `data-win98-glyph` to `minimize`, `maximize`, `restore`, `close`, or `help` on an empty
`.win98-button.win98-titlebar-button`. Always give an icon-only button an accessible name,
and update the glyph and name together when switching between Maximize and Restore.
The glyphs are drawn in a 12px-wide area with no change to the button size.
Existing buttons without the attribute can still supply their own content.
The `help` glyph draws the caption-bar question mark; wire up the Help action in your app.
Restore, Close, and Help use inline SVG masks and require `data:` images if your Content Security
Policy restricts `img-src`. No image files are loaded.

```html
<button type="button" class="win98-button win98-titlebar-button"
  data-win98-glyph="close" aria-label="Close"></button>
<span class="win98-resize-grip" aria-hidden="true"></span>
```

The grip is decorative and does not receive pointer events. Place it in the bottom-right of
a resizable window or inside an app-provided resize handle. The app supplies positioning,
the interactive hit area, and the behavior of the handle and caption buttons.
To let the grip overlap the bevel of the last status pane, position it (or its handle)
absolutely after the panes inside `.win98-statusbar`. Give the last pane enough end padding
to keep its text clear of the grip. The status bar is already positioned relative.

Set `--win98-resize-grip-size` (default `13px`), `--win98-resize-grip-highlight` (default
`--chrome-highlight`), and `--win98-resize-grip-shadow` (default `--chrome-shadow`) on the grip
or an ancestor. The three ridges scale with the grip, and forced-colors mode uses system colors.
For a 16px grip with more contrast, set the size to `16px` and the shadow to `var(--chrome-dark)`.

## Property sheets

Add `.win98-property-sheet` to a `.win98-window` and put `.win98-property-body` below its
title bar. Inside the body, place a `.win98-tabs` tablist, one `.win98-property-panel`
per tab, and a `.win98-property-actions` row with `.win98-button` buttons. Use a button
with `.win98-tab-link` and `role="tab"` inside each `.win98-tab` wrapper. Setting
`aria-selected="true"` joins that tab to the panel border.

The CSS only draws the layout. Wire up keyboard navigation and `aria-selected`, and
hide inactive `role="tabpanel"` elements with `hidden`. The
[Display Properties story](https://briianpowell.github.io/win98-theme/?path=/story/classes-property-sheet--display-properties)
shows the markup and behavior. Its layout follows
[Windows 98 Display Properties screenshots](https://guidebookgallery.org/screenshots/win98/).

## Dropdown lists

The theme styles the closed select and, in browsers that support `appearance: base-select`, the
open list. Other browsers use their native picker for the open list. The old `dropdown.js` entry
and its `install()` export are deprecated no-ops; existing imports are safe to remove.

## Color picker

CSS styles the closed `<input type="color">` swatch, but cannot restyle the native picker. To open a
Win98 dialog with a basic palette and a six-digit hex field instead, import the optional script along
with `win98.css` (or `tokens.css` and `elements.css`). The class-only bundle does not style the picker:

```js
import '@briianpowell/win98-theme/color-picker.js';
```

**Define Custom Colors »** expands the dialog to show a hue/saturation spectrum, a lightness strip, and
a preview. Drag in either color area or use the labeled sliders with the keyboard. The hex field
stays in sync with all three controls.

OK updates the original input and fires `input` and `change` if its value changed. Cancel and Escape
leave it alone. Without JavaScript, in browsers without modal dialogs, and for alpha or Display P3
inputs, the picker stays native.

## Develop

```sh
npm install
npx playwright install chromium firefox
npm run storybook        # http://localhost:6006
npm run check            # builds dist/, tests the installed npm tarball, and builds Storybook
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

- npm publishing uses trusted publishing (OIDC): there is no token. The package's Trusted Publisher
  setting on npmjs.com names this repository and the workflow file `release.yml` (the name must
  match exactly), and npm adds provenance on its own.
- If a release job fails, use "Re-run failed jobs": the version is decided once, and one already on
  npm is skipped.
- Install from npm. A git install (`git+https://github.com/BriianPowell/win98-theme.git#vX.Y.Z`;
  use `git+https`, because the `github:` shorthand becomes an SSH URL in the lockfile) also builds on
  install, but it reports the placeholder version.

## Credits

The palette and font stack follow [powell.place](https://powell.place)
([source](https://github.com/BriianPowell/powell-place)). Licensed under Apache-2.0 (see
`LICENSE`). The font is not covered by this licence and is not distributed here: the Storybook demo
site loads a copy for display only.
