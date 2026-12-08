/* Main router, Markdown/KaTeX renderer, search, and study progress tracker */
(function () {
  const DATA = window.IPS_CURRICULUM || { stats: {}, units: [], repoUrl: "" };
  const VISUALIZERS = window.IPS_VISUALIZERS || [];
  const SOLVED_KEY = "ips_visualizer_solved_v1";
  const THEME_KEY = "ips_visualizer_theme_v1";

  let solvedSet = new Set();
  try {
    const raw = localStorage.getItem(SOLVED_KEY);
    if (raw) solvedSet = new Set(JSON.parse(raw));
  } catch (_) {}

  let activeVisualizerCleanup = null;

  function saveSolved() {
    try {
      localStorage.setItem(SOLVED_KEY, JSON.stringify([...solvedSet]));
    } catch (_) {}
    updateSolvedPill();
  }

  function escHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function updateSolvedPill() {
    const total = DATA.stats.totalProblems || 0;
    const el = document.getElementById("solvedCountLabel");
    if (el) el.textContent = `${solvedSet.size} / ${total} Solved`;
  }

  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const icon = document.getElementById("themeIcon");
    if (icon) icon.textContent = theme === "dark" ? "☀️" : "🌙";
    const hljs = document.getElementById("hljs-theme");
    if (hljs) {
      hljs.href =
        theme === "dark"
          ? "https://cdn.jsdelivr.net/npm/@highlightjs/cdn-assets@11.10.0/styles/github-dark.min.css"
          : "https://cdn.jsdelivr.net/npm/@highlightjs/cdn-assets@11.10.0/styles/github.min.css";
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (_) {}
  }

  function initTheme() {
    let saved = "dark";
    try {
      saved = localStorage.getItem(THEME_KEY) || "dark";
    } catch (_) {}
    setTheme(saved);
    document.getElementById("themeToggle")?.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") || "dark";
      setTheme(cur === "dark" ? "light" : "dark");
    });
  }

  /* Safe Markdown + Math + Diagram Renderer */
  function fallbackMarkdown(md) {
    return (
      "<pre style='white-space:pre-wrap;font-family:inherit;background:transparent;border:none;padding:0;'>" +
      escHtml(md) +
      "</pre>"
    );
  }

  function renderMarkdownInto(targetEl, rawMd, baseDirPath) {
    const md = rawMd || "";
    if (!window.marked) {
      targetEl.innerHTML = fallbackMarkdown(md);
      return;
    }

    // Protect $$...$$ and $...$ math outside code blocks so marked doesn't mangle underscores
    const mathTokens = [];
    const codeSplit = md.split(/(```[\s\S]*?```|`[^`\n]+`)/g);
    const protectedMd = codeSplit
      .map((chunk, idx) => {
        if (idx % 2 === 1) return chunk;
        return chunk.replace(/\$\$([\s\S]+?)\$\$|\$([^\n$]+?)\$/g, (m) => {
          const token = `@@MATH_TOKEN_${mathTokens.length}@@`;
          mathTokens.push(m);
          return token;
        });
      })
      .join("");

    let html = window.marked.parse(protectedMd, { gfm: true, breaks: false });

    // Restore math tokens safely
    html = html.replace(/@@MATH_TOKEN_(\d+)@@/g, (_, idxStr) => {
      return escHtml(mathTokens[Number(idxStr)] || "");
    });

    targetEl.innerHTML = html;

    // Resolve relative links/images inside notes or program READMEs
    if (baseDirPath) {
      const cleanBase = baseDirPath.replace(/^\.\//, "");
      const baseUrl = new URL(cleanBase.endsWith("/") ? cleanBase : cleanBase + "/", "https://local.invalid/");
      targetEl.querySelectorAll("img[src]").forEach((img) => {
        const src = img.getAttribute("src");
        if (src && !/^(https?:|data:|\/)/i.test(src)) {
          const resolved = new URL(src, baseUrl);
          img.setAttribute("src", "." + resolved.pathname);
        }
      });
      targetEl.querySelectorAll("a[href]").forEach((a) => {
        const href = a.getAttribute("href");
        if (href && !/^(https?:|#|mailto:|\/)/i.test(href)) {
          const resolved = new URL(href, baseUrl);
          const relPath = resolved.pathname.replace(/^\//, "");
          if (href.endsWith("/") && DATA.repoUrl) {
            a.setAttribute("href", `${DATA.repoUrl}/tree/main/${relPath}`);
          } else {
            a.setAttribute("href", "./" + relPath);
          }
          a.setAttribute("target", "_blank");
          a.setAttribute("rel", "noopener");
        }
      });
    }

    // Upgrade mermaid blocks
    const mermaidBlocks = targetEl.querySelectorAll("pre code.language-mermaid");
    mermaidBlocks.forEach((code) => {
      const pre = code.parentElement;
      const div = document.createElement("div");
      div.className = "mermaid";
      div.textContent = code.textContent;
      pre.replaceWith(div);
    });

    if (window.hljs) {
      targetEl.querySelectorAll("pre code:not(.language-mermaid)").forEach((block) => {
        try {
          window.hljs.highlightElement(block);
        } catch (_) {}
      });
    }

    if (window.renderMathInElement) {
      try {
        window.renderMathInElement(targetEl, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false },
          ],
          throwOnError: false,
        });
      } catch (_) {}
    }

    if (window.mermaid && mermaidBlocks.length) {
      try {
        window.mermaid.initialize({
          startOnLoad: false,
          theme: document.documentElement.getAttribute("data-theme") === "light" ? "default" : "dark",
        });
        window.mermaid.run({ nodes: targetEl.querySelectorAll(".mermaid") });
      } catch (_) {}
    }
  }

  /* Navigation Helpers */
  function buildSidebar() {
    const classList = document.getElementById("classNavList");
    const labList = document.getElementById("labNavList");
    const classes = DATA.units.filter((u) => u.kind === "class");
    const labs = DATA.units.filter((u) => u.kind === "lab");

    function renderList(container, items) {
      container.innerHTML = items
        .map(
          (u) => `
          <button class="nav-item ${u.hasContent ? "" : "empty-unit"}" data-route="${u.id}" title="${escHtml(u.topic)} (${u.date})">
            <span class="nav-num">${u.kind === "class" ? "C" : "L"}${u.number}</span>
            <span class="nav-item-text">${escHtml(u.topic)}</span>
            <span class="nav-badge">${u.hasContent ? u.problems.length : "Soon"}</span>
          </button>
        `
        )
        .join("");
    }
    renderList(classList, classes);
    renderList(labList, labs);
  }

  function closeMobileDrawer() {
    document.getElementById("sidebar")?.classList.remove("open");
    document.getElementById("sidebarBackdrop")?.classList.remove("open");
  }

  function navigate(route, opts) {
    if (activeVisualizerCleanup) {
      activeVisualizerCleanup();
      activeVisualizerCleanup = null;
    }
    closeMobileDrawer();

    const cleanRoute = route || "overview";
    if (window.location.hash !== `#${cleanRoute}`) {
      history.replaceState(null, "", `#${cleanRoute}`);
    }

    document.querySelectorAll(".sidebar .nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-route") === cleanRoute);
    });

    const main = document.getElementById("mainContent");
    if (cleanRoute === "overview") {
      renderOverview(main);
    } else if (cleanRoute.startsWith("visualizers")) {
      const vizId = (opts && opts.vizId) || cleanRoute.split(":")[1] || VISUALIZERS[0]?.id;
      renderVisualizersView(main, vizId);
    } else if (cleanRoute === "search") {
      renderSearchView(main, document.getElementById("globalSearch")?.value || "");
    } else {
      const unit = DATA.units.find((u) => u.id === cleanRoute);
      if (unit) renderUnitView(main, unit, opts || {});
      else renderOverview(main);
    }
    main.scrollTop = 0;
  }

  /* Overview Page */
  function renderOverview(main) {
    const s = DATA.stats;
    const classes = DATA.units.filter((u) => u.kind === "class");
    const labs = DATA.units.filter((u) => u.kind === "lab");

    function cardHtml(u) {
      const solvedInUnit = u.problems.filter((p) => solvedSet.has(`${u.id}/${p.id}`)).length;
      return `
        <div class="unit-card ${u.hasContent ? "" : "upcoming"}" data-open-unit="${u.id}">
          <div class="unit-card-top">
            <span class="pill ${u.kind === "class" ? "class-pill" : "lab-pill"}">${escHtml(u.label)}</span>
            <span class="pill">${escHtml(u.date)}</span>
          </div>
          <h3>${escHtml(u.topic)}</h3>
          <div class="unit-meta">
            ${
              u.hasContent
                ? `
                  <span>${u.problems.length} problems (${solvedInUnit} solved)</span>
                  ${u.notes.length ? `<span>• ${u.notes.length} notes</span>` : ""}
                  ${u.programs.length ? `<span>• ${u.programs.length} Java</span>` : ""}
                  ${u.pdfs.length ? `<span>• ${u.pdfs.length} PDF</span>` : ""}
                `
                : `<span>Scheduled — upcoming materials</span>`
            }
          </div>
        </div>
      `;
    }

    main.innerHTML = `
      <section class="hero-card">
        <div class="hero-kicker">SST • Introduction to Problem Solving (Term 2)</div>
        <h1>IPS Visualizer & Study Hub</h1>
        <p class="hero-sub">
          Browse all 16 classes and 9 lab sessions, study exported Scaler problems, cheat sheets, Java implementations, and step through core algorithms interactively.
        </p>
        <div class="hero-actions">
          <button class="btn primary" id="openVizBtn">⚡ Launch Algorithm Visualizers</button>
          <button class="btn" id="openClass1Btn">📘 Start Class 1: Time Complexity</button>
          <button class="btn" id="openClass11Btn">🧩 Latest: Modular Arithmetic</button>
        </div>
      </section>

      <div class="stats-grid">
        <div class="stat-card"><div class="stat-value">${s.completedClasses || 0} / ${s.totalClasses || 0}</div><div class="stat-label">Active Classes</div></div>
        <div class="stat-card"><div class="stat-value">${s.completedLabs || 0} / ${s.totalLabs || 0}</div><div class="stat-label">Active Labs</div></div>
        <div class="stat-card"><div class="stat-value">${s.totalProblems || 0}</div><div class="stat-label">Scaler Problems</div></div>
        <div class="stat-card"><div class="stat-value">${s.totalNotes || 0}</div><div class="stat-label">Notes & Cheat Sheets</div></div>
        <div class="stat-card"><div class="stat-value">${VISUALIZERS.length}</div><div class="stat-label">Interactive Visualizers</div></div>
      </div>

      <div class="section-header"><h2>Lectures (Class 1 – Class 16)</h2></div>
      <div class="cards-grid">${classes.map(cardHtml).join("")}</div>

      <div class="section-header" style="margin-top:34px;"><h2>Labs (LAB 1 – LAB 9)</h2></div>
      <div class="cards-grid">${labs.map(cardHtml).join("")}</div>
    `;

    main.querySelector("#openVizBtn")?.addEventListener("click", () => navigate("visualizers"));
    main.querySelector("#openClass1Btn")?.addEventListener("click", () => navigate("class-1"));
    main.querySelector("#openClass11Btn")?.addEventListener("click", () => navigate("class-11"));
    main.querySelectorAll("[data-open-unit]").forEach((card) => {
      card.addEventListener("click", () => navigate(card.getAttribute("data-open-unit")));
    });
  }

  /* Unit (Class / Lab) View */
  function renderUnitView(main, unit, opts) {
    const tabs = [];
    if (unit.problems.length) tabs.push({ id: "problems", label: `Problems (${unit.problems.length})` });
    if (unit.notes.length) tabs.push({ id: "notes", label: `Notes & Cheat Sheet (${unit.notes.length})` });
    if (unit.programs.length || unit.images.length) {
      tabs.push({ id: "programs", label: `Programs & Diagrams (${unit.programs.length + unit.images.length})` });
    }
    if (unit.notebooks.length) tabs.push({ id: "notebooks", label: `Notebooks (${unit.notebooks.length})` });
    if (unit.pdfs.length) tabs.push({ id: "pdfs", label: `PDFs (${unit.pdfs.length})` });

    const matchingViz = VISUALIZERS.find((v) => v.unitId === unit.id);
    let activeTab = opts.tab && tabs.some((t) => t.id === opts.tab) ? opts.tab : tabs[0]?.id;

    main.innerHTML = `
      <div class="unit-header">
        <div class="unit-header-top">
          <div style="display:flex;gap:8px;align-items:center;">
            <span class="pill ${unit.kind === "class" ? "class-pill" : "lab-pill"}">${escHtml(unit.label)}</span>
            <span class="pill">${escHtml(unit.date)}</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${matchingViz ? `<button class="btn sm primary" id="unitVizLink">⚡ Open ${escHtml(matchingViz.title)} Visualizer</button>` : ""}
            <a class="btn sm" href="${DATA.repoUrl}/tree/main/${encodeURIComponent(unit.folderName)}" target="_blank" rel="noopener">View on GitHub ↗</a>
          </div>
        </div>
        <h1>${escHtml(unit.topic)}</h1>
      </div>

      ${
        tabs.length
          ? `<div class="tabs-bar">${tabs
              .map((t) => `<button class="tab-btn ${t.id === activeTab ? "active" : ""}" data-tab="${t.id}">${escHtml(t.label)}</button>`)
              .join("")}</div><div id="unitTabBody"></div>`
          : `<div class="empty-state"><h3>Upcoming Session (${escHtml(unit.date)})</h3><p style="margin-top:8px;">No problems or notes have been exported into this folder yet.</p></div>`
      }
    `;

    main.querySelector("#unitVizLink")?.addEventListener("click", () => {
      navigate(`visualizers:${matchingViz.id}`, { vizId: matchingViz.id });
    });

    if (!tabs.length) return;

    const bodyEl = main.querySelector("#unitTabBody");
    function showTab(tabId, subIdx) {
      activeTab = tabId;
      main.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b.getAttribute("data-tab") === tabId));
      if (tabId === "problems") renderProblemsTab(bodyEl, unit, subIdx || 0);
      else if (tabId === "notes") renderNotesTab(bodyEl, unit, subIdx || 0);
      else if (tabId === "programs") renderProgramsTab(bodyEl, unit);
      else if (tabId === "notebooks") renderNotebooksTab(bodyEl, unit);
      else if (tabId === "pdfs") renderPdfsTab(bodyEl, unit);
    }

    main.querySelectorAll(".tab-btn").forEach((b) => {
      b.addEventListener("click", () => showTab(b.getAttribute("data-tab"), 0));
    });

    showTab(activeTab, opts.itemIdx || 0);
  }

  function renderProblemsTab(container, unit, startIdx) {
    let selected = Math.max(0, Math.min(startIdx, unit.problems.length - 1));
    container.innerHTML = `
      <div class="split-reader">
        <div class="list-panel" id="probList"></div>
        <div class="reader-panel" id="probReader"></div>
      </div>
    `;
    const listEl = container.querySelector("#probList");
    const readerEl = container.querySelector("#probReader");

    function renderList() {
      listEl.innerHTML = unit.problems
        .map((p, idx) => {
          const key = `${unit.id}/${p.id}`;
          const checked = solvedSet.has(key);
          return `
            <div class="list-item ${idx === selected ? "active" : ""}" data-pidx="${idx}">
              <input type="checkbox" class="solve-check" data-solve-key="${escHtml(key)}" ${checked ? "checked" : ""} title="Mark solved" />
              <div class="list-item-body">
                <div class="list-item-title">${String(p.number).padStart(2, "0")} · ${escHtml(p.title)}</div>
                <div class="list-item-sub">${escHtml(p.questionType)}${p.companies.length ? " · " + escHtml(p.companies.slice(0, 2).join(", ")) : ""}</div>
              </div>
            </div>
          `;
        })
        .join("");
    }

    function renderProblem() {
      const p = unit.problems[selected];
      const key = `${unit.id}/${p.id}`;
      const isSolved = solvedSet.has(key);
      readerEl.innerHTML = `
        <div class="reader-toolbar">
          <div>
            <h2 style="font-size:1.25rem;margin-bottom:6px;">${escHtml(p.title)}</h2>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              <span class="pill class-pill">${escHtml(p.questionType)}</span>
              ${p.exportDate ? `<span class="pill">Exported ${escHtml(p.exportDate)}</span>` : ""}
              ${p.companies.map((c) => `<span class="pill amber" data-company="${escHtml(c)}" style="cursor:pointer;">${escHtml(c)}</span>`).join("")}
            </div>
          </div>
          <div style="display:flex;gap:8px;">
            <button class="btn sm ${isSolved ? "primary" : ""}" id="toggleSolvedBtn">${isSolved ? "✓ Solved" : "Mark Solved"}</button>
            <a class="btn sm" href="${p.path}" target="_blank" rel="noopener">Raw .md ↗</a>
          </div>
        </div>
        <div class="md-body" id="probMdTarget"></div>
      `;
      renderMarkdownInto(readerEl.querySelector("#probMdTarget"), p.bodyMarkdown, unit.folderPath);

      readerEl.querySelector("#toggleSolvedBtn")?.addEventListener("click", () => {
        if (solvedSet.has(key)) solvedSet.delete(key);
        else solvedSet.add(key);
        saveSolved();
        renderList();
        renderProblem();
      });

      readerEl.querySelectorAll("[data-company]").forEach((badge) => {
        badge.addEventListener("click", () => {
          const inp = document.getElementById("globalSearch");
          if (inp) {
            inp.value = badge.getAttribute("data-company");
            navigate("search");
          }
        });
      });
    }

    listEl.addEventListener("click", (e) => {
      const cb = e.target.closest(".solve-check");
      if (cb) {
        const key = cb.getAttribute("data-solve-key");
        if (cb.checked) solvedSet.add(key);
        else solvedSet.delete(key);
        saveSolved();
        renderProblem();
        return;
      }
      const item = e.target.closest("[data-pidx]");
      if (item) {
        selected = Number(item.getAttribute("data-pidx"));
        renderList();
        renderProblem();
      }
    });

    renderList();
    renderProblem();
  }

  function renderNotesTab(container, unit, startIdx) {
    let selected = Math.max(0, Math.min(startIdx, unit.notes.length - 1));
    container.innerHTML = `
      <div class="split-reader">
        <div class="list-panel" id="noteList"></div>
        <div class="reader-panel" id="noteReader"></div>
      </div>
    `;
    const listEl = container.querySelector("#noteList");
    const readerEl = container.querySelector("#noteReader");

    function render() {
      listEl.innerHTML = unit.notes
        .map(
          (n, idx) => `
          <button class="list-item ${idx === selected ? "active" : ""}" data-nidx="${idx}">
            <div class="list-item-body">
              <div class="list-item-title">${escHtml(n.label)}</div>
              <div class="list-item-sub">${escHtml(n.fileName)}</div>
            </div>
          </button>
        `
        )
        .join("");

      const note = unit.notes[selected];
      const noteBase = note.path.slice(0, note.path.lastIndexOf("/") + 1);
      readerEl.innerHTML = `
        <div class="reader-toolbar">
          <h2 style="font-size:1.2rem;">${escHtml(note.label)}</h2>
          <a class="btn sm" href="${note.path}" target="_blank" rel="noopener">Raw .md ↗</a>
        </div>
        <div class="md-body" id="noteMdTarget"></div>
      `;
      renderMarkdownInto(readerEl.querySelector("#noteMdTarget"), note.markdown, noteBase);
    }

    listEl.addEventListener("click", (e) => {
      const item = e.target.closest("[data-nidx]");
      if (item) {
        selected = Number(item.getAttribute("data-nidx"));
        render();
      }
    });
    render();
  }

  function renderProgramsTab(container, unit) {
    const imgsHtml = unit.images
      .map(
        (img) => `
        <div class="image-card">
          <h3 style="margin-bottom:10px;text-transform:capitalize;">${escHtml(img.caption)}</h3>
          <img src="${img.path}" alt="${escHtml(img.caption)}" loading="lazy" />
        </div>
      `
      )
      .join("");

    const progsHtml = unit.programs
      .map(
        (p, idx) => `
        <div class="program-card">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;">
            <h3>Java Program: <code>${escHtml(p.javaFileName || p.name)}</code></h3>
            <div style="display:flex;gap:8px;">
              <button class="btn sm" data-copy-prog="${idx}">📋 Copy Java</button>
              <a class="btn sm" href="${p.javaPath}" target="_blank" rel="noopener">Open .java ↗</a>
            </div>
          </div>
          ${p.executionFlowPath ? `<img class="program-flow-img" src="${p.executionFlowPath}" alt="${escHtml(p.name)} execution flow" loading="lazy" style="margin-bottom:16px;" />` : ""}
          <pre style="background:var(--bg-code);border:1px solid var(--border);border-radius:10px;padding:14px;overflow-x:auto;"><code class="language-java">${escHtml(p.javaCode)}</code></pre>
          ${p.readmeMarkdown ? `<details style="margin-top:14px;"><summary style="cursor:pointer;font-weight:600;color:var(--accent);">Read Program Guide & Walkthrough</summary><div class="md-body" style="margin-top:12px;" data-prog-readme="${idx}"></div></details>` : ""}
        </div>
      `
      )
      .join("");

    container.innerHTML = imgsHtml + progsHtml;

    if (window.hljs) {
      container.querySelectorAll("pre code.language-java").forEach((b) => {
        try {
          window.hljs.highlightElement(b);
        } catch (_) {}
      });
    }

    container.querySelectorAll("[data-prog-readme]").forEach((el) => {
      const idx = Number(el.getAttribute("data-prog-readme"));
      const p = unit.programs[idx];
      const progBase = p.javaPath.slice(0, p.javaPath.lastIndexOf("/") + 1);
      renderMarkdownInto(el, p.readmeMarkdown, progBase);
    });

    container.querySelectorAll("[data-copy-prog]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const idx = Number(btn.getAttribute("data-copy-prog"));
        try {
          await navigator.clipboard.writeText(unit.programs[idx].javaCode);
          btn.textContent = "✓ Copied!";
          setTimeout(() => (btn.textContent = "📋 Copy Java"), 1400);
        } catch (_) {}
      });
    });
  }

  function renderNotebooksTab(container, unit) {
    container.innerHTML = unit.notebooks
      .map((nb, nbIdx) => {
        const repoRel = nb.path.replace(/^\.\//, "");
        const colabUrl = `https://colab.research.google.com/github/Yahoshuva138/IPS-VISUALIZER/blob/main/${repoRel}`;
        const cellsHtml = nb.cells
          .map((cell, ci) => {
            if (cell.type === "markdown") {
              return `<div class="nb-cell"><div class="nb-cell-badge">Markdown [${ci + 1}]</div><div class="md-body" data-nb-md="${nbIdx}-${ci}"></div></div>`;
            }
            return `
              <div class="nb-cell">
                <div class="nb-cell-badge">Python [${ci + 1}]</div>
                <pre style="background:var(--bg-code);border:1px solid var(--border);border-radius:8px;padding:12px;overflow-x:auto;"><code class="language-python">${escHtml(cell.source)}</code></pre>
                ${cell.outputs ? `<div class="nb-output">${escHtml(cell.outputs)}</div>` : ""}
              </div>
            `;
          })
          .join("");
        return `
          <div class="notebook-card">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;">
              <div>
                <h3>${escHtml(nb.title)}</h3>
                <small style="color:var(--text-muted);">${escHtml(nb.fileName)}</small>
              </div>
              <div style="display:flex;gap:8px;">
                <a class="btn sm primary" href="${colabUrl}" target="_blank" rel="noopener">Open in Colab ↗</a>
                <a class="btn sm" href="${nb.path}" download>Download .ipynb</a>
              </div>
            </div>
            ${cellsHtml}
          </div>
        `;
      })
      .join("");

    unit.notebooks.forEach((nb, nbIdx) => {
      nb.cells.forEach((cell, ci) => {
        if (cell.type === "markdown") {
          const target = container.querySelector(`[data-nb-md="${nbIdx}-${ci}"]`);
          if (target) renderMarkdownInto(target, cell.source);
        }
      });
    });

    if (window.hljs) {
      container.querySelectorAll("pre code.language-python").forEach((b) => {
        try {
          window.hljs.highlightElement(b);
        } catch (_) {}
      });
    }
  }

  function renderPdfsTab(container, unit) {
    container.innerHTML = unit.pdfs
      .map(
        (pdf) => `
        <div class="pdf-card">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;">
            <div>
              <h3>${escHtml(pdf.fileName)}</h3>
              <small style="color:var(--text-muted);">${pdf.sizeMB} MB</small>
            </div>
            <div style="display:flex;gap:8px;">
              <a class="btn sm primary" href="${pdf.path}" target="_blank" rel="noopener">Open Fullscreen ↗</a>
              <a class="btn sm" href="${pdf.path}" download>Download PDF</a>
            </div>
          </div>
          <iframe class="pdf-frame" src="${pdf.path}" title="${escHtml(pdf.fileName)}"></iframe>
        </div>
      `
      )
      .join("");
  }

  /* Visualizers Lab Page */
  function renderVisualizersView(main, initialId) {
    let selectedId = VISUALIZERS.some((v) => v.id === initialId) ? initialId : VISUALIZERS[0]?.id;
    main.innerHTML = `
      <div class="unit-header">
        <div class="unit-header-top">
          <span class="pill class-pill">Interactive Algorithm Lab</span>
        </div>
        <h1>IPS Algorithm Visualizers</h1>
        <p style="color:var(--text-muted);">Step through key DSA concepts from Classes 1–11 with editable inputs and live state tracking.</p>
      </div>
      <div class="viz-shell">
        <div class="list-panel" id="vizSelector"></div>
        <div class="viz-stage" id="vizStage"></div>
      </div>
    `;
    const listEl = main.querySelector("#vizSelector");
    const stageEl = main.querySelector("#vizStage");

    function mountViz(id) {
      if (activeVisualizerCleanup) {
        activeVisualizerCleanup();
        activeVisualizerCleanup = null;
      }
      selectedId = id;
      history.replaceState(null, "", `#visualizers:${id}`);
      listEl.innerHTML = VISUALIZERS.map(
        (v) => `
        <button class="list-item ${v.id === selectedId ? "active" : ""}" data-viz-id="${v.id}">
          <div class="list-item-body">
            <div class="list-item-title">${escHtml(v.title)}</div>
            <div class="list-item-sub">${escHtml(v.classRef)}</div>
          </div>
        </button>
      `
      ).join("");

      const viz = VISUALIZERS.find((v) => v.id === selectedId);
      if (!viz) return;
      stageEl.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:8px;">
          <div>
            <h2>${escHtml(viz.title)}</h2>
            <p style="color:var(--text-muted);font-size:0.9rem;margin-top:4px;">${escHtml(viz.description)}</p>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span class="pill green">${escHtml(viz.complexity)}</span>
            <button class="btn sm" data-jump-unit="${viz.unitId}">Go to ${escHtml(viz.classRef.split("•")[0].trim())} →</button>
          </div>
        </div>
        <div id="vizMount"></div>
      `;
      stageEl.querySelector("[data-jump-unit]")?.addEventListener("click", () => navigate(viz.unitId));
      const cleanup = viz.init(stageEl.querySelector("#vizMount"));
      if (typeof cleanup === "function") activeVisualizerCleanup = cleanup;
    }

    listEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-viz-id]");
      if (btn) mountViz(btn.getAttribute("data-viz-id"));
    });

    mountViz(selectedId);
  }

  /* Global Search Page */
  function renderSearchView(main, rawQuery) {
    const q = (rawQuery || "").trim().toLowerCase();
    if (!q) {
      navigate("overview");
      return;
    }

    const hits = [];
    for (const u of DATA.units) {
      u.problems.forEach((p, idx) => {
        const hay = `${p.title} ${p.companies.join(" ")} ${p.questionType} ${p.bodyMarkdown}`.toLowerCase();
        if (hay.includes(q)) {
          hits.push({
            unit: u,
            tab: "problems",
            itemIdx: idx,
            badge: p.questionType,
            title: p.title,
            sub: `${u.label} — ${u.topic}${p.companies.length ? " • " + p.companies.join(", ") : ""}`,
          });
        }
      });
      u.notes.forEach((n, idx) => {
        if (`${n.label} ${n.markdown}`.toLowerCase().includes(q)) {
          hits.push({
            unit: u,
            tab: "notes",
            itemIdx: idx,
            badge: "Note",
            title: n.label,
            sub: `${u.label} — ${u.topic}`,
          });
        }
      });
      u.programs.forEach((p) => {
        if (`${p.javaFileName} ${p.javaCode}`.toLowerCase().includes(q)) {
          hits.push({
            unit: u,
            tab: "programs",
            itemIdx: 0,
            badge: "Java",
            title: p.javaFileName || p.name,
            sub: `${u.label} — ${u.topic}`,
          });
        }
      });
    }

    main.innerHTML = `
      <div class="unit-header">
        <h1>Search results for "${escHtml(rawQuery)}"</h1>
        <p style="color:var(--text-muted);">${hits.length} matching item(s) across problems, notes, and Java code.</p>
      </div>
      ${
        hits.length
          ? `<div class="cards-grid">${hits
              .slice(0, 60)
              .map(
                (h, i) => `
              <div class="unit-card" data-hit-idx="${i}">
                <div class="unit-card-top">
                  <span class="pill class-pill">${escHtml(h.badge)}</span>
                  <span class="pill">${escHtml(h.unit.label)}</span>
                </div>
                <h3>${escHtml(h.title)}</h3>
                <div class="unit-meta"><span>${escHtml(h.sub)}</span></div>
              </div>
            `
              )
              .join("")}</div>`
          : `<div class="empty-state">No matches found. Try searching a topic (e.g. <code>prefix sum</code>), problem name, or company (e.g. <code>Google</code>).</div>`
      }
    `;

    main.querySelectorAll("[data-hit-idx]").forEach((card) => {
      card.addEventListener("click", () => {
        const h = hits[Number(card.getAttribute("data-hit-idx"))];
        navigate(h.unit.id, { tab: h.tab, itemIdx: h.itemIdx });
      });
    });
  }

  /* Bootstrap */
  function init() {
    initTheme();
    updateSolvedPill();
    buildSidebar();

    document.querySelector(".sidebar")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-route]");
      if (btn) navigate(btn.getAttribute("data-route"));
    });

    document.getElementById("brandHome")?.addEventListener("click", (e) => {
      e.preventDefault();
      navigate("overview");
    });

    document.getElementById("menuToggle")?.addEventListener("click", () => {
      document.getElementById("sidebar")?.classList.toggle("open");
      document.getElementById("sidebarBackdrop")?.classList.toggle("open");
    });
    document.getElementById("sidebarBackdrop")?.addEventListener("click", closeMobileDrawer);

    const searchInput = document.getElementById("globalSearch");
    searchInput?.addEventListener("input", () => {
      if (searchInput.value.trim()) navigate("search");
      else navigate("overview");
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && document.activeElement !== searchInput && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")) {
        e.preventDefault();
        searchInput?.focus();
      }
    });

    window.addEventListener("hashchange", () => {
      const h = window.location.hash.replace(/^#/, "") || "overview";
      navigate(h);
    });

    const initialHash = window.location.hash.replace(/^#/, "") || "overview";
    navigate(initialHash);
  }

  init();
})();
