/**
 * script.js
 * ---------------------------------------------------
 * Top-level orchestrator. Wires Sidebar, MarkdownLoader,
 * Search, and UI together. Also handles URL hash routing
 * so a note can be linked/bookmarked/refreshed directly:
 *   #Topic/File
 * ---------------------------------------------------
 */

(async function main() {
  UI.init();
  Search.init();

  await Sidebar.init();

  Sidebar.onSelect(async (topic, file) => {
    await openNote(topic, file, { updateHash: true });
  });

  Search.onOpen(async (topic, file) => {
    Sidebar.selectNote(topic, file);
  });

  async function openNote(topic, file, { updateHash = false } = {}) {
    const result = await MarkdownLoader.loadNote(topic, file);
    if (!result) return;

    UI.buildTOC(result.toc);
    UI.updatePrevNext(topic, file, (t, f) => Sidebar.selectNote(t, f));

    if (updateHash) {
      history.replaceState(null, "", `#${encodeURIComponent(topic)}/${encodeURIComponent(file)}`);
    }

    // Collapse sidebar automatically on mobile after selecting a note
    if (window.innerWidth <= 900) {
      document.getElementById("sidebar").classList.add("collapsed");
    }

    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  // Deep-link support: open note referenced in the URL hash on load
  function openFromHash() {
    const hash = decodeURIComponent(location.hash.replace(/^#/, ""));
    if (!hash) return;
    const [topic, file] = hash.split("/");
    if (topic && file) {
      Sidebar.selectNote(topic, file, { skipScrollIntoView: false });
    }
  }

  openFromHash();
  window.addEventListener("hashchange", openFromHash);
})();
