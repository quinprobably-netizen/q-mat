function play(root) {
  const { $, all, canvas, g, r, line, disk, frame, stamp, sky } = pixels(root);
  const ink = "#19122c",
    dark = "#35213d",
    plum = "#492d50",
    salmon = "#ff906f",
    gold = "#ffca74",
    paper = "#ffe9b6",
    oak = "#8e4753",
    pink = "#e87880";
  let closed = false,
    mode = 0;
  function draw() {
    const asleep = closed && mode === 2,
      locked = closed && mode === 1;
    sky(
      95,
      asleep
        ? ["#171432", "#262045", "#393059", "#523762", "#624566"]
        : [
            "#42284b",
            "#724262",
            "#a04866",
            "#c45a65",
            "#e66d5f",
            "#fb925d",
            "#ffae65",
            "#ffd58b",
          ],
    );
    disk(228, 40, 29, asleep ? "#8a718b" : "#ffd382");
    for (let i = 0; i < 6; i++)
      r(193, 46 + i * 4, 67, 1 + i / 3, asleep ? "#47355d" : "#f88169");
    for (let x = 0; x < 360; x++) {
      let y = 51 + Math.sin(x * 0.047) * 6 + Math.sin(x * 0.18) * 3;
      r(x, y, 1, 51, asleep ? "#302940" : "#8c445d");
      r(x, 62 + Math.cos(x * 0.06) * 9, 1, 40, "#4c2b49");
    }
    for (let i = 0; i < 30; i++) {
      let x = 12 * i,
        h = 5 + ((i * 7) % 26);
      r(x, 85 - h, 11, 40, dark);
      if (i % 2) r(x + 3, 86 - h, 3, 3, gold);
    }
    for (let x of [12, 103, 254, 342]) {
      r(x, 0, 5, 92, ink);
      r(x + 4, 0, 1, 91, oak);
    }
    r(0, 86, 360, 48, ink);
    r(0, 90, 360, 44, oak);
    r(0, 93, 360, 4, salmon);
    r(0, 122, 360, 12, dark);
    for (let i = 0; i < 40; i++)
      r(
        (i * 49) % 360,
        98 + ((i * 11) % 23),
        17,
        1,
        i % 2 ? "#bf5d51" : "#6c394a",
      );
    // A pair of matching walnut cabinets.
    for (const x of [51, 309]) {
      frame(x - 25, 30, 50, 72, oak, ink, 3);
      r(x - 21, 34, 40, 64, "#bc6651");
      for (let j = 0; j < 9; j++) r(x - 20 + j * 4, 35, 1, 62, "#a55950");
      for (let [y, w] of [
        [48, 12],
        [78, 19],
      ]) {
        disk(x, y, w, ink);
        disk(x, y, w - 3, asleep ? plum : "#6f4452");
        disk(x, y, w - 5, ink);
        disk(x, y, Math.floor(w / 3), asleep ? oak : gold);
      }
      r(x + 15, 35, 3, 2, asleep ? "#744255" : "#9df4cc");
      if (!asleep)
        for (let j = 0; j < 3; j++) {
          let dx = x < 100 ? 1 : -1;
          for (let k = -10; k <= 10; k++)
            r(
              x + dx * (28 + 4 * j - Math.round((k * k) / 23)),
              75 + k,
              1,
              2,
              paper,
            );
        }
    }
    if (!asleep) {
      for (let [x, y] of [
        [76, 12],
        [263, 24],
        [337, 11],
        [88, 41],
      ]) {
        r(x, y, 2, 11, paper);
        disk(x - 2, y + 11, 3, paper);
        line(x, y, x + 5, y + 3, paper, 2);
      }
    }
    r(118, 88, 124, 12, ink);
    r(112, 97, 136, 6, "#c48c85");
    r(113, 101, 134, 4, ink);
    if (!closed) {
      frame(119, 23, 122, 70, "#564160", ink, 3);
      r(125, 29, 110, 58, "#312340");
      // The current album cover and a record slipping out of its sleeve.
      disk(191, 58, 26, ink);
      for (let j of [13, 17, 21, 24]) {
        disk(191, 58, j, "#43304c");
        disk(191, 58, j - 1, ink);
      }
      disk(191, 58, 9, pink);
      disk(191, 58, 2, paper);
      r(139, 34, 49, 49, "#df645e");
      disk(164, 55, 16, gold);
      r(139, 62, 49, 21, "#8b405c");
      for (let j = 0; j < 7; j++) r(139, 63 + j * 3, 49, 1, salmon);
      for (let i = 0; i < 15; i++) r(167 - i, 56 + i, 2 * i + 1, 1, ink);
      for (let j = 0; j < 12; j++)
        for (let k = 0; k < 4; k++) r(125 + j * 9, 93 + k * 2, 7, 1, dark);
    } else {
      r(113, 89, 134, 11, ink);
      r(116, 91, 128, 5, "#ad8191");
      r(121, 90, 118, 2, "#e7b699");
      r(230, 98, 5, 2, asleep ? "#59314a" : "#a2f4dc");
      // A laptop is just a heated cat shelf with extra steps.
      for (let j = 0; j < 49; j++)
        disk(192 + j, 83 - 8 * Math.sin(j / 8), 5, ink);
      disk(187, 69, 22, ink);
      disk(168, 72, 19, ink);
      r(153, 72, 52, 17, ink);
      for (let j = 0; j < 16; j++) {
        r(139, 47 + j, 1 + j, 1, ink);
        r(171 - j, 47 + j, 1 + j, 1, ink);
      }
      disk(155, 69, 17, ink);
      for (let x of [147, 162]) {
        if (asleep) {
          r(x - 3, 69, 7, 1, paper);
          r(x - 2, 70, 5, 1, paper);
        } else {
          disk(x, 67, 4, gold);
          r(x - 1, 63, 3, 9, ink);
        }
        disk(x, 85, 5, paper);
      }
      r(153, 74, 4, 2, pink);
      for (let i of [-1, 1]) {
        line(155 + i * 11, 74, 155 + i * 26, 72, paper);
        line(155 + i * 11, 76, 155 + i * 26, 79, paper);
      }
      if (locked) {
        frame(215, 35, 16, 17, oak, ink, 3);
        frame(210, 45, 26, 18, gold, ink, 2);
        disk(223, 52, 3, ink);
        r(222, 52, 3, 7, ink);
      } else if (asleep) {
        for (let i = 0; i < 3; i++)
          stamp(
            174 + i * 14,
            37 - i * 11,
            "#####/...#./..#../.#.../#####",
            { "#": paper },
            i === 2 ? 3 : 2,
          );
      } else {
        stamp(
          176,
          39,
          ".##.##./#######/#######/.#####./..###../...#...",
          { "#": salmon },
          2,
        );
      }
    }
    if (asleep) r(0, 0, 360, 134, "#14133438");
  }
  const lid = $(".lid"),
    modes = all(".modes button");
  function update() {
    modes.forEach((b, i) => b.setAttribute("aria-pressed", i === mode));
    $(".lid span").textContent = closed ? "Open the lid" : "Close the lid";
    const status = closed
      ? [
          "The record keeps playing. The cat gets the best seat in the house.",
          "The session is locked. The cat can listen but can’t skip tracks.",
          "The music stops. Both of them are asleep.",
        ][mode]
      : [
          "The cat wants a warm seat. You want to finish the album.",
          "Close the lid to lock the session and keep the music going.",
          "Close the lid to put the laptop to sleep.",
        ][mode];
    $("[role=status]").textContent = status;
    canvas.setAttribute("aria-label", status);
    draw();
  }
  lid.onclick = () => {
    closed = !closed;
    update();
  };
  modes.forEach(
    (b, i) =>
      (b.onclick = () => {
        mode = i;
        update();
      }),
  );
  update();
}
