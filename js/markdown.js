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

    // Resolve relative dry-run image paths against Notes/<Topic>/ and add captions
    noteView.querySelectorAll(".note-body img").forEach((img) => {
      const rawSrc = img.getAttribute("src") || "";
      if (rawSrc && !/^(https?:|data:|\/|Notes\/)/i.test(rawSrc)) {
        if (/^(?:\.\.\/)*images\//i.test(rawSrc)) {
          img.src = rawSrc.replace(/^(?:\.\.\/)+/, "");
        } else {
          img.src = `Notes/${encodeURIComponent(topic)}/${rawSrc.replace(/^\.\//, "")}`;
        }
      }

      img.classList.add("dryrun-img");
      img.loading = "lazy";

      const figure = document.createElement("figure");
      figure.className = "dryrun-figure";
      const parentP = img.parentElement;

      if (parentP && parentP.tagName === "P" && parentP.childNodes.length === 1) {
        parentP.replaceWith(figure);
      } else {
        img.replaceWith(figure);
      }
      figure.appendChild(img);

      if (img.alt && img.alt.trim()) {
        const cap = document.createElement("figcaption");
        cap.className = "dryrun-caption";
        cap.textContent = img.alt.trim();
        figure.appendChild(cap);
      }
    });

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
