import { mkdirSync, writeFileSync } from "node:fs";

// Loading-screen voice: a brisk imperative, then one turn. The chore is
// tiny and universal — restocking the bathroom — but the cost of
// forgetting it is oddly dramatic, which is where the laugh sits.
const chore = "Keep a spare toilet roll within arm's reach";
const consequence = "the last sheet turns a locked bathroom into a hostage negotiation";

function composeTip(): string {
  return `Tip: ${chore}; ${consequence}.`;
}

const tip = composeTip();
const words = tip.split(/\s+/).filter(Boolean);

if (words.length > 25) {
  throw new Error(`tip is ${words.length} words, over the 25-word limit`);
}
if (tip.length > 160) {
  throw new Error(`tip is ${tip.length} characters, over the 160 limit`);
}
if (/[\r\n]/.test(tip)) {
  throw new Error("tip must stay on one line");
}
if (!tip.endsWith(".") || tip.slice(0, -1).includes(".")) {
  throw new Error("tip must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, tip + "\n", "utf8");
console.log(`${tip} (${words.length} words, ${tip.length} chars)`);
