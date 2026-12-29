// The original desk, through its public controls.
suite("links, desk, feed, cat, keyboard focus", async () => {
  const finish = () => document.getAnimations().forEach((a) => a.finish());
  const measure = (where) => {
    finish();
    size(where);
  };
  const keyEscape = () =>
    one("#night").dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
  const spot = (d) => '.spot[data-device="' + d + '"]';
  const pick = (d) => '[aria-label^="Pick ' + d + ' "]';
  function press(sel) {
    finish();
    const el = one(sel);
    if (!el) throw Error("Missing " + sel);
    const r = el.getBoundingClientRect();
    const x = r.left + r.width / 2,
      y = r.top + r.height / 2;
    check(
      !el.closest("[inert]") && r.width > 0 && r.height > 0,
      "inactive " + sel,
    );
    if (y < innerHeight && y > 0)
      check(el.contains(document.elementFromPoint(x, y)), "covered " + sel);
    el.click();
    finish();
  }
  const links = () =>
    all("#message a")
      .map((a) => a.dataset.project)
      .join(",");
  one(".change-view").click();
  const coffee = one(".qmatq-coffee");
  check(coffee.href === "https://buymeacoffee.com/Q_theagenticidiot", "coffee");
  check(!one("#projects").open, "starts collapsed");
  measure("desk");
  const projects = all("#projects a");
  check(projects.length === 32, "project count");
  const repo = "https://github.com/quinprobably-netizen/";
  for (const a of projects) {
    const name = a.firstElementChild.firstChild.data;
    const kind = a.querySelector("small").textContent;
    if (a.dataset.device)
      check(a.getAttribute("href") === name + ".html", "game " + name);
    else if (/ARCHIVED|FORK/.test(kind))
      check(a.href === repo + name && a.target, "repository " + name);
    else
      check(
        /^(blood|index)\.html#[\w-]+$/.test(a.getAttribute("href")) &&
          !a.target,
        "inside link " + name,
      );
  }
  press("summary");
  measure("desk");
  check(one("#projects").open, "open directory");
  press("summary");
  for (const device of [
    "router",
    "fans",
    "notes",
    "boxes",
    "mug",
    "lights",
    "plant",
  ]) {
    press(spot(device));
    const expected = projects
      .filter((a) => a.dataset.device === device)
      .map((a) => a.dataset.project)
      .join(",");
    check(links() === expected, "links for " + device);
    check(
      one(spot(device)).getAttribute("aria-pressed") === "true",
      "selection " + device,
    );
    measure("desk");
    keyEscape();
    check(!links(), "clear selection");
  }
  for (const name of [
    "astronomy",
    "cats",
    "synths",
    "coffee",
    "music",
    "hiking",
  ]) {
    press(spot("screen"));
    measure("desk");
    check(links() === "torquil", "screen");
    check(
      document.activeElement === one(".back") && one(".pan").inert,
      "focus",
    );
    check(all(pick(name)).length === 2, "initial distribution " + name);
    press(pick(name));
    check(
      new Set(all(".film button").map((btn) => btn.title)).size === 6,
      "missing topic after " + name,
    );
    check(
      links() === "torquil" && all(pick(name)).length === 6,
      "first " + name,
    );
    press(pick(name));
    measure("desk");
    check(
      links() === "torquil" &&
        all('[title="Start over"]').length === 12 &&
        one("#prompt").textContent.includes(name),
      "second " + name,
    );
    keyEscape();
    measure("desk");
    check(
      document.activeElement === one(spot("screen")) && one("#monitor").inert,
      "return",
    );
    if (name === "cats") {
      for (const line of ["mrrp", "keyboard", "jjjj"]) {
        press(".pat");
        measure("desk");
        check(one("#message").textContent.includes(line), "pet " + line);
      }
    }
    press(spot("screen"));
    check(all('[title="Start over"]').length === 12, "keep feed");
    press(".reset");
    check(all(pick(name)).length === 2, "reset");
    press(".back");
    measure("desk");
    check(one(".pat").hidden, "cat went home");
  }
  press(spot("screen"));
  press(pick("coffee"));
  press(pick("music"));
  check(all(pick("music")).length === 6, "change topic");
  press(pick("music"));
  press('[title="Start over"]');
  check(all(pick("music")).length === 2, "restart by tile");
});
