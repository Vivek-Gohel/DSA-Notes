/**
 * markdown.js
 * ---------------------------------------------------
 * Responsible for fetching a single Markdown note file
 * from Notes/<Topic>/<File>.md and rendering it (via
 * DSAParser) into the #noteView container.
 *
 * Notes are loaded lazily — only when the user clicks one —
 * never all at startup.
 * ---------------------------------------------------
 */

const MarkdownLoader = (() => {
  const noteView = document.getElementById("noteView");

  function notePath(topic, file) {
    return `Notes/${encodeURIComponent(topic)}/${encodeURIComponent(file)}.md`;
  }

  async function fetchRaw(topic, file) {
    const res = await fetch(notePath(topic, file));
    if (!res.ok) {
      throw new Error(`Could not load "${topic}/${file}.md" (${res.status})`);
    }
    return res.text();
  }

  async function loadNote(topic, file) {
    noteView.innerHTML = `<div class="note-loading">Loading note…</div>`;

    let raw;
    try {
      raw = await fetchRaw(topic, file);
    } catch (err) {
      noteView.innerHTML = `<div class="note-error">⚠ ${err.message}</div>`;
      return null;
    }

    const { html, toc } = DSAParser.parse(raw);

    noteView.innerHTML = `
      <div class="note-breadcrumb">${escapeHtml(topic)} / <span class="crumb-current">${escapeHtml(file)}</span></div>
      <div class="note-body">${html}</div>
    `;

    // Highlight any remaining fenced code that marked.js rendered directly
    // (defensive — DSAParser handles the documented format's code fences itself)
    if (typeof hljs !== "undefined") {
      noteView.querySelectorAll("pre code:not(.hljs)").forEach((block) => {
        hljs.highlightElement(block);
      });
    }

    return { raw, toc };
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  return { loadNote, notePath };
})();
