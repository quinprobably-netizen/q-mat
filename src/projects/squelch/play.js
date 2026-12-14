function play(root) {
  const $ = (s) => root.querySelector(s);
  const cv = $("canvas"),
    paint = cv.getContext("2d"),
    bg = document.createElement("canvas");
  bg.width = 360;
  bg.height = 138;
  let g = bg.getContext("2d"),
    seed = 982,
    frame;
  const rand = (m) => (
    (seed = (seed * 16807) % 2147483647),
    Math.floor((seed * m) / 2147483647)
  );
  const r = (x, y, w, h, c) => {
    g.fillStyle = c;
    g.fillRect(Math.round(x), Math.round(y), w, h);
  };
  function dot(x, y, a, c) {
    for (let k = -a; k <= a; k++) {
      let v = Math.round(Math.sqrt(a * a - k * k));
      r(x - v, y + k, 2 * v + 1, 1, c);
    }
  }
  const ink = "#16132c",
    rose = "#ee7c68",
    gold = "#ffdc93",
    cyan = "#68e8d6",
    violet = "#573655";
  const stops = [45, 135, 225, 315];
  [
    "#282353",
    "#44306f",
    "#6d427e",
    "#ab587b",
    "#e57a77",
    "#ffab78",
    "#fdd38c",
  ].forEach((c, i) => {
    r(0, i * 9, 360, 10, c);
    for (let k = 0; k < 60; k++)
      r(rand(360), i * 9 - rand(3), rand(11) + 2, 1, c);
  });
  for (let i = 0; i < 50; i++) r(rand(360), rand(24), 1, 1, gold);
  dot(276, 38, 23, "#ffda90");
  for (let j = 0; j < 5; j++) r(250, 39 + j * 4, 52, 1, "#e08072");
  for (let [x, y] of [
    [4, 19],
    [59, 36],
    [167, 18],
    [288, 27],
  ]) {
    for (let k = 0; k < 16; k++)
      r(x + rand(48), y - rand(5), rand(19) + 4, 2, "#8f4776");
    r(x + 7, y + 1, 56, 1, rose);
  }
  for (let z = 0; z < 3; z++)
    for (let x = -4; x < 360;) {
      let w = rand(17) + 9,
        y = 31 + z * 13 + rand(26),
        c = ["#874770", "#49315d", "#29203f"][z];
      r(x, y, w, 95, c);
      r(x + 3, y - 3, 4, 3, c);
      if (rand(4) == 0) {
        r(x + 3, y - 12, 1, 12, c);
        r(x + 3, y - 12, 1, 1, rose);
      }
      for (let k = x + 2; k < x + w - 2; k += 4)
        for (let h = y + 3; h < 135; h += 5)
          if (rand(3) == 0) r(k, h, 2, 2, [gold, rose, "#c25e77"][rand(3)]);
      x += w + rand(5);
    }
  for (let x of [12, 92, 178, 268, 348]) {
    r(x, 9, 2, 74, ink);
    r(x - 5, 13, 14, 2, ink);
    r(x - 3, 11, 2, 3, ink);
    for (let k = 0; k < 86; k++)
      r(x + k, 15 + 8 * Math.sin((k / 86) * Math.PI), 1, 1, ink);
  }
  r(0, 81, 360, 57, ink);
  for (let j = 0; j < 250; j++)
    r(rand(360), 90 + rand(50), rand(9) + 1, 2, "#241d36");
  for (let x = 0; x < 360; x += 6) r(x, 82, 3, 4, "#81505f");
  r(0, 81, 360, 1, gold);
  r(0, 85, 360, 1, "#cd6f60");
  for (let x of stops) {
    r(x - 3, 86, 6, 35, "#693950");
    r(x - 1, 86, 2, 35, "#e6926a");
    r(x - 18, 111, 36, 3, "#492944");
    r(x - 15, 114, 30, 2, "#32223b");
    r(x - 13, 55, 2, 24, ink);
    r(x - 16, 52, 8, 14, ink);
    dot(x - 12, 56, 2, rose);
    dot(x - 12, 62, 2, "#394257");
  }
  r(0, 119, 360, 1, "#623552");
  r(0, 123, 360, 3, "#422740");
  for (let x of stops) {
    dot(x, 121, 5, ink);
    dot(x, 121, 3, gold);
  }
  // Four skyline landmarks above the stops.
  r(127, 43, 16, 8, ink);
  for (let j = 0; j < 3; j++)
    for (let a = -0.91; a < 0.91; a += 0.04)
      r(
        134 + (6 + j * 5) * Math.sin(a),
        42 - (6 + j * 5) * Math.cos(a),
        2,
        2,
        cyan,
      );
  dot(135, 42, 2, cyan);
  r(215, 36, 20, 15, ink);
  r(219, 31, 12, 21, ink);
  r(222, 26, 6, 10, ink);
  for (let k = 0; k < 3; k++) r(219, 38 + 4 * k, 12, 1, rose);
  dot(315, 38, 13, ink);
  dot(315, 38, 11, "#4584ae");
  for (let a = 0; a < 6.3; a += 0.03)
    r(315 + 5 * Math.sin(a), 38 + 11 * Math.cos(a), 1, 1, cyan);
  r(304, 38, 23, 1, cyan);
  r(306, 33, 19, 1, cyan);
  r(306, 43, 19, 1, cyan);
  g = paint;
  const labels = [...root.querySelectorAll(".stations span")];
  function draw(x, drop, ad) {
    g.drawImage(bg, 0, 0);
    const stop = Math.min(3, Math.floor((x - 45) / 90));
    labels.forEach((s, i) => s.classList.toggle("here", i === stop));
    r(45, 120, x - 45, 3, cyan);
    for (let sx of stops)
      if (sx <= x) {
        dot(sx, 121, 3, cyan);
        dot(sx - 12, 56, 2, "#422744");
        dot(sx - 12, 62, 2, cyan);
      }
    if (drop) {
      r(207, 81, 36, 9, "#060c1b");
      r(205, 82, 2, 50, rose);
      r(243, 82, 2, 50, rose);
      r(207, 109, 36, 29, "#060c1b");
    }
    g.save();
    g.translate(Math.round(x), 0);
    if (drop) {
      g.beginPath();
      g.rect(-21, 0, 42, 91);
      g.rect(-21, 110, 42, 29);
      g.clip();
    }
    g.translate(0, Math.round(drop));
    for (let x of [-11, 10]) {
      dot(x, 77, 4, ink);
      dot(x, 77, 2, "#bb8376");
    }
    r(-18, 58, 36, 18, ink);
    r(-15, 55, 28, 21, ink);
    r(-16, 59, 32, 14, ad ? rose : "#fdb553");
    r(-13, 57, 25, 7, gold);
    r(-12, 58, 22, 9, "#33264e");
    r(-16, 68, 32, 2, "#ac4e52");
    r(12, 60, 3, 5, "#523751");
    r(12, 68, 4, 3, "#fff2b4");
    r(-16, 72, 32, 2, "#8a4951");
    if (!ad) {
      for (let i = 0; i < 7; i++) {
        r(-9, 49 + i, i + 1, 1, ink);
        r(7 - i, 49 + i, i + 1, 1, ink);
      }
      r(-9, 55, 17, 10, ink);
      for (let sx of [-5, 3]) r(sx, 57, 3, 4, gold);
      r(-2, 62, 3, 1, rose);
      r(-7, 64, 4, 3, "#71516a");
      r(2, 64, 4, 3, "#71516a");
    } else {
      dot(-1, 56, 9, ink);
      dot(-1, 56, 6, "#fff5d4");
      dot(1, 56, 4, rose);
      dot(1, 56, 2, ink);
    }
    g.restore();
    if (drop > 30) {
      r(214, 114, 23, 3, rose);
      r(214, 125, 23, 3, rose);
      r(224, 113, 3, 17, rose);
    }
  }
  draw(45, 0, false);
  function send(ad) {
    cancelAnimationFrame(frame);
    const t0 = performance.now(),
      duration = ad ? 1350 : 1500;
    $(".narrate").textContent = ad
      ? "A tracker would also like to see the cat."
      : "Looking up the address of a very important cat GIF…";
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function ride(now) {
      const t = reduce ? 1 : Math.min(1, (now - t0) / duration),
        u = ad ? Math.min(1, t * 1.35) : t;
      const x = 45 + (ad ? 180 : 270) * u;
      draw(x, ad && u === 1 ? Math.pow((t * 1.35 - 1) / 0.35, 2) * 108 : 0, ad);
      if (t < 1) frame = requestAnimationFrame(ride);
      else
        $(".narrate").textContent = ad
          ? "Pi-hole blocked the tracker’s lookup. There’s a reason we put a hole under the station."
          : "The lookup made it to the web. The cat is now available in your area.";
    }
    frame = requestAnimationFrame(ride);
  }
  $(".send-cat").onclick = () => send(false);
  $(".send-ad").onclick = () => send(true);
}
