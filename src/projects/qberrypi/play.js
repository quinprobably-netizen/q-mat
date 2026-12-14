function play(root) {
  const { $, all, canvas, g, r, line, disk, frame, stamp, sky } = pixels(root);
  const ink = "#14152c",
    dark = "#301f3c",
    wood = "#a4544d",
    pink = "#f98473",
    pale = "#ffe4a9",
    cream = "#fff1c8",
    mint = "#7ee3bc";
  const buttons = all("[data-place]"),
    blocked = [false, false, false];
  function scene() {
    sky(134, [
      "#192145",
      "#2e3263",
      "#584779",
      "#9a5985",
      "#cc6a7a",
      "#e68775",
      "#ffc075",
    ]);
    disk(316, 23, 12, cream);
    disk(320, 19, 10, "#2e3263");
    for (let x = 0; x < 360; x += 11) {
      let y = 55 + ((x * 7) % 28);
      r(x, y, 11, 88, "#362847");
      r(x + 2, y + 4, 2, 4, pale);
    }
    r(0, 132, 360, 20, ink);
    r(47, 12, 18, 33, ink);
    r(51, 14, 10, 28, "#9f4e4d");
    r(45, 10, 22, 6, ink);
    r(47, 11, 18, 2, pink);
    for (let j = 0; j < 5; j++) r(51 + 2 * j, 6 - 2 * j, 5, 1, "#b7a1b7");
    for (let y = 0; y < 37; y++) {
      const h = 60 + 3.32 * y;
      r(180 - h, 8 + y, 2 * h, 1, ink);
      if (y > 2 && y < 31)
        r(
          185 - h,
          8 + y,
          2 * h - 10,
          1,
          y % 6 === 0 ? "#c36956" : y % 6 === 1 ? "#69364a" : "#8f4250",
        );
    }
    for (let i = 0; i < 5; i++)
      for (let j = -3 - i; j <= 3 + i; j++)
        r(180 + 19 * j + (i % 2) * 7, 12 + i * 6, 2, 4, "#65324b");
    r(5, 41, 350, 93, ink);
    r(7, 39, 346, 3, "#d7785c");
    for (let col = 0; col < 3; col++) {
      let x = 12 + col * 114;
      r(x, 46, 108, 79, ["#73404b", "#45436b", "#674261"][col]);
      for (let k = 0; k < 18; k++)
        r(x + k * 6, 46, 1, 69, ["#7e4a51", "#514c74", "#714869"][col]);
      r(x, 107, 108, 18, "#502c40");
      r(x, 108, 108, 2, wood);
      r(x + 4, 49, 100, 6, "#241d35");
      const c = blocked[col] ? mint : pink;
      line(x + 54, 132, x + 54, 141, c, 2);
      line(x + 54, 141, 180, 141, c, 2);
      for (let j = 0; j < 3; j++) r(x + 45 + j * 8, 129, 4, 2, c);
    }
    // The little computer on the roof.
    frame(156, 15, 48, 21, "#227165", ink, 2);
    r(161, 18, 10, 14, "#15414a");
    r(163, 20, 6, 10, mint);
    for (let j = 0; j < 7; j++) r(174 + j * 3, 18, 2, 2, pale);
    r(175, 22, 11, 10, ink);
    r(191, 24, 14, 8, "#c5bfba");
    r(194, 26, 9, 4, "#403649");
    for (let i = 0; i < 3; i++)
      disk(163 + 6 * i, 36, 1, blocked[i] ? mint : pink);
    // TV, aerials, armchair and a ridiculous number of remotes.
    line(57, 63, 45, 48, ink, 2);
    line(57, 63, 69, 50, ink, 2);
    r(23, 99, 77, 10, dark);
    r(21, 98, 82, 3, pink);
    frame(27, 59, 70, 39, "#a46154", ink, 2);
    frame(30, 62, 56, 32, "#273856", ink, 2);
    for (let y of [69, 81]) {
      disk(91, y, 4, ink);
      disk(91, y, 2, pale);
    }
    for (let i = 0; i < 3; i++) r(101 + i * 4, 90 - i * 3, 3, 14, ink);
    // Desk and keyboard.
    r(136, 98, 85, 11, ink);
    r(135, 96, 88, 4, wood);
    r(169, 86, 16, 10, ink);
    r(162, 94, 30, 2, ink);
    frame(143, 56, 69, 36, "#554666", ink, 2);
    r(147, 60, 61, 28, "#453e70");
    r(157, 99, 41, 4, "#dec2a1");
    r(203, 99, 7, 4, "#9f8baa");
    for (let j = 0; j < 4; j++)
      r(130, 74 + j * 6, 9, 5, [mint, pink, pale, wood][j]);
    r(213, 86, 10, 10, pale);
    r(223, 88, 3, 5, pale);
    // Nightstand, phone, bed and lamp.
    r(241, 90, 70, 15, ink);
    r(240, 94, 71, 14, "#cc7c6b");
    r(242, 100, 64, 8, "#814460");
    r(248, 86, 27, 9, cream);
    r(247, 90, 27, 5, "#e3baa0");
    frame(286, 53, 29, 49, "#5b506e", ink, 2);
    r(289, 57, 23, 39, "#34405c");
    r(298, 98, 5, 1, pale);
    r(333, 72, 3, 30, ink);
    r(326, 99, 16, 4, ink);
    for (let i = 0; i < 16; i++)
      r(328 - i * 0.4, 57 + i, 13 + i * 0.8, 1, i < 13 ? pale : "#ed9662");
    // Cat and sponsor copy are pixel art, the buttons describe the ad state.
    function kitty(x, y, c) {
      stamp(
        x,
        y,
        "#.....# /##...##/#######/#o###o#/#######/..###..",
        { "#": ink, o: c },
        2,
      );
    }
    kitty(254, 76, pale);
    if (!blocked[0]) {
      r(32, 64, 52, 28, "#f35868");
      r(32, 66, 52, 3, pale);
      r(32, 87, 52, 3, pale);
      stamp(
        35,
        73,
        "###.#.#.#.#..#./.#..#.#.###.#.#/.#..#.#.###.###/.#..#.#.###.#.#/.#..###.#.#.#.#",
        { "#": cream },
        2,
      );
      stamp(
        68,
        73,
        "..###.../######.#/##o#####/######.#/..###...",
        { "#": ink, o: cream },
        2,
      );
    } else {
      disk(68, 73, 6, pale);
      for (let j = 0; j < 12; j++) {
        r(46 - j, 72 + j, 2 * j + 1, 1, "#488f90");
        r(68 - j, 80 + j, 2 * j + 1, 1, "#23455a");
      }
      r(32, 86, 52, 6, "#4ab3b7");
    }
    if (!blocked[1]) {
      for (let i = 0; i < 3; i++) {
        let x = 148 + i * 8,
          y = 61 + i * 3;
        frame(x, y, 41, 20, pale, ink);
        r(x + 1, y + 1, 39, 4, pink);
        r(x + 36, y + 2, 2, 2, ink);
        stamp(
          x + 4,
          y + 7,
          "##..#.#.#.#/##..#.#..#./#.#.#.#..#./##..###..#.",
          { "#": dark },
          2,
        );
        r(x + 31, y + 7, 3, 5, dark);
        r(x + 31, y + 14, 3, 2, dark);
      }
    } else {
      r(147, 60, 61, 28, "#14233b");
      for (let i = 0; i < 5; i++)
        r(
          151 + (i % 3) * 4,
          63 + i * 4,
          10 + ((i * 13) % 27),
          2,
          [mint, pink, pale][i % 3],
        );
      kitty(191, 74, mint);
    }
    if (!blocked[2]) {
      r(289, 57, 23, 39, "#fdbe37");
      r(290, 62, 21, 4, ink);
      r(290, 88, 21, 4, ink);
      stamp(
        293,
        70,
        "###.###/#...#.#/###.#.#/..#.#.#/###.###",
        { "#": ink },
        2,
      );
      r(294, 84, 13, 2, ink);
    } else {
      disk(300, 71, 7, mint);
      disk(303, 68, 6, "#34405c");
      r(294, 85, 13, 2, cream);
    }
  }
  function update() {
    const k = blocked.filter(Boolean).length;
    buttons.forEach((b, i) => {
      b.setAttribute("aria-pressed", blocked[i]);
      b.setAttribute("aria-label", "Block ads on " + b.dataset.place);
      b.firstElementChild.textContent =
        b.dataset.place + (blocked[i] ? " ✓" : "");
    });
    $(".action").textContent = k === 3 ? "Allow all ads" : "Block all ads";
    $("[role=status]").textContent = [
      "The cat sold ad space in every room. Pick a device to block its ads.",
      "One screen is ad-free. The cat still has two sources of income.",
      "One sponsorship left. The cat is reviewing its options.",
      "No ads. The cat would like to talk about your business model.",
    ][k];
    scene();
  }
  buttons.forEach(
    (b, i) =>
      (b.onclick = () => {
        blocked[i] = !blocked[i];
        update();
      }),
  );
  $(".action").onclick = () => {
    blocked.fill(!blocked.every(Boolean));
    update();
  };
  update();
}
