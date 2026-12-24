export default { title: 'Elements/Form fields' };

export const TextFields = {
  name: 'Text fields',
  render: () => `
    <div class="demo-column" style="max-width: 24rem">
      <label for="f1">Text</label>
      <input id="f1" type="text" value="Some text" style="width: 100%">
      <label for="f2">With a placeholder</label>
      <input id="f2" type="text" placeholder="Type here" style="width: 100%">
      <label for="f3">Password</label>
      <input id="f3" type="password" value="secret" style="width: 100%">
      <label for="f4">Number</label>
      <input id="f4" type="number" value="3" style="width: 100%">
      <label for="f5">Date</label>
      <input id="f5" type="date" style="width: 100%">
      <label for="f6">Textarea</label>
      <textarea id="f6" rows="3" style="width: 100%">Several
lines of text</textarea>
    </div>`,
};

export const States = {
  render: () => `
    <div class="demo-column" style="max-width: 24rem">
      <label for="s1">Read-only</label>
      <input id="s1" type="text" value="Read-only value" readonly style="width: 100%">
      <label for="s2">Disabled</label>
      <input id="s2" type="text" value="Disabled value" disabled style="width: 100%">
      <label for="s3">Invalid</label>
      <input id="s3" type="text" value="Not valid" aria-invalid="true" style="width: 100%">
      <label for="s4">Disabled textarea</label>
      <textarea id="s4" rows="2" disabled style="width: 100%">Disabled</textarea>
    </div>`,
};

export const Selects = {
  render: () => `
    <div class="demo-column" style="max-width: 24rem">
      <label for="d1">Dropdown</label>
      <select id="d1" style="width: 100%">
        <option>Windows 95</option><option selected>Windows 98</option><option>Windows ME</option>
      </select>
      <label for="d2">Disabled dropdown</label>
      <select id="d2" disabled style="width: 100%"><option>Windows 98</option></select>
      <label for="d3">List box</label>
      <select id="d3" size="4" style="width: 100%">
        <option>First</option><option selected>Second</option><option>Third</option>
        <option>Fourth</option><option>Fifth</option>
      </select>
    </div>`,
};

export const CheckboxesAndRadios = {
  name: 'Checkboxes and radios',
  render: () => `
    <div class="demo-column">
      <label><input type="checkbox"> Unchecked</label>
      <label><input type="checkbox" checked> Checked</label>
      <label><input type="checkbox" id="ind"> Indeterminate</label>
      <label><input type="checkbox" disabled> Disabled</label>
      <label><input type="checkbox" checked disabled> Checked and disabled</label>
    </div>
    <div class="demo-column">
      <label><input type="radio" name="r"> Option one</label>
      <label><input type="radio" name="r" checked> Option two</label>
      <label><input type="radio" name="r" disabled> Disabled</label>
    </div>`,
  play: ({ canvasElement }) => {
    canvasElement.querySelector('#ind').indeterminate = true;
  },
};

export const Sliders = {
  render: () => `
    <div class="demo-column" style="max-width: 24rem">
      <label for="r1">Range</label>
      <input id="r1" type="range" min="0" max="100" value="40">
    </div>`,
};

export const Fieldset = {
  render: () => `
    <fieldset>
      <legend>Options</legend>
      <label><input type="checkbox" checked> Enable sounds</label><br>
      <label><input type="checkbox"> Show hidden files</label><br>
      <div class="demo-row" style="margin-top: 0.75rem">
        <label for="fs1">Name</label><input id="fs1" type="text" value="Brian">
        <button type="button">Browse...</button>
      </div>
      <p><label>Group <select><optgroup label="Colours"><option>Teal</option><option>Navy</option></optgroup>
        <optgroup label="Greys"><option>Silver</option></optgroup></select></label></p>
    </fieldset>`,
};

export const ColourPicker = {
  render: () => `
    <p class="demo-description">Pick a basic colour, enter a hex value, or open Define Custom Colors to fine-tune it.</p>
    <p><label>Background <input type="color" value="#008080"></label>
      <label>Disabled <input type="color" value="#808080" disabled></label></p>`,
};
