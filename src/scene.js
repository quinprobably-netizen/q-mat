const n = "#111127",
  dark = "#201932",
  w = "#ffe5a4",
  pink = "#ee826d",
  blue = "#67dbe7",
  lit = "#ffc36e",
  wood = "#854354";
function b(x, y, a, h, c) {
  g.fillStyle = c;
  g.fillRect(Math.round(x), Math.round(y), a, h);
}
function line(x, y, x2, y2, c, t = 1) {
  let steps = Math.ceil(Math.max(Math.abs(x - x2), Math.abs(y - y2), 1));
  for (let k = 0; k <= steps; k++)
    b(x + ((x2 - x) * k) / steps, y + ((y2 - y) * k) / steps, t, t, c);
}
function disk(x, y, r, c) {
  for (let k = -r; k <= r; k++) {
    let l = Math.round(Math.sqrt(r * r - k * k));
    b(x - l, y + k, l * 2 + 1, 1, c);
  }
}
function draw(active, topic) {
  let seed = 4086;
  function rand(m) {
    seed = (seed * 16807) % 2147483647;
    return Math.floor((seed * m) / 2147483647);
  }
  const sky = [
    "#182047",
    "#232959",
    "#363771",
    "#514180",
    "#70508f",
    "#945990",
    "#b9658c",
    "#db7482",
    "#f58f7c",
    "#ffad76",
    "#ffd18f",
  ];
  sky.forEach((c, i) => {
    b(0, i * 8, 360, 8, c);
    if (i > 0)
      for (let p = 0; p < 85; p++)
        b(rand(360), i * 8 - rand(3), rand(7) + 1, 1, c);
  });
  for (let i = 0; i < 106; i++) {
    let x = rand(360),
      y = rand(50);
    b(x, y, 1, 1, i % 2 ? w : "#9993d4");
    if (i % 17 == 0) {
      b(x - 1, y, 3, 1, w);
      b(x, y - 1, 1, 3, w);
    }
  }
  disk(240, 32, 15, "#fff3c1");
  disk(246, 27, 13, "#554380");
  for (let [x, y] of [
    [16, 38],
    [175, 49],
    [240, 61],
    [89, 58],
    [292, 26],
  ]) {
    for (let i = 0; i < 26; i++) {
      let d = rand(52);
      b(
        x + d,
        y - rand(1 + Math.floor(7 * Math.sin((d / 52) * 3.14))),
        rand(21) + 4,
        2,
        "#985386",
      );
    }
    b(x - 8, y + 2, 68, 1, "#ffae82");
    b(x + 21, y + 5, 37, 1, "#f38a80");
  }
  for (let i = 0; i < 360; i++) {
    let y = Math.round(
      75 + 9 * Math.sin(i / 20) + 3 * Math.cos(i / 8) + rand(3),
    );
    b(i, y, 1, 70, "#7a4a7c");
    y = Math.round(86 + 8 * Math.cos(i / 25) + rand(5));
    b(i, y, 1, 64, "#4a3969");
  }
  for (let h = 0; h < 2; h++)
    for (let x = 0; x < 360;) {
      let y = rand(30) + 68 + h * 16,
        l = 9 + rand(19),
        c = h ? "#252446" : "#49345f";
      b(x, y, l, 77, c);
      b(x + 2, y - 3, 5, 5, c);
      if (rand(3) == 0) {
        b(x + 5, y - 17, 1, 17, c);
        b(x + 5, y - 17, 1, 2, pink);
      }
      for (let v = y + 3; v < 124; v += 4)
        for (let u = x + 2; u < x + l - 2; u += 4)
          if (rand(3) == 1)
            b(u, v, 2, 2, [lit, pink, "#c88497", "#726094"][rand(4)]);
      x += l + rand(4);
    }
  for (let x of [0, 68, 276, 350]) {
    b(x, 0, 9, 137, n);
    b(x + 9, 0, 2, 137, "#864c65");
  }
  b(0, 119, 360, 14, n);
  b(0, 120, 360, 2, "#ab6065");
  for (let x = 0; x < 360; x++) {
    let y = 3 + Math.sin(x / 40) * 6 + x / 25;
    b(x, y, 1, 2, n);
    if (x % 26 == 12) {
      b(x, y, 1, 6, n);
      disk(x, y + 7, 2, lit);
      b(x, y + 6, 1, 2, w);
    }
  }
  b(0, 132, 360, 64, wood);
  b(0, 133, 360, 4, "#d77560");
  for (let i = 0; i < 95; i++)
    b(
      rand(360),
      138 + rand(58),
      rand(46) + 3,
      1,
      ["#b05653", "#71354a", "#d26957"][rand(3)],
    );
  b(0, 191, 360, 5, n);
  // The houseplant turns into qonifer when selected.
  if (active === "plant") {
    for (let k = 0; k < 108; k++) b(rand(360), 20 + rand(95), 1, 1, "#f8e4dc");
    b(20, 58, 4, 53, wood);
    for (let level = 0; level < 3; level++) {
      for (let row = 0; row < 24; row++) {
        const radius = Math.floor(row * (0.64 + level * 0.17));
        const y = 49 + level * 16 + row;
        b(
          22 - radius,
          y,
          radius * 2 + 1,
          1,
          row < 6 ? "#c1dcdb" : row < 20 ? "#236962" : "#193d47",
        );
      }
      for (let k = -2; k <= 2; k++)
        disk(
          22 + k * (5 + level),
          65 + level * 16 + ((k * k) % 3),
          1,
          [pink, lit, blue][(k + level + 2) % 3],
        );
    }
    b(21, 42, 3, 11, w);
    b(17, 46, 11, 3, w);
  } else
    for (let j = 0; j < 18; j++) {
      let x = 23 + rand(49) - 25,
        y = 57 + rand(44);
      line(20, 120, x, y, "#18162c", 2);
      for (let i = 0; i < 12; i++) {
        let d = Math.floor(Math.sin(i * 0.26) * 4);
        b(
          x - d + i * (j % 2 ? -1 : 1),
          y + i,
          2 * d + 1,
          1,
          ["#17223b", "#264254", "#37716a"][j % 3],
        );
      }
    }
  b(6, 111, 31, 23, n);
  b(8, 112, 27, 19, "#9c4b52");
  b(8, 114, 15, 17, "#673551");
  b(4, 107, 35, 7, n);
  b(6, 108, 31, 3, pink);
  b(15, 141, 67, 12, n);
  b(22, 128, 51, 19, n);
  b(19, 102, 3, 36, n);
  b(67, 105, 3, 32, n);
  b(21, 132, 53, 3, "#706184");
  b(19, 136, 57, 10, "#2b253f");
  for (let i = 0; i < 6; i++) b(23 + i * 6, 139, 3, 2, i === 2 ? lit : blue);
  if (active === "router")
    for (let k = 0; k < 3; k++)
      for (let a = 0.7; a < 2.45; a += 0.04) {
        let r = 9 + k * 6;
        b(45 + r * Math.cos(a), 121 - r * Math.sin(a), 2, 2, blue);
      }
  b(92, 143, 130, 6, n);
  b(133, 124, 43, 21, n);
  b(124, 142, 61, 4, "#493550");
  b(91, 55, 118, 76, n);
  b(86, 60, 128, 67, n);
  b(90, 60, 120, 66, "#654a62");
  b(91, 58, 116, 3, "#cf796c");
  b(94, 62, 112, 58, dark);
  b(97, 65, 106, 52, "#203155");
  b(192, 123, 8, 1, blue);
  b(278, 55, 59, 94, n);
  b(270, 61, 71, 85, n);
  b(274, 60, 54, 82, "#463855");
  b(276, 57, 55, 3, pink);
  b(328, 59, 8, 83, "#272039");
  for (let y of [82, 120]) {
    disk(301, y, 19, n);
    disk(301, y, 16, active === "fans" ? blue : pink);
    disk(301, y, 14, dark);
    for (let j = 0; j < 7; j++) {
      let a = (j * 6.283) / 7 + (active === "fans" ? 1 : 0);
      disk(
        301 + Math.cos(a) * 9,
        y + Math.sin(a) * 9,
        4,
        active === "fans" ? "#4597bb" : "#944761",
      );
    }
    disk(301, y, 5, n);
    disk(301, y, 3, active === "fans" ? blue : lit);
  }
  for (let j = 0; j < 9; j++) b(331, 66 + j * 3, 3, 1, "#795070");
  for (let i = 0; i < 22; i++)
    b(96 - i * 0.7, 153 + i, 109 + i, 1, i < 2 ? "#d28876" : dark);
  for (let j = 0; j < 4; j++)
    for (let k = 0; k < 14; k++) {
      let x = 97 - j * 3 + k * 7.5,
        y = 155 + j * 5;
      b(x, y, 6, 3, k === 0 ? pink : "#9e8393");
      b(x, y, 6, 1, "#ead1b6");
    }
  b(118, 170, 42, 3, "#ede1c3");
  if (active === "lights") {
    // The laptop plugin controls the keyboard light.
    for (let j = 0; j < 4; j++)
      for (let k = 0; k < 14; k++)
        b(97 - j * 3 + k * 7.5, 155 + j * 5, 6, 3, [lit, pink, blue, w][j]);
    for (let x = 12; x < 360; x += 26)
      disk(x, 10 + Math.sin(x / 40) * 6 + x / 25, 3, w);
  }
  // Three agents share one stack of notes, and it glows when you look at it.
  b(33, 163, 42, 22, n);
  b(35, 163, 38, 19, "#ead1b6");
  b(35, 163, 38, 2, w);
  b(53, 163, 2, 19, "#9e8393");
  for (let i = 0; i < 4; i++) {
    b(38, 168 + i * 3, 12 - ((i * 5) % 7), 1, "#9e8393");
    b(57, 168 + i * 3, 13 - ((i * 3) % 6), 1, "#9e8393");
  }
  for (const [x, y, c] of [
    [37, 159, lit],
    [48, 161, blue],
    [61, 158, pink],
  ]) {
    const up = active === "notes" ? 3 : 0;
    b(x - 1, y - 1 - up, 11, 11, n);
    b(x, y - up, 9, 9, c);
    b(x + 2, y + 3 - up, 5, 1, dark);
    b(x + 2, y + 5 - up, 3, 1, dark);
  }
  // Two boxes that can't hear each other.
  for (const [x, c, top, ear] of [
    [278, "#6a5cc0", "#a48bff", "#8c5a3a"],
    [303, "#2f7f92", blue, "#5a5f78"],
  ]) {
    if (active === "boxes") {
      b(x + 3, 157, 14, 11, n);
      b(x + 4, 155, 3, 3, n);
      b(x + 13, 155, 3, 3, n);
      b(x + 4, 158, 12, 10, ear);
      b(x + 6, 161, 2, 2, w);
      b(x + 12, 161, 2, 2, w);
      b(x + 9, 164, 2, 1, pink);
    }
    b(x - 1, 166, 22, 19, n);
    b(x, 167, 20, 16, c);
    b(x, 167, 20, 3, top);
    b(x + 9, 170, 2, 13, dark);
  }
  if (active === "boxes")
    for (let x = 0; x < 34; x += 2)
      b(283 + x, 150 + Math.sin(x * 0.5) * 3, 2, 1, x % 4 ? "#a48bff" : blue);
  b(214, 155, 46, 7, n);
  disk(255, 145, 8, n);
  disk(255, 145, 5, pink);
  disk(255, 145, 3, wood);
  b(220, 133, 32, 27, n);
  b(222, 134, 28, 22, active === "mug" ? w : "#fdac6e");
  b(223, 135, 26, 4, "#402338");
  b(222, 139, 7, 17, "#d36852");
  disk(238, 147, 5, dark);
  disk(238, 147, 2, lit);
  b(241, 144, 3, 11, dark);
  for (let j = 0; j < 2; j++)
    for (let i = 0; i < (active === "mug" ? 29 : 17); i++)
      b(230 + j * 9 + Math.sin(i * 0.38 + j) * 2, 130 - i, 2, 1, "#ffdcac");
  // The choice that took over the feed leaves a trace on the desk.
  if (topic === "cats" && active !== "screen") {
    // A cat watches the screen over the keyboard.
    g.save();
    g.translate(228, -6);
    g.scale(-1, 1);
    disk(62, 181, 17, n);
    disk(48, 167, 20, n);
    for (let j = 0; j < 17; j++) {
      b(29, 139 + j, 1 + j, 1, n);
      b(68 - j, 139 + j, j + 1, 1, n);
      if (j > 4) {
        b(32, 141 + j, j - 4, 1, "#82405a");
        b(65 - j + 4, 141 + j, j - 4, 1, "#82405a");
      }
    }
    for (const x of [39, 57]) {
      disk(x, 165, 4, lit);
      b(x - 1, 161, 3, 9, n);
      b(x - 2, 163, 1, 2, w);
    }
    b(46, 171, 5, 2, pink);
    b(48, 173, 1, 1, pink);
    for (let i of [-1, 1])
      for (let j of [-1, 1])
        line(48 + i * 11, 173, 48 + i * 27, 173 + 4 * j, "#bd9ab5");
    for (let k = 0; k < 51; k++)
      disk(72 + k, 181 - Math.round(Math.sin(k / 9) * 6), 4, n);
    for (let x of [38, 58]) {
      b(x - 5, 177, 11, 13, n);
      disk(x, 190, 6, n);
      b(x - 3, 190, 7, 3, "#514168");
    }
    g.restore();
  }
  if (topic === "astronomy") {
    disk(239, 32, 17, "#594580");
    disk(239, 32, 13, "#bdadff");
    for (let x = -24; x <= 24; x++) b(239 + x, 32 - x * 0.36, 1, 3, w);
    disk(257, 15, 3, pink);
  }
  if (topic === "hiking") {
    for (let j = 0; j < 23; j++) {
      b(234 - j, 66 + j, 2 * j + 1, 1, "#514475");
      if (j < 10) b(234 - j, 66 + j, j + 1, 1, "#f8b194");
      if (j < 7) b(234, 66 + j, j, 1, "#ad82a2");
    }
  }
  if (topic === "coffee") {
    for (let x of [8, 331]) {
      b(x, 159, 22, 23, n);
      b(x + 2, 161, 18, 18, lit);
      b(x + 3, 162, 16, 3, wood);
      disk(x + 10, 171, 3, dark);
      b(x + 12, 169, 2, 8, dark);
    }
  }
  if (topic === "music") {
    for (let [x, y] of [
      [233, 85],
      [250, 98],
      [60, 42],
      [267, 72],
    ]) {
      b(x, y, 2, 12, w);
      disk(x - 2, y + 12, 3, w);
      line(x, y, x + 5, y + 4, w, 2);
    }
  }
  if (topic === "synths") {
    for (let x = 0; x < 80; x++)
      b(103 + x, 39 + Math.sin(x * 0.42) * Math.cos(x * 0.13) * 10, 1, 2, blue);
  }
}
