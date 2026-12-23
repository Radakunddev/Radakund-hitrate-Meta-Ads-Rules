// Six rule pages are also Claude skills. The page is the only source: this writes skills/<id>/SKILL.md from it.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const REPO = "https://github.com/Radakunddev/Radakund-hitrate-Meta-Ads-Rules/blob/main";

/** Every skill file whose text differs from its rule page. */
export function stale() {
  const found = [];
  const ids = [];
  for (const name of readdirSync("content/rules")) {
    const id = name.replace(".md", "");
    const [, head, body] = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(readFileSync(`content/rules/${name}`, "utf8"));
    const description = /^skill: (.+)$/m.exec(head)?.[1];
    if (!description) continue;
    ids.push(id);
    const title = /^title: (.+)$/m.exec(head)[1];
    // An installed skill stands alone, so what it refers to is a full link.
    const text = body.trim().replace(/\]\(\/(rules|agents|workflow|concepts|animation)\/([\w-]+)\)/g, `](${REPO}/content/$1/$2.md)`)
      .replace(/`content\/models\.json`/g, `[content/models.json](${REPO}/content/models.json)`);
    const want = `---\nname: ${id}\ndescription: ${JSON.stringify(description)}\n---\n\n# ${title}\n\n${text}\n`;
    const file = `skills/${id}/SKILL.md`;
    if (!existsSync(file) || readFileSync(file, "utf8") !== want) found.push({ file, want });
    if (description.length > 1024) throw new Error(`content/rules/${name}: the skill line is over 1024 characters`);
  }
  for (const id of existsSync("skills") ? readdirSync("skills") : [])
    if (!id.startsWith(".") && !ids.includes(id)) throw new Error(`skills/${id} has no rule page with a "skill:" line`);
  return found;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const files = stale();
  for (const { file, want } of files) {
    mkdirSync(file.replace("/SKILL.md", ""), { recursive: true });
    writeFileSync(file, want);
    console.log(file);
  }
  if (!files.length) console.log("Every skill matches its rule page.");
}
