function pixels(root) {
  // Pixel primitives shared only at assembly time. Each page draws independently.
  const $ = (s) => root.querySelector(s),
    all = (s) => [...root.querySelectorAll(s)],
    canvas = $("canvas"),
    g = canvas.getContext("2d");
  const r = (x, y, w, h, c) => {
    g.fillStyle = c;
    g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };
  const line = (x, y, u, v, c, w = 1) => {
    let m = Math.max(Math.abs(u - x), Math.abs(v - y), 1);
    for (let i = 0; i <= m; i++)
      r(x + ((u - x) * i) / m, y + ((v - y) * i) / m, w, w, c);
  };
  const disk = (x, y, a, c) => {
    for (let j = -a; j <= a; j++) {
      let w = Math.round(Math.sqrt(a * a - j * j));
      r(x - w, y + j, 2 * w + 1, 1, c);
    }
  };
  const frame = (x, y, w, h, bg, color, t = 1) => {
    r(x, y, w, h, color);
    r(x + t, y + t, w - 2 * t, h - 2 * t, bg);
  };
  const stamp = (x, y, s, colors, z = 1) =>
    s.split("/").forEach((row, j) =>
      Array.from(row, (ch, i) => {
        if (colors[ch]) r(x + i * z, y + j * z, z, z, colors[ch]);
      }),
    );
  function sky(h, colors, seed = 31) {
    const rand = (m) => (
      (seed = (seed * 16807) % 2147483647),
      Math.floor((seed * m) / 2147483647)
    );
    colors.forEach((c, i) => {
      let y = Math.floor((h * i) / colors.length);
      r(0, y, 360, h - y, c);
      for (let j = 0; j < 50; j++) r(rand(360), y - rand(3), rand(12), 1, c);
    });
    for (let j = 0; j < 90; j++) {
      let x = rand(360),
        y = rand(h / 2);
      r(x, y, 1, 1, "#fcd8ad");
      if (j % 13 === 0) {
        r(x - 1, y, 3, 1, "#fff4bf");
        r(x, y - 1, 1, 3, "#fff4bf");
      }
    }
  }
  return { $, all, canvas, g, r, line, disk, frame, stamp, sky };
}
