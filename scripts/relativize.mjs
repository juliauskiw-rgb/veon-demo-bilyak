// Makes dist/ openable from file:// and from any sub-path: root-absolute URLs become relative (single-page site, index.html at the root).
import fs from "node:fs";
import path from "node:path";
const dist = path.resolve(process.cwd(), "dist");
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
for (const f of walk(dist).filter((p) => p.endsWith(".html"))) {
  const depth = path.relative(dist, path.dirname(f)).split(path.sep).filter(Boolean).length;
  const up = depth ? "../".repeat(depth) : "./";
  let s = fs.readFileSync(f, "utf8");
  s = s.replace(/(href|src)="\/(?!\/)/g, `$1="${up}`).replace(/url\(\/(?!\/)/g, `url(${up}`).replace(/import\("\/(?!\/)/g, `import("${up}`);
  fs.writeFileSync(f, s);
}
