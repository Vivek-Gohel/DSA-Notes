/**
 * markdown.js
 * ---------------------------------------------------
 * Fetches Notes/<Topic>/<File>.md and renders it via DSAParser.
 * Resolves dry-run images inside Notes/<Topic>/images/.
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

    const doc = new DOMParser().parseFromString(
      `<div class="note-body">${html}</div>`,
      "text/html"
    );
    const noteBody = doc.body.firstElementChild;

    // Resolve dry-run image paths against Notes/<Topic>/images/
    noteBody.querySelectorAll("img").forEach((img) => {
      const rawSrc = img.getAttribute("src") || "";
      if (rawSrc && !/^(https?:|data:|\/|Notes\/)/i.test(rawSrc)) {
        const clean = rawSrc.replace(/^(?:\.\.?\/)+/, "");
        const hasImagesDir = /^images\//i.test(clean);
        const target = hasImagesDir ? clean : `images/${clean}`;
        img.setAttribute("src", `Notes/${encodeURIComponent(topic)}/${target}`);

        if (!hasImagesDir) {
          img.addEventListener(
            "error",
            () => img.setAttribute("src", `Notes/${encodeURIComponent(topic)}/${clean}`),
            { once: true }
          );
        }
      }

      img.classList.add("dryrun-img");

      const figure = doc.createElement("figure");
      figure.className = "dryrun-figure";
      const parentP = img.parentElement;

      if (parentP && parentP.tagName === "P" && parentP.childNodes.length === 1) {
        parentP.replaceWith(figure);
      } else {
        img.replaceWith(figure);
      }
      figure.appendChild(img);

      if (img.alt && img.alt.trim()) {
        const cap = doc.createElement("figcaption");
        cap.className = "dryrun-caption";
        cap.textContent = img.alt.trim();
        figure.appendChild(cap);
      }
    });

    noteView.innerHTML = `<div class="note-breadcrumb">${escapeHtml(topic)} / <span class="crumb-current">${escapeHtml(file)}</span></div>`;
    noteView.appendChild(noteBody);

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
