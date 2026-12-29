// Validate the built files without a browser or any network access.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL("..", import.meta.url)));
const read = (file) => readFileSync(file, "utf8");
const projects = JSON.parse(read("src/projects.json")).map((p) => ({
  ...p,
  slug: p.slug ?? p.name.toLowerCase(),
}));
const github = "https://github.com/quinprobably-netizen/";
const coffee = "https://buymeacoffee.com/Q_theagenticidiot";
const games = [
  "torquil",
  "squelch",
  "qberrypi",
  "qonifer",
  "omarchy-fans",
  "qarc",
  "omarchy-oc",
  "omarchy-power-plugin",
  "reqall",
  "i3322",
];

// The catalog: four areas and 32 projects, each with a story of its own.
const inWing = (wing) => projects.filter((p) => p.wing === wing);
assert.deepEqual(
  ["public", "blood", "lab", "games"].map((w) => inWing(w).length),
  [12, 7, 8, 5],
);
assert.equal(projects.length, 32);
for (const field of ["name", "slug", "description", "issue", "answer"])
  assert.equal(
    new Set(projects.map((p) => p[field])).size,
    32,
    field + " must be there and be different for every project",
  );
const hidden = projects.filter((p) => p.wing !== "public");
for (const p of hidden)
  assert(
    [
      "LAB",
      "RESEARCH",
      "HARDWARE",
      "IN PROGRESS",
      "PRIVATE",
      "PLAYABLE",
    ].includes(p.status),
    p.name + " needs a status",
  );

const files = ["index", "blood", ...games].map((name) => name + ".html");
assert.deepEqual(readdirSync("dist").sort(), [...files].sort());
// The formatter breaks some of these tags over two lines.
const fallback = (html) =>
  [...html.matchAll(/<noscript\s*>([\s\S]*?)<\/noscript\s*>/g)].map(
    (m) => m[1],
  );
