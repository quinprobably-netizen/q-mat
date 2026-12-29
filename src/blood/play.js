function play(root) {
  const $ = (s) => root.querySelector(s);
  const all = (s) => [...root.querySelectorAll(s)];
  const page = root.closest(".game");

  // A phone gets a tighter stack, so it fits above the buttons.
  const small = root.clientWidth <= 560;
  // Isometric floors, 300 by 180, drawn flat and tilted by one matrix.
  const WIDE = 300,
    DEEP = 180,
    LEAN = 0.72,
    FALL = 0.34,
    THICK = 9,
    OPEN = small ? 48 : 74;
  const iso = (u, v) => [(u - v) * LEAN + DEEP * LEAN + 8, (u + v) * FALL];
  const rect = (x, y, w, h, fill, more = "") =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${more}/>`;
  const times = (n, draw) =>
    Array.from({ length: n }, (_, i) => draw(i)).join("");
  // FADD R4, R28, R32 for the K80, bit for bit what NVIDIA's assembler writes.
  const fadd = 0xe2c00000001c0002n | (4n << 2n) | (28n << 10n) | (32n << 23n);
  const leaf = (x, w, paper, ink, marked) =>
    rect(x, 14, w, 152, paper) +
    times(12, (i) =>
      rect(
        x + 10,
        26 + i * 11,
        [96, 88, 106, 66][i % 4],
        4,
        i === marked ? "#dc1f3a" : ink,
      ),
    );
  const chip = (x) =>
    rect(x, 46, 92, 88, "#1b1a18") +
    times(15, (i) =>
      rect(
        x + 6 + (i % 5) * 16.5,
        54 + Math.floor(i / 5) * 25,
        13,
        20,
        i % 8 === 7 ? "#26231f" : "#3f5a4a",
        i % 8 === 7 ? "" : 'class="smx"',
      ),
    );
  const floors = [
    {
      slug: "quire",
      made: "written in Blood",
      ground: "#1a1916",
      what: "Finds the sentence in the manual that answers the question, and hands it over word for word.",
      note: "There’s no language model in it. The same page and the same question always give the same quote.",
      trace: "“512 KiB of registers”, bytes 1204 to 1224",
      art: () =>
        leaf(14, 130, "#edece7", "#99948c", 5) +
        leaf(160, 126, "#cbc7be", "#7d7870"),
    },
    {
      slug: "blood-qepler",
      made: "written in Blood, by FrankenLABS",
      ground: "#1c0a0e",
      what: "Turns Blood into finished Kepler machine code. No nvcc and no ptxas on the way.",
      note: "It finishes 14 instruction sequences so far. Four small kernels and two Q8 sums have run on the card, and every answer was right.",
      trace: "0x" + fadd.toString(16),
      art: () =>
        times(64, (i) => {
          const bit = 63 - i;
          const on = (fadd >> BigInt(bit)) & 1n;
          const fill = !on
            ? "#3a1a20"
            : bit < 10
              ? "#ff2844"
              : bit < 18
                ? "#93aec4"
                : bit > 22 && bit < 31
                  ? "#e3ab55"
                  : "#edece7";
          return rect(
            15.5 + (i % 16) * 17,
            15.5 + Math.floor(i / 16) * 38,
            14,
            35,
            fill,
          );
        }),
    },
    {
      slug: "qlinic",
      made: "written in Rust, around Blood",
      ground: "#0d1318",
      what: "Holds the kernel up to the light. Which registers clash, how many warps fit, and is it worth timing at all.",
      note: "It only reads. It never talks to a card.",
      trace: "0 clashes, 64 of 64 warps fit",
      art: () =>
        times(4, (i) => rect(16 + i * 68, 16, 60, 148, "#14222c")) +
        [30, 58, 40, 90, 110, 96, 120, 46]
          .map((y, i) =>
            rect(24 + [0, 1, 2, 3, 0, 2, 1, 3][i] * 68, y, 44, 15, "#93aec4"),
          )
          .join("") +
        '<path d="M8 90H292" stroke="#b9cddd" stroke-width="2" opacity=".5"/>',
    },
    {
      slug: "bloodyecon",
      made: "written in Blood",
      ground: "#17130c",
      what: "Puts it in line on the desktop. Short jobs go first, and a job that’s been passed eight times goes next.",
      note: "Everything the lab builds on the desktop waits in this line.",
      trace: "3 minute job, goes first",
      art: () =>
        [40, 84, 132, 196, 262]
          .map((w, i) =>
            rect(
              16,
              18 + i * 30,
              w,
              21,
              ["#e3ab55", "#edece7", "#edece7", "#edece7", "#7d7870"][i],
            ),
          )
          .join(""),
    },
    {
      slug: "quarry",
      made: "written in Rust, around Blood",
      ground: "#1d1f21",
      what: "The server it lands on. No distro, one kernel, one PID 1, and it brings the card up itself.",
      note: "PID 1 is about a megabyte. At 87 °C it stops everything that’s using the card.",
      trace: "slot A, card is up",
      art: () =>
        rect(16, 16, 128, 148, "#565d63") +
        rect(28, 30, 104, 54, "#8a949c") +
        rect(28, 96, 104, 54, "#3a4147") +
        rect(158, 16, 126, 68, "#dc1f3a") +
        rect(158, 96, 126, 68, "#3a4147"),
    },
    {
      slug: "blood-k80",
      made: "written in Blood",
      ground: "#1a0c10",
      what: "Splits the work over both chips. The supervisor checks each of them before it hands out a lease.",
      note: "Through NVIDIA’s R470 it got all 2,432 test values right on both chips. Our own driver has only run offline.",
      trace: "lease granted, split over both chips",
      art: () =>
        rect(16, 30, 268, 34, "#7d1226") +
        rect(16, 116, 268, 34, "#33505f") +
        times(
          5,
          (i) =>
            rect(30 + i * 52, 38, 34, 18, "#ff2844") +
            rect(30 + i * 52, 124, 34, 18, "#93aec4"),
        ) +
        rect(138, 14, 20, 152, "#edece7"),
    },
    {
      name: "Tesla K80",
      made: "two GK210 chips",
      ground: "#0f2018",
      what: "The card. It’s from 2014, with 13 multiprocessors switched on in each chip and 24 GB between them.",
      note: "NVIDIA’s drivers left it behind after 470. It still does arithmetic.",
      trace: "26 multiprocessors, right answer",
      art: () =>
        chip(34) +
        chip(174) +
        times(
          6,
          (i) =>
            rect(16 + i * 46, 10, 34, 22, "#0a0a0a") +
            rect(16 + i * 46, 148, 34, 22, "#0a0a0a"),
        ) +
        rect(136, 70, 28, 40, "#8a949c"),
    },
    {
      slug: "sanguine",
      name: "Sanguine",
      made: "a theme for Omarchy",
      what: "The desktop for all of it. The screen is the frame, and windows hang where the blade hangs.",
      note: "New windows drop in from the top and stop dead. The one you’re using has a wet edge. There’s no round corner anywhere.",
    },
  ];
  const CARD = 6,
    THEME = 7;
  const label = (floor) => floor.name ?? floor.slug;
  const level = (i) => CARD + 1 - i;
  const strip = $(".bl-strip");
  floors.forEach((floor, i) => {
    const button = document.createElement("button");
    const art = document.createElement("canvas");
    button.type = "button";
    button.dataset.floor = i;
    art.width = 16;
    art.height = 12;
    const g = art.getContext("2d");
    if (floor.slug) g.drawImage(projectArt(floor.slug), 0, 0);
    else g.drawImage(projectArt("frank"), 1, 2, 14, 4, 0, 3, 16, 6);
    button.append(art, label(floor));
    if (i !== THEME) {
      const badge = document.createElement("i");
      badge.textContent = level(i);
      button.prepend(badge);
      button.ariaLabel = `${label(floor)}, floor ${level(i)}`;
    }
    strip.append(button);
  });

  const points = (...list) =>
    list.map((p) => p.map((n) => n.toFixed(1)).join()).join(" ");
  function plate(i) {
    const { ground, art } = floors[i];
    const down = ([x, y]) => [x, y + THICK];
    const right = iso(WIDE, 0),
      front = iso(WIDE, DEEP),
      left = iso(0, DEEP);
    const side = points(left, front, down(front), down(left));
    const end = points(front, right, down(right), down(front));
    const [x, y] = iso(WIDE, DEEP / 2);
    return `<g class="bl-plate" data-floor="${i}" tabindex="0" role="button" aria-label="${label(floors[i])}, floor ${level(i)}">
      <polygon points="${side}" fill="#000"/><polygon points="${end}" fill="#050505"/>
      <polygon points="${side}" fill="${ground}" opacity=".75"/><polygon points="${end}" fill="${ground}" opacity=".45"/>
      <g transform="matrix(${LEAN} ${FALL} ${-LEAN} ${FALL} ${DEEP * LEAN + 8} 0)">${rect(0, 0, WIDE, DEEP, ground)}${art()}${rect(0, 0, WIDE, DEEP, "none", 'class="edge"')}</g>
      <rect class="badge" x="${x + 6}" y="${y - 7}" width="17" height="17"/><text class="level" x="${x + 14.5}" y="${y + 6}">${level(i)}</text>
      <text x="${x + 29}" y="${y + 6}">${label(floors[i])}</text></g>`;
  }
  const stack = $(".bl-stack");
  const nap = sprite(POSE.nap, COAT.void, "voidnap");
  // The bottom floor comes first, so every floor covers the ones below it.
  stack.innerHTML =
    [6, 5, 4, 3, 2, 1, 0].map(plate).join("") +
    `<image class="bl-qat" width="${nap.width * 2.7}" height="${nap.height * 2.7}" style="image-rendering:pixelated" opacity="0" href="${nap.toDataURL()}"/>
    <path class="bl-job" d="M0-13L9 0L0 9L-9 0Z" fill="#ff2844" stroke="#fff" stroke-width="1.5" visibility="hidden"/>`;
  const plates = all(".bl-plate");
  const plateOf = (i) => plates.find((p) => +p.dataset.floor === i);
  const chips = all(".smx");
  const job = $(".bl-job"),
    qat = $(".bl-qat"),
    send = $(".bl-send"),
    frame = $(".bl-frame");

  let floor = 1,
    gap = small ? 22 : 36,
    route = "r470",
    heat = 38,
    run = null,
    trace = [],
    glow = "";
  const top = (i) => 14 + i * gap + (i >= floor ? OPEN : 0);

  function arrange() {
    const height = 14 + CARD * gap + OPEN + (WIDE + DEEP) * FALL + THICK + 10;
    stack.setAttribute("viewBox", `0 0 440 ${Math.round(height)}`);
    for (const p of plates) {
      const i = +p.dataset.floor;
      p.style.transform = `translateY(${top(i)}px)`;
      p.classList.toggle("on", i === floor);
      p.setAttribute("aria-pressed", String(i === floor));
    }
    const [x, y] = iso(150, 120);
    qat.setAttribute("x", x - 10);
    qat.setAttribute("y", top(CARD) + y - 26);
  }
  const heading = $(".bl-top h3"),
    subtitle = $(".bl-top p");
  const walk = [heading.textContent, subtitle.textContent];
  const desktop = [
    "Sanguine · the Blood desktop",
    "Windows hang where the blade hangs.",
  ];
  function pick(i, tell) {
    floor = i;
    const { slug, made, what, note } = floors[i];
    const themed = i === THEME;
    [heading.textContent, subtitle.textContent] = themed ? desktop : walk;
    $(".bl-info h3").textContent = label(floors[i]);
    $(".bl-floor").textContent =
      (themed ? "" : `floor ${level(i)}, `) +
      (i === CARD ? "silicon, " : "") +
      made;
    $(".bl-what").textContent = what;
    $(".bl-note").textContent = note;
    for (const b of strip.children)
      b.setAttribute("aria-pressed", String(+b.dataset.floor === i));
    // On a phone the strip scrolls. Keep the picked one in the middle.
    const tile = strip.children[i];
    strip.scrollLeft =
      tile.offsetLeft - (strip.clientWidth - tile.offsetWidth) / 2;
    stack.toggleAttribute("hidden", themed);
    frame.hidden = !themed;
    $(".bl-controls").hidden = $(".bl-trace").hidden = themed;
    $(".bl-windows").hidden = $(".bl-scalpel").hidden = !themed;
    if (!themed) arrange();
    if (tell && slug)
      root.dispatchEvent(
        new CustomEvent("pick", { bubbles: true, detail: slug }),
      );
  }
  function write() {
    const list = $(".bl-trace");
    const lines = trace.length
      ? trace
      : [["idle", "Send something down and watch who catches it."]];
    list.replaceChildren(
      ...lines.map(([who, text, tone]) => {
        const line = document.createElement("div");
        const name = document.createElement("b");
        const said = document.createElement("span");
        name.textContent = who;
        said.textContent = text;
        if (tone) said.className = tone;
        line.append(name, said);
        return line;
      }),
    );
    // The box is short on a phone. The latest line is the one to read.
    list.scrollTop = list.scrollHeight;
  }
  function press() {
    for (const b of all("[data-route]")) {
      b.setAttribute("aria-pressed", String(b.dataset.route === route));
      b.disabled = !!run;
    }
    send.disabled = !!run;
    send.textContent = run ? "On its way down" : "Send a job";
  }
  function stop() {
    run = null;
    job.setAttribute("visibility", "hidden");
    press();
  }
  /// The job reached a floor. Two of them can say no.
  function land(i) {
    pick(i);
    const who = label(floors[i]);
    const say = (text, tone) => trace.push([who, text, tone]);
    if (floors[i].slug === "quarry" && heat >= 78) {
      say(
        `${Math.round(heat)} °C. It stops everything at 87, so this one waits. There’s a qat on the card.`,
        "no",
      );
      return false;
    }
    if (floors[i].slug === "blood-k80" && route === "own") {
      say(
        "lease refused. Our native driver can’t enforce a power cap or read all memory-health checks yet, so it only runs offline.",
        "no",
      );
      return false;
    }
    if (i === CARD) {
      heat += 19;
      say(`${floors[i].trace}, ${Math.round(heat)} °C`, "yes");
    } else say(floors[i].trace);
    return true;
  }

  send.onclick = () => {
    if (run) return;
    trace = [];
    run = { floor: -1, t: 0.7 };
    write();
    press();
  };
  onClick(root, "[data-route]", (b) => {
    route = b.dataset.route;
    press();
  });
  $(".bl-gap input").value = gap;
  $(".bl-gap input").oninput = (e) => {
    gap = +e.target.value;
    arrange();
  };
  onClick(root, "[data-floor]", (target) => {
    if (run) stop();
    pick(+target.dataset.floor, true);
  });
  page.addEventListener("keydown", (e) => {
    if (
      e.target.closest(".runbar, input") ||
      e.ctrlKey ||
      e.metaKey ||
      e.altKey
    )
      return;
    const on = e.target.closest("[data-floor]");
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (step && (on || e.target === page)) {
      e.preventDefault();
      if (run) stop();
      const next = clamp(floor + step, 0, THEME);
      pick(next, true);
      const inStrip = on && strip.contains(on);
      (next === THEME || inStrip ? strip.children[next] : plateOf(next)).focus({
        preventScroll: inStrip,
      });
    } else if ((e.key === "Enter" || e.key === " ") && plates.includes(on)) {
      e.preventDefault();
      if (run) stop();
      pick(+on.dataset.floor, true);
    }
  });
  page.addEventListener("show", ({ detail }) => {
    const i = floors.findIndex((f) => f.slug === detail);
    if (i < 0 || (i === floor && !run)) return;
    if (run) stop();
    pick(i);
  });

  animate(stack, (dt, t) => {
    heat = Math.max(38, heat - dt * 0.9);
    const warm = clamp((heat - 45) / 40, 0, 1);
    const busy = run?.floor === CARD;
    const tint = `rgb(${Math.round(mix(63, 255, warm))} ${Math.round(mix(90, 70, warm))} ${Math.round(mix(74, 58, warm))})`;
    if (busy || glow !== tint) {
      chips.forEach((c, i) =>
        c.setAttribute(
          "fill",
          busy && !calm.matches && Math.floor(t * 12 + i * 3) % 4 < 2
            ? "#fff"
            : tint,
        ),
      );
      glow = busy ? "" : tint;
    }
    qat.setAttribute("opacity", heat > 62 ? 1 : 0);
    if (!run) return;
    run.t += dt;
    const step = calm.matches ? 0.12 : 0.72;
    if (run.t >= step) {
      run.t = 0;
      run.floor++;
      if (run.floor > CARD) return stop();
      const caught = land(run.floor);
      write();
      if (!caught) return stop();
    }
    const [x, y] = iso(WIDE * 0.62, DEEP * 0.42);
    const from = run.floor < 0 ? -30 : top(run.floor) + y;
    const to = top(Math.min(CARD, run.floor + 1)) + y;
    const k = clamp((run.t / step - 0.45) / 0.55, 0, 1) ** 2;
    job.setAttribute("visibility", "visible");
    job.setAttribute("transform", `translate(${x} ${mix(from, to, k)})`);
  });

  // Sanguine. The monitor is the frame, and up to four windows hang in it.
  const g = frame.getContext("2d");
  const box = (x, y, w, h, color) => {
    g.fillStyle = color;
    g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };
  const FRAME = { x: 26, y: 26, w: 168, h: 108 };
  const INKS = [
    "#ff2844",
    "#e3ab55",
    "#a9b894",
    "#93aec4",
    "#d98a94",
    "#d9bd93",
  ];
  let windows = [],
    falling = [],
    made = 0;
  function layout(n, i) {
    const { x, y, w, h } = FRAME,
      half = (w - 5) / 2,
      low = (h - 5) / 2;
    if (n === 1) return [x, y, w, h];
    const right = i > 0 && !(n === 4 && i === 2);
    const tall = n === 2 || (n === 3 && i === 0);
    const under = (n === 3 && i === 2) || (n === 4 && i > 1);
    return [
      right ? x + half + 5 : x,
      under ? y + low + 5 : y,
      half,
      tall ? h : low,
    ];
  }
  function openWindow() {
    if (windows.length === 4) closeWindow();
    windows.push({ id: made++, drop: 1, at: null });
    count();
  }
  function closeWindow() {
    const gone = windows.pop();
    if (gone?.at) falling.push({ ...gone, fall: 0 });
    count();
  }
  const count = () => ($(".bl-close").disabled = !windows.length);
  $(".bl-open").onclick = openWindow;
  $(".bl-close").onclick = closeWindow;
  function drawWindow([x, y, w, h], { id }, focused) {
    box(x - 2, y - 2, w + 4, h + 4, "#050607");
    box(x, y, w, h, focused ? "#8a949c" : "#3a4147");
    if (focused) {
      box(x, y, w, 1, "#e4e9ed");
      box(x, y + h - 2, w, 2, "#ff2844");
    }
    box(x + 1, y + 1, w - 2, h - (focused ? 3 : 2), "#0a0a0a");
    const random = seeded(77 + id * 31);
    for (let row = y + 6; row < y + h - 6; row += 6) {
      let at = x + 6 + Math.floor(random() * 3) * 6;
      for (let word = 0; word < 4; word++) {
        const wide = 6 + Math.floor(random() * 16);
        const ink = random() < 0.5 ? "#cbc7be" : INKS[Math.floor(random() * 6)];
        if (at + wide > x + w - 6) break;
        box(at, row, wide, 2, ink);
        at += wide + 4;
      }
    }
  }
  animate(frame, (dt, t) => {
    box(0, 0, 220, 160, "#0a0a0a");
    for (let i = 0; i < 7; i++) box(24, 26 + i * 18, 172, 1, "#121110");
    // An empty desktop is only the blade.
    if (!windows.length) {
      const sway = calm.matches ? 0 : Math.round(Math.sin(t * 1.3));
      box(109 + sway, 18, 2, 12, "#99948c");
      for (let i = 0; i < 100; i++) {
        const deep = 18 + Math.floor(i * 0.42);
        box(60 + i + sway, 30, 1, deep, i % 9 ? "#8a949c" : "#565d63");
        box(60 + i + sway, 30 + deep - 3, 1, 3, i > 70 ? "#ff2844" : "#e4e9ed");
      }
    }
    windows.forEach((win, i) => {
      const goal = layout(windows.length, i);
      const quick = calm.matches ? 1 : Math.min(1, dt * 16);
      win.at = win.at?.map((v, k) => mix(v, goal[k], quick)) ?? goal;
      win.drop = calm.matches ? 0 : Math.max(0, win.drop - dt * 3.4);
      const [x, y, w, h] = win.at;
      const lift = (1 - (1 - win.drop) ** 2) * (y + h);
      win.hang = [x, y - lift, w, h];
      for (const rope of [x + 8, x + w - 10])
        box(rope, 16, 2, Math.max(0, y - lift - 16), "#7d7870");
    });
    windows.forEach((win, i) =>
      drawWindow(win.hang, win, i === windows.length - 1),
    );
    falling = falling.filter((win) => {
      win.fall += dt * 3;
      const [x, y, w, h] = win.at;
      drawWindow([x, y + win.fall ** 2 * 170, w, h], win, false);
      return win.fall < 1 && !calm.matches;
    });
    // Posts, beam and the channel at the bottom stay in front.
    box(0, 0, 220, 6, "#0a0a0a");
    for (const x of [10, 198]) {
      box(x, 6, 12, 154, "#565d63");
      box(x, 6, 2, 154, "#8a949c");
      box(x + 9, 6, 3, 154, "#3a4147");
    }
    box(4, 6, 212, 11, "#6d7780");
    box(4, 6, 212, 2, "#aab4be");
    box(4, 15, 212, 2, "#3a4147");
    box(10, 142, 200, 18, "#565d63");
    box(10, 142, 200, 2, "#8a949c");
    for (let i = -11; i <= 11; i++) {
      const deep = Math.round(Math.sqrt(121 - i * i));
      box(110 + i, 142, 1, deep, "#0a0a0a");
    }
  });
  const SCALPEL = [
    ["error", "#ff2844"],
    ["warning", "#e3ab55"],
    ["ok and strings", "#a9b894"],
    ["advice", "#93aec4"],
    ["keywords", "#d98a94"],
    ["types", "#d9bd93"],
    ["effects", "#ff7584"],
    ["plain text", "#edece7"],
  ];
  $(".bl-scalpel ul").innerHTML = SCALPEL.map(
    ([role, ink]) =>
      `<li style="--ink:${ink}"><i></i><span>${role}<small>${ink}</small></span></li>`,
  ).join("");
  openWindow();
  openWindow();
  write();
  press();
  pick(floor);
}
