/**
 * watcher.js
 * ---------------------------------------------------
 * Watches the Notes/ folder for any changes (new/renamed/
 * deleted folders or .md files) and regenerates notes.json.
 *
 * You should NEVER edit notes.json by hand — this script
 * is the only thing that writes to it.
 *
 * Run with: npm run watch   (or) node watcher.js
 * ---------------------------------------------------
 */

const chokidar = require("chokidar");
const fs = require("fs");
const path = require("path");

const NOTES_DIR = path.join(__dirname, "Notes");
const OUTPUT_FILE = path.join(__dirname, "notes.json");

// Debounce regeneration so rapid saves/renames don't trigger
// dozens of writes in a row.
let debounceTimer = null;
function scheduleRegenerate() {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(regenerate, 150);
}

function regenerate() {
  if (!fs.existsSync(NOTES_DIR)) {
    console.warn("Notes/ folder not found, writing empty notes.json");
    fs.writeFileSync(OUTPUT_FILE, JSON.stringify({}, null, 2));
    return;
  }

  const result = {};

  const topics = fs
    .readdirSync(NOTES_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort((a, b) => a.localeCompare(b));

  for (const topic of topics) {
    const topicPath = path.join(NOTES_DIR, topic);
    const files = fs
      .readdirSync(topicPath, { withFileTypes: true })
      .filter((f) => f.isFile() && f.name.toLowerCase().endsWith(".md"))
      .map((f) => f.name.replace(/\.md$/i, ""))
      .sort((a, b) => a.localeCompare(b));

    result[topic] = files;
  }

  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(result, null, 2));
  console.log(
    `[${new Date().toLocaleTimeString()}] notes.json regenerated (${topics.length} topics)`
  );
}

// Initial generation on startup
regenerate();

const watcher = chokidar.watch(NOTES_DIR, {
  ignoreInitial: true,
  persistent: true,
  // Wait for writes to finish before firing events (avoids reading
  // a half-written file on save).
  awaitWriteFinish: {
    stabilityThreshold: 100,
    pollInterval: 50,
  },
});

watcher
  .on("add", scheduleRegenerate) // new .md file created
  .on("unlink", scheduleRegenerate) // .md file deleted
  .on("addDir", scheduleRegenerate) // new topic folder created
  .on("unlinkDir", scheduleRegenerate) // topic folder deleted
  .on("error", (err) => console.error("Watcher error:", err));

console.log("Watching Notes/ for changes... (Ctrl+C to stop)");
