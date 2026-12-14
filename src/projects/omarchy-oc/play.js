function play(root) {
  const widgetEl = root.querySelector(".oc-widget");
  const statusEl = root.querySelector(".oc-status");
  const beamEl = root.querySelector(".oc-beam-group");
  const fuseEl = root.querySelector(".oc-fuse");
  const spotEl = root.querySelector(".oc-spot");
  const leverEl = root.querySelector(".oc-lever");
  const caughtEl = root.querySelector(".oc-caught");
  const core3El = root.querySelector(".oc-core-3");
  const sweatEl = root.querySelector(".oc-sweat");
  const gpuLedEl = root.querySelector(".oc-gpu-led");
  const netTopEl = root.querySelector(".oc-net-top");
  const netMidEl = root.querySelector(".oc-net-mid");
  const netBotEl = root.querySelector(".oc-net-bot");
  const coreEls = [...root.querySelectorAll(".oc-core")];
  const fanBladeEls = [...root.querySelectorAll(".oc-fan-blades")];

  const profBtns = [...root.querySelectorAll("[data-profile]")];
  const applyBtn = root.querySelector('[data-action="apply"]');
  const keepBtn = root.querySelector('[data-action="keep"]');
  const revertBtn = root.querySelector('[data-action="revert"]');
  const testBtn = root.querySelector('[data-action="test"]');
  const catHit = root.querySelector(".oc-cat-hit");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");

  for (const hit of [...coreEls, catHit]) {
    hit.setAttribute("role", "button");
    hit.setAttribute("tabindex", "0");
    hit.setAttribute(
      "aria-label",
      hit === catHit
        ? "Pet the watchdog cat"
        : "Inspect core " + hit.dataset.core,
    );
    hit.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        hit.dispatchEvent(new MouseEvent("click"));
      }
    });
  }
  const SUMS = ["2+2=4", "6×4=24", "9+6=15", "7×3=21", "8−3=5", "5×5=25"];
  const CAT_QUIPS = [
    "Watchdog armed. Paw stays on the Revert lever until you click Keep.",
    "Crashes are easy. Silent math errors are why I check everybody’s homework.",
    "mrrp. If you ignore the countdown, I pull the handle myself.",
  ];

  let active = "stock"; // stock | mild | push
  let staged = null; // null | mild | push
  let pendingLeft = 0; // 0 = no window, 1..8 = countdown active
  let pendingTimer = 0;
  let testTimer = 0;
  let testing = false;
  let passed = false;
  let core3Caught = false;
  let leverPulled = false;
  let fanRot = 0;
  let catClicks = 0;

  function clearTimers() {
    if (pendingTimer) {
      clearTimeout(pendingTimer);
      pendingTimer = 0;
    }
    if (testTimer) {
      clearTimeout(testTimer);
      testTimer = 0;
    }
  }

  function setNetSag(deep) {
    if (deep) {
      netTopEl.setAttribute("d", "M54,174 Q316,214 498,174");
      netMidEl.setAttribute("d", "M54,190 Q316,226 498,190");
      netBotEl.setAttribute("d", "M54,205 Q316,236 498,205");
    } else {
      netTopEl.setAttribute("d", "M54,174 Q276,184 498,174");
      netMidEl.setAttribute("d", "M54,190 Q276,204 498,190");
      netBotEl.setAttribute("d", "M54,205 Q276,216 498,205");
    }
  }

  function resetCoreVisuals() {
    coreEls.forEach((el, idx) => {
      const card = el.querySelector(".oc-card");
      const sum = el.querySelector(".oc-sum");
      const body = el.querySelector(".oc-body");
      card.setAttribute("fill", "#1b221a");
      card.setAttribute("stroke", "#53634f");
      sum.setAttribute("fill", "#f3ede0");
      sum.textContent = SUMS[idx];
      body.setAttribute("stroke", idx < 2 ? "#758a70" : "#647861");
    });
    core3El.setAttribute("visibility", "visible");
    caughtEl.setAttribute("visibility", "hidden");
    sweatEl.setAttribute("visibility", "hidden");
    spotEl.setAttribute("visibility", "hidden");
    setNetSag(false);
  }

  function syncUI() {
    const shownProfile = staged || active;
    profBtns.forEach((b) => {
      b.setAttribute(
        "aria-pressed",
        String(b.dataset.profile === shownProfile),
      );
      b.disabled = testing || pendingLeft > 0;
    });

    applyBtn.hidden = !staged || pendingLeft > 0 || testing;
    keepBtn.hidden = pendingLeft <= 0;
    revertBtn.hidden = pendingLeft <= 0;
    if (pendingLeft > 0) {
      keepBtn.textContent = `Keep (${pendingLeft}s)`;
    }
    testBtn.disabled = testing || pendingLeft > 0 || Boolean(staged);

    // Visual beam angle & GPU LED
    const tilt = core3Caught
      ? 0
      : active === "push"
        ? 5.5
        : active === "mild"
          ? 2
          : staged === "push"
            ? 2.2
            : staged === "mild"
              ? 0.8
              : 0;
    beamEl.setAttribute("transform", `rotate(${tilt} 276 122)`);

    // Subtle fan rotation nudge on state changes
    fanRot =
      (fanRot + (active === "push" ? 38 : active === "mild" ? 20 : 10)) % 360;
    fanBladeEls.forEach((f) =>
      f.setAttribute("transform", `rotate(${fanRot})`),
    );

    // Core 3 sweats and holds crooked math when Push is active
    if (!core3Caught && active === "push") {
      sweatEl.setAttribute("visibility", "visible");
      const sum3 = core3El.querySelector(".oc-sum");
      const card3 = core3El.querySelector(".oc-card");
      sum3.textContent = "2+2=5";
      sum3.setAttribute("fill", "#ffb19f");
      card3.setAttribute("stroke", "#ef6850");
    } else if (!core3Caught && !testing) {
      sweatEl.setAttribute("visibility", "hidden");
      const sum3 = core3El.querySelector(".oc-sum");
      const card3 = core3El.querySelector(".oc-card");
      sum3.textContent = SUMS[3];
      if (!passed) {
        sum3.setAttribute("fill", "#f3ede0");
        card3.setAttribute("stroke", "#53634f");
      }
    }

    // Fuse width
    fuseEl.setAttribute(
      "width",
      pendingLeft > 0 ? String((pendingLeft / 8) * 456) : "0",
    );

    // Lever angle
    leverEl.setAttribute(
      "transform",
      core3Caught || leverPulled
        ? "rotate(26 28 48)"
        : pendingLeft > 0
          ? "rotate(-8 28 48)"
          : "rotate(-24 28 48)",
    );

    // Bar indicator
    if (testing) {
      widgetEl.dataset.state = "staged";
      widgetEl.textContent = "BAR · TESTING";
      gpuLedEl.setAttribute("fill", "#ebc45d");
    } else if (pendingLeft > 0) {
      widgetEl.dataset.state = "pending";
      widgetEl.textContent = `KEEP "${active.toUpperCase()}"? ${pendingLeft}s`;
      gpuLedEl.setAttribute("fill", "#ef6850");
    } else if (staged) {
      widgetEl.dataset.state = "staged";
      widgetEl.textContent = `STAGED · ${staged.toUpperCase()}`;
      gpuLedEl.setAttribute("fill", "#ebc45d");
    } else if (core3Caught) {
      widgetEl.dataset.state = "failed";
      widgetEl.textContent = "BAR · STOCK (C3 CAUGHT)";
      gpuLedEl.setAttribute("fill", "#ef6850");
    } else if (passed) {
      widgetEl.dataset.state = "passed";
      widgetEl.textContent = `BAR · ${active.toUpperCase()} · 6/6 OK`;
      gpuLedEl.setAttribute("fill", "#7ce0a5");
    } else if (leverPulled) {
      widgetEl.dataset.state = "staged";
      widgetEl.textContent = "BAR · REVERTED";
      gpuLedEl.setAttribute("fill", "#ebc45d");
    } else {
      widgetEl.dataset.state = active === "stock" ? "stock" : "staged";
      widgetEl.textContent =
        active === "stock"
          ? "BAR · STOCK"
          : `BAR · ${active.toUpperCase()} · UNTESTED`;
      gpuLedEl.setAttribute("fill", active === "push" ? "#ef6850" : "#7ce0a5");
    }
  }

  function revertToStock(reason) {
    clearTimers();
    active = "stock";
    staged = null;
    pendingLeft = 0;
    testing = false;
    passed = false;
    core3Caught = false;
    leverPulled = true;
    resetCoreVisuals();
    statusEl.textContent = reason;
    syncUI();
  }

  function selectProfile(name) {
    if (testing || pendingLeft > 0) return;
    core3Caught = false;
    leverPulled = false;
    passed = false;
    resetCoreVisuals();

    if (name === "stock") {
      active = "stock";
      staged = null;
      statusEl.textContent =
        "Back on stock. Pick a profile to try the balancing act again.";
    } else if (name === active && !staged) {
      statusEl.textContent = `${name === "mild" ? "Mild (−10)" : "Push (−30)"} is already active. Run the stability check to test every core.`;
    } else {
      staged = name;
      statusEl.textContent =
        name === "mild"
          ? "Mild (−10 Curve Optimizer) staged. Click Apply to open the Keep/Revert safety window."
          : "Push (−30 Curve Optimizer) staged. Bold choice. Click Apply—the watchdog cat is already watching.";
    }
    syncUI();
  }

  function tickCountdown() {
    if (pendingLeft <= 0) return;
    pendingLeft -= 1;
    if (pendingLeft <= 0) {
      revertToStock(
        "Time ran out before you clicked Keep. The daemon snapped back to stock. The cat looks vindicated.",
      );
      return;
    }
    syncUI();
    pendingTimer = setTimeout(tickCountdown, 1000);
  }

  function applyStaged() {
    if (!staged || testing) return;
    active = staged;
    staged = null;
    passed = false;
    core3Caught = false;
    resetCoreVisuals();
    pendingLeft = 8;
    statusEl.textContent =
      active === "push"
        ? "Push (−30) applied. Click Keep within 8 seconds—or wait and watch the safety net revert it."
        : "Mild (−10) applied. Click Keep within 8 seconds, or let the countdown revert to stock.";
    syncUI();
    pendingTimer = setTimeout(tickCountdown, 1000);
  }

  function keepPending() {
    if (pendingLeft <= 0) return;
    clearTimers();
    pendingLeft = 0;
    statusEl.textContent =
      active === "push"
        ? "Kept Push (−30). Feels snappy—maybe too confident. Run the check to see if every core can still add."
        : "Kept Mild (−10). Still marked untested until a per-core check passes. Try Run check.";
    syncUI();
  }

  function markCore(idx, state) {
    const el = coreEls[idx];
    const card = el.querySelector(".oc-card");
    const sum = el.querySelector(".oc-sum");
    const body = el.querySelector(".oc-body");
    if (state === "ok") {
      card.setAttribute("fill", "#15261b");
      card.setAttribute("stroke", "#7ce0a5");
      sum.setAttribute("fill", "#7ce0a5");
      body.setAttribute("stroke", "#7ce0a5");
    } else if (state === "fail") {
      card.setAttribute("fill", "#2e1511");
      card.setAttribute("stroke", "#ef6850");
      sum.setAttribute("fill", "#ffb19f");
      body.setAttribute("stroke", "#ef6850");
    }
    const xPos = [96, 166, 246, 316, 386, 456][idx];
    spotEl.setAttribute(
      "points",
      `${xPos - 8},18 ${xPos + 8},18 ${xPos + 34},118 ${xPos - 34},118`,
    );
    spotEl.setAttribute("visibility", "visible");
  }

  function finishCheckPass() {
    testing = false;
    passed = true;
    spotEl.setAttribute("visibility", "hidden");
    statusEl.textContent =
      "6 of 6 cores passed bit-for-bit. Even the watchdog cat couldn’t find a reason to pull the lever.";
    syncUI();
  }

  function finishCheckFail() {
    testing = false;
    passed = false;
    core3Caught = true;
    active = "stock";
    staged = null;
    spotEl.setAttribute("visibility", "hidden");
    core3El.setAttribute("visibility", "hidden");
    caughtEl.setAttribute("visibility", "visible");
    setNetSag(true);
    statusEl.textContent =
      "Silent math error on Core 3 (2+2=5 without crashing). The watchdog caught it and restored the stock profile.";
    syncUI();
  }

  function runCheck() {
    if (testing || pendingLeft > 0 || staged) return;
    clearTimers();
    testing = true;
    passed = false;
    core3Caught = false;
    resetCoreVisuals();
    statusEl.textContent =
      "Checking each core bit-for-bit against golden results…";
    syncUI();

    const willFail = active === "push";
    if (reduce.matches) {
      if (willFail) {
        for (let i = 0; i < 3; i++) markCore(i, "ok");
        finishCheckFail();
      } else {
        for (let i = 0; i < 6; i++) markCore(i, "ok");
        finishCheckPass();
      }
      return;
    }

    let step = 0;
    function nextCore() {
      if (willFail && step === 3) {
        markCore(3, "fail");
        testTimer = setTimeout(finishCheckFail, 320);
        return;
      }
      markCore(step, "ok");
      step += 1;
      if (step < 6) {
        testTimer = setTimeout(nextCore, 180);
      } else {
        testTimer = setTimeout(finishCheckPass, 200);
      }
    }
    testTimer = setTimeout(nextCore, 150);
  }

  profBtns.forEach((btn) =>
    btn.addEventListener("click", () => selectProfile(btn.dataset.profile)),
  );
  applyBtn.addEventListener("click", applyStaged);
  keepBtn.addEventListener("click", keepPending);
  revertBtn.addEventListener("click", () =>
    revertToStock("Reverted to stock. Crisis politely declined."),
  );
  testBtn.addEventListener("click", runCheck);

  catHit.addEventListener("click", () => {
    if (pendingLeft > 0) {
      revertToStock(
        "You poked the watchdog cat mid-countdown. It pulled the Revert lever immediately.",
      );
      return;
    }
    statusEl.textContent = CAT_QUIPS[catClicks++ % CAT_QUIPS.length];
  });

  coreEls.forEach((el, idx) => {
    el.addEventListener("click", () => {
      if (testing) return;
      if (idx === 3 && active === "push") {
        statusEl.textContent =
          "Core 3 is quietly insisting that 2+2=5. Run the check to catch it before anything trusts that answer.";
      } else {
        const tier = idx < 2 ? "Zen 4 fast core" : "Zen 4c compact core";
        statusEl.textContent = `Core ${idx} (${tier}) reports ${SUMS[idx]}.`;
      }
    });
  });

  syncUI();
}
