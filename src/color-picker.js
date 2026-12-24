// Optional Win98 picker for plain, opaque sRGB inputs. The native input remains the form control.
const palette = [
  ['Black', '#000000'],
  ['Gray', '#808080'],
  ['Silver', '#c0c0c0'],
  ['White', '#ffffff'],
  ['Maroon', '#800000'],
  ['Red', '#ff0000'],
  ['Olive', '#808000'],
  ['Yellow', '#ffff00'],
  ['Green', '#008000'],
  ['Lime', '#00ff00'],
  ['Teal', '#008080'],
  ['Aqua', '#00ffff'],
  ['Navy', '#000080'],
  ['Blue', '#0000ff'],
  ['Purple', '#800080'],
  ['Fuchsia', '#ff00ff'],
];

const hexColor = /^#?[0-9a-f]{6}$/i;
const normalize = (value) => `#${value.replace(/^#/, '').toLowerCase()}`;
const clamp = (value) => Math.min(1, Math.max(0, value));

function fromHex(hex) {
  const [red, green, blue] = hex.slice(1).match(/../g).map((part) => parseInt(part, 16) / 255);
  const min = Math.min(red, green, blue);
  const max = Math.max(red, green, blue);
  const delta = max - min;
  const lightness = (max + min) / 2;
  if (!delta) return { hue: 0, saturation: 0, lightness: lightness * 100 };
  const sector =
    max === red ? (green - blue) / delta
      : max === green ? (blue - red) / delta + 2
      : (red - green) / delta + 4;
  return {
    hue: (sector * 60 + 360) % 360,
    saturation: (delta / (1 - Math.abs(2 * lightness - 1))) * 100,
    lightness: lightness * 100,
  };
}

function toHex({ hue, saturation, lightness }) {
  const l = lightness / 100;
  const chroma = (saturation / 100) * Math.min(l, 1 - l);
  const rgb = [0, 8, 4].map((offset) => {
    const k = (offset + hue / 30) % 12;
    const channel = l - chroma * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return Math.round(channel * 255).toString(16).padStart(2, '0');
  });
  return `#${rgb.join('')}`;
}

function onDrag(surface, update) {
  const sample = (event) => {
    const { left, top, width, height } = surface.getBoundingClientRect();
    update(clamp((event.clientX - left) / width), clamp((event.clientY - top) / height));
  };
  surface.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    surface.setPointerCapture(event.pointerId);
    sample(event);
  });
  surface.addEventListener('pointermove', (event) => {
    if (surface.hasPointerCapture(event.pointerId)) sample(event);
  });
  surface.addEventListener('pointerup', (event) => {
    if (surface.hasPointerCapture(event.pointerId)) sample(event);
  });
}

const isSupportedInput = (input) =>
  input instanceof HTMLInputElement &&
  input.type === 'color' &&
  !input.matches(':disabled') &&
  !input.hasAttribute('alpha') &&
  input.colorSpace !== 'display-p3' &&
  input.getAttribute('colorspace')?.toLowerCase() !== 'display-p3' &&
  hexColor.test(input.value);

let activeDialog;

function openPicker(input) {
  const dialog = document.createElement('dialog');
  dialog.className = 'win98-color-picker';
  dialog.setAttribute('aria-label', 'Choose a color');
  dialog.innerHTML = `
    <header><h2>Choose a color</h2></header>
    <form>
      <div class="win98-color-picker-panels">
        <div class="win98-color-picker-quick">
          <div class="win98-color-picker-palette" role="group" aria-label="Basic colors"></div>
          <label class="win98-color-picker-hex">Hex color
            <input type="text" required pattern="#?[0-9a-fA-F]{6}" maxlength="7" size="8"
              title="Enter six hexadecimal digits, optionally prefixed with #."
              autocomplete="off" spellcheck="false" autofocus>
          </label>
          <button type="button" aria-expanded="false">Define Custom Colors »</button>
        </div>
        <div class="win98-color-picker-custom" role="group" aria-label="Custom color" hidden>
          <div class="win98-color-picker-surfaces" aria-hidden="true">
            <div class="win98-color-picker-spectrum"><span></span></div>
            <div class="win98-color-picker-lightness"><span></span></div>
          </div>
          <div class="win98-color-picker-controls">
            <label>Hue <input type="range" min="0" max="360" data-component="hue"></label>
            <label>Saturation <input type="range" min="0" max="100" data-component="saturation"></label>
            <label>Lightness <input type="range" min="0" max="100" data-component="lightness"></label>
          </div>
          <div class="win98-color-picker-preview">Preview <span aria-hidden="true"></span></div>
        </div>
      </div>
      <div class="win98-color-picker-actions">
        <button type="submit">OK</button>
        <button type="button" data-cancel>Cancel</button>
      </div>
    </form>`;

  const form = dialog.querySelector('form');
  const grid = dialog.querySelector('.win98-color-picker-palette');
  const hex = form.querySelector('input');
  hex.value = normalize(input.value);
  let color = fromHex(hex.value);
  const toggle = form.querySelector('[aria-expanded]');
  const custom = form.querySelector('.win98-color-picker-custom');
  const spectrum = custom.querySelector('.win98-color-picker-spectrum');
  const lightness = custom.querySelector('.win98-color-picker-lightness');
  const preview = custom.querySelector('.win98-color-picker-preview span');
  const controls = custom.querySelectorAll('input[type="range"]');
  const hues = [0, 60, 120, 180, 240, 300, 360].map((hue) => `hsl(${hue}, 100%, 50%)`);
  spectrum.style.backgroundImage =
    `linear-gradient(to bottom, transparent, hsl(0, 0%, 50%)), linear-gradient(to right, ${hues.join(', ')})`;

  toggle.addEventListener('click', () => {
    custom.hidden = !custom.hidden;
    toggle.setAttribute('aria-expanded', String(!custom.hidden));
    toggle.textContent = custom.hidden ? 'Define Custom Colors »' : '« Hide Custom Colors';
  });

  const swatches = palette.map(([name, value]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', name);
    button.title = `${name} (${value})`;
    const swatch = document.createElement('span');
    swatch.style.backgroundColor = value;
    button.append(swatch);
    button.addEventListener('click', () => {
      hex.value = value;
      readHex();
    });
    grid.append(button);
    return [button, value];
  });

  function syncSwatches() {
    const value = hexColor.test(hex.value) ? normalize(hex.value) : null;
    for (const [button, color] of swatches) {
      button.setAttribute('aria-pressed', String(color === value));
    }
  }

  function renderColor() {
    spectrum.style.setProperty('--spectrum-x', `${(color.hue / 360) * 100}%`);
    spectrum.style.setProperty('--spectrum-y', `${100 - color.saturation}%`);
    lightness.style.setProperty('--lightness-y', `${100 - color.lightness}%`);
    lightness.style.backgroundImage = `linear-gradient(hsl(0, 0%, 100%), hsl(${color.hue}, ${color.saturation}%, 50%), hsl(0, 0%, 0%))`;
    preview.style.backgroundColor = toHex(color);
    for (const control of controls) control.value = Math.round(color[control.dataset.component]);
    syncSwatches();
  }

  function readHex() {
    if (hexColor.test(hex.value)) {
      color = fromHex(normalize(hex.value));
      renderColor();
    } else {
      syncSwatches();
    }
  }

  function updateColor(values) {
    Object.assign(color, values);
    hex.value = toHex(color);
    renderColor();
  }

  onDrag(spectrum, (x, y) => {
    updateColor({ hue: Math.round(x * 360), saturation: Math.round((1 - y) * 100) });
  });
  onDrag(lightness, (_x, y) => updateColor({ lightness: Math.round((1 - y) * 100) }));
  for (const control of controls) {
    control.addEventListener('input', () => {
      updateColor({ [control.dataset.component]: control.valueAsNumber });
    });
  }
  renderColor();
  hex.addEventListener('input', readHex);
  form.querySelector('[data-cancel]').addEventListener('click', () => dialog.close());
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = normalize(hex.value);
    dialog.close();
    if (!input.isConnected || !isSupportedInput(input) || value === input.value) return;

    // Use the prototype setter so frameworks with their own value tracker see the change.
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, value);
    input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });

  dialog.addEventListener('close', () => {
    dialog.remove();
    if (activeDialog === dialog) activeDialog = undefined;
  });
  document.body.append(dialog);
  try {
    input.focus({ preventScroll: true });
    dialog.showModal();
  } catch {
    dialog.remove();
    return false;
  }
  activeDialog = dialog;
  hex.select();
  return true;
}

if (typeof HTMLDialogElement !== 'undefined' && HTMLDialogElement.prototype.showModal) {
  const activate = (event) => {
    if (event.defaultPrevented || !isSupportedInput(event.target)) return;
    if (activeDialog?.open || openPicker(event.target)) event.preventDefault();
  };
  document.addEventListener('click', activate);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') activate(event);
  });
}
