/**
 * parser.js
 * ---------------------------------------------------
 * Turns raw Markdown into the Calm Blue + Pink Patterns UI:
 * # SECTION NAME                   -> Section header + subtitle
 * ## [Title](url)                  -> Problem card + dynamic platform button
 * __Bruteforce__                   -> Orange flat callout (optional [Pattern1, Pattern2])
 * __Better [Pattern1, Pattern2]__  -> Calm Blue flat callout + pink # Pattern pills
 * __Optimal [Pattern1, Pattern2]__ -> Green flat callout + pink # Pattern pills
 * __Mistakes__                     -> Red flat callout
 * __Dry Run__                      -> Collapsible purple dropdown (closed by default)
 * __Pattern__                      -> Purple flat callout
 * __Observation__/__Algorithm__    -> Still supported for older notes
 * __Time:... & Space:...__         -> Inline pills right under each approach
 * ```lang ... ```                  -> Collapsible code drawer (closed by default)
 * ---------------------------------------------------
 */

const DSAParser = (() => {
  const PLATFORMS = [
    { match: /leetcode\.com/i, name: "LeetCode", btnClass: "btn-leetcode" },
    { match: /geeksforgeeks\.org/i, name: "GFG", btnClass: "btn-gfg" },
    { match: /codeforces\.com/i, name: "Codeforces", btnClass: "btn-codeforces" },
    { match: /codechef\.com/i, name: "CodeChef", btnClass: "btn-codechef" },
    { match: /atcoder\.jp/i, name: "AtCoder", btnClass: "btn-atcoder" },
    { match: /cses\.fi/i, name: "CSES", btnClass: "btn-cses" },
  ];

  const LABEL_REGEX =
    /^__\s*(Brute\s*Force|Bruteforce|Better|Optimal|Observation|Algorithm|Mistakes|Pattern|Dry\s*Run)(?:\s*\[([^\]]+)\])?\s*__\s*(.*)$/i;

  const STOP_REGEX =
    /^__\s*(Brute\s*Force|Bruteforce|Better|Optimal|Observation|Algorithm|Mistakes|Pattern|Dry\s*Run|Time\s*:)/i;

  function detectPlatform(url) {
    for (const p of PLATFORMS) {
      if (p.match.test(url)) return p;
    }
    return { name: "Open Problem", btnClass: "btn-external" };
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function slugify(str) {
    return str
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");
  }

  function renderInline(mdText) {
    if (!mdText.trim()) return "";
    if (typeof marked !== "undefined") {
      return marked.parse(mdText.trim());
    }
    return `<p>${escapeHtml(mdText.trim())}</p>`;
  }

  function renderCodeBlock(lang, code) {
    const id = "code-" + Math.random().toString(36).slice(2, 9);
    const displayLang = lang ? `${lang.toUpperCase()} Solution` : "Code Solution";
    let highlighted;
    try {
      if (typeof hljs !== "undefined" && lang && hljs.getLanguage(lang)) {
        highlighted = hljs.highlight(code, { language: lang }).value;
      } else if (typeof hljs !== "undefined") {
        highlighted = hljs.highlightAuto(code).value;
      } else {
        highlighted = escapeHtml(code);
      }
    } catch (e) {
      highlighted = escapeHtml(code);
    }

    return `
      <details class="code-drawer">
        <summary>
          <span class="code-drawer-left">
            <span class="drawer-chevron">▶</span>
            <span class="code-lang-tag">${escapeHtml(displayLang)}</span>
          </span>
          <button class="copy-btn" type="button" data-copy-target="${id}" title="Copy code">Copy</button>
        </summary>
        <pre><code id="${id}" class="hljs language-${escapeHtml(lang || "")}">${highlighted}</code></pre>
      </details>`;
  }

  function buildComplexityPills(text) {
    const timeMatch = text.match(/Time\s*:\s*([^&]+)/i);
    const spaceMatch = text.match(/Space\s*:\s*(.+)/i);
    const time = timeMatch ? timeMatch[1].trim() : null;
    const space = spaceMatch ? spaceMatch[1].trim() : null;

    if (!time && !space) return "";

    let pills = "";
    if (time) {
      pills += `<span class="complexity-pill"><span>Time</span>${escapeHtml(time)}</span>`;
    }
    if (space) {
      pills += `<span class="complexity-pill"><span>Space</span>${escapeHtml(space)}</span>`;
    }
    return pills;
  }

  function renderCallout(kind, label, patternTags, bodyMd) {
    if (kind === "dryrun") {
      return `
        <details class="dryrun-drawer">
          <summary>
            <span class="dryrun-drawer-left">
              <span class="drawer-chevron">▶</span>
              <span class="callout-label">${escapeHtml(label)}</span>
            </span>
            <span class="dryrun-hint">Click to view</span>
          </summary>
          <div class="dryrun-drawer-body callout-body">${renderInline(bodyMd)}</div>
        </details>`;
    }

    const patternPills = (patternTags || [])
      .map(
        (tag) =>
          `<button class="pattern-pill-btn" type="button" data-pattern-jump="${escapeHtml(tag)}" title="Filter by ${escapeHtml(tag)}"># ${escapeHtml(tag)}</button>`
      )
      .join("");

    return `
      <div class="callout callout-${kind}">
        <div class="callout-top">
          <span class="callout-label">${escapeHtml(label)}</span>
          ${patternPills ? `<div class="pattern-pill-group">${patternPills}</div>` : ""}
        </div>
        <div class="callout-body">${renderInline(bodyMd)}</div>
      </div>`;
  }

  function parse(markdown) {
    const lines = markdown.replace(/\r\n/g, "\n").split("\n");
    let html = "";
    const toc = [];
    let i = 0;

    let plainBuffer = [];
    let inProblemCard = false;
    let inApproach = false;
    let hasApproach = false;

    let cardCounter = 0;
    let currentCardId = null;
    const cardPatterns = {};
    const pagePatternCounts = new Map();

    function flushPlain() {
      if (plainBuffer.length) {
        html += renderInline(plainBuffer.join("\n"));
        plainBuffer = [];
      }
    }

    function closeApproach() {
      if (inApproach) {
        html += `</div>`;
        inApproach = false;
      }
    }

    function closeProblemCard() {
      closeApproach();
      if (inProblemCard) {
        if (currentCardId && cardPatterns[currentCardId]) {
          cardPatterns[currentCardId].forEach((pat) => {
            pagePatternCounts.set(pat, (pagePatternCounts.get(pat) || 0) + 1);
          });
        }
        html += `</div>`;
        inProblemCard = false;
        hasApproach = false;
        currentCardId = null;
      }
    }

    while (i < lines.length) {
      const line = lines[i];

      // Code fence
      const fenceMatch = line.match(/^```(\w*)\s*$/);
      if (fenceMatch) {
        flushPlain();
        const lang = fenceMatch[1];
        const codeLines = [];
        i++;
        while (i < lines.length && !/^```\s*$/.test(lines[i])) {
          codeLines.push(lines[i]);
          i++;
        }
        i++;
        html += renderCodeBlock(lang, codeLines.join("\n"));
        continue;
      }

      // H1 section header: # SOMETHING
      const h1Match = line.match(/^#\s+(.+?)\s*$/);
      if (h1Match) {
        flushPlain();
        closeProblemCard();
        const text = h1Match[1].trim().replace(/:-$/, "");
        const id = slugify(text);
        toc.push({ id, text, level: 1 });

        i++;
        let subtitle = "";
        let peek = i;
        if (peek < lines.length && lines[peek].trim() === "") peek++;
        const quoteMatch = peek < lines.length ? lines[peek].match(/^>\s?(.+)$/) : null;
        if (quoteMatch) {
          subtitle = quoteMatch[1].trim();
          i = peek + 1;
        }

        const eyebrow = /extra/i.test(text) ? "Practice" : "Section";
        html += `<div class="pattern-header" id="${id}">
          <div class="pattern-eyebrow">${eyebrow}</div>
          <h2>${escapeHtml(text)}</h2>
          ${subtitle ? `<p class="pattern-subtitle">${escapeHtml(subtitle)}</p>` : ""}
        </div>`;
        continue;
      }

      // H2 problem: ## [Title](url)
      const problemMatch = line.match(/^##\s+\[(.+?)\]\(([^)]*)\)\s*$/);
      // H2 problem: ## [Title](url) or ## [Title]()
      const problemMatch = line.match(/^##\s+\[(.+?)\]\(([^)]*)\)\s*$/);
      if (problemMatch) {
        flushPlain();
        closeProblemCard();
        const title = problemMatch[1].trim();
        const url = problemMatch[2].trim();
        const platform = detectPlatform(url);
        const id = slugify(title);
        currentCardId = "card-" + ++cardCounter;
        cardPatterns[currentCardId] = new Set();
        toc.push({ id, text: title, level: 2 });

        const actionBtn = url
          ? `<a class="open-problem-btn ${platform.btnClass}" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">
              ${escapeHtml(platform.name)}
              <svg viewBox="0 0 24 24"><path d="M7 17L17 7M7 7h10v10"/></svg>
            </a>`
          : "";

        html += `<div class="problem-card" id="${id}" data-patterns="<!--PATTERNS_${currentCardId}-->">
          <div class="problem-card-head">
            <h3 class="problem-title">${escapeHtml(title)}</h3>
            ${actionBtn}
          </div>`;
        inProblemCard = true;
        hasApproach = false;
        i++;
        continue;
      }

      // H2 plain heading: ## Something
      const h2PlainMatch = line.match(/^##\s+(.+?)\s*$/);
      if (h2PlainMatch) {
        flushPlain();
        closeProblemCard();
        const text = h2PlainMatch[1].trim();
        const id = slugify(text);
        toc.push({ id, text, level: 2 });
        html += `<h3 class="plain-heading" id="${id}">${escapeHtml(text)}</h3>`;
        i++;
        continue;
      }

      // Complexity line: __Time:O(N) & Space:O(1)__ (stays inline inside active approach)
      const complexityMatch = line.match(/^__\s*(Time\s*:.*?Space\s*:.*?)\s*__(.*)$/i);
      if (complexityMatch) {
        flushPlain();
        const pills = buildComplexityPills(complexityMatch[1]);
        const extraNote = complexityMatch[2] ? complexityMatch[2].trim() : "";
        if (pills) {
          html += `<div class="complexity-row">${pills}</div>`;
        }
        if (extraNote) {
          html += `<p class="complexity-note">${escapeHtml(extraNote)}</p>`;
        }
        i++;
        continue;
      }

      // Labeled section: Bruteforce, Better, Optimal, Mistakes, Dry Run, Pattern (+ legacy Obs/Alg)
      const labelMatch = line.match(LABEL_REGEX);
      if (labelMatch) {
        flushPlain();
        const rawLabel = labelMatch[1].trim();
        const patternTags = labelMatch[2]
          ? labelMatch[2]
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
          : [];
        const kind = rawLabel.toLowerCase().replace(/\s+/g, "");
        const displayLabel = kind === "bruteforce" ? "Bruteforce" : rawLabel;
        const isApproach = kind === "bruteforce" || kind === "better" || kind === "optimal";

        if (isApproach && inProblemCard) {
          closeApproach();
          if (hasApproach) {
            html += `<div class="approach-sep"></div>`;
          }
          hasApproach = true;
          if (patternTags.length && currentCardId) {
            patternTags.forEach((tag) => cardPatterns[currentCardId].add(tag));
          }
          html += `<div class="approach-block" data-patterns="${escapeHtml(patternTags.join("|"))}">`;
          inApproach = true;
        } else {
          closeApproach();
        }

        const bodyLines = [labelMatch[3]];
        i++;
        while (i < lines.length) {
          const l = lines[i];
          if (
            /^#{1,2}\s+/.test(l) ||
            /^```/.test(l) ||
            STOP_REGEX.test(l) ||
            /^---\s*$/.test(l) ||
            /^>\s?/.test(l)
          ) {
            break;
          }
          bodyLines.push(l);
          i++;
        }
        html += renderCallout(kind, displayLabel, patternTags, bodyLines.join("\n"));
        continue;
      }

      // Divider
      if (/^---\s*$/.test(line)) {
        flushPlain();
        i++;
        continue;
      }

      // Plain markdown text
      plainBuffer.push(line);
      i++;
    }

    flushPlain();
    closeProblemCard();

    // Inject collected pattern list into each problem card
    html = html.replace(/<!--PATTERNS_(card-\d+)-->/g, (_, cid) =>
      cardPatterns[cid] ? escapeHtml(Array.from(cardPatterns[cid]).join("|")) : ""
    );

    // If this note has any [Pattern] tags, prepend the live filter bar at the top
    if (pagePatternCounts.size > 0) {
      const chips = Array.from(pagePatternCounts.entries())
        .sort((a, b) => b[1] - a[1])
        .map(
          ([pat, cnt]) =>
            `<button class="filter-chip" type="button" data-pattern-filter="${escapeHtml(pat)}"># ${escapeHtml(pat)} (${cnt})</button>`
        )
        .join("");

      const filterBar = `
        <div class="filter-bar">
          <div class="filter-left">
            <span class="filter-label">Filter by Pattern:</span>
            <button class="filter-chip active" type="button" data-pattern-filter="ALL">All (${cardCounter})</button>
            ${chips}
          </div>
        </div>`;

      html = filterBar + html;
    }

    return { html, toc, patterns: Array.from(pagePatternCounts.keys()) };
  }

  return { parse, detectPlatform, slugify };
})();