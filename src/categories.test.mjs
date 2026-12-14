import assert from "node:assert/strict";
import { getActiveCategories, dueCategories, rotateFor } from "./categories.mjs";

const cats = getActiveCategories("digital-insights,listicle,trending,sports,health,productivity,performance-mindset,faith-society");
assert.equal(cats.length, 8);
assert.equal(new Set(cats.map((c) => c.label)).size, 8);
const log = [
  { status: "published", category: "Digital Insights", date: "2026-12-14T01:00:00Z" },
  { status: "failed", category: "Top Picks", date: "2026-12-14T02:00:00Z" },
];
const due = dueCategories(cats, log, "2026-12-14", (d) => d.slice(0, 10));
assert.equal(due.length, 7);
assert.equal(due[0].slug, "listicle");
assert.deepEqual(rotateFor(["a", "b", "c"], "listicle"), ["b", "c", "a"]);
console.log("categories.test: lolos");
