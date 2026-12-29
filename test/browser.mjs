// Run everything in a real browser: CHROMIUM=/path/to/chromium node test/browser.mjs
// Needs no packages. The browser gets a fresh profile and no network.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
process.chdir(fileURLToPath(new URL("..", import.meta.url)));
const binary = process.env.CHROMIUM;
assert(binary, "Set CHROMIUM to a Chromium or headless shell binary.");
const pages = readdirSync("dist");
const desktop = [1280, 800],
  tile = [941, 508],
  phone = [390, 844];

// GitHub Pages in miniature
const server = createServer((request, response) => {
  const path = decodeURIComponent(new URL(request.url, "http://x").pathname);
  const file = path.endsWith("/") ? path + "index.html" : path;
  const [, folder, name] = /^\/(site|test)\/([\w-]+\.html)$/.exec(file) ?? [];
  try {
    const html = readFileSync(
      join(folder === "site" ? "dist" : "test/output", name),
    );
    response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    response.end(html);
  } catch {
    response.writeHead(404).end();
  }
});
await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
const host = "http://127.0.0.1:" + server.address().port;
const disk = (path) => pathToFileURL(path).href;

const profile = mkdtempSync(join(tmpdir(), "q-mat-"));
const browser = spawn(
  binary,
  [
    "--headless",
    "--remote-debugging-port=0",
    "--user-data-dir=" + profile,
    "--no-first-run",
    "--hide-scrollbars",
    "--disable-background-networking",
    "--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1",
    "about:blank",
  ],
  {
    env: { ...process.env, DISPLAY: "", WAYLAND_DISPLAY: "" },
    stdio: ["ignore", "ignore", "pipe"],
  },
);
const socket = await new Promise((ready, fail) => {
  let said = "";
  browser.stderr.on("data", (chunk) => {
    said += chunk;
    const address = /ws:\/\/\S+/.exec(said);
    if (address) ready(new WebSocket(address[0]));
  });
  browser.on("error", fail);
  browser.on("exit", () => fail(Error("The browser stopped.\n" + said)));
});
await new Promise((open) => (socket.onopen = open));
let sequence = 0;
const replies = new Map();
const listeners = new Map();
socket.onmessage = ({ data }) => {
  const message = JSON.parse(data);
  if (!message.id) return listeners.get(message.sessionId)?.(message);
  const { ready, fail } = replies.get(message.id);
  replies.delete(message.id);
  if (message.error) fail(Error(message.error.message));
  else ready(message.result);
};
const send = (method, params = {}, sessionId) =>
  new Promise((ready, fail) => {
    replies.set(++sequence, { ready, fail });
    socket.send(JSON.stringify({ id: sequence, method, params, sessionId }));
  });
const wait = (ms) => new Promise((done) => setTimeout(done, ms));

async function open([width, height], { reduce, scripts = true } = {}) {
  const { targetId } = await send("Target.createTarget", {
    url: "about:blank",
  });
  const { sessionId } = await send("Target.attachToTarget", {
    targetId,
    flatten: true,
  });
  const call = (method, params) => send(method, params, sessionId);
  const problems = [];
  let loaded;
  listeners.set(sessionId, ({ method, params }) => {
    if (method === "Page.loadEventFired") loaded?.();
    if (method === "Runtime.exceptionThrown") {
      const { exception, text } = params.exceptionDetails;
      problems.push(exception?.description ?? text);
    }
    if (method === "Runtime.consoleAPICalled" && params.type === "error")
      problems.push("console: " + params.args.map((a) => a.value).join(" "));
    if (method === "Network.requestWillBeSent") {
      const { url } = params.request;
      if (!/^(data|blob|about):/.test(url) && params.type !== "Document")
        problems.push("fetched " + url);
    }
  });
  await Promise.all(
    ["Page", "Runtime", "Network"].map((d) => call(d + ".enable")),
  );
  await call("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: width < 700,
  });
  if (reduce)
    await call("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-motion", value: "reduce" }],
    });
  if (!scripts)
    await call("Emulation.setScriptExecutionDisabled", { value: true });
  const settle = async (act) => {
    const done = new Promise((ready) => (loaded = ready));
    await act();
    await Promise.race([done, wait(10000)]);
  };
  return {
    problems,
    go: (url) => settle(() => call("Page.navigate", { url })),
    reload: () => settle(() => call("Page.reload")),
    async run(expression) {
      const { result, exceptionDetails } = await call("Runtime.evaluate", {
        expression,
        awaitPromise: true,
        returnByValue: true,
      });
      if (exceptionDetails)
        throw Error(
          exceptionDetails.exception?.description ?? exceptionDetails.text,
        );
      return result.value;
    },
    close: () => send("Target.closeTarget", { targetId }),
  };
}

