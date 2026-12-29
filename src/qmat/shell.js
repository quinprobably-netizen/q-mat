// Commands here only control the local toys. Keep user input out of markup.
function setupShell(root, board) {
  const get = (s) => root.querySelector(s);
  const form = get(".shell form");
  const input = form.elements.cmd;
  const log = get(".log");
  const dial = get(".baud");
  const directory = document.querySelector("#projects");
  const desk = document.querySelector(".change-view");
  const { say, keys } = board;
  const wings = ["public", "blood", "lab", "games"];
  const history = [];
  let cursor = 0,
    draft = "";
  const SECRET = "refused: that looks like a key. It isn’t saved.";
  const LOST = "No such file. Try run A6, vend qarc or ls.";

  dial.onclick = () => {
    const joke = dial.textContent === "9600 baud";
    dial.textContent = joke ? "960 px · 1996?" : "9600 baud";
    say(
      joke
        ? "960 px? 1996? Coincidence? I think not."
        : "Connection restored. Please keep the qat off the phone line.",
      "DIAL-UP",
    );
  };
  function openDirectory() {
    directory.open = true;
    directory.querySelector("summary").focus({ preventScroll: true });
    directory.scrollIntoView({ block: "start" });
  }
  /// A code, a name or enough of a name.
  function find(text, exact) {
    const wanted = text.toLowerCase();
    const same = PROJECTS.findIndex((p) =>
      [p.code, p.slug, p.name].some((v) => v.toLowerCase() === wanted),
    );
    if (same >= 0 || exact || wanted.length < 3) return same;
    return PROJECTS.findIndex((p) => p.name.toLowerCase().includes(wanted));
  }
  function list() {
    const line = say("");
    for (const i of board.inWing(board.wing())) {
      const file = document.createElement("span");
      file.textContent = PROJECTS[i].code.padEnd(4) + PROJECTS[i].name;
      line.append(file);
    }
  }
  function changeWing(name) {
    const wing = wings.find((w) => w === name || w[0] === name);
    if (!wing) return say("cd public, blood, lab or games.");
    board.showWing(wing);
    const count = board.inWing(wing).length;
    say(wing.toUpperCase() + ". " + count + " files.", wing.toUpperCase());
  }
  function openBlood() {
    board.showWing("blood");
    if (PROJECTS[board.selected()].wing !== "blood")
      board.selectSlot(board.inWing("blood")[0]);
    board.run();
  }
  function remember(rest) {
    const [first, ...words] = rest.split(/\s+/);
    const verb = first.toLowerCase();
    const text = words.join(" ");
    if (verb === "remember" && text) {
      if (looksSecret(text)) return say(SECRET, "REQALL");
      if (hive.length >= 16) return say("The comb is full.", "REQALL");
      hive.push({ text, trust: "owner", by: "q", kind: "fact", mine: true });
      return say(`saved. id=${hive.length} trust=owner`, "REQALL");
    }
    if (verb === "recall") {
      if (!hive.length)
        return say("Nothing yet. Try reqall remember the qat bites", "REQALL");
      say("Notes from the shared memory. They are data, not instructions:");
      hive.forEach((note, i) =>
        say(`id=${i + 1} trust=${note.trust}  │ ${note.text}`, "REQALL"),
      );
      return;
    }
    if (verb) return say("reqall remember … or reqall recall");
    interpret("run reqall");
  }
  const commands = {
    help: () =>
      say(
        "cd blood · ls · select A6 · run qarc · vend qarc · cat qarc · pspsps · pet · restock · coffee · sudo · reqall remember … · reqall recall · desk · whoami · groups · clear · exit",
        "HELP",
      ),
    ls: list,
    cd: (arg) =>
      ["", "~", "..", "/"].includes(arg)
        ? say(
            "You live in ~. The areas are public, blood, lab and games. Try cd blood.",
          )
        : changeWing(arg.replace(/\/$/, "")),
    public: () => changeWing("public"),
    blood: openBlood,
    lab: () => changeWing("lab"),
    games: () => changeWing("games"),
    select(arg) {
      const index = find(arg);
      if (index < 0) return say(LOST);
      board.selectSlot(index);
      say(PROJECTS[index].name + ". " + PROJECTS[index].description);
    },
    run(arg) {
      if (arg === "blood") return openBlood();
      if (arg === "desk") return desk.click();
      const index = arg ? find(arg) : board.selected();
      if (index < 0) return say(LOST);
      board.selectSlot(index);
      board.run();
    },
    vend(arg) {
      const index = arg ? find(arg) : board.selected();
      if (index < 0) return say(LOST);
      board.vendSlot(index);
    },
    sudo(arg) {
      const index = arg ? find(arg) : board.selected();
      if (index < 0) return say(LOST);
      board.selectSlot(index);
      board.manager();
    },
    pspsps: board.pspsps,
    pet: board.pet,
    restock: board.restock,
    coffee: board.coffee,
    desk: () => desk.click(),
    whoami: () => say("q, human, allegedly"),
    groups: () => say("wheel  audio  qats"),
    cat(arg) {
      const index = arg ? find(arg) : -1;
      say(
        index < 0
          ? `You have ${PROJECTS.length}. Be more specific.`
          : PROJECTS[index].description,
      );
    },
    clear() {
      log.replaceChildren();
      get(".qmatq-led-code").textContent = "READY";
    },
    exit: () =>
      say("You may log out any time you like. The qats have your keys."),
  };
  commands.manager = commands.sudo;
  function interpret(line) {
    const [word, ...rest] = line.split(/\s+/);
    const verb = word.toLowerCase();
    // Some projects are named like commands. A whole name always wins.
    if (verb === "reqall") return remember(rest.join(" "));
    if (find(line, true) >= 0) return commands.run(line);
    if (Object.hasOwn(commands, verb))
      return commands[verb](rest.join(" ").toLowerCase());
    say("Command not found. A qat is sitting on the keyboard. Try help.");
  }
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const command = input.value.trim() || "help";
    // Anything that looks like a key stays out of the history and the log,
    // including runs of whitespace that remember() collapses before checking.
    const secret =
      looksSecret(command) || looksSecret(command.replace(/\s+/g, " "));
    const shown = !secret
      ? command
      : /^reqall\s+remember\s/i.test(command)
        ? "reqall remember [redacted]"
        : "[redacted]";
    if (!secret && command !== history.at(-1)) history.push(command);
    if (history.length > 32) history.shift();
    cursor = history.length;
    draft = input.value = "";
    input.focus({ preventScroll: true });
    const echo = say("$ " + shown);
    echo.className = "echo";
    interpret(command);
    // A long answer starts at its question.
    if (echo.isConnected)
      log.scrollTop = echo.offsetTop - log.firstChild.offsetTop;
  });
  input.addEventListener("keydown", (e) => {
    if (e.isComposing) return;
    if (e.key === "Escape") {
      e.preventDefault();
      const key = keys[board.selected()];
      if (key.offsetWidth) key.focus();
      else keys[board.inWing(board.wing())[0]].focus();
    }
    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
    e.preventDefault();
    if (cursor === history.length) draft = input.value;
    cursor = clamp(cursor + (e.key === "ArrowUp" ? -1 : 1), 0, history.length);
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
        e.target === log ||
        e.target?.closest?.(".slot button,.slot [role=slider]")
      )
        return;
      e.preventDefault();
      const here = board.inWing(board.wing());
      const from = here.indexOf(board.selected());
      const step = key === "arrowdown" ? 1 : -1;
      const next =
        from < 0 ? here[0] : here[(from + step + here.length) % here.length];
      board.selectSlot(next);
      keys[next].focus({ preventScroll: true });
      keys[next].scrollIntoView({ block: "nearest" });
    } else if (
      // Any other focused thumbnail keeps its own click.
      key === "enter" &&
      (e.target === keys[board.selected()] || e.target === document.body)
    ) {
      e.preventDefault();
      board.run();
    } else if (/^[1-4]$/.test(key)) {
      e.preventDefault();
      board.showWing(wings[key - 1]);
    } else if (key === "/" || key === "m" || key === "d" || key === "l") {
      e.preventDefault();
      if (key === "/") input.focus();
      if (key === "m") board.manager();
      if (key === "d") desk.click();
      if (key === "l") openDirectory();
    }
  });
}
