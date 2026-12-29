// The browser's own history: Back, Forward, Escape and direct entries.
suite("Back, Forward, Escape, entries, game state and focus", async () => {
  const forward = () =>
    new Promise((done) => {
      window.addEventListener("popstate", () => setTimeout(done), {
        once: true,
      });
      history.forward();
    });
  const hosted = location.protocol !== "file:";
  const home = location.href;
  const address = (slug, file = slug) =>
    hosted ? location.href.endsWith("/" + file) : location.hash === "#" + slug;

  // A reload inside a game keeps that game as the entry page, so Back to the
  // site root must not reopen it. File URLs can't change path.
  if (hosted) {
    const { entry } = document.body.dataset;
    for (const [slug, title] of [
      ["qarc", "qarc"],
      ["reqall", "reqall"],
      ["i3322", "i3322"],
      ["blood", "Blood"],
    ]) {
      document.body.dataset.entry = slug;
      visit(slug + ".html");
      check(view()?.dataset.page === slug, "entry " + slug);
      check(document.title.startsWith(title), "title " + slug);
      visit("./");
      check(!view(), "the site root reopened " + slug);
    }
    document.body.dataset.entry = entry;
    visit(home);
  }

  // Desk, a game, another game, back to the desk
  tap(".change-view");
  const desk = location.href;
  check(!one('.qmatq-bay[data-selected="true"]'), "no file on the desk");
  tap(".spot[data-device=fans]");
  const origin = one("#message [data-project=qarc]");
  origin.click();
  check(address("qarc", "qarc.html"), "address of qarc");
  tap('[data-pl2="3"]');
  tap('.qmatq-project-link[data-project="torquil"]');
  check(
    view().dataset.page === "torquil" &&
      view().querySelector("[data-desk]").textContent.includes("Desk"),
    "switching keeps the way back to the desk",
  );
  tap('[data-select-slot="5"]');
  const project = location.href;
  await back();
  check(location.href === desk && view()?.id === "night", "Back to the desk");
  check(document.activeElement === origin, "focus on the link");
  await forward();
  check(location.href === project, "Forward to qarc");
  check(text(".qa-status").includes("Gorbachev"), "qarc kept its state");
  const gone = new Promise((done) =>
    window.addEventListener("popstate", () => setTimeout(done), { once: true }),
  );
  keypress("Escape", view());
  await gone;
  check(view()?.id === "night", "Escape goes back to the desk");
  keypress("Escape", document.body);
  check(!view(), "Escape leaves the desk");

  // The Blood page moves its address with the floor and adds no history
  tap("#tab-blood");
  tap('.qmatq-project-link[data-project="quire"]');
  check(address("quire", "blood.html#quire"), "address of quire");
  check(text(".bl-info h3") === "quire", "quire’s floor");
  const length = history.length;
  tap('.bl-strip [data-floor="7"]');
  check(address("sanguine", "blood.html#sanguine"), "address of Sanguine");
  check(
    one('.qmatq-bay[data-selected="true"]').textContent.includes("Sanguine"),
    "the list follows the page",
  );
  tap('.qmatq-project-link[data-project="qlinic"]');
  check(text(".bl-info h3") === "qlinic", "the page follows the list");
  // The same link again, after a walk to a layer with no address of its own
  const again = (why) => {
    tap('.qmatq-project-link[data-project="qlinic"]');
    check(
      text(".bl-info h3") === "qlinic" && !one(".bl-send").disabled,
      "back to its floor " + why,
    );
  };
  tap('.bl-strip [data-floor="6"]');
  check(text(".bl-info h3") === "Tesla K80", "down to the card");
  again("from the card");
  tap(".bl-send:not(.bl-open)");
  await until(() => text(".bl-info h3") !== "qlinic", "the job moves");
  again("from a job");
  check(address("qlinic", "blood.html#qlinic"), "address of qlinic");
  check(history.length === length, "one entry for the whole page");
  await back();
  check(!view(), "Back to the BBS");
  await forward();
  check(text(".bl-info h3") === "qlinic", "Forward to the same floor");
  await back();

  // A bench card
  tap("#tab-lab");
  tap('.qmatq-project-link[data-project="watch"]');
  check(address("watch", "index.html#watch"), "address of Watch OS");
  await back();
  check(!view(), "Back from the bench");
  visit(hosted ? "index.html#frank" : "#frank");
  check(view()?.dataset.page === "frank", "straight to a bench card");
  visit("#nothing-here");
  check(!view(), "an unknown address is the BBS");
});
