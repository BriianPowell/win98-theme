// The opt-in window chrome from window.css (needs classes.css too): title bar, toolbar, tabs,
// status bar and taskbar. Apps supply their own toolbar and taskbar icons.
export default { title: 'Classes/Window chrome' };

const caption = (maximized) => `
  <div class="win98-titlebar-controls">
    <button type="button" class="win98-button win98-titlebar-button"
      data-win98-glyph="minimize" aria-label="Minimize"></button>
    <button type="button" class="win98-button win98-titlebar-button"
      data-win98-glyph="${maximized ? 'restore' : 'maximize'}"
      aria-label="${maximized ? 'Restore' : 'Maximize'}"></button>
    <button type="button" class="win98-button win98-titlebar-button"
      data-win98-glyph="close" aria-label="Close"></button>
  </div>`;

const windowMarkup = ({ inactive = false, maximized = false, gripStyle = '' } = {}) => `
  <div class="win98-window" style="width: 34rem; height: 20rem">
    <div class="win98-titlebar${inactive ? ' win98-titlebar-inactive' : ''}">
      <span class="win98-titlebar-title">About - Document</span>${caption(maximized)}
    </div>
    <div class="win98-toolbar">
      <div class="win98-toolbar-group" role="group" aria-label="Navigation">
        <button type="button" class="win98-button win98-toolbar-button" aria-label="Back">&larr;</button>
        <button type="button" class="win98-button win98-toolbar-button" aria-label="Forward">&rarr;</button>
        <button type="button" class="win98-button win98-toolbar-button" aria-label="Home">&#8962;</button>
      </div>
      <input class="win98-inset win98-address" readonly value="https://example.test/about" aria-label="Address">
    </div>
    <div class="win98-window-body">
      <nav class="win98-tabs" aria-label="Pages">
        <ul class="win98-tabs-list">
          <li class="win98-tab win98-tab-active"><a class="win98-tab-link" href="#" aria-current="page">About</a></li>
          <li class="win98-tab"><a class="win98-tab-link" href="#">Resume</a></li>
          <li class="win98-tab"><a class="win98-tab-link" href="#">Blog</a></li>
        </ul>
      </nav>
      <div class="win98-window-frame">
        <div class="win98-client" style="padding: 0.75rem">Window content goes here.</div>
      </div>
    </div>
    <div class="win98-statusbar">
      <div class="win98-statusbar-pane" style="flex: 1">Done</div>
      <div class="win98-statusbar-pane" style="flex: 0 0 9rem; ${maximized ? '' : 'padding-right: 22px'}">Internet</div>
      ${maximized ? '' : `<span class="win98-resize-grip" aria-hidden="true" style="position: absolute; right: 3px; bottom: 3px; ${gripStyle}"></span>`}
    </div>
  </div>`;

export const Window = {
  render: () => `${windowMarkup()}
    <p class="demo-description"><code>.win98-window</code> is the raised frame; position and size it yourself. Dragging,
      resizing and caption button actions are the app's.</p>`,
};

export const MaximizedWindow = {
  name: 'Maximized window chrome',
  render: () => `${windowMarkup({ maximized: true })}
    <p class="demo-description">A maximized window shows Restore instead of Maximize and omits the resize grip.</p>`,
};

export const ResizeGrip = {
  render: () => `${windowMarkup({
    gripStyle: '--win98-resize-grip-size: 16px; --win98-resize-grip-shadow: var(--chrome-dark)',
  })}
    <p class="demo-description">A 16px grip with a darker shadow, overlaid on the final status pane
      like the Powell Place browser frame.
      The default grip is 13px and uses the theme's standard shadow.</p>`,
};

export const InactiveWindow = {
  name: 'Inactive window',
  render: () => `${windowMarkup({ inactive: true })}
    <p class="demo-description"><code>.win98-titlebar-inactive</code> is the title bar of a window without focus.</p>`,
};

export const Scrollbars = {
  render: () => `
    <div class="win98-window" style="width: min(100%, 22rem)">
      <div class="win98-titlebar">Scrollbars</div>
      <div class="win98-inset win95Scrollbar" role="region" aria-label="Scrollable sample"
        tabindex="0" style="height: 10rem; overflow: scroll">
        <div style="width: 28rem; padding: 0.75rem">
          ${Array.from({ length: 10 }, (_, index) => `<p>Line ${index + 1} of the sample document</p>`).join('')}
        </div>
      </div>
    </div>
    <p class="demo-description">The scrollbar class styles the arrows, thumb and track where the
      browser supports them, and uses the browser's standard track and thumb colors elsewhere.</p>`,
};

// Demo-only pixel glyphs. Consumers supply their own taskbar icons.
const taskbarIcon = (size, shapes) => `
  <svg aria-hidden="true" focusable="false" width="${size}" height="${size}" viewBox="0 0 16 16"
    style="flex: none" shape-rendering="crispEdges">${shapes}</svg>`;

