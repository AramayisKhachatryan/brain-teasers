// Verify freshly fetched puzzles (scripts/fetch_puzzles.py fetch) before they go into the archive.
// Each puzzle may come from several sources ("alts"). A copy checks out when it has exactly one solution
// and that solution equals the source's published answer. The first copy that checks out is used;
// if two copies check out but have different solutions, the puzzle is refused (sources disagree).
// Writes the accepted puzzles to OK.json, stopping a game at its first failure (the archive can't have gaps).
// Usage: npx tsx scripts/verify-new.ts FETCHED.json OK.json
import { readFileSync, writeFileSync } from "node:fs";
import { solve } from "../src/tango/solver";
import { qSolve } from "../src/queens/rules";
import { zipSolve } from "../src/zip/rules";
import { patchesSolve } from "../src/patches/rules";

const [, , input, output] = process.argv;
const items = JSON.parse(readFileSync(input, "utf8"));
const ok: any[] = [], failed = new Set<string>();
const rectKey = (x: any) => `${x.r},${x.c},${x.h},${x.w}`;

/** Turning points of a path: its ends and every cell where it changes direction. */
const turns = (path: number[]) => path.filter((x, k) => k === 0 || k === path.length - 1 || x - path[k - 1] !== path[k + 1] - x);

function check(game: string, num: number, iso: string, alt: any): { count: number; match: boolean; solution: string } {
  const d = new Date(iso + "T12:00:00Z");
  const p = { id: num, date: iso, weekday: (d.getUTCDay() + 6) % 7, size: alt.size, ...alt.app };
  const a = alt.answer;
  if (game === "tango") { const r = solve(p, 2); return { count: r.count, match: JSON.stringify(r.solution) === JSON.stringify(a), solution: JSON.stringify(r.solution) }; }
  if (game === "queens") { const r = qSolve(p, 2); return { count: r.length, match: JSON.stringify(r[0]) === JSON.stringify(a), solution: JSON.stringify(r[0]) }; }
  if (game === "zip") {
    const r = zipSolve(p, 2), s = r.solutions[0] ?? [];
    const match = Array.isArray(a) ? JSON.stringify(s) === JSON.stringify(a) : JSON.stringify(turns(s)) === JSON.stringify(a.waypoints);
    return { count: r.complete ? r.solutions.length : -1, match, solution: JSON.stringify(s) };
  }
  const r = patchesSolve(p, 2), s = (r[0] ?? []).map(rectKey).sort();
  return { count: r.length, match: r.length > 0 && JSON.stringify(s) === JSON.stringify(a.map(rectKey).sort()), solution: JSON.stringify(s) };
}

for (const item of items) {
  if (failed.has(item.game)) continue;
  const passing: { alt: any; solution: string }[] = [];
  for (const alt of item.alts) {
    let res = { count: -1, match: false, solution: "" };
    try { res = check(item.game, item.num, item.iso, alt); } catch { /* treated as failing */ }
    const pass = res.count === 1 && res.match;
    console.log(`  ${pass ? "ok  " : "bad "} ${item.game} #${item.num} from ${alt.source}: ${res.count} solution(s), matches its published answer: ${res.match}`);
    if (pass) passing.push({ alt, solution: res.solution });
  }
  const disagree = passing.some((x) => x.solution !== passing[0].solution);
  const accepted = passing.length > 0 && !disagree;
  console.log(`${accepted ? "OK  " : "FAIL"} ${item.game} #${item.num} (${item.iso})${disagree ? ": sources disagree" : passing.length ? "" : ": no source checks out"}`);
  if (accepted) {
    const { alt } = passing[0];
    ok.push({ game: item.game, num: item.num, iso: item.iso, date: item.date, size: alt.size, body: alt.body, source: alt.source });
  } else failed.add(item.game);
}
writeFileSync(output, JSON.stringify(ok));
process.exit(failed.size ? 1 : 0);
