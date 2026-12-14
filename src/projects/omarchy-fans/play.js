function play(root) {
  const { $, all, canvas, g, r, line, disk, frame, stamp, sky } = pixels(root);
  const ink = "#19182a",
    steel = "#737692",
    edge = "#a7ced1",
    yellow = "#ffc958",
    mint = "#85efda",
    ginger = "#ee8245",
    fur = "#ffb752",
    warm = "#fff0c4";
  let speed = [20, 40, 65, 90],
    active = 2,
    turn = 0;
  function draw(strength) {
    const k = strength / 100;
    r(0, 0, 360, 90, "#33354b");
    for (let i = 0; i < 10; i++) {
      r(i * 42, 0, 40, 75, "#484558");
      r(i * 42, 1, 39, 1, "#68586b");
      for (let x of [3, 35]) {
        r(i * 42 + x, 4, 2, 2, ink);
        r(i * 42 + x, 69, 2, 2, ink);
      }
    }
    for (let j = 0; j < 3; j++) {
      r(112 + 76 * j, 4, 52, 6, ink);
      r(114 + 76 * j, 5, 48, 3, warm);
    }
    r(0, 76, 360, 14, ink);
    r(0, 77, 360, 2, edge);
    for (let i = 0; i < 360; i += 12)
      for (let j = 0; j < 6; j++) r(i - j, 82 + j, 6, 1, "#c18946");
    for (let j = 0; j < 7; j++) {
      const x = 77 + j * 9,
        y = 24 + j * 6;
      for (let i = 0; i < k * 160; i += 2)
        if ((i + j * 4) % 40 < 30)
          r(
            x + i,
            y + Math.sin((i + j * 12) / 14) * k * 4,
            2,
            1,
            j % 2 ? edge : mint,
          );
    }
    r(3, 20, 47, 42, ink);
    r(0, 24, 42, 35, steel);
    for (let i = 0; i < 4; i++) r(6, 29 + i * 7, 20, 3, ink);
    r(23, 68, 53, 9, ink);
    for (let [a, c] of [
      [36, ink],
      [33, edge],
      [31, steel],
      [29, ink],
      [26, "#303148"],
    ])
      disk(50, 38, a, c);
    for (let i = 0; i < 7; i++) {
      for (let j = 4; j < 25; j++) {
        let a = (i * Math.PI * 2) / 7 + turn + j * 0.024;
        disk(
          50 + Math.cos(a) * j,
          38 + Math.sin(a) * j,
          Math.min(6, Math.ceil(j / 3), 28 - j),
          i % 2 ? mint : "#58b9b7",
        );
      }
    }
    disk(50, 38, 10, ink);
    disk(50, 38, 6, yellow);
    disk(50, 38, 2, ink);
    // The paper stays on the bench until the selected point lifts it.
    for (let i = 0; i < 3; i++) {
      g.save();
      g.translate(
        109 + i * 19 + k * (33 + 12 * i),
        74 - Math.max(0, k - 0.12) * (53 + 9 * i),
      );
      g.rotate(k * (i % 2 ? -0.8 : 1.1) + i * 0.12);
      r(-10, -5, 22, 11, ink);
      r(-10, -6, 21, 10, i % 2 ? yellow : warm);
      for (let j = 0; j < 3; j++) r(-7, -4 + j * 2, 12 - j, 1, steel);
      g.restore();
    }
    const x = 190 + Math.round(98 * k * k),
      y = 57 - Math.max(0, k - 0.76) * 52;
    r(x - 22, 74, 58, 2, ink);
    for (let j = 0; j < 34; j++)
      disk(
        x + 16 + j,
        y + 11 - Math.sin(j / 10) * 8 - j * k * 0.41,
        4,
        j < 29 ? ginger : warm,
      );
    disk(x + 9, y, 17, ink);
    disk(x + 9, y, 15, ginger);
    for (let j = 0; j < 3; j++) r(x + 4 + j * 6, y - 12, 3, 7, "#b84c36");
    for (let j of [-13, 10]) {
      r(x + j, y + 6, 9, 12, ginger);
      r(x + j - 2, y + 14, 11, 4, warm);
    }
    // Scarf and whiskers respond to the curve.
    for (let i = 0; i < 18 + 38 * k; i++) {
      let yy = y + Math.sin(i / 7 + k * 6) * 4 - i * 0.13 * k;
      r(x + 1 + i, yy, 1, 7, "#ff5f68");
      r(x + 1 + i, yy, 1, 2, "#ffc1a0");
    }
    r(x - 18, y + 2, 23, 5, "#ef4756");
    const cx = x - 9 + 5 * k,
      cy = y - 9;
    disk(cx, cy, 16, ink);
    disk(cx, cy, 14, fur);
    for (let s of [-1, 1]) {
      for (let i = 0; i < 11; i++) {
        r(
          cx + 13 * s - i * (s > 0 ? 1 : 0) + 5 * k,
          cy - 21 + i,
          i + 1,
          1,
          fur,
        );
      }
      r(cx + s * 7 - 2, cy - 3, 4, 5, ink);
      if (k > 0.75) r(cx + s * 7 - 3, cy - 3, 6, 3, fur);
      disk(cx + s * 4, cy + 6, 5, warm);
      for (let i of [3, 6])
        line(
          cx + s * 6,
          cy + i,
          cx + s * 23 + Math.floor(12 * k),
          cy + i - 4 * k,
          warm,
        );
    }
    r(cx - 2, cy + 2, 5, 3, ink);
    r(cx - 4, cy - 13, 3, 5, ginger);
    r(cx + 2, cy - 13, 3, 5, ginger);
    if (k > 0.83) {
      r(cx - 2, cy + 7, 5, 4, ink);
      r(cx - 1, cy + 9, 3, 2, "#eb6880");
    }
  }
  const temp = [30, 50, 70, 90],
    plot = $(".curve"),
    keys = [];
  function update() {
    const path = speed
      .map((v, i) => (i ? "L" : "M") + (i * 100) / 3 + " " + (100 - v))
      .join(" ");
    $(".stroke").setAttribute("d", path);
    $(".fill").setAttribute("d", path + " L100 100 H0Z");
    keys.forEach((b, i) => {
      b.style.top = 100 - speed[i] + "%";
      b.setAttribute("aria-valuenow", speed[i]);
      b.setAttribute("aria-valuetext", speed[i] + "%");
      b.toggleAttribute("data-active", i === active);
    });
    all(".ax button").forEach((b, i) =>
      b.setAttribute("aria-pressed", i === active),
    );
    const v = speed[active];
    $("output").textContent = temp[active] + "°C · " + v + "% fan";
    $(".readout span").textContent =
      v >= 85
        ? "The cat has achieved lift."
        : v < 25
          ? "The noise meter is purring."
          : "Drag a point to change the breeze.";
    draw(v);
  }
  function set(i, value) {
    active = i;
    let v = Math.min(100, Math.max(0, Math.round(value / 5) * 5));
    turn += 0.016 * (v - speed[i]);
    speed[i] = v;
    // Keep a nondecreasing temperature curve.
    speed = speed.map((s, k) => (k < i ? Math.min(v, s) : Math.max(v, s)));
    update();
  }
  temp.forEach((t, i) => {
    const x = (i * 100) / 3 + "%",
      b = document.createElement("button"),
      label = document.createElement("button");
    b.className = "point";
    b.setAttribute("aria-orientation", "vertical");
    b.setAttribute("role", "slider");
    b.setAttribute("aria-label", "Fan percentage at " + t + "°C");
    b.style.left = label.style.left = x;
    label.textContent = t + "°C";
    function drag(e) {
      let rect = plot.getBoundingClientRect();
      set(i, ((rect.bottom - e.clientY) / rect.height) * 100);
    }
    b.onpointerdown = (e) => {
      b.setPointerCapture(e.pointerId);
      active = i;
      update();
    };
    b.onpointermove = (e) => {
      if (b.hasPointerCapture(e.pointerId)) drag(e);
    };
    b.onclick = label.onclick = () => {
      active = i;
      update();
    };
    b.onkeydown = (e) => {
      const val = {
        ArrowRight: 5,
        ArrowUp: 5,
        ArrowLeft: -5,
        ArrowDown: -5,
        Home: -100,
        End: 100,
      }[e.key];
      if (val) {
        e.preventDefault();
        set(i, speed[i] + val);
      }
    };
    plot.append(b);
    keys.push(b);
    $(".ax").append(label);
  });
  $(".reset").onclick = () => {
    speed = [20, 40, 65, 90];
    active = 2;
    turn = 0;
    update();
  };
  update();
}
