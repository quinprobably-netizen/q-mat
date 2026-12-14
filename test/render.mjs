import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL("..", import.meta.url)));
const index = readFileSync("dist/index.html", "utf8");
mkdirSync("test/output", { recursive: true });
for (const name of ["desk", "games", "history", "machine"]) {
  const script = readFileSync("test/" + name + ".js", "utf8");
  writeFileSync(
    "test/output/" + name + ".html",
    index.replace("</body>", () => "<script>" + script + "</script></body>"),
  );
}
for (const name of ["index", "qarc"]) {
  const html = readFileSync("dist/" + name + ".html", "utf8")
    .replace(/<script>[\s\S]*?<\/script>/g, "")
    .replaceAll(/<\/?noscript>/g, "");
  writeFileSync("test/output/" + name + "-no-script.html", html);
}
