function play(root) {
  const canvas = root.querySelector(".qa-canvas");
  const ctx = canvas.getContext("2d");
  const meter = root.querySelector(".qa-meter");
  const statusEl = root.querySelector(".qa-status");
  const fanBtns = [...root.querySelectorAll("[data-fan]")];
  const pl2Btns = [...root.querySelectorAll("[data-pl2]")];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");

  const FANS = [
    {
      pct: 30,
      rpm: "hunt",
      note: "At 30%, the fans on this card start and stop. The cat stays on the warm backplate anyway.",
    },
    {
      pct: 50,
      rpm: "1900",
      note: "At 50%, the fans spin at about 1,900 rpm. The fan table reads back zero. The cat disagrees.",
    },
    {
      pct: 80,
      rpm: "2500",
      note: "80% (~2500 rpm). Warm air is now weather. The cat refuses to move and switches to airplane ears.",
    },
    {
      pct: 100,
      rpm: "3280",
      note: "100% (~3280 rpm). The GPU is cool. The bench notes are airborne. The cat has relocated to the far side of the desk.",
    },
  ];

  const PL2S = [
    {
      w: 150,
      note: "PL2 at stock 150 W. Card pulls 149.9 W under load and blames pl2. At least the math agrees.",
    },
    {
      w: 165,
      note: "The card accepted 165 W. Under load it still drew 149.9 W.",
    },
    {
      w: 175,
      note: "At 175 W the register nodded politely. The card still drew 149.9 W.",
    },
    {
      w: 190,
      note: "“Mr. Gorbachev, tear down this power limit.” The meter still reads 149.9 W.",
    },
  ];

  const CAT_LINES = [
    "mrrp. The backplate is 53 °C, which is legally a cat bed.",
    "The cat audited BAR0 0x1459a4 and confirms the firmware is ignoring you.",
    "The cat does not care about PCODE readback returning zero.",
  ];

  let fanIdx = 1;
  let pl2Idx = 0;
  let catClicks = 0;
  let bladeAngle = 0.25;
  let animFrame = 0;

  // Tiny 3x5 pixel font for crisp canvas labels (0-9, W, ., P, L, N, O, E, R, D)
  const GLYPHS = {
    0: [7, 5, 5, 5, 7],
    1: [2, 6, 2, 2, 7],
    2: [7, 1, 7, 4, 7],
    3: [7, 1, 7, 1, 7],
    4: [5, 5, 7, 1, 1],
    5: [7, 4, 7, 1, 7],
    6: [7, 4, 7, 5, 7],
    7: [7, 1, 2, 2, 2],
    8: [7, 5, 7, 5, 7],
    9: [7, 5, 7, 1, 7],
    W: [5, 5, 5, 7, 5],
    ".": [0, 0, 0, 0, 2],
    P: [7, 5, 7, 4, 4],
    L: [4, 4, 4, 4, 7],
    N: [5, 7, 7, 5, 5],
    O: [7, 5, 5, 5, 7],
    E: [7, 4, 6, 4, 7],
    "%": [5, 1, 2, 4, 5],
    ":": [0, 2, 0, 2, 0],
  };

  function px(g, x, y, w, h, c) {
    g.fillStyle = c;
    g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  function disk(g, cx, cy, rad, c) {
    g.fillStyle = c;
    for (let dy = -rad; dy <= rad; dy++) {
      const span = Math.round(Math.sqrt(rad * rad - dy * dy));
      g.fillRect(Math.round(cx - span), Math.round(cy + dy), span * 2 + 1, 1);
    }
  }

  function drawText(g, str, x, y, c, scale = 1) {
    let cx = x;
    for (const ch of str) {
      const rows = GLYPHS[ch];
      if (rows) {
        for (let r = 0; r < 5; r++) {
          for (let b = 0; b < 3; b++) {
            if (rows[r] & (4 >> b)) {
              px(g, cx + b * scale, y + r * scale, scale, scale, c);
            }
          }
        }
        cx += (ch === "." ? 2 : 4) * scale;
      } else {
        cx += 3 * scale;
      }
    }
  }

  // Static background layer
  const bg = document.createElement("canvas");
  bg.width = 360;
  bg.height = 132;
  (() => {
    const g = bg.getContext("2d");
    const bands = ["#0b1320", "#0e1828", "#111e32", "#14243b", "#172942"];
    bands.forEach((c, i) => px(g, 0, i * 22, 360, 23, c));

    // Workshop pegboard dots on left wall
    for (let x = 10; x <= 74; x += 8) {
      for (let y = 14; y <= 66; y += 8) {
        px(g, x, y, 2, 2, "#1c304b");
      }
    }

    // Overhead tungsten bench lamp
    px(g, 112, 0, 2, 8, "#293b54");
    px(g, 97, 7, 32, 4, "#364f6e");
    px(g, 93, 11, 40, 4, "#4b6a8d");
    px(g, 102, 15, 22, 2, "#ffe199");

    // Soft stepped lamp pool on wall
    px(g, 74, 18, 78, 12, "rgba(255,213,132,0.06)");
    px(g, 58, 30, 110, 20, "rgba(255,213,132,0.05)");
    px(g, 42, 50, 146, 56, "rgba(255,213,132,0.03)");

    // Workbench surface
    px(g, 0, 106, 360, 2, "#4b627f");
    px(g, 0, 108, 360, 5, "#2a394e");
    px(g, 0, 113, 360, 19, "#1a2536");
    for (let x = 14; x < 350; x += 28) {
      px(g, x, 118, 12, 1, "#24334a");
      px(g, x + 9, 125, 10, 1, "#131c2b");
    }

    // Tiny coffee coaster ring on bench
    px(g, 246, 115, 18, 4, "#233247");
    px(g, 248, 116, 14, 2, "#192434");

    // Small oscilloscope / shelf silhouette top-right
    px(g, 266, 6, 84, 14, "#101b2c");
    px(g, 266, 20, 84, 2, "#243752");
    px(g, 272, 10, 18, 6, "#1b2d45");
    px(g, 296, 10, 12, 6, "#1b2d45");
    px(g, 338, 12, 4, 4, "#ee6d5c");
  })();

  function drawFan(g, cx, cy, angle, stalled) {
    disk(g, cx, cy, 20, "#0b1320");
    disk(g, cx, cy, 18, "#111f33");
    // 6 blades
    const bladeCol = stalled ? "#375675" : "#4b7da8";
    const bladeHi = stalled ? "#567fa3" : "#7ad9ea";
    for (let b = 0; b < 6; b++) {
      const a = angle + (b * Math.PI) / 3;
      for (let r = 5; r <= 16; r += 1) {
        const bend = r * 0.04;
        const bx = cx + Math.cos(a + bend) * r;
        const by = cy + Math.sin(a + bend) * r;
        px(g, bx - 1, by - 1, 3, 2, r > 12 ? bladeHi : bladeCol);
      }
    }
    disk(g, cx, cy, 5, "#294666");
    disk(g, cx, cy, 3, "#7ad9ea");
    px(g, cx - 1, cy - 1, 2, 1, "#e6faff");
  }

  function drawCat(g, mode, phase) {
    const fur = "#111226";
    const earIn = "#d87d7d";
    const eye = "#ffcf72";
    const nose = "#f18c84";

    if (mode === 3) {
      // Blown off the card onto the far-left workbench, glaring right
      const bx = 6;
      const by = 84;
      // Fluffy ruffled body
      px(g, bx + 4, by + 11, 18, 12, fur);
      px(g, bx + 2, by + 14, 20, 9, fur);
      // Upright annoyed tail
      px(g, bx + 1, by + 2, 3, 14, fur);
      px(g, bx, by, 3, 4, fur);
      // Head facing right
      px(g, bx + 10, by + 2, 13, 11, fur);
      // Pinned-back ears
      px(g, bx + 9, by, 4, 3, fur);
      px(g, bx + 18, by, 4, 3, fur);
      px(g, bx + 10, by + 1, 2, 1, earIn);
      // Glaring narrow eyes
      px(g, bx + 15, by + 6, 3, 2, eye);
      px(g, bx + 20, by + 6, 3, 2, eye);
      px(g, bx + 17, by + 6, 1, 2, fur);
      px(g, bx + 22, by + 6, 1, 2, fur);
      // Tiny grumpy frown/nose
      px(g, bx + 19, by + 9, 2, 1, nose);
      // Paws tucked on bench
      px(g, bx + 14, by + 22, 8, 2, "#242744");
      return;
    }

    // On top of the GPU backplate (y = 50)
    const cx = 104;
    const cy = mode === 2 ? 36 : 33;

    // Warm steam squiggles at 30% and 50%
    if (mode <= 1) {
      const shift = Math.round(Math.sin(phase * 6));
      px(g, cx - 12, cy + 4 + shift, 1, 4, "rgba(255,207,120,0.45)");
      px(g, cx + 38, cy + 2 - shift, 1, 4, "rgba(255,207,120,0.45)");
    }

    // Loaf body
    px(g, cx, cy + 7, 32, 10, fur);
    px(g, cx + 3, cy + 4, 26, 13, fur);
    // Tail
    if (mode === 2) {
      // Tail blown straight right at 80%
      px(g, cx + 31, cy + 8, 14, 3, fur);
      px(g, cx + 43, cy + 7, 5, 2, fur);
    } else {
      // Tail curled gently down shroud edge
      px(g, cx + 30, cy + 12, 5, 3, fur);
      px(g, cx + 33, cy + 14, 3, 8, fur);
      px(g, cx + 31, cy + 21, 3, 2, fur);
    }

    // Head
    const hx = cx + 4;
    const hy = mode === 2 ? cy + 2 : cy - 2;
    px(g, hx, hy, 14, 11, fur);

    if (mode === 2) {
      // Airplane ears flattened sideways!
      px(g, hx - 5, hy + 2, 6, 3, fur);
      px(g, hx + 13, hy + 2, 6, 3, fur);
      px(g, hx - 3, hy + 3, 2, 1, earIn);
      px(g, hx + 15, hy + 3, 2, 1, earIn);
      // Wide outraged golden eyes
      px(g, hx + 2, hy + 4, 3, 3, eye);
      px(g, hx + 9, hy + 4, 3, 3, eye);
      px(g, hx + 3, hy + 5, 1, 2, fur);
      px(g, hx + 10, hy + 5, 1, 2, fur);
    } else {
      // Upright ears
      px(g, hx + 1, hy - 4, 3, 4, fur);
      px(g, hx + 10, hy - 4, 3, 4, fur);
      px(g, hx + 2, hy - 2, 1, 2, earIn);
      px(g, hx + 11, hy - 2, 1, 2, earIn);
      if (mode === 0) {
        // Asleep eyes (- -)
        px(g, hx + 2, hy + 5, 3, 1, eye);
        px(g, hx + 9, hy + 5, 3, 1, eye);
      } else {
        // Contented squinting eyes
        px(g, hx + 2, hy + 4, 3, 2, eye);
        px(g, hx + 9, hy + 4, 3, 2, eye);
        px(g, hx + 3, hy + 4, 1, 2, fur);
        px(g, hx + 10, hy + 4, 1, 2, fur);
      }
    }
    px(g, hx + 6, hy + 7, 2, 1, nose);
    // Tucked paws
    px(g, cx + 6, cy + 16, 4, 2, "#242744");
    px(g, cx + 14, cy + 16, 4, 2, "#242744");
  }

  function render(tPulse = 0) {
    const g = ctx;
    g.drawImage(bg, 0, 0);

    const fan = FANS[fanIdx];
    const pl2 = PL2S[pl2Idx];
    const overStock = pl2.w > 150;
    const shake =
      overStock && tPulse > 0 ? Math.round(Math.sin(tPulse * 38) * 1.5) : 0;

    // --- GPU CARD BODY (x: 34..220, y: 50..104) ---
    // PCIe gold edge connector
    px(g, 56, 104, 86, 4, "#9a7432");
    for (let x = 58; x < 140; x += 4) px(g, x, 105, 2, 3, "#e9be69");

    // Rear I/O bracket
    px(g, 31, 46, 4, 62, "#627b96");
    px(g, 28, 46, 6, 3, "#8fa9c4");

    // Backplate top edge
    px(g, 35, 49, 185, 3, "#4c6c8f");
    // Main shroud
    px(g, 35, 52, 185, 52, "#1c2e45");
    px(g, 37, 54, 181, 48, "#243b57");
    // Diagonal Arc cyan accent stripe
    px(g, 37, 54, 181, 2, "#7ad9ea");
    px(g, 37, 100, 181, 2, "#152336");

    // Exposed copper heatpipes & fin stack on right end of card
    for (let y = 58; y <= 96; y += 3) {
      px(g, 184, y, 32, 1, "#3d5876");
    }
    const pipeCol =
      fanIdx === 0 ? "#ef8b52" : fanIdx === 3 ? "#b57b5c" : "#d9824f";
    px(g, 186, 63, 34, 4, pipeCol);
    px(g, 186, 75, 34, 5, pipeCol);
    px(g, 186, 88, 34, 4, pipeCol);
    px(g, 186, 63, 34, 1, "#f7b580");
    px(g, 186, 75, 34, 1, "#f7b580");

    // Twin fans
    drawFan(g, 84, 78, bladeAngle, fanIdx === 0);
    drawFan(g, 148, 78, bladeAngle + 0.5, fanIdx === 0);

    // Tiny PCODE 0x7D indicator on shroud
    px(g, 40, 59, 20, 9, "#0f1a29");
    drawText(g, fan.pct + "%", 42, 61, "#80dce9", 1);

    // Airflow visuals based on fan speed
    if (fanIdx === 0) {
      // Low-speed hunting stutter marks
      px(g, 60, 62, 3, 1, "#80dce9");
      px(g, 61, 60, 2, 1, "#80dce9");
      px(g, 170, 62, 3, 1, "#80dce9");
    } else if (fanIdx === 1) {
      // Gentle rising breeze
      for (const sx of [68, 100, 134, 166]) {
        px(g, sx, 43, 1, 4, "rgba(128,220,233,0.45)");
        px(g, sx + 1, 39, 1, 4, "rgba(128,220,233,0.3)");
      }
    } else if (fanIdx === 2) {
      // Brisk wind streaks
      for (let i = 0; i < 6; i++) {
        const sx = 54 + i * 24;
        px(g, sx, 30 + (i % 2) * 5, 11, 1, "#80dce9");
        px(g, sx + 5, 25 + (i % 3) * 4, 7, 1, "rgba(128,220,233,0.5)");
      }
    } else {
      // Full 100% gale streaks!
      for (let i = 0; i < 9; i++) {
        const sx = 46 + i * 19 + Math.round(tPulse * 14);
        const sy = 18 + (i % 4) * 9;
        px(g, (sx % 210) + 38, sy, 18, 1, "#9ceff8");
        px(g, ((sx + 8) % 210) + 38, sy + 2, 10, 1, "rgba(128,220,233,0.55)");
      }
    }

    // Loose bench sticky notes (calm at 30/55, tilted at 80, flying at 100!)
    if (fanIdx <= 1) {
      px(g, 200, 112, 14, 9, "#ffe08a");
      px(g, 202, 114, 9, 1, "#b78342");
      px(g, 202, 117, 7, 1, "#b78342");
    } else if (fanIdx === 2) {
      px(g, 204, 109, 14, 8, "#ffe08a");
      px(g, 215, 107, 4, 4, "#f4c869");
    } else {
      // Airborne papers!
      px(g, 196, 20, 12, 7, "#ffe08a");
      px(g, 198, 22, 7, 1, "#b78342");
      px(g, 224, 12, 10, 6, "#ffe08a");
      px(g, 174, 10, 8, 5, "#f4c869");
    }

    // Draw the cat
    drawCat(g, fanIdx, tPulse);

    // --- PL2 POWER PIPE & STUBBORN 150W FIRMWARE WALL (x: 220..352) ---
    // Pipe collar exiting card
    px(g, 220, 68, 5, 18, "#4b6a8d");
    // Glass feed tube (x: 225..272, y: 70..84)
    px(g, 225, 69, 47, 16, "#0d1624");
    px(g, 225, 68, 47, 1, "#5c7b9c");
    px(g, 225, 85, 47, 1, "#5c7b9c");

    // Power stream inside feed tube grows thicker with PL2 setting
    const streamH = [6, 9, 11, 14][pl2Idx];
    const streamY = 77 - Math.floor(streamH / 2);
    px(g, 225, streamY, 47, streamH, overStock ? "#ffae47" : "#ffcf78");
    px(g, 225, streamY + 1, 47, Math.max(2, streamH - 4), "#fff0be");

    // PL2 Register badge above feed tube (dutifully displays what you wrote!)
    px(g, 228, 34, 40, 22, "#132236");
    px(g, 228, 34, 40, 1, overStock ? "#ffcf78" : "#4b6a8d");
    px(g, 228, 55, 40, 1, "#4b6a8d");
    px(g, 228, 34, 1, 22, "#4b6a8d");
    px(g, 267, 34, 1, 22, "#4b6a8d");
    drawText(g, "PL2", 242, 37, "#9bb5cc", 1);
    drawText(g, pl2.w + "W", 240, 45, "#ffcf78", 1);
    // Connector stem from register to pipe
    px(g, 247, 56, 2, 12, "#4b6a8d");

    // Sparks bouncing off the immovable wall when PL2 > 150 W
    if (overStock) {
      const sp = [
        [269, 65],
        [265, 68],
        [268, 87],
        [263, 84],
        [270, 72],
      ];
      sp.slice(0, pl2Idx + 2).forEach(([sx, sy], i) => {
        px(
          g,
          sx - (i % 2),
          sy + (tPulse > 0 ? shake : 0),
          2,
          2,
          i % 2 ? "#fff2c2" : "#ff875c",
        );
      });
    }

    // THE IMMOVABLE 150 W FIRMWARE BRICK WALL (x: 272..308, y: 30..106)
    const wx = 272 + shake;
    px(g, wx, 30, 36, 76, "#5b2733");
    // Brick courses
    for (let by = 32; by < 104; by += 7) {
      px(g, wx + 1, by, 34, 5, "#7e3341");
      px(g, wx + 1, by, 34, 1, "#a44b57");
      const off = ((by - 32) / 7) % 2 ? 9 : 18;
      px(g, wx + off, by, 1, 5, "#421a24");
      if (off === 9) px(g, wx + 26, by, 1, 5, "#421a24");
    }
    // Iron rivets & rim
    px(g, wx, 30, 2, 76, "#91a6bd");
    px(g, wx + 34, 30, 2, 76, "#42556b");
    px(g, wx, 30, 36, 2, "#91a6bd");

    // Stamped steel plate "150W" in middle of wall
    px(g, wx + 4, 68, 28, 17, "#1b1423");
    px(g, wx + 5, 69, 26, 15, "#2b1d2e");
    drawText(g, "150W", wx + 10, 74, "#f49788", 1);

    // Tiny blinking red "pl2" throttle beacon on top of wall
    px(g, wx + 14, 24, 8, 6, "#462332");
    px(g, wx + 15, 25, 6, 4, "#ff6859");
    px(g, wx + 17, 26, 2, 2, "#ffe6de");

    // At 190 W, wall puts up a tiny pixel "NO" sticky note!
    if (pl2Idx === 3) {
      px(g, wx + 10, 42, 16, 11, "#ffe08a");
      drawText(g, "NO", wx + 14, 45, "#2c1726", 1);
    }

    // --- OUTPUT TUBE RIGHT OF WALL (ALWAYS STUCK AT 149.9W) ---
    px(g, 308, 72, 12, 10, "#0d1624");
    px(g, 308, 71, 12, 1, "#5c7b9c");
    px(g, 308, 82, 12, 1, "#5c7b9c");
    // Always the exact same narrow 6px trickle!
    px(g, 308, 74, 12, 6, "#ffcf78");
    px(g, 308, 76, 12, 2, "#fff0be");

    // Output meter box (x: 320..354, y: 50..102)
    px(g, 320, 50, 34, 52, "#132236");
    px(g, 320, 50, 34, 1, "#5c7b9c");
    px(g, 320, 101, 34, 1, "#2a3f59");
    px(g, 320, 50, 1, 52, "#5c7b9c");
    px(g, 353, 50, 1, 52, "#2a3f59");

    // Bar column inside meter (permanently capped at 149.9W height)
    px(g, 329, 58, 16, 26, "#0b1320");
    px(g, 331, 69, 12, 14, "#ffcf78");
    px(g, 331, 69, 12, 2, "#fff1c2");
    // Red cap line across meter
    px(g, 327, 67, 20, 1, "#ff6859");

    // Crisp 149.9W readout
    drawText(g, "149.9", 324, 88, "#f3efe2", 1);
    drawText(g, "W", 345, 88, "#ffcf78", 1);
  }

  function runPulse(spinPower) {
    cancelAnimationFrame(animFrame);
    if (reduce.matches) {
      bladeAngle += spinPower;
      render(0);
      return;
    }
    const start = performance.now();
    const startAngle = bladeAngle;
    const duration = 520;
    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      const ease = 1 - Math.pow(1 - t, 3);
      bladeAngle = startAngle + ease * spinPower;
      render(1 - t);
      if (t < 1) animFrame = requestAnimationFrame(step);
    }
    animFrame = requestAnimationFrame(step);
  }

  function syncButtons() {
    meter.textContent = `Fan ${FANS[fanIdx].pct}% · PL2 ${PL2S[pl2Idx].w} W → 149.9 W`;
    fanBtns.forEach((b, i) =>
      b.setAttribute("aria-pressed", String(i === fanIdx)),
    );
    pl2Btns.forEach((b, i) =>
      b.setAttribute("aria-pressed", String(i === pl2Idx)),
    );
  }

  function setFan(idx) {
    fanIdx = idx;
    syncButtons();
    statusEl.textContent = FANS[idx].note;
    runPulse([0.45, 2.2, 4.4, 7.5][idx]);
  }

  function setPl2(idx) {
    pl2Idx = idx;
    syncButtons();
    statusEl.textContent = PL2S[idx].note;
    runPulse(0.6);
  }

  fanBtns.forEach((btn, i) => btn.addEventListener("click", () => setFan(i)));
  pl2Btns.forEach((btn, i) => btn.addEventListener("click", () => setPl2(i)));

  canvas.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      canvas.click();
    }
  });
  // Direct canvas interaction: click cat, fans, or PL2 wall
  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 360;
    const y = ((e.clientY - rect.top) / rect.height) * 132;
    const onCat =
      (fanIdx === 3 && x < 34 && y > 76) ||
      (fanIdx < 3 && x >= 94 && x <= 152 && y >= 22 && y <= 52);

    if (onCat || e.detail === 0) {
      statusEl.textContent =
        fanIdx === 3
          ? "The cat glares from the far edge of the bench. Turn the fan down if you want forgiveness."
          : CAT_LINES[catClicks++ % CAT_LINES.length];
      runPulse(0.3);
    } else if (x >= 220) {
      setPl2((pl2Idx + 1) % PL2S.length);
    } else {
      setFan((fanIdx + 1) % FANS.length);
    }
  });

  syncButtons();
  render(0);
}
