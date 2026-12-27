// The opt-in widget classes from widgets.css (needs classes.css too): menus, tree view, list view,
// tooltip and the message box layout. The states shown are set with ARIA attributes, the way an
// app's script would while the user moves through them.
export default { title: 'Classes/Widgets' };

export const MenuBar = {
  render: () => `
    <div class="win98-raised" style="width: 24rem">
      <ul class="win98-menubar" role="menubar" aria-label="Application">
        <li role="none"><button type="button" class="win98-menubar-item" role="menuitem" aria-haspopup="menu">File</button></li>
        <li role="none"><button type="button" class="win98-menubar-item" role="menuitem" aria-haspopup="menu" aria-expanded="true">Edit</button></li>
        <li role="none"><button type="button" class="win98-menubar-item" role="menuitem" aria-haspopup="menu">View</button></li>
        <li role="none"><button type="button" class="win98-menubar-item" role="menuitem" aria-disabled="true">Help</button></li>
      </ul>
    </div>
    <p class="demo-description">Items are flat until hovered (raised) and sunken while their menu is open
      (<code>aria-expanded="true"</code>, here Edit).</p>`,
};

export const Menu = {
  render: () => `
    <ul class="win98-menu" role="menu" aria-label="Edit" style="width: 15rem">
      <li role="none"><div class="win98-menu-item" role="menuitem">Undo<span class="win98-menu-shortcut">Ctrl+Z</span></div></li>
      <li role="none"><div class="win98-menu-item" role="menuitem" aria-disabled="true">Redo<span class="win98-menu-shortcut">Ctrl+Y</span></div></li>
      <li class="win98-menu-separator" role="separator"></li>
      <li role="none"><div class="win98-menu-item" role="menuitem" data-active>Cut<span class="win98-menu-shortcut">Ctrl+X</span></div></li>
      <li role="none"><div class="win98-menu-item" role="menuitem">Copy<span class="win98-menu-shortcut">Ctrl+C</span></div></li>
      <li class="win98-menu-separator" role="separator"></li>
      <li role="none"><div class="win98-menu-item" role="menuitemcheckbox" aria-checked="true">Word wrap</div></li>
      <li role="none"><div class="win98-menu-item" role="menuitemcheckbox" aria-checked="false">Status bar</div></li>
      <li class="win98-menu-separator" role="separator"></li>
      <li role="none"><div class="win98-menu-item" role="menuitemradio" aria-checked="true">Small icons</div></li>
      <li role="none"><div class="win98-menu-item" role="menuitemradio" aria-checked="false">Large icons</div></li>
      <li class="win98-menu-separator" role="separator"></li>
      <li role="none"><div class="win98-menu-item" role="menuitem" aria-haspopup="menu">Send to</div></li>
    </ul>
    <p class="demo-description">The highlighted row (Cut) is <code>data-active</code>; the check mark, bullet and arrow follow the
      text colour, so they turn white on the navy row.</p>`,
};

export const StartMenuBanner = {
  render: () => `
    <div class="win98-menu" style="display: flex; width: min(100%, 14rem)">
      <div class="win98-start-menu-banner" aria-hidden="true">
        <span><strong>Windows</strong> 98</span>
      </div>
      <ul aria-label="Start menu example" style="list-style: none; flex: 1; margin: 0; padding: 0">
        ${['Programs', 'Favorites', 'Documents', 'Settings', 'Find', 'Help', 'Run…', 'Shut Down…']
          .map((label) => `<li class="win98-menu-item" style="min-height: 2rem"
            ${label === 'Help' ? 'data-active' : ''}>${label}</li>`).join('')}
      </ul>
    </div>
    <p class="demo-description">The decorative banner stretches along the menu, with the label
      reading up from the bottom. Apps provide the label, items, and menu behavior.</p>`,
};

export const TreeView = {
  render: () => `
    <ul class="win98-tree" role="tree" aria-label="Folders" style="width: 16rem; height: 11rem">
      <li role="treeitem" aria-expanded="true">
        <span class="win98-tree-label">My Computer</span>
        <ul role="group">
          <li role="treeitem" aria-expanded="true">
            <span class="win98-tree-label">Local Disk (C:)</span>
            <ul role="group">
              <li role="treeitem" aria-expanded="false"><span class="win98-tree-label">Program Files</span><ul role="group"><li role="treeitem"><span class="win98-tree-label">Hidden</span></li></ul></li>
              <li role="treeitem" aria-selected="true"><span class="win98-tree-label">Windows</span></li>
              <li role="treeitem"><span class="win98-tree-label">autoexec.bat</span></li>
            </ul>
          </li>
          <li role="treeitem" aria-expanded="false"><span class="win98-tree-label">Control Panel</span><ul role="group"><li role="treeitem"><span class="win98-tree-label">Hidden</span></li></ul></li>
        </ul>
      </li>
    </ul>
    <p class="demo-description"><code>aria-expanded</code> draws the +/- box and hides a collapsed group;
      <code>aria-selected="true"</code> draws the highlight (Windows).</p>`,
};

export const ListView = {
  render: () => `
    <div class="win98-listview" style="width: 30rem; height: 9rem">
      <table>
        <thead><tr><th scope="col">Name</th><th scope="col">Size</th><th scope="col">Type</th></tr></thead>
        <tbody>
          <tr><td>Readme.txt</td><td>2 KB</td><td>Text Document</td></tr>
          <tr aria-selected="true"><td>Setup.exe</td><td>348 KB</td><td>Application</td></tr>
          <tr><td>Notes.doc</td><td>12 KB</td><td>Document</td></tr>
          <tr><td>Backup.zip</td><td>4,120 KB</td><td>Compressed Folder</td></tr>
        </tbody>
      </table>
    </div>
    <p class="demo-description">Rows are chosen with <code>aria-selected="true"</code>; hovering does not highlight them.</p>`,
};

export const Tooltip = {
  render: () => `
    <p><button type="button" aria-describedby="tip">Save</button></p>
    <div class="win98-tooltip" role="tooltip" id="tip" style="display: inline-block">Save the document (Ctrl+S)</div>
    <p class="demo-description">The app positions it; it stays pale yellow in the dark scheme.</p>`,
};

export const MessageBox = {
  render: () => `
    <dialog open style="position: static; display: block; width: 22rem">
      <header><h2>Confirm</h2></header>
      <div class="win98-messagebox">
        <div class="win98-messagebox-icon" aria-hidden="true">?</div>
        <p class="win98-messagebox-text">Do you want to save changes to Document1?</p>
        <div class="win98-messagebox-buttons">
          <button type="submit">Yes</button>
          <button type="button">No</button>
          <button type="button">Cancel</button>
        </div>
      </div>
    </dialog>
    <p class="demo-description">The icon slot takes the app's own picture or a glyph.</p>`,
};
