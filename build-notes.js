/**
 * build-notes.js
 * ---------------------------------------------------
 * One-shot version of watcher.js: scans Notes/, regenerates
 * notes.json, and exits immediately (no continuous watching).
 * Used by `npm run update` before deploying.
 * ---------------------------------------------------
 */

const fs = require("fs");
const path = require("path");

const NOTES_DIR = path.join(__dirname, "Notes");
const OUTPUT_FILE = path.join(__dirname, "notes.json");

if (!fs.existsSync(NOTES_DIR)) {
  console.warn("Notes/ folder not found, writing empty notes.json");
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify({}, null, 2));
  process.exit(0);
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
console.log(`notes.json regenerated (${topics.length} topics)`);
