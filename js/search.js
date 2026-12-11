/**
 * search.js
 * ---------------------------------------------------
 * Combined search across:
 *   1. Auto-collected Patterns (# Hashing, # Two Pointers...)
 *   2. Topic Files (Arrays / Hashing, Graphs / BFS...)
 *   3. Individual Problems (supports multi-word combos like
 *      "arrays hashing" or "linked list fast")
 * ---------------------------------------------------
 */

const Search = (() => {
  const input = document.getElementById("searchInput");
  const resultsBox = document.getElementById("searchResults");

  let fileIndex = []; // { topic, file, text }
  let indexReady = false;
  let indexBuilding = null;
  let activeIndex = -1;

  let onOpenCallback = null;
  let onOpenPatternCallback = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  async function buildIndex() {
    if (indexBuilding) return indexBuilding;
    indexBuilding = (async () => {
      const data = Sidebar.getData();
      const entries = [];
      Object.keys(data).forEach((topic) => {
        data[topic].forEach((file) => entries.push({ topic, file }));
      });

      fileIndex = await Promise.all(
        entries.map(async ({ topic, file }) => {
          try {
            const res = await fetch(MarkdownLoader.notePath(topic, file));
            const raw = res.ok ? await res.text() : "";
            return { topic, file, text: raw.toLowerCase() };
          } catch {
            return { topic, file, text: "" };
          }
        })
      );
      indexReady = true;
      return fileIndex;
    })();
    return indexBuilding;
  }

  function renderResults(query) {
    const clean = query.trim().toLowerCase();
    const tokens = clean.split(/\s+/).filter(Boolean);
    const pData = Sidebar.getPatternsData() || { patterns: {}, problems: [] };
    const patternMap = pData.patterns || {};
    const allProblems = pData.problems || [];

    // 1. Matching Patterns
    const matchedPatterns = Object.keys(patternMap)
      .filter((pat) => tokens.every((t) => pat.toLowerCase().includes(t)))
      .sort((a, b) => patternMap[b].length - patternMap[a].length)
      .slice(0, 6);

    // 2. Matching Individual Problems (topic + file + title + pattern tags)
    const matchedProblems = allProblems
      .filter((p) => {
        const blob = `${p.title} ${p.topic} ${p.file} ${p.patterns.join(" ")}`.toLowerCase();
        return tokens.every((t) => blob.includes(t));
      })
      .slice(0, 10);

    // 3. Matching Topic Files (by topic, filename, or full markdown text)
    const matchedFiles = fileIndex
      .filter((entry) => {
        const blob = `${entry.topic} ${entry.file} ${entry.text}`;
        return tokens.every((t) => blob.includes(t));
      })
      .slice(0, 8);

    let html = "";

    if (matchedPatterns.length) {
      html += `<div class="sr-group-label">Patterns</div>`;
      matchedPatterns.forEach((pat) => {
        const cnt = patternMap[pat].length;
        html += `
          <a href="#" class="sr-item sr-item-row" data-sr-type="pattern" data-pattern="${escapeHtml(pat)}">
            <div>
              <div class="sr-item-title"># ${escapeHtml(pat)}</div>
              <div class="sr-item-meta">${cnt} ${cnt === 1 ? "problem" : "problems"} across all topics</div>
            </div>
            <span class="sr-tag">Pattern</span>
          </a>`;
      });
    }

    if (matchedProblems.length) {
      html += `<div class="sr-group-label">Problems</div>`;
      matchedProblems.forEach((p) => {
        const pats = p.patterns.length ? " · " + p.patterns.map((x) => `#${x}`).join(", ") : "";
        html += `
          <a href="#" class="sr-item sr-item-row" data-sr-type="problem" data-topic="${escapeHtml(p.topic)}" data-file="${escapeHtml(p.file)}" data-prob-id="${escapeHtml(p.id)}">
            <div>
              <div class="sr-item-title">${escapeHtml(p.title)}</div>
              <div class="sr-item-meta">${escapeHtml(p.topic)} / ${escapeHtml(p.file)}${escapeHtml(pats)}</div>
            </div>
            <span class="sr-tag topic-tag">${escapeHtml(p.topic)}</span>
          </a>`;
      });
    }

    if (matchedFiles.length) {
      html += `<div class="sr-group-label">Notes &amp; Topics</div>`;
      matchedFiles.forEach((entry) => {
        html += `
          <a href="#" class="sr-item sr-item-row" data-sr-type="file" data-topic="${escapeHtml(entry.topic)}" data-file="${escapeHtml(entry.file)}">
            <div>
              <div class="sr-item-title">${escapeHtml(entry.file)}</div>
              <div class="sr-item-meta">${escapeHtml(entry.topic)}</div>
            </div>
            <span class="sr-tag topic-tag">Topic</span>
          </a>`;
      });
    }

    if (!html) {
      resultsBox.innerHTML = `<div class="sr-empty">No matches for "${escapeHtml(query)}"</div>`;
      resultsBox.classList.remove("hidden");
      activeIndex = -1;
      return;
    }

    resultsBox.innerHTML = html;
    resultsBox.classList.remove("hidden");

    const items = [...resultsBox.querySelectorAll(".sr-item")];
    activeIndex = 0;
    if (items[0]) items[0].classList.add("active");

    items.forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        openElement(el);
      });
    });
  }

  function openElement(el) {
    resultsBox.classList.add("hidden");
    input.value = "";
    const type = el.dataset.srType;
    if (type === "pattern") {
      if (onOpenPatternCallback) onOpenPatternCallback(el.dataset.pattern);
    } else if (type === "problem") {
      if (onOpenCallback) onOpenCallback(el.dataset.topic, el.dataset.file, el.dataset.probId);
    } else {
      if (onOpenCallback) onOpenCallback(el.dataset.topic, el.dataset.file, null);
    }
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

    renderResults(query);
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
    if (items[activeIndex]) openElement(items[activeIndex]);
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

  function onOpenPattern(cb) {
    onOpenPatternCallback = cb;
  }

  function init() {
    bindEvents();
  }

  return { init, onOpen, onOpenPattern, buildIndex };
})();