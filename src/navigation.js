// Keep the board, shell and game instances alive between local and hosted routes.
const machine = document.querySelector(".qmatq");
const desk = machine.querySelector("#night");
const slot = machine.querySelector(".slot");
const manager = document.querySelector("#service");
const hotline = machine.querySelector(".hotline");
const switcher = document.querySelector(".change-view");
const pages = new Map(
  [...slot.querySelectorAll("[data-page]")].map((p) => [p.dataset.page, p]),
);
const initialized = new Set();
const local = location.protocol === "file:";
let current;
let origin;
let scrollPosition = 0;
switcher.hidden = false;

function restore() {
  // The site root is the BBS even after a reload inside a game.
  const path =
    location.pathname
      .split("/")
      .pop()
      .replace(/\.html$/, "") || "index";
  const name =
    location.hash.slice(1) ||
    (pages.has(path) || path === "index" ? path : document.body.dataset.entry);
  const page = pages.get(name);
  const view = page || (name === "desk" ? desk : null);
  if (view === current) return;
  if (manager.open) manager.close();
  if (current) {
    current.hidden = true;
    if (current !== desk)
      machine.dispatchEvent(
        new CustomEvent("visit", { detail: current.dataset.page }),
      );
  }
  const firstLoad = current === undefined;
  current = view;
  slot.hidden = !view;
  hotline.hidden = !view;
  machine.querySelector("#qat-cam").hidden = !!view;
  machine.querySelector(".sysop").hidden = !!view;
  switcher.textContent = view === desk ? "← Q-MAT" : "Original desk →";
  switcher.href = view === desk ? "#machine" : "#desk";
  if (view) view.hidden = false;
  const slug = page?.dataset.page;
  machine.dispatchEvent(
    new CustomEvent("view", { detail: slug || (view ? "desk" : "home") }),
  );
  if (page) {
    const fromDesk = history.state?.fromDesk;
    const back = page.querySelector("[data-desk]");
    back.textContent = fromDesk ? "← Desk" : "← Q-MAT";
    back.href = fromDesk ? "index.html#desk" : "index.html";
    if (!initialized.has(page)) {
      players[slug](page.querySelector("section"));
      initialized.add(page);
    }
    document.title = slug + " · q’s projects";
    if (!firstLoad) page.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  } else {
    document.title = view
      ? "q’s desk · Night shift"
      : "Q-MAT BBS · q’s projects";
    if (firstLoad) return;
    const returning = origin?.getClientRects().length;
    const focus = returning
      ? origin
      : view
        ? desk.querySelector(".spot")
        : machine.querySelector("[data-home]");
    focus.focus({ preventScroll: true });
    window.scrollTo(0, returning ? scrollPosition : 0);
  }
}

function switchView(onDesk) {
  const route = local
    ? onDesk
      ? "#desk"
      : "#machine"
    : "index.html" + (onDesk ? "#desk" : "");
  origin = null;
  history.replaceState(null, "", route);
  restore();
  window.scrollTo(0, 0);
}
function back() {
  if (history.state?.nightShift) history.back();
  else switchView(false);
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
  if (a.hasAttribute("data-desk")) {
    e.preventDefault();
    back();
    return;
  }
  if (a === switcher || a.hasAttribute("data-home")) {
    e.preventDefault();
    switchView(a === switcher && current !== desk);
    return;
  }
  const page = pages.get(a.dataset.project);
  if (!page) return;
  const route = local ? "#" + a.dataset.project : a.getAttribute("href");
  // A change of game stays in the same history entry. Back always restores
  // the desk or the BBS, including the focus and scroll position we left.
  const switching = current && current !== desk;
  try {
    if (switching) history.replaceState(history.state, "", route);
    else
      history.pushState(
        { nightShift: true, fromDesk: current === desk },
        "",
        route,
      );
  } catch {
    return;
  }
  e.preventDefault();
  if (!switching) {
    origin = manager.open
      ? current
        ? hotline
        : machine.querySelector(".manager-call")
      : document.activeElement === machine.querySelector(".shell input")
        ? document.activeElement
        : a;
    scrollPosition = window.scrollY;
  }
  if (manager.open) manager.close();
  if (current === page) page.focus();
  else restore();
});
document.addEventListener("keydown", (e) => {
  if (current && e.key === "Escape" && !manager.open && !e.defaultPrevented) {
    e.preventDefault();
    if (current === desk) switchView(false);
    else back();
  }
});
window.addEventListener("popstate", restore);
window.addEventListener("hashchange", restore);
restore();
