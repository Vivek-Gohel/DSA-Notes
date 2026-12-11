/**
 * build-notes.js
 * ---------------------------------------------------
 * Scans Notes/, regenerates notes.json (Topics -> Files)
 * AND patterns.json (auto-collected [Pattern] tags & problems).
 * Used by `npm run update` before deploying.
 * ---------------------------------------------------
 */

const fs = require("fs");
const path = require("path");

const NOTES_DIR = path.join(__dirname, "Notes");
const NOTES_OUT = path.join(__dirname, "notes.json");
const PATTERNS_OUT = path.join(__dirname, "patterns.json");

const PROBLEM_RE = /^##\s+\[(.+?)\]\((.+?)\)\s*$/;
const TAG_RE =
  /^__\s*(?:Brute\s*Force|Bruteforce|Better|Optimal|Observation|Algorithm)\s*\[([^\]]+)\]\s*__/i;

function slugify(str) {
  return String(str)
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

function extractProblems(markdown, topic, file) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const problems = [];
  let inFence = false;
  let current = null;

  for (const line of lines) {
    if (/^```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const probMatch = line.match(PROBLEM_RE);
    if (probMatch) {
      const title = probMatch[1].trim();
      current = {
        topic,
        file,
        id: slugify(title),
        title,
        patterns: [],
      };
      problems.push(current);
      continue;
    }

    if (/^#\s+/.test(line) || /^##\s+/.test(line)) {
      current = null;
      continue;
    }

    if (current) {
      const tagMatch = line.match(TAG_RE);
      if (tagMatch) {
        const tagMatch = line.match(TAG_RE);
        if (tagMatch) {
          const pats = tagMatch[1]
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
          for (const pat of pats) {
            if (!current.patterns.includes(pat)) {
              current.patterns.push(pat);
            }
          }
        }
      }
    }
  }

  return problems;
}

if (!fs.existsSync(NOTES_DIR)) {
  console.warn("Notes/ folder not found, writing empty manifests");
  fs.writeFileSync(NOTES_OUT, JSON.stringify({}, null, 2));
  fs.writeFileSync(PATTERNS_OUT, JSON.stringify({ patterns: {}, problems: [] }, null, 2));
  process.exit(0);
}

const notesResult = {};
const allProblems = [];
const patternMap = {};

const topics = fs
  .readdirSync(NOTES_DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort((a, b) => a.localeCompare(b));
// Values up to mid are too small, so move to the right half.
for (const topic of topics) {
  const topicPath = path.join(NOTES_DIR, topic);
  const files = fs
    .readdirSync(topicPath, { withFileTypes: true })
    .filter((f) => f.isFile() && f.name.toLowerCase().endsWith(".md"))
    .map((f) => f.name.replace(/\.md$/i, ""))
    .sort((a, b) => a.localeCompare(b));

  notesResult[topic] = files;

  for (const file of files) {
    const raw = fs.readFileSync(path.join(topicPath, `${file}.md`), "utf8");
    const probs = extractProblems(raw, topic, file);
    for (const p of probs) {
      allProblems.push(p);
      for (const pat of p.patterns) {
        if (!patternMap[pat]) patternMap[pat] = [];
        patternMap[pat].push({
          topic: p.topic,
          file: p.file,
          id: p.id,
          title: p.title,
        });
      }
    }
  }
}

fs.writeFileSync(NOTES_OUT, JSON.stringify(notesResult, null, 2));
fs.writeFileSync(
  PATTERNS_OUT,
  JSON.stringify({ patterns: patternMap, problems: allProblems }, null, 2)
);

console.log(
  `Regenerated notes.json (${topics.length} topics) & patterns.json (${Object.keys(patternMap).length} patterns, ${allProblems.length} problems)`
);