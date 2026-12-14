function drawSkyline(c) {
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
  const night = "#080921",
    blue = "#48edff",
    pink = "#ff56bc";
  box(-margin, 0, w, h, "#100d34");
  for (let y = 0; y < h; y++)
    box(
      -margin,
      y,
      w,
      1,
      [
        "#100d32",
        "#191348",
        "#241852",
        "#342060",
        "#50236e",
        "#7f307e",
        "#b53883",
        "#f75291",
      ][Math.min(7, Math.floor(y / 10))],
    );
  for (let i = 0; i < 480; i++) {
    let x = rand(w) - margin,
      y = rand(75);
    box(x, y, 1, 1, ["#fe92dc", "#bfbaff", "#6e57b5"][rand(3)]);
    if (i % 21 == 0) {
      box(x - 2, y, 5, 1, "#8a76fa");
      box(x, y - 2, 1, 5, "#b392ee");
      box(x, y, 1, 1, "white");
    }
  }
  for (let y = -34; y <= 34; y++) {
    let r = Math.floor(Math.sqrt(34 * 34 - y * y));
    if (y < 3 || y % 5 !== 0)
      box(
        386 - r,
        y + 42,
        r * 2,
        1,
        [
          "#fff2af",
          "#ffda89",
          "#ffae74",
          "#ff846d",
          "#ff686a",
          "#ff4782",
          "#f13687",
        ][Math.floor((y + 34) / 10)],
      );
  }
  for (let j = 0; j < 3; j++) {
    for (let x = -margin; x < w - margin;) {
      let bw = 5 + rand(20),
        y = 56 + j * 14 + rand(24) - (x < 42 || x > 446 ? rand(34) : 0),
        col = ["#582766", "#291d52", night][j];
      box(x, y, bw, h, col);
      box(x + 1, y - 2, bw - 4, 3, col);
      if (rand(3) === 1) {
        let ant = rand(18) + 4;
        box(x + 3, y - ant, 1, ant, col);
        box(x + 3, y - ant, 1, 1, pink);
      }
      for (let i = 2; i < bw - 1; i += 3)
        for (let a = y + 2; a < h; a += 4)
          if (rand(3) == 0)
            box(x + i, a, 2, 2, [pink, blue, "#9f6ee6", "#f8ae85"][rand(4)]);
      x += bw + rand(4);
    }
  }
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
  // Cat curled around a roof antenna, backlit ears and coiled tail.
  box(328, 82, 103, 18, night);
  box(328, 82, 103, 2, "#504091");
  for (let x = 335; x < 425; x += 7)
    box(x, 89, 4, 3, rand(3) ? "#252352" : "#fc68ad");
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
    "#ffc281",
  );
  poly(silhouette, night);
  poly(
    [
      [354, 27],
      [365, 38],
      [355, 42],
    ],
    "#ac4384",
  );
  poly(
    [
      [397, 25],
      [387, 38],
      [396, 41],
    ],
    "#ac4384",
  );
  for (let x of [360, 380]) {
    box(x, 47, 11, 6, "#ffd36c");
    box(x + 2, 53, 7, 2, "#ffab51");
    box(x + 5, 47, 2, 6, night);
    box(x + 2, 47, 2, 2, "#fff");
  }
  box(373, 55, 5, 2, pink);
  box(375, 57, 1, 3, pink);
  for (let d of [-1, 1]) {
    line(375, 60, 375 + 3 * d, 62, "#c7aae0");
    line(375 + 3 * d, 62, 375 + 6 * d, 60, "#c7aae0");
    line(375 + 15 * d, 56, 375 + 32 * d, 53, "#c29ce4");
    line(375 + 14 * d, 59, 375 + 34 * d, 62, "#c29ce4");
    box(370 + 16 * d, 77, 12, 7, "#b3b3e9");
    box(372 + 16 * d, 75, 9, 4, "#ededff");
    for (let i = 0; i < 2; i++) box(373 + 16 * d + i * 4, 81, 1, 3, "#5e5896");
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
      box(
        x - Math.floor(i * 0.6),
        y + i,
        1,
        1,
        ["", "#732c9c", "#a23497", "#c83c99", "#762caa", "#4733a6", "#5b35a2"][
          i
        ],
      );
  for (let [x, y, t] of px) {
    let ink = [
      "#effffd",
      "#9efbff",
      "#54f2ff",
      "#32c6f5",
      "#277ace",
      "#dae2ff",
      "#b2a3fd",
      "#8d71ff",
      "#7852e5",
    ][Math.floor(t / sy)];
    if (t % 6 == 5 && t < 30) ink = "#2864c8";
    box(x, y, 1, 1, ink);
  }
}
