import './property-sheet.css';

export default { title: 'Classes/Property sheet' };

export const DisplayProperties = {
  parameters: {
    docs: {
      description: {
        story:
          'A two-tab study of the Windows 98 Display Properties dialog. Use the arrow keys, Home, and End to switch tabs. Apply and OK save the demo values; Cancel restores them. The title-bar Help button opens demo guidance. The package supplies the styles, and this story supplies the behavior.',
      },
    },
  },
  render: (_args, { id }) => {
    const sheet = document.createElement('section');
    sheet.className = 'win98-window win98-property-sheet demo-display-properties';
    sheet.setAttribute('aria-labelledby', `${id}-title`);
    const tabs = [
      ['saver', 'Screen Saver'],
      ['settings', 'Settings'],
    ];
    const monitor = `
      <div class="demo-property-monitor" aria-hidden="true">
        <div class="win98-raised"><div class="win98-inset-chrome"></div></div>
        <div class="win98-raised"></div>
      </div>`;
    sheet.innerHTML = `
      <div class="win98-titlebar">
        <span class="win98-titlebar-title" id="${id}-title">Display Properties</span>
        <div class="win98-titlebar-controls">
          <button type="button" class="win98-button win98-titlebar-button" data-win98-glyph="help"
            aria-label="Help" popovertarget="${id}-help"></button>
        </div>
      </div>
      <div id="${id}-help" class="win98-tooltip" popover>
        Use Screen Saver to choose a saver and its wait time. Use Settings to change the color
        depth and screen area. Select Apply to save your changes.
      </div>
      <form class="win98-property-body">
        <div class="win98-tabs" role="tablist" aria-label="Display properties">
          ${tabs
            .map(
              ([key, label], index) => `
            <div class="win98-tab" role="presentation">
              <button type="button" class="win98-tab-link" role="tab" id="${id}-${key}-tab"
                aria-controls="${id}-${key}-panel" aria-selected="${index === 0}"
                tabindex="${index === 0 ? 0 : -1}">${label}</button>
            </div>`
            )
            .join('')}
        </div>
        <div class="win98-property-panel" role="tabpanel" tabindex="0"
          id="${id}-saver-panel" aria-labelledby="${id}-saver-tab">
          ${monitor}
          <fieldset>
            <legend>Screen Saver</legend>
            <label class="win98-sr-only" for="${id}-saver">Screen saver</label>
            <select id="${id}-saver" name="saver">
              <option value="none">(None)</option>
              <option value="blank">Blank Screen</option>
              <option value="stars">Starfield Simulation</option>
            </select>
            <div class="demo-property-row">
              <label><input type="checkbox" name="password"> Password protected</label>
              <label>Wait: <input type="number" name="wait" min="1" max="60" value="15"> minutes</label>
            </div>
          </fieldset>
          <fieldset>
            <legend>Energy saving features of monitor</legend>
            <label><input type="checkbox" name="power" checked> Turn off the monitor when idle</label>
          </fieldset>
        </div>
        <div class="win98-property-panel" role="tabpanel" tabindex="0" hidden
          id="${id}-settings-panel" aria-labelledby="${id}-settings-tab">
          ${monitor}
          <p>Display:<br>Plug and Play Monitor</p>
          <div class="demo-property-row demo-display-settings">
            <fieldset>
              <legend>Colors</legend>
              <label class="win98-sr-only" for="${id}-colors">Colors</label>
              <select id="${id}-colors" name="colors">
                <option>256 Colors</option>
                <option>High Color (16 bit)</option>
                <option selected>True Color (32 bit)</option>
              </select>
              <div class="demo-property-spectrum win98-inset-chrome" aria-hidden="true"></div>
            </fieldset>
            <fieldset>
              <legend>Screen area</legend>
              <label>Width: <input type="range" name="width" min="640" max="1024" step="32" value="800"></label>
              <output data-width>800 pixels</output>
            </fieldset>
          </div>
        </div>
        <div class="win98-property-actions">
          <button type="submit" class="win98-button">OK</button>
          <button type="button" class="win98-button" data-cancel>Cancel</button>
          <button type="button" class="win98-button" data-apply disabled>Apply</button>
        </div>
        <span class="win98-sr-only" role="status"></span>
      </form>`;

    const form = sheet.querySelector('form');
    const tablist = sheet.querySelector('[role="tablist"]');
    const tabButtons = [...tablist.querySelectorAll('[role="tab"]')];
    const panels = [...sheet.querySelectorAll('[role="tabpanel"]')];
    const selectTab = (next) => {
      tabButtons.forEach((tab, index) => {
        const selected = index === next;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        panels[index].hidden = !selected;
      });
      tabButtons[next].focus();
    };
    tablist.addEventListener('click', (event) => {
      const index = tabButtons.indexOf(event.target);
      if (index >= 0) selectTab(index);
    });
    tablist.addEventListener('keydown', (event) => {
      const index = tabButtons.indexOf(event.target);
      if (index < 0) return;
      const count = tabButtons.length;
      const next = {
        ArrowLeft: (index + count - 1) % count,
        ArrowRight: (index + 1) % count,
        Home: 0,
        End: count - 1,
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      selectTab(next);
    });

    const apply = form.querySelector('[data-apply]');
    const status = form.querySelector('[role="status"]');
    const width = form.elements.namedItem('width');
    const password = form.elements.namedItem('password');
    const wait = form.elements.namedItem('wait');
    const fields = [...form.querySelectorAll('input[name], select[name]')];
    const stateKey = (field) => (field.type === 'checkbox' ? 'checked' : 'value');
    const snapshot = () => fields.map((field) => field[stateKey(field)]);
    let saved = snapshot();
    const refresh = () => {
      const inactive = form.elements.namedItem('saver').value === 'none';
      password.disabled = wait.disabled = inactive;
      form.querySelector('[data-width]').value = `${width.value} pixels`;
      apply.disabled = snapshot().every((value, index) => value === saved[index]);
    };
    const save = () => {
      saved = snapshot();
      refresh();
      status.textContent = 'Settings saved.';
    };
    form.addEventListener('input', refresh);
    form.addEventListener('invalid', (event) => {
      const index = panels.indexOf(event.target.closest('[role="tabpanel"]'));
      if (panels[index]?.hidden) selectTab(index);
    }, true);
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      save();
    });
    apply.addEventListener('click', () => {
      if (form.reportValidity()) save();
    });
    form.querySelector('[data-cancel]').addEventListener('click', () => {
      fields.forEach((field, index) => {
        field[stateKey(field)] = saved[index];
      });
      refresh();
      status.textContent = 'Changes discarded.';
    });
    refresh();
    return sheet;
  },
};
