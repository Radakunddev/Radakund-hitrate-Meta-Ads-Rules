// The recommended video model lives in content/models.json: "video" for everything, "types" for single concept types
// or animation styles by file name. This writes it into the "video:" line of every file, so agents read it there too.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const models = JSON.parse(readFileSync("content/models.json", "utf8"));
const samples = JSON.parse(readFileSync("content/samples.json", "utf8"));
/** Styles that are built in an editing program, in Blender or in code have no video model. */
const noModel = /^(?:None|After Effects|Blender)/;

/** Every file whose "video:" line differs from content/models.json. */
export function outdated() {
  const found = [];
  const ids = [];
  for (const folder of ["concepts", "animation"])
    for (const name of readdirSync(`content/${folder}`)) {
      const id = name.replace(".md", "");
      const file = `content/${folder}/${name}`;
      const text = readFileSync(file, "utf8");
      const now = /^video: (.+)$/m.exec(text)?.[1];
      if (folder === "concepts" ? !samples[id] : !now || noModel.test(now)) continue;
      ids.push(id);
      const want = models.types[id] ?? models.video;
      if (now !== want) found.push({ file, text, now, want });
    }
  for (const id of Object.keys(models.types)) if (!ids.includes(id)) throw new Error(`content/models.json: no concept type or style "${id}"`);
  return found;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const changes = outdated();
  for (const { file, text, now, want } of changes) {
    writeFileSync(file, now ? text.replace(/^video: .+$/m, `video: ${want}`) : text.replace(/^(summary: .+)$/m, `$1\nvideo: ${want}`));
    console.log(`${file}: ${now ?? "no model"} → ${want}`);
  }
  const old = [...new Set(changes.map(({ now }) => now).filter(Boolean))];
  const lines = ["content/workflow", "content/rules"].flatMap((folder) => readdirSync(folder).flatMap((name) =>
    readFileSync(`${folder}/${name}`, "utf8").split("\n").flatMap((line, at) => (old.some((model) => line.includes(model)) ? [`${folder}/${name}:${at + 1}`] : []))));
  if (lines.length) console.log(`\nThese lines still name ${old.join(", ")}. Read each and change the ones that recommend it:\n${lines.join("\n")}`);
  if (!changes.length) console.log("Every file already names the recommended model.");
}
