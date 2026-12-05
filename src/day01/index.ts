import { readFileSync } from "node:fs";
import { join } from "node:path";

// 0. Read the content of input.txt
const input = readFileSync(join(import.meta.dirname, "input.txt"), "utf8");
const lines = input.trimEnd().split("\n");
lines[0]?.toUpperCase();

// 1. Convert the string into numbers for comparison
const counts = new Map<number, number>();

// 2. Count occurences
lines.map(Number).forEach((id) => {
  counts.set(id, (counts.get(id) ?? 0) + 1);
});

// 3. Convert into a list of {id, count} objects
const resultListMultiplied = Array.from(counts, ([id, count]) => ({
  id,
  count,
}))
  .sort((a, b) => b.count - a.count)
  .slice(0, 3)
  .reduce((total, item) => total * item.id, 1);

console.log(resultListMultiplied);
