export default { title: 'Elements/Buttons' };

export const Default = {
  render: () => `
    <div class="demo-row">
      <button type="button">OK</button>
      <button type="button">Cancel</button>
      <button type="button" disabled>Disabled</button>
      <button type="button" aria-pressed="true">Pressed</button>
    </div>
    <p class="demo-description">Hover lightens the face, pressing inverts the bevel, and tabbing to a button draws the dotted
      focus rectangle inside it.</p>`,
};

export const DefaultButton = {
  name: 'Default button (submit)',
  render: () => `
    <form class="demo-row" onsubmit="return false">
      <button type="submit">OK</button>
      <button type="reset">Reset</button>
      <button type="button">Cancel</button>
    </form>
    <p class="demo-description">A <code>type="submit"</code> button gets the extra black outline, as the default button in a
      Windows dialog does.</p>`,
};

export const InputButtons = {
  name: 'Input buttons',
  render: () => `
    <div class="demo-row">
      <input type="button" value="input button">
      <input type="submit" value="input submit">
      <input type="reset" value="input reset">
      <input type="file">
    </div>`,
};
