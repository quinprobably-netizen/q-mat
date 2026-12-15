(() => {
  const root = document.querySelector(".qmatq");
  const QATS = [
    {
      code: "A1",
      name: "torquil",
      issue:
        "I clicked one bird video. It’s been eleven days. Everything is birds.",
      answer: "The manager would like the link.",
      cat: "Tuxedo Qat",
      vend: "Tuxedo Qat slid down with the mini CRT. Still refuses to log in.",
      visit:
        "Back from torquil. Tuxedo Qat subscribed you to zero cat algorithms.",
    },
    {
      code: "A2",
      name: "squelch",
      issue: "My Wi-Fi says connected. The technician is chewing the cable.",
      answer: "Management confirms the cable is delicious.",
      cat: "Ginger Tabby",
      vend: "Ginger Tabby derailed into the chute with the red packet locomotive.",
      visit: "Back from squelch. Conductor Tabby reports all hops green.",
    },
    {
      code: "A3",
      name: "qberrypi",
      issue: "Every screen in my house is advertising the same local sardine.",
      answer: "The manager has a financial interest in the sardine.",
      cat: "Calico Bouncer",
      vend: "Calico Qat dropped in and pinned a stray AD box to the tray.",
      visit: "Back from qberrypi. Calico Qat blocked 412 ads while you played.",
    },
    {
      code: "A4",
      name: "qonifer",
      issue: "The kitten in my snow globe won’t come down from the tree.",
      answer: "We sent a second kitten. We now need a ladder.",
      cat: "Snow-White Qat",
      vend: "Snow-White Qat tumbled into the chute holding its lit snow globe.",
      visit:
        "Back from qonifer. Snow-White Qat still has snowflakes on its ears.",
    },
    {
      code: "B1",
      name: "omarchy-fans",
      issue: "The fan curve works. My orange qat is over international waters.",
      answer: "We’ve notified air traffic control.",
      cat: "Fluffy Persian",
      vend: "Fluffy Persian escaped the wind tunnel and claimed the upper ledge.",
      visit:
        "Back from omarchy-fans. Fluffy Persian appreciates the quieter curve.",
    },
    {
      code: "B2",
      name: "qarc",
      issue: "My GPU keeps hitting a 150 W wall. Is this a political issue?",
      answer: "Management has opened negotiations with the firmware.",
      cat: "Void Qat",
      vend: "Void Qat hauled the warm 149.9 W GPU into the center of the chute.",
      visit: "Back from qarc. Void Qat confirms PL2 is still 149.9 W forever.",
    },
    {
      code: "B3",
      name: "omarchy-oc",
      issue: "I asked my CPU for two plus two and it sent back five.",
      answer: "Our accounting department wants to hire it.",
      cat: "Goggled Siamese",
      vend: "Goggled Siamese hopped onto the chute shelf to audit the voltage.",
      visit: "Back from omarchy-oc. Siamese Qat kept the safety net intact.",
    },
    {
      code: "B4",
      name: "omarchy-power-plugin",
      issue: "I close the laptop to play music. Now the lid is purring.",
      answer:
        "Your laptop is in a committed relationship. Please give it space.",
      cat: "Tortie Qat",
      vend: "Tortie Qat brought the glowing keyboard downstairs for a warm nap.",
      visit:
        "Back from omarchy-power-plugin. Tortie Qat typed jjjjjjjj while you left.",
    },
  ];

  const PILE_LINES = [
    "mrrp! All 8 qats share the 53 °C backplate. They slid out a hot coffee for q.",
    "8/8 purr chorus! Every case fan spun down to 0 RPM out of respect.",
    "Void Qat and Tortie Qat audited the tray: 149.9 W warm, 0 ads, 1 coffee.",
    "The whole pileup blinked slowly in unison. Real mug lives at Buy q a coffee ↗.",
  ];

  drawSkyline(root.querySelector(".skyline"));
  const manager = root.querySelector(".manager-call");
  manager.prepend(
    document.querySelector("#service .counter svg").cloneNode(true),
  );
  const camera = root.querySelector(".camera");
  const description = root.querySelector(".description");
  const bays = [...root.querySelectorAll(".qmatq-bay")];
  const keys = [...root.querySelectorAll("[data-select-slot]")];
  const links = bays.map((bay) => bay.querySelector(".qmatq-project-link"));
  const slot = root.querySelector(".slot");
  const chuteBtn = root.querySelector(".qmatq-chute-btn");
  const chuteQats = [...root.querySelectorAll("[data-chute-qat]")];
  const ledCode = root.querySelector(".qmatq-led-code");
  const ledCount = root.querySelector(".qmatq-led-count");
  const ledMsg = root.querySelector(".qmatq-led-msg");
  const ledOpen = root.querySelector(".qmatq-led-open");
  const vendBtn = root.querySelector(".qmatq-btn-vend");
  const pspsBtn = root.querySelector(".qmatq-btn-psps");
  const coffeeBtn = root.querySelector("[data-coffee-vend]");
  const restockBtn = root.querySelector("[data-restock]");

  const vended = new Set();
  let selected = 0;
  let hasCoffee = false;
  let purrCount = 0;
  let previewIndex = -1;
  function syncChrome() {
    const count = vended.size;
    root.dataset.hasChute = count ? "1" : "0";
    root.dataset.hasCoffee = hasCoffee ? "1" : "0";
    root.dataset.full = count === QATS.length ? "1" : "0";
    ledCount.textContent = count + "/8";
    const qat = QATS[selected];
    if (previewIndex !== selected) {
      previewIndex = selected;
      camera.replaceChildren(
        keys[selected].querySelector("svg").cloneNode(true),
      );
      description.textContent = slot.querySelector(
        `[data-page="${qat.name}"]`,
      ).dataset.description;
      ledOpen.dataset.project = qat.name;
      ledOpen.href = qat.name + ".html";
      ledOpen.textContent = "▶ Run " + qat.name;
    }
    vendBtn.textContent = vended.has(selected) ? "Return qat" : "Vend qat";
    camera.setAttribute(
      "aria-label",
      (vended.has(selected) ? "Return " : "Vend ") + qat.cat,
    );
    keys.forEach((key, i) => {
      const active = slot.hidden
        ? selected === i
        : links[i].hasAttribute("aria-current");
      key.setAttribute("aria-pressed", String(active));
      key.setAttribute(
        "aria-controls",
        slot.hidden ? "qat-cam" : "project-slot",
      );
      key.setAttribute(
        "aria-label",
        (slot.hidden ? "Inspect " : "Run ") +
          QATS[i].code +
          " · " +
          QATS[i].name,
      );
      bays[i].dataset.selected = String(active);
      bays[i].dataset.vended = String(vended.has(i));
    });
    for (const g of chuteQats)
      g.dataset.here = vended.has(Number(g.dataset.chuteQat)) ? "1" : "0";
    chuteBtn.setAttribute(
      "aria-label",
      count
        ? "Pet the " + count + (count === 1 ? " qat" : " qats") + " in the tray"
        : "Push to summon " + qat.cat,
    );
  }

  function selectSlot(idx, announce) {
    selected = idx;
    const q = QATS[idx];
    if (announce) {
      ledCode.textContent = "BAY · " + q.code;
      ledMsg.textContent = vended.has(idx)
        ? q.cat +
          " is downstairs in the chute. Choose Return qat to bring it back."
        : q.cat + " on duty. Run " + q.name + " or vend the qat.";
    }
    syncChrome();
  }

  function vendSlot(idx) {
    selected = idx;
    const q = QATS[idx];
    if (vended.has(idx)) {
      vended.delete(idx);
      root.dataset.purr = "0";
      ledCode.textContent = "BACK · " + q.code;
      ledMsg.textContent = q.cat + " hopped back up to bay " + q.code + ".";
      syncChrome();
      return;
    }

    vended.add(idx);

    if (vended.size === QATS.length) {
      hasCoffee = true;
      root.dataset.purr = "1";
      ledCode.textContent = "FULL · 8/8";
      ledMsg.textContent =
        "Full 8-qat pileup! All shelves emptied onto the warm 53 °C tray and pushed out a coffee.";
    } else {
      root.dataset.purr = "0";
      ledCode.textContent = "VEND · " + q.code;
      ledMsg.textContent = q.vend;
    }
    syncChrome();
  }

  function nextUpstairs(startIdx) {
    for (let step = 0; step < QATS.length; step++) {
      const i = (startIdx + step) % QATS.length;
      if (!vended.has(i)) return i;
    }
    return -1;
  }

  function petChute() {
    if (vended.size === 0) {
      vendSlot(selected);
      return;
    }
    purrCount += 1;
    root.dataset.purr =
      root.dataset.purr === "1" && vended.size < QATS.length ? "0" : "1";
    if (vended.size === QATS.length) {
      const line = PILE_LINES[(purrCount - 1) % PILE_LINES.length];
      ledCode.textContent = "PURR · 8/8";
      ledMsg.textContent = line;
    } else {
      ledCode.textContent = "PURR · " + vended.size + "/8";
      ledMsg.textContent =
        vended.size === 1
          ? "mrrp. One qat purring in the chute — vend more to start a pileup."
          : "mrrp! " +
            vended.size +
            " qats purring in harmony. " +
            (8 - vended.size) +
            " still watching from upstairs.";
    }
    syncChrome();
  }

  keys.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.selectSlot);
      if (!slot.hidden) links[idx].click();
      else selectSlot(idx, true);
    });
  });

  camera.onclick = vendBtn.onclick = () => vendSlot(selected);

  pspsBtn.addEventListener("click", () => {
    const target = nextUpstairs(selected);
    if (target !== -1) {
      vendSlot(target);
      root.dataset.purr = "1";
      if (vended.size < QATS.length) {
        ledCode.textContent = "PSPSPS · " + QATS[target].code;
        ledMsg.textContent =
          "pspsps worked! " +
          QATS[target].cat +
          " bounded down into the chute, ears perked.";
      }
      syncChrome();
    } else {
      petChute();
    }
  });

  coffeeBtn.addEventListener("click", () => {
    hasCoffee = true;
    if (vended.size === 0) {
      vendSlot(selected);
      ledCode.textContent = "C0 · COFFEE";
      ledMsg.textContent =
        "Steaming cup landed on the tray, luring " +
        QATS[selected].cat +
        " down. Real coffee is at Buy q a coffee ↗.";
    } else {
      root.dataset.purr = "1";
      ledCode.textContent = "C0 · SERVED";
      ledMsg.textContent =
        "The qats nudged a hot paper cup to the chute rim. Real coffee lives at Buy q a coffee ↗.";
    }
    syncChrome();
  });

  chuteBtn.addEventListener("click", () => {
    petChute();
  });

  restockBtn.addEventListener("click", () => {
    vended.clear();
    hasCoffee = false;
    purrCount = 0;
    root.dataset.purr = "0";
    selected = 0;
    ledCode.textContent = "RESTOCKED";
    ledMsg.textContent =
      "All 8 qats are back on duty. Pick a file or type help.";
    syncChrome();
  });

  root.addEventListener("visit", (e) => {
    const slug = e && e.detail;
    const idx = QATS.findIndex((q) => q.name === slug);
    if (idx === -1) return;
    bays[idx].dataset.visited = "true";
    selected = idx;
    ledCode.textContent = "PLAYED · " + QATS[idx].code;
    ledMsg.textContent = QATS[idx].visit;
    syncChrome();
  });

  root.addEventListener("view", ({ detail }) => {
    const idx = QATS.findIndex((q) => q.name === detail);
    links.forEach((link, i) => {
      if (idx === i) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    if (idx < 0) syncChrome();
    if (idx >= 0) {
      selectSlot(idx, false);
      ledCode.textContent = "RUN · " + QATS[idx].code;
      ledMsg.textContent = QATS[idx].cat + " on duty. Type help for commands.";
    } else if (detail === "desk") {
      ledCode.textContent = "DESK";
      ledMsg.textContent = "Pick an object on the desk or type a command.";
    } else if (ledCode.textContent === "DESK") {
      ledCode.textContent = "READY";
      ledMsg.textContent = "Pick a file to play. Type help for commands.";
    }
  });
  root.querySelector(".hotline").onclick = () => manager.click();
  selectSlot(0, false);
  setupManager(manager, QATS, () => selected);
  setupShell(root, QATS, () => selected, selectSlot, vendSlot);
  root.hidden = false;
})();