const publicLinks = new Set([
  coffee,
  "https://github.com/anomalyco/blood",
  "https://github.com/fmctools/figOS",
  ...inWing("public").map((p) => github + p.name),
]);
for (const file of files) {
  const entry = file.slice(0, -5);
  const html = read("dist/" + file);
  const fail = (why) => file + ": " + why;
  assert(html.includes('data-entry="' + entry + '"'), fail("entry"));
  assert(/<title>[^<]+<\/title>/.test(html), fail("title"));

  // Every page carries the whole site.
  const count = (pattern) => (html.match(pattern) ?? []).length;
  assert.equal(count(/class="qmatq-project-link"/g), 32, fail("file list"));
  assert.equal(count(/class="game" tabindex/g), 24, fail("views"));
  for (const g of [...games, "blood"])
    assert(html.includes(`data-page="${g}"`), fail("view " + g));
  for (const p of [...inWing("lab"), ...inWing("games")])
    assert(html.includes(`data-page="${p.slug}"`), fail("bench " + p.slug));

  // Nothing is fetched. Links are the only addresses outside of the page.
  assert(
    !/<(?:script|img|iframe|video|audio|source|embed|object|link)\b[^>]+(?:src|srcset|href|data)="(?!data:)/i.test(
      html,
    ),
    fail("external file"),
  );
  assert(
    !/@import|url\((?!["']?(?:data:|#))/.test(html),
    fail("external style"),
  );
  assert(
    !/\bfetch\(|XMLHttpRequest|WebSocket|EventSource|sendBeacon|\bimport\(|serviceWorker|localStorage|sessionStorage|document\.cookie/.test(
      html,
    ),
    fail("network or storage"),
  );
  for (const [address] of html.matchAll(/https?:\/\/[^\s"'<>)`\\]+/g))
    assert(
      publicLinks.has(address) || /^http:\/\/www\.w3\.org\//.test(address),
      fail("unexpected address " + address),
    );
  for (const p of hidden)
    assert(!html.includes(github + p.slug), fail("private " + p.name));

  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length, fail("duplicate ID"));
  const slugs = projects.map((p) => p.slug);
  for (const [, target] of html.matchAll(/\shref="([^"$]*)"/g)) {
    if (/^(https:|data:)/.test(target)) continue;
    const [page, hash] = target.split("#");
    // The manager's link gets its address when a ticket opens.
    assert(!page || files.includes(page), fail("missing " + target));
    if (hash)
      assert(
        ["desk", "machine", ...ids, ...slugs].includes(hash),
        fail("missing " + target),
      );
  }

  // Without JavaScript there's still an introduction and the full list.
  const plain = fallback(html);
  assert.equal(plain.length, 2, fail("fallback blocks"));
  assert(/class="plain-intro"[\s\S]*<p>/.test(plain[0]), fail("no introduction"));
  assert(plain[1].includes('class="plain-notes"'), fail("no notes"));
  assert(
    !/mockup|lorem ipsum|\bTODO\b|\{\{|href="COFFEE"/i.test(html),
    fail("unfinished text"),
  );
  // Addresses of machines and people, and anything that looks like a key.
  assert(
    !/\/home\/\w|\b(?:10|127|192\.168|172\.(?:1[6-9]|2\d|3[01]))\.\d+\.\d+(?:\.\d+)?\b|[\w.]+@[\w-]+\.(?:com|net|org)\b|\bgh[pousr]_\w{20}|\bsk-[A-Za-z0-9]{20}|BEGIN [A-Z ]*PRIVATE KEY/.test(
      html.replace(/base64,[\w+/=]+/g, ""),
    ),
    fail("private detail"),
  );
}

// The directory sends the public repositories to a game or to GitHub, and
// everything else to the Blood page or the bench.
const home = read("dist/index.html");
const directory = /<details id="projects"[\s\S]*?<\/details>/.exec(home)[0];
const rows = [...directory.matchAll(/<a\b([^>]*)>/g)].map((m) => m[1]);
assert.equal(rows.length, 32);
projects.forEach((p, i) => {
  const href = /href="([^"]+)"/.exec(rows[i])[1];
  const expected = games.includes(p.slug)
    ? p.slug + ".html"
    : p.wing === "public"
      ? github + p.name
      : (p.wing === "blood" ? "blood" : "index") + ".html#" + p.slug;
  assert.equal(href, expected, p.name);
});
for (const name of games) {
  const html = read("dist/" + name + ".html");
  assert(html.includes("<title>" + name + " · q’s projects</title>"));
  assert(html.includes(`href="${github + name}"`));
}
for (const text of [
  "Mr. Gorbachev, tear down this power limit.",
  "190 W",
  "I research intelligent systems at FrankenLABS",
])
  assert(home.includes(text), text);
const blood = read("dist/blood.html");
assert(blood.includes("<title>Blood · q’s projects</title>"));
for (const text of [
  "One job, all the way down",
  "written in Blood, by FrankenLABS",
  "It finishes 14 instruction sequences so far",
  "NVIDIA’s R470",
  "Our driver",
  "lease refused. Our native driver can’t enforce a power cap or read all memory-health checks yet, so it only runs offline.",
  "Our own driver has only run offline",
  "written in Rust, around Blood",
  "Scalpel",
  "open-source language by anomalyco",
])
  assert(blood.includes(text), "Blood page: " + text);
for (const p of inWing("blood"))
  assert(
    fallback(blood)[1].includes(`<section id="${p.slug}">`),
    "fallback " + p.name,
  );
for (const p of [...inWing("lab"), ...inWing("games")])
  assert(
    fallback(home)[1].includes(`<section id="${p.slug}">`),
    "fallback " + p.name,
  );
// Other people's work never appears as ours.
for (const name of ["bjq", "bawk", "bfd", "blood-browser"])
  assert(!new RegExp("\\b" + name + "\\b").test(home), name);
const { size } = new Set(files.map((f) => read("dist/" + f)));
assert.equal(size, 12);
console.log(
  `PASS · ${files.length} static pages, ${projects.length} projects, links, fallbacks, nothing fetched`,
);
