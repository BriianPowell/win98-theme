export default { title: 'Elements/Structure' };

export const Table = {
  render: () => `
    <table>
      <caption>Disk usage</caption>
      <thead><tr><th>Name</th><th>Size</th><th>Modified</th></tr></thead>
      <tbody>
        <tr><td>autoexec.bat</td><td>1 KB</td><td>12/01/1998</td></tr>
        <tr><td>command.com</td><td>93 KB</td><td>04/23/1999</td></tr>
        <tr><td>win.ini</td><td>2 KB</td><td>06/25/1998</td></tr>
      </tbody>
    </table>
    <p class="demo-description">Rows highlight navy under the pointer.</p>`,
};

export const Details = {
  render: () => `
    <details open>
      <summary>My Computer</summary>
      <p>Expanded content sits under the summary, indented past its box.</p>
      <details><summary>Nested folder</summary><p>Nested content.</p></details>
    </details>
    <details><summary>Network Neighborhood</summary><p>Hidden until opened.</p></details>`,
};

export const Progress = {
  render: () => `
    <div class="demo-column">
      <label>progress <progress max="100" value="35"></progress></label>
      <label>progress, full <progress max="100" value="100"></progress></label>
      <label>meter <meter min="0" max="100" value="60"></meter></label>
    </div>`,
};

export const Dialog = {
  render: () => `
    <dialog open style="position: static; margin: 0; width: 22rem">
      <header><h2>Confirm file delete</h2></header>
      <p>Are you sure you want to send 'autoexec.bat' to the Recycle Bin?</p>
      <form method="dialog" class="demo-row" style="justify-content: center">
        <button type="submit">Yes</button>
        <button type="button">No</button>
      </form>
    </dialog>`,
};

export const Frame = {
  render: () => `<iframe title="An empty frame" style="width: 100%; height: 8rem"></iframe>`,
};