const jobs = [];
// Any words on the command line pick the runs whose name has one of them.
const chosen = process.argv.slice(2);
const job = (name, size, options, run) => {
  const wanted = `${name} ${size.join("x")}`;
  if (chosen.length && !chosen.some((word) => wanted.includes(word))) return;
  jobs.push(async () => {
    const page = await open(size, options);
    const found = [];
    try {
      const result = await run(page);
      if (result) found.push(...[result].flat());
    } catch (e) {
      found.push(e.stack);
    }
    found.push(...page.problems);
    await page.close();
    return { name: `${name} · ${size.join("×")}`, found };
  });
};

// 1. The suites, from disk and over HTTP
const suite = (name, size, options, url) =>
  job(name, size, options, async (page) => {
    await page.go(url);
    for (let i = 0; i < 1200; i++) {
      const said = await page.run("document.body.innerText.slice(0, 4000)");
      if (said.startsWith("PASS")) return;
      if (said.startsWith("FAIL")) return said;
      await wait(100);
    }
    return "No result after two minutes";
  });
for (const name of ["machine", "games", "desk", "history"]) {
  const file = disk(`test/output/${name}.html`);
  for (const size of [desktop, tile, phone]) suite(name, size, {}, file);
  suite(name + " (less motion)", desktop, { reduce: true }, file);
}
for (const size of [desktop, tile, phone])
  suite("history (http)", size, {}, `${host}/test/history.html`);
suite("games (http)", desktop, {}, `${host}/test/games.html`);

// 2. Every page as an entry of its own, at every size
const state = `(() => {
  const view = document.querySelector(".slot:not([hidden]) > :not([hidden])");
  const wide = [...document.querySelectorAll("body *")].filter((e) =>
    e instanceof HTMLElement && e.clientWidth && e.scrollWidth > e.clientWidth + 1 &&
    getComputedStyle(e).overflowX === "visible" && !e.matches(".curve, .ax, .spot")).map((e) => e.className || e.tagName);
  if (document.documentElement.scrollWidth > innerWidth) wide.push("page");
  return { view: view?.dataset.page ?? view?.id ?? "home", title: document.title,
    floor: document.querySelector(".bl-info h3").textContent, wide };
})()`;
const wanted = {
  "index.html": "home",
  "index.html#desk": "night",
  "index.html#evolution": "evolution",
  "index.html#climb-the-board": "climb-the-board",
  "index.html#qarc": "qarc",
  "index.html#sanguine": "blood",
};
for (const page of pages.filter((p) => p !== "index.html"))
  wanted[page] = page.slice(0, -5);
for (const slug of ["quire", "blood-k80", "sanguine"])
  wanted["blood.html#" + slug] = "blood";
for (const width of [320, 390, 701, 941, 1280, 1440, 1920])
  for (const base of [disk("dist") + "/", host + "/site/"])
    job(
      "entries " + base.split(":")[0],
      [width, width < 700 ? 760 : 800],
      {},
      async (page) => {
        const found = [];
        for (const [route, expected] of Object.entries(wanted)) {
          // A new document every time, even when only the hash differs
          await page.go("about:blank");
          await page.go(base + route);
          const { view, title, floor, wide } = await page.run(state);
          if (view !== expected) found.push(`${route} opened ${view}`);
          if (!title.includes("q’s")) found.push(`${route} is titled ${title}`);
          const slug = route.split("#")[1];
          if (expected === "blood" && slug && floor.toLowerCase() !== slug)
            found.push(`${route} opened on ${floor}`);
          if (wide.length) found.push(`${route} overflows: ${wide.join(", ")}`);
        }
        return found;
      },
    );

