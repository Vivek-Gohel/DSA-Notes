/**
 * ui.js
 * ---------------------------------------------------
 * Handles theme toggling, sidebar toggle, code copy,
 * dry-run image lightbox zoom, in-page pattern filtering,
 * right-rail TOC scroll tracking, and Prev / Next navigation.
 * ---------------------------------------------------
 */

const UI = (() => {
  const noteView = document.getElementById("noteView");
  const tocRail = document.getElementById("tocRail");
  const tocList = document.getElementById("tocList");
  const prevNextNav = document.getElementById("prevNextNav");
  const prevBtn = document.getElementById("prevNoteBtn");
  const nextBtn = document.getElementById("nextNoteBtn");
  const prevTitle = document.getElementById("prevNoteTitle");
  const nextTitle = document.getElementById("nextNoteTitle");

  let currentTocItems = [];
  let scrollTicking = false;

  // ---------- Theme (Dark / Light) ----------
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("dsa-theme", theme);
  }

  function initTheme() {
    const saved = localStorage.getItem("dsa-theme") || "dark";
    applyTheme(saved);

    document.getElementById("themeToggle")?.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  // ---------- Sidebar Collapse ----------
  function initSidebarToggle() {
    const sidebar = document.getElementById("sidebar");
    document.getElementById("sidebarToggle")?.addEventListener("click", () => {
      sidebar?.classList.toggle("collapsed");
    });
  }

  // ---------- Copy Code Buttons ----------
  function initCopyButtons() {
    noteView.addEventListener("click", async (e) => {
      const btn = e.target.closest(".copy-btn");
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();

      const targetId = btn.dataset.copyTarget;
      const codeEl = targetId
        ? document.getElementById(targetId)
        : btn.closest(".code-drawer")?.querySelector("code");
      if (!codeEl) return;

      try {
        await navigator.clipboard.writeText(codeEl.textContent);
        btn.classList.add("copied");
        btn.textContent = "Copied!";
        setTimeout(() => {
          btn.classList.remove("copied");
          btn.textContent = "Copy";
        }, 1400);
      } catch {}
    });
  }

  // ---------- Full-Screen Image Lightbox Zoom ----------
  function initImageLightbox() {
    noteView.addEventListener("click", (e) => {
      const img = e.target.closest("img.dryrun-img");
      if (!img) return;

      const overlay = document.createElement("div");
      overlay.className = "img-lightbox";

      const bigImg = document.createElement("img");
      bigImg.src = img.src;
      bigImg.alt = img.alt || "Dry-run diagram";
      overlay.appendChild(bigImg);

      if (img.alt && img.alt.trim()) {
        const cap = document.createElement("div");
        cap.className = "img-lightbox-caption";
        cap.textContent = img.alt.trim();
        overlay.appendChild(cap);
      }

      const closeBox = () => overlay.remove();
      overlay.addEventListener("click", closeBox);

      const onKey = (ev) => {
        if (ev.key === "Escape") {
          closeBox();
          document.removeEventListener("keydown", onKey);
        }
      };
      document.addEventListener("keydown", onKey);

      document.body.appendChild(overlay);
    });
  }

  // ---------- In-Page Pattern Filter & Pill Jump ----------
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
          const blockPats = (block.dataset.patterns || "").split("|").filter(Boolean);
          const isMatch = selected === "ALL" || blockPats.includes(selected);
          block.classList.toggle("dimmed", !isMatch);
        });
      });

      updateActiveTOC();
    }

    noteView.addEventListener("click", (e) => {
      const chip = e.target.closest(".filter-chip[data-pattern-filter]");
      if (chip) {
        applyPatternFilter(chip.dataset.patternFilter);
        return;
      }

      const pill = e.target.closest(".pattern-pill-btn[data-pattern-jump]");
      if (pill) {
        Sidebar.selectPattern(pill.dataset.patternJump);
      }
    });
  }

  // ---------- Right Rail TOC + Scroll Tracking ----------
  function updateActiveTOC() {
    if (!tocList || currentTocItems.length === 0) return;

    const visible = [];
    for (const item of currentTocItems) {
      const el = document.getElementById(item.id);
      if (el && !el.classList.contains("hidden") && el.offsetParent !== null) {
        visible.push({ id: item.id, el });
      }
    }

    if (visible.length === 0) return;

    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 16;

    let activeId = visible[0].id;
    if (atBottom) {
      activeId = visible[visible.length - 1].id;
    } else {
      for (const entry of visible) {
        if (entry.el.getBoundingClientRect().top <= 120) {
          activeId = entry.id;
        }
      }
    }

    tocList.querySelectorAll(".toc-link").forEach((link) => {
      const isMatch = link.dataset.tocId === activeId;
      const wasActive = link.classList.contains("active");
      link.classList.toggle("active", isMatch);
      if (isMatch && !wasActive) {
        link.scrollIntoView({ block: "nearest" });
      }
    });
  }

  function initScrollSpy() {
    window.addEventListener(
      "scroll",
      () => {
        if (scrollTicking) return;
        scrollTicking = true;
        requestAnimationFrame(() => {
          updateActiveTOC();
          scrollTicking = false;
        });
      },
      { passive: true }
    );
  }

  function buildTOC(items) {
    currentTocItems = items || [];
    if (!tocRail || !tocList) return;
    if (currentTocItems.length === 0) {
      tocRail.classList.add("hidden");
      tocList.innerHTML = "";
      return;
    }

    tocRail.classList.remove("hidden");
    tocList.innerHTML = currentTocItems
      .map(
        (it) =>
          `<a class="toc-link${it.level === 2 ? " toc-sub" : ""}" data-toc-id="${escapeHtml(it.id)}" href="#${encodeURIComponent(it.id)}">${escapeHtml(it.text)}</a>`
      )
      .join("");

    updateActiveTOC();
  }

  // ---------- Prev / Next Footer Navigation ----------
  function updatePrevNext(topic, file, onNavigate) {
    if (!prevNextNav) return;
    const flat = Sidebar.getFlatList();
    const idx = flat.findIndex((x) => x.topic === topic && x.file === file);

    if (idx === -1) {
      prevNextNav.classList.add("hidden");
      return;
    }

    prevNextNav.classList.remove("hidden");
    const prev = flat[idx - 1];
    const next = flat[idx + 1];

    if (prev) {
      prevBtn.classList.remove("hidden");
      prevTitle.textContent = `${prev.topic} / ${prev.file}`;
      prevBtn.onclick = () => onNavigate(prev.topic, prev.file);
    } else {
      prevBtn.classList.add("hidden");
    }

    if (next) {
      nextBtn.classList.remove("hidden");
      nextTitle.textContent = `${next.topic} / ${next.file}`;
      nextBtn.onclick = () => onNavigate(next.topic, next.file);
    } else {
      nextBtn.classList.add("hidden");
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function init() {
    initTheme();
    initSidebarToggle();
    initCopyButtons();
    initImageLightbox();
    initPagePatternFilter();
    initScrollSpy();
  }

  return { init, buildTOC, updatePrevNext };
})();