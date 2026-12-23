// Exercise the browser's history stack, including a second visit via Forward.
(() => {
  const one = (selector) => document.querySelector(selector);
  // A reload inside a game keeps that game as the entry page, so Back to the
  // site root must not reopen it. File URLs cannot change path.
  if (location.protocol !== "file:") {
    const entry = document.body.dataset.entry;
    const visit = (route) => {
      history.replaceState(null, "", route);
      window.dispatchEvent(new PopStateEvent("popstate"));
    };
    document.body.dataset.entry = "qarc";
    visit("qarc.html");
    visit("./");
    if (one(".game:not([hidden])")) {
      document.body.innerText = "FAIL · site root reopened the entry game";
      return;
    }
    document.body.dataset.entry = entry;
  }
  one(".change-view").click();
  const start = location.href;
  const report = (message) => {
    document.body.innerText = message;
  };
  if (one('.qmatq-bay[data-selected="true"]'))
    return report("FAIL · stale project selection on desk");
  one(".spot[data-device=fans]").click();
  const origin = one("#message [data-project=qarc]");
  origin.click();
  one('[data-pl2="3"]').click();
  one('.qmatq-project-link[data-project="torquil"]').click();
  if (
    !one('[data-page="qarc"]').hidden ||
    !one('[data-page="torquil"] [data-desk]').textContent.includes("Desk")
  )
    return report("FAIL · switching games lost the return route");
  one('[data-select-slot="5"]').click();
  const project = location.href;
  let step = 0;
  const fail = setTimeout(
    () => report("FAIL · history stalled at " + step),
    2500,
  );
  window.addEventListener("popstate", () => {
    step++;
    if (step === 2) {
      if (
        location.href !== project ||
        one("[data-page=qarc]").hidden ||
        !one(".qa-status").textContent.includes("Gorbachev")
      ) {
        return report("FAIL · forward lost the project");
      }
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
      return;
    }
    if (
      location.href !== start ||
      start === project ||
      one("#workbench").hidden ||
      document.activeElement !== origin
    ) {
      return report("FAIL · desk URL, visibility or focus");
    }
    if (step === 1) return history.forward();
    clearTimeout(fail);
    report("PASS · Desk, Forward, Escape, game state and focus");
  });
  one("[data-page=qarc] [data-desk]").click();
})();