const startIcon = taskbarIcon(24, `
  <path fill="#202020" d="M3 2h12v12H9v-1H1V8h1V5h1z"/>
  <path fill="#e84c25" d="M4 3h4v4H3V5h1z"/>
  <path fill="#71ad29" d="M9 3h5v5h-5z"/>
  <path fill="#2a79cd" d="M3 8h5v4H2V9h1z"/>
  <path fill="#ffc630" d="M9 9h5v4h-5z"/>`);

const browserIcon = taskbarIcon(18, `
  <path fill="#18285c" d="M5 1h6v1h2v2h1v2h1v4h-1v2h-1v2h-2v1H5v-1H3v-2H2v-2H1V6h1V4h1V2h2z"/>
  <path fill="#3ba5ec" d="M5 2h6v1h2v2h1v6h-1v2h-2v1H5v-1H3v-2H2V5h1V3h2z"/>
  <path fill="#24633b" d="M5 3h4v1h1v2H8v2H6v3H5V9H4V7H3V5h2zm5 6h3v2h-1v1h-1v1H9v-3h1z"/>
  <path fill="#b4e6f4" d="M5 3h2v1H5zM4 4h1v1H4z"/>`);

const connectionIcon = taskbarIcon(18, `
  <path fill="#292929" d="M1 1h9v7H7v2H3V8H1zm6 5h9v7h-3v2H9v-2H7z"/>
  <path fill="#41b3cf" d="M2 2h7v5H2zm6 5h7v5H8z"/>
  <path fill="#dcffff" d="M2 2h7v1H2zm6 5h7v1H8z"/>
  <path fill="#999" d="M4 8h2v1H4zm6 5h2v1h-2z"/>`);

const browserTitle = 'Brian Powell';

const taskbarMarkup = (active = true) => `
  <div class="win98-taskbar">
    <button type="button" class="win98-button win98-taskbar-button"
      style="flex: none; width: 92px; gap: 5px; padding: 4px 15px 4px 7px; line-height: 18px">
      ${startIcon}<span>Start</span>
    </button>
    <div class="win98-taskbar-separator" aria-hidden="true"></div>
    <div style="display: flex; flex: 1; min-width: 0">
      <button type="button" class="win98-button win98-taskbar-button${active ? ' win98-button-pressed win98-taskbar-button-pressed' : ''}"
        style="min-width: 0; gap: 10px; padding: ${active ? '5px clamp(4px, 5%, 23px) 3px 12px' : '4px clamp(4px, 5%, 24px) 4px 11px'}; line-height: 18px"
        aria-pressed="${active}">
        ${browserIcon}<span style="min-width: 0; overflow: hidden; text-overflow: ellipsis">${browserTitle}</span>
      </button>
    </div>
    <div class="win98-taskbar-tray">
      ${connectionIcon}
      <time datetime="11:46" style="min-width: 4.5em; text-align: center; font-size: 0.75rem; line-height: 18px; white-space: nowrap">11:46 AM</time>
    </div>
  </div>`;

export const Taskbar = {
  args: { active: true },
  argTypes: {
    active: { name: 'Active window', control: 'boolean' },
  },
  render: ({ active }) => `
    <fieldset style="margin: 0">
      <legend style="font-size: 1.125rem; line-height: 1.3; text-shadow: var(--bold-shadow)">Taskbar</legend>
      ${taskbarMarkup(active)}
      <p class="demo-description">
        The active window's button uses <code>.win98-button-pressed</code>
        with <code>.win98-taskbar-button-pressed</code> for the checkered face.
      </p>
    </fieldset>`,
};

export const Desktop = {
  parameters: {
    docs: {
      description: {
        story:
          'A static desktop composition. `.win98-desktop` uses `--desktop-bg`, and `.win98-taskbar` takes its height from `--taskbar-height`. The app supplies window placement and behavior.',
      },
    },
  },
  render: () => {
    const captionButton = (label, glyph) => `
      <button type="button" class="win98-button win98-titlebar-button" aria-label="${label}"
        style="min-width: 0; min-height: 0; font-family: monospace">${glyph}</button>`;

    return `
    <div class="win98-desktop" style="max-width: 46rem; margin-inline: auto">
      <div style="display: grid; place-items: center; min-height: clamp(14rem, 55vw, 23rem); padding: 1rem; box-sizing: border-box">
        <div class="win98-window" style="box-sizing: border-box; width: min(100%, 27rem)">
          <div class="win98-titlebar">
            <span class="win98-titlebar-title">${browserTitle}</span>
            <div class="win98-titlebar-controls">
              ${captionButton('Minimize', '_')}
              ${captionButton('Maximize', '&#9633;')}
              ${captionButton('Close', '&times;')}
            </div>
          </div>
          <div class="win98-client" style="min-height: 7rem; color: var(--content-text)">
            <p style="margin: 0; padding: 0.75rem; font-family: monospace">
              Welcome to the desktop.<br><br>
              Nothing to install. Make yourself at home.
            </p>
          </div>
        </div>
      </div>
      ${taskbarMarkup()}
    </div>`;
  },
};
