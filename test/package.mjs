// Validate the built files without any network access.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL("..", import.meta.url)));
const read = (file) => readFileSync(file, "utf8");
const entries = JSON.parse(read("src/projects.json"));
const projects = entries.filter((p) => p.object);
const files = ["index.html", ...projects.map((p) => p.name + ".html")];
assert.deepEqual(readdirSync("dist").sort(), files.sort());
const home = read("dist/index.html");
const bays = [
  ...home.matchAll(/class="qmatq-project-link"\s+data-project="([^"]+)"/g),
].map((m) => m[1]);
assert.deepEqual(
  [...bays].sort(),
  projects.map((p) => p.name).sort(),
  "Every playable project needs one bay",
);
assert(
  home.includes('aria-controls="service"') && home.includes('id="service"'),
);
assert(home.includes('href="#desk"'));
for (const file of files) {
  const html = read("dist/" + file);
  assert(html.includes('data-entry="' + file.slice(0, -5) + '"'));
  assert.equal((html.match(/class="qmatq-project-link"/g) ?? []).length, 8);
  assert.equal((html.match(/class="game" tabindex/g) ?? []).length, 8);
  assert(
    !/<(?:script|img|iframe|video|audio|link)[^>]+(?:src|href)="https?:/i.test(
      html,
    ),
  );
  assert(
    !/href="COFFEE"|\{\{(repo|coffee)\}\}|data-phrase="mock"|name="take"/.test(
      html,
    ),
  );
  assert(html.includes("https://buymeacoffee.com/Q_theagenticidiot"));
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length, file + " duplicate ID");
  for (const [, target] of html.matchAll(/href="([^"]+)"/g)) {
    if (!/^(https:|data:|#)/.test(target))
      assert(files.includes(target), "Missing " + target);
  }
}
for (const { name, object } of entries) {
  const repo = "https://github.com/quinprobably-netizen/" + name;
  const link = home.match(
    new RegExp('data-project="' + name + '"[^>]*href="([^"]+)"'),
  );
  assert.equal(link[1], object ? name + ".html" : repo);
  if (!object) continue;
  const html = read("dist/" + name + ".html");
  assert(html.includes(repo) && html.includes('data-desk href="index.html"'));
  assert(
    html.includes("<noscript>") &&
      html.includes("<title>" + name + " · q’s projects</title>"),
  );
}
assert(
  read("dist/qarc.html").includes("Mr. Gorbachev, tear down this power limit."),
);
console.log(
  "PASS · " +
    files.length +
    " static pages, " +
    entries.length +
    " projects, metadata, offline assets and links",
);
