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
      "main,section,.directory,.qmatq-body,.qmatq-bay,.qmatq-bay-foot,.qmatq-led,.qmatq-marquee,.qmatq-fascia,.qmatq-chute-bar,.qmatq-keypad,.qmatq-sub-actions,.qmatq-actions,.qmatq button,#service,.panel,.receipt,.keys",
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
    for (const [i, key] of all("[data-select-slot]").entries()) {
      key.click();
      const slug = links[i].dataset.project;
      check(one(".qmatq-led-open").dataset.project === slug, "LED " + slug);
      tap(".manager-call");
      check(
        dialog.open && one("#service .try").dataset.project === slug,
        "ticket " + slug,
      );
      check(one(".ticket-id").textContent === key.textContent, "ticket code");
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
    tap(".qmatq-btn-vend");
    check(one(".qmatq-led-count").textContent === "2/8", "pspsps and vend");
    tap("[data-restock]");
    for (const [i, btn] of all("[data-vend-slot]").entries()) {
      btn.click();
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
      const game = one("main:not([hidden])");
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
    tap('[data-vend-slot="2"]');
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
              "px · Q-MAT, eight tickets, escalation, chute, games, desk and history",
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
