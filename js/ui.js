/**
 * ui.js
 * ---------------------------------------------------
 * Everything that isn't content: theme switching, sidebar
 * collapse, code copy buttons, table-of-contents generation
 * + scroll-spy, and previous/next note navigation.
 * ---------------------------------------------------
 */

const UI = (() => {
  const themeToggle = document.getElementById("themeToggle");
  const sidebarToggle = document.getElementById("sidebarToggle");
  const sidebar = document.getElementById("sidebar");
  const tocRail = document.getElementById("tocRail");
  const tocList = document.getElementById("tocList");
  const noteView = document.getElementById("noteView");
  const prevNextNav = document.getElementById("prevNextNav");
  const prevBtn = document.getElementById("prevNoteBtn");
  const nextBtn = document.getElementById("nextNoteBtn");
  const prevTitle = document.getElementById("prevNoteTitle");
  const nextTitle = document.getElementById("nextNoteTitle");

  let scrollSpyObserver = null;

  // ---------- Theme ----------
  function initTheme() {
    const saved = localStorageSafeGet("dsa-notes-theme");
    const theme = saved || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    document.documentElement.setAttribute("data-theme", theme);

    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorageSafeSet("dsa-notes-theme", next);
    });
  }

  // In-memory fallback in case localStorage is unavailable (e.g. sandboxed preview)
  const memoryStore = {};
  function localStorageSafeGet(key) {
    try { return window.localStorage.getItem(key); } catch { return memoryStore[key] || null; }
  }
  function localStorageSafeSet(key, val) {
    try { window.localStorage.setItem(key, val); } catch { memoryStore[key] = val; }
  }

  // ---------- Sidebar collapse ----------
  function initSidebarToggle() {
    sidebarToggle.addEventListener("click", () => {
      sidebar.classList.toggle("collapsed");
    });

    // Auto-collapse on small screens by default
    if (window.innerWidth <= 900) {
      sidebar.classList.add("collapsed");
    }
  }

  // ---------- Copy buttons (event delegation, works for dynamically loaded notes) ----------
  function initCopyButtons() {
    noteView.addEventListener("click", (e) => {
      const btn = e.target.closest(".copy-btn");
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();

      const targetId = btn.dataset.copyTarget;
      const codeEl = document.getElementById(targetId);
      if (!codeEl) return;

      navigator.clipboard
        .writeText(codeEl.textContent)
        .then(() => {
          btn.classList.add("copied");
          btn.textContent = "Copied!";
          setTimeout(() => {
            btn.classList.remove("copied");
            btn.textContent = "Copy";
          }, 1400);
        })
        .catch(() => { });
    });
  }

  // ---------- Image Lightbox (click any dry-run image to zoom full-screen) ----------
  function initImageLightbox() {
    const overlay = document.createElement("div");
    overlay.className = "img-lightbox hidden";
    overlay.innerHTML = `<img alt="Zoomed diagram" /><div class="img-lightbox-caption"></div>`;
    document.body.appendChild(overlay);

    const zoomImg = overlay.querySelector("img");
    const zoomCap = overlay.querySelector(".img-lightbox-caption");

    noteView.addEventListener("click", (e) => {
      const img = e.target.closest(".dryrun-img");
      if (!img) return;
      zoomImg.src = img.src;
      zoomCap.textContent = img.alt || "";
      overlay.classList.remove("hidden");
    });

    overlay.addEventListener("click", () => overlay.classList.add("hidden"));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") overlay.classList.add("hidden");
    });
  }

  // ---------- In-Page Pattern Filter (clicks on filter chips or # Pattern pills) ----------
  function initPagePatternFilter() {
    function applyPatternFilter(selected) {
      const chips = noteView.querySelectorAll(".filter-chip[data-pattern-filter]");
      chips.forEach((chip) => {
        chip.classList.toggle("active", chip.dataset.patternFilter === selected);
      });

      noteView.querySelectorAll(".problem-card").forEach((card) => {
        const patterns = (card.dataset.patterns || "").split("|").filter(Boolean);
        const matchCard = selected === "ALL" || patterns.includes(selected);
        card.classList.toggle("hidden", !matchCard);

        card.querySelectorAll(".approach-block").forEach((block) => {
          const isMatch = selected === "ALL" || block.dataset.pattern === selected;
          block.classList.toggle("dimmed", !isMatch);
        });
      });
    }

    noteView.addEventListener("click", (e) => {
      const chip = e.target.closest(".filter-chip[data-pattern-filter]");
      if (chip) {
        applyPatternFilter(chip.dataset.patternFilter);
        return;
      }

      const pill = e.target.closest(".pattern-pill-btn[data-pattern-jump]");
      if (pill) {
        const targetPat = pill.dataset.patternJump;
        const activeChip = noteView.querySelector(".filter-chip.active");
        const next = activeChip && activeChip.dataset.patternFilter === targetPat ? "ALL" : targetPat;
        applyPatternFilter(next);
      }
    });
  }

  // ---------- Table of contents + scroll spy ----------
  function buildTOC(toc) {
    tocList.innerHTML = "";
    if (scrollSpyObserver) scrollSpyObserver.disconnect();

    if (!toc || toc.length === 0) {
      tocRail.classList.add("hidden");
      return;
    }

    tocRail.classList.remove("hidden");

    toc.forEach((item) => {
      const link = document.createElement("a");
      link.href = `#${item.id}`;
      link.className = "toc-link" + (item.level === 2 ? " toc-sub" : "");
      link.textContent = item.text;
      link.addEventListener("click", (e) => {
        e.preventDefault();
        document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      tocList.appendChild(link);
    });

    // Scroll spy
    const headingEls = toc
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (headingEls.length === 0) return;

    scrollSpyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            tocList.querySelectorAll(".toc-link").forEach((el) => {
              el.classList.toggle("active", el.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 }
    );

    headingEls.forEach((el) => scrollSpyObserver.observe(el));
  }

  // ---------- Prev / Next ----------
  function updatePrevNext(topic, file, onNavigate) {
    const flat = Sidebar.getFlatList();
    const idx = flat.findIndex((n) => n.topic === topic && n.file === file);

    if (idx === -1) {
      prevNextNav.classList.add("hidden");
      return;
    }

    prevNextNav.classList.remove("hidden");

    const prev = flat[idx - 1];
    const next = flat[idx + 1];

    if (prev) {
      prevBtn.classList.remove("hidden");
      prevTitle.textContent = prev.file;
      prevBtn.onclick = () => onNavigate(prev.topic, prev.file);
    } else {
      prevBtn.classList.add("hidden");
    }

    if (next) {
      nextBtn.classList.remove("hidden");
      nextTitle.textContent = next.file;
      nextBtn.onclick = () => onNavigate(next.topic, next.file);
    } else {
      nextBtn.classList.add("hidden");
    }
  }

  function init() {
    initTheme();
    initSidebarToggle();
    initCopyButtons();
    initImageLightbox();
    initPagePatternFilter();
  }

  return { init, buildTOC, updatePrevNext };
})();
