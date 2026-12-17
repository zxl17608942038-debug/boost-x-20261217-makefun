import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const posts = readFileSync(`${botDir}/POSTS.json`, "utf8");
const parsed = JSON.parse(posts) as { posts: string[] };
if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  throw new Error("POSTS.json must list 1 to 4 post URLs");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/posts.json`, posts);
console.log(posts.trim());
