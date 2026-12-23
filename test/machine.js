(() => {
  const one = (s) => document.querySelector(s);
  const all = (s) => [...document.querySelectorAll(s)];
  const tap = (s) => one(s).click();
  const check = (v, why) => {
    if (!v) throw Error(why);
  };
  const root = one(".qmatq");
  const dialog = one("#service");
  function size() {
    for (const el of all(
      "main,section,.directory,.board,.qmatq-bay,.sysop,.session,.strip,.stock,.qmatq button,.qmatq a,.console,form,#service,.panel,.receipt,.keys",
    )) {
      if (el.clientWidth)
        check(
          el.scrollWidth <= el.clientWidth + 1,
          el.className +
            " overflow " +
            el.scrollWidth +
            " of " +
            el.clientWidth,
        );
    }
    check(document.documentElement.scrollWidth <= innerWidth + 1, "page width");
  }
  const report = (msg) => {
    if (dialog.open) dialog.close();
    document.body.innerText = msg;
  };
  try {
    check(!root.hidden && one("#night").hidden, "Q-MAT starts first");
    check(
      one(".qmatq-coffee").href ===
        "https://buymeacoffee.com/Q_theagenticidiot",
      "coffee URL",
    );
    const links = all(".qmatq-project-link");
    const start = location.href;
    check(links.length === 8, "eight bays");
    size();
    const input = one(".shell input");
    const submit = (line) => {
      input.value = line;
      input.form.requestSubmit();
    };
    const keypress = (key) =>
      document.activeElement.dispatchEvent(
        new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }),
      );
    const message = () => one(".qmatq-led-msg").textContent;
    tap(".baud");
    check(message().includes("1996"), "9600 baud");
    size();
    keypress("/");
    check(document.activeElement === input, "shell shortcut");
    submit("help");
    check(message().includes("sudo"), "help");
    size();
    submit("SeLeCt b2");
    check(one(".qmatq-led-open").dataset.project === "qarc", "select by code");
    submit("sudo");
    check(
      dialog.open && one(".reply").textContent.includes("firmware"),
      "sudo on current file",
    );
    tap(".dismiss");
    input.focus();
    input.value = "draft";
    keypress("ArrowUp");
    check(input.value === "sudo", "shell history");
    keypress("ArrowDown");
    check(input.value === "draft", "restore draft");
    submit("vend qarc");
    check(one(".qmatq-led-count").textContent === "1/8", "vend by name");
    submit("pet");
    check(message().includes("mrrp"), "pet");
    submit("restock");
    submit("run b2");
    check(!one("[data-page=qarc]").hidden, "run by bay");
    check(links[5].getAttribute("aria-current") === "page", "active game");
    const boxes = all(".qmatq-bay").map((b) => b.getBoundingClientRect());
    const slot = one(".slot").getBoundingClientRect();
    if (one("#workbench").clientWidth <= 700) {
      check(boxes[0].top >= slot.bottom, "selector below game");
      check(
        boxes[0].top === boxes[3].top &&
          boxes[4].top > boxes[3].top &&
          boxes[4].top === boxes[7].top,
        "two rows of four qats",
      );
    } else {
      check(
        boxes.every((b) => b.right <= slot.left),
        "file list beside game",
      );
    }
    history.replaceState(null, "", start);
    window.dispatchEvent(new PopStateEvent("popstate"));
    check(document.activeElement === input, "shell focus after game");
    submit("<b>not a command</b>");
    check(
      message().includes("not found") && !one(".qmatq-led-msg b"),
      "unknown command",
    );
    submit("clear");
    check(!message(), "clear");
    keypress("Escape");
    keypress("ArrowDown");
    check(
      document.activeElement === one('[data-select-slot="6"]'),
      "file keys",
    );
    keypress("Enter");
    check(!one("[data-page=omarchy-oc]").hidden, "Enter runs file");
    one('[data-select-slot="5"]').focus();
    const enter = new KeyboardEvent("keydown", {
      key: "Enter",
      bubbles: true,
      cancelable: true,
    });
    document.activeElement.dispatchEvent(enter);
    check(!enter.defaultPrevented, "Enter activates the focused thumbnail");
    history.replaceState(null, "", start);
    window.dispatchEvent(new PopStateEvent("popstate"));
    keypress("m");
    check(dialog.open, "manager shortcut");
    tap(".dismiss");
    for (const [i, key] of all("[data-select-slot]").entries()) {
      key.click();
      const slug = links[i].dataset.project;
      check(one(".qmatq-led-open").dataset.project === slug, "LED " + slug);
      tap(".manager-call");
      check(
        dialog.open && one("#service .try").dataset.project === slug,
        "ticket " + slug,
      );
      check(
        one(".ticket-id").textContent === key.textContent.trim(),
        "ticket code",
      );
      check(
        getComputedStyle(one("#service .manager")).display !== "none" &&
          one(".reply").textContent.length > 0,
        "little manager",
      );
      size();
      tap("#service .raise");
      check(
        one("#ticket-title").textContent === "CLOSED" &&
          one(".reply").textContent.includes("little one"),
        "escalate",
      );
      size();
      tap("#service .raise");
      check(one("#ticket-title").textContent === "QAT SUPPORT", "reopen");
      tap("#service .counter");
      check(one(".reply").textContent.length, "pet");
      tap("#service .next");
      check(
        one("#service .try").dataset.project ===
          links[(i + 1) % 8].dataset.project,
        "next ticket",
      );
      tap("#service .raise");
      size();
      tap(".dismiss");
      check(!dialog.open, "dismiss");
    }
    check(
      root.dataset.hasChute === "0",
      "selecting a ticket should leave qats upstairs",
    );
    tap("[data-restock]");
    tap("[data-coffee-vend]");
    check(
      root.dataset.hasCoffee === "1" && root.dataset.hasChute === "1",
      "C0",
    );
    tap("[data-restock]");
    tap(".qmatq-btn-psps");
    tap('[data-select-slot="1"]');
    tap(".qmatq-btn-vend");
    check(one(".qmatq-led-count").textContent === "2/8", "pspsps and vend");
    tap("[data-restock]");
    for (const [i, btn] of all("[data-select-slot]").entries()) {
      btn.click();
      tap(".camera");
      size();
      check(all('.chute-qat[data-here="1"]').length === i + 1, "chute " + i);
    }
    check(
      root.dataset.full === "1" && root.dataset.hasCoffee === "1",
      "pileup",
    );
    tap(".qmatq-chute-btn");
    check(one(".qmatq-led-code").textContent.includes("PURR"), "pet pile");
    for (const a of links) {
      a.click();
      const slug = a.dataset.project;
      const game = one(".game:not([hidden])");
      check(
        game.dataset.page === slug &&
          game.querySelector("[data-desk]").textContent.includes("Q-MAT"),
        "game " + slug,
      );
      history.replaceState(null, "", start);
      window.dispatchEvent(new PopStateEvent("popstate"));
      check(
        !root.hidden &&
          document.activeElement === a &&
          root.dataset.full === "1",
        "return " + slug,
      );
      size();
    }
    check(all('.qmatq-bay[data-visited="true"]').length === 8, "visit stamps");
    tap(".change-view");
    check(!one("#night").hidden, "original desk");
    tap(".change-view");
    check(!root.hidden && root.dataset.full === "1", "return from desk");
    tap('[data-select-slot="2"]');
    tap(".qmatq-btn-vend");
    check(
      root.dataset.full === "0" &&
        one(".qmatq-led-count").textContent === "7/8",
      "coax one back",
    );
    tap("[data-restock]");
    check(root.dataset.hasChute === "0", "restock");
    tap('[data-select-slot="5"]');
    tap(".manager-call");
    check(one(".reply").textContent.includes("firmware"), "wall joke");
    tap(".try");
    check(
      !dialog.open && !one('[data-page="qarc"]').hidden,
      "open game from ticket",
    );
    tap('[data-pl2="3"]');
    check(one(".qa-status").textContent.includes("Gorbachev"), "190W");
    window.addEventListener(
      "popstate",
      () => {
        try {
          check(
            !root.hidden && document.activeElement === one(".manager-call"),
            "focus after ticket visit",
          );
          check(
            one(".qmatq-led-code").textContent === "PLAYED · B2",
            "played B2",
          );
          report(
            "PASS " +
              innerWidth +
              "px · BBS, shell, eight tickets, chute, games, desk and history",
          );
        } catch (e) {
          report("FAIL " + e.message);
        }
      },
      { once: true },
    );
    tap('[data-page="qarc"] [data-desk]');
  } catch (e) {
    report("FAIL " + e.stack);
  }
})();
