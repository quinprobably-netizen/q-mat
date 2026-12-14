// Each public project gets a shareable static page. The index also bundles
// their scenes so Q-MAT can switch between them from a single offline file.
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
    const body = source("page.html")
      .replace('href="{{repo}}"', 'href="' + repo + '" ' + external)
      .replace('href="{{coffee}}"', 'href="' + coffee + '" ' + external);
    assert(
      body.includes("data-desk") &&
        body.includes(repo) &&
        body.includes(coffee),
      "Missing links for " + name,
    );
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
const home = load("page.html")
  .replace("<!-- MACHINE -->", () => load("qmat/machine.html"))
  .replace("<!-- MANAGER -->", () => load("qmat/manager.html"))
  .replaceAll("{{coffee}}", coffee)
  .replace("<!-- CATALOG -->", () => "<ul>" + rows.join("\n") + "</ul>");
const headTitle = "Q-MAT BBS · q’s projects";
const intro =
  "I’m q. I research intelligent systems. Play with eight qats and explore my software for Linux, Android and Raspberry Pi.";
function build(single = null) {
  const pages = single ? [single] : games;
  const needsPixels = pages.some((p) => p.body.includes("pixel-scene"));
  const styles = [
    load("base.css"),
    !single && load("room.css"),
    !single && load("qmat/style.css"),
    !single && load("qmat/manager.css"),
    needsPixels && load("pixels.css"),
    ...pages.map((p) => p.css),
  ]
    .filter(Boolean)
    .join("\n");
  const parts = pages.map(({ name, body, description, repo }) => {
    const fallback = single
      ? '<noscript><div class="plain"><a href="index.html">← Q-MAT</a><h1>' +
        name +
        "</h1><p>" +
        escape(description) +
        '</p><a href="' +
        repo +
        '" ' +
        external +
        '>GitHub ↗</a> <a href="' +
        coffee +
        '" ' +
        external +
        ">Buy q a coffee ↗</a></div></noscript>"
      : "";
    return (
      '<main class="study game" tabindex="-1" data-page="' +
      name +
      '" ' +
      (single ? "" : "hidden") +
      '><h1 class="sr-only">' +
      name +
      " · q’s projects</h1>" +
      fallback +
      body +
      "</main>"
    );
  });
  const body = (single ? "" : home) + parts.join("\n");
  const players = pages
    .map((p) => JSON.stringify(p.name) + ": " + p.js.trim())
    .join(",\n");
  const scripts = [
    "(() => {",
    '"use strict";',
    needsPixels ? load("pixels.js") : "",
    "const players = {" + players + "};",
    load("navigation.js"),
    "})();",
  ];
  if (!single)
    scripts.unshift(
      "(() => {",
      '"use strict";',
      load("qmat/manager.js"),
      load("qmat/skyline.js"),
      load("qmat/shell.js"),
      load("qmat/machine.js"),
      ...["tiles.js", "scene.js", "desk.js"].map(load),
      "})();",
    );
  const script = scripts.join("\n");
  const filename = (single?.name ?? "index") + ".html";
  new Script(script, { filename });
  assert(!/<\/script/i.test(script));
  const html = documentTemplate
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
