/**
 * sidebar.js
 * ---------------------------------------------------
 * Fetches notes.json & patterns.json (falling back to live
 * markdown scanning if patterns.json hasn't been built yet)
 * and renders the [ Topics | Patterns ] left sidebar.
 * ---------------------------------------------------
 */

const Sidebar = (() => {
  const container = document.getElementById("sidebarContent");
  let notesData = {};
  let patternsData = { patterns: {}, problems: [] };

  let mode = "topics"; // "topics" | "patterns"
  let activeTopic = null;
  let activeFile = null;
  let activePattern = null;
  let onSelectCallback = null;
  let onSelectPatternCallback = null;

  // Put your exact folder names from Notes/ in the order you want
  const TOPIC_ORDER = [
    "Maths",
    "Arrays",
    "Strings",
    "Binary Search",
    "Recursion",
    "Linked List",
    "Bit Manipulation",
    "Greedy",
    "Stack",
    "Queue",
    "Binary Trees",
    "Binary Search Trees",
    "Graphs",
    "DP",
    "Tries"
  ];

  function sortTopics(data) {
    return Object.keys(data).sort((a, b) => {
      const ia = TOPIC_ORDER.indexOf(a);
      const ib = TOPIC_ORDER.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.localeCompare(b);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function cssEscape(str) {
    return String(str).replace(/["\\]/g, "\\$&");
  }

  function iconChevron() {
    return `<svg class="topic-chevron" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>`;
  }

  async function fetchNotesJson() {
    const res = await fetch(`notes.json?_=${Date.now()}`);
    if (!res.ok) throw new Error("notes.json not found — run `node build-notes.js` first.");
    return res.json();
  }

  // Fallback scanner if user tests locally before running `node build-notes.js`
  async function scanPatternsFallback(data) {
    const PROBLEM_RE = /^##\s+\[(.+?)\]\((.+?)\)\s*$/;
    const TAG_RE =
      /^__\s*(?:Brute\s*Force|Bruteforce|Better|Optimal|Observation|Algorithm)\s*\[([^\]]+)\]\s*__/i;

    const allProblems = [];
    const patternMap = {};
    const tasks = [];

    Object.keys(data).forEach((topic) => {
      data[topic].forEach((file) => tasks.push({ topic, file }));
    });

    await Promise.all(
      tasks.map(async ({ topic, file }) => {
        try {
          const res = await fetch(MarkdownLoader.notePath(topic, file));
          if (!res.ok) return;
          const lines = (await res.text()).replace(/\r\n/g, "\n").split("\n");
          let inFence = false;
          let current = null;

          for (const line of lines) {
            if (/^```/.test(line)) { inFence = !inFence; continue; }
            if (inFence) continue;

            const m = line.match(PROBLEM_RE);
            if (m) {
              const title = m[1].trim();
              current = { topic, file, id: DSAParser.slugify(title), title, patterns: [] };
              allProblems.push(current);
              continue;
            }
            if (/^#\s+/.test(line) || /^##\s+/.test(line)) { current = null; continue; }
            if (current) {
              const t = line.match(TAG_RE);
              if (t) {
                t[1]
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean)
                  .forEach((pat) => {
                    if (!current.patterns.includes(pat)) current.patterns.push(pat);
                  });
              }
            }
          }
        } catch { }
      })
    );

    allProblems.forEach((p) => {
      p.patterns.forEach((pat) => {
        if (!patternMap[pat]) patternMap[pat] = [];
        patternMap[pat].push({ topic: p.topic, file: p.file, id: p.id, title: p.title });
      });
    });

    return { patterns: patternMap, problems: allProblems };
  }

  async function fetchPatternsJson(data) {
    try {
      const res = await fetch(`patterns.json?_=${Date.now()}`);
      if (res.ok) {
        const json = await res.json();
        if (json && json.patterns) return json;
      }
    } catch { }
    return scanPatternsFallback(data);
  }

  function render(data, pData) {
    notesData = data;
    if (pData) patternsData = pData;

    const topics = Object.keys(notesData).sort((a, b) => a.localeCompare(b));
    const patterns = Object.keys(patternsData.patterns || {}).sort(
      (a, b) => patternsData.patterns[b].length - patternsData.patterns[a].length
    );

    container.innerHTML = `
      <div class="mode-switch">
        <button class="mode-tab ${mode === "topics" ? "active" : ""}" data-mode="topics" type="button">
          Topics <span class="tab-count">${topics.length}</span>
        </button>
        <button class="mode-tab ${mode === "patterns" ? "active" : ""}" data-mode="patterns" type="button">
          Patterns <span class="tab-count">${patterns.length}</span>
        </button>
      </div>
      <div id="sidebarTopicsPane" class="${mode === "topics" ? "" : "hidden"}"></div>
      <div id="sidebarPatternsPane" class="${mode === "patterns" ? "" : "hidden"}"></div>
    `;

    // Bind mode tabs
    container.querySelectorAll(".mode-tab").forEach((tab) => {
      tab.addEventListener("click", () => setMode(tab.dataset.mode));
    });

    // ---- Topics Pane ----
    const topicsPane = document.getElementById("sidebarTopicsPane");
    if (topics.length === 0) {
      topicsPane.innerHTML = `<div class="sidebar-loading">No notes yet. Add a .md file inside Notes/&lt;Topic&gt;/</div>`;
    } else {
      topicsPane.innerHTML = `<div class="nav-section-label">By Topic Folder</div>`;
      topics.forEach((topic, idx) => {
        const files = notesData[topic];
        const group = document.createElement("div");
        group.className = "topic-group";
        if (idx === -1 || topic === activeTopic) group.classList.add("open");

        const header = document.createElement("button");
        header.className = "topic-header";
        header.type = "button";
        header.innerHTML = `${iconChevron()}<span>${escapeHtml(topic)}</span><span class="topic-count">${files.length}</span>`;
        header.addEventListener("click", () => group.classList.toggle("open"));

        const fileList = document.createElement("div");
        fileList.className = "topic-files";

        files.forEach((file) => {
          const link = document.createElement("a");
          link.href = "#";
          link.className = "file-link";
          if (topic === activeTopic && file === activeFile) link.classList.add("active");
          link.textContent = file;
          link.dataset.topic = topic;
          link.dataset.file = file;
          link.addEventListener("click", (e) => {
            e.preventDefault();
            selectNote(topic, file);
          });
          fileList.appendChild(link);
        });

        group.appendChild(header);
        group.appendChild(fileList);
        topicsPane.appendChild(group);
      });
    }

    // ---- Patterns Pane ----
    const patternsPane = document.getElementById("sidebarPatternsPane");
    if (patterns.length === 0) {
      patternsPane.innerHTML = `
        <div class="sidebar-empty">
          No patterns tagged yet.<br/><br/>
          Tag approaches like:<br/>
          <code>__Better [Two Pointers]__</code><br/>
          <code>__Optimal [Hashing]__</code><br/><br/>
          Then run <code>node build-notes.js</code> or <code>npm run update</code>.
        </div>`;
    } else {
      let pHtml = `<div class="nav-section-label">Auto-Collected Patterns</div>`;
      patterns.forEach((pat) => {
        const count = patternsData.patterns[pat].length;
        const isAct = pat === activePattern ? "active" : "";
        pHtml += `
          <button class="pattern-nav-btn ${isAct}" data-pattern="${escapeHtml(pat)}" type="button">
            <span class="nav-left"><span class="nav-hash">#</span> ${escapeHtml(pat)}</span>
            <span class="nav-count">${count}</span>
          </button>`;
      });
      patternsPane.innerHTML = pHtml;

      patternsPane.querySelectorAll(".pattern-nav-btn").forEach((btn) => {
        btn.addEventListener("click", () => selectPattern(btn.dataset.pattern));
      });
    }
  }

  function setMode(nextMode) {
    mode = nextMode;
    container.querySelectorAll(".mode-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.mode === mode);
    });
    document.getElementById("sidebarTopicsPane")?.classList.toggle("hidden", mode !== "topics");
    document.getElementById("sidebarPatternsPane")?.classList.toggle("hidden", mode !== "patterns");
  }

  function selectNote(topic, file, opts = {}) {
    activeTopic = topic;
    activeFile = file;
    activePattern = null;
    setMode("topics");

    container.querySelectorAll(".file-link").forEach((el) => {
      el.classList.toggle("active", el.dataset.topic === topic && el.dataset.file === file);
    });
    container.querySelectorAll(".pattern-nav-btn").forEach((el) => el.classList.remove("active"));

    const activeLink = container.querySelector(
      `.file-link[data-topic="${cssEscape(topic)}"][data-file="${cssEscape(file)}"]`
    );
    if (activeLink) {
      activeLink.closest(".topic-group")?.classList.add("open");
      if (!opts.skipScrollIntoView) {
        activeLink.scrollIntoView({ block: "nearest" });
      }
    }

    if (onSelectCallback) onSelectCallback(topic, file, opts);
  }

  function selectPattern(patternName, opts = {}) {
    activePattern = patternName;
    activeTopic = null;
    activeFile = null;
    setMode("patterns");

    container.querySelectorAll(".file-link").forEach((el) => el.classList.remove("active"));
    container.querySelectorAll(".pattern-nav-btn").forEach((el) => {
      el.classList.toggle("active", el.dataset.pattern === patternName);
    });

    const activeBtn = container.querySelector(
      `.pattern-nav-btn[data-pattern="${cssEscape(patternName)}"]`
    );
    if (activeBtn && !opts.skipScrollIntoView) {
      activeBtn.scrollIntoView({ block: "nearest" });
    }

    if (onSelectPatternCallback) onSelectPatternCallback(patternName, opts);
  }

  function getFlatList() {
    const topics = Object.keys(notesData).sort((a, b) => a.localeCompare(b));
    const flat = [];
    topics.forEach((topic) => {
      notesData[topic].forEach((file) => flat.push({ topic, file }));
    });
    return flat;
  }

  function getActive() {
    return { topic: activeTopic, file: activeFile, pattern: activePattern, mode };
  }

  function getData() {
    return notesData;
  }

  function getPatternsData() {
    return patternsData;
  }

  function onSelect(cb) {
    onSelectCallback = cb;
  }

  function onSelectPattern(cb) {
    onSelectPatternCallback = cb;
  }

  async function init() {
    try {
      const data = await fetchNotesJson();
      const pData = await fetchPatternsJson(data);
      render(data, pData);
    } catch (err) {
      container.innerHTML = `<div class="sidebar-loading">⚠ ${err.message}</div>`;
    }
  }

  return {
    init,
    selectNote,
    selectPattern,
    setMode,
    onSelect,
    onSelectPattern,
    getActive,
    getData,
    getPatternsData,
    getFlatList,
    render,
    fetchNotesJson,
  };
})();