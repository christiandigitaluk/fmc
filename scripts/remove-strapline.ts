/**
 * Removes the retired strapline "Heaven touching earth" from Sanity content.
 *
 * The strapline is no longer part of the circuit's identity (December 2026).
 * Finds every document whose text mentions it, then removes the sentence that
 * carries it from each Portable Text span or plain string, leaving the rest of
 * the text as it was.
 *
 * Run with: npx tsx scripts/remove-strapline.ts          (dry run, lists changes)
 *           npx tsx scripts/remove-strapline.ts --write  (applies them)
 */
import { createClient } from "@sanity/client";
import { readFileSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

function loadEnvLocal() {
  const envPath = join(ROOT, ".env.local");
  if (!existsSync(envPath)) return;
  for (const line of readFileSync(envPath, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim();
    if (!process.env[key]) process.env[key] = value;
  }
}
loadEnvLocal();

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-01-01",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

const PHRASE = /heaven touching earth/i;
const WRITE = process.argv.includes("--write");

/** Drops each sentence that contains the phrase, keeping the spacing tidy. */
function strip(text: string): string {
  const sentences = text.match(/[^.!?]+[.!?]+["”’)]*\s*|[^.!?]+$/g) ?? [text];
  return sentences
    .filter((s) => !PHRASE.test(s))
    .join("")
    .replace(/\s+$/, (m) => (text.endsWith(m) ? m : ""))
    .trimEnd();
}

type Change = { path: string; before: string; after: string };

function walk(value: unknown, path: string, changes: Change[]): unknown {
  if (typeof value === "string") {
    if (!PHRASE.test(value)) return value;
    const after = strip(value);
    changes.push({ path, before: value, after });
    return after;
  }
  if (Array.isArray(value)) return value.map((v, i) => walk(v, `${path}[${i}]`, changes));
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = k.startsWith("_") && k !== "_key" ? v : walk(v, path ? `${path}.${k}` : k, changes);
    }
    return out;
  }
  return value;
}

async function main() {
  const docs = await client.fetch<Record<string, unknown>[]>(
    `*[!(_id in path("_.**")) && [pt::text(body), pt::text(content), title, description, excerpt, tagline, strapline, text] match "heaven*"]`,
  );
  const all = await client.fetch<Record<string, unknown>[]>(`*[!(_id in path("_.**")) && !(_type match "sanity.*")]`);
  const hits = all.filter((d) => PHRASE.test(JSON.stringify(d)));
  const ids = new Set([...docs, ...hits].map((d) => d._id as string));
  if (!ids.size) {
    console.log("No documents mention the strapline.");
    return;
  }
  for (const doc of hits) {
    const changes: Change[] = [];
    const updated = walk(doc, "", changes) as Record<string, unknown>;
    console.log(`\n${doc._type} ${doc._id}`);
    for (const c of changes) console.log(`  ${c.path}\n    - ${c.before}\n    + ${c.after}`);
    if (!WRITE) continue;
    // Set only the changed strings, so nothing else in the document is touched.
    void updated;
    const set: Record<string, string> = {};
    for (const c of changes) set[c.path] = c.after;
    await client.patch(doc._id as string).set(set).commit();
    console.log("  written");
  }
  if (!WRITE) console.log("\nDry run. Add --write to apply.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
