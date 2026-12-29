// Every view: ten games, the Blood page, 13 bench cards and the desk.
suite(
  "ten games, the Blood page, bench cards, desk return and cat",
  async () => {
    let start = location.href;
    const directory = one("#projects");
    directory.open = true;
    const open = (slug, page = slug) => {
      const link = one(`#projects a[data-project="${slug}"]`);
      link.click();
      const v = view();
      check(v?.dataset.page === page, slug + " opens");
      check(document.activeElement === v, slug + " takes the focus");
      check(
        v.querySelector("[data-desk]").getAttribute("href") === "index.html",
        slug + " way back",
      );
      const file = one('.files a[aria-current="page"]');
      check(
        file?.dataset.project === slug && shown(file),
        slug + " in the list",
      );
      check(
        shown(one(".shell")) && shown(one(".areas")),
        slug + " board stays",
      );
      check(!shown(one("#qat-cam")), slug + " replaces the camera");
      size(slug);
      return v;
    };
    const game = (slug) => {
      const v = open(slug);
      check(
        v.querySelector(
          `.runbar a[href="https://github.com/quinprobably-netizen/${slug}"]`,
        ),
        slug + " repository",
      );
      return v;
    };
    const close = () => {
      visit(start);
      check(!view() || view().id === "night", "closed");
    };
    const type = (input, value) => {
      input.value = value;
      input.dispatchEvent(new Event("input", { bubbles: true }));
    };

    // The seven older games
    game("qberrypi");
    {
      const screens = all("[data-place]");
      const on = () =>
        screens.filter((b) => b.getAttribute("aria-pressed") === "true").length;
      check(on() === 0, "house initial");
      for (const b of screens) {
        b.click();
        size();
      }
      check(
        on() === 3 && text(".house .action").includes("Allow"),
        "ad exceptions",
      );
      tap(".house .action");
      check(on() === 0, "allow");
      screens[0].click();
      tap(".house .action");
      check(on() === 3, "block all");
      tap(".house .action");
    }
    close();
    game("omarchy-fans");
    {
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
        check(text(".wind output").includes(b.textContent), "temperature");
        size();
      }
      tap(".wind .reset");
      check(read().join() === "20,40,65,90", "reset");
    }
    close();
    game("omarchy-power-plugin");
    {
      tap(".lid");
      for (const [i, b] of all(".modes button").entries()) {
        b.click();
        size();
        check(
          text(".headline").includes(["keeps playing", "locked", "asleep"][i]),
          "lid " + i,
        );
      }
      tap(".lid");
      check(text(".lid").includes("Close"), "reopen");
    }
    close();
    game("qarc");
    {
      one(".qa-canvas").dispatchEvent(
        new KeyboardEvent("keydown", { key: "Enter" }),
      );
      check(text(".qa-status").includes("mrrp"), "keyboard pet");
      for (const button of all(".qa-btn")) {
        button.click();
        check(button.getAttribute("aria-pressed") === "true", "qarc selection");
        size();
        check(
          text(".qa-status").includes(
            "Mr. Gorbachev, tear down this power limit",
          ) ===
            (button.textContent.trim() === "190W"),
          "190 W punchline",
        );
      }
      check(text(".qa-status").includes("149.9"), "power cap");
      check(text(".qa-meter") === "Fan 100% · PL2 190 W → 149.9 W", "meter");
    }
    close();
    game("omarchy-oc");
    {
      one(".oc-cat-hit").dispatchEvent(
        new KeyboardEvent("keydown", { key: " " }),
      );
      check(text(".oc-status").includes("Watchdog armed"), "keyboard watchdog");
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
        check(text(".oc-status").includes("Time ran out"), "timeout");
        prof("mild");
        act("apply");
        act("revert");
        check(text(".oc-status").includes("Reverted"), "revert");
        for (const kind of ["mild", "push"]) {
          prof(kind);
          act("apply");
          act("keep");
          act("test");
          flush();
          size();
          check(
            text(".oc-status").includes(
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

    close();
    game("qonifer");
    for (let i = 0; i < 4; i++) {
      tap(".tug");
      check(
        text(".gstatus").includes(["woke", "hat", "naughty"][i % 3]),
        "globe shake",
      );
      tap(".glass");
      size();
    }
    close();
    game("squelch");
    const raf = window.requestAnimationFrame;
    try {
      window.requestAnimationFrame = (fn) => {
        fn(performance.now() + 2000);
        return 0;
      };
      tap(".send-cat");
      check(text(".narrate").includes("to the web"), "cat train");
      tap(".send-ad");
      check(text(".narrate").includes("blocked"), "tracker train");
    } finally {
      window.requestAnimationFrame = raf;
    }
    close();

    // torquil. Twelve videos, then good night.
    {
      const v = game("torquil");
      const films = () => all(".tq [data-film]");
      const press = (key) => keypress(key, v);
      const title = () => text(".tq .ttl b");
      const out = () => all(".tq .film .no").length;
      check(films().length === 12, "twelve videos");
      check(text(".tq .ct") === "1 of 12 tonight", "count");
      const first = title();
      press("ArrowRight");
      check(title() !== first && text(".tq .ct").startsWith("2 of"), "next");
      press("ArrowUp");
      check(all(".tq .kept").length === 1, "keep");
      press("ArrowUp");
      check(!one(".tq .kept"), "let it go");
      press("ArrowUp");
      press("Enter");
      check(
        text('.tq [data-do="watch"]').includes("good part"),
        "from the start",
      );
      press("Enter");
      press("ArrowDown");
      check(out() === 1 && text(".tq .ct").includes("of 11"), "less of this");
      press("g");
      check(
        shown(one(".tq .gd")) && !shown(one(".tq .flip")),
        "G opens the Guide",
      );
      check(all(".tq .gd .row").length === 6, "six channels");
      size("Guide");
      const shows = all('.tq .tr [data-channel="0"]').map((b) => b.offsetWidth);
      check(new Set(shows).size > 2, "a longer programme is wider");
      const channel = title();
      press("ArrowDown");
      check(title() !== channel, "channel down");
      press("ArrowUp");
      check(title() === channel, "channel up");
      tap('.tq [data-channel="3"][data-show="1"]');
      check(title() === "The 6:40", "tune in");
      press("G");
      check(shown(one(".tq .flip")), "G closes it");

      // Keys belong to whatever has the focus
      const input = one(".tq input");
      input.focus();
      const typed = keypress("g");
      check(!typed.defaultPrevented && shown(one(".tq .flip")), "typing a g");
      const shell = one(".shell input");
      shell.focus();
      keypress("g");
      keypress("ArrowDown");
      check(shown(one(".tq .flip")), "the shell keeps its keys");
      document.activeElement.blur();
      keypress("g", document.body);
      check(shown(one(".tq .gd")), "G with nothing focused");
      keypress("g", document.body);

      // The Feed box
      const left = (words) => {
        type(input, words);
        size("feed");
        return 12 - out();
      };
      tap(".tq .film .no");
      check(left("") === 12, "everything");
      check(left("quiet") === 6, "quiet: " + left("quiet"));
      check(left("under 30") === 8, "under 30: " + left("under 30"));
      check(left("under an hour") === 10, "hours: " + left("under an hour"));
      for (const [words, films] of [
        ["under 24", 6],
        ["< 24", 6],
        ["at most 24", 7],
        ["<= 24", 7],
        ["max 24", 7],
        ["no more than 24", 7],
        ["over 24", 5],
        ["> 24", 5],
        ["at least 24", 6],
        [">= 24", 6],
        ["no less than 24", 6],
        ["at least 24, at most 24", 1],
      ])
        check(left(words) === films, words + ": " + left(words));
      check(
        title() === "This tape recorder ate a wedding",
        "the 24 minutes: " + title(),
      );
      left("under 24");
      check(
        one('.tq [data-film="1"]').matches(".no"),
        "under 24 leaves the 24 minutes out",
      );
      check(left("no trains") === 11, "no trains");
      check(left("rain") === 1, "rain is not trains: " + left("rain"));
      check(
        left("quiet, under 30, no trains") === 2,
        "together: " + left("quiet, under 30, no trains"),
      );
      check(left("cats") === 1 && title().includes("qat"), "cats");
      check(
        left("quasars") === 0 && title().includes("Nothing"),
        "nothing fits",
      );
      type(input, "");
      tap('.tq [data-via="tor"]');
      const circuit = text(".tq .via");
      check(circuit.startsWith("Circuit"), "Tor");
      press("ArrowRight");
      check(text(".tq .via") !== circuit, "a circuit for every video");
      tap('.tq [data-via="direct"]');
      tap('.tq [data-film="0"]');
      for (let i = 0; i < 12; i++) press("ArrowRight");
      check(
        title() === "That’s all twelve. Good night.",
        "good night: " + title(),
      );
      size("good night");
      press("r");
      check(text(".tq .ct") === "1 of 12 tonight", "rewind");
    }
    close();

    // reqall. Eight mornings, with and without a memory.
    {
      game("reqall");
      const choose = (i) => {
        tap(`.ga [data-option="${i}"]`);
        size("reqall");
        const answer = text(".ga .ev p");
        check(
          document.activeElement === one(".ga [data-next]"),
          "the next step has the focus",
        );
        tap(".ga [data-next]");
        return answer;
      };
      const notes = () => all(".ga [data-cell]").length;
      const forgetful = [1, 0, 1, 1, 1, 0, 1, 0].map(choose);
      check(notes() === 0, "nothing was saved");
      check(forgetful[1].includes("55 minutes"), "an hour lost");
      check(text(".ga .lost b") === "4 h 5 min", "lost " + text(".ga .lost b"));
      tap(".ga [data-again]");
      const careful = [0, 0, 0, 0, 0, 0, 0, 0].map(choose);
      check(careful[1].includes("Two minutes"), "Codex reads Claude’s note");
      check(careful[3].includes("can’t replace"), "a website can’t overrule q");
      check(careful[6].startsWith("Refused"), "the key stays out");
      check(careful[7].includes("backs away"), "the red button");
      check(text(".ga .lost b") === "0 min" && notes() === 4, "nothing lost");
      check(
        text(".ga h3").includes("Nobody learned anything twice"),
        "the end",
      );

      const write = (as, words) => {
        tap(`.ga [data-as="${as}"]`);
        type(one(".ga input"), words);
        check(!one(".ga .add").disabled, "something to add");
        one(".ga form").requestSubmit();
      };
      check(one(".ga .add").disabled, "nothing to add");
      type(one(".ga input"), "  ");
      check(one(".ga .add").disabled, "spaces are nothing");
      write("owner", "tea at <b>five</b>");
      check(
        notes() === 5 && text(".ga pre").includes("trust=owner"),
        "your own note",
      );
      check(
        text(".ga pre").includes("<b>five</b>") &&
          one(".ga pre b").textContent === "id=5",
        "notes are text",
      );
      check(
        one(".ga .add").disabled &&
          document.activeElement === one(".ga input"),
        "ready for the next note",
      );
      write("agent", "the kettle is slow");
      check(text(".ga pre").includes("trust=agent"), "an agent’s note");
      write("web", "press everything");
      check(text(".ga pre").includes("trust=web"), "a note from the web");
      write("owner", "password: hunter2hunter2");
      check(
        notes() === 7 && text(".ga pre").startsWith("refused"),
        "no passwords",
      );
      tap('.ga [data-cell="0"]');
      check(text(".ga pre").includes("belt sensor"), "read a note");
      tap(".ga [data-again]");
      check(notes() === 3, "your notes outlive the story");
      size("hive");
      check(
        /Cursor and Pi[\s\S]*untested/.test(text(".ga footer")),
        "honest footer",
      );
    }
    close();

    // i3322. No plan beats zero, two qubits do.
    {
      game("i3322");
      // The number, without the line under it
      const score = () =>
        +[...one(".gq .sc").childNodes]
          .slice(0, -1)
          .map((n) => n.textContent)
          .join("")
          .replace("−", "-");
      const small = () => text(".gq .sc small");
      let best = -9;
      for (let n = 0; n < 64; n++) {
        // Walk through all 64 plans by hand, one flip at a time.
        const bit = Math.log2(n ^ (n >> 1) ^ ((n + 1) ^ ((n + 1) >> 1)));
        best = Math.max(best, score());
        if (n < 63) all(".gq [data-who]")[bit].click();
      }
      check(best === 0, "the best plan by hand: " + best);
      tap(".gq [data-all]");
      check(score() === 0 && small().includes("none gets past it"), "all 64");
      size("plans");
      tap(".gq [data-ask]");
      tap(".gq [role=tab]:nth-child(2)");
      tap('.gq [data-dial="0.5"]');
      check(score() === 0.25 && small().startsWith("1/4"), "the peak");
      tap('.gq [data-dial="0.6"]');
      check(score() === 0.24 && small().includes("6/25"), "the exact strategy");
      const dial = one(".gq input[type=range]");
      for (const [v, exact] of [
        [499, false],
        [500, true],
        [501, false],
        [599, false],
        [600, true],
        [601, false],
      ]) {
        type(dial, v);
        check(/1\/4|6\/25/.test(small()) === exact, "exact at " + v);
      }
      let peak = 0;
      for (let v = 0; v <= 1000; v += 10) {
        type(dial, v);
        peak = Math.max(peak, score());
      }
      check(peak === 0.25, "the dial never passes 1/4");
      // Count the dice. Both answers of a round come from one of them, so a
      // qat who always says yes says it to every question at once.
      type(dial, 500);
      const dice = Math.random;
      const play = (roll) => {
        let rolls = 0;
        Math.random = () => (rolls++, roll());
        tap(".gq [data-many]");
        Math.random = dice;
        const gave = /9,000 rounds gave (−?\d\.\d+)/.exec(small())?.[1];
        // Three more for the round you see afterwards.
        check(rolls === 9003, "9,000 rounds: " + (rolls - 3));
        return +gave?.replace("−", "-");
      };
      check(play(() => 0) === 0, "always yes and yes");
      check(play(() => 0.999) === 0, "always no and no");
      let seed = 3322;
      const fair = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      const estimates = Array.from({ length: 8 }, () => play(fair));
      check(new Set(estimates).size > 1, "every try is another estimate");
      // One estimate is about 0.04 off, so none of these can be 0.2 off.
      check(
        estimates.every((v) => Math.abs(v - 0.25) < 0.2),
        "around 1/4: " + estimates,
      );
      check(
        Math.abs(estimates.reduce((a, b) => a + b) / 8 - 0.25) < 0.07,
        "1/4 on average: " + estimates,
      );
      type(one(".gq input[type=range]"), 700);
      check(!small().includes("9,000"), "a new angle needs new rounds");
      tap(".gq [data-many]");
      check(/9,000 rounds gave/.test(small()), "play it");
      size("qubits");
      keypress("ArrowRight", one(".gq [role=tab]:nth-child(2)"));
      check(
        document.activeElement === one(".gq [role=tab]:nth-child(3)"),
        "tabs with the keyboard",
      );
      const climbed = [score()];
      for (let i = 0; i < 3; i++) {
        tap(".gq [data-up]");
        climbed.push(score());
        size("dimensions");
      }
      check(
        climbed.join() ===
          [0.25, 0.25051960166647, 0.25087439445948, 0.25087538450235].join(),
        "2, 16, 105 and 256: " + climbed,
      );
      check(
        text(".gq .ui").includes(
          "0.25087538450235 < supremum ≤ 0.25087538470000",
        ) && one(".gq [data-up]").disabled,
        "where the ruler runs out",
      );
    }
    close();

    // The Blood page
    {
      const names = [
        "quire",
        "blood-qepler",
        "qlinic",
        "bloodyecon",
        "quarry",
        "blood-k80",
        "sanguine",
      ];
      for (const slug of names) {
        open(slug, "blood");
        check(
          text(".bl-info h3").toLowerCase() === slug,
          slug + " on its own floor",
        );
        size("Blood " + slug);
        close();
      }
      open("blood-qepler", "blood");
      check(
        text(".bl-floor").includes("FrankenLABS"),
        "FrankenLABS made qepler",
      );
      check(
        text(".bl-note").includes("14 instruction sequences"),
        "honest qepler",
      );
      check(all(".bl-strip button").length === 8, "seven projects and a card");
      check(all(".bl-plate").length === 7, "seven layers");
      check(
        all(".bl-plate .level").map((x) => x.textContent).join("") ===
          "1234567" &&
          all(".bl-strip i").map((x) => x.textContent).join("") === "7654321",
        "every layer says its floor",
      );
      check(text(".bl-top h3") === "One job, all the way down", "the walk");
      check(
        one('.bl footer a[href="https://github.com/anomalyco/blood"]'),
        "credit for the language",
      );
      const plate = (i) => one(`.bl-plate[data-floor="${i}"]`);
      const spread = () => plate(6).style.transform;
      const before = spread();
      type(one(".bl-gap input"), 20);
      check(spread() !== before, "pull apart");
      type(one(".bl-gap input"), 36);
      plate(1).focus();
      keypress("ArrowDown");
      check(text(".bl-info h3") === "qlinic", "down a floor");
      check(document.activeElement === plate(2), "the focus goes along");
      keypress("ArrowUp");
      check(text(".bl-info h3") === "blood-qepler", "up a floor");
      tap('.bl-strip [data-floor="6"]');
      check(text(".bl-floor").includes("GK210"), "the card");

      const rows = () => all(".bl-trace div").map((d) => d.textContent);
      const drop = async () => {
        tap(".bl-send:not(.bl-open)");
        check(one(".bl-send").disabled, "one job at a time");
        await until(() => !one(".bl-send").disabled, "the job lands");
        size("trace");
        return rows();
      };
      const good = await drop();
      check(good.length === 7, "seven floors: " + good.length);
      check(good.at(-1).includes("right answer"), "an answer");
      check(good[1].includes("0xe2c00000101c7012"), "real machine code");
      tap('[data-route="own"]');
      const refused = await drop();
      check(refused.length === 6, "stops above the card");
      check(
        refused.at(-1).includes("lease refused") &&
          refused.at(-1).includes("can’t enforce a power cap") &&
          refused.at(-1).includes("offline"),
        "our driver only runs offline",
      );
      if (calm) {
        // Jobs are quick here, so there's time to cook the card.
        tap('[data-route="r470"]');
        let last;
        for (let i = 0; i < 4 && !last?.includes("waits"); i++)
          last = (await drop()).at(-1);
        check(last.includes("waits"), "a hot card has to wait");
        check(
          one(".bl-qat").getAttribute("opacity") === "1",
          "the void qat naps",
        );
      }
      tap('.bl-strip [data-floor="7"]');
      check(shown(one(".bl-frame")) && !shown(one(".bl-stack")), "the frame");
      check(all(".bl-scalpel li").length === 8, "Scalpel");
      check(text(".bl-top h3").startsWith("Sanguine"), "its own heading");
      const frame = one(".bl-frame");
      frame.scrollIntoView({ block: "center" });
      for (let i = 0; i < 5; i++) tap(".bl-open");
      size("Sanguine");
      await wait(500);
      const full = frame.toDataURL();
      for (let i = 0; i < 4; i++) tap(".bl-close");
      check(one(".bl-close").disabled, "no windows left");
      await until(() => frame.toDataURL() !== full, "the blade");
    }
    close();

    // The bench
    const cards = all(".bench").map((b) => b.closest(".game").dataset.page);
    check(cards.length === 13, "13 bench cards");
    for (const slug of cards) {
      const v = open(slug);
      const words = v.textContent;
      check(v.querySelectorAll("li").length > 1, slug + " facts");
      check(
        !/mockup|placeholder|lorem|TODO/i.test(words),
        slug + " is finished",
      );
      const canvas = v.querySelector("canvas");
      await until(
        () =>
          canvas
            .getContext("2d")
            .getImageData(0, 0, 180, 74)
            .data.some((n, i) => i % 4 < 3 && n > 200),
        slug + " drawing",
        2000,
      );
      v.querySelector(".out").click();
      await until(
        () => v.querySelector(".out").textContent.startsWith("Return"),
        slug + " qat is out",
        2000,
      );
      check(
        !v.textContent.includes("Get the manager") &&
          /no public repository yet|not hosted here yet/.test(words),
        slug + " says where it stands",
      );
      tap(".hotline");
      check(
        one("#service").open &&
          text(".ticket-id") ===
            v.querySelector("h2").textContent.split(" ")[0],
        slug + " manager",
      );
      tap(".dismiss");
      size("bench " + slug);
      close();
    }
    check(
      one('[data-page="watch"] a[href="https://github.com/fmctools/figOS"]'),
      "credit for figOS",
    );

    // The desk, a game from the desk, and the cat
    tap(".change-view");
    start = location.href;
    check(
      !shown(one("#qat-cam")) && shown(one(".areas")),
      "the desk in the slot",
    );
    tap(".spot[data-device=screen]");
    tap("[title=cats]");
    tap("[title=cats]");
    tap(".back");
    tap(".spot[data-device=fans]");
    const origin = one("#message [data-project=qarc]");
    origin.click();
    check(view()?.dataset.page === "qarc", "from the fans");
    check(text(".qa-status").includes("Gorbachev"), "qarc kept its state");
    close();
    check(
      document.activeElement === origin && !one(".pat").hidden,
      "focus and cat restored",
    );
  },
);
