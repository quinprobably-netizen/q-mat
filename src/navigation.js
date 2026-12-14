// Hosted project routes have standalone HTML pages. A local copy of the
// index can open the same games using fragments without reading other files.
const home = document.querySelector("#workbench");
const pages = new Map(
  [...document.querySelectorAll("[data-page]")].map((page) => [
    page.dataset.page,
    page,
  ]),
);
const initialized = new Set();
function activate(page) {
  if (initialized.has(page)) return;
  players[page.dataset.page](page.querySelector("section"));
  initialized.add(page);
}
if (!home) {
  const page = pages.values().next().value;
  activate(page);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") page.querySelector("[data-desk]").click();
  });
  return;
}

const machine = home.querySelector(".qmatq");
const desk = home.querySelector("#night");
const switcher = home.querySelector(".change-view");
const manager = home.querySelector("#service");
const title = document.title;
let current = null;
let origin = null;
let scrollPosition = 0;
switcher.hidden = false;

function showHome(onDesk) {
  machine.hidden = onDesk;
  desk.hidden = !onDesk;
  switcher.textContent = onDesk ? "← Q-MAT" : "Original desk →";
  switcher.href = onDesk ? "#machine" : "#desk";
  document.title = onDesk ? "q’s desk · Night shift" : title;
}

function restore() {
  const url = new URL(location.href);
  const name =
    url.hash.slice(1) ||
    url.pathname
      .split("/")
      .pop()
      .replace(/\.html$/, "");
  const page = pages.get(name) ?? null;
  if (manager.open) manager.close();
  if (!page) showHome(name === "desk");
  if (current === page) return;
  if (current) current.hidden = true;
  if (page) {
    home.hidden = true;
    page.hidden = false;
    const fromDesk = history.state?.fromDesk;
    const back = page.querySelector("[data-desk]");
    back.textContent = fromDesk ? "← Desk" : "← Q-MAT";
    back.href = fromDesk ? "index.html#desk" : "index.html";
    activate(page);
    document.title = page.dataset.page + " · q’s projects";
    page.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  } else {
    home.hidden = false;
    machine.dispatchEvent(
      new CustomEvent("visit", { detail: current.dataset.page }),
    );
    window.scrollTo(0, scrollPosition);
    if (origin?.isConnected) origin.focus({ preventScroll: true });
  }
  current = page;
}
function back() {
  if (history.state?.nightShift) history.back();
  else {
    history.replaceState(null, "", location.href.split("#")[0]);
    restore();
  }
}
document.addEventListener("click", (e) => {
  if (
    e.defaultPrevented ||
    e.button !== 0 ||
    e.metaKey ||
    e.ctrlKey ||
    e.shiftKey ||
    e.altKey
  )
    return;
  const a = e.target.closest("a");
  if (!a || a.target) return;
  if (current && a.hasAttribute("data-desk")) {
    e.preventDefault();
    back();
    return;
  }
  if (a === switcher) {
    e.preventDefault();
    history.replaceState(null, "", a.getAttribute("href"));
    restore();
    window.scrollTo(0, 0);
    const first = desk.hidden
      ? machine.querySelector("a")
      : desk.querySelector(".spot");
    first.focus({ preventScroll: true });
    return;
  }
  const page = pages.get(a.dataset.project);
  if (!page) return;
  const route =
    location.protocol === "file:"
      ? "#" + a.dataset.project
      : a.getAttribute("href");
  try {
    history.pushState({ nightShift: true, fromDesk: !desk.hidden }, "", route);
  } catch {
    return;
  }
  e.preventDefault();
  origin = manager.open
    ? machine.querySelector(".manager-call")
    : document.activeElement === machine.querySelector("input")
      ? document.activeElement
      : a;
  scrollPosition = window.scrollY;
  restore();
});
document.addEventListener("keydown", (e) => {
  if (current && e.key === "Escape" && !e.defaultPrevented) {
    e.preventDefault();
    back();
  }
});
window.addEventListener("popstate", restore);
window.addEventListener("hashchange", restore);
restore();
