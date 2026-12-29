// Each entry page bundles the whole board and every scene for offline play.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";
import { Script } from "node:vm";
process.chdir(fileURLToPath(new URL(".", import.meta.url)));
const load = (file) => readFileSync("src/" + file, "utf8");
const coffee = "https://buymeacoffee.com/Q_theagenticidiot";
const github = "https://github.com/quinprobably-netizen/";
const external = 'target="_blank" rel="noopener noreferrer"';
const escape = (text) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

// The file areas, in the order of their codes A to D.
const wings = { public: "PUBLIC", blood: "BLOOD", lab: "LAB", games: "GAMES" };
const devices = "screen router fans plant lights notes boxes".split(" ");
const entries = JSON.parse(load("projects.json"));
const projects = Object.keys(wings).flatMap((wing, area) =>
  entries
    .filter((entry) => entry.wing === wing)
    .map((entry, i) => {
      const slug = entry.slug ?? entry.name.toLowerCase();
      assert(/^[a-z0-9-]+$/.test(slug), "Invalid slug " + slug);
      for (const key of ["status", "coat", "description", "issue", "answer"])
        assert(entry[key]?.trim(), slug + " has no " + key);
      // A place on the desk makes a public project a game. The rest of them
      // only have a repository. Nothing private ever gets a GitHub link.
      const kind = {
        public: entry.object ? "play" : "repo",
        blood: "blood",
        lab: "bench",
        games: "bench",
      }[wing];
      assert(!entry.object || devices.includes(entry.object), slug + " object");
      assert.equal(kind === "bench", !!entry.facts, slug + " bench facts");
      const href = {
        play: slug + ".html",
        repo: github + entry.name,
        blood: "blood.html#" + slug,
        bench: "index.html#" + slug,
      }[kind];
      return { ...entry, slug, kind, href, code: "ABCD"[area] + (i + 1) };
    }),
);
assert.equal(projects.length, entries.length, "Unknown file area");
assert.equal(new Set(projects.map((p) => p.slug)).size, projects.length);
const inWing = (wing) => projects.filter((p) => p.wing === wing);
const linkTo = (p) =>
  `href="${p.href}"` +
  (p.kind === "repo" ? " " + external : ` data-project="${p.slug}"`);

const tabs = Object.entries(wings).map(
  ([wing, title], i) =>
    `<button type="button" role="tab" id="tab-${wing}" aria-controls="files-${wing}" data-wing="${wing}">${i + 1} ${title}<small>${inWing(wing).length} files</small></button>`,
);
const lists = Object.keys(wings).map(
  (wing) =>
    `<ul class="listing" id="files-${wing}" role="tabpanel" aria-labelledby="tab-${wing}" data-wing="${wing}" hidden>` +
    inWing(wing)
      .map(
        (p) => `
  <li class="qmatq-bay">
    <button class="thumb" type="button" data-select-slot="${projects.indexOf(p)}"><span>${p.code}</span><canvas class="pic" width="16" height="12" aria-hidden="true"></canvas></button>
    <a class="qmatq-project-link" ${linkTo(p)}>${p.name}</a>
    <small>${p.status === "GITHUB" ? "" : p.status.toLowerCase()}</small>
  </li>`,
      )
      .join("") +
    "</ul>",
);
const catalog = Object.entries(wings).map(
  ([wing, title], i) =>
    `<h3>${i + 1} ${title}</h3><ul>` +
    inWing(wing)
      .map(
        (p) =>
          `<li><a data-device="${p.object ?? ""}" ${linkTo(p)}><span>${p.name}<small>${p.status}</small></span><span>${escape(p.description)}</span><span aria-hidden="true">${p.kind === "repo" ? "↗" : "→"}</span></a></li>`,
      )
      .join("\n") +
    "</ul>",
);

// A shared board keeps direct links and in-session views identical. Each
// HTML file can still open every project on its own, including from disk.
const view = (page, title, aside, body, description) =>
  `<div class="game" tabindex="-1" data-page="${page}" data-description="${escape(description)}" role="region" aria-label="${title}" hidden>
    <header class="runbar">
      <a data-desk href="index.html">← Q-MAT</a>
      <h2>${title}</h2>
      ${aside}
    </header>
    ${body}
  </div>`;
const games = projects
  .filter((p) => p.kind === "play")
  .map((p) => {
    const source = (file) => load("projects/" + p.name + "/" + file);
    return {
      ...p,
      body: source("page.html"),
      css: source("style.css"),
      js: source("play.js"),
    };
  });
const facts = (p) =>
  `<p class="lede">${escape(p.description)}</p>
    <ul>${p.facts.map((fact) => "<li>" + escape(fact) + "</li>").join("")}</ul>` +
  (p.credit
    ? `<p class="credit">${escape(p.credit.text)} <a href="${p.credit.href}" ${external}>${p.credit.label}</a></p>`
    : "");
const bench = projects.filter((p) => p.kind === "bench");
const benchNote = {
  lab: "Private bench note · no public repository yet",
  games: "Offline game · not hosted here yet",
};
const bloodLine =
  "One job, all the way down. Seven projects around the Blood language and a Tesla K80 from 2014.";
