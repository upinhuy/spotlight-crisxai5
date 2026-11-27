import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Spotlight @crisxai5 entry: copy POST.json (the X post address) to /output.
// That is all this program does. The house reads the post itself and writes
// its counts to /output/post.counts.json after the runs.
const repoRoot = dirname(fileURLToPath(import.meta.url));
const source = join(repoRoot, "POST.json");

const post = JSON.parse(readFileSync(source, "utf8"));
const urlPattern = /^https:\/\/(x\.com|twitter\.com|www\.x\.com|mobile\.twitter\.com)\/[^/]+\/status\/\d+$/;
if (typeof post.url !== "string" || !urlPattern.test(post.url)) {
  throw new Error("POST.json must name an X post URL of the form https://x.com/<handle>/status/<id>");
}

mkdirSync("/output", { recursive: true });
copyFileSync(source, join("/output", "POST.json"));
