import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { chromium, firefox } from 'playwright';

const root = fileURLToPath(new URL('../', import.meta.url));
const pkg = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'));
const npmCli = process.env.npm_execpath;
const runNpm = (args, cwd) => execFileSync(
  npmCli ? process.execPath : 'npm',
  npmCli ? [npmCli, ...args] : args,
  { cwd, encoding: 'utf8' },
);

test('installed package', async (t) => {
  const fixture = await mkdtemp(join(tmpdir(), 'win98-package-'));
  t.after(() => rm(fixture, { recursive: true, force: true }));
  runNpm(['pack', '--silent', '--pack-destination', fixture], root);
  const archives = (await readdir(fixture)).filter((name) => name.endsWith('.tgz'));
  assert.equal(archives.length, 1, 'npm pack must produce one package archive');
  await writeFile(join(fixture, 'package.json'), '{"private":true,"type":"module"}\n');
  runNpm(['install', '--offline', '--ignore-scripts', '--no-audit', '--no-fund', join(fixture, archives[0])], fixture);

  const entries = Object.keys(pkg.exports).map((key) => key === '.' ? pkg.name : `${pkg.name}/${key.slice(2)}`);
  const resolved = JSON.parse(
    execFileSync(process.execPath, ['--input-type=module', '--eval', `
      import assert from 'node:assert/strict';
      import { statSync } from 'node:fs';
      const entries = ${JSON.stringify(entries)};
      const resolved = Object.fromEntries(entries.map((name) => {
        const url = import.meta.resolve(name);
        assert.ok(statSync(new URL(url)).isFile(), name);
        return [name, url];
      }));
      const { install } = await import(${JSON.stringify(`${pkg.name}/dropdown.js`)});
      install();
      install();
      await import(${JSON.stringify(`${pkg.name}/color-picker.js`)});
      console.log(JSON.stringify(resolved));
    `], { cwd: fixture, encoding: 'utf8' }),
  );
  const readEntry = (name) => readFile(new URL(resolved[`${pkg.name}/${name}`]), 'utf8');
  const full = await readEntry('win98.css');
  const classes = await readEntry('win98-classes.css');
  const dropdown = await readEntry('dropdown.js');

  for (const [engine, browserType, css] of [['Chromium', chromium, classes], ['Firefox', firefox, full]]) {
    await t.test(`${engine}: caption glyphs and resize grip render in normal and forced colors`, async (t) => {
      const browser = await browserType.launch();
      t.after(() => browser.close());
      const page = await browser.newPage();
      const glyphs = ['minimize', 'maximize', 'restore', 'close', 'help'];
      await page.setContent(`
        ${glyphs.map((glyph) => `
          <button type="button" class="win98-button win98-titlebar-button"
            data-win98-glyph="${glyph}" aria-label="${glyph}"></button>
        `).join('')}
        <button type="button" class="win98-button win98-titlebar-button">Custom</button>
        <span id="default-grip" class="win98-resize-grip" aria-hidden="true"></span>
        <div style="--win98-resize-grip-size: 16px; --win98-resize-grip-highlight: rgb(1, 2, 3);
          --win98-resize-grip-shadow: rgb(4, 5, 6)">
          <span id="custom-grip" class="win98-resize-grip" aria-hidden="true"></span>
        </div>
      `);
      await page.addStyleTag({ content: css });
      for (const forcedColors of ['none', 'active']) {
        await page.emulateMedia({ forcedColors });
        const shapes = [];
        for (const glyph of glyphs) {
          const shape = await page.getByRole('button', { name: glyph, exact: true }).evaluate((el) => {
            const mark = getComputedStyle(el, '::before');
            return {
              mask: mark.maskImage,
              paint: el.dataset.win98Glyph === 'maximize' ? mark.borderTopColor : mark.backgroundColor,
              borders: [mark.borderTopWidth, mark.borderRightWidth, mark.borderBottomWidth, mark.borderLeftWidth],
              size: [mark.width, mark.height],
              translate: mark.translate,
              buttonSize: [el.offsetWidth, el.offsetHeight],
            };
          });
          if (glyph === 'minimize') {
            assert.equal(shape.mask, 'none');
            assert.deepEqual(shape.size, ['12px', '3px']);
            assert.equal(shape.translate, '0px 5px');
          } else if (glyph === 'maximize') {
            assert.equal(shape.mask, 'none');
            assert.deepEqual(shape.size, ['12px', '12px']);
            assert.deepEqual(shape.borders, ['2px', '1px', '1px', '1px']);
          } else {
            assert.match(shape.mask, /^url\("data:image\/svg\+xml,/);
            assert.deepEqual(shape.size, ['12px', '12px']);
          }
          assert.match(shape.paint, /^rgb\(/);
          assert.deepEqual(shape.buttonSize, [25, 23]);
          shapes.push(JSON.stringify([shape.mask, shape.size]));
        }
        assert.equal(new Set(shapes).size, glyphs.length);
        const readGrip = (id) => page.locator(id).evaluate((el) => {
          const css = getComputedStyle(el);
          return [css.backgroundImage, css.pointerEvents, el.offsetWidth, el.offsetHeight];
        });
        const grip = await readGrip('#default-grip');
        assert.match(grip[0], /^repeating-linear-gradient\(/);
        assert.deepEqual(grip.slice(1), ['none', 13, 13]);
        const custom = await readGrip('#custom-grip');
        assert.deepEqual(custom.slice(1), ['none', 16, 16]);
        if (forcedColors === 'active') {
          assert.equal(custom[0], grip[0], 'system colors override the custom palette');
        } else {
          assert.match(custom[0], /rgb\(1, 2, 3\)/);
          assert.match(custom[0], /rgb\(4, 5, 6\)/);
        }
      }
      assert.equal(await page.getByRole('button', { name: 'Custom' }).evaluate(
        (el) => getComputedStyle(el, '::before').content,
      ), 'none');
    });
  }

  await t.test('Chromium: CSS bundle contracts and scrollbar cascade', async (t) => {
    const browser = await chromium.launch({ ignoreDefaultArgs: ['--hide-scrollbars'] });
    t.after(() => browser.close());
    const page = await browser.newPage({ colorScheme: 'light' });

    for (const [bundle, css] of [['full', full], ['class-only', classes]]) {
      await t.test(`${bundle}: Start menu banner stretches and keeps its label at the bottom`, async () => {
        await page.emulateMedia({ forcedColors: 'none' });
        await page.setContent(`
          <div class="win98-menu" style="display: flex">
            <div class="win98-start-menu-banner" aria-hidden="true"><span>Windows 98</span></div>
            <div style="height: 160px">Menu items</div>
          </div>
        `);
        await page.addStyleTag({ content: css });
        const banner = page.locator('.win98-start-menu-banner');
        const styles = () => banner.evaluate((el) => {
          const label = el.firstElementChild;
          const css = getComputedStyle(el);
          const labelCss = getComputedStyle(label);
          return {
            size: [el.offsetWidth, el.offsetHeight],
            gradient: css.backgroundImage,
            writingMode: labelCss.writingMode,
            rotation: labelCss.transform,
            bottomGap: el.getBoundingClientRect().bottom - label.getBoundingClientRect().bottom,
          };
        });
        const normal = await styles();
        assert.deepEqual(normal.size, [22, 160]);
        assert.match(normal.gradient, /^linear-gradient\(/);
        assert.equal(normal.writingMode, 'vertical-rl');
        assert.equal(normal.rotation, 'matrix(-1, 0, 0, -1, 0, 0)');
        assert.equal(normal.bottomGap, 4);
        await page.emulateMedia({ forcedColors: 'active' });
        const forced = await styles();
        assert.equal(forced.gradient, 'none');
        assert.deepEqual(forced.size, normal.size);
      });
    }
    await page.emulateMedia({ forcedColors: 'none' });
    await page.setContent('<button type="button">Plain button</button>');
    const button = page.locator('button');
    const bareStyle = () => button.evaluate((element) => {
      const css = getComputedStyle(element);
      return [css.appearance, css.borderStyle, css.fontFamily, css.minHeight, css.boxShadow];
    });
    const native = await bareStyle();
    await page.addStyleTag({ content: classes });
    assert.deepEqual(await bareStyle(), native);
    await page.addStyleTag({ content: full });
    assert.notDeepEqual(await bareStyle(), native, 'positive control: full CSS styles a bare button');

    await page.setContent(`
      <style>@layer win98, app; @layer app {
        .win95Scrollbar { scrollbar-gutter: auto; }
      }</style>
      <div class="win95Scrollbar" style="width: 100px; height: 40px; overflow-y: scroll; --scrollbar-size: 37px">
        <div style="height: 120px"></div>
      </div>
      <div id="custom-track" style="background: var(--scrollbar-track-background)"></div>
    `);
    await page.addStyleTag({ content: classes });
    const scrollbar = await page.locator('.win95Scrollbar').evaluate((element) => ({
      width: element.offsetWidth - element.clientWidth,
      gutter: getComputedStyle(element).scrollbarGutter,
    }));
    assert.deepEqual(scrollbar, { width: 37, gutter: 'auto' });

    const track = await page.locator('#custom-track').evaluate((element) => {
      const read = ({ backgroundImage, backgroundPosition, backgroundSize, backgroundColor }) =>
        [backgroundImage, backgroundPosition, backgroundSize, backgroundColor];
      return {
        custom: read(getComputedStyle(element)),
        native: read(getComputedStyle(document.querySelector('.win95Scrollbar'), '::-webkit-scrollbar-track')),
      };
    });
    assert.match(track.custom[0], /^linear-gradient\(.*\), linear-gradient\(/);
    assert.deepEqual(track.custom.slice(1, 3), ['0px 0px, 1px 1px', '2px 2px, 2px 2px']);
    assert.deepEqual(track.custom, track.native);

    for (const [bundle, css] of [['full', full], ['class-only', classes]]) {
      await t.test(`${bundle}: default ring and keyboard focus coexist`, async () => {
        await page.emulateMedia({ forcedColors: 'none' });
        await page.setContent(`
          <section class="win98-window win98-property-sheet">
            <form class="win98-property-body">
              <div class="win98-property-actions">
                <button class="win98-button" type="submit">OK</button>
                <button class="win98-button" type="button">Cancel</button>
              </div>
            </form>
          </section>
        `);
        await page.addStyleTag({ content: css });
        const ok = page.getByRole('button', { name: 'OK' });
        const style = () => ok.evaluate((el) => {
          const css = getComputedStyle(el);
          return {
            keyboardFocus: el.matches(':focus-visible'),
            outline: css.outlineStyle,
            shadow: css.boxShadow,
          };
        });
        const before = await style();
        assert.match(before.shadow, /0px 0px 0px 1px/);
        assert.equal(before.keyboardFocus, false);
        await page.keyboard.press('Tab');
        const focused = await style();
        assert.equal(focused.keyboardFocus, true);
        assert.equal(focused.outline, 'dotted');
        assert.equal(focused.shadow, before.shadow);
        await page.emulateMedia({ forcedColors: 'active' });
        assert.equal((await style()).outline, 'dotted');
        await page.keyboard.press('Tab');
        assert.equal((await style()).outline, 'solid');
        const cancel = page.getByRole('button', { name: 'Cancel' });
        assert.equal(await cancel.evaluate((el) => getComputedStyle(el).outlineStyle), 'dotted');
        await page.keyboard.press('Shift+Tab');
        assert.equal((await style()).outline, 'dotted');
        assert.equal(await cancel.evaluate((el) => getComputedStyle(el).outlineStyle), 'none');
      });
    }

    await t.test('full: bare default button remains distinguishable in forced colors', async () => {
      await page.setContent('<button type="submit">OK</button><button type="button">Cancel</button>');
      await page.addStyleTag({ content: full });
      await page.emulateMedia({ forcedColors: 'active' });
      const outlines = () => page.getByRole('button').evaluateAll(
        (buttons) => buttons.map((button) => getComputedStyle(button).outlineStyle),
      );
      assert.deepEqual(await outlines(), ['solid', 'none']);
      await page.keyboard.press('Tab');
      assert.deepEqual(await outlines(), ['dotted', 'none']);
    });
  });

  await t.test('Firefox: the legacy import leaves native selects alone', async (t) => {
    const browser = await firefox.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
      <label>Open <select id="enabled"><option>First</option><option>Second</option></select></label>
      <fieldset disabled>
        <label>Disabled <select id="disabled"><option>First</option><option>Second</option></select></label>
      </fieldset>
    `);
    await page.addStyleTag({ content: full });
    const installed = await page.evaluate(async (source) => {
      const url = URL.createObjectURL(new Blob([source], { type: 'text/javascript' }));
      try {
        const { install } = await import(url);
        install();
        const select = document.querySelector('#enabled');
        window.selectEvents = [];
        for (const type of ['input', 'change']) {
          select.addEventListener(type, (event) => window.selectEvents.push([event.type, event.isTrusted]));
        }
        return {
          mouseDownCanceled: !select.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true })),
          customPopup: Boolean(document.querySelector('.win98-listbox')),
        };
      } finally {
        URL.revokeObjectURL(url);
      }
    }, dropdown);
    assert.deepEqual(installed, { mouseDownCanceled: false, customPopup: false });

    const enabled = page.locator('#enabled');
    await enabled.focus();
    // Native typeahead works with the select closed on macOS and Linux.
    await page.keyboard.press('s');
    assert.equal(await enabled.inputValue(), 'Second');
    assert.deepEqual(await page.evaluate(() => window.selectEvents), [['input', true], ['change', true]]);

    const disabled = page.locator('#disabled');
    assert.ok(await disabled.isDisabled());
    await disabled.evaluate((select) => select.focus());
    assert.equal(await disabled.evaluate((select) => select === document.activeElement), false);
    assert.equal(await disabled.inputValue(), 'First');
  });
});
