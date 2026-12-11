/**
 * script.js
 * ---------------------------------------------------
 * Top-level orchestrator. Wires Sidebar (Topics + Patterns),
 * MarkdownLoader, Search, and UI together.
 * Supports URL deep-links:
 *   #Topic/File
 *   #pattern/PatternName
 * ---------------------------------------------------
 */

(async function main() {
  const noteView = document.getElementById("noteView");
  const prevNextNav = document.getElementById("prevNextNav");
  const rawNoteCache = new Map(); // "topic/file" -> raw markdown

  UI.init();
  Search.init();

  await Sidebar.init();

  Sidebar.onSelect(async (topic, file, opts = {}) => {
    await openNote(topic, file, { updateHash: true, scrollToId: opts.scrollToId || null });
  });

  Sidebar.onSelectPattern(async (patternName) => {
    await openPattern(patternName, { updateHash: true });
  });

  Search.onOpen(async (topic, file, problemId) => {
    Sidebar.selectNote(topic, file, { scrollToId: problemId || null });
  });

  Search.onOpenPattern(async (patternName) => {
    Sidebar.selectPattern(patternName);
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  async function fetchRawNote(topic, file) {
    const key = `${topic}/${file}`;
    if (rawNoteCache.has(key)) return rawNoteCache.get(key);
    const res = await fetch(MarkdownLoader.notePath(topic, file));
    if (!res.ok) return "";
    const text = await res.text();
    rawNoteCache.set(key, text);
    return text;
  }

  function processCardImages(cardEl, topic) {
    cardEl.querySelectorAll("img").forEach((img) => {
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
  }

  async function openNote(topic, file, { updateHash = false, scrollToId = null } = {}) {
    const result = await MarkdownLoader.loadNote(topic, file);
    if (!result) return;

    UI.buildTOC(result.toc);
    UI.updatePrevNext(topic, file, (t, f) => Sidebar.selectNote(t, f));

    if (updateHash) {
      history.replaceState(null, "", `#${encodeURIComponent(topic)}/${encodeURIComponent(file)}`);
    }

    if (window.innerWidth <= 900) {
      document.getElementById("sidebar").classList.add("collapsed");
    }

    if (scrollToId) {
      const target = document.getElementById(scrollToId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  async function openPattern(patternName, { updateHash = false } = {}) {
    const pData = Sidebar.getPatternsData();
    const entries = (pData.patterns && pData.patterns[patternName]) || [];

    noteView.innerHTML = `<div class="note-loading">Loading # ${escapeHtml(patternName)}…</div>`;
    if (prevNextNav) prevNextNav.classList.add("hidden");

    if (updateHash) {
      history.replaceState(null, "", `#pattern/${encodeURIComponent(patternName)}`);
    }

    if (window.innerWidth <= 900) {
      document.getElementById("sidebar").classList.add("collapsed");
    }

    // Fetch each needed markdown file once
    const uniqueFiles = new Map();
    entries.forEach((e) => uniqueFiles.set(`${e.topic}/${e.file}`, { topic: e.topic, file: e.file }));

    const parsedFiles = new Map();
    await Promise.all(
      Array.from(uniqueFiles.entries()).map(async ([key, { topic, file }]) => {
        const raw = await fetchRawNote(topic, file);
        const { html } = DSAParser.parse(raw);
        const wrapper = document.createElement("div");
        wrapper.innerHTML = html;
        parsedFiles.set(key, wrapper);
      })
    );

    // Extract matching problem cards across all topics
    const cards = [];
    entries.forEach((entry, idx) => {
      const key = `${entry.topic}/${entry.file}`;
      const wrapper = parsedFiles.get(key);
      if (!wrapper) return;

      const found = Array.from(wrapper.querySelectorAll(".problem-card")).find(
        (el) => el.id === entry.id
      );
      if (!found) return;

      const card = found.cloneNode(true);
      const uniqueId = `pat-${idx}-${entry.id}`;
      card.id = uniqueId;
      card.dataset.sourceTopic = entry.topic;
      card.dataset.sourceFile = entry.file;

      // Resolve dry-run images against this problem's actual Notes/<Topic>/ folder
      processCardImages(card, entry.topic);

      // Add clickable Topic origin button next to the problem title
      const head = card.querySelector(".problem-card-head");
      const titleEl = card.querySelector(".problem-title");
      if (head && titleEl) {
        const leftWrap = document.createElement("div");
        leftWrap.className = "problem-head-left";
        titleEl.replaceWith(leftWrap);
        leftWrap.appendChild(titleEl);

        const originBtn = document.createElement("button");
        originBtn.type = "button";
        originBtn.className = "topic-origin-btn";
        originBtn.textContent = `${entry.topic} / ${entry.file}`;
        originBtn.title = `Open ${entry.topic} / ${entry.file}`;
        originBtn.addEventListener("click", () => {
          Sidebar.selectNote(entry.topic, entry.file, { scrollToId: entry.id });
        });
        leftWrap.appendChild(originBtn);
      }

      cards.push({ card, entry, uniqueId });
    });

    // Build Topic cross-filter chips
    const topics = [...new Set(cards.map((c) => c.entry.topic))].sort((a, b) => a.localeCompare(b));
    let selectedTopic = "ALL";
    let onlyMatching = false;

    const headerHtml = `
      <div class="view-header">
        <div class="view-eyebrow is-pattern">Pattern Collection (Across All Topics)</div>
        <div class="view-title-row">
          <h1 class="view-title"># ${escapeHtml(patternName)}</h1>
          <span class="view-stats">${cards.length} ${cards.length === 1 ? "problem" : "problems"} across ${topics.length} ${topics.length === 1 ? "topic" : "topics"}</span>
        </div>
        <p class="view-sub">Every problem where a Better or Optimal approach uses <strong>${escapeHtml(patternName)}</strong>. Narrow down by Topic below.</p>
      </div>
      <div class="filter-bar">
        <div class="filter-left">
          <span class="filter-label">Filter by Topic:</span>
          <button class="filter-chip topic-chip active" type="button" data-topic-filter="ALL">All Topics (${cards.length})</button>
          ${topics
            .map((tp) => {
              const cnt = cards.filter((c) => c.entry.topic === tp).length;
              return `<button class="filter-chip topic-chip" type="button" data-topic-filter="${escapeHtml(tp)}">${escapeHtml(tp)} (${cnt})</button>`;
            })
            .join("")}
        </div>
        <label class="focus-toggle">
          <input type="checkbox" id="onlyMatchingChk" />
          Only show ${escapeHtml(patternName)} approach
        </label>
      </div>
      <div class="note-body" id="patternCardsMount"></div>
    `;

    noteView.innerHTML = headerHtml;
    const mount = document.getElementById("patternCardsMount");
    cards.forEach(({ card }) => mount.appendChild(card));

    function applyPatternViewState() {
      const visibleToc = [];

      noteView.querySelectorAll("[data-topic-filter]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.topicFilter === selectedTopic);
      });

      cards.forEach(({ card, entry, uniqueId }) => {
        const showCard = selectedTopic === "ALL" || entry.topic === selectedTopic;
        card.classList.toggle("hidden", !showCard);

        if (showCard) {
          visibleToc.push({ id: uniqueId, text: entry.title, level: 2 });
        }

        const blocks = [...card.querySelectorAll(".approach-block")];
        const seps = [...card.querySelectorAll(".approach-sep")];

        blocks.forEach((block) => {
          const isMatch = block.dataset.pattern === patternName;
          if (onlyMatching) {
            block.classList.toggle("hidden", !isMatch);
            block.classList.remove("dimmed");
          } else {
            block.classList.remove("hidden");
            block.classList.toggle("dimmed", !isMatch);
          }
        });

        seps.forEach((sep) => sep.classList.toggle("hidden", onlyMatching));
        card.querySelectorAll(".callout-mistakes").forEach((m) => {
          m.classList.toggle("hidden", onlyMatching);
        });
      });

      UI.buildTOC(visibleToc);
    }

    noteView.querySelectorAll("[data-topic-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedTopic = btn.dataset.topicFilter;
        applyPatternViewState();
      });
    });

    const chk = document.getElementById("onlyMatchingChk");
    if (chk) {
      chk.addEventListener("change", () => {
        onlyMatching = chk.checked;
        applyPatternViewState();
      });
    }

    applyPatternViewState();
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  // Deep-link support: #pattern/Hashing OR #Topic/File
  function openFromHash() {
    const rawHash = location.hash.replace(/^#/, "");
    if (!rawHash) return;
    const parts = rawHash.split("/").map((s) => decodeURIComponent(s));

    if (parts[0] === "pattern" && parts[1]) {
      Sidebar.selectPattern(parts[1], { skipScrollIntoView: false });
      return;
    }

    const [topic, file] = parts;
    if (topic && file) {
      Sidebar.selectNote(topic, file, { skipScrollIntoView: false });
    }
  }

  openFromHash();
  window.addEventListener("hashchange", openFromHash);
})();