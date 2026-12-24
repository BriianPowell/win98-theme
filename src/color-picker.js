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
      <div class="win98-color-picker-palette" role="group" aria-label="Basic colors"></div>
      <label class="win98-color-picker-hex">Hex color
        <input type="text" required pattern="#?[0-9a-fA-F]{6}" maxlength="7" size="8"
          title="Enter six hexadecimal digits, optionally prefixed with #."
          autocomplete="off" spellcheck="false" autofocus>
      </label>
      <div class="win98-color-picker-actions">
        <button type="submit">OK</button>
        <button type="button" data-cancel>Cancel</button>
      </div>
    </form>`;

  const form = dialog.querySelector('form');
  const grid = dialog.querySelector('.win98-color-picker-palette');
  const hex = form.querySelector('input');
  hex.value = normalize(input.value);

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
      syncSwatches();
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

  syncSwatches();
  hex.addEventListener('input', syncSwatches);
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
