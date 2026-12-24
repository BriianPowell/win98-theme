// The opt-in window chrome from window.css (needs classes.css too): title bar, toolbar, tabs,
// status bar and taskbar. The glyphs here are text; an app would put its own icons inside.
export default { title: 'Classes/Window chrome' };

const caption = `
  <div class="win98-titlebar-controls">
    <button type="button" class="win98-button win98-titlebar-button" aria-label="Minimize">_</button>
    <button type="button" class="win98-button win98-titlebar-button" aria-label="Maximize">&#9633;</button>
    <button type="button" class="win98-button win98-titlebar-button" aria-label="Close">&times;</button>
  </div>`;

const windowMarkup = (inactive = false) => `
  <div class="win98-window" style="width: 34rem; height: 20rem">
    <div class="win98-titlebar${inactive ? ' win98-titlebar-inactive' : ''}">
      <span class="win98-titlebar-title">About - Portfolio</span>${caption}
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
      <div class="win98-statusbar-pane" style="flex: 0 0 9rem">Internet</div>
    </div>
  </div>`;

export const Window = {
  render: () => `${windowMarkup()}
    <p><code>.win98-window</code> is the raised frame; position and size it yourself. Dragging,
      resizing and the glyphs inside the buttons are the app's.</p>`,
};

export const InactiveWindow = {
  name: 'Inactive window',
  render: () => `${windowMarkup(true)}
    <p><code>.win98-titlebar-inactive</code> is the title bar of a window without focus.</p>`,
};

export const Taskbar = {
  render: () => `
    <div class="win98-taskbar">
      <button type="button" class="win98-button win98-taskbar-button" style="padding: 4px 15px 4px 7px; width: 92px">Start</button>
      <div class="win98-taskbar-separator" aria-hidden="true"></div>
      <div style="flex: 1; display: flex; gap: 4px; min-width: 0">
        <button type="button" class="win98-button win98-button-pressed win98-taskbar-button win98-taskbar-button-pressed" style="padding: 5px 23px 3px 12px; width: 12.5rem" aria-pressed="true">Portfolio</button>
        <button type="button" class="win98-button win98-taskbar-button" style="padding: 4px 24px 4px 11px; width: 12.5rem">Notes</button>
      </div>
      <div class="win98-taskbar-tray"><time>11:46 AM</time></div>
    </div>
    <p>The active window's button is held down with the checkered face (<code>.win98-button-pressed</code>
      plus <code>.win98-taskbar-button-pressed</code>).</p>`,
};

export const Desktop = {
  render: () => `
    <div class="win98-desktop" style="height: 9rem; display: flex; flex-direction: column; justify-content: flex-end">
      <div class="win98-taskbar">
        <button type="button" class="win98-button win98-taskbar-button" style="padding: 4px 15px 4px 7px; width: 92px">Start</button>
        <div class="win98-taskbar-separator" aria-hidden="true"></div>
        <div style="flex: 1"></div>
        <div class="win98-taskbar-tray"><time>11:46 AM</time></div>
      </div>
    </div>
    <p><code>.win98-desktop</code> paints <code>--desktop-bg</code>; the taskbar's height is <code>--taskbar-height</code>.</p>`,
};
