// One city, four paint boxes. sky, moon, ink and shade run from top to bottom.
const SKIES = {
  public: {
    sky: [
      "#100d32",
      "#191348",
      "#241852",
      "#342060",
      "#50236e",
      "#7f307e",
      "#b53883",
      "#f75291",
    ],
    star: ["#fe92dc", "#bfbaff", "#6e57b5"],
    glint: ["#8a76fa", "#b392ee"],
    moon: [
      "#fff2af",
      "#ffda89",
      "#ffae74",
      "#ff846d",
      "#ff686a",
      "#ff4782",
      "#f13687",
    ],
    far: ["#582766", "#291d52", "#080921"],
    lit: ["#ff56bc", "#48edff", "#9f6ee6", "#f8ae85"],
    roof: ["#504091", "#252352", "#fc68ad"],
    rim: "#ffc281",
    ear: "#ac4384",
    eye: ["#ffd36c", "#ffab51"],
    whisker: ["#c7aae0", "#c29ce4"],
    paw: ["#b3b3e9", "#ededff", "#5e5896"],
    ink: [
      "#effffd",
      "#9efbff",
      "#54f2ff",
      "#32c6f5",
      "#277ace",
      "#dae2ff",
      "#b2a3fd",
      "#8d71ff",
      "#7852e5",
    ],
    scan: "#2864c8",
    shade: ["#5b35a2", "#4733a6", "#762caa", "#c83c99", "#a23497", "#732c9c"],
  },
  blood: {
    sky: [
      "#070203",
      "#10050a",
      "#1c070d",
      "#2c0912",
      "#430c18",
      "#631020",
      "#8f142a",
      "#c81a36",
    ],
    star: ["#ff7584", "#93aec4", "#5a1c28"],
    glint: ["#93aec4", "#93aec4"],
    moon: [
      "#edece7",
      "#f3c9c6",
      "#f09a9c",
      "#ee6673",
      "#ec3a50",
      "#dc1f3a",
      "#b0152c",
    ],
    far: ["#3a0d18", "#1c0a0f", "#0a0a0a"],
    lit: ["#dc1f3a", "#ff2844", "#e3ab55", "#7d1226"],
    roof: ["#3a0d18", "#1c0a0f", "#dc1f3a"],
    rim: "#f09a9c",
    ear: "#8f142a",
    eye: ["#ff2844", "#ff2844"],
    whisker: ["#93aec4", "#93aec4"],
    paw: ["#93aec4", "#ffffff", "#33505f"],
    ink: [
      "#ffffff",
      "#edece7",
      "#cfd6dc",
      "#93a0ab",
      "#6d7780",
      "#f3c9c6",
      "#ff7584",
      "#ff2844",
      "#dc1f3a",
    ],
    shade: ["#7d1226", "#7d1226", "#6a0f20", "#520c19", "#3a0912", "#26060c"],
  },
  lab: {
    sky: [
      "#030d10",
      "#061a1f",
      "#0a2a30",
      "#0e3c43",
      "#145158",
      "#1c6a6c",
      "#2a8a82",
      "#58c4a4",
    ],
    star: ["#b9ffe6", "#8fc7ff", "#2f7a7c"],
    glint: ["#8fc7ff", "#8fc7ff"],
    moon: [
      "#f4fff6",
      "#d8ffe9",
      "#aef7d5",
      "#86e8c4",
      "#68d3b8",
      "#4db8a9",
      "#3a9c98",
    ],
    far: ["#154a50", "#0a2c33", "#04100f"],
    lit: ["#6ff0c8", "#8fc7ff", "#f4e6a0", "#2a8a82"],
    roof: ["#154a50", "#0a2c33", "#6ff0c8"],
    rim: "#aef7d5",
    ear: "#2a8a82",
    eye: ["#6ff0c8", "#6ff0c8"],
    whisker: ["#8fc7ff", "#8fc7ff"],
    paw: ["#8fc7ff", "#ffffff", "#2f6a9a"],
    ink: [
      "#ffffff",
      "#dcfff2",
      "#a4f7d9",
      "#6ff0c8",
      "#2fa88f",
      "#e2f1ff",
      "#a9d5ff",
      "#79b4f0",
      "#4a86c8",
    ],
    shade: ["#2f6a9a", "#24557f", "#1c4a66", "#1a5a5c", "#154a50", "#0f363c"],
  },
  games: {
    sky: [
      "#170627",
      "#250a3c",
      "#380e55",
      "#521470",
      "#741b84",
      "#a0288d",
      "#d5468a",
      "#ff9464",
    ],
    star: ["#ffc466", "#ff8ad0", "#7a3aa0"],
    glint: ["#ff8ad0", "#ff8ad0"],
    moon: [
      "#fffbd0",
      "#fff09a",
      "#ffe070",
      "#ffc858",
      "#ffac50",
      "#ff8a54",
      "#ff6a64",
    ],
    far: ["#5c1c78", "#33104c", "#140720"],
    lit: ["#ffc466", "#ff8ad0", "#6ff0ff", "#c9a2ff"],
    roof: ["#5c1c78", "#33104c", "#ffc466"],
    rim: "#ffe070",
    ear: "#d5468a",
    eye: ["#ffe58a", "#ffe58a"],
    whisker: ["#ff8ad0", "#ff8ad0"],
    paw: ["#ff8ad0", "#ffffff", "#8a2a9a"],
    ink: [
      "#fffce0",
      "#fff09a",
      "#ffd34e",
      "#ffac3c",
      "#e0672a",
      "#ffe0ee",
      "#ff9fd4",
      "#ff66b8",
      "#e23a98",
    ],
    shade: ["#8a2a9a", "#7a2490", "#621a80", "#521470", "#3f0f5c", "#2c0a42"],
  },
};
function drawSkyline(c, wing) {
  const paint = SKIES[wing];
  // Extra skyline on the sides lets short, wide windows crop the city
  // without stretching the cat or the letters.
  const w = 1200,
    h = 100,
    margin = (w - 480) / 2;
  c.width = w;
  c.height = h;
  const g = c.getContext("2d");
  g.translate(margin, 0);
  let seed = 977;
  const rand = (n) =>
    Math.floor(((seed = (seed * 16807) % 2147483647) / 2147483647) * n);
  function box(x, y, a, b, color) {
    g.fillStyle = color;
    g.fillRect(Math.round(x), Math.round(y), a, b);
  }
  function line(x, y, u, v, col, t = 1) {
    let n = Math.max(Math.abs(x - u), Math.abs(y - v), 1);
    for (let i = 0; i <= n; i++)
      box(x + (i * (u - x)) / n, y + (i * (v - y)) / n, t, t, col);
  }
  function poly(points, col) {
    for (let y = 0; y < h; y++) {
      let xs = [];
      for (let i = 0; i < points.length; i++) {
        const [x1, y1] = points[i],
          [x2, y2] = points[(i + 1) % points.length];
        if ((y1 <= y && y2 > y) || (y2 <= y && y1 > y))
          xs.push(Math.round(x1 + ((x2 - x1) * (y - y1)) / (y2 - y1)));
      }
      xs.sort((a, b) => a - b);
      for (let k = 0; k < xs.length; k += 2)
        box(xs[k], y, xs[k + 1] - xs[k], 1, col);
    }
  }
  const night = paint.far[2],
    pink = paint.lit[0];
  for (let y = 0; y < h; y++)
    box(-margin, y, w, 1, paint.sky[Math.min(7, Math.floor(y / 10))]);
  for (let i = 0; i < 480; i++) {
    let x = rand(w) - margin,
      y = rand(75);
    box(x, y, 1, 1, paint.star[rand(3)]);
    if (i % 21 == 0) {
      box(x - 2, y, 5, 1, paint.glint[0]);
      box(x, y - 2, 1, 5, paint.glint[1]);
      box(x, y, 1, 1, "white");
    }
  }
  for (let y = -34; y <= 34; y++) {
    let r = Math.floor(Math.sqrt(34 * 34 - y * y));
    if (y < 3 || y % 5 !== 0)
      box(386 - r, y + 42, r * 2, 1, paint.moon[Math.floor((y + 34) / 10)]);
  }
  for (let j = 0; j < 3; j++) {
    for (let x = -margin; x < w - margin;) {
      let bw = 5 + rand(20),
        y = 56 + j * 14 + rand(24) - (x < 42 || x > 446 ? rand(34) : 0),
        col = paint.far[j];
      box(x, y, bw, h, col);
      box(x + 1, y - 2, bw - 4, 3, col);
      if (rand(3) === 1) {
        let ant = rand(18) + 4;
        box(x + 3, y - ant, 1, ant, col);
        box(x + 3, y - ant, 1, 1, pink);
      }
      for (let i = 2; i < bw - 1; i += 3)
        for (let a = y + 2; a < h; a += 4)
          if (rand(3) == 0) box(x + i, a, 2, 2, paint.lit[rand(4)]);
      x += bw + rand(4);
    }
  }
  if (wing === "blood") hangBlade();
  else stringWires();
  // Cat curled around a roof antenna, backlit ears and coiled tail.
  box(328, 82, 103, 18, night);
  box(328, 82, 103, 2, paint.roof[0]);
  for (let x = 335; x < 425; x += 7)
    box(x, 89, 4, 3, rand(3) ? paint.roof[1] : paint.roof[2]);
  const silhouette = [
    [341, 82],
    [344, 70],
    [352, 63],
    [354, 49],
    [351, 21],
    [366, 34],
    [384, 34],
    [401, 17],
    [399, 49],
    [396, 60],
    [407, 69],
    [410, 82],
  ];
  poly(
    silhouette.map(([x, y]) => [x + 1, y - 2]),
    paint.rim,
  );
  poly(silhouette, night);
  poly(
    [
      [354, 27],
      [365, 38],
      [355, 42],
    ],
    paint.ear,
  );
  poly(
    [
      [397, 25],
      [387, 38],
      [396, 41],
    ],
    paint.ear,
  );
  for (let x of [360, 380]) {
    box(x, 47, 11, 6, paint.eye[0]);
    box(x + 2, 53, 7, 2, paint.eye[1]);
    box(x + 5, 47, 2, 6, night);
    box(x + 2, 47, 2, 2, "#fff");
  }
  box(373, 55, 5, 2, pink);
  box(375, 57, 1, 3, pink);
  for (let d of [-1, 1]) {
    line(375, 60, 375 + 3 * d, 62, paint.whisker[0]);
    line(375 + 3 * d, 62, 375 + 6 * d, 60, paint.whisker[0]);
    line(375 + 15 * d, 56, 375 + 32 * d, 53, paint.whisker[1]);
    line(375 + 14 * d, 59, 375 + 34 * d, 62, paint.whisker[1]);
    box(370 + 16 * d, 77, 12, 7, paint.paw[0]);
    box(372 + 16 * d, 75, 9, 4, paint.paw[1]);
    for (let i = 0; i < 2; i++)
      box(373 + 16 * d + i * 4, 81, 1, 3, paint.paw[2]);
  }
  for (let i = 0; i < 60; i++) {
    let a = i / 15;
    box(409 + 13 * Math.cos(a - 1.6), 64 - 14 * Math.sin(a - 1.6), 6, 6, night);
  }
  const glyphs = [
    [
      "0011111100",
      "0111111110",
      "1110000111",
      "1110000111",
      "1110000111",
      "1110011111",
      "1110001110",
      "0111111111",
      "0011110011",
    ],
    [
      "000000",
      "000000",
      "000000",
      "111111",
      "111111",
      "000000",
      "000000",
      "000000",
      "000000",
    ],
    [
      "11100000111",
      "11110001111",
      "11111011111",
      "11111111111",
      "11101110111",
      "11100100111",
      "11100000111",
      "11100000111",
      "11100000111",
    ],
    [
      "0001111000",
      "0011111100",
      "0111001110",
      "1110000111",
      "1111111111",
      "1111111111",
      "1110000111",
      "1110000111",
      "1110000111",
    ],
    [
      "1111111111",
      "1111111111",
      "0001111000",
      "0001111000",
      "0001111000",
      "0001111000",
      "0001111000",
      "0001111000",
      "0001111000",
    ],
  ];
  const px = [],
    sx = 5,
    sy = 6;
  let ox = 55;
  for (let rows of glyphs) {
    for (let y = 0; y < 9 * sy; y++)
      for (let x = 0; x < rows[0].length * sx; x++)
        if (rows[Math.floor(y / sy)][Math.floor(x / sx)] === "1")
          px.push([ox + x + Math.floor((54 - y) * 0.23), 20 + y, y]);
    ox += (rows[0].length + 1) * sx;
  }
  for (let [x, y] of px) box(x - 4, y - 2, 6, 11, night);
  for (let i = 6; i > 0; i--)
    for (let [x, y] of px)
      box(x - Math.floor(i * 0.6), y + i, 1, 1, paint.shade[6 - i]);
  for (let [x, y, t] of px) {
    let ink = paint.ink[Math.floor(t / sy)];
    if (paint.scan && t % 6 == 5 && t < 30) ink = paint.scan;
    box(x, y, 1, 1, ink);
  }
  /// Two posts, a beam and a blade with a red edge.
  function hangBlade() {
    box(1, 10, 49, 6, night);
    for (const x of [4, 43]) box(x, 14, 4, 86, night);
    for (let i = 0; i < 31; i++) {
      const drop = 13 + Math.floor(i * 0.5);
      box(10 + i, 18, 1, drop, i > 22 ? "#dc1f3a" : "#6d7780");
      box(10 + i, 18 + drop, 1, 1, "#edece7");
    }
    box(1, 84, 49, 5, night);
  }
  function stringWires() {
    for (let x = -margin; x < w - margin; x += 2) {
      let y = 8 + Math.sin((x - 12) / 75) * 10;
      box(x, y, 2, 1, night);
    }
    for (let x of [18, 451]) {
      box(x, 5, 3, 95, night);
      box(x - 9, 12, 22, 2, night);
      box(x - 6, 9, 2, 3, night);
      box(x + 7, 9, 2, 3, night);
      box(x - 6, 20, 15, 2, night);
    }
    for (let x = 0; x < 100; x++) {
      let y = 12 + Math.sin((x / 100) * Math.PI) * 14;
      box(21 + x, y, 1, 1, night);
      box(352 + x, y - 1, 1, 1, night);
    }
  }
}
/// Change the city a few tiles at a time.
function dissolveSkyline(canvas, wing) {
  const next = document.createElement("canvas");
  drawSkyline(next, wing);
  canvas.dataset.wing = wing;
  const g = canvas.getContext("2d");
  g.setTransform(1, 0, 0, 1, 0, 0);
  if (calm.matches) return g.drawImage(next, 0, 0);
  const tiles = [];
  for (let x = 0; x < 1200; x += 20)
    for (let y = 0; y < 100; y += 10) tiles.push([x, y]);
  for (let i = tiles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
  }
  requestAnimationFrame(function step() {
    if (canvas.dataset.wing !== wing) return;
    for (const [x, y] of tiles.splice(0, 40))
      g.drawImage(next, x, y, 20, 10, x, y, 20, 10);
    if (tiles.length) requestAnimationFrame(step);
  });
}
