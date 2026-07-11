/**
 * parser.js
 * ---------------------------------------------------
 * Turns raw Markdown (written in the fixed DSA note format)
 * into the site's custom documentation HTML:
 *
 * # PATTERN NAME          -> Large pattern header
 * ## [Title](url)         -> Problem card (platform badge + open button)
 * __Pattern__             -> Neutral structure card
 * __Observation__         -> Blue info card
 * __Algorithm__           -> Green info card
 * __Mistakes__            -> Red warning card
 * __Time:O(N) & Space:O(1)__ -> Complexity badges
 * ```lang ... ```         -> Highlighted code block with copy button
 *
 * Anything that doesn't match a known block is passed through
 * to marked.js for standard Markdown rendering.
 * ---------------------------------------------------
 */

const DSAParser = (() => {
  const PLATFORMS = [
    { match: /leetcode\.com/i, name: "LeetCode", class: "platform-leetcode" },
    { match: /geeksforgeeks\.org/i, name: "GFG", class: "platform-gfg" },
    { match: /codeforces\.com/i, name: "Codeforces", class: "platform-codeforces" },
    { match: /codechef\.com/i, name: "CodeChef", class: "platform-codechef" },
    { match: /atcoder\.jp/i, name: "AtCoder", class: "platform-atcoder" },
    { match: /cses\.fi/i, name: "CSES", class: "platform-cses" },
  ];

  function detectPlatform(url) {
    for (const p of PLATFORMS) {
      if (p.match.test(url)) return p;
    }
    return { name: "External", class: "platform-external" };
  }

  function escapeHtml(str) {
    return str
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

  // Render a chunk of "plain" markdown (paragraphs/lists/etc.) via marked.js
  function renderInline(mdText) {
    if (!mdText.trim()) return "";
    if (typeof marked !== "undefined") {
      return marked.parse(mdText.trim());
    }
    return `<p>${escapeHtml(mdText.trim())}</p>`;
  }

  function renderCodeBlock(lang, code) {
    const id = "code-" + Math.random().toString(36).slice(2, 9);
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
      <div class="code-block-wrap">
        <span class="code-lang-tag">${escapeHtml(lang || "text")}</span>
        <button class="copy-btn" data-copy-target="${id}" title="Copy code" aria-label="Copy code">
          <svg viewBox="0 0 24 24"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
        </button>
        <pre><code id="${id}" class="hljs language-${escapeHtml(lang || "")}">${highlighted}</code></pre>
      </div>`;
  }

  function renderComplexity(text) {
    // e.g. "Time:O(N) & Space:O(1)"
    const timeMatch = text.match(/Time\s*:\s*([^&]+)/i);
    const spaceMatch = text.match(/Space\s*:\s*(.+)/i);
    const time = timeMatch ? timeMatch[1].trim() : null;
    const space = spaceMatch ? spaceMatch[1].trim() : null;

    if (!time && !space) return null;

    let row = `<div class="complexity-row">`;
    if (time) {
      row += `<div class="complexity-badge"><span class="cb-label">Time</span><span class="cb-value">${escapeHtml(time)}</span></div>`;
    }
    if (space) {
      row += `<div class="complexity-badge"><span class="cb-label">Space</span><span class="cb-value">${escapeHtml(space)}</span></div>`;
    }
    row += `</div>`;

    const icon = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>';
    return `
      <div class="info-card info-complexity">
        <div class="info-card-label">${icon}Complexity</div>
        <div class="info-card-body">${row}</div>
      </div>`;
  }

  function renderInfoCard(kind, label, bodyMd) {
    const icons = {
      observation: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg>',
      algorithm: '<svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>',
      mistakes: '<svg viewBox="0 0 24 24"><path d="M12 9v4M12 17h.01M10.3 3.9L2.5 17a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>',
      pattern: '<svg viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    };
    return `
      <div class="info-card info-${kind}">
        <div class="info-card-label">${icons[kind] || ""}${escapeHtml(label)}</div>
        <div class="info-card-body">${renderInline(bodyMd)}</div>
      </div>`;
  }

  /**
   * Split raw markdown into top-level blocks by scanning lines.
   * Recognized block starts:
   * # Heading          -> pattern header (h1) or plain heading fallback
   * ## [Title](url)    -> problem card start
   * ## Heading         -> plain sub-heading (e.g. "# Extra Problems" -> "## [Problem]")
   * __Label__          -> pattern/observation/algorithm/mistakes/complexity
   * ```lang / ```       -> code fence
   * ---                -> divider (ignored, just a separator)
   * anything else       -> accumulated into a "plain" paragraph buffer
   */
  function parse(markdown) {
    const lines = markdown.replace(/\r\n/g, "\n").split("\n");
    let html = "";
    let toc = []; // {id, text, level}
    let i = 0;

    let plainBuffer = [];
    let inProblemCard = false;

    function flushPlain() {
      if (plainBuffer.length) {
        html += renderInline(plainBuffer.join("\n"));
        plainBuffer = [];
      }
    }

    function closeProblemCard() {
      if (inProblemCard) {
        html += `</div>`; // close problem-card
        inProblemCard = false;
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
        i++; // skip closing fence
        html += renderCodeBlock(lang, codeLines.join("\n"));
        continue;
      }

      // H1 pattern header: # SOMETHING
      const h1Match = line.match(/^#\s+(.+?)\s*$/);
      if (h1Match) {
        flushPlain();
        closeProblemCard();
        const text = h1Match[1].trim();
        const id = slugify(text);
        toc.push({ id, text, level: 1 });

        // A pattern header is always followed by a "> subtitle" blockquote line
        // describing the pattern. Consume it here so it renders as a subtitle.
        i++;
        let subtitle = "";
        // allow a single blank line between the header and the blockquote, just in case
        let peek = i;
        if (peek < lines.length && lines[peek].trim() === "") peek++;
        const quoteMatch = peek < lines.length ? lines[peek].match(/^>\s?(.+)$/) : null;
        if (quoteMatch) {
          subtitle = quoteMatch[1].trim();
          i = peek + 1;
        }

        html += `<div class="pattern-header" id="${id}">
          <span class="pattern-tag">Pattern</span>
          <div class="pattern-header-text">
            <h2>${escapeHtml(text)}</h2>
            ${subtitle ? `<p class="pattern-subtitle">${escapeHtml(subtitle)}</p>` : ""}
          </div>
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
            <div class="problem-title-row">
              <h3 class="problem-title">${escapeHtml(title)}</h3>
              <span class="platform-badge ${platform.class}">${escapeHtml(platform.name)}</span>
            </div>
            <a class="open-problem-btn" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">
              Open Problem
              <svg viewBox="0 0 24 24"><path d="M7 17L17 7M7 7h10v10"/></svg>
            </a>
          </div>`;
        inProblemCard = true;
        i++;
        continue;
      }

      // H2 plain heading (no link): ## Something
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

      // Complexity line: __Time:O(N) & Space:O(1)__
      const complexityMatch = line.match(/^__\s*(Time\s*:.*Space\s*:.*?)\s*__\s*$/i);
      if (complexityMatch) {
        flushPlain();
        const badge = renderComplexity(complexityMatch[1]);
        if (badge) html += badge;
        i++;
        continue;
      }

      // Labeled section: __Observation__ text... / __Algorithm__ text... / __Mistakes__ text... / __Pattern__ text...
      const labelMatch = line.match(/^__\s*(Observation|Algorithm|Mistakes|Pattern)\s*__\s*(.*)$/i);
      if (labelMatch) {
        flushPlain();
        const label = labelMatch[1];
        const kind = label.toLowerCase();
        const bodyLines = [labelMatch[2]];
        i++;
        while (i < lines.length) {
          const l = lines[i];
          if (
            /^#{1,2}\s+/.test(l) ||
            /^```/.test(l) ||
            /^__\s*(Observation|Algorithm|Mistakes|Pattern|Time\s*:)/i.test(l) ||
            /^---\s*$/.test(l) ||
            /^>\s?/.test(l)
          ) {
            break;
          }
          bodyLines.push(l);
          i++;
        }
        html += renderInfoCard(kind, label, bodyLines.join("\n"));
        continue;
      }

      // Divider
      if (/^---\s*$/.test(line)) {
        flushPlain();
        i++;
        continue;
      }

      // Default: accumulate into plain buffer
      plainBuffer.push(line);
      i++;
    }

    flushPlain();
    closeProblemCard();

    return { html, toc };
  }

  return { parse, detectPlatform, slugify };
})();