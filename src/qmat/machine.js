(() => {
  const root = document.querySelector(".qmatq");
  const workbench = document.querySelector("#workbench");
  const get = (s) => root.querySelector(s);
  const all = (s) => [...root.querySelectorAll(s)];
  const sky = get(".skyline");
  const tabs = all(".areas [role=tab]");
  const lists = all(".listing");
  const bays = all(".qmatq-bay");
  const keys = all("[data-select-slot]");
  const links = bays.map((bay) => bay.querySelector(".qmatq-project-link"));
  const slot = get(".slot");
  const camera = get(".camera");
  const runLink = get(".qmatq-led-open");
  const vendBtn = get(".qmatq-btn-vend");
  const chute = get(".qmatq-chute-btn");
  const manager = get(".manager-call");
  const log = get(".log");
  const code = get(".qmatq-led-code");
  const vended = get(".vended");
  const restockBtn = get("[data-restock]");
  const PILE_LINES = [
    "mrrp! All 32 are downstairs. They slid out a hot coffee for q.",
    "32/32 purr chorus! Every case fan spun down to 0 RPM out of respect.",
    "The pile took a vote. Nobody is going back upstairs.",
    "The whole pileup blinked slowly in unison. The real mug lives at Buy q a coffee ↗.",
  ];

  let wing;
  let selected = 0;
  // Nothing on the list is picked when you walk up to the desk.
  let atDesk = false;
  let camAge = 0;
  // Everyone in the tray, in the order they came down.
  const pile = [];
  let cup = null;
  let purring = 0;
  let pets = 0;

  const project = (index) => PROJECTS[index];
  const who = (index) => project(index).name + "’s qat";
  const isOut = (index) => pile.some((qat) => qat.index === index);
  const inWing = (name) =>
    PROJECTS.flatMap((p, i) => (p.wing === name ? [i] : []));

  /// Everything the shell says stays on screen until it scrolls away.
  function say(text, heading) {
    const line = document.createElement("div");
    line.append(text);
    log.append(line);
    while (log.children.length > 60) log.firstChild.remove();
    log.scrollTop = log.scrollHeight;
    if (heading) code.textContent = heading;
    return line;
  }

  /// Point a link at a game, the Blood page, a bench card or a repository.
  function pointLink(link, p) {
    link.href = p.href;
    if (p.kind === "repo") {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      delete link.dataset.project;
    } else {
      link.removeAttribute("target");
      link.dataset.project = p.slug;
    }
  }

  function syncChrome() {
    const count = pile.length;
    const p = project(selected);
    const out = isOut(selected);
    root.dataset.hasChute = count ? "1" : "0";
    root.dataset.hasCoffee = cup ? "1" : "0";
    root.dataset.full = count === PROJECTS.length ? "1" : "0";
    get(".qmatq-led-count").textContent = count + "/" + PROJECTS.length;
    restockBtn.disabled = !count && !cup;
    // The tray is a long way down on a phone, so the camera says it too.
    vended.hidden = !count;
    if (count)
      vended.textContent = `↓ ${who(pile.at(-1).index)} · ${count}/${PROJECTS.length} in the tray`;
    get(".description").textContent = p.description;
    pointLink(runLink, p);
    runLink.textContent = {
      play: "▶ Run " + p.name,
      blood: "Open the Blood page",
      bench: "Open the bench card",
      repo: "Open on GitHub ↗",
    }[p.kind];
    vendBtn.textContent = out ? "Return qat" : "Vend qat";
    camera.setAttribute(
      "aria-label",
      (out ? "Return " : "Vend ") + who(selected),
    );
    keys.forEach((key, i) => {
      const active = selected === i && !atDesk;
      key.setAttribute("aria-pressed", String(active));
      key.setAttribute(
        "aria-controls",
        slot.hidden ? "qat-cam" : "project-slot",
      );
      key.setAttribute(
        "aria-label",
        (slot.hidden ? "Inspect " : "Open ") +
          project(i).code +
          " · " +
          project(i).name,
      );
      bays[i].dataset.selected = String(active);
      bays[i].dataset.vended = String(isOut(i));
    });
    chute.setAttribute(
      "aria-label",
      count
        ? "Pet the " + count + (count === 1 ? " qat" : " qats") + " in the tray"
        : "Push to summon " + who(selected),
    );
  }

  function selectSlot(index) {
    if (index !== selected) camAge = 0;
    selected = index;
    atDesk = false;
    if (project(index).wing !== wing) showWing(project(index).wing);
    code.textContent = "BAY · " + project(index).code;
    syncChrome();
  }

  /// Show another file area and pick its first file. An open view keeps its
  /// own colors and stays open, and its file stays marked as the current one.
  function showWing(name) {
    if (name === wing) return;
    const first = wing === undefined;
    wing = name;
    workbench.dataset.wing = name;
    tabs.forEach((tab) => {
      const on = tab.dataset.wing === name;
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
    });
    lists.forEach((list) => (list.hidden = list.dataset.wing !== name));
    const tab = tabs.find((t) => t.dataset.wing === name);
    get(".files h2").textContent =
      "0" + (tabs.indexOf(tab) + 1) + " / " + tab.firstChild.data.slice(2);
    if (first) {
      drawSkyline(sky, name);
      sky.dataset.wing = name;
    } else dissolveSkyline(sky, name);
    if (project(selected).wing !== name) selectSlot(inWing(name)[0]);
  }

  function vendSlot(index) {
    const p = project(index);
    selectSlot(index);
    const seat = pile.findIndex((qat) => qat.index === index);
    if (seat >= 0) {
      pile.splice(seat, 1);
      purring = 0;
      say(
        who(index) + " hopped back up to bay " + p.code + ".",
        "BACK · " + p.code,
      );
    } else {
      pile.push({ index, x: null, y: -8, speed: 0 });
      say(p.vend ?? who(index) + " slid down.", "VEND · " + p.code);
      if (pile.length === PROJECTS.length) {
        serveCoffee();
        purring = 3;
        say(PILE_LINES[0], "FULL · 32/32");
      }
    }
    syncChrome();
  }
  const serveCoffee = () => (cup = { y: -12, speed: 0 });

  function pet() {
    if (!pile.length) return vendSlot(selected);
    purring = 3;
    const count = pile.length;
    say(
      count === PROJECTS.length
        ? PILE_LINES[++pets % PILE_LINES.length]
        : count === 1
          ? "mrrp. One qat purring in the tray. Vend more to start a pileup."
          : `mrrp! ${count} qats purring. ${PROJECTS.length - count} still watching from upstairs.`,
      `PURR · ${count}/${PROJECTS.length}`,
    );
  }

  /// The next qat who is still upstairs, from this file area if there is one.
  function pspsps() {
    const here = inWing(wing);
    const from = here.indexOf(selected);
    const order = [
      ...here.slice(Math.max(0, from)),
      ...here,
      ...PROJECTS.keys(),
    ];
    const next = order.find((index) => !isOut(index));
    if (next === undefined) return pet();
    vendSlot(next);
    purring = 3;
  }

  function coffee() {
    if (!pile.length) vendSlot(selected);
    serveCoffee();
    say(
      "A hot paper cup landed in the tray. Real coffee lives at Buy q a coffee ↗.",
      "C0 · SERVED",
    );
    syncChrome();
  }

  function restock() {
    pile.length = 0;
    cup = null;
    purring = pets = 0;
    // The button is about to switch itself off.
    if (document.activeElement === restockBtn)
      chute.focus({ preventScroll: true });
    say("All 32 qats are back on duty. Pick a file or type help.", "RESTOCKED");
    selectSlot(inWing(wing)[0]);
    code.textContent = "RESTOCKED";
  }

  tabs.forEach((tab, i) => {
    tab.onclick = () => showWing(tab.dataset.wing);
    tab.onkeydown = (e) => {
      const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (!step) return;
      e.preventDefault();
      const next = tabs[(i + step + tabs.length) % tabs.length];
      next.focus();
      next.click();
    };
  });
  bays.forEach((bay, i) => {
    const art = bay.querySelector(".pic").getContext("2d");
    art.drawImage(projectArt(project(i).slug), 0, 0);
    // With a view open, a picture opens its project the way its name does.
    // A repository leaves the site, so that takes the name itself.
    keys[i].onclick = () => {
      if (!slot.hidden && project(i).kind !== "repo") return links[i].click();
      selectSlot(i);
      if (!slot.hidden)
        say(project(i).name + ". " + project(i).description, "BAY");
    };
    bay.onclick = (e) => {
      if (!e.target.closest("a, button")) keys[i].click();
    };
  });
  camera.onclick = vendBtn.onclick = () => vendSlot(selected);
  get(".qmatq-btn-psps").onclick = pspsps;
  get("[data-coffee-vend]").onclick = coffee;
  restockBtn.onclick = restock;
  chute.onclick = pet;
  get(".hotline").onclick = () => manager.click();

  root.addEventListener("visit", (e) => {
    const index = PROJECTS.findIndex((p) => p.slug === e.detail);
    if (index < 0) return;
    const p = project(index);
    bays[index].dataset.visited = "true";
    say(
      "Back from " + p.name + "." + (p.visit ? " " + p.visit : ""),
      (p.kind === "play" ? "PLAYED · " : "SEEN · ") + p.code,
    );
  });
  root.addEventListener("view", ({ detail: { page, slug } }) => {
    const index = PROJECTS.findIndex((p) => p.slug === slug);
    links.forEach((link, i) => {
      if (index === i) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    if (index >= 0) {
      slot.dataset.wing = project(index).wing;
      selectSlot(index);
      code.textContent = "RUN · " + project(index).code;
    } else {
      slot.dataset.wing = page === "blood" ? "blood" : "public";
      if (page === "blood") showWing("blood");
      if (page === "desk") code.textContent = "DESK";
      else if (code.textContent === "DESK") code.textContent = "READY";
      atDesk = page === "desk";
      syncChrome();
    }
  });

  Object.assign(bbs, {
    skies: SKIES,
    vend: (slug) => vendSlot(PROJECTS.findIndex((p) => p.slug === slug)),
    isOut: (slug) => pile.some((qat) => project(qat.index).slug === slug),
  });

  // The camera. A tube, the project on the left and whoever guards it.
  const cam = camera.firstChild.getContext("2d");
  animate(
    camera,
    (dt, t) => {
      camAge += dt;
      const paint = SKIES[wing];
      const p = project(selected);
      const rect = (x, y, w, h, color) => {
        cam.fillStyle = color;
        cam.fillRect(x, y, w, h);
      };
      rect(0, 0, 120, 62, paint.far[2]);
      rect(4, 4, 112, 46, paint.sky[2]);
      for (let y = 8; y < 44; y += 7) rect(46, y, 28, 1, paint.sky[3]);
      rect(4, 50, 112, 8, paint.sky[1]);
      rect(4, 50, 112, 1, paint.sky[5]);
      const drop = calm.matches ? 0 : Math.max(0, 3 - camAge * 14);
      stampSprite(cam, projectArt(p.slug), 12, 26 - drop, 2);
      if (isOut(selected)) pixelText(cam, "OUT", 80, 36, paint.star[2]);
      else {
        const napping = camAge > 9;
        const pose = napping ? "nap" : t % 4.2 < 0.16 ? "blink" : "sit";
        drawQat(cam, p.coat, pose, 88, 50, 2);
        if (napping)
          pixelText(
            cam,
            "z",
            104 + Math.round(Math.sin(t) * 2),
            18 - Math.floor((t * 3) % 5),
            paint.star[0],
          );
      }
      for (let y = 0; y < 62; y += 2) rect(0, y, 120, 1, "#0003");
    },
    15,
  );

  // The tray. Qats fall in, bounce once and stack up in rows.
  const CUP =
    ".wwwwwww./wwwwwwwww/.oooooo.w/.oyyyyo.w/.oooooow./.wwwwww../..wwww...";
  const HEART = ".r.r./rrrrr/rrrrr/.rrr./..r..";
  const tray = chute.firstChild;
  animate(
    chute,
    (dt, t) => {
      const paint = SKIES[wing];
      const boxW = tray.clientWidth,
        boxH = tray.clientHeight;
      let scale = 3,
        perRow = 1;
      for (; scale > 0; scale--) {
        perRow = Math.max(1, Math.floor((boxW / scale - 40) / 23));
        const rows = Math.ceil(pile.length / perRow);
        // The words on an empty tray need some room around them.
        if (scale === 3 && !pile.length && (boxW < 372 || boxH < 84)) continue;
        if (rows * 8 + 18 <= boxH / scale || scale === 1) break;
      }
      const w = Math.max(1, Math.round(boxW / scale)),
        h = Math.max(1, Math.round(boxH / scale));
      if (tray.width !== w || tray.height !== h) {
        tray.width = w;
        tray.height = h;
      }
      const g = tray.getContext("2d");
      const rect = (x, y, a, b, color) => {
        g.fillStyle = color;
        g.fillRect(x, y, a, b);
      };
      rect(0, 0, w, h, paint.far[2]);
      rect(2, 2, w - 4, h - 9, paint.sky[2]);
      rect(0, h - 7, w, 7, paint.sky[4]);
      rect(0, h - 7, w, 1, paint.sky[6]);
      const floor = h - 7;
      const fall = (body, rest) => {
        body.speed += dt * 260;
        body.y = Math.min(rest, body.y + body.speed * dt);
        if (body.y === rest)
          body.speed = body.speed > 60 && !calm.matches ? -body.speed * 0.3 : 0;
        if (calm.matches) body.y = rest;
      };
      if (!pile.length) {
        const x = w / 2 - 58,
          y = (h - 7) / 2 - 7;
        pixelText(g, "PUSH", x, y, paint.lit[0], 2);
        pixelText(g, "vend a qat", x + 56, y + 6, paint.star[0]);
      }
      purring = Math.max(0, purring - dt);
      if (cup) {
        fall(cup, floor);
        const image = sprite(CUP, PAL, "cup");
        stampSprite(g, image, w - 16, cup.y - image.height);
        if (cup.y === floor)
          for (const i of [0, 1])
            rect(
              w - 14 + i * 3 + Math.round(Math.sin(t * 2 + i)),
              floor - 12 + (i % 2),
              1,
              3,
              paint.star[1],
            );
      }
      pile.forEach((qat, i) => {
        const row = Math.floor(i / perRow);
        const x = 15 + (i % perRow) * 23 + (row % 2) * 8;
        qat.x = qat.x === null ? x : mix(qat.x, x, Math.min(1, dt * 9));
        fall(qat, floor - row * 8);
        const pose = purring ? "nap" : i % 3 === 1 ? "loaf" : "sit";
        drawQat(g, project(qat.index).coat, pose, qat.x, qat.y, 1, i % 2 === 1);
        if (purring && i % 2 === 0)
          stampSprite(
            g,
            sprite(HEART, { r: paint.lit[0] }, "heart" + paint.lit[0]),
            qat.x - 2 + Math.sin(t * 3 + i) * 3,
            qat.y - 18 - (3 - purring) * 5,
          );
      });
    },
    15,
  );

  manager.prepend(
    document.querySelector("#service .counter svg").cloneNode(true),
  );
  const board = {
    selectSlot,
    showWing,
    vendSlot,
    pointLink,
    pspsps,
    pet,
    coffee,
    restock,
    say,
    selected: () => selected,
    wing: () => wing,
    inWing,
    keys,
    run: () => runLink.click(),
    manager: () => manager.click(),
  };
  setupManager(manager, board);
  setupShell(root, board);
  showWing("public");
  code.textContent = "READY · A1";
  say("Pick a file, or type help.");
  syncChrome();
  root.hidden = false;
})();