// 3. Without JavaScript
for (const size of [desktop, phone])
  job("no script", size, { scripts: false }, async (page) => {
    const found = [];
    for (const name of pages) {
      await page.go(disk("dist/" + name));
      const { rows, words, wide } = await page.run(`({
        rows: [...document.querySelectorAll("#projects a")].filter((a) => a.getClientRects().length).length,
        words: document.body.innerText,
        wide: document.documentElement.scrollWidth - innerWidth,
      })`);
      if (rows !== 32) found.push(`${name} lists ${rows} projects`);
      if (!/← Q-MAT|need JavaScript/.test(words))
        found.push(name + " has no introduction");
      if (wide > 0) found.push(`${name} overflows by ${wide}`);
    }
    return found;
  });

// 4. Open something, reload there, then go Back to the board
for (const base of [host + "/site/", disk("dist") + "/index.html"])
  job("reload then Back", desktop, {}, async (page) => {
    const found = [];
    const view = async () => (await page.run(state)).view;
    for (const slug of ["qarc", "reqall", "i3322", "quire", "frank"]) {
      const expected = slug === "quire" ? "blood" : slug;
      await page.go("about:blank");
      await page.go(base);
      await page.run(
        `document.querySelector('.qmatq-project-link[data-project="${slug}"]').click()`,
      );
      if ((await view()) !== expected) found.push(slug + " didn’t open");
      await page.reload();
      if ((await view()) !== expected) found.push(slug + " lost on reload");
      await page.run("history.back()");
      await wait(400);
      const after = await view();
      if (after !== "home") found.push(`Back from ${slug} opened ${after}`);
    }
    return found;
  });

// 5. What has to be on the first screen, without scrolling
const fold = (name, size, route, steps, selectors) =>
  job("first screen, " + name, size, {}, async (page) => {
    await page.go(disk("dist") + "/" + route);
    return page.run(`(async () => {
      const found = new Set();
      const look = (where) => {
        for (const s of ${JSON.stringify(selectors)}) {
          const nodes = document.querySelectorAll(s);
          if (!nodes.length) found.add(where + s + " is missing");
          for (const e of nodes) {
            const { top, bottom, height } = e.getBoundingClientRect();
            if (!height || top < 0 || bottom > innerHeight)
              found.add(where + s + " is at " + Math.round(top) + " to " + Math.round(bottom));
          }
        }
      };
      ${steps}
      return [...found];
    })()`);
  });
const everyFile = `const keys = document.querySelectorAll("[data-select-slot]");
if (!keys.length) found.add("no [data-select-slot] elements");
for (const key of keys) {
  document.getElementById(key.closest(".listing").getAttribute("aria-labelledby")).click();
  key.click();
  look(key.getAttribute("aria-label") + " ");
}`;
const buttons = [".qmatq-led-open", ".qmatq-btn-vend", ".qmatq-btn-psps"];
fold("board", [1280, 960], "index.html", everyFile, [
  ...buttons,
  ".shell form",
]);
fold("board", tile, "index.html", everyFile, buttons);
const stack = [".bl-plate", ".bl-send:not(.bl-open)", ".bl-route", ".bl-trace"];
const everyFloor = `const plates = document.querySelectorAll(".bl-plate");
if (!plates.length) found.add("no .bl-plate elements");
for (const plate of plates) {
  plate.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  await new Promise((done) => setTimeout(done, 400));
  look("floor " + plate.dataset.floor + " ");
}`;
for (const size of [[1280, 960], phone])
  fold("Blood", size, "blood.html", everyFloor, stack);

const results = [];
const started = Date.now();
await Promise.all(
  Array.from({ length: 10 }, async () => {
    for (let next = jobs.shift(); next; next = jobs.shift()) {
      const { name, found } = await next();
      results.push(found.length);
      console.log((found.length ? "FAIL · " : "PASS · ") + name);
      for (const problem of new Set(found)) console.log("  " + problem);
    }
  }),
);
socket.close();
server.close();
await new Promise((gone) => {
  browser.removeAllListeners("exit");
  browser.on("exit", gone);
  browser.kill();
});
rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
if (!results.length) {
  console.error("FAIL · no browser run is called " + chosen.join(" or "));
  process.exit(1);
}
const failed = results.filter(Boolean).length;
console.log(
  `${failed ? "FAIL" : "PASS"} · ${results.length - failed} of ${results.length} browser runs in ${Math.round((Date.now() - started) / 1000)} s`,
);
process.exit(failed ? 1 : 0);
