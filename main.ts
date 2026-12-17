import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const raw = readFileSync(`${botDir}/POSTS.json`, "utf8");
const parsed = JSON.parse(raw) as { posts: unknown };
if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  throw new Error("POSTS.json must list 1 to 4 post URLs");
}
for (const post of parsed.posts) {
  if (typeof post !== "string" || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post)) {
    throw new Error(`Invalid post URL: ${String(post)}`);
  }
}
const uniquePosts = new Set(parsed.posts as string[]);
if (uniquePosts.size !== parsed.posts.length) {
  throw new Error("POSTS.json must not repeat a post URL");
}
const handles = new Set((parsed.posts as string[]).map((post) => post.split("/")[3]));
if (handles.size !== 1) {
  throw new Error("All Boost X posts must come from one X account");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/posts.json`, raw);
console.log(`Validated ${parsed.posts.length} Boost X posts for make.fun`);
