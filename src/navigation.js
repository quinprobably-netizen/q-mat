// Keep the board, shell and views alive between local and hosted routes.
const machine = document.querySelector(".qmatq");
const desk = machine.querySelector("#night");
const slot = machine.querySelector(".slot");
const manager = document.querySelector("#service");
const hotline = machine.querySelector(".hotline");
const switcher = document.querySelector(".change-view");
const pages = new Map(
  [...slot.querySelectorAll("[data-page]")].map((p) => [p.dataset.page, p]),
);
const bySlug = new Map(PROJECTS.map((p) => [p.slug, p]));
const initialized = new Set();
const local = location.protocol === "file:";
let current;
let currentSlug;
let origin;
let scrollPosition = 0;
switcher.hidden = false;

// The seven Blood projects share a page and open it on their own floor.
const pageOf = (slug) =>
  pages.get(bySlug.get(slug)?.kind === "blood" ? "blood" : slug);

function readRoute() {
  // The site root is the BBS even after a reload inside a game.
  const path =
    location.pathname
      .split("/")
      .pop()
      .replace(/\.html$/, "") || "index";
  const hash = location.hash.slice(1);
  if (hash === "machine" || hash === "desk" || pageOf(hash)) return hash;
  return pages.has(path) || path === "index"
    ? path
    : document.body.dataset.entry;
}

const announce = () =>
  machine.dispatchEvent(
    new CustomEvent("view", {
      detail: {
        page: current?.dataset.page ?? (current ? "desk" : "home"),
        slug: currentSlug,
      },
    }),
  );

function restore() {
  const name = readRoute();
  const page = pageOf(name);
  const view = page || (name === "desk" ? desk : null);
  const slug = page && (name === "blood" ? "blood-qepler" : name);
  if (view === current && slug === currentSlug) return;
  if (manager.open) manager.close();
  if (current) {
    current.hidden = true;
    if (currentSlug)
      machine.dispatchEvent(new CustomEvent("visit", { detail: currentSlug }));
  }
  const firstLoad = current === undefined;
  current = view;
  currentSlug = slug;
  slot.hidden = !view;
  machine.querySelector("#qat-cam").hidden = !!view;
  switcher.textContent = view === desk ? "← Q-MAT" : "Original desk →";
  switcher.href = view === desk ? "#machine" : "#desk";
  if (view) view.hidden = false;
  announce();
  if (page) {
    const key = page.dataset.page;
    const fromDesk = history.state?.fromDesk;
    const back = page.querySelector("[data-desk]");
    back.textContent = fromDesk ? "← Desk" : "← Q-MAT";
    back.href = fromDesk ? "index.html#desk" : "index.html";
    if (!initialized.has(page)) {
      (players[key] ?? players.bench)(page.querySelector("section"), key);
      initialized.add(page);
    }
    page.dispatchEvent(new CustomEvent("show", { detail: slug }));
    document.title =
      (key === "blood" ? "Blood" : bySlug.get(slug).name) + " · q’s projects";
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
const routeTo = (slug) => (local ? "#" + slug : bySlug.get(slug).href);

// Picking a floor on the Blood page keeps the address and the file list in
// step with it, so a reload comes back to the same project.
machine.addEventListener("pick", ({ detail }) => {
  if (current !== pages.get("blood") || detail === currentSlug) return;
  currentSlug = detail;
  history.replaceState(history.state, "", routeTo(detail));
  announce();
});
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
  const slug = a.dataset.project;
  const page = pageOf(slug);
  if (!page) return;
  // A change of view stays in the same history entry. Back always restores
  // the desk or the BBS, including the focus and scroll position we left.
  const switching = current && current !== desk;
  try {
    if (switching) history.replaceState(history.state, "", routeTo(slug));
    else
      history.pushState(
        { nightShift: true, fromDesk: current === desk },
        "",
        routeTo(slug),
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
  if (current === page && currentSlug === slug) {
    // The Blood page may have wandered off to another floor since.
    page.dispatchEvent(new CustomEvent("show", { detail: slug }));
    page.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  } else restore();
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
