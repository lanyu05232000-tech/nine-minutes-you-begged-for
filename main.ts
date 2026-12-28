// v2: anchored the grievance in the snooze button — one concrete
// everyday detail instead of a vague complaint about mornings.
// v3: sharpened the voice ("like it owes you money") and moved the
// punchline to the final words — the clock is blamed for granting
// exactly the nine minutes the sleeper begged for. One sentence,
// no stock low-battery / day-off excuse.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I refused to ring because you slap my snooze button like it owes you money, then act betrayed when I grant the nine minutes you begged for.";

if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${entry.length}`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`${entry.length} characters`);
