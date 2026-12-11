/**
 * parser.js
 * ---------------------------------------------------
 * Turns raw Markdown into the site's Vibrant Dracula UI:
 * # PATTERN NAME            -> Pattern header + subtitle
 * ## [Title](url)           -> Problem card + dynamic platform button
 * __Bruteforce__            -> Orange flat callout (also accepts __Brute Force__)
 * __Better__                -> Cyan/Blue flat callout
 * __Optimal__               -> Green flat callout
 * __Mistakes__              -> Red flat callout
 * __Dry Run__ / __Pattern__ -> Purple flat callout
 * __Observation__/__Algorithm__ -> Still supported for older notes
 * __Time:... & Space:...__  -> Inline pills right under each approach
 * ```lang ... ```           -> Collapsible code drawer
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

  const LABEL_REGEX = /^__\s*(Brute\s*Force|Better|Optimal|Observation|Algorithm|Mistakes|Pattern|Dry\s*Run)\s*__\s*(.*)$/i;
  const STOP_REGEX = /^__\s*(Brute\s*Force|Better|Optimal|Observation|Algorithm|Mistakes|Pattern|Dry\s*Run|Time\s*:)/i;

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
      <details class="code-drawer" open>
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

  function renderCallout(kind, label, bodyMd) {
    return `
      <div class="callout callout-${kind}">
        <div class="callout-label">${escapeHtml(label)}</div>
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
    let hasApproach = false;

    function flushPlain() {
      if (plainBuffer.length) {
        html += renderInline(plainBuffer.join("\n"));
        plainBuffer = [];
      }
    }

    function closeProblemCard() {
      if (inProblemCard) {
        html += `</div>`;
        inProblemCard = false;
        hasApproach = false;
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

      // H1 pattern header: # SOMETHING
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

        const eyebrow = /extra/i.test(text) ? "Practice" : "Pattern";
        html += `<div class="pattern-header" id="${id}">
          <div class="pattern-eyebrow">${eyebrow}</div>
          <h2>${escapeHtml(text)}</h2>
          ${subtitle ? `<p class="pattern-subtitle">${escapeHtml(subtitle)}</p>` : ""}
        </div>`;
        continue;
      }

      // H2 problem: ## [Title](url)
      const problemMatch = line.match(/^##\s+\[(.+?)\]\((.+?)\)\s*$/);
      if (problemMatch) {
        flushPlain();
        closeProblemCard();
        const title = problemMatch[1].trim();
        const url = problemMatch[2].trim();
        const platform = detectPlatform(url);
        const id = slugify(title);
        toc.push({ id, text: title, level: 2 });

        html += `<div class="problem-card" id="${id}">
          <div class="problem-card-head">
            <h3 class="problem-title">${escapeHtml(title)}</h3>
            <a class="open-problem-btn ${platform.btnClass}" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">
              ${escapeHtml(platform.name)}
              <svg viewBox="0 0 24 24"><path d="M7 17L17 7M7 7h10v10"/></svg>
            </a>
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

      // Complexity line: __Time:O(N) & Space:O(1)__ (stays inline under its approach)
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
        const kind = rawLabel.toLowerCase().replace(/\s+/g, "");
        const displayLabel = kind === "bruteforce" ? "Bruteforce" : rawLabel;

        // Auto-add a subtle divider between multiple approaches in the same problem card
        if (inProblemCard && (kind === "bruteforce" || kind === "better" || kind === "optimal")) {
          if (hasApproach) {
            html += `<div class="approach-sep"></div>`;
          }
          hasApproach = true;
        }

        const bodyLines = [labelMatch[2]];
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
        html += renderCallout(kind, displayLabel, bodyLines.join("\n"));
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

    return { html, toc };
  }

  return { parse, detectPlatform, slugify };
})();