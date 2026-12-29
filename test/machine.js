// The board: four areas, 32 files, the shell, the manager and the tray.
suite("four areas, shell, 32 tickets, tray, layout and visits", async () => {
  const root = one(".qmatq");
  const dialog = one("#service");
  const sky = one(".skyline");
  const input = one(".shell input");
  const start = location.href;
  const tabs = all(".areas [role=tab]");
  const links = all(".qmatq-project-link");
  const keys = all("[data-select-slot]");
  const names = links.map((a) => a.textContent.trim());
  const log = () => text(".log");
  const type = (line) => {
    input.value = line;
    input.form.requestSubmit();
  };
  const phone = one("#workbench").clientWidth <= 700;
  const inView = (list) => list.filter(shown);

  // Starting point
  check(shown(root) && one("#night").hidden, "The BBS comes first");
  check(one(".slot").hidden, "Nothing is open");
  check(
    shown(one(".hotline")) === phone,
    "a phone has the manager in the top bar",
  );
  check(one("[data-restock]").disabled, "nobody to restock");
  check(
    one(".qmatq-coffee").href === "https://buymeacoffee.com/Q_theagenticidiot",
    "coffee URL",
  );
  check(text(".greet").includes("I research intelligent systems"), "greeting");
  check(links.length === 32 && keys.length === 32, "32 files");
  check(new Set(names).size === 32, "32 different names");
  size("home");

  // Four areas, each with its own city
  const colors = () => {
    const { width, height } = sky;
    const pixels = sky.getContext("2d").getImageData(0, 0, width, height).data;
    const sum = [0, 0, 0];
    pixels.forEach((v, i) => i % 4 < 3 && (sum[i % 4] += v));
    return sum;
  };
  const cities = [];
  for (const [i, count] of [12, 7, 8, 5].entries()) {
    tabs[i].click();
    const wing = tabs[i].dataset.wing;
    check(tabs[i].getAttribute("aria-selected") === "true", wing + " tab");
    check(inView(links).length === count, wing + " has " + count + " files");
    check(sky.dataset.wing === wing, wing + " skyline");
    check(one("#workbench").dataset.wing === wing, wing + " colors");
    size(wing);
    await wait(calm ? 60 : 900);
    cities.push(colors().join());
    if (wing === "blood") {
      const [r, g, b] = colors();
      check(r > g * 1.6 && r > b * 1.6, "Blood’s city is crimson");
    }
  }
  check(new Set(cities).size === 4, "four different cities");
  keypress("ArrowRight", tabs[3]);
  check(document.activeElement === tabs[0], "arrow keys move between areas");
  keypress("2", document.body);
  check(one("#workbench").dataset.wing === "blood", "2 opens Blood");
  keypress("1", document.body);

  // Shell
  tap(".baud");
  check(log().includes("1996") && text(".baud").includes("960 px"), "baud");
  keypress("/", document.body);
  check(document.activeElement === input, "/ focuses the shell");
  type("help");
  check(/sudo[\s\S]*reqall remember/.test(log()), "help");
  size("help");
  type("SeLeCt a6");
  check(one(".qmatq-led-open").dataset.project === "qarc", "select by code");
  type("sudo");
  check(dialog.open && text(".reply").includes("firmware"), "sudo");
  check(text(".ticket-id") === "A6", "sudo asks about the selected file");
  tap(".dismiss");
  input.focus();
  input.value = "draft";
  keypress("ArrowUp");
  check(input.value === "sudo", "history");
  keypress("ArrowUp");
  check(input.value === "SeLeCt a6", "older history");
  keypress("ArrowDown");
  keypress("ArrowDown");
  check(input.value === "draft", "the draft comes back");
  type("cd blood");
  check(
    sky.dataset.wing === "blood" && one(".slot").hidden,
    "cd changes the area and opens nothing",
  );
  type("ls");
  for (const name of ["blood-qepler", "Sanguine", "quarry"])
    check(log().includes(name), "ls lists " + name);
  type("lab");
  check(inView(links).length === 8, "lab");
  type("games");
  check(inView(links).length === 5, "games");
  type("cd nowhere");
  check(log().includes("cd public, blood"), "cd to nowhere");
  type("public");
  type("vend qarc");
  check(text(".qmatq-led-count").startsWith("1/32"), "vend by name");
  type("pspsps");
  check(text(".qmatq-led-count").startsWith("2/32"), "pspsps");
  type("pet");
  check(log().includes("mrrp"), "pet");
  type("restock");
  check(root.dataset.hasChute === "0", "restock");
  type("whoami");
  check(log().includes("allegedly"), "whoami");
  type("groups");
  check(log().includes("qats"), "groups");
  type("cat");
  check(log().includes("Be more specific"), "cat");
  type("exit");
  check(log().includes("log out any time"), "exit");
  type("reqall recall");
  check(log().includes("Nothing yet"), "an empty hive");
  type("reqall remember the qat bites");
  check(log().includes("saved. id=1 trust=owner"), "remember");
  for (const line of [
    "reqall remember api_key=sk-meow-4417-aaaa-bbbb",
    "REQALL  Remember api_key=sk-meow-4417-aaaa-bbbb",
    "reqall remember api  key: meow-double-space",
  ]) {
    type("whoami");
    type(line);
    check(
      log().endsWith(
        "$ reqall remember [redacted]refused: that looks like a key. It isn’t saved.",
      ),
      "no secrets in the hive: " + line,
    );
    keypress("ArrowUp", input);
    check(input.value === "whoami", "the history skips it: " + input.value);
    for (let i = 0; i < 40; i++) {
      keypress("ArrowUp", input);
      check(!input.value.includes("meow"), "no secret in the history");
    }
  }
  type("remember password: sk-meow-4417");
  check(log().includes("$ [redacted]"), "nor in a mistyped command");
  check(!log().includes("sk-meow"), "no secret in the log");
  type("clear");
  type("reqall recall");
  check(
    log().includes("the qat bites") && !log().includes("sk-meow"),
    "recall",
  );
  type("<b>not a command</b>");
  check(log().includes("not found") && !one(".log b"), "unknown command");
  check(
    one(".log").scrollHeight >= one(".log").clientHeight,
    "the log scrolls",
  );
  type("clear");
  check(!log(), "clear");
  type("run a6");
  check(view()?.dataset.page === "qarc", "run by code");
  check(links[5].getAttribute("aria-current") === "page", "current file");
  size("qarc");

  // The list stays, beside the view or under it
  const slot = one(".slot").getBoundingClientRect();
  const box = (el) => el.getBoundingClientRect();
  const bays = all('.listing[data-wing="public"] .qmatq-bay').map(box);
  if (phone) {
    check(box(one(".areas")).top >= slot.bottom, "areas under the view");
    check(bays[0].top >= box(one(".areas")).bottom, "files under the areas");
    check(
      [0, 4, 8].every(
        (n) =>
          bays[n].top === bays[n + 3].top &&
          (n === 8 || bays[n + 4].top > bays[n].top),
      ),
      "rows of four",
    );
  } else {
    check(
      [...bays, ...tabs.map(box)].every((b) => b.right <= slot.left + 1),
      "areas and files beside the view",
    );
  }
  check(shown(one(".hotline")), "the manager is one click away");
  check(shown(one(".sysop")) === phone, "one manager is enough");
  tabs[3].click();
  check(view()?.dataset.page === "qarc", "browsing leaves the view open");
  check(one(".slot").dataset.wing === "public", "the view keeps its colors");
  const picked = () =>
    all('.qmatq-bay[data-selected="true"] .qmatq-project-link')
      .map((a) => a.dataset.project)
      .join();
  check(picked() === "cat-run", "the new area’s first file: " + picked());
  check(
    links[5].getAttribute("aria-current") === "page",
    "qarc is still the open one",
  );
  keypress("2", document.body);
  check(picked() === "blood-qepler", "2 picks a Blood file: " + picked());
  type("run");
  check(view()?.dataset.page === "blood", "run opens the picked file");
  type("run a6");
  visit(start);
  check(document.activeElement === input, "focus returns to the shell");
  check(log().includes("Back from qarc"), "somebody noticed");

  // Shortcuts on the list
  type("public");
  type("select a6");
  keypress("Escape", input);
  check(document.activeElement === keys[5], "Escape goes to the list");
  keypress("ArrowDown");
  check(document.activeElement === keys[6], "down one file");
  keypress("Enter");
  check(view()?.dataset.page === "omarchy-oc", "Enter runs it");
  visit(start);
  keys[4].focus();
  check(
    !keypress("Enter").defaultPrevented,
    "Enter still works on another picture",
  );
  keypress("m", document.body);
  check(dialog.open, "m");
  tap(".dismiss");
  keypress("l", document.body);
  check(one("#projects").open, "l");
  one("#projects").open = false;
  keypress("d", document.body);
  check(shown(one("#night")), "d");
  tap(".change-view");
  check(one("#night").hidden && one(".slot").hidden, "back from the desk");

  // 32 tickets
  const complaints = new Set();
  const replies = new Set();
  for (const [i, key] of keys.entries()) {
    tabs
      .find((t) => t.dataset.wing === key.closest(".listing").dataset.wing)
      .click();
    key.click();
    check(text(".description").length > 20, "description " + names[i]);
    tap(".manager-call");
    check(dialog.open, "ticket " + names[i]);
    check(
      text(".ticket-id") === key.textContent.trim(),
      "ticket code " + names[i],
    );
    check(text(".try").includes(names[i]), "ticket link " + names[i]);
    check(
      one(".try").getAttribute("href") === links[i].getAttribute("href"),
      "ticket target " + names[i],
    );
    complaints.add(text(".complaint"));
    replies.add(text(".reply"));
    check(shown(one("#service .manager")), "the little manager");
    size("ticket " + names[i]);
    tap("#service .raise");
    check(
      text("#ticket-title") === "CLOSED" &&
        text(".reply").includes("little one"),
      "escalate",
    );
    tap("#service .raise");
    check(text("#ticket-title") === "QAT SUPPORT", "reopen");
    tap("#service .counter");
    check(text(".reply").length > 0, "pet the technician");
    tap("#service .next");
    check(text(".try").includes(names[(i + 1) % 32]), "next ticket");
    tap(".dismiss");
    check(!dialog.open, "hang up");
  }
  check(complaints.size === 32, "32 different problems");
  check(replies.size === 32, "32 different answers");

  // The tray
  check(root.dataset.hasChute === "0", "tickets leave the qats upstairs");
  tap("[data-coffee-vend]");
  check(
    root.dataset.hasCoffee === "1" && root.dataset.hasChute === "1",
    "coffee comes with a qat",
  );
  one("[data-restock]").focus();
  tap("[data-restock]");
  check(one("[data-restock]").disabled, "restocked");
  check(
    document.activeElement === one(".qmatq-chute-btn"),
    "the tray takes the focus",
  );
  check(!shown(one(".vended")), "nobody to count");
  tap(".qmatq-chute-btn");
  check(text(".qmatq-led-count").startsWith("1/32"), "PUSH");
  check(
    shown(one(".vended")) === phone && text(".vended").includes("1/32"),
    "a phone counts next to the button",
  );
  tap("[data-restock]");
  const tray = one(".qmatq-chute-btn canvas");
  one(".qmatq-chute-btn").scrollIntoView({ block: "center" });
  await wait(250);
  const empty = tray.toDataURL();
  for (const [i, key] of keys.entries()) {
    tabs
      .find((t) => t.dataset.wing === key.closest(".listing").dataset.wing)
      .click();
    key.click();
    tap(i % 2 ? ".camera" : ".qmatq-btn-vend");
    check(text(".qmatq-led-count").startsWith(i + 1 + "/32"), "vend " + i);
    check(key.closest(".qmatq-bay").dataset.vended === "true", "OUT " + i);
  }
  check(
    root.dataset.full === "1" && root.dataset.hasCoffee === "1",
    "all 32 and a coffee",
  );
  await until(() => tray.toDataURL() !== empty, "qats in the tray");
  size("pileup");
  tap(".qmatq-chute-btn");
  check(text(".qmatq-led-code").includes("PURR"), "pet the pile");
  check(text(".qmatq-btn-vend") === "Return qat", "Return qat");
  tap(".qmatq-btn-vend");
  check(
    root.dataset.full === "0" && text(".qmatq-led-count").startsWith("31/32"),
    "one goes back up",
  );
  tap("[data-restock]");
  check(root.dataset.hasChute === "0", "everybody back upstairs");

  // Every file opens something, and closing it gives the focus back
  for (const [i, a] of links.entries()) {
    const wing = a.closest(".listing").dataset.wing;
    tabs.find((t) => t.dataset.wing === wing).click();
    if (a.target) {
      check(
        a.href.startsWith("https://github.com/quinprobably-netizen/"),
        "repository " + names[i],
      );
      continue;
    }
    a.click();
    const slug = a.dataset.project;
    const expected = wing === "blood" ? "blood" : slug;
    check(view()?.dataset.page === expected, "opens " + names[i]);
    check(a.getAttribute("aria-current") === "page", "marks " + names[i]);
    check(document.title.includes("q’s projects"), "title " + names[i]);
    size("open " + names[i]);
    visit(start);
    check(one(".slot").hidden, "closes " + names[i]);
    check(document.activeElement === a, "focus after " + names[i]);
  }
  check(all('.qmatq-bay[data-visited="true"]').length === 30, "30 visits");
  tabs[0].click();
  if (!phone) {
    const mark = keys[5].firstChild;
    check(
      parseFloat(getComputedStyle(mark).fontSize) > 12 &&
        getComputedStyle(mark, "::after").content.includes("✓"),
      "a visited file keeps its code",
    );
  }

  // From a ticket into the game and back
  tabs[0].click();
  keys[5].click();
  tap(".manager-call");
  tap(".try");
  check(!dialog.open && view()?.dataset.page === "qarc", "from a ticket");
  tap('[data-pl2="3"]');
  check(text(".qa-status").includes("Gorbachev"), "190 W");
  await back();
  check(one(".slot").hidden, "Back closes the game");
  check(document.activeElement === one(".manager-call"), "focus on the ticket");
  check(text(".qmatq-led-code") === "PLAYED · A6", "played");
});
