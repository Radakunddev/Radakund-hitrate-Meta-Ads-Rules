// Stops private data from being published: run it before every commit.
// The names that must never appear are in .private/names.txt, one a line. That
// file is never committed, because the list itself would give the names away.
import { outdated } from "./models.mjs";
import { stale } from "./skills.mjs";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const problems = [];
const files = [];
const walk = (folder) => {
  for (const name of readdirSync(folder)) {
    if (["node_modules", ".git", ".private", ".DS_Store"].includes(name)) continue;
    const path = join(folder, name);
    if (statSync(path).isDirectory()) walk(path);
    else files.push(path);
  }
};
walk(".");

const list = ".private/names.txt";
const names = existsSync(list) ? readFileSync(list, "utf8").split("\n").map((line) => line.trim()).filter(Boolean) : [];
if (!names.length) problems.push(`${list} is missing: put the client and personal names in it, one a line`);
const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const banned = names.map((name) => [name, new RegExp(`(?<![\\p{L}\\d])${escape(name)}(?![\\p{L}\\d])`, "iu")]);
const patterns = [
  ["email address", /[\w.+-]+@[\w-]+\.[a-z]{2,}/i],
  ["path on someone's computer", /\/(?:Users|Volumes|home)\/\w|[A-Z]:\\Users/],
  ["key or token", /\b(?:sk-[\w-]{20,}|gh[pousr]_\w{20,}|github_pat_\w{20,}|AKIA[A-Z\d]{16}|AIza[\w-]{30,}|xox[abprs]-[\w-]{10,}|eyJ[\w-]{20,}\.[\w-]{20,})|-----BEGIN [A-Z ]*PRIVATE KEY/],
];
const text = /\.(?:md|json|tsx?|mjs|css|html|txt|js)$|_headers$/;
for (const file of files) {
  for (const [name, test] of banned) if (test.test(file)) problems.push(`${file}: the file name has "${name}"`);
  if (!text.test(file)) continue;
  // The lock file and the bundled libraries carry other people's names.
  const foreign = file === "package-lock.json" || file.startsWith("dist/assets");
  readFileSync(file, "utf8").split("\n").forEach((line, index) => {
    for (const [name, test] of banned) if (!foreign && test.test(line)) problems.push(`${file}:${index + 1}: "${name}"`);
    for (const [name, test] of patterns) if (test.test(line)) problems.push(`${file}:${index + 1}: ${name}`);
  });
}

for (const { file, now, want } of outdated()) problems.push(`${file}: names ${now ?? "no video model"}, but content/models.json says ${want}. Run npm run models`);

for (const { file } of stale()) problems.push(`${file} differs from its rule page. Run npm run skills`);

// Names people ask by stay in the title and the "asked" line: everything else goes into copied prompts.
for (const folder of ["content/animation", "content/concepts"])
  for (const name of readdirSync(folder)) {
    const doc = readFileSync(`${folder}/${name}`, "utf8");
    const asked = /^asked: (.+)$/m.exec(doc)?.[1].split(", ") ?? [];
    const title = /^title: (.+)$/m.exec(doc)[1];
    const plain = /^plain: /m.test(doc);
    const prompt = doc.split("\n").filter((line) => !/^(?:asked: |title: )/.test(line)).join("\n") + (plain ? "" : title);
    for (const word of [...asked, ...(/^(.+?)-style /.exec(title)?.slice(1) ?? [])])
      if (prompt.toLowerCase().includes(word.toLowerCase())) problems.push(`${folder}/${name}: "${word}" would get into the copied prompt`);
  }

// Every style and animation has its video, its loop and its poster.
const styles = readdirSync("src/styles").filter((name) => name.startsWith("data-"))
  .flatMap((name) => [...readFileSync(`src/styles/${name}`, "utf8").matchAll(/^    id: "([^"]+)"/gm)].map((match) => match[1]));
const samples = Object.entries(JSON.parse(readFileSync("content/samples.json", "utf8")));
for (const [id] of samples) {
  const file = `content/concepts/${id}.md`;
  if (!existsSync(file)) problems.push(`samples.json: no concept type "${id}"`);
  else for (const [key, value] of [["fits", "\\S"], ["skip", "\\S"], ["when", "\\S"], ["age", "\\S"], ["ai", "(?:animated|real|low)$"]])
    if (!new RegExp(`^${key}: ${value}`, "m").test(readFileSync(file, "utf8"))) problems.push(`${file}: no "${key}" line`);
}
const fan = [...readFileSync("src/app.tsx", "utf8").match(/const FAN = \[(.*?)\]/s)[1].matchAll(/"([^"]+)"/g)].map((match) => match[1]);
const animation = readdirSync("content/animation").map((name) => name.replace(".md", ""));
const played = animation.filter((id) => !/^sample: none$/m.test(readFileSync(`content/animation/${id}.md`, "utf8")));
// The original pictures beside the steps in src/making.ts.
const steps = samples.flatMap(([id]) => ["sheet", "frame"].map((kind) => `public/media/steps/${id}-${kind}.webp`));
if (existsSync("public/media")) {
  for (const [id] of samples)
    if (!/^pictures: none$/m.test(readFileSync(`content/concepts/${id}.md`, "utf8")) && !steps.some((file) => file.includes(`/${id}-`) && existsSync(file))) problems.push(`${id} has no sheet or frame in public/media/steps`);
  const want = [
    ...styles.flatMap((id) => ["mp4", "loop.mp4", "webp", "jpg"].map((end) => `public/media/editing/${id}.${end}`)),
    ...samples.flatMap(([id, count]) => Array.from({ length: count }, (_, at) => `${id}-${at + 1}`))
      .flatMap((id) => ["mp4", "loop.mp4", "webp"].map((end) => `public/media/concepts/${id}.${end}`)),
    ...fan.flatMap((id) => ["mp4", "loop.mp4", "webp"].map((end) => `public/media/work/${id}.${end}`)),
    ...played.flatMap((id) => ["mp4", "loop.mp4", "webp"].map((end) => `public/media/animation/${id}.${end}`)),
  ];
  for (const file of want) if (!existsSync(file)) problems.push(`${file} is missing`);
  for (const file of files.filter((name) => name.startsWith("public/media/")))
    if (!want.includes(file) && !steps.includes(file)) problems.push(`${file} belongs to no style`);
  for (const file of want.filter((name) => name.endsWith(".mp4") && existsSync(name))) {
    let tags;
    try {
      tags = execFileSync("ffprobe", ["-v", "error", "-show_entries", "format_tags:stream_tags", "-of", "json", file], { encoding: "utf8" });
    } catch (error) {
      if (error.code === "ENOENT") {
        problems.push("ffprobe is not installed, so the videos' metadata was not checked");
        break;
      }
      problems.push(`${file} cannot be read`);
      continue;
    }
    for (const [name, test] of [...banned, ...patterns]) if (test.test(tags)) problems.push(`${file}: its metadata has ${name}`);
  }
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`Clean: ${files.length} files, ${styles.length} editing styles, ${animation.length} animation styles.`);
