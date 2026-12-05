/**
 * parser.js
 * ---------------------------------------------------
 * Turns raw Markdown into the site's Hybrid UI:
 * # PATTERN NAME           -> Pattern header + subtitle
 * ## [Title](url)          -> Problem card + header pills
 * __Observation__          -> Blue left-accent callout
 * __Algorithm__            -> Green left-accent callout
 * __Mistakes__             -> Red left-accent callout
 * __Pattern__ / __Dry Run__ -> Violet left-accent callout
 * __Time:... & Space:...__ -> Lifted into problem header pills
 * ```lang ... ```          -> Collapsible code drawer
 * ---------------------------------------------------
 */

const DSAParser = (() => {
  const PLATFORMS = [
    { match: /leetcode\.com/i, name: "LeetCode", class: "platform-leetcode" },
    { match: /geeksforgeeks\.org/i, name: "GFG", class: "platform-gfg" },
    { match: /codeforces\.com/i, name: "Codeforces", class: "platform-codeforces" },
    { match: /codechef\.com/i, name: "CodeChef", class: "platform-codechef" },
    { match: /atcoder\.jp/i, name: "AtCoder", class: "platform-atcoder" },
    { match: /takeuforward\.org/i, name: "takeUforward", class: "platform-tuf" },
    { match: /cses\.fi/i, name: "CSES", class: "platform-cses" },
  ];

  function detectPlatform(url) {
    for (const p of PLATFORMS) {
      if (p.match.test(url)) return p;
    }
    return { name: "External", class: "platform-external" };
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
    let cardCounter = 0;
    let currentCardId = null;
    const cardComplexity = {};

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
        currentCardId = "card-" + (++cardCounter);
        toc.push({ id, text: title, level: 2 });

        html += `<div class="problem-card" id="${id}">
          <div class="problem-card-head">
            <div class="problem-title-group">
              <h3 class="problem-title">${escapeHtml(title)}</h3>
              <div class="badge-row">
                <span class="platform-badge ${platform.class}">${escapeHtml(platform.name)}</span>
                <!--COMPLEXITY_${currentCardId}-->
              </div>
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

      // Complexity line: __Time:O(N) & Space:O(1)__ (also allows trailing notes)

      // Complexity line
      const complexityMatch = line.match(
        /^__\s*(Time\s*:\s*.*?Space\s*:\s*.*?)\s*__(.*)$/i
      );

      if (complexityMatch) {
        flushPlain();

        const pills = buildComplexityPills(complexityMatch[1]);

        const extraNote = complexityMatch[2]
          ? complexityMatch[2].trim()
          : "";

        // Always render complexity at its original position.
        // Never move it into the problem card header.
        if (pills) {
          html += `<div class="badge-row" style="margin:10px 0">${pills}</div>`;
        }

        if (extraNote) {
          html += `<p style="font-size:13px;color:var(--text-dim);margin:6px 0">${escapeHtml(extraNote)}</p>`;
        }

        i++;
        continue;
      }


      // Labeled section: __Observation__, __Algorithm__, __Mistakes__, __Pattern__, __Dry Run__
      const labelMatch = line.match(/^__\s*(Observation|Algorithm|Mistakes|Pattern|Dry\s*Run)\s*__\s*(.*)$/i);
      if (labelMatch) {
        flushPlain();
        const label = labelMatch[1].trim();
        const kind = label.toLowerCase().replace(/\s+/g, "");
        const bodyLines = [labelMatch[2]];
        i++;
        while (i < lines.length) {
          const l = lines[i];
          if (
            /^#{1,2}\s+/.test(l) ||
            /^```/.test(l) ||
            /^__\s*(Observation|Algorithm|Mistakes|Pattern|Dry\s*Run|Time\s*:)/i.test(l) ||
            /^---\s*$/.test(l) ||
            /^>\s?/.test(l)
          ) {
            break;
          }
          bodyLines.push(l);
          i++;
        }
        html += renderCallout(kind, label, bodyLines.join("\n"));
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

    // Inject lifted Time/Space pills into each problem card's header
    html = html.replace(/<!--COMPLEXITY_(card-\d+)-->/g, (_, cid) => cardComplexity[cid] || "");

    return { html, toc };
  }

  return { parse, detectPlatform, slugify };
})();