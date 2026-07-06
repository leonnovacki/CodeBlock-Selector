(() => {
  // Add or remove selectors here to control what counts as "a code block".
  const CODE_SELECTORS = [
    "pre",
    "code",
    ".hljs",
    '[class*="language-"]',   // Prism
    '[class*="cm-"]',         // CodeMirror
    ".CodeMirror",
    ".monaco-editor",
    ".highlight",             // GitHub / Pygments style
  ];

  function findCodeBlock(el) {
    return el.closest(CODE_SELECTORS.join(","));
  }

  function selectWholeElement(el) {
    const range = document.createRange();
    range.selectNodeContents(el);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }

  function isSingleWord(el) {
    return /^\w+$/.test(el.textContent.trim());
  }

  const BLOCK_DISPLAY_VALUES = new Set([
    "block",
    "list-item",
    "table-cell",
    "table-row",
    "flex",
    "grid",
    "table-caption",
  ]);

  function findEnclosingBlock(el) {
    let node = el.parentElement;
    while (node && !BLOCK_DISPLAY_VALUES.has(getComputedStyle(node).display)) {
      node = node.parentElement;
    }
    return node;
  }

  document.addEventListener(
    "mousedown",
    (e) => {
      if (e.button !== 0) return;

      const target = e.target;
      if (!(target instanceof Element)) return;

      const codeBlock = findCodeBlock(target);
      if (!codeBlock) return;

      if (e.detail === 3) {
        if (isSingleWord(codeBlock)) return;
        e.preventDefault();
        selectWholeElement(codeBlock);
      } else if (e.detail === 4) {
        e.preventDefault();
        const enclosing = findEnclosingBlock(codeBlock);
        selectWholeElement(enclosing || codeBlock);
      }
    },
    true
  );
})();
