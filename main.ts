import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Morning, Puddlewick: light rain of warm toast crumbs, gusts to 20 mph, and a 90% chance your umbrella quits before the 8:10 bus.";

function writeEntry(text: string): void {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", text, "utf8");
  } catch {
    // The harness provides /output; printing the line is the fallback.
  }
}

writeEntry(line);
console.log(line);
