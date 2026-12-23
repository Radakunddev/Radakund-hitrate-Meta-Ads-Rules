// Gives every page its own index.html, so a shared link opens on any static host.
import { copyFile, mkdir, readdir, readFile } from "node:fs/promises";

const ids = async (folder) =>
  (await readdir(`content/${folder}`)).filter((name) => name.endsWith(".md")).map((name) => `${folder}/${name.slice(0, -3)}`);
const samples = JSON.parse(await readFile("content/samples.json", "utf8"));
const concepts = Object.keys(samples).map((id) => `concepts/${id}`);
const animation = [];
for (const route of await ids("animation"))
  if (!/^sample: none$/m.test(await readFile(`content/${route}.md`, "utf8"))) animation.push(route);
const styles = [];
for (const name of await readdir("src/styles"))
  if (name.startsWith("data-"))
    for (const [, id] of (await readFile(`src/styles/${name}`, "utf8")).matchAll(/^    id: "([^"]+)"/gm)) styles.push(`editing/${id}`);

const routes = ["agents", "workflow", ...(await ids("workflow")), "editing", "animation", "concepts", "rules", "repos", "tips", ...styles, ...animation, ...concepts, ...(await ids("rules"))];
for (const route of routes) {
  await mkdir(`dist/${route}`, { recursive: true });
  await copyFile("dist/index.html", `dist/${route}/index.html`);
}
await copyFile("dist/index.html", "dist/404.html");
console.log(`${routes.length + 1} pages`);
