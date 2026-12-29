// Put each test suite into the built site. Open the results in any browser.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL("..", import.meta.url)));
const read = (file) => readFileSync(file, "utf8");
const index = read("dist/index.html");
mkdirSync("test/output", { recursive: true });
for (const name of ["machine", "games", "desk", "history"]) {
  const script = read("test/shared.js") + read("test/" + name + ".js");
  writeFileSync(
    "test/output/" + name + ".html",
    index.replace("</body>", () => "<script>" + script + "</script></body>"),
  );
}
// What a browser without JavaScript sees
for (const name of ["index", "blood", "qarc", "reqall"]) {
  const html = read("dist/" + name + ".html")
    .replace(/<script>[\s\S]*?<\/script>/g, "")
    .replaceAll(/<\/?noscript\s*>/g, "");
  writeFileSync("test/output/" + name + "-no-script.html", html);
}
