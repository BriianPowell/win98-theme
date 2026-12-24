// The opt-in classes from classes.css: the same looks as the elements, applied by class, for an app
// (or a framework's markup) that does not load elements.css.
export default { title: 'Classes/Bevels' };

export const Buttons = {
  render: () => `
    <div class="demo-row">
      <button type="button" class="win98-button" style="padding: 0.25rem 1rem">OK</button>
      <button type="button" class="win98-button" style="padding: 0.25rem 1rem" disabled>Disabled</button>
      <button type="button" class="win98-button win98-button-pressed" style="padding: 0.25rem 1rem">Pressed</button>
      <a href="#" class="win98-button" style="padding: 0.25rem 1rem; display: inline-block; text-decoration: none">A link</a>
    </div>
    <p class="demo-description"><code>.win98-button</code> draws the look only (no size or padding). Hover lightens it,
      pressing inverts the bevel, and <code>.win98-button-pressed</code> or
      <code>aria-pressed="true"</code> holds it down.</p>`,
};

export const Panels = {
  render: () => `
    <div class="demo-row" style="align-items: stretch">
      <div class="win98-raised" style="padding: 0.75rem">.win98-raised</div>
      <div class="win98-inset" style="padding: 0.75rem">.win98-inset</div>
      <div class="win98-inset-chrome" style="padding: 0.75rem">.win98-inset-chrome</div>
    </div>`,
};

export const ScreenReaderOnly = {
  name: 'Screen reader only',
  render: () => `
    <button type="button" class="win98-button" style="padding: 0.25rem 1rem">
      <span aria-hidden="true">X</span><span class="win98-sr-only">Close window</span>
    </button>
    <p class="demo-description"><code>.win98-sr-only</code> hides the "Close window" text visually; a screen reader still
      reads it.</p>`,
};
