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
      desc: "Tuxedo Qat watches bird TV without a Google login or algorithm.",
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
      desc: "Conductor Tabby traces your Wi-Fi packets from AP to Pi-hole.",
      vend: "Ginger Tabby derailed into the chute with the red packet locomotive.",
      visit: "Back from squelch. Conductor Tabby reports all hops green.",
    },
    {
      code: "A3",
      name: "qberrypi",
      issue: "Every screen in my house is advertising the same local sardine.",
      answer: "The manager has a financial interest in the sardine.",
      cat: "Calico Bouncer",
      desc: "Calico Qat guards the Raspberry Pi 3 B+ and swats house ads.",
      vend: "Calico Qat dropped in and pinned a stray AD box to the tray.",
      visit: "Back from qberrypi. Calico Qat blocked 412 ads while you played.",
    },
    {
      code: "A4",
      name: "qonifer",
      issue: "The kitten in my snow globe won’t come down from the tree.",
      answer: "We sent a second kitten. We now need a ladder.",
      cat: "Snow-White Qat",
      desc: "Snow-White Qat pokes the live Android pine-tree snow globe.",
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
      desc: "Fluffy Persian tests motherboard and Arc fan curves the hard way.",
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
      desc: "Void Qat loafs on the Intel Arc card. Ask for 190 W and get 149.9 W.",
      vend: "Void Qat hauled the warm 149.9 W GPU into the center of the chute.",
      visit: "Back from qarc. Void Qat confirms PL2 is still 149.9 W forever.",
    },
    {
      code: "B3",
      name: "omarchy-oc",
      issue: "I asked my CPU for two plus two and it sent back five.",
      answer: "Our accounting department wants to hire it.",
      cat: "Goggled Siamese",
      desc: "Siamese Qat wears safety goggles to tune Ryzen and Arc from the bar.",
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
      desc: "Tortie Qat naps on backlit laptop keys and tests lid-close rules.",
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

  const cabinet = root.querySelector(".qmatq-cabinet");
  const bays = [...root.querySelectorAll(".qmatq-bay")];
  const keys = [...root.querySelectorAll("[data-select-slot]")];
  const stageBtns = [...root.querySelectorAll("[data-vend-slot]")];
  const chuteWrap = root.querySelector(".qmatq-chute-wrap");
  const chuteBtn = root.querySelector(".qmatq-chute-btn");
  const chuteTag = root.querySelector(".qmatq-chute-tag");
  const chuteHint = root.querySelector(".qmatq-chute-hint");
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
  let shakeTimer = 0;
  const crankTimers = new Map();
  let dropTimer = 0;

  function flashClass(el, cls, ms, prevTimer) {
    if (prevTimer) clearTimeout(prevTimer);
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    return setTimeout(() => el.classList.remove(cls), ms);
  }

  function syncChrome() {
    const count = vended.size;
    const isFull = count === QATS.length;
    root.dataset.hasChute = count > 0 ? "1" : "0";
    root.dataset.hasCoffee = hasCoffee || isFull ? "1" : "0";
    root.dataset.full = isFull ? "1" : "0";
    if (isFull) root.dataset.coffeeCue = "1";

    ledCount.textContent = count + "/8";

    bays.forEach((bay, i) => {
      const isDown = vended.has(i);
      bay.dataset.selected = i === selected ? "true" : "false";
      bay.dataset.vended = isDown ? "true" : "false";
    });

    stageBtns.forEach((btn, i) => {
      const qat = QATS[i];
      btn.setAttribute(
        "aria-label",
        vended.has(i)
          ? "Return " + qat.cat + " to " + qat.code
          : "Vend " + qat.cat + " from " + qat.code + " · " + qat.name,
      );
    });
    keys.forEach((key, i) => {
      key.setAttribute("aria-label", QATS[i].code + " · " + QATS[i].name);
      key.setAttribute("aria-pressed", i === selected ? "true" : "false");
      key.dataset.vended = vended.has(i) ? "true" : "false";
    });

    chuteQats.forEach((g) => {
      const idx = Number(g.dataset.chuteQat);
      g.dataset.here = vended.has(idx) ? "1" : "0";
    });

    if (count === 0) {
      chuteTag.textContent = "CHUTE · 0/8 QATS";
      chuteHint.textContent =
        "Click a project name to play, or click a qat to vend it";
      chuteBtn.setAttribute(
        "aria-label",
        "Push the closed chute flap to summon a qat",
      );
    } else if (!isFull) {
      chuteTag.textContent = "CHUTE · " + count + "/8 QATS";
      chuteHint.textContent =
        count === 7
          ? "One qat left upstairs. Tap the tray to pet the other seven."
          : "Tap the tray to pet. " + (8 - count) + " qats still upstairs.";
      chuteBtn.setAttribute(
        "aria-label",
        count === 1
          ? "Pet the qat in the tray"
          : "Pet the " + count + " qats in the tray",
      );
    } else {
      chuteTag.textContent = "FULL PILEUP · 8/8";
      chuteHint.textContent =
        "All 8 qats claimed the 53°C chute! Click the pile to pet them all";
      chuteBtn.setAttribute(
        "aria-label",
        "Pet all 8 qats piled up in the pickup chute",
      );
    }
  }

  function selectSlot(idx, announce) {
    selected = idx;
    const q = QATS[idx];
    ledOpen.dataset.project = q.name;
    ledOpen.setAttribute("href", q.name + ".html");
    ledOpen.textContent = q.name + " →";
    if (announce) {
      ledCode.textContent = "BAY · " + q.code;
      ledMsg.textContent = vended.has(idx)
        ? q.cat +
          " is downstairs in the chute. Click its bay to coax it back up, or open " +
          q.name +
          "."
        : q.desc;
    }
    syncChrome();
  }

  function vendSlot(idx) {
    selectSlot(idx, false);
    const q = QATS[idx];
    if (vended.has(idx)) {
      vended.delete(idx);
      root.dataset.purr = "0";
      crankTimers.set(
        idx,
        flashClass(bays[idx], "is-cranking", 300, crankTimers.get(idx)),
      );
      ledCode.textContent = "BACK · " + q.code;
      ledMsg.textContent = q.cat + " hopped back up to bay " + q.code + ".";
      syncChrome();
      return;
    }

    vended.add(idx);
    crankTimers.set(
      idx,
      flashClass(bays[idx], "is-cranking", 300, crankTimers.get(idx)),
    );
    dropTimer = flashClass(chuteWrap, "is-drop", 260, dropTimer);

    if (vended.size === QATS.length) {
      hasCoffee = true;
      root.dataset.purr = "1";
      root.dataset.coffeeCue = "1";
      shakeTimer = flashClass(cabinet, "is-shaking", 330, shakeTimer);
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
      root.dataset.coffeeCue = "1";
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
      selectSlot(idx, true);
    });
  });

  stageBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      vendSlot(Number(btn.dataset.vendSlot));
    });
  });

  vendBtn.addEventListener("click", () => {
    const target = nextUpstairs(selected);
    if (target === -1) {
      petChute();
    } else {
      vendSlot(target);
    }
  });

  pspsBtn.addEventListener("click", () => {
    shakeTimer = flashClass(cabinet, "is-shaking", 330, shakeTimer);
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
    root.dataset.coffeeCue = "1";
    if (vended.size === 0) {
      vendSlot(selected);
      ledCode.textContent = "C0 · COFFEE";
      ledMsg.textContent =
        "Steaming cup landed on the tray, luring " +
        QATS[selected].cat +
        " down. Real coffee is at Buy q a coffee ↗.";
    } else {
      root.dataset.purr = "1";
      dropTimer = flashClass(chuteWrap, "is-drop", 260, dropTimer);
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
    root.dataset.coffeeCue = "0";
    selectSlot(0, false);
    ledCode.textContent = "RESTOCKED";
    ledMsg.textContent =
      "All 8 qats climbed back into their glass bays. Click a project name to play or hit VEND.";
    syncChrome();
  });

  root.addEventListener("visit", (e) => {
    const slug = e && e.detail;
    const idx = QATS.findIndex((q) => q.name === slug);
    if (idx === -1) return;
    bays[idx].dataset.visited = "true";
    selectSlot(idx, false);
    ledCode.textContent = "PLAYED · " + QATS[idx].code;
    ledMsg.textContent = QATS[idx].visit;
    syncChrome();
  });

  selectSlot(0, false);
  setupManager(root.querySelector(".manager-call"), QATS, () => selected);
  root.hidden = false;
})();
