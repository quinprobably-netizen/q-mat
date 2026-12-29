function play(root) {
  const $ = (s) => root.querySelector(s);
  const all = (s) => [...root.querySelectorAll(s)];
  const shaft = $(".shaft"),
    boxes = $(".box"),
    ui = $(".ui"),
    tabs = all("[role=tab]");
  // The score from the paper. a and b are how often each says yes to every
  // question, and p how often both do.
  const score = (a, b, p) =>
    -2 * a[0] -
    a[1] -
    b[0] +
    p[0][0] +
    p[0][1] +
    p[0][2] +
    p[1][0] +
    p[1][1] -
    p[1][2] +
    p[2][0] -
    p[2][1];
  const three = [0, 1, 2];
  const grid = (cell) => three.map((i) => three.map((j) => cell(i, j)));
  const planScore = (a, b) =>
    score(
      a,
      b,
      grid((i, j) => a[i] * b[j]),
    );
  const CEILING = "0.25087538470000";
  const TOP = 0.2508753847;
  const SIZES = [
    [
      2,
      0.25,
      "0.25000000000000",
      "There’s 0.0009 left. That sounds like nothing. Look at the shaft.",
    ],
    [
      16,
      0.250519601666471,
      "0.25051960166647",
      "Closer. You have to zoom in to see it, and there’s the same gap again.",
    ],
    [
      105,
      0.25087439445948,
      "0.25087439445948",
      "Less than a millionth to go. Same gap.",
    ],
    [
      256,
      0.25087538450235,
      "0.25087538450235",
      "0.0000000002 to go, and that’s where our ruler runs out. 0.25087538450235 < supremum ≤ 0.25087538470000.",
    ],
  ];
  let mode = 0,
    alice = [1, 0, 0],
    bob = [0, 1, 0],
    plans = null,
    dial = 0.2,
    size = 0,
    estimate = null,
    answer = null,
    answerTime = 0,
    hop = 0,
    height = 0,
    low = -4.6,
    high = 0.9;

  // Two qubits, maximally entangled. The dial leans the first two of the
  // three measurements away from each other.
  const direction = (i) =>
    i === 2 ? [1, 0] : [i ? -dial : dial, Math.sqrt(1 - dial * dial)];
  const both = (i, j) => {
    const a = direction(i),
      b = direction(j);
    return (1 + a[0] * b[0] + a[1] * b[1]) / 4;
  };
  const half = [0.5, 0.5, 0.5];
  const qubitScore = () => score(half, half, grid(both));
  const current = () =>
    mode === 0
      ? planScore(alice, bob)
      : mode === 1
        ? qubitScore()
        : SIZES[size][1];
  const print = (v, digits = 2) => {
    const text = Math.abs(v).toFixed(digits);
    return (v < 0 && +text ? "−" : "") + text;
  };
  const matching = (text) => {
    let i = 0;
    while (i < text.length && text[i] === CEILING[i]) i++;
    return `<i>${text.slice(0, i)}</i>${text.slice(i)}`;
  };
  const dialNote = () => {
    const s = qubitScore();
    const base =
      dial === 0.5
        ? "1/4. That’s as far as this dial goes, and no plan got there."
        : dial === 0.6
          ? "Exactly 6/25. It’s the strategy in the repository, because every number in it is a fraction."
          : s > 1e-9
            ? "Off the floor, without a word between them."
            : "Still on the floor. Turn it.";
    return estimate === null
      ? base
      : `${base} 9,000 rounds gave ${print(estimate, 3)}.`;
  };
  function paint() {
    tabs.forEach((tab, i) => {
      tab.setAttribute("aria-selected", String(i === mode));
      tab.tabIndex = i === mode ? 0 : -1;
    });
    const s = current();
    const line = (number, note) =>
      `<div class="sc" aria-live="polite">${number}<small>${note}</small></div>`;
    const button = (attribute, text, more = "") =>
      `<button type="button" class="do" ${attribute} ${more}>${text}</button>`;
    if (mode === 0) {
      const row = (name, plan, who) =>
        `<b class="${who}">${name}</b>` +
        plan
          .map(
            (yes, i) =>
              `<button type="button" class="${who}" data-who="${who}" data-i="${i}" aria-pressed="${!!yes}" aria-label="${name}, question ${i + 1}, ${yes ? "yes" : "no"}">${i + 1} ${yes ? "yes" : "no"}</button>`,
          )
          .join("");
      const zeros = plans?.filter((v) => Math.abs(v) < 1e-9).length;
      ui.innerHTML =
        `<p>They can agree on anything they like first. Then the boxes close, each gets a question from 1 to 3, and they can’t hear each other. Pick what they’ll say.</p><p class="rule">A yes to 1 or 2 can cost points. Most matching yeses earn one. Without quantum, 0 is the best there is.</p><div class="an">${row("Alice", alice, "a")}${row("Bob", bob, "b")}</div>` +
        line(
          print(s),
          plans
            ? `All 64 plans tried. ${zeros} of them get to zero and none gets past it.`
            : s > -1e-9
              ? "Zero. That’s as high as a plan gets. Can you beat it?"
              : "Below zero. Keep going.",
        ) +
        button("data-all", "Try all 64 plans") +
        button("data-ask", "Test one round");
    } else if (mode === 1) {
      ui.innerHTML =
        `<p>Now each box has half of an entangled pair in it. The qats still can’t hear each other. Turn the dial that says how they look at their half.</p><input type="range" min="0" max="1000" value="${Math.round(dial * 1000)}" aria-label="Measurement angle"><div class="marks"><button type="button" data-dial="0.5">peak, 1/4</button><button type="button" data-dial="0.6">exact, 6/25</button></div>` +
        line(print(s, 4), dialNote()) +
        button("data-many", "Play 9,000 rounds") +
        button("data-ask", "Test one round");
    } else {
      const [d, , digits, note] = SIZES[size];
      const last = size === SIZES.length - 1;
      ui.innerHTML =
        `<p>Give each box more to hold. The ceiling is proven for every size there is, even infinite.</p><div class="ds">${SIZES.map(([n], i) => `<button type="button" data-size="${i}" aria-pressed="${i === size}" aria-label="${n} dimensions">${n}</button>`).join("")}</div>` +
        line(matching(digits), `${d} dimensions each, ceiling ${CEILING}`) +
        `<p>${note}</p>` +
        button(
          "data-up",
          last ? "Out of ruler" : "More dimensions",
          last ? "disabled" : "",
        );
    }
  }
  const refocus = (selector) => $(selector)?.focus({ preventScroll: true });
  /// Both qubits measured once, for questions i and j. Each answer alone is a
  /// coin flip. How often they agree depends on the angle between them.
  function measure(i, j) {
    const p = both(i, j),
      u = Math.random();
    const a = u < 0.5;
    return [a, a ? u < p : u - 0.5 < 0.5 - p];
  }
  /// The score of 9,000 rounds, a thousand for every pair of questions. All
  /// of its averages come from the same answers.
  function playMany() {
    const a = [0, 0, 0],
      b = [0, 0, 0],
      p = grid(() => 0);
    for (const i of three)
      for (const j of three)
        for (let n = 0; n < 1000; n++) {
          const [x, y] = measure(i, j);
          a[i] += x / 3000;
          b[j] += y / 3000;
          p[i][j] += (x && y) / 1000;
        }
    return score(a, b, p);
  }
  /// One round. Two answers from the odds this setup really has.
  function ask() {
    const i = Math.floor(Math.random() * 3),
      j = Math.floor(Math.random() * 3);
    const [a, b] = mode === 0 ? [alice[i], bob[j]] : measure(i, j);
    answer = [i + 1, j + 1, a, b];
    answerTime = 2.6;
  }
  function openTab(i) {
    mode = i;
    answer = estimate = null;
    hop = 0.4;
    paint();
  }
  tabs.forEach((tab, i) => {
    tab.onclick = () => openTab(i);
    tab.onkeydown = (e) => {
      const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (!step) return;
      e.preventDefault();
      openTab((i + step + 3) % 3);
      tabs[mode].focus();
    };
  });
  onClick(root, "[data-who]", ({ dataset: { who, i } }) => {
    (who === "a" ? alice : bob)[i] ^= 1;
    plans = null;
    hop = 0.4;
    paint();
    refocus(`[data-who=${who}][data-i="${i}"]`);
  });
  onClick(root, "[data-all]", () => {
    plans = [];
    let best = 0;
    const bits = (n) => three.map((k) => (n >> k) & 1);
    for (let n = 0; n < 64; n++) {
      plans.push(planScore(bits(n), bits(n >> 3)));
      if (plans[n] > plans[best]) best = n;
    }
    alice = bits(best);
    bob = bits(best >> 3);
    hop = 0.6;
    paint();
    refocus("[data-all]");
  });
  onClick(root, "[data-ask]", ask);
  onClick(root, "[data-many]", () => {
    estimate = playMany();
    ask();
    paint();
    refocus("[data-many]");
  });
  onClick(root, "[data-size]", (b) => {
    size = +b.dataset.size;
    hop = 0.7;
    paint();
    refocus(`[data-size="${size}"]`);
  });
  onClick(root, "[data-up]", () => {
    size = Math.min(SIZES.length - 1, size + 1);
    hop = 0.7;
    paint();
    refocus(size === SIZES.length - 1 ? `[data-size="${size}"]` : "[data-up]");
  });
  function turn(value) {
    dial = value;
    estimate = null;
    $(".sc").firstChild.textContent = print(qubitScore(), 4);
    $(".sc small").textContent = dialNote();
  }
  onClick(root, "[data-dial]", (b) => {
    $("input").value = b.dataset.dial * 1000;
    turn(+b.dataset.dial);
    hop = 0.4;
  });
  ui.addEventListener("input", (e) => turn(e.target.value / 1000));
  paint();

  animate(root, (dt, t) => {
    const wide = root.clientWidth > 560;
    const [g, w, h] = sharpCanvas(
      shaft,
      wide ? Math.max(430, $(".side").offsetHeight) : 230,
    );
    const s = current();
    hop = Math.max(0, hop - dt);
    answerTime = Math.max(0, answerTime - dt);
    // Every step of the last tab zooms in until the gap looks the same.
    const left = TOP - SIZES[size][1];
    const [bottom, top] = [
      [-4.7, 0.95],
      [-0.045, 0.285],
      [TOP - left * 2.6, TOP + left * 0.55],
    ][mode];
    const ease = calm.matches ? 1 : Math.min(1, dt * 4.2);
    const span = Math.exp(
      mix(Math.log(high - low), Math.log(top - bottom), ease),
    );
    const share = mix(
      (TOP - low) / (high - low),
      (TOP - bottom) / (top - bottom),
      ease,
    );
    low = TOP - share * span;
    high = low + span;
    height = mix(height, s, calm.matches ? 1 : Math.min(1, dt * 9));
    if (mode === 2 && Math.abs(height - s) > span) height = low - span * 0.1;
    const Y = (v) => h - ((v - low) / (high - low)) * h;

    g.fillStyle = "#0b0b1a";
    g.fillRect(0, 0, w, h);
    const unit = 10 ** Math.floor(Math.log10(span / 3));
    const tick = unit * (span / unit > 12 ? 5 : span / unit > 6 ? 2 : 1);
    const digits = Math.max(0, -Math.floor(Math.log10(tick) + 1e-9));
    g.font = "11px JB,monospace";
    g.textBaseline = "middle";
    if (mode > 0)
      for (
        let i = Math.ceil((low - TOP) / tick) - 1;
        TOP + i * tick < high;
        i++
      ) {
        const v =
          mode === 2 ? TOP + i * tick : Math.round(TOP / tick + i) * tick;
        const y = Y(v);
        if (y < 8 || y > h - 6 || (mode === 1 && Math.abs(v) < 1e-9)) continue;
        g.fillStyle = "#2b2b58";
        g.fillRect(0, Math.round(y), i % 2 ? 9 : 16, 1);
        if (mode === 2 && i >= 0) continue;
        g.fillStyle = "#8f8dc0";
        g.fillText(
          mode === 2
            ? `−${(-i * tick).toFixed(Math.min(12, digits))}`
            : print(v, Math.min(3, digits)),
          20,
          y,
        );
      }
    const tag = (text, y, ink, x, align) => {
      g.font = "700 12px JB,monospace";
      g.textAlign = align;
      const wide = g.measureText(text).width;
      g.fillStyle = "#07070f";
      g.fillRect((align === "right" ? x - wide : x) - 6, y - 9, wide + 12, 18);
      g.fillStyle = ink;
      g.fillText(text, x, y);
      g.textAlign = "left";
    };
    const roof = Y(TOP);
    if (roof > -20) {
      g.save();
      g.beginPath();
      g.rect(0, 0, w, Math.max(0, roof));
      g.clip();
      g.fillStyle = "#3a1a2c";
      g.fillRect(0, 0, w, roof);
      g.strokeStyle = "#5a2440";
      g.lineWidth = 3;
      g.beginPath();
      for (let x = -h; x < w; x += 14) {
        g.moveTo(x, roof);
        g.lineTo(x + roof, 0);
      }
      g.stroke();
      g.restore();
      g.fillStyle = "#ff7584";
      g.fillRect(0, roof - 2, w, 3);
      if (roof > 26) tag("proven ceiling", roof - 14, "#ff9aa8", 12, "left");
      if (mode === 2)
        tag("gap below ceiling", roof + 16, "#cbbcff", 12, "left");
    }
    const zero = Y(0);
    if (zero < h + 40) {
      g.fillStyle = "#120f2a";
      g.fillRect(0, zero, w, h);
      g.fillStyle = "#a48bff";
      g.fillRect(0, zero, w, 3);
      if (mode < 2)
        tag("best without quantum", zero + 15, "#cbbcff", 44, "left");
    }
    if (mode === 0) {
      g.font = "11px JB,monospace";
      for (let i = Math.ceil(low); i <= 0; i++) {
        const y = Y(i);
        g.fillStyle = "#8f8dc0";
        g.fillRect(0, y, 12, 1);
        g.fillText(i ? `−${-i}` : "0", 18, y + (i ? 0 : 15));
      }
      // One dot for every plan, piled up at its score.
      const piles = {};
      plans?.forEach((v) => {
        const n = (piles[v] = (piles[v] ?? -1) + 1);
        g.fillStyle = v === 0 ? "#ffd36c" : "#7a6cd6";
        g.fillRect(50 + (n % 16) * 7, Y(v) - 7 - Math.floor(n / 16) * 7, 5, 5);
      });
    }
    const y = Y(height),
      board = 76,
      x = w - board - 12;
    g.fillStyle = "#ffd36c";
    g.fillRect(x, y, board, 4);
    g.fillStyle = "#8a6a24";
    g.fillRect(x, y + 4, board, 3);
    const reach =
      mode === 2 && t % 2.6 < 0.42
        ? Math.sin(((t % 2.6) / 0.42) * Math.PI) *
          Math.max(4, (y - roof) * 0.42)
        : 0;
    const up = calm.matches
      ? 0
      : hop
        ? Math.abs(Math.sin(hop * 9)) * 14
        : reach;
    drawQat(
      g,
      "tux",
      up > 3 ? "leap" : t % 4 < 0.14 ? "blink" : "sit",
      x + board / 2,
      y - up,
      2,
    );

    // The boxes. They only show ears, a question and an answer.
    const bw = Math.max(1, Math.round(boxes.clientWidth / 2));
    if (boxes.width !== bw) boxes.width = bw;
    const c = boxes.getContext("2d");
    const rect = (x, y, a, b, color) => {
      c.fillStyle = color;
      c.fillRect(Math.round(x), Math.round(y), a, b);
    };
    rect(0, 0, bw, 58, "#10102a");
    rect(0, 50, bw, 8, "#1b1b3c");
    if (mode)
      for (let i = 0; i < bw * 0.42; i += 2)
        rect(
          bw * 0.29 + i,
          33 + Math.sin(i * 0.16 + t * 5) * (4 + mode * 2),
          2,
          1,
          i % 4 ? "#a48bff" : "#6fd6e8",
        );
    else rect(bw / 2 - 1, 8, 2, 42, "#3a3a70");
    [
      ["ALICE", "#6a5cc0", "#a48bff", "calico", 0.22, -24],
      ["BOB", "#2f7f92", "#6fd6e8", "smoke", 0.78, 24],
    ].forEach(([name, side, lid, coat, at, aside], i) => {
      const x = Math.round(bw * at),
        grow = mode === 2 ? size * 2 : 0;
      const awake = answerTime > 1.6 || t % (3.6 + i) > 0.15;
      drawQat(c, coat, awake ? "sit" : "blink", x, 38);
      rect(x - 17 - grow, 30 - grow, 34 + grow * 2, 20 + grow, side);
      rect(x - 17 - grow, 30 - grow, 34 + grow * 2, 2, lid);
      pixelText(c, name, x - name.length * 3, 37, "#07070f");
      if (!answer || !answerTime) return;
      rect(x + aside - 9, 4, 18, 13, "#ffd36c");
      pixelText(c, answer[i] + "?", x + aside - 6, 7, "#14100a");
      if (answerTime > 2) return;
      const word = answer[i + 2] ? "YES" : "NO";
      const from = x + aside - Math.round(word.length * 3) - 2;
      rect(
        from,
        20,
        word.length * 6 + 5,
        11,
        answer[i + 2] ? "#64c780" : "#ea5b4a",
      );
      pixelText(c, word, from + 3, 22, "#07070f");
    });
  });
}
