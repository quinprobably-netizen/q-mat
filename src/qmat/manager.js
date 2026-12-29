function setupManager(trigger, board) {
  const dialog = document.querySelector("#service");
  const get = (selector) => dialog.querySelector(selector);
  const phases = ["QAT SUPPORT", "MANAGEMENT", "CLOSED"];
  const pets = [
    "Your call is very important to us. Please keep scratching.",
    "mrrp. Your estimated wait time is one nap.",
    "Your issue has been marked “resolved by chin rub”.",
  ];
  let ticket,
    phase,
    scratches = 0;

  function show(index, level) {
    ticket = index;
    phase = level;
    const p = PROJECTS[index];
    dialog.dataset.level = level;
    dialog.dataset.wing = p.wing;
    get("#ticket-title").textContent = phases[level];
    get(".ticket-id").textContent = p.code;
    get(".complaint").textContent = p.issue;
    get(".reply").textContent = [
      "",
      p.answer,
      "Ticket closed. There is no one above the little one.",
    ][level];
    get(".raise").textContent = ["Get the manager", "Escalate", "Reopen"][
      level
    ];
    const link = get(".try");
    board.pointLink(link, p);
    link.textContent = {
      play: "Try " + p.name + " →",
      blood: "See " + p.name + " on the Blood page →",
      bench: "See " + p.name + " on the bench →",
      repo: p.name + " on GitHub ↗",
    }[p.kind];
  }

  trigger.onclick = () => {
    show(board.selected(), 1);
    dialog.showModal();
    dialog.scrollTop = 0;
  };
  get(".next").onclick = () => show((ticket + 1) % PROJECTS.length, 0);
  get(".raise").onclick = () => show(ticket, (phase + 1) % phases.length);
  get(".counter").onclick = () => {
    get(".reply").textContent = pets[scratches++ % pets.length];
  };
  get(".dismiss").onclick = () => dialog.close();
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
}
