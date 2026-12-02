import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The entry: an excuse for missing the morning standup that turns on the
// other standup in the house — a toddler runs her own at 6 a.m., attendance
// is mandatory, and her only agenda item is the one question no sprint
// board can answer. It is a real excuse a real parent would really give,
// which is what makes the twist land: the meeting was not skipped, it was
// outranked.
function charCount(text: string): number {
  return [...text].length;
}

// The excuse in three beats: the apology, the rival meeting (6 a.m.,
// mandatory), and the agenda item that explains why it ran long.
function alibi(): string {
  const apology = "Sorry I missed standup";
  const rival =
    "my toddler runs her own at 6 a.m., attendance is mandatory";
  const agenda = "the only agenda item is 'why'.";
  return `${apology} — ${rival}, and ${agenda}`;
}

async function main(): Promise<void> {
  const excuse = alibi();
  const count = charCount(excuse);
  if (count < 1 || count > 180) {
    throw new Error(`excuse must be 1-180 characters, got ${count}`);
  }
  const outDir =
    process.argv[2] ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, "entry.txt"), `${excuse}\n`, "utf8");
}

await main();
