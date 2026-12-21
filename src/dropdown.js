// Optional: the Windows 98 open list for browsers without customizable selects (Firefox, Safari).
//
//   import '@briianpowell/win98-theme/dropdown.js';
//
// A native <select> opens a list the operating system draws, which CSS cannot restyle. Chrome and
// Edge 135+ let CSS do it (`appearance: base-select`, see elements.css), so this script does nothing
// there. Everywhere else it intercepts the click or the keys that would open the system list and
// shows a styled one (.win98-listbox) instead. The <select> itself stays the source of truth:
// choosing a row sets it and fires `input` and `change`, so forms, labels and frameworks keep working.
//
// No dependencies; it listens on `document`, so selects added later are covered. Multi-selects and
// list boxes (`multiple`, `size`) are left alone: they have no popup.

const supportsBaseSelect = typeof CSS !== 'undefined' && CSS.supports('appearance', 'base-select');
const isDropdown = (el) =>
  el instanceof HTMLSelectElement && !el.multiple && !(el.size > 1) && !el.disabled;

let open = null; // { select, list, rows, active }

function close({ refocus = false } = {}) {
  if (!open) return;
  const { select, list } = open;
  list.remove();
  select.removeAttribute('aria-expanded');
  open = null;
  if (refocus) select.focus();
}

function setActive(index) {
  const rows = open.rows;
  if (!rows[index] || rows[index].disabled) return;
  open.rows.forEach((row) => row.el.removeAttribute('data-active'));
  rows[index].el.setAttribute('data-active', '');
  rows[index].el.scrollIntoView({ block: 'nearest' });
  open.active = index;
}

function step(delta) {
  let i = open.active;
  do {
    i += delta;
  } while (open.rows[i]?.disabled);
  if (open.rows[i]) setActive(i);
}

function choose(index) {
  const { select, rows } = open;
  if (!rows[index] || rows[index].disabled) return;
  const changed = select.selectedIndex !== rows[index].index;
  select.selectedIndex = rows[index].index;
  close({ refocus: true });
  if (changed) {
    select.dispatchEvent(new Event('input', { bubbles: true }));
    select.dispatchEvent(new Event('change', { bubbles: true }));
  }
}

function show(select) {
  close();
  const list = document.createElement('div');
  list.className = 'win98-listbox';
  list.setAttribute('role', 'listbox');

  const rows = [];
  const addOption = (option) => {
    const el = document.createElement('div');
    el.setAttribute('role', 'option');
    el.textContent = option.text;
    el.setAttribute('aria-selected', String(option.selected));
    const disabled = option.disabled || option.parentElement?.disabled;
    if (disabled) el.setAttribute('aria-disabled', 'true');
    const row = { el, index: option.index, disabled };
    el.addEventListener('mouseover', () => open && setActive(rows.indexOf(row)));
    el.addEventListener('click', () => choose(rows.indexOf(row)));
    rows.push(row);
    list.append(el);
  };
  for (const child of select.children) {
    if (child instanceof HTMLOptGroupElement) {
      const label = document.createElement('div');
      label.setAttribute('role', 'presentation');
      label.className = 'win98-listbox-group';
      label.textContent = child.label;
      list.append(label);
      [...child.children].forEach(addOption);
    } else if (child instanceof HTMLOptionElement) {
      addOption(child);
    }
  }

  // A dialog is in the top layer, above anything appended to <body>, so the list goes inside it.
  (select.closest('dialog[open]') ?? document.body).append(list);
  select.setAttribute('aria-expanded', 'true');
  open = { select, list, rows, active: -1 };

  const rect = select.getBoundingClientRect();
  list.style.minWidth = `${rect.width}px`;
  list.style.left = `${rect.left}px`;
  const below = innerHeight - rect.bottom - 8;
  const above = rect.top - 8;
  const flip = list.offsetHeight > below && above > below;
  list.style.maxHeight = `${Math.max(flip ? above : below, 96)}px`;
  list.style.top = flip ? '' : `${rect.bottom - 2}px`;
  list.style.bottom = flip ? `${innerHeight - rect.top - 2}px` : '';

  const selected = rows.findIndex((row) => row.index === select.selectedIndex);
  setActive(selected >= 0 ? selected : rows.findIndex((row) => !row.disabled));
}

export function install() {
  document.addEventListener(
    'mousedown',
    (event) => {
      if (open && open.list.contains(event.target)) {
        return event.preventDefault(); // keep focus on the select while a row is clicked
      }
      if (open) {
        const onSelect = event.target === open.select;
        close();
        if (onSelect) return event.preventDefault(); // the click that closes it must not reopen
      }
      if (event.button === 0 && isDropdown(event.target)) {
        event.preventDefault(); // stops the system list; focus still has to move by hand
        event.target.focus();
        show(event.target);
      }
    },
    true,
  );

  document.addEventListener(
    'keydown',
    (event) => {
      if (open) {
        const keys = {
          ArrowDown: () => step(1),
          ArrowUp: () => step(-1),
          Home: () => setActive(open.rows.findIndex((row) => !row.disabled)),
          End: () => setActive(open.rows.findLastIndex((row) => !row.disabled)),
          Enter: () => choose(open.active),
          ' ': () => choose(open.active),
          Escape: () => close({ refocus: true }),
          Tab: () => close(),
        };
        if (keys[event.key]) {
          if (event.key !== 'Tab') event.preventDefault();
          keys[event.key]();
        }
        return;
      }
      const opens =
        event.key === ' ' || event.key === 'F4' || (event.altKey && event.key === 'ArrowDown');
      if (opens && isDropdown(event.target)) {
        event.preventDefault();
        show(event.target);
      }
    },
    true,
  );

  // The list is positioned once, so anything that moves the select closes it.
  addEventListener('resize', () => close());
  document.addEventListener(
    'scroll',
    (event) => {
      if (open && !open.list.contains(event.target)) close();
    },
    true,
  );
  addEventListener('blur', () => close());
}

if (!supportsBaseSelect) install();
