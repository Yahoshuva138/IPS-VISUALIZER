/* Interactive step-by-step algorithm visualizers for IPS Term 2 */
(function () {
  function escHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function parseNums(str, fallback) {
    const arr = String(str)
      .split(/[\s,]+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0)
      .map(Number)
      .filter((n) => Number.isFinite(n));
    return arr.length ? arr.slice(0, 16) : fallback;
  }

  function createStepRunner(mountEl, getSteps, renderFrame) {
    let steps = getSteps();
    let idx = 0;
    let timer = null;
    let speedMs = 750;

    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      const playBtn = mountEl.querySelector("[data-action='play']");
      if (playBtn) playBtn.textContent = "▶ Play";
    }

    function draw() {
      if (!steps.length) return;
      idx = Math.max(0, Math.min(idx, steps.length - 1));
      const counter = mountEl.querySelector("[data-role='counter']");
      if (counter) counter.textContent = `Step ${idx + 1} / ${steps.length}`;
      const prevBtn = mountEl.querySelector("[data-action='prev']");
      const nextBtn = mountEl.querySelector("[data-action='next']");
      if (prevBtn) prevBtn.disabled = idx === 0;
      if (nextBtn) nextBtn.disabled = idx >= steps.length - 1;
      renderFrame(steps[idx], idx, steps);
    }

    function rebuild() {
      stop();
      steps = getSteps();
      idx = 0;
      draw();
    }

    mountEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const act = btn.getAttribute("data-action");
      if (act === "prev") {
        stop();
        idx = Math.max(0, idx - 1);
        draw();
      } else if (act === "next") {
        stop();
        idx = Math.min(steps.length - 1, idx + 1);
        draw();
      } else if (act === "reset") {
        stop();
        idx = 0;
        draw();
      } else if (act === "play") {
        if (timer) {
          stop();
        } else {
          if (idx >= steps.length - 1) idx = 0;
          btn.textContent = "⏸ Pause";
          timer = setInterval(() => {
            if (idx < steps.length - 1) {
              idx++;
              draw();
            } else {
              stop();
            }
          }, speedMs);
        }
      }
    });

    const speedSel = mountEl.querySelector("[data-role='speed']");
    if (speedSel) {
      speedSel.addEventListener("change", () => {
        speedMs = Number(speedSel.value) || 750;
        if (timer) {
          stop();
          mountEl.querySelector("[data-action='play']")?.click();
        }
      });
    }

    draw();
    return { rebuild, stop };
  }

  function playbackBarHtml() {
    return `
      <div class="viz-playback">
        <button class="btn sm" data-action="prev">◀ Prev</button>
        <button class="btn sm primary" data-action="play">▶ Play</button>
        <button class="btn sm" data-action="next">Next ▶</button>
        <button class="btn sm" data-action="reset">↺ Reset</button>
        <label style="display:inline-flex;align-items:center;gap:6px;font-size:0.8rem;color:var(--text-muted);margin-left:6px;">
          Speed:
          <select data-role="speed" style="background:var(--bg-card);color:var(--text);border:1px solid var(--border);border-radius:6px;padding:3px 7px;">
            <option value="1100">Slow</option>
            <option value="750" selected>Normal</option>
            <option value="350">Fast</option>
          </select>
        </label>
        <span class="viz-step-counter" data-role="counter">Step 1 / 1</span>
      </div>
    `;
  }

  const VISUALIZERS = [
    /* 1. Factor Pairs & Primality */
    {
      id: "factor-pairs",
      title: "Factor Pairs & Primality",
      classRef: "Class 1 • Time Complexity 1",
      unitId: "class-1",
      complexity: "Time: O(√N) • Space: O(1)",
      description:
        "Explore why checking divisors only up to √N finds every factor pair (i, N/i) and avoids floating-point bugs with i * i <= N.",
      init(container) {
        container.innerHTML = `
          <div class="viz-controls">
            <div class="viz-field">
              <label for="viz-n-input">Integer N (1 – 10000)</label>
              <input id="viz-n-input" type="number" min="1" max="10000" value="36" style="width:140px;" />
            </div>
            <button class="btn sm" data-preset="36">N = 36 (Perfect Square)</button>
            <button class="btn sm" data-preset="24">N = 24 (Composite)</button>
            <button class="btn sm" data-preset="29">N = 29 (Prime)</button>
            <button class="btn sm" data-preset="100">N = 100</button>
          </div>
          <div id="viz-runner-area">
            ${playbackBarHtml()}
            <div class="viz-narration" data-role="narration"></div>
            <div class="viz-canvas-box" data-role="canvas"></div>
          </div>
        `;
        const input = container.querySelector("#viz-n-input");
        const runnerEl = container.querySelector("#viz-runner-area");

        function buildSteps() {
          const N = Math.max(1, Math.min(10000, Math.floor(Number(input.value) || 36)));
          const steps = [];
          const pairs = [];
          let count = 0;
          let ops = 0;
          steps.push({
            N,
            i: 0,
            ops,
            count,
            pairs: [],
            status: "init",
            msg: `Start with N = ${N}. Brute force checks ${N} numbers; √N method checks only i where i * i ≤ ${N}.`,
          });
          for (let i = 1; i * i <= N; i++) {
            ops++;
            if (N % i === 0) {
              const partner = N / i;
              const isSquare = i === partner;
              count += isSquare ? 1 : 2;
              pairs.push({ i, partner, isSquare });
              steps.push({
                N,
                i,
                ops,
                count,
                pairs: pairs.map((p) => ({ ...p })),
                status: isSquare ? "square" : "hit",
                msg: isSquare
                  ? `i = ${i}: ${N} % ${i} == 0 AND i == N/i (${i} × ${i}). Center perfect square! Add +1 factor (total = ${count}).`
                  : `i = ${i}: ${N} % ${i} == 0. Found symmetric pair (${i}, ${partner})! Add +2 factors (total = ${count}).`,
              });
            } else {
              steps.push({
                N,
                i,
                ops,
                count,
                pairs: pairs.map((p) => ({ ...p })),
                status: "miss",
                msg: `i = ${i}: ${N} % ${i} = ${N % i} ≠ 0. Not a factor; continue while i * i ≤ ${N}.`,
              });
            }
          }
          const isPrime = count === 2;
          steps.push({
            N,
            i: Math.floor(Math.sqrt(N)) + 1,
            ops,
            count,
            pairs: pairs.map((p) => ({ ...p })),
            status: "done",
            msg: `Loop stops because ${Math.floor(Math.sqrt(N)) + 1}² > ${N}. Found ${count} factors in ${ops} checks (vs ${N} brute force). ${N} is ${isPrime ? "PRIME" : N === 1 ? "NEITHER prime nor composite" : "COMPOSITE"}.`,
          });
          return steps;
        }

        const runner = createStepRunner(runnerEl, buildSteps, (st) => {
          runnerEl.querySelector("[data-role='narration']").textContent = st.msg;
          const maxI = Math.max(1, Math.floor(Math.sqrt(st.N)));
          const checkCells = [];
          for (let k = 1; k <= Math.min(maxI, 25); k++) {
            const cls =
              k === st.i
                ? st.status === "hit" || st.status === "square"
                  ? "match"
                  : "active"
                : st.pairs.some((p) => p.i === k)
                ? "match"
                : "";
            checkCells.push(
              `<div class="array-cell ${cls}"><span class="idx">i=${k}</span><span class="val">${k * k}</span><span class="sub">i²≤${st.N}</span></div>`
            );
          }
          const pairCards = st.pairs
            .map(
              (p) =>
                `<div class="array-cell ${p.isSquare ? "warn" : "match"}"><span class="idx">${p.isSquare ? "Square" : "Pair"}</span><span class="val">${p.i} × ${p.partner}</span><span class="sub">+${p.isSquare ? 1 : 2}</span></div>`
            )
            .join("");
          runnerEl.querySelector("[data-role='canvas']").innerHTML = `
            <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:6px;">Loop Bound Checks (1 to ⌊√${st.N}⌋ = ${maxI}):</div>
            <div class="array-row">${checkCells.join("")}${maxI > 25 ? `<span class="pill">...up to ${maxI}</span>` : ""}</div>
            <div style="font-size:0.8rem;color:var(--text-muted);margin:14px 0 6px;">Discovered Factor Pairs:</div>
            <div class="array-row">${pairCards || '<span class="pill">None yet</span>'}</div>
            <div class="viz-metrics">
              <div class="metric-box"><small>Total Factors</small><strong>${st.count}</strong></div>
              <div class="metric-box"><small>√N Operations</small><strong>${st.ops}</strong></div>
              <div class="metric-box"><small>Brute-Force Ops</small><strong>${st.N}</strong></div>
              <div class="metric-box"><small>Speedup Factor</small><strong>${st.ops ? (st.N / st.ops).toFixed(1) + "×" : "—"}</strong></div>
            </div>
          `;
        });

        input.addEventListener("change", () => runner.rebuild());
        container.querySelectorAll("[data-preset]").forEach((b) => {
          b.addEventListener("click", () => {
            input.value = b.getAttribute("data-preset");
            runner.rebuild();
          });
        });
        return runner.stop;
      },
    },

    /* 2. Boyer-Moore Majority Voting */
    {
      id: "moores-voting",
      title: "Boyer-Moore Majority Voting",
      classRef: "Class 2 • Time Complexity 2",
      unitId: "class-2",
      complexity: "Time: O(N) • Space: O(1)",
      description:
        "Simulate pairwise cancellation (Pass 1) to elect a surviving candidate, plus mandatory verification (Pass 2) to catch false candidates like [2, 13].",
      init(container) {
        container.innerHTML = `
          <div class="viz-controls">
            <div class="viz-field" style="flex:1;min-width:220px;">
              <label for="viz-bm-arr">Array A (comma/space separated)</label>
              <input id="viz-bm-arr" type="text" value="1, 1, 2, 1, 3, 5, 1" />
            </div>
            <button class="btn sm" data-bm="1, 1, 2, 1, 3, 5, 1">Clear Majority</button>
            <button class="btn sm" data-bm="2, 13">Pass-2 Trap [2, 13]</button>
            <button class="btn sm" data-bm="3, 3, 4, 2, 4, 4, 2, 4, 4">Majority = 4</button>
          </div>
          <div id="viz-bm-runner">
            ${playbackBarHtml()}
            <div class="viz-narration" data-role="narration"></div>
            <div class="viz-canvas-box" data-role="canvas"></div>
          </div>
        `;
        const input = container.querySelector("#viz-bm-arr");
        const runnerEl = container.querySelector("#viz-bm-runner");

        function buildSteps() {
          const A = parseNums(input.value, [1, 1, 2, 1, 3, 5, 1]);
          const steps = [];
          let cand = null;
          let count = 0;

          steps.push({
            A,
            phase: "Pass 1: Election",
            i: -1,
            cand,
            count,
            verifyCount: 0,
            clsMap: {},
            msg: `Initialize Pass 1: candidate = null, balance = 0. Threshold for strict majority (> ⌊${A.length}/2⌋) is > ${Math.floor(A.length / 2)}.`,
          });

          for (let i = 0; i < A.length; i++) {
            const x = A[i];
            if (count === 0) {
              cand = x;
              count = 1;
              steps.push({
                A,
                phase: "Pass 1: Election",
                i,
                cand,
                count,
                verifyCount: 0,
                clsMap: { [i]: "active" },
                msg: `Index ${i} (${x}): balance was 0 → elect new candidate = ${cand}, balance = 1.`,
              });
            } else if (x === cand) {
              count++;
              steps.push({
                A,
                phase: "Pass 1: Election",
                i,
                cand,
                count,
                verifyCount: 0,
                clsMap: { [i]: "match" },
                msg: `Index ${i} (${x}): matches candidate ${cand} → increment balance to ${count}.`,
              });
            } else {
              count--;
              steps.push({
                A,
                phase: "Pass 1: Election",
                i,
                cand,
                count,
                verifyCount: 0,
                clsMap: { [i]: "drop" },
                msg: `Index ${i} (${x}): differs from candidate ${cand} → cancel out pair! Decrement balance to ${count}.`,
              });
            }
          }

          let verifyCount = 0;
          for (let i = 0; i < A.length; i++) {
            if (A[i] === cand) verifyCount++;
            steps.push({
              A,
              phase: "Pass 2: Verification",
              i,
              cand,
              count,
              verifyCount,
              clsMap: { [i]: A[i] === cand ? "match" : "warn" },
              msg: `Pass 2 at index ${i} (${A[i]}): ${A[i] === cand ? `matches surviving candidate ${cand} (freq = ${verifyCount})` : `not ${cand}`}.`,
            });
          }

          const isMaj = verifyCount > Math.floor(A.length / 2);
          steps.push({
            A,
            phase: "Complete",
            i: -1,
            cand,
            count,
            verifyCount,
            clsMap: {},
            msg: isMaj
              ? `CONFIRMED! Candidate ${cand} appears ${verifyCount}/${A.length} times (> ${Math.floor(A.length / 2)}). Majority element = ${cand}.`
              : `REJECTED in Pass 2! Surviving candidate ${cand} only appeared ${verifyCount}/${A.length} times (need > ${Math.floor(A.length / 2)}). Answer = -1.`,
          });
          return steps;
        }

        const runner = createStepRunner(runnerEl, buildSteps, (st) => {
          runnerEl.querySelector("[data-role='narration']").textContent = st.msg;
          const cells = st.A.map(
            (v, idx) =>
              `<div class="array-cell ${st.clsMap[idx] || ""}"><span class="idx">i=${idx}</span><span class="val">${v}</span></div>`
          ).join("");
          runnerEl.querySelector("[data-role='canvas']").innerHTML = `
            <div class="array-row">${cells}</div>
            <div class="viz-metrics">
              <div class="metric-box"><small>Phase</small><strong>${escHtml(st.phase)}</strong></div>
              <div class="metric-box"><small>Candidate</small><strong>${st.cand === null ? "—" : st.cand}</strong></div>
              <div class="metric-box"><small>Pass 1 Balance</small><strong>${st.count}</strong></div>
              <div class="metric-box"><small>Pass 2 Verified Freq</small><strong>${st.verifyCount} / ${st.A.length}</strong></div>
            </div>
          `;
        });

        input.addEventListener("change", () => runner.rebuild());
        container.querySelectorAll("[data-bm]").forEach((b) => {
          b.addEventListener("click", () => {
            input.value = b.getAttribute("data-bm");
            runner.rebuild();
          });
        });
        return runner.stop;
      },
    },

    /* 3. Call Stack, Heap & 256MB MLE Calculator */
    {
      id: "memory-model",
      title: "Call Stack, Heap & MLE Budget",
      classRef: "Class 3 • Space Complexity",
      unitId: "class-3",
      complexity: "Java Pass-by-Value Reference Semantics + 256 MB Rule",
      description:
        "Trace why modifyElement(arr) mutates the caller's Heap array while reassignReference(arr) leaves it untouched, and calculate array memory against a 256 MB MLE limit.",
      init(container) {
        const steps = [
          {
            msg: "1. main() creates `originalArray = new int[]{10, 20, 30}` on the Heap at @0x4A10.",
            stack: ["main(): originalArray → @0x4A10"],
            heap: [{ addr: "@0x4A10", vals: [10, 20, 30], cls: "active" }],
          },
          {
            msg: "2. Call modifyElement(originalArray): Java copies the reference value @0x4A10 into local parameter `arr`.",
            stack: ["main(): originalArray → @0x4A10", "modifyElement(): arr → @0x4A10"],
            heap: [{ addr: "@0x4A10", vals: [10, 20, 30], cls: "active" }],
          },
          {
            msg: "3. Inside modifyElement: `arr[1] = 999` dereferences @0x4A10 on the Heap and mutates element 1 in place!",
            stack: ["main(): originalArray → @0x4A10", "modifyElement(): arr → @0x4A10"],
            heap: [{ addr: "@0x4A10", vals: [10, 999, 30], cls: "match" }],
          },
          {
            msg: "4. modifyElement() returns and its stack frame is popped. `main()` still points to @0x4A10 → [10, 999, 30].",
            stack: ["main(): originalArray → @0x4A10"],
            heap: [{ addr: "@0x4A10", vals: [10, 999, 30], cls: "match" }],
          },
          {
            msg: "5. Call reassignReference(originalArray): a new copy `arr = @0x4A10` is pushed onto the stack.",
            stack: ["main(): originalArray → @0x4A10", "reassignReference(): arr → @0x4A10"],
            heap: [{ addr: "@0x4A10", vals: [10, 999, 30], cls: "" }],
          },
          {
            msg: "6. `arr = new int[]{-1, -2, -3}` allocates @0x8F20 and overwrites ONLY the local copy `arr` on the stack!",
            stack: ["main(): originalArray → @0x4A10", "reassignReference(): arr → @0x8F20"],
            heap: [
              { addr: "@0x4A10", vals: [10, 999, 30], cls: "match" },
              { addr: "@0x8F20", vals: [-1, -2, -3], cls: "warn" },
            ],
          },
          {
            msg: "7. reassignReference() returns. @0x8F20 becomes eligible for GC; `main`'s array remains [10, 999, 30].",
            stack: ["main(): originalArray → @0x4A10"],
            heap: [{ addr: "@0x4A10", vals: [10, 999, 30], cls: "match" }],
          },
        ];

        container.innerHTML = `
          <div id="viz-mem-runner">
            ${playbackBarHtml()}
            <div class="viz-narration" data-role="narration"></div>
            <div class="viz-canvas-box" data-role="canvas"></div>
          </div>
          <div class="viz-controls" style="margin-top:16px;">
            <div class="viz-field">
              <label for="mle-type">Data Type</label>
              <select id="mle-type">
                <option value="4">int (4 bytes)</option>
                <option value="8">long / double (8 bytes)</option>
                <option value="1">byte / boolean (1 byte)</option>
              </select>
            </div>
            <div class="viz-field">
              <label for="mle-n">Array Length N</label>
              <input id="mle-n" type="number" min="1" max="1000000000" value="10000000" style="width:160px;" />
            </div>
            <div class="metric-box" style="flex:1;min-width:200px;">
              <small>Estimated Heap Allocation (vs 256 MB Limit)</small>
              <strong id="mle-result">40.00 MB — SAFE</strong>
            </div>
          </div>
        `;

        const runnerEl = container.querySelector("#viz-mem-runner");
        const runner = createStepRunner(
          runnerEl,
          () => steps,
          (st) => {
            runnerEl.querySelector("[data-role='narration']").textContent = st.msg;
            const stackHtml = [...st.stack]
              .reverse()
              .map((s) => `<div class="mem-frame">${escHtml(s)}</div>`)
              .join("");
            const heapHtml = st.heap
              .map(
                (h) => `
                <div class="mem-frame" style="border-left-color:${h.cls === "match" ? "var(--green)" : h.cls === "warn" ? "var(--amber)" : "var(--accent)"}">
                  <strong>${h.addr}</strong> → [${h.vals.join(", ")}]
                </div>`
              )
              .join("");
            runnerEl.querySelector("[data-role='canvas']").innerHTML = `
              <div class="stack-heap-grid">
                <div class="mem-box"><strong>Call Stack (LIFO Top-Down)</strong>${stackHtml}</div>
                <div class="mem-box"><strong>JVM Heap Objects</strong>${heapHtml}</div>
              </div>
            `;
          }
        );

        function updateMle() {
          const bytes = Number(container.querySelector("#mle-type").value) || 4;
          const n = Math.max(0, Number(container.querySelector("#mle-n").value) || 0);
          const mb = (n * bytes) / (1024 * 1024);
          const res = container.querySelector("#mle-result");
          res.textContent = `${mb.toFixed(2)} MB — ${mb > 256 ? "EXCEEDS 256 MB (MLE!)" : mb > 200 ? "RISKY (Near 256 MB)" : "SAFE"}`;
          res.style.color = mb > 256 ? "var(--rose)" : mb > 200 ? "var(--amber)" : "var(--green)";
        }
        container.querySelector("#mle-type").addEventListener("change", updateMle);
        container.querySelector("#mle-n").addEventListener("input", updateMle);
        updateMle();

        return runner.stop;
      },
    },

    /* 4. Prefix Sum & Special Index */
    {
      id: "prefix-sum",
      title: "Prefix Sum & Range Query",
      classRef: "Class 7 & 8 • Prefix Sum 1 & 2",
      unitId: "class-7",
      complexity: "Build: O(N) • Query [L, R]: O(1)",
      description:
        "Build the cumulative prefix array P[i] = P[i-1] + A[i] and answer any range sum query [L, R] in O(1) via P[R] - P[L-1].",
      init(container) {
        container.innerHTML = `
          <div class="viz-controls">
            <div class="viz-field" style="flex:1;min-width:200px;">
              <label for="viz-ps-arr">Array A</label>
              <input id="viz-ps-arr" type="text" value="2, 5, -1, 4, 3, 7" />
            </div>
            <div class="viz-field">
              <label for="viz-ps-l">Query L</label>
              <input id="viz-ps-l" type="number" min="0" value="1" style="width:80px;" />
            </div>
            <div class="viz-field">
              <label for="viz-ps-r">Query R</label>
              <input id="viz-ps-r" type="number" min="0" value="4" style="width:80px;" />
            </div>
          </div>
          <div id="viz-ps-runner">
            ${playbackBarHtml()}
            <div class="viz-narration" data-role="narration"></div>
            <div class="viz-canvas-box" data-role="canvas"></div>
          </div>
        `;
        const arrEl = container.querySelector("#viz-ps-arr");
        const lEl = container.querySelector("#viz-ps-l");
        const rEl = container.querySelector("#viz-ps-r");
        const runnerEl = container.querySelector("#viz-ps-runner");

        function buildSteps() {
          const A = parseNums(arrEl.value, [2, 5, -1, 4, 3, 7]);
          const n = A.length;
          let L = Math.max(0, Math.min(n - 1, Math.floor(Number(lEl.value) || 0)));
          let R = Math.max(L, Math.min(n - 1, Math.floor(Number(rEl.value) || n - 1)));
          const steps = [];
          const P = Array(n).fill(null);
          for (let i = 0; i < n; i++) {
            P[i] = i === 0 ? A[0] : P[i - 1] + A[i];
            steps.push({
              A,
              P: [...P],
              activeIdx: i,
              L,
              R,
              queryDone: false,
              msg:
                i === 0
                  ? `Base case: P[0] = A[0] = ${A[0]}.`
                  : `P[${i}] = P[${i - 1}] + A[${i}] = ${P[i - 1]} + (${A[i]}) = ${P[i]}.`,
            });
          }
          const leftVal = L === 0 ? 0 : P[L - 1];
          const ans = P[R] - leftVal;
          steps.push({
            A,
            P: [...P],
            activeIdx: -1,
            L,
            R,
            queryDone: true,
            ans,
            msg:
              L === 0
                ? `O(1) Query [${L}, ${R}]: Since L == 0, sum = P[${R}] = ${P[R]}.`
                : `O(1) Query [${L}, ${R}]: sum = P[${R}] - P[${L - 1}] = ${P[R]} - (${P[L - 1]}) = ${ans}.`,
          });
          return steps;
        }

        const runner = createStepRunner(runnerEl, buildSteps, (st) => {
          runnerEl.querySelector("[data-role='narration']").textContent = st.msg;
          const aHtml = st.A.map((v, i) => {
            const cls = st.queryDone && i >= st.L && i <= st.R ? "match" : i === st.activeIdx ? "active" : "";
            return `<div class="array-cell ${cls}"><span class="idx">A[${i}]</span><span class="val">${v}</span></div>`;
          }).join("");
          const pHtml = st.P.map((v, i) => {
            let cls = i === st.activeIdx ? "active" : "";
            if (st.queryDone) {
              if (i === st.R) cls = "match";
              else if (st.L > 0 && i === st.L - 1) cls = "drop";
            }
            return `<div class="array-cell ${cls}"><span class="idx">P[${i}]</span><span class="val">${v === null ? "—" : v}</span></div>`;
          }).join("");
          runnerEl.querySelector("[data-role='canvas']").innerHTML = `
            <div style="font-size:0.8rem;color:var(--text-muted);">Input Array A:</div>
            <div class="array-row">${aHtml}</div>
            <div style="font-size:0.8rem;color:var(--text-muted);margin-top:12px;">Prefix Sum Array P:</div>
            <div class="array-row">${pHtml}</div>
            <div class="viz-metrics">
              <div class="metric-box"><small>Query Range</small><strong>[${st.L}, ${st.R}]</strong></div>
              <div class="metric-box"><small>Range Sum</small><strong>${st.queryDone ? st.ans : "Building..."}</strong></div>
            </div>
          `;
        });

        [arrEl, lEl, rEl].forEach((el) => el.addEventListener("change", () => runner.rebuild()));
        return runner.stop;
      },
    },

    /* 5. Difference Array (Continuous Sum Query) */
    {
      id: "difference-array",
      title: "Difference Array (Beggar Coins)",
      classRef: "Class 8 • Continuous Sum Query",
      unitId: "class-8",
      complexity: "Time: O(A + Q) • Space: O(A)",
      description:
        "Apply range updates [L, R, P] in O(1) each via diff[L-1] += P and diff[R] -= P, then run one prefix sum pass to recover final coins.",
      init(container) {
        container.innerHTML = `
          <div class="viz-controls">
            <div class="viz-field">
              <label for="viz-diff-n">Beggars A (3–10)</label>
              <input id="viz-diff-n" type="number" min="3" max="10" value="5" style="width:100px;" />
            </div>
            <div class="viz-field" style="flex:1;min-width:240px;">
              <label for="viz-diff-q">Donations (L,R,P; 1-indexed)</label>
              <input id="viz-diff-q" type="text" value="1,2,10; 2,3,20; 2,5,25" />
            </div>
          </div>
          <div id="viz-diff-runner">
            ${playbackBarHtml()}
            <div class="viz-narration" data-role="narration"></div>
            <div class="viz-canvas-box" data-role="canvas"></div>
          </div>
        `;
        const nEl = container.querySelector("#viz-diff-n");
        const qEl = container.querySelector("#viz-diff-q");
        const runnerEl = container.querySelector("#viz-diff-runner");

        function parseQueries() {
          const items = qEl.value
            .split(";")
            .map((part) => part.split(",").map((x) => Number(x.trim())))
            .filter((t) => t.length === 3 && t.every(Number.isFinite));
          return items.length ? items : [[1, 2, 10], [2, 3, 20], [2, 5, 25]];
        }

        function buildSteps() {
          const A = Math.max(3, Math.min(10, Math.floor(Number(nEl.value) || 5)));
          const queries = parseQueries();
          const diff = Array(A).fill(0);
          const steps = [{ diff: [...diff], finalArr: null, hi: [], msg: `Start with ${A} beggars initialized to 0 coins.` }];
          queries.forEach(([rawL, rawR, P], qi) => {
            const L = Math.max(1, Math.min(A, Math.floor(rawL)));
            const R = Math.max(L, Math.min(A, Math.floor(rawR)));
            diff[L - 1] += P;
            if (R < A) diff[R] -= P;
            steps.push({
              diff: [...diff],
              finalArr: null,
              hi: R < A ? [L - 1, R] : [L - 1],
              msg: `Donation #${qi + 1} [${L}, ${R}, +${P}]: add +${P} at index ${L - 1}${R < A ? ` and subtract -${P} at index ${R}` : " (R reaches end, no subtraction needed)"}.`,
            });
          });
          const running = [...diff];
          for (let i = 0; i < A; i++) {
            if (i > 0) running[i] += running[i - 1];
            steps.push({
              diff: [...diff],
              finalArr: running.slice(0, i + 1),
              hi: [i],
              msg: i === 0 ? `Prefix sweep index 0: coins[0] = ${running[0]}.` : `Prefix sweep index ${i}: coins[${i}] = coins[${i - 1}] + diff[${i}] = ${running[i]}.`,
            });
          }
          return steps;
        }

        const runner = createStepRunner(runnerEl, buildSteps, (st) => {
          runnerEl.querySelector("[data-role='narration']").textContent = st.msg;
          const diffCells = st.diff
            .map(
              (v, i) =>
                `<div class="array-cell ${st.hi.includes(i) && !st.finalArr ? "warn" : ""}"><span class="idx">idx ${i}</span><span class="val">${v >= 0 ? "+" + v : v}</span></div>`
            )
            .join("");
          const finalCells = st.diff
            .map((_, i) => {
              const ready = st.finalArr && i < st.finalArr.length;
              return `<div class="array-cell ${ready ? (st.hi.includes(i) ? "active" : "match") : ""}"><span class="idx">Beggar ${i + 1}</span><span class="val">${ready ? st.finalArr[i] : "—"}</span></div>`;
            })
            .join("");
          runnerEl.querySelector("[data-role='canvas']").innerHTML = `
            <div style="font-size:0.8rem;color:var(--text-muted);">Difference Array Markers:</div>
            <div class="array-row">${diffCells}</div>
            <div style="font-size:0.8rem;color:var(--text-muted);margin-top:12px;">Final Coins After Prefix Sum Sweep:</div>
            <div class="array-row">${finalCells}</div>
          `;
        });
        nEl.addEventListener("change", () => runner.rebuild());
        qEl.addEventListener("change", () => runner.rebuild());
        return runner.stop;
      },
    },

    /* 6. Carry Forward & Subarray Contribution */
    {
      id: "carry-forward",
      title: "Carry Forward & Contribution",
      classRef: "Class 9 & 10 • AG Pairs / Subarrays",
      unitId: "class-9",
      complexity: "Time: O(N) • Space: O(1)",
      description:
        "Count (A, G) pairs in a single left-to-right pass by carrying forward the count of 'A's seen so far.",
      init(container) {
        container.innerHTML = `
          <div class="viz-controls">
            <div class="viz-field" style="flex:1;min-width:220px;">
              <label for="viz-cf-str">Uppercase String (e.g. ABCGAG)</label>
              <input id="viz-cf-str" type="text" value="ABCGAG" maxlength="16" />
            </div>
            <button class="btn sm" data-cf="ABCGAG">ABCGAG</button>
            <button class="btn sm" data-cf="AAAGG">AAAGG</button>
          </div>
          <div id="viz-cf-runner">
            ${playbackBarHtml()}
            <div class="viz-narration" data-role="narration"></div>
            <div class="viz-canvas-box" data-role="canvas"></div>
          </div>
        `;
        const input = container.querySelector("#viz-cf-str");
        const runnerEl = container.querySelector("#viz-cf-runner");

        function buildSteps() {
          const s = (input.value.trim().toUpperCase() || "ABCGAG").slice(0, 16);
          const steps = [{ s, i: -1, aCount: 0, ans: 0, msg: `Initialize aCount = 0, total AG pairs = 0.` }];
          let aCount = 0;
          let ans = 0;
          for (let i = 0; i < s.length; i++) {
            if (s[i] === "A") {
              aCount++;
              steps.push({ s, i, aCount, ans, msg: `Index ${i} is 'A' → carry forward aCount = ${aCount}.` });
            } else if (s[i] === "G") {
              ans += aCount;
              steps.push({ s, i, aCount, ans, msg: `Index ${i} is 'G' → forms ${aCount} new (A, G) pairs! total = ${ans}.` });
            } else {
              steps.push({ s, i, aCount, ans, msg: `Index ${i} is '${s[i]}' → neither 'A' nor 'G', keep aCount = ${aCount}, total = ${ans}.` });
            }
          }
          return steps;
        }

        const runner = createStepRunner(runnerEl, buildSteps, (st) => {
          runnerEl.querySelector("[data-role='narration']").textContent = st.msg;
          const cells = st.s
            .split("")
            .map((ch, idx) => {
              const cls = idx === st.i ? (ch === "A" ? "active" : ch === "G" ? "match" : "warn") : "";
              return `<div class="array-cell ${cls}"><span class="idx">i=${idx}</span><span class="val">${escHtml(ch)}</span></div>`;
            })
            .join("");
          runnerEl.querySelector("[data-role='canvas']").innerHTML = `
            <div class="array-row">${cells}</div>
            <div class="viz-metrics">
              <div class="metric-box"><small>Carried 'A' Count</small><strong>${st.aCount}</strong></div>
              <div class="metric-box"><small>Total "AG" Subsequences</small><strong>${st.ans}</strong></div>
            </div>
          `;
        });
        input.addEventListener("change", () => runner.rebuild());
        container.querySelectorAll("[data-cf]").forEach((b) => {
          b.addEventListener("click", () => {
            input.value = b.getAttribute("data-cf");
            runner.rebuild();
          });
        });
        return runner.stop;
      },
    },

    /* 7. Fixed Sliding Window */
    {
      id: "sliding-window",
      title: "Fixed Sliding Window",
      classRef: "Class 10 • Max Subarray Sum of Size K",
      unitId: "class-10",
      complexity: "Time: O(N) • Space: O(1)",
      description:
        "Slide a fixed window of length K by subtracting the outgoing left element and adding the incoming right element in O(1) per step.",
      init(container) {
        container.innerHTML = `
          <div class="viz-controls">
            <div class="viz-field" style="flex:1;min-width:220px;">
              <label for="viz-sw-arr">Array A</label>
              <input id="viz-sw-arr" type="text" value="2, 1, 5, 1, 3, 2" />
            </div>
            <div class="viz-field">
              <label for="viz-sw-k">Window K</label>
              <input id="viz-sw-k" type="number" min="1" max="12" value="3" style="width:90px;" />
            </div>
          </div>
          <div id="viz-sw-runner">
            ${playbackBarHtml()}
            <div class="viz-narration" data-role="narration"></div>
            <div class="viz-canvas-box" data-role="canvas"></div>
          </div>
        `;
        const arrEl = container.querySelector("#viz-sw-arr");
        const kEl = container.querySelector("#viz-sw-k");
        const runnerEl = container.querySelector("#viz-sw-runner");

        function buildSteps() {
          const A = parseNums(arrEl.value, [2, 1, 5, 1, 3, 2]);
          const K = Math.max(1, Math.min(A.length, Math.floor(Number(kEl.value) || 3)));
          let sum = 0;
          for (let i = 0; i < K; i++) sum += A[i];
          let best = sum;
          let bestStart = 0;
          const steps = [
            {
              A,
              K,
              start: 0,
              end: K - 1,
              outIdx: -1,
              inIdx: -1,
              sum,
              best,
              bestStart,
              msg: `Initial window [0..${K - 1}]: sum = ${sum}, maxSum = ${best}.`,
            },
          ];
          for (let end = K; end < A.length; end++) {
            const outIdx = end - K;
            const start = outIdx + 1;
            sum = sum - A[outIdx] + A[end];
            if (sum > best) {
              best = sum;
              bestStart = start;
            }
            steps.push({
              A,
              K,
              start,
              end,
              outIdx,
              inIdx: end,
              sum,
              best,
              bestStart,
              msg: `Slide to [${start}..${end}]: subtract outgoing A[${outIdx}] (${A[outIdx]}), add incoming A[${end}] (${A[end]}) → sum = ${sum}, maxSum = ${best}.`,
            });
          }
          return steps;
        }

        const runner = createStepRunner(runnerEl, buildSteps, (st) => {
          runnerEl.querySelector("[data-role='narration']").textContent = st.msg;
          const cells = st.A.map((v, i) => {
            let cls = "";
            if (i === st.outIdx) cls = "drop";
            else if (i === st.inIdx) cls = "match";
            else if (i >= st.start && i <= st.end) cls = "active";
            return `<div class="array-cell ${cls}"><span class="idx">i=${i}</span><span class="val">${v}</span></div>`;
          }).join("");
          runnerEl.querySelector("[data-role='canvas']").innerHTML = `
            <div class="array-row">${cells}</div>
            <div class="viz-metrics">
              <div class="metric-box"><small>Window</small><strong>[${st.start}..${st.end}]</strong></div>
              <div class="metric-box"><small>Current Window Sum</small><strong>${st.sum}</strong></div>
              <div class="metric-box"><small>Best Sum Found</small><strong>${st.best} (at ${st.bestStart})</strong></div>
            </div>
          `;
        });
        arrEl.addEventListener("change", () => runner.rebuild());
        kEl.addEventListener("change", () => runner.rebuild());
        return runner.stop;
      },
    },

    /* 8. Modular Arithmetic Pair Sums */
    {
      id: "modular-pairs",
      title: "Modular Pair Sum Buckets",
      classRef: "Class 11 • Pair Sum Divisible by M",
      unitId: "class-11",
      complexity: "Time: O(N) • Space: O(M)",
      description:
        "Group numbers by remainder (A[i] % M) and pair each element with its complementary bucket (M - rem) % M on the fly.",
      init(container) {
        container.innerHTML = `
          <div class="viz-controls">
            <div class="viz-field" style="flex:1;min-width:220px;">
              <label for="viz-mod-arr">Array A</label>
              <input id="viz-mod-arr" type="text" value="1, 2, 3, 4, 5" />
            </div>
            <div class="viz-field">
              <label for="viz-mod-m">Modulus M (2–12)</label>
              <input id="viz-mod-m" type="number" min="2" max="12" value="4" style="width:90px;" />
            </div>
          </div>
          <div id="viz-mod-runner">
            ${playbackBarHtml()}
            <div class="viz-narration" data-role="narration"></div>
            <div class="viz-canvas-box" data-role="canvas"></div>
          </div>
        `;
        const arrEl = container.querySelector("#viz-mod-arr");
        const mEl = container.querySelector("#viz-mod-m");
        const runnerEl = container.querySelector("#viz-mod-runner");

        function buildSteps() {
          const A = parseNums(arrEl.value, [1, 2, 3, 4, 5]);
          const M = Math.max(2, Math.min(12, Math.floor(Number(mEl.value) || 4)));
          const freq = Array(M).fill(0);
          let pairs = 0;
          const steps = [{ A, M, i: -1, rem: -1, comp: -1, freq: [...freq], pairs, msg: `Initialize ${M} remainder buckets [0..${M - 1}] = 0.` }];
          for (let i = 0; i < A.length; i++) {
            const rem = ((A[i] % M) + M) % M;
            const comp = (M - rem) % M;
            const added = freq[comp];
            pairs += added;
            freq[rem]++;
            steps.push({
              A,
              M,
              i,
              rem,
              comp,
              freq: [...freq],
              pairs,
              msg: `A[${i}] = ${A[i]} → rem = ${rem}. Complementary bucket ${comp} has ${added} prior element(s) → +${added} pairs (total = ${pairs}). Increment bucket[${rem}].`,
            });
          }
          return steps;
        }

        const runner = createStepRunner(runnerEl, buildSteps, (st) => {
          runnerEl.querySelector("[data-role='narration']").textContent = st.msg;
          const aHtml = st.A.map(
            (v, i) => `<div class="array-cell ${i === st.i ? "active" : ""}"><span class="idx">i=${i}</span><span class="val">${v}</span><span class="sub">%${st.M}=${((v % st.M) + st.M) % st.M}</span></div>`
          ).join("");
          const bHtml = st.freq
            .map((c, r) => {
              const cls = r === st.rem ? "active" : r === st.comp ? "match" : "";
              return `<div class="array-cell ${cls}"><span class="idx">rem ${r}</span><span class="val">${c}</span></div>`;
            })
            .join("");
          runnerEl.querySelector("[data-role='canvas']").innerHTML = `
            <div style="font-size:0.8rem;color:var(--text-muted);">Array Elements & Remainders:</div>
            <div class="array-row">${aHtml}</div>
            <div style="font-size:0.8rem;color:var(--text-muted);margin-top:12px;">Remainder Frequency Buckets (mod ${st.M}):</div>
            <div class="array-row">${bHtml}</div>
            <div class="viz-metrics">
              <div class="metric-box"><small>Total Valid Pairs</small><strong>${st.pairs}</strong></div>
            </div>
          `;
        });
        arrEl.addEventListener("change", () => runner.rebuild());
        mEl.addEventListener("change", () => runner.rebuild());
        return runner.stop;
      },
    },
  ];

  window.IPS_VISUALIZERS = VISUALIZERS;
})();