const views = [
  ...games.map((g) =>
    view(
      g.slug,
      g.code + " / " + g.name,
      `<a href="${github + g.name}" ${external}>GitHub ↗</a>`,
      g.body,
      g.description,
    ),
  ),
  view(
    "blood",
    "02 / Blood",
    "<span>FrankenLABS</span>",
    load("blood/page.html"),
    bloodLine,
  ),
  ...bench.map((p) =>
    view(
      p.slug,
      p.code + " / " + p.name,
      `<span>${p.status}</span>`,
      load("bench/page.html")
        .replaceAll("{{name}}", p.name)
        .replace("{{note}}", benchNote[p.wing])
        .replace("<!-- FACTS -->", () => facts(p)),
      p.description,
    ),
  ),
];
const home = load("page.html")
  .replace("<!-- MACHINE -->", () => load("qmat/machine.html"))
  .replace("<!-- TABS -->", () => tabs.join("\n"))
  .replace("<!-- LISTS -->", () => lists.join("\n"))
  .replace("<!-- DESK -->", () => load("desk.html"))
  .replace("<!-- VIEWS -->", () => views.join("\n"))
  .replace("<!-- MANAGER -->", () => load("qmat/manager.html"))
  .replaceAll("{{coffee}}", coffee)
  .replace("<!-- CATALOG -->", () => catalog.join("\n"));

const font = (file, weight) =>
  `@font-face{font-family:JB;font-weight:${weight};src:url(data:font/woff2;base64,${readFileSync("src/fonts/" + file).toString("base64")})}`;
const styles = [
  "/* JB is a subset of JetBrains Mono, SIL Open Font License 1.1. */",
  font("jb-Regular.woff2", 400),
  font("jb-Bold.woff2", 700),
  load("base.css"),
  load("room.css"),
  load("qmat/style.css"),
  load("qmat/manager.css"),
  load("pixels.css"),
  ...games.map((g) => g.css),
  load("blood/style.css"),
  load("bench/style.css"),
  load("qmat/session.css"),
].join("\n");
const board = projects.map(({ facts, credit, object, status, ...p }) => p);
const players = [
  ...games.map((g) => [g.slug, g.js]),
  ["blood", load("blood/play.js")],
  ["bench", load("bench/play.js")],
];
const isolate = (...parts) => ["(() => {", ...parts, "})();"].join("\n");
const script = isolate(
  '"use strict";',
  load("kit.js"),
  "const PROJECTS = " + JSON.stringify(board) + ";",
  isolate(
    ...[
      "qmat/manager.js",
      "qmat/skyline.js",
      "qmat/shell.js",
      "qmat/machine.js",
      "tiles.js",
      "scene.js",
      "desk.js",
    ].map(load),
  ),
  isolate(
    load("pixels.js"),
    "const players = {" +
      players
        .map(([name, js]) => JSON.stringify(name) + ": " + js.trim())
        .join(",\n") +
      "};",
    load("navigation.js"),
  ),
);
new Script(script);
assert(!/<\/script|<!--/i.test(script));

// Without JavaScript the directory is the site. Its links lead to these.
const card = (p, body) =>
  `<section id="${p.slug}"><h2>${p.name}</h2>${body}</section>`;
const plain = {
  index: {
    title: "Q-MAT BBS · q’s projects",
    description:
      "I’m q. I research intelligent systems at FrankenLABS. Play with my software for Linux, Android and Raspberry Pi, and see what’s on the bench.",
    intro:
      "<p>I’m q. I research intelligent systems at FrankenLABS. The games on this page need JavaScript. Everything I’ve made is listed below.</p>",
    notes: bench.map((p) => card(p, facts(p))).join("\n"),
  },
  blood: {
    title: "Blood · q’s projects",
    description: bloodLine,
    intro: `<a href="index.html">← Q-MAT</a><h2>Blood</h2><p>${bloodLine}</p>`,
    notes: inWing("blood")
      .map((p) => card(p, `<p>${escape(p.description)}</p>`))
      .join("\n"),
  },
};
for (const g of games)
  plain[g.slug] = {
    title: g.name + " · q’s projects",
    description: g.description,
    intro: `<a href="index.html">← Q-MAT</a><h2>${g.name}</h2><p>${escape(g.description)}</p><a href="${github + g.name}" ${external}>GitHub ↗</a>`,
    notes: "",
  };
mkdirSync("dist", { recursive: true });
for (const [entry, page] of Object.entries(plain)) {
  const html = load("document.html")
    .replace("{{entry}}", entry)
    .replace("{{title}}", page.title)
    .replace("{{description}}", escape(page.description))
    .replace("/* STYLES */", () => styles)
    .replace("<!-- CONTENT -->", () =>
      home
        .replace("<!-- FALLBACK -->", () => page.intro)
        .replace("<!-- NOTES -->", () => page.notes),
    )
    .replace("/* SCRIPT */", () => script);
  assert(!/\{\{\w+\}\}/.test(html), "Unresolved placeholder in " + entry);
  writeFileSync("dist/" + entry + ".html", html);
}
console.log(
  `Built Q-MAT BBS, the Blood page, the original desk, ${games.length} games and ${bench.length} bench cards for ${projects.length} projects.`,
);
