const root = document.querySelector("#night");
const g = root.querySelector("canvas").getContext("2d");
if (!g) return;
const stage = root.querySelector(".stage"),
  pan = root.querySelector(".pan");
const spots = [...pan.querySelectorAll(".spot")];
const cat = pan.querySelector(".pat");
const monitor = root.querySelector("#monitor"),
  bezel = root.querySelector(".bezel");
const back = root.querySelector(".back"),
  reset = root.querySelector(".reset");
const msg = root.querySelector("#message"),
  heading = root.querySelector("#prompt");
const reel = root.querySelector(".film");
let seq = initial.slice(),
  step = 0,
  active = null,
  favorite = -1,
  topic = -1;
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const directory = document.querySelector("#projects");
const screenButton = pan.querySelector('[data-device="screen"]');
function say(text, device) {
  msg.textContent = text;
  if (!device) return;
  const links = document.createElement("span");
  links.className = "project-links";
  for (const project of directory.querySelectorAll(
    'a[data-device="' + device + '"]',
  )) {
    const a = project.cloneNode(false);
    a.textContent = project.dataset.project + " →";
    links.append(a);
  }
  msg.append(links);
}
function paint() {
  draw(active, icons[topic]?.[0]);
}
// Buttons stay in the same positions so keyboard focus survives a change of topic.
function renderFeed() {
  seq.forEach((id, k) => {
    const [name, paper, ink, art] = icons[id];
    const btn = reel.children[k] || document.createElement("button");
    btn.type = "button";
    btn.setAttribute(
      "aria-label",
      (topic >= 0 ? "Start over" : "Pick " + name) + " · " + (k + 1),
    );
    btn.title = topic >= 0 ? "Start over" : name;
    const mirror = (k + step) % 3 === 0 ? "translate(100 0) scale(-1 1)" : "";
    const inverse = (k + step) % 4 === 1,
      base = inverse ? ink : paper,
      fg = inverse ? paper : ink;
    btn.innerHTML =
      '<svg viewBox="0 0 100 100" aria-hidden="true" style="background:' +
      base +
      ";color:" +
      fg +
      '"><g fill="currentColor" transform="' +
      mirror +
      " rotate(" +
      (((k * 13 + step * 7) % 19) - 9) +
      ' 50 50)">' +
      art.replaceAll("BG", base) +
      "</g></svg>";
    btn.onclick = () => choose(id, k);
    if (!btn.isConnected) reel.append(btn);
  });
  if (active !== "screen") return;
  if (topic >= 0) {
    heading.textContent = "Just " + icons[topic][0] + ". Forever.";
    say(
      "Two clicks and I’ve decided who you are. In Torquil you can write your own feed.",
      "screen",
    );
  } else if (step) {
    heading.textContent = "You like " + icons[favorite][0] + "?";
    say(
      "One click earned that topic half the screen. Pick it again or change your mind.",
      "screen",
    );
  } else {
    heading.textContent = "What would you watch?";
    say(
      "Pick a picture. This toy guesses what you’ll watch next. In Torquil you describe your own YouTube feed.",
      "screen",
    );
  }
}
function startOver() {
  purrs = 0;
  seq = initial.slice();
  step = 0;
  favorite = topic = -1;
  renderFeed();
  paint();
}
function choose(id, k) {
  if (topic >= 0) {
    startOver();
    return;
  }
  if (id === favorite) {
    seq.fill(id);
    topic = id;
  } else {
    seq = initial.slice();
    // Stepping by five visits all twelve slots, starting under the pointer.
    favorite = id;
    // Replace at most one tile per competing topic so every choice stays available.
    const replaced = new Set();
    for (let j = 0; j < seq.length && replaced.size < 4; j++) {
      const pos = (k + j * 5) % seq.length;
      if (seq[pos] !== id && !replaced.has(seq[pos])) {
        replaced.add(seq[pos]);
        seq[pos] = id;
      }
    }
  }
  step++;
  renderFeed();
  paint();
}
function toggleScreen(open) {
  bezel.getAnimations?.().forEach((a) => a.cancel());
  const from = bezel.getBoundingClientRect();
  const before = stage.getBoundingClientRect();
  stage.classList.toggle("open", open);
  monitor.inert = !open;
  pan.inert = open;
  screenButton.setAttribute("aria-expanded", open);
  const to = bezel.getBoundingClientRect();
  const after = stage.getBoundingClientRect();
  if (bezel.animate && !reduce.matches && from.width && to.width) {
    const transform =
      "translate(" +
      (from.left - before.left - (to.left - after.left)) +
      "px," +
      (from.top - before.top - (to.top - after.top)) +
      "px) scale(" +
      from.width / to.width +
      "," +
      from.height / to.height +
      ")";
    bezel.animate(
      [
        { transform, transformOrigin: "0 0" },
        { transform: "none", transformOrigin: "0 0" },
      ],
      { duration: 240, easing: "cubic-bezier(.2,.76,.28,1)" },
    );
  }
  const destination = open ? back : screenButton;
  destination.focus({ preventScroll: true });
}
const messages = {
  router:
    "Wi-Fi says it’s connected. Nothing loads. Squelch shows me where things broke. Loquat (qberrypi) watches the whole network.",
  fans: "I wanted a quieter PC. I ended up writing a fan controller, a GPU tool and a tuning panel.",
  mug: "You found the only thing on this desk that doesn’t run Linux.",
  notes:
    "Three agents, one memory. When one of them writes something down in reqall, the others can read it.",
  boxes:
    "Two closed boxes, a qat in each. They agree better than any plan allows, and i3322 is about how much better.",
  plant:
    "I made a snow globe for your Android home screen. Shake your phone to start a blizzard.",
  lights:
    "Lights out. Or just the keyboard. My Omarchy plugin controls the backlight and what happens when you close the lid.",
};
function select(device) {
  const wasOpen = active === "screen";
  active = device;
  const isOpen = active === "screen";
  paint();
  cat.hidden = isOpen || icons[topic]?.[0] !== "cats";
  stage.classList.toggle("cats", !cat.hidden);
  spots.forEach((spot) => {
    if (spot !== screenButton)
      spot.setAttribute("aria-pressed", spot.dataset.device === device);
  });
  if (wasOpen !== isOpen) toggleScreen(isOpen);
  if (isOpen) renderFeed();
  else if (device) say(messages[device], device === "mug" ? null : device);
  else if (icons[topic]?.[0] === "cats")
    say(
      "The cat followed you home. You can still choose your own feed in Torquil.",
      "screen",
    );
  else if (step)
    say(
      "Your feed is still on the screen. In Torquil you can describe the feed you want in words.",
      "screen",
    );
  else
    say(
      "I’m q. I research intelligent systems. Pick something on my desk to see what I’ve made.",
    );
}
spots.forEach(
  (spot) =>
    (spot.onclick = () =>
      select(active === spot.dataset.device ? null : spot.dataset.device)),
);
let purrs = 0;
cat.onclick = () => {
  select(null);
  say(
    [
      "mrrp.",
      "The keyboard belongs to the cat now.",
      "jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjj",
    ][purrs++ % 3],
  );
};
back.onclick = () => select(null);
reset.onclick = startOver;
root.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && active !== null) {
    e.stopPropagation();
    e.preventDefault();
    select(null);
  }
});
renderFeed();
select(null);

directory.open = false;
stage.hidden = false;
