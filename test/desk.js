// Exercise the built page through its public controls. Avoid following outbound links.
const one = (s) => document.querySelector(s);
const all = (s) => Array.from(document.querySelectorAll(s));
const failures = [];
const check = (ok, msg) => {
  if (!ok) failures.push(msg);
};
const finish = () => document.getAnimations().forEach((a) => a.finish());
function size() {
  finish();
  for (const el of all(
    "main,#night,.stage,.read,.controls,.film,.bezel,#message,#projects,#projects a",
  )) {
    check(
      el.scrollWidth <= el.clientWidth + 1,
      (el.className || el.id || el.tagName) + " overflow",
    );
  }
  check(document.documentElement.scrollWidth <= innerWidth + 1, "page width");
}
const keyEscape = () =>
  one("#night").dispatchEvent(
    new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
  );
const spot = (d) => '.spot[data-device="' + d + '"]';
const pick = (d) => '[aria-label^="Pick ' + d + ' "]';
function tap(sel) {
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
try {
  one(".change-view").click();
  const coffee = one(".qmatq-coffee");
  check(coffee.href === "https://buymeacoffee.com/Q_theagenticidiot", "coffee");
  check(!one("#projects").open, "starts collapsed");
  size();
  const projects = all("#projects a");
  check(projects.length === 10, "project count");
  for (const a of projects)
    check(
      a.dataset.device
        ? a.getAttribute("href") === a.dataset.project + ".html"
        : a.href ===
            "https://github.com/quinprobably-netizen/" + a.dataset.project,
      "repository " + a.dataset.project,
    );
  tap("summary");
  size();
  check(one("#projects").open, "open directory");
  tap("summary");
  for (const device of ["router", "fans", "mug", "lights", "plant"]) {
    tap(spot(device));
    const expected = projects
      .filter((a) => a.dataset.device === device)
      .map((a) => a.dataset.project)
      .join(",");
    check(links() === expected, "links for " + device);
    check(
      one(spot(device)).getAttribute("aria-pressed") === "true",
      "selection " + device,
    );
    size();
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
    tap(spot("screen"));
    size();
    check(links() === "torquil", "screen");
    check(
      document.activeElement === one(".back") && one(".pan").inert,
      "focus",
    );
    check(all(pick(name)).length === 2, "initial distribution " + name);
    tap(pick(name));
    check(
      new Set(all(".film button").map((btn) => btn.title)).size === 6,
      "missing topic after " + name,
    );
    check(
      links() === "torquil" && all(pick(name)).length === 6,
      "first " + name,
    );
    tap(pick(name));
    size();
    check(
      links() === "torquil" &&
        all('[title="Start over"]').length === 12 &&
        one("#prompt").textContent.includes(name),
      "second " + name,
    );
    keyEscape();
    size();
    check(
      document.activeElement === one(spot("screen")) && one("#monitor").inert,
      "return",
    );
    if (name === "cats") {
      for (const line of ["mrrp", "keyboard", "jjjj"]) {
        tap(".pat");
        size();
        check(one("#message").textContent.includes(line), "pet " + line);
      }
    }
    tap(spot("screen"));
    check(all('[title="Start over"]').length === 12, "keep feed");
    tap(".reset");
    check(all(pick(name)).length === 2, "reset");
    tap(".back");
    size();
    check(one(".pat").hidden, "cat went home");
  }
  tap(spot("screen"));
  tap(pick("coffee"));
  tap(pick("music"));
  check(all(pick("music")).length === 6, "change topic");
  tap(pick("music"));
  tap('[title="Start over"]');
  check(all(pick("music")).length === 2, "restart by tile");
} catch (e) {
  failures.push(e.stack);
}
document.body.innerText = failures.length
  ? "FAIL " + [...new Set(failures)].join(" / ")
  : "PASS " +
    innerWidth +
    "px · links, desk, feed, cat, keyboard focus, sizing";
