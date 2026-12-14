function play(root) {
  const $ = (s) => root.querySelector(s);
  const art = $(".glass canvas"),
    ctx = art.getContext("2d");
  let g = ctx,
    seed = 811,
    count = 0,
    lights = 0,
    frame;
  const rand = (m) => (
    (seed = (seed * 16807) % 2147483647),
    Math.floor((seed * m) / 2147483647)
  );
  const r = (x, y, w, h, c) => {
    g.fillStyle = c;
    g.fillRect(Math.round(x), Math.round(y), w, h);
  };
  function d(x, y, a, c) {
    for (let k = -a; k <= a; k++) {
      let v = Math.round(Math.sqrt(a * a - k * k));
      r(x - v, y + k, v * 2 + 1, 1, c);
    }
  }
  function star(x, y, v, c) {
    r(x - v, y, v * 2 + 1, 1, c);
    r(x, y - v, 1, v * 2 + 1, c);
  }
  g = $(".letters").getContext("2d");
  const letters = [
    [0, 0, 15, 17, 17, 17, 15, 1, 1],
    [0, 0, 14, 17, 17, 17, 14],
    [0, 0, 30, 17, 17, 17, 17],
    [4, 0, 4, 4, 4, 4, 4],
    [6, 8, 30, 8, 8, 8, 8],
    [0, 0, 14, 17, 31, 16, 15],
    [0, 0, 23, 24, 16, 16, 16],
  ];
  letters.forEach((rows, k) =>
    rows.forEach((bits, y) => {
      for (let i = 0; i < 5; i++)
        if (bits & (16 >> i))
          r(
            k * 12 + i * 2 - (k > 3 ? 8 : k === 3 ? 4 : 0),
            y * 2,
            2,
            2,
            "#ffdfa3",
          );
    }),
  );
  g = $(".winter").getContext("2d");
  for (let j = 0; j < 12; j++)
    r(
      0,
      20 * j,
      360,
      20,
      "rgb(" + (12 + j) + " " + (24 + j * 2) + " " + (48 + j * 3) + ")",
    );
  for (let i = 0; i < 174; i++) {
    let x = rand(360),
      y = rand(230);
    if (x < 155 && y > 42 && y < 194) continue;
    star(x, y, i % 15 ? 0 : 1, i % 7 ? "#375476" : "#b4d2dd");
  }
  for (let x = 0; x < 360; x++) {
    let y = 225 - 9 * Math.cos(x / 33) - rand(10);
    r(x, y, 1, 60, "#183047");
    r(x, y + rand(9) + 4, 1, 50, "#0a192c");
  }
  g = ctx;
  const tree = document.createElement("canvas");
  tree.width = 188;
  tree.height = 180;
  const bulbs = [
    ["#ff565c", "#ffbd3f", "#55edef", "#ef84cc"],
    ["#ffd366", "#ffdb9f", "#ffe997"],
    ["#64e8f1", "#cddeff", "#9d91fa"],
  ];
  function drawTree() {
    g = tree.getContext("2d");
    g.clearRect(0, 0, 188, 180);
    seed = 999;
    const ice = "#ddefff",
      night = "#13263c",
      fir = "#0b3b41";
    d(94, 80, 76, "#08182a");
    d(94, 80, 74, "#6097b7");
    d(94, 80, 73, "#223f62");
    d(94, 80, 71, "#80c0d1");
    for (let y = -70; y <= 70; y++) {
      const v = Math.floor(Math.sqrt(70 * 70 - y * y));
      r(
        94 - v,
        80 + y,
        v * 2 + 1,
        1,
        [
          "#182d54",
          "#203f69",
          "#245780",
          "#356e94",
          "#4d90a9",
          "#77b3bc",
          "#b2d2d8",
          "#c5e3ec",
        ][Math.floor((y + 70) / 18)],
      );
    }
    for (let j = 0; j < 118; j++) {
      let x = rand(124) - 62,
        y = rand(102) - 69;
      if (x * x + y * y < 4250) star(x + 94, y + 80, j % 12 ? 0 : 1, ice);
    }
    d(130, 40, 9, "#ffedbf");
    d(126, 36, 8, "#285882");
    for (let i = 0; i < 2; i++)
      for (let x = 25; x <= 163; x++) {
        const h =
          78 + i * 17 + Math.sin(x / 10) * 9 + Math.cos(x / 7) * 6 + rand(3);
        let low = 80 + Math.floor(Math.sqrt(4900 - (94 - x) ** 2));
        if (low > h) r(x, h, 1, Math.floor(low - h), i ? "#2b6078" : "#477f97");
        if (low > h + 4 && !i) r(x, h, 1, 1 + rand(4), "#b9dce5");
      }
    for (let i = 0; i < 52; i++) {
      let x = 33 + rand(124),
        height = 10 + rand(25),
        y = 106 + rand(7);
      for (let j = 0; j < height; j++) {
        let v = Math.floor(j * 0.15);
        if ((x - 94) ** 2 + (y - j - 80) ** 2 < 3750)
          r(
            x - v,
            y - height + j,
            2 * v + 1,
            1,
            i < 26 ? "#367184" : "#184056",
          );
      }
    }
    for (let y = 103; y <= 150; y++) {
      let v = Math.floor(Math.sqrt(4900 - (y - 80) ** 2));
      r(94 - v, y, v * 2 + 1, 1, y < 111 ? "#a5c9d9" : ice);
    }
    for (let x = 44; x < 147; x++)
      r(x, 114 + Math.sin(x / 12) * 3, 1, 3, "#afcede");
    r(91, 98, 6, 24, "#603746");
    for (let level = 5; level >= 0; level--) {
      const y = 32 + level * 11,
        wide = 10 + level * 6,
        deep = 21 + level * 2;
      for (let x = -wide; x <= wide; x++) {
        let top = Math.floor(y + (Math.abs(x) * deep * 0.73) / wide + rand(3)),
          h = Math.floor(
            y + deep - Math.abs(x) * 0.11 + Math.cos(x / 3) * 2 + rand(4) - top,
          );
        r(94 + x, top, 1, h, night);
        r(94 + x, top, 1, (h * 0.74) | 0, fir);
        r(94 + x, top, 1, Math.floor(h * 0.5), "#126257");
        r(94 + x, top, 1, rand(5) + 3, "#85b8c0");
        r(94 + x, top - 1, 1, 2 + rand(3), ice);
      }
      const arc = (x) =>
        y + deep * 0.55 + 4 * Math.sin(x / 10 + level) + Math.abs(x) * 0.2;
      for (let x = -wide + 4; x < wide - 3; x++)
        r(x + 94, arc(x), 1, 1, "#dca249");
      for (let x = -wide + 6; x < wide - 4; x += 9 + rand(5)) {
        let t = arc(x),
          c = bulbs[lights][rand(bulbs[lights].length)];
        d(x + 94, t, 3, "#243538");
        d(x + 94, t, 2, c);
        r(x + 93, t - 1, 2, 1, "#fffaea");
      }
    }
    for (let i = -6; i <= 6; i++) {
      let w = (1 + (6 - Math.abs(i)) ** 2 / 12) | 0;
      r(94 - w, 31 + i, 2 * w + 1, 1, "#ffb739");
    }
    star(94, 31, 4, "#fff3bd");
    for (let [x, y] of [
      [53, 115],
      [117, 124],
      [94, 127],
    ]) {
      d(x, y, 8, "#edf9ff");
    }
    if (count) {
      const x = 94,
        y = 119;
      d(x, y, 11, "#18152a");
      for (let i = 0; i < 9; i++) {
        r(x - 10, y - 15 + i, i + 1, 1, "#18152a");
        r(x + 10 - i, y - 15 + i, i + 1, 1, "#18152a");
      }
      for (let s of [-1, 1]) {
        d(x + s * 5, y, 2, "#ffd77b");
        r(x + s * 5, y - 2, 1, 5, night);
        d(x + s * 7, 129, 3, night);
      }
      r(x - 1, y + 3, 3, 1, "#ff8d89");
      if (count > 1) {
        r(81, 109, 26, 4, "#ff7066");
        r(85, 105, 15, 4, "#d94d51");
        r(91, 101, 11, 4, "#ff7066");
        d(102, 100, 3, "#fff2d7");
      }
    } else {
      d(94, 130, 11, "#aecada");
      d(94, 132, 11, "#f7fbff");
    }
    for (let i = 0; i < 52; i++) {
      let a = 3.31 + i * 0.023;
      r(
        94 + 66 * Math.cos(a),
        80 + 66 * Math.sin(a),
        i < 25 ? 2 : 3,
        2,
        "#c8e9ef",
      );
    }
    for (let i = 0; i < 18; i++) {
      let a = 5.9 + i * 0.026;
      r(94 + 65 * Math.cos(a), 80 + 65 * Math.sin(a), 2, 1, "#a4cedd");
    }
    star(45, 35, 4, "#fff8e1");
    star(154, 111, 3, ice);
    for (const [y, w, h, c] of [
      [137, 49, 3, "#321e31"],
      [140, 53, 3, "#e7a064"],
      [143, 55, 4, "#794051"],
      [147, 51, 12, "#482a3b"],
      [149, 49, 7, "#884857"],
      [159, 55, 3, "#bc6a53"],
      [162, 58, 5, "#4a283b"],
      [167, 56, 3, "#221d31"],
    ])
      r(94 - w, y, w * 2, h, c);
    r(80, 146, 28, 14, "#ffcb7e");
    r(82, 148, 24, 10, "#ba6950");
    star(94, 153, 4, "#ffeabb");
    r(85, 152, 2, 2, "#6f373b");
    r(101, 152, 2, 2, "#6f373b");
    g = ctx;
    g.clearRect(0, 0, 188, 180);
    g.drawImage(tree, 0, 0);
  }
  drawTree();
  const reduce = matchMedia("(prefers-reduced-motion:reduce)");
  let origin = null;
  $(".glass").onpointerdown = (e) => {
    origin = [e.clientX, e.clientY];
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  $(".glass").onpointercancel = () => (origin = null);
  $(".glass").onclick = (e) => {
    if (
      e.detail &&
      origin &&
      Math.abs(e.clientX - origin[0]) > 26 &&
      Math.abs(e.clientY - origin[1]) < Math.abs(e.clientX - origin[0])
    ) {
      origin = null;
      $(".tug").click();
      return;
    }
    origin = null;
    lights = (lights + 1) % 3;
    drawTree();
    $(".gstatus").textContent = [
      "Christmas lights. All of them.",
      "Warm white. Very tasteful.",
      "Ice blue. The cat has opinions.",
    ][lights];
  };
  $(".tug").onclick = () => {
    count = (count % 3) + 1;
    cancelAnimationFrame(frame);
    drawTree();
    $(".gstatus").textContent = [
      "Oh. You woke the cat.",
      "It found a hat.",
      "You’re on the naughty list.",
    ][count - 1];
    if (reduce.matches) return;
    const flakes = Array.from({ length: 180 }, () => [
      rand(136) - 68,
      rand(124),
      rand(60) / 10,
    ]);
    const start = performance.now();
    function snow(now) {
      const t = Math.min(1, (now - start) / 1300);
      g.clearRect(0, 0, 188, 180);
      g.drawImage(tree, 0, 0);
      for (let [x, y, k] of flakes) {
        const xx = x + 8 * Math.sin(k + t * 6),
          yy = ((y + t * 84 + k * 4) % 124) - 66;
        if (xx * xx + yy * yy < 4520 && k > t * t * 6)
          r(94 + xx, 80 + yy, k > 5 ? 2 : 1, 1, "#ffffff");
      }
      if (t < 1) frame = requestAnimationFrame(snow);
    }
    frame = requestAnimationFrame(snow);
    art.animate?.(
      [
        { transform: "scale(.92) rotate(-5deg)" },
        { transform: "scale(.935) rotate(4deg)" },
        { transform: "scale(.965) rotate(-2deg)" },
        { transform: "none" },
      ],
      { duration: 350 },
    );
  };
}
