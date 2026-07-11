/**
 * search.js
 * ---------------------------------------------------
 * Global search across topics, file/problem names, pattern
 * headers, and full markdown content.
 *
 * Note content is NOT fetched at startup (per the "load
 * markdown only when clicked" performance rule). Instead,
 * the content index is built lazily the first time the user
 * actually searches, then cached in memory for the session.
 * ---------------------------------------------------
 */

const Search = (() => {
  const input = document.getElementById("searchInput");
  const resultsBox = document.getElementById("searchResults");

  let index = []; // {topic, file, patterns: [...], text: full lowercase content}
  let indexReady = false;
  let indexBuilding = null;
  let activeIndex = -1;
  let onOpenCallback = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function highlight(text, query) {
    if (!query) return escapeHtml(text);
    const idx = text.toLowerCase().indexOf(query.toLowerCase());
    if (idx === -1) return escapeHtml(text);
    return (
      escapeHtml(text.slice(0, idx)) +
      "<mark>" + escapeHtml(text.slice(idx, idx + query.length)) + "</mark>" +
      escapeHtml(text.slice(idx + query.length))
    );
  }

  async function buildIndex() {
    if (indexBuilding) return indexBuilding;
    indexBuilding = (async () => {
      const data = Sidebar.getData();
      const entries = [];
      Object.keys(data).forEach((topic) => {
        data[topic].forEach((file) => entries.push({ topic, file }));
      });

      const results = await Promise.all(
        entries.map(async ({ topic, file }) => {
          try {
            const res = await fetch(MarkdownLoader.notePath(topic, file));
            const raw = res.ok ? await res.text() : "";
            const patterns = [...raw.matchAll(/^#\s+(.+)$/gm)].map((m) => m[1].trim());
            return { topic, file, patterns, text: raw };
          } catch {
            return { topic, file, patterns: [], text: "" };
          }
        })
      );

      index = results;
      indexReady = true;
      return index;
    })();
    return indexBuilding;
  }

  function scoreEntry(entry, q) {
    const query = q.toLowerCase();
    let score = 0;
    let matchType = "";

    if (entry.file.toLowerCase().includes(query)) {
      score += 100;
      matchType = "Problem/File";
    }
    if (entry.topic.toLowerCase().includes(query)) {
      score += 60;
      matchType = matchType || "Topic";
    }
    const patternMatch = entry.patterns.find((p) => p.toLowerCase().includes(query));
    if (patternMatch) {
      score += 40;
      matchType = matchType || `Pattern: ${patternMatch}`;
    }
    if (entry.text.toLowerCase().includes(query)) {
      score += 10;
      matchType = matchType || "Content";
    }
    return { score, matchType };
  }

  function renderResults(items, query) {
    if (items.length === 0) {
      resultsBox.innerHTML = `<div class="sr-empty">No matches for "${escapeHtml(query)}"</div>`;
      resultsBox.classList.remove("hidden");
      return;
    }

    resultsBox.innerHTML = items
      .slice(0, 20)
      .map(
        (item, i) => `
        <a href="#" class="sr-item${i === 0 ? " active" : ""}" data-topic="${escapeHtml(item.entry.topic)}" data-file="${escapeHtml(item.entry.file)}">
          <div class="sr-item-title">${highlight(item.entry.file, query)}</div>
          <div class="sr-item-meta">${escapeHtml(item.entry.topic)} · ${escapeHtml(item.matchType)}</div>
        </a>`
      )
      .join("");

    resultsBox.classList.remove("hidden");
    activeIndex = 0;

    resultsBox.querySelectorAll(".sr-item").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        openResult(el.dataset.topic, el.dataset.file);
      });
    });
  }

  function openResult(topic, file) {
    resultsBox.classList.add("hidden");
    input.value = "";
    if (onOpenCallback) onOpenCallback(topic, file);
  }

  async function runSearch(query) {
    if (!query.trim()) {
      resultsBox.classList.add("hidden");
      return;
    }

    if (!indexReady) {
      resultsBox.innerHTML = `<div class="sr-empty">Searching…</div>`;
      resultsBox.classList.remove("hidden");
      await buildIndex();
    }

    const scored = index
      .map((entry) => ({ entry, ...scoreEntry(entry, query) }))
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score);

    renderResults(scored, query);
  }

  function moveActive(delta) {
    const items = [...resultsBox.querySelectorAll(".sr-item")];
    if (!items.length) return;
    items[activeIndex]?.classList.remove("active");
    activeIndex = (activeIndex + delta + items.length) % items.length;
    items[activeIndex].classList.add("active");
    items[activeIndex].scrollIntoView({ block: "nearest" });
  }

  function confirmActive() {
    const items = [...resultsBox.querySelectorAll(".sr-item")];
    const el = items[activeIndex];
    if (el) openResult(el.dataset.topic, el.dataset.file);
  }

  function bindEvents() {
    let debounce;
    input.addEventListener("input", () => {
      clearTimeout(debounce);
      debounce = setTimeout(() => runSearch(input.value), 120);
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); moveActive(1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); moveActive(-1); }
      else if (e.key === "Enter") { e.preventDefault(); confirmActive(); }
      else if (e.key === "Escape") { resultsBox.classList.add("hidden"); input.blur(); }
    });

    document.addEventListener("click", (e) => {
      if (!resultsBox.contains(e.target) && e.target !== input) {
        resultsBox.classList.add("hidden");
      }
    });

    // Global "/" shortcut to focus search
    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && document.activeElement !== input) {
        e.preventDefault();
        input.focus();
      }
    });
  }

  function onOpen(cb) {
    onOpenCallback = cb;
  }

  function init() {
    bindEvents();
  }

  return { init, onOpen, buildIndex };
})();
