// Copies the shared project list from the GitHub profile repository into this site.
// The list is edited there (projects.json); never edit the copy here.
//
//   node scripts/sync-projects.mjs
//
// Exits with an error, and leaves the copy as it is, when the list cannot be fetched or is broken.
import { readFile, writeFile } from "node:fs/promises";

const SOURCE = "https://raw.githubusercontent.com/HanashiroYuriku/HanashiroYuriku/main/projects.json";
const TARGET = new URL("../data/projects.json", import.meta.url);

const STATUSES = ["Maintained", "Finished", "Ongoing", "On hold"];
const REQUIRED = ["id", "name", "subtitle", "date", "status", "description"];

function check(list) {
  if (!Array.isArray(list) || list.length === 0) throw new Error("the list is empty");
  const ids = new Set();
  for (const p of list) {
    for (const field of REQUIRED) {
      if (typeof p[field] !== "string" || !p[field]) throw new Error(`"${p.id}": "${field}" is missing`);
    }
    if (!/^[a-z0-9-]+$/.test(p.id)) throw new Error(`"${p.id}": not a valid id`);
    if (ids.has(p.id)) throw new Error(`"${p.id}" is listed twice`);
    ids.add(p.id);
    if (!STATUSES.includes(p.status)) throw new Error(`"${p.id}": unknown status "${p.status}"`);
    if (Number.isNaN(Date.parse(`1 ${p.date}`))) throw new Error(`"${p.id}": unreadable date "${p.date}"`);
    if (!Array.isArray(p.stack)) throw new Error(`"${p.id}": stack must be a list`);
    if (p.url && !p.url.startsWith("https://")) throw new Error(`"${p.id}": url must start with https://`);
  }
}

const response = await fetch(SOURCE, { signal: AbortSignal.timeout(20_000) });
if (!response.ok) throw new Error(`${SOURCE} answered ${response.status}`);
const text = await response.text();
check(JSON.parse(text));

if (text === (await readFile(TARGET, "utf8").catch(() => ""))) {
  console.log("Projects are already up to date.");
} else {
  await writeFile(TARGET, text);
  console.log("Projects updated.");
}
