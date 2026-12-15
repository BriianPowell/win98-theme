export default { title: 'Elements/Typography' };

export const Headings = {
  render: () => `
    <h1>Heading 1</h1>
    <h2>Heading 2</h2>
    <h3>Heading 3</h3>
    <h4>Heading 4</h4>
    <h5>Heading 5</h5>
    <h6>Heading 6</h6>`,
};

export const Text = {
  render: () => `
    <p>A paragraph with a <a href="#">link</a>, <strong>strong text</strong>, <em>emphasis</em>,
      <small>small print</small>, <mark>marked text</mark>, an
      <abbr title="HyperText Markup Language">HTML</abbr> abbreviation, and
      <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>Del</kbd>.</p>
    <p>Inline <code>code</code> and a <samp>sample output</samp>. Text can be selected, and the
      selection is navy with white letters.</p>
    <hr>
    <p>Below the rule: <a href="#">a visited-looking link</a> and <a href="#" tabindex="0">another</a>
      (tab to it for the dotted focus rectangle).</p>`,
};

export const Lists = {
  render: () => `
    <ul><li>Unordered one</li><li>Unordered two<ul><li>Nested</li></ul></li></ul>
    <ol><li>Ordered one</li><li>Ordered two</li></ol>
    <dl><dt>Term</dt><dd>Its definition, indented under it.</dd>
      <dt>Another term</dt><dd>And its definition.</dd></dl>`,
};

export const Quotes = {
  render: () => `
    <blockquote>A block quote has a grey rule down its left edge.</blockquote>
    <pre>pre-formatted text
  keeps its spacing
    in a sunken panel</pre>`,
};
