// Helpers for the test pages. Each page runs one suite against the real site
// and replaces itself with PASS or the reasons it failed.
const one = (s) => document.querySelector(s);
const all = (s) => [...document.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const failures = new Set();
const check = (ok, why) => {
  if (!ok) failures.add(why);
};
const wait = (ms) => new Promise((done) => setTimeout(done, ms));
async function until(ready, why, limit = 9000) {
  const end = performance.now() + limit;
  while (!ready()) {
    if (performance.now() > end) return check(false, "Timed out: " + why);
    await wait(30);
  }
}
const shown = (el) => !!el?.getClientRects().length;
const text = (s) => one(s)?.textContent ?? "";
function tap(s) {
  const el = typeof s === "string" ? one(s) : s;
  if (!el) throw Error("Missing " + s);
  el.click();
}
const keypress = (key, target = document.activeElement) => {
  const e = new KeyboardEvent("keydown", {
    key,
    bubbles: true,
    cancelable: true,
  });
  target.dispatchEvent(e);
  return e;
};
/// Nothing may stick out of its box or make the page scroll sideways. Labels
/// that are centered on the end of an axis, or on a thing on the desk, may.
function size(where = "") {
  for (const el of all("body *")) {
    if (!(el instanceof HTMLElement) || !el.clientWidth) continue;
    if (el.scrollWidth <= el.clientWidth + 1) continue;
    if (getComputedStyle(el).overflowX !== "visible") continue;
    if (el.matches(".curve, .ax, .spot")) continue;
    check(
      false,
      `${where} <${el.tagName.toLowerCase()} class="${el.className}"> is ${el.scrollWidth} in ${el.clientWidth}`,
    );
  }
  check(
    document.documentElement.scrollWidth <= innerWidth + 1,
    where + " page is " + document.documentElement.scrollWidth + " wide",
  );
}
const view = () => one(".slot:not([hidden]) > :not([hidden])");
/// Go back to a route the way the browser would, without waiting for it.
function visit(route) {
  history.replaceState(null, "", route);
  window.dispatchEvent(new PopStateEvent("popstate"));
}
const back = () =>
  new Promise((done) => {
    window.addEventListener("popstate", () => setTimeout(done), { once: true });
    history.back();
  });
async function suite(name, run) {
  window.addEventListener("error", (e) => check(false, "Error: " + e.message));
  try {
    await run();
  } catch (e) {
    failures.add(e.stack);
  }
  document.body.innerText = failures.size
    ? "FAIL " + [...failures].join(" / ")
    : "PASS " + innerWidth + "px · " + name;
}
