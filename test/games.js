(() => {
  const errors = [];
  const check = (ok, why) => {
    if (!ok) errors.push(why);
  };
  const all = (s) => Array.from(document.querySelectorAll(s));
  const size = () => {
    for (let el of all(
      "main,section,.head,.tail,.readout,.qa-deck,.modes,.oc-bar,.tq-strip",
    ))
      if (el.clientWidth > 0)
        check(
          el.scrollWidth <= el.clientWidth + 1,
          el.className +
            " overflow " +
            el.scrollWidth +
            " of " +
            el.clientWidth,
        );
  };
  try {
    size();
    const one = (s) => document.querySelector(s);
    const open = (name) => {
      const link = one('#projects a[data-project="' + name + '"]');
      link.click();
      const view = one(".game:not([hidden])");
      check(
        view.dataset.page === name && document.activeElement === view,
        name + " navigation",
      );
      check(
        view.querySelector("[data-desk]").getAttribute("href") === "index.html",
        name + " desk",
      );
      check(
        view.querySelector(
          'a[href="https://github.com/quinprobably-netizen/' + name + '"]',
        ),
        name + " repo",
      );
      check(
        one('.session a[href="https://buymeacoffee.com/Q_theagenticidiot"]'),
        name + " coffee",
      );
      const selectedLink = one('.files a[aria-current="page"]');
      check(selectedLink?.dataset.project === name, name + " selected file");
      check(
        !!one(".shell").offsetWidth &&
          !!one(".session").offsetWidth &&
          !!selectedLink?.offsetWidth,
        name + " persistent board",
      );
      check(
        one(".slot").offsetWidth && !one("#qat-cam").offsetWidth,
        name + " game in place of camera",
      );
      size();
    };
    const back = () => {
      history.replaceState(null, "", start);
      window.dispatchEvent(new PopStateEvent("popstate"));
      check(!one("#workbench").hidden, "back");
    };
    one("#projects").open = true;
    let start = location.href;

    const tap = (s) => one(s).click();
    const status = (selector) => one(selector).textContent;
    open("qberrypi");
    if (one(".house")) {
      const screens = all("[data-place]");
      const on = () =>
        screens.filter((b) => b.getAttribute("aria-pressed") === "true").length;
      check(on() === 0, "house initial");
      for (const b of screens) {
        b.click();
        size();
      }
      check(
        on() === 3 && status(".house .action").includes("Allow"),
        "ad exceptions",
      );
      tap(".house .action");
      check(on() === 0, "allow");
      screens[0].click();
      tap(".house .action");
      check(on() === 3, "block all");
      tap(".house .action");
    }
    back();
    open("omarchy-fans");
    if (one(".wind")) {
      const points = all(".wind [role=slider]"),
        read = () => points.map((b) => +b.getAttribute("aria-valuenow"));
      const press = (b, key) =>
        b.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true }));
      check(read().join() === "20,40,65,90", "curve start");
      press(points[1], "End");
      check(read().join() === "20,100,100,100", "upper clamp");
      size();
      press(points[2], "Home");
      check(read().join() === "0,0,0,100", "lower clamp");
      press(points[0], "ArrowUp");
      check(read().join() === "5,5,5,100", "arrow");
      tap(".wind .reset");
      const target = points[2],
        rect = one(".curve").getBoundingClientRect();
      target.setPointerCapture = () => {};
      target.hasPointerCapture = () => true;
      target.dispatchEvent(new PointerEvent("pointerdown", { pointerId: 7 }));
      target.dispatchEvent(
        new PointerEvent("pointermove", {
          pointerId: 7,
          clientY: rect.top + rect.height * 0.2,
        }),
      );
      check(read()[2] === 80, "drag calculation");
      tap(".wind .reset");
      for (const b of all(".ax button")) {
        b.click();
        check(status(".wind output").includes(b.textContent), "temperature");
        size();
      }
      tap(".wind .reset");
      check(read().join() === "20,40,65,90", "reset");
    }
    back();
    open("omarchy-power-plugin");
    if (one(".music")) {
      tap(".lid");
      for (const [i, b] of all(".modes button").entries()) {
        b.click();
        size();
        check(
          status(".headline").includes(
            ["keeps playing", "locked", "asleep"][i],
          ),
          "lid " + i,
        );
      }
      tap(".lid");
      check(status(".lid").includes("Close"), "reopen");
    }
    back();
    open("qarc");
    if (one("#qarc-study")) {
      one(".qa-canvas").dispatchEvent(
        new KeyboardEvent("keydown", { key: "Enter" }),
      );
      check(status(".qa-status").includes("mrrp"), "keyboard pet");
      for (const button of all(".qa-btn")) {
        button.click();
        check(button.getAttribute("aria-pressed") === "true", "qarc selection");
        size();
        check(
          status(".qa-status").includes(
            "Mr. Gorbachev, tear down this power limit",
          ) ===
            (button.textContent.trim() === "190W"),
          "190 W punchline",
        );
      }
      check(status(".qa-status").includes("149.9"), "power cap");
      check(status(".qa-meter") === "Fan 100% · PL2 190 W → 149.9 W", "meter");
    }
    back();
    open("omarchy-oc");
    if (one("#omoc-study")) {
      one(".oc-cat-hit").dispatchEvent(
        new KeyboardEvent("keydown", { key: " " }),
      );
      check(
        status(".oc-status").includes("Watchdog armed"),
        "keyboard watchdog",
      );
      const prof = (n) => tap("[data-profile=" + n + "]");
      const act = (n) => tap("[data-action=" + n + "]");
      const timeouts = new Map();
      let sequence = 0;
      const later = window.setTimeout,
        cancel = window.clearTimeout;
      window.setTimeout = (fn, delay) => {
        timeouts.set(++sequence, fn);
        return sequence;
      };
      window.clearTimeout = (id) => timeouts.delete(id);
      function flush() {
        for (let j = 0; j < 20 && timeouts.size; j++) {
          const [id, fn] = timeouts.entries().next().value;
          timeouts.delete(id);
          fn();
        }
      }
      try {
        prof("push");
        act("apply");
        size();
        check(!one("[data-action=keep]").hidden, "keep/revert window");
        flush();
        check(status(".oc-status").includes("Time ran out"), "timeout");
        prof("mild");
        act("apply");
        act("revert");
        check(status(".oc-status").includes("Reverted"), "revert");
        for (const kind of ["mild", "push"]) {
          prof(kind);
          act("apply");
          act("keep");
          act("test");
          flush();
          size();
          check(
            status(".oc-status").includes(
              kind === "mild" ? "6 of 6" : "Silent math error",
            ),
            kind + " test",
          );
        }
      } finally {
        window.setTimeout = later;
        window.clearTimeout = cancel;
      }
    }

    back();
    open("torquil");
    const key = (phrase) => tap('[data-phrase="' + phrase + '"]');
    check(all(".tq-frame").length === 6, "initial strip");
    key("no yelling");
    check(all(".tq-frame.is-cut").length === 5, "quiet");
    key("under 15m");
    check(all(".tq-frame.is-cut").length === 6, "time limit");
    tap(".tq-frame");
    check(one(".tq-note").textContent.includes("Blocked"), "cut inspection");
    tap(".tq-reset");
    check(!all(".is-cut").length, "reset");
    const input = one("#tq-input");
    for (const phrase of [
      "bench repairs",
      "weird synths",
      "night sky",
      "just cats",
    ]) {
      key(phrase);
      check(input.value.includes(phrase), "preset " + phrase);
      size();
    }
    input.value = "sourdough under 10m quiet";
    input.dispatchEvent(new Event("input"));
    check(
      one(".tq-frames").textContent.toLowerCase().includes("sourdough"),
      "typed topic",
    );
    size();
    const type = (text) => {
      input.value = text;
      input.dispatchEvent(new Event("input"));
    };
    const lit = () =>
      all('.tq-key[aria-pressed="true"]')
        .map((b) => b.dataset.phrase)
        .join();
    type("under 15mins, workbench repairs");
    check(!lit(), "word keys match whole phrases");
    type("no yelling. under 15m");
    check(lit() === "under 15m,no yelling", "phrase before punctuation");
    key("no yelling");
    check(lit() === "under 15m", "word key turns its phrase off");
    type("under 2 hours");
    check(status(".tq-meter") === "4 KEPT · 2 CUT", "hour limit");
    type("abcdefghijklmnopqrstu😀");
    check(status(".tq-title").isWellFormed(), "topic keeps whole characters");
    type("sourdough");
    input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
    check(document.activeElement === one(".tq-frame"), "enter");
    tap(".tq-reset");

    back();
    open("qonifer");
    for (let i = 0; i < 4; i++) {
      tap(".tug");
      check(
        status(".gstatus").includes(["woke", "hat", "naughty"][i % 3]),
        "globe shake",
      );
      tap(".glass");
      size();
    }
    back();
    open("squelch");
    const raf = window.requestAnimationFrame;
    try {
      window.requestAnimationFrame = (fn) => {
        fn(performance.now() + 2000);
        return 0;
      };
      tap(".send-cat");
      check(status(".narrate").includes("to the web"), "cat train");
      tap(".send-ad");
      check(status(".narrate").includes("blocked"), "tracker train");
    } finally {
      window.requestAnimationFrame = raf;
    }
    back();
    tap(".change-view");
    start = location.href;
    tap(".spot[data-device=screen]");
    tap("[title=cats]");
    tap("[title=cats]");
    tap(".back");
    tap(".spot[data-device=fans]");
    const origin = one("#message [data-project=qarc]");
    origin.click();
    check(!one("[data-page=qarc]").hidden, "from fan");
    check(status(".qa-status").includes("Gorbachev"), "return preserves game");
    back();
    check(
      document.activeElement === origin && !one(".pat").hidden,
      "focus and cat restored",
    );
  } catch (e) {
    errors.push(e.stack);
  }
  document.body.innerText = errors.length
    ? "FAIL " + [...new Set(errors)].join(" / ")
    : "PASS " +
      innerWidth +
      "px · all eight games, links, layout, desk return, focus and cat";
})();
