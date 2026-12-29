function play(root) {
  const $ = (s) => root.querySelector(s);
  const all = (s) => [...root.querySelectorAll(s)];
  const page = root.closest(".game");
  const TAU = Math.PI * 2;
  const wave = (x, t, a = 1) => Math.sin(x * a + t);
  const brush = (g) => (x, y, w, h, color) => {
    g.fillStyle = color;
    g.fillRect(Math.round(x), Math.round(y), Math.ceil(w), Math.ceil(h));
  };
  // Tonight's twelve: title, channel, minutes, words, whether you follow the
  // channel, and a little film drawn with R(x, y, width, height, color).
  const REEL = [
    [
      "The wooden boat I bought unseen",
      "Tidewater Boats",
      41,
      "boat sea repair quiet",
      1,
      (R, w, h, t) => {
        for (let y = 0; y < h; y += 4)
          R(
            0,
            y,
            w,
            4,
            ["#2a2438", "#46344a", "#6a4854", "#94604e", "#b8764a", "#c98a52"][
              Math.min(5, Math.floor((y / h) * 8))
            ],
          );
        for (let y = -9; y <= 9; y++) {
          const s = Math.sqrt(90 - y * y);
          R(w * 0.78 - s, h * 0.48 + y, s * 2, 1, "#ffe0a0");
        }
        R(0, h * 0.62, w, h, "#1c1a28");
        for (let i = 0; i < 22; i++)
          R((i * 37 + t * 6) % w, h * 0.65 + i * 2.1, 14, 1, "#6a4854");
        const b = Math.sin(t) * 2,
          x = w * 0.42;
        R(x, h * 0.14 + b, 2, h * 0.42, "#17121a");
        for (let i = 0; i < 30; i++) {
          R(x + 1 + i, h * 0.14 + i * 1.25 + b, 1, 2, "#17121a");
          R(x - i, h * 0.14 + i * 1.25 + b, 1, 2, "#17121a");
        }
        R(x - 34, h * 0.56 + b, 70, 8, "#0f0c12");
        R(x - 28, h * 0.56 + 8 + b, 58, 5, "#0f0c12");
        R(x - 12, h * 0.45 + b, 24, 11, "#0f0c12");
        R(x - 7, h * 0.48 + b, 5, 4, "#ffd98a");
        R(x + 3, h * 0.48 + b, 5, 4, "#ffd98a");
      },
    ],
    [
      "This tape recorder ate a wedding",
      "Reel Repair",
      24,
      "repair tape music quiet",
      1,
      (R, w, h, t) => {
        R(0, 0, w, h, "#3a2c20");
        R(w * 0.18, h * 0.12, w * 0.64, h * 0.74, "#c9b28a");
        R(w * 0.2, h * 0.62, w * 0.6, h * 0.2, "#8a6a44");
        for (const s of [0.36, 0.64]) {
          const X = w * s,
            Y = h * 0.36;
          for (let a = 0; a < 44; a++) {
            const q = (a / 44) * TAU;
            for (const d of [15, 14, 13])
              R(X + Math.cos(q) * d, Y + Math.sin(q) * d, 2, 2, "#2a1c14");
          }
          for (let k = 0; k < 3; k++) {
            const q = t * 2 + k * 2.09;
            for (let d = 3; d < 13; d++)
              R(X + Math.cos(q) * d, Y + Math.sin(q) * d, 2, 2, "#5a3a28");
          }
        }
        for (let i = 0; i < 8; i++)
          R(
            w * 0.24 + i * 9,
            h * 0.72 - Math.abs(wave(i * 2, t * 7)) * 8,
            6,
            10,
            "#ffcf80",
          );
      },
    ],
    [
      "My qat against the new vacuum",
      "Loaf Report",
      3,
      "qats cats funny",
      1,
      (R, w, h, t, g) => {
        R(0, 0, w, h, "#5f7a6a");
        R(0, h * 0.72, w, h, "#c9a070");
        R(w * 0.08, h * 0.2, 22, 20, "#cfe6ee");
        const v = w * 0.5 + Math.sin(t * 0.9) * w * 0.26,
          up = Math.cos(t * 0.9) > 0;
        R(v - 13, h * 0.8, 26, 7, "#1d2436");
        R(v - 9, h * 0.77, 18, 4, "#3f4b68");
        R(v + (up ? 7 : -9), h * 0.82, 3, 2, "#ff5468");
        drawQat(
          g,
          "ginger",
          Math.floor(t) % 5 === 4 ? "leap" : "sit",
          v,
          h * 0.78 - (Math.floor(t) % 5 === 4 ? 9 : 0),
          1.5,
        );
      },
    ],
    [
      "Last train over the viaduct",
      "Nightline",
      62,
      "trains night quiet",
      0,
      (R, w, h, t) => {
        R(0, 0, w, h, "#0d1530");
        for (let i = 0; i < 40; i++)
          R((i * 53) % w, (i * 29) % (h * 0.5), 1, 1, "#a9b8ff");
        R(w * 0.8, h * 0.12, 9, 9, "#f4ecd0");
        R(0, h * 0.62, w, 4, "#3a4468");
        for (let x = 8; x < w; x += 30) {
          R(x, h * 0.62, 7, h, "#2a3354");
          for (let a = 0; a < 12; a++)
            R(
              x + 7 + a,
              h * 0.62 + 4 + Math.abs(a - 11) * 0.5,
              1,
              3,
              "#2a3354",
            );
        }
        const X = ((t * 46) % (w + 130)) - 120;
        for (let c = 0; c < 4; c++) {
          R(X + c * 29, h * 0.62 - 13, 27, 12, "#8f2430");
          for (let i = 0; i < 3; i++)
            R(X + c * 29 + 4 + i * 8, h * 0.62 - 10, 5, 4, "#ffe58a");
        }
        R(X + 116, h * 0.62 - 6, 30, 1, "#ffe58a55");
      },
    ],
    [
      "Raku, hotter than it should be",
      "Kiln Notes",
      23,
      "pottery fire",
      0,
      (R, w, h, t) => {
        R(0, 0, w, h, "#1a0f12");
        R(w * 0.3, h * 0.2, w * 0.4, h * 0.7, "#5a4038");
        for (let y = 0; y < 6; y++)
          R(w * 0.3, h * 0.2 + y * 11, w * 0.4, 1, "#33221e");
        R(w * 0.38, h * 0.38, w * 0.24, h * 0.42, "#ff8a3a");
        for (let i = 0; i < 30; i++) {
          const y = (i * 17 + t * 44) % 46;
          R(
            w * 0.38 + ((i * 13) % (w * 0.24)),
            h * 0.8 - y,
            3,
            4,
            y > 30 ? "#c8361e" : y > 15 ? "#ff8a3a" : "#ffe58a",
          );
        }
        R(w * 0.46, h * 0.56, 14, 17, "#fff2c0");
        R(w * 0.48, h * 0.52, 8, 5, "#fff2c0");
        for (let i = 0; i < 8; i++)
          R(
            w * 0.5 + wave(i, t * 2) * 18,
            h * 0.2 - ((i * 9 + t * 12) % 26),
            2,
            2,
            "#ff8a3a",
          );
      },
    ],
    [
      "A synth that won’t stay in tune",
      "Low Voltage",
      19,
      "synths music repair",
      0,
      (R, w, h, t) => {
        R(0, 0, w, h, "#12131f");
        for (let x = 0; x < w; x++)
          R(
            x,
            h * 0.27 + wave(x, t * 5, 0.09) * 9 * wave(x, t * 0.7, 0.021),
            1,
            2,
            "#6ff0c8",
          );
        R(0, h * 0.52, w, h, "#23263a");
        for (let i = 0; i < 9; i++) {
          const X = 12 + (i * (w - 20)) / 9,
            a = wave(i * 2, t * 1.3) * 2.2;
          R(X - 5, h * 0.6, 11, 11, "#0b0c14");
          R(
            X + Math.sin(a) * 4,
            h * 0.6 + 5 - Math.cos(a) * 4,
            2,
            2,
            "#ff8ad0",
          );
        }
        for (let i = 0; i < Math.ceil(w / 9); i++)
          R(
            i * 9,
            h * 0.83,
            8,
            h,
            Math.floor(t * 4) % Math.ceil(w / 9) === i ? "#ffd36c" : "#eef0f6",
          );
      },
    ],
    [
      "Four days of fog, then this",
      "Pamir Slow",
      29,
      "mountains hiking quiet",
      1,
      (R, w, h, t) => {
        for (let y = 0; y < h; y += 3)
          R(0, y, w, 3, y < h * 0.3 ? "#7fb4e0" : "#b8d6ee");
        for (let x = 0; x < w; x++) {
          const a =
            h * 0.24 +
            Math.abs(((x * 0.9) % 70) - 35) * 0.9 +
            wave(x, 0, 0.4) * 2;
          R(x, a, 1, h, "#5d6a8c");
          R(x, a, 1, Math.max(0, h * 0.42 - a), "#fff");
        }
        for (let x = 0; x < w; x++)
          R(x, h * 0.72 + wave(x, 2, 0.06) * 4, 1, h, "#2f4a3a");
        for (let i = 0; i < 7; i++) {
          const X = ((i * 41 + t * 5) % (w + 50)) - 40;
          R(X, h * (0.42 + (i % 3) * 0.12), 38, 5, "#ffffffaa");
          R(X + 7, h * (0.42 + (i % 3) * 0.12) - 3, 20, 3, "#ffffffaa");
        }
      },
    ],
    [
      "An allocator from scratch",
      "Heap of Trouble",
      11,
      "code computers",
      1,
      (R, w, h, t) => {
        R(0, 0, w, h, "#0b0f16");
        const n = Math.floor((w - 16) / 10);
        for (let i = 0; i < n * 7; i++) {
          const a = ((i * 7919) % 97) / 97,
            on = Math.sin(t * (0.5 + a) + a * 40) > -0.1;
          R(
            8 + (i % n) * 10,
            9 + Math.floor(i / n) * 11,
            8,
            9,
            on
              ? ["#4f74ff", "#6ff0c8", "#ff8ad0", "#ffd36c"][Math.floor(a * 4)]
              : "#1a2130",
          );
        }
      },
    ],
    [
      "Nothing happens in this aquarium",
      "Tank Time",
      49,
      "fish quiet",
      1,
      (R, w, h, t) => {
        R(0, 0, w, h, "#0a3a5a");
        R(0, h * 0.85, w, h, "#c9b07a");
        for (let i = 0; i < 7; i++)
          for (let y = 0; y < 26; y++)
            R(
              14 + i * (w / 7) + Math.sin(y * 0.25 + t + i) * 3,
              h * 0.86 - y,
              2,
              1,
              "#3aa06a",
            );
        for (let i = 0; i < 6; i++) {
          const d = i % 2 ? 1 : -1,
            X =
              ((((i * 61 + t * (9 + i * 3) * d) % (w + 30)) + w + 30) %
                (w + 30)) -
              15,
            Y = 12 + i * 9 + Math.sin(t + i) * 2,
            c = ["#ff8a4a", "#ffd36c", "#ff7cc8"][i % 3];
          R(X, Y, 10, 5, c);
          R(X + (d > 0 ? -4 : 10), Y - 1, 4, 7, c);
          R(X + (d > 0 ? 7 : 2), Y + 1, 1, 1, "#000");
        }
        for (let i = 0; i < 9; i++)
          R(
            w * 0.8 + wave(i, t) * 3,
            h * 0.8 - ((i * 9 + t * 14) % (h * 0.8)),
            2,
            2,
            "#bfe8ff",
          );
      },
    ],
    [
      "An eclipse from a car park",
      "Long Exposure",
      15,
      "space night sky",
      0,
      (R, w, h, t) => {
        R(0, 0, w, h, "#0c0a1c");
        const X = w * 0.5,
          Y = h * 0.36,
          k = Math.sin(t * 0.35) * 26;
        for (let a = 0; a < 60; a++) {
          const q = (a / 60) * TAU,
            l = 20 + wave(a * 3, t * 2) * 3 + (26 - Math.abs(k)) * 0.35;
          for (let d = 16; d < l; d += 2)
            R(X + Math.cos(q) * d, Y + Math.sin(q) * d, 2, 2, "#ffe58a66");
        }
        for (let y = -15; y <= 15; y++) {
          const s = Math.sqrt(225 - y * y);
          R(X - s, Y + y, s * 2, 1, "#fff2c0");
        }
        for (let y = -15; y <= 15; y++) {
          const s = Math.sqrt(225 - y * y);
          R(X + k - s, Y + y, s * 2, 1, "#0c0a1c");
        }
        R(0, h * 0.8, w, h, "#05040c");
        for (let i = 0; i < 5; i++) {
          R(12 + i * (w / 5), h * 0.74, 26, 7, "#14122a");
          R(17 + i * (w / 5), h * 0.7, 15, 5, "#14122a");
        }
      },
    ],
    [
      "Rain, no talking",
      "Wet Window",
      70,
      "rain quiet sleep",
      1,
      (R, w, h, t) => {
        R(0, 0, w, h, "#1a2434");
        for (let i = 0; i < 16; i++)
          R(
            (i * 47) % w,
            (i * 31) % h,
            6 + (i % 5) * 3,
            6 + (i % 4) * 3,
            ["#ffb04633", "#ff546833", "#6fd6e833"][i % 3],
          );
        for (let i = 0; i < 70; i++) {
          const X = (i * 37) % w,
            s = 30 + (i % 7) * 16;
          R(X, (i * 23 + t * s) % h, 1, 3 + (i % 4), "#cfe6ff99");
        }
        R(w / 2 - 2, 0, 4, h, "#0b0f18");
        R(0, h * 0.92, w, h, "#0b0f18");
      },
    ],
    [
      "The cheapest lathe on earth",
      "Shed Tour",
      13,
      "repair tools shed",
      1,
      (R, w, h, t) => {
        R(0, 0, w, h, "#22262b");
        R(w * 0.08, h * 0.72, w * 0.84, 10, "#4a545e");
        R(w * 0.1, h * 0.3, w * 0.2, h * 0.42, "#3a6a4a");
        R(w * 0.3, h * 0.42, 12, 16, "#aab4be");
        for (let x = 0; x < w * 0.34; x += 3)
          R(
            w * 0.3 + 12 + x,
            h * 0.45,
            2,
            10,
            (Math.floor(x / 3) + Math.floor(t * 16)) % 3
              ? "#d8dee4"
              : "#8a949e",
          );
        R(w * 0.6, h * 0.55, 6, 20, "#6d7780");
        for (let i = 0; i < 22; i++) {
          const k = (t * 1.7 + i * 0.137) % 1;
          R(
            w * 0.6 - k * 30 * (i % 3 ? 1 : 0.4),
            h * 0.53 + k * k * 46 - (i % 5) * 4 * k,
            2,
            2,
            k < 0.4 ? "#fff2c0" : "#ff8a3a",
          );
        }
      },
    ],
  ].map(([title, by, min, words, known, draw], i) => {
    const random = seeded(900 + i * 77);
    const at = 0.2 + ((i * 0.618 + 0.31) % 1) * 0.66;
    const bump = (k, middle, wide) =>
      Math.exp(-(((k / 60 - middle) / wide) ** 2));
    return {
      i,
      title,
      by,
      min,
      known,
      draw,
      at,
      words: (words + " " + title + " " + by).toLowerCase().match(/[a-z]+/g),
      heat: Array.from(
        { length: 60 },
        (_, k) =>
          0.12 +
          random() * 0.12 +
          0.75 * bump(k, at, 0.055) +
          0.3 * bump(k, 0.12, 0.07),
      ),
    };
  });

  // The Guide runs from eight to eleven. How wide a programme is says how
  // long it is.
  const OPENS = 20 * 60,
    CLOSES = 23 * 60;
  const guide = [
    ["Tidewater Boats", "Caulking, slowly", "Mast, part 2", "Bilge talk"],
    ["Reel Repair", "Belts", "One screw left", "A parrot on tape"],
    ["Low Voltage", "Patch 9", "Oscillator b"],
    ["Nightline", "The 6:40", "Signal box"],
    ["Tank Time", "Feeding time", "New snail"],
    ["Wet Window", "Drizzle"],
  ].map(([by, ...others], c) => {
    const random = seeded(31 + c * 17);
    const film = REEL.find((v) => v.by === by);
    const shows = [];
    const end = CLOSES - Math.floor(random() * 30);
    let from = OPENS - Math.floor(random() * 14);
    for (let k = 0; from < end && k < 7; k++) {
      const other = k % 2 ? others[k >> 1] : null;
      const min = other ? 9 + Math.floor(random() * 26) : film.min;
      shows.push({ from, min, title: other ?? film.title, film });
      from += min;
    }
    return { by, shows };
  });
  const showAt = (c, minute) =>
    guide[c].shows.find((s) => minute >= s.from && minute < s.from + s.min);

  const HOLD = 6;
  const screen = $(".scr canvas"),
    strip = $(".film"),
    grid = $(".gd");
  let current = 0,
    view = "flip",
    fromStart = false,
    paused = false,
    over = false;
  let left = HOLD,
    tor = false,
    circuit = 1,
    clock = OPENS + 12,
    channel = 0;
  let film = 0,
    minute = 0,
    moved = false;
  let filtered = new Set();
  const kept = new Set(),
    dropped = new Set(),
    seen = new Set();
  const list = () =>
    REEL.filter((v) => !dropped.has(v.i) && !filtered.has(v.i));
  const two = (n) => String(n).padStart(2, "0");
  const length = (m) =>
    (m < 60 ? "" : Math.floor(m / 60) + ":") +
    (m < 60 ? m : two(m % 60)) +
    ":" +
    two((m * 37) % 60);
  const hour = (m) => Math.floor(m / 60) + ":" + two(Math.floor(m % 60));

  /// The Feed box. Each clause can ask for words, rule words out or set a
  /// length. A film stays when it has any word that was asked for.
  function feed(text) {
    const wanted = [],
      unwanted = [],
      limits = [];
    const filler =
      /^(the|just|only|with|some|any|videos?|films?|things?|stuff|something|about|please|want|show|for|and|but|minutes?|mins?|hours?|long|short|than|tonight|not|more|less|from|that|are)$/;
    const size = (n, unit) =>
      (({ a: 1, an: 1, one: 1, two: 2, three: 3 })[n] ?? +n) *
      (/^h/.test(unit ?? "") ? 60 : 1);
    // "No more than" has to go before "more than".
    const bounds = [
      ["no more than|no longer than|at most|up to|max|<=|≤", (a, b) => a <= b],
      ["no less than|no shorter than|at least|>=|≥", (a, b) => a >= b],
      ["under|below|less than|shorter than|<", (a, b) => a < b],
      ["over|above|more than|longer than|>", (a, b) => a > b],
    ].map(([words, fits]) => [
      new RegExp(
        "(?:" +
          words +
          ")\\s*(\\d+|an?|one|two|three)\\b\\s*(h(?:ou)?rs?|h|minutes?|mins?|m)?\\b",
      ),
      fits,
    ]);
    for (let clause of text.toLowerCase().split(/[,;.!?\n]|\bbut\b/)) {
      for (const [pattern, fits] of bounds)
        clause = clause.replace(pattern, (_, n, unit) => {
          const end = size(n, unit);
          limits.push((v) => fits(v.min, end));
          return " ";
        });
      const [yes, ...no] = clause.split(/\b(?:no|not|without|never|nothing)\b/);
      const pick = (s) =>
        (s.match(/[a-z]{3,}/g) ?? []).filter((w) => !filler.test(w));
      wanted.push(...pick(yes));
      unwanted.push(...pick(no.join(" ")));
    }
    const has = (v, word) =>
      v.words.some((w) =>
        w.startsWith(word.length > 3 ? word.replace(/s$/, "") : word),
      );
    // "No talking" is about the sound, whatever the title says.
    const loud = (v) => !v.words.includes("quiet");
    filtered = new Set(
      REEL.filter(
        (v) =>
          !limits.every((fits) => fits(v)) ||
          unwanted.some((w) => (/^talk/.test(w) ? loud(v) : has(v, w))) ||
          (wanted.length && !wanted.some((w) => has(v, w))),
      ).map((v) => v.i),
    );
  }

  function open(i) {
    current = i;
    fromStart = paused = over = false;
    left = HOLD;
    film = 0;
    circuit++;
    paint();
  }
  const did = {
    next() {
      seen.add(current);
      const next = list().find((v) => v.i > current);
      if (next) return open(next.i);
      over = true;
      fromStart = false;
      paint();
    },
    watch() {
      fromStart = !fromStart;
      paused = false;
      left = HOLD;
      film = 0;
      paint();
    },
    keep() {
      if (!kept.delete(current)) kept.add(current);
      paint();
    },
    less() {
      dropped.add(current);
      kept.delete(current);
      did.next();
    },
    guide() {
      view = view === "guide" ? "flip" : "guide";
      if (clock >= CLOSES) clock = OPENS + 12;
      paint();
    },
    up() {
      channel = (channel + 5) % 6;
      paint();
    },
    down() {
      channel = (channel + 1) % 6;
      paint();
    },
    again() {
      seen.clear();
      dropped.clear();
      clock = OPENS + 12;
      open(list()[0]?.i ?? 0);
    },
  };
  // Only write what changed, so a tick of the clock can't take the focus away.
  const fill = (element, html) => {
    if (element.said !== html) element.innerHTML = element.said = html;
  };
  const span = (text) => "<span>" + escapeText(text) + "</span>";
  const key = (cap, action, label, first) =>
    `<button type="button" data-do="${action}"${first ? ' class="p"' : ""}><kbd>${cap}</kbd>${label}</button>`;
  function title(tonight) {
    if (view === "guide") {
      const show = showAt(channel, clock),
        { by } = guide[channel];
      return show
        ? `<b>${show.title}</b>` +
            span(by) +
            span(
              Math.max(1, Math.ceil(show.from + show.min - clock)) +
                " min left",
            )
        : "<b>Signed off</b>" + span(by + " went to bed.");
    }
    if (!tonight.length)
      return "<b>Nothing tonight fits that</b>" + span("Take a word out.");
    if (over)
      return (
        `<b>${tonight.length === 12 ? "That’s all twelve" : "That’s everything tonight"}. Good night.</b>` +
        span(
          kept.size
            ? `You kept ${kept.size}.`
            : "You kept nothing, which is allowed.",
        ) +
        span("The next ones come tomorrow.")
      );
    const v = REEL[current];
    return (
      `<b>${v.title}</b>` +
      span(v.by) +
      span(length(v.min)) +
      span(v.known ? "you follow them" : "new to you")
    );
  }
  function paint() {
    const tonight = list(),
      watching = view === "guide";
    $(".flip").hidden = watching;
    grid.hidden = !watching;
    $(".ct").textContent = watching
      ? "Guide, " + hour(clock)
      : tonight.length
        ? `${tonight.filter((v) => v.i <= current).length || 1} of ${tonight.length} tonight`
        : "";
    // Nobody wants every film read out while it flips by itself.
    $(".ttl").setAttribute("aria-live", moved ? "off" : "polite");
    fill($(".ttl"), title(tonight));
    for (const b of strip.children) {
      const i = +b.dataset.film;
      const state = kept.has(i)
        ? "kept"
        : dropped.has(i)
          ? "less of this"
          : filtered.has(i)
            ? "not tonight"
            : "";
      b.setAttribute(
        "aria-current",
        String(i === current && !over && tonight.length > 0),
      );
      b.setAttribute("aria-label", REEL[i].title + (state && ", " + state));
      b.classList.toggle("seen", seen.has(i) && i !== current);
      b.classList.toggle("kept", kept.has(i));
      b.classList.toggle("no", dropped.has(i) || filtered.has(i));
    }
    fill(
      $(".ks"),
      watching
        ? key("G", "guide", "close the Guide", 1) +
            key("↑", "up", "channel up") +
            key("↓", "down", "channel down")
        : over || !tonight.length
          ? key("G", "guide", "Guide", 1) +
            key("R", "again", "rewind the night")
          : key(
              "↵",
              "watch",
              fromStart ? "the good part" : "from the start",
              1,
            ) +
            key("→", "next", "next") +
            key("↑", "keep", kept.has(current) ? "let it go" : "keep") +
            key("↓", "less", "less of this") +
            key("G", "guide", "Guide"),
    );
    for (const b of all("[data-via]"))
      b.setAttribute("aria-pressed", String((b.dataset.via === "tor") === tor));
    $(".via").textContent = tor
      ? `Circuit ${circuit}. Every video gets its own.`
      : "YouTube sees your address.";
    if (watching) paintGuide();
    moved = false;
  }
  const share = (m) =>
    ((clamp(m, OPENS, CLOSES) - OPENS) / (CLOSES - OPENS)) * 100;
  function paintGuide() {
    if (!grid.children.length)
      grid.innerHTML =
        `<div class="tm">${[0, 30, 60, 90, 120, 150].map((m) => span(hour(OPENS + m))).join("")}</div>` +
        guide
          .map(
            ({ by, shows }, c) =>
              `<div class="row">${span(by)}<div class="tr">${shows
                .map(
                  (s, i) =>
                    `<button type="button" data-channel="${c}" data-show="${i}" style="flex:0 0 calc(${share(s.from + s.min) - share(s.from)}% - 3px)" aria-label="${s.title}, ${by}, ${hour(s.from)}, ${s.min} minutes"><span>${s.title}</span></button>`,
                )
                .join("")}</div></div>`,
          )
          .join("") +
        '<i class="now"></i>';
    for (const b of grid.querySelectorAll("button")) {
      const c = +b.dataset.channel,
        s = guide[c].shows[b.dataset.show];
      b.classList.toggle("past", clock >= s.from + s.min);
      b.setAttribute(
        "aria-pressed",
        String(c === channel && s === showAt(c, clock)),
      );
    }
    const track = grid.querySelector(".tr");
    grid.querySelector(".now").style.left =
      track.offsetLeft + (share(clock) / 100) * track.offsetWidth + "px";
  }

  strip.innerHTML = REEL.map(
    (v) =>
      `<button type="button" data-film="${v.i}"><canvas width="64" height="36"></canvas></button>`,
  ).join("");
  REEL.forEach((v) => {
    const big = document.createElement("canvas");
    big.width = 150;
    big.height = 84;
    const g = big.getContext("2d");
    v.draw(brush(g), 150, 84, 2.6 + v.i, g);
    strip.children[v.i].firstChild
      .getContext("2d")
      .drawImage(big, 0, 0, 64, 36);
  });
  onClick(root, "[data-do]", ({ dataset }) => {
    did[dataset.do]();
    // The key you pressed may be gone. Its neighbor takes the focus.
    ($(`[data-do="${dataset.do}"]`) ?? $(".ks button")).focus({
      preventScroll: true,
    });
  });
  onClick(root, "[data-film]", ({ dataset }) => {
    const i = +dataset.film;
    dropped.delete(i);
    if (!filtered.has(i)) open(i);
  });
  onClick(root, "[data-channel]", ({ dataset }) => {
    channel = +dataset.channel;
    clock = Math.max(clock, guide[channel].shows[dataset.show].from + 0.5);
    paint();
  });
  onClick(root, "[data-via]", ({ dataset }) => {
    tor = dataset.via === "tor";
    paint();
  });
  $(".scr button").onclick = () => {
    if (view === "flip" && !over) paused = !paused;
  };
  $("input").oninput = (e) => {
    feed(e.target.value);
    const tonight = list();
    if (tonight.length && !tonight.some((v) => v.i === current))
      open(tonight[0].i);
    else paint();
  };
  function press(e) {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    if (
      document.querySelector("dialog[open]") ||
      e.target.closest("input, .runbar")
    )
      return;
    const watching = view === "guide";
    const stopped = over || !list().length;
    const action =
      e.key.toLowerCase() === "g"
        ? "guide"
        : watching
          ? { ArrowUp: "up", ArrowDown: "down" }[e.key]
          : stopped
            ? { r: "again", R: "again" }[e.key]
            : {
                ArrowRight: "next",
                ArrowUp: "keep",
                ArrowDown: "less",
                Enter: e.target.closest("button") ? null : "watch",
              }[e.key];
    if (!action) return;
    e.preventDefault();
    did[action]();
    if (!document.activeElement || document.activeElement === document.body)
      page.focus({ preventScroll: true });
  }
  page.addEventListener("keydown", press);
  // With nothing focused, the two keys the board doesn't use still work.
  document.addEventListener("keydown", (e) => {
    if (
      e.target === document.body &&
      !page.hidden &&
      /^(g|ArrowRight)$/i.test(e.key)
    )
      press(e);
  });
  paint();

  animate(root, (dt, t) => {
    const small = screen.clientWidth < 500;
    const scale = small ? 2 : 3,
      w = Math.ceil(screen.clientWidth / scale),
      h = small ? 104 : 110;
    if (screen.width !== w || screen.height !== h) {
      screen.width = w;
      screen.height = h;
    }
    screen.style.height = h * scale + "px";
    const g = screen.getContext("2d"),
      R = brush(g);
    const watching = view === "guide";
    const empty = !list().length;
    if (watching) {
      clock = Math.min(CLOSES, clock + dt * 0.7);
      if (Math.floor(clock) !== minute) {
        minute = Math.floor(clock);
        moved = true;
        paint();
      }
    } else if (
      !over &&
      !paused &&
      !fromStart &&
      !empty &&
      !calm.matches &&
      document.activeElement !== $("input")
    ) {
      left -= dt;
      if (left <= 0) {
        moved = true;
        did.next();
      }
    }
    if (!paused) film += dt;
    const v = watching
      ? showAt(channel, clock)?.film
      : over || empty
        ? null
        : REEL[current];
    if (v) v.draw(R, w, h, (calm.matches ? 2.6 : film) + v.i * 3, g);
    else {
      // The test card, and somebody who fell asleep in front of it.
      R(0, 0, w, h, "#080912");
      [
        "#eef0f6",
        "#ffe58a",
        "#6fd6e8",
        "#64c780",
        "#ff7cc8",
        "#ea5b4a",
        "#4f74ff",
      ].forEach((color, i) =>
        R(w * 0.2 + (i * w * 0.6) / 7, h * 0.16, (w * 0.6) / 7, h * 0.3, color),
      );
      drawQat(g, "smoke", "nap", w / 2, h * 0.66, 1);
      pixelText(g, "z", w / 2 + 15, h * 0.51 + Math.sin(t) * 1.5, "#c9cede");
    }
    if (paused && !watching)
      pixelText(g, "PAUSED", w / 2 - 36, h / 2 - 8, "#fff", 2);
    if (watching) return;
    // The most replayed curve. Tonight starts at its peak.
    const [k, wide, high] = sharpCanvas($(".heat"), 46);
    k.fillStyle = "#05060b";
    k.fillRect(0, 0, wide, high);
    if (!v) return;
    const edge = 14,
      across = wide - edge * 2;
    k.fillStyle = "#3a3f52";
    k.beginPath();
    k.moveTo(edge, 30);
    v.heat.forEach((q, i) =>
      k.lineTo(edge + (i / 59) * across, 30 - Math.min(1, q) * 24),
    );
    k.lineTo(edge + across, 30);
    k.fill();
    const x =
      edge +
      across *
        (fromStart
          ? ((film % 60) / 60) * 0.2
          : v.at + ((HOLD - left) / HOLD) * 0.03);
    k.fillStyle = "#6d8cff";
    k.fillRect(x - 1, 3, 3, 29);
    k.font = "12px JB,monospace";
    k.fillStyle = "#c9cede";
    const text = fromStart
      ? "from the start"
      : "starts at the most replayed part";
    const long = k.measureText(text).width;
    k.fillText(text, clamp(x - long / 2, edge, wide - edge - long), 43);
  });
}
