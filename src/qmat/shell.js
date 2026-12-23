// Commands here only control the local toys. Keep user input out of markup.
function setupShell(root, qats, selected, selectSlot, vendSlot) {
  const get = (s) => root.querySelector(s);
  const form = get(".shell form");
  const input = form.elements.cmd;
  const output = get(".qmatq-led-msg");
  const code = get(".qmatq-led-code");
  const dial = get(".baud");
  const directory = document.querySelector("#projects");
  const desk = document.querySelector(".change-view");
  const manager = get(".manager-call");
  const keys = [...root.querySelectorAll("[data-select-slot]")];
  const history = [];
  let cursor = 0,
    draft = "";
  function reply(text, heading = "Q@MAT") {
    code.textContent = heading;
    output.textContent = text;
  }
  dial.onclick = () => {
    const joke = dial.textContent === "9600 baud";
    dial.textContent = joke ? "960 px · 1996?" : "9600 baud";
    reply(
      joke
        ? "960 px? 1996? Coincidence? I think not."
        : "Connection restored. Please keep the qat off the phone line.",
      "DIAL-UP",
    );
  };
  function list() {
    directory.open = true;
    directory.querySelector("summary").focus({ preventScroll: true });
    directory.scrollIntoView({ block: "start" });
  }
  function interpret(line) {
    const [verb, arg, extra] = line.toLowerCase().split(/\s+/);
    const lookup = (value) =>
      qats.findIndex((q) => q.name === value || q.code.toLowerCase() === value);
    const direct = lookup(verb);
    if (verb === "sudo" || verb === "manager") return manager.click();
    if (verb === "run" || verb === "vend" || verb === "select" || direct >= 0) {
      const idx = direct >= 0 ? direct : arg ? lookup(arg) : selected();
      if (idx < 0 || extra || (direct >= 0 && arg))
        return reply("No such file. Try run B2 or vend qarc.");
      if (verb === "vend") return vendSlot(idx);
      selectSlot(idx, true);
      if (verb !== "select") get(".qmatq-led-open").click();
      return;
    }
    switch (verb) {
      case "help":
        return reply(
          "run A1 · vend B2 · select qarc · pspsps · pet · restock · coffee · sudo · desk · ls · whoami · groups · cat · clear",
          "HELP",
        );
      case "ls":
        return list();
      case "desk":
        return desk.click();
      case "pspsps":
        return get(".qmatq-btn-psps").click();
      case "pet":
        return get(".qmatq-chute-btn").click();
      case "restock":
        return get("[data-restock]").click();
      case "coffee":
        return get("[data-coffee-vend]").click();
      case "whoami":
        return reply("q — human, allegedly");
      case "groups":
        return reply("wheel  audio  qats");
      case "cat":
        return reply("You have eight. Be more specific.");
      case "exit":
        return reply(
          "You may log out any time you like. The qats have your keys.",
        );
      case "clear":
        return reply("", "READY");
      default:
        return reply(
          "Command not found. A qat is sitting on the keyboard. Try help.",
        );
    }
  }
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const cmd = input.value.trim() || "help";
    if (cmd !== history.at(-1)) history.push(cmd);
    if (history.length > 32) history.shift();
    cursor = history.length;
    draft = input.value = "";
    input.focus({ preventScroll: true });
    interpret(cmd);
  });
  input.addEventListener("keydown", (e) => {
    if (e.isComposing) return;
    if (e.key === "Escape") {
      e.preventDefault();
      keys[selected()].focus();
    }
    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
    e.preventDefault();
    if (cursor === history.length) draft = input.value;
    cursor = Math.min(
      history.length,
      Math.max(0, cursor + (e.key === "ArrowUp" ? -1 : 1)),
    );
    input.value = history[cursor] ?? draft;
  });
  document.addEventListener("keydown", (e) => {
    if (
      e.defaultPrevented ||
      !root.getClientRects().length ||
      document.querySelector("#service").open ||
      e.ctrlKey ||
      e.metaKey ||
      e.altKey ||
      e.isComposing ||
      e.target?.closest?.(
        ".slot input, .slot textarea, .slot [contenteditable]",
      ) ||
      e.target === input
    )
      return;
    const key = e.key.toLowerCase();
    if (key === "arrowup" || key === "arrowdown") {
      if (
        directory.contains(e.target) ||
        e.target?.closest?.(".slot button,.slot [role=slider]")
      )
        return;
      e.preventDefault();
      const next =
        (selected() + (key === "arrowdown" ? 1 : -1) + keys.length) %
        keys.length;
      selectSlot(next, true);
      keys[next].focus({ preventScroll: true });
      keys[next].scrollIntoView({ block: "nearest" });
    } else if (
      // Any other focused thumbnail keeps its own click.
      key === "enter" &&
      (e.target === keys[selected()] || e.target === document.body)
    ) {
      e.preventDefault();
      get(".qmatq-led-open").click();
    } else if (key === "/" || key === "m" || key === "d" || key === "l") {
      e.preventDefault();
      if (key === "/") input.focus();
      if (key === "m") manager.click();
      if (key === "d") desk.click();
      if (key === "l") list();
    }
  });
}
