function setupManager(trigger, qats, selectedBay) {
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
    const qat = qats[index];
    dialog.dataset.level = level;
    get("#ticket-title").textContent = phases[level];
    get(".ticket-id").textContent = qat.code;
    get(".complaint").textContent = qat.issue;
    get(".reply").textContent = [
      "",
      qat.answer,
      "Ticket closed. There is no one above the little one.",
    ][level];
    get(".raise").textContent = ["Get the manager", "Escalate", "Reopen"][
      level
    ];
    const link = get(".try");
    link.dataset.project = qat.name;
    link.href = qat.name + ".html";
    link.textContent = "Try " + qat.name + " →";
  }

  trigger.onclick = () => {
    show(selectedBay(), 1);
    dialog.showModal();
    dialog.scrollTop = 0;
  };
  get(".next").onclick = () => show((ticket + 1) % qats.length, 0);
  get(".raise").onclick = () => show(ticket, (phase + 1) % phases.length);
  get(".counter").onclick = () => {
    get(".reply").textContent = pets[scratches++ % pets.length];
  };
  get(".dismiss").onclick = () => dialog.close();
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
}
