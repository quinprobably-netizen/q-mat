// Each entry page bundles all scenes for offline play.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";
import { Script } from "node:vm";
process.chdir(fileURLToPath(new URL(".", import.meta.url)));
const load = (file) => readFileSync("src/" + file, "utf8");
const documentTemplate = load("document.html");
const projects = JSON.parse(load("projects.json"));
const coffee = "https://buymeacoffee.com/Q_theagenticidiot";
const github = "https://github.com/quinprobably-netizen/";
const external = 'target="_blank" rel="noopener noreferrer"';
const escape = (text) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const games = [];
const names = new Set();
const rows = projects.map(({ name, object, status, description }) => {
  assert(
    /^[a-z0-9-]+$/.test(name) && !names.has(name),
    "Duplicate or invalid project " + name,
  );
  names.add(name);
  assert(
    object
      ? ["screen", "router", "fans", "plant", "lights"].includes(object) &&
          !status
      : ["Archived", "Fork"].includes(status),
  );
  assert(description.trim());
  const repo = github + name;
  if (object) {
    const source = (file) => load("projects/" + name + "/" + file);
    const body = source("page.html");
    games.push({
      name,
      repo,
      description,
      body,
      css: source("style.css"),
      js: source("play.js"),
    });
  }
  const label = status ? "<small>" + status + "</small>" : "";
  const link = object
    ? 'href="' + name + '.html"'
    : 'href="' + repo + '" ' + external;
  return (
    '<li><a data-project="' +
    name +
    '" data-device="' +
    (object || "") +
    '" ' +
    link +
    "><span>" +
    name +
    label +
    "</span><span>" +
    escape(description) +
    '</span><span aria-hidden="true">' +
    (object ? "→" : "↗") +
    "</span></a></li>"
  );
});
// A shared board keeps direct links and in-session games identical. Each
// HTML file can still open every project on its own, including from disk.
const machine = load("qmat/machine.html");
const bays = [
  ...machine.matchAll(/class="qmatq-project-link" data-project="([^"]+)"/g),
].map((m) => m[1]);
assert.deepEqual([...bays].sort(), games.map((g) => g.name).sort());
const parts = games.map(({ name, repo, body, description }) => {
  const i = bays.indexOf(name);
  const code = (i < 4 ? "A" : "B") + ((i % 4) + 1);
  return `<div class="game" tabindex="-1" data-page="${name}" data-description="${escape(description)}" role="region" aria-label="${name}" hidden>
    <header class="runbar">
      <a data-desk href="index.html">← Q-MAT</a>
      <h2>${code} / ${name}</h2>
      <a href="${repo}" ${external}>GitHub ↗</a>
    </header>
    ${body}
  </div>`;
});
const home = load("page.html")
  .replace("<!-- MACHINE -->", () => machine)
  .replace("<!-- DESK -->", () => load("desk.html"))
  .replace("<!-- GAMES -->", () => parts.join("\n"))
  .replace("<!-- MANAGER -->", () => load("qmat/manager.html"))
  .replaceAll("{{coffee}}", coffee)
  .replace("<!-- CATALOG -->", () => "<ul>" + rows.join("\n") + "</ul>");
const headTitle = "Q-MAT BBS · q’s projects";
const intro =
  "I’m q. I research intelligent systems. Play with eight qats and explore my software for Linux, Android and Raspberry Pi.";
const styles = [
  load("base.css"),
  load("room.css"),
  load("qmat/style.css"),
  load("qmat/manager.css"),
  load("pixels.css"),
  ...games.map((g) => g.css),
  load("qmat/session.css"),
].join("\n");
const players = games
  .map((p) => JSON.stringify(p.name) + ": " + p.js.trim())
  .join(",\n");
const script = [
  "(() => {",
  '"use strict";',
  ...[
    "qmat/manager.js",
    "qmat/skyline.js",
    "qmat/shell.js",
    "qmat/machine.js",
    "tiles.js",
    "scene.js",
    "desk.js",
  ].map(load),
  "})();",
  "(() => {",
  '"use strict";',
  load("pixels.js"),
  "const players = {" + players + "};",
  load("navigation.js"),
  "})();",
].join("\n");
new Script(script);
assert(!/<\/script/i.test(script));
function build(single = null) {
  const fallback = single
    ? `<a href="index.html">← Q-MAT</a><h2>${single.name}</h2><p>${escape(single.description)}</p><a href="${single.repo}" ${external}>GitHub ↗</a>`
    : "I’m q. I research intelligent systems.";
  const body = home.replace("<!-- FALLBACK -->", () => fallback);
  const filename = (single?.name ?? "index") + ".html";
  const html = documentTemplate
    .replace("{{entry}}", single?.name ?? "index")
    .replace("{{title}}", single ? single.name + " · q’s projects" : headTitle)
    .replace("{{description}}", escape(single?.description ?? intro))
    .replace("/* STYLES */", () => styles)
    .replace("<!-- CONTENT -->", () => body)
    .replace("/* SCRIPT */", () => script);
  assert(
    !/\{\{(title|description|repo|coffee)\}\}/.test(html),
    "Unresolved placeholder in " + filename,
  );
  return [filename, html];
}
const files = [build(), ...games.map((game) => build(game))];
mkdirSync("dist", { recursive: true });
for (const [file, contents] of files) writeFileSync("dist/" + file, contents);
console.log(
  "Built Q-MAT BBS, original desk and " +
    games.length +
    " project pages for " +
    names.size +
    " repositories.",
);
