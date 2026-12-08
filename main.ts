import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// One bold line for crypto and AI in 2027. The call commits to a
// concrete mechanism rather than a mood: models ship with wallets,
// and the first thing a wallet buys is compute from another model.
// Crypto stops being an asset class and becomes the economy AI uses
// to talk to itself.
const parts = [
  "By 2027, every major AI model will ship with a wallet",
  "and the first thing it buys will be compute from another model",
  "crypto becomes the economy AI uses to talk to itself",
];

function prediction(segments: string[]): string {
  return `${segments[0]}, ${segments[1]} — ${segments[2]}.`;
}

async function main(): Promise<void> {
  const text = prediction(parts);
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 chars, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  // The brief demands one line about crypto AND AI — both words must
  // be in it, or it is a prediction about only half the topic.
  if (!text.toLowerCase().includes("crypto") || !text.includes("AI")) {
    throw new Error("prediction must name both crypto and AI");
  }
  const outDir = "/output";
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, "entry.txt"), text, "utf8");
  console.log(text);
}

await main();
