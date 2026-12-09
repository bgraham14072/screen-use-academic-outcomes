import assert from "node:assert/strict";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import vm from "node:vm";
const read = (f) => fs.readFileSync(new URL("../site/" + f, import.meta.url), "utf8");
const root = new URL("..", import.meta.url).pathname;
assert.equal(crypto.createHash("sha256").update(fs.readFileSync(new URL("../site/data.js", import.meta.url))).digest("hex"), "6d6798992562ee89aeecd8304fd732c543209f4f195cf8db0fda442496dddf12");
for (const f of ["data.js", "pulling-back.js", "digital-divide.js", "study-additions.js", "brief.js", "questions.js", "dec09-register.js", "dec09-education.js"]) {
  assert.equal(execFileSync("git", ["diff", "38522f9", "--", "site/" + f], { cwd: root, encoding: "utf8" }), "", f + " must remain untouched");
}
const prev = execFileSync("git", ["show", "38522f9:site/new-values-ledger.csv"], { cwd: root, encoding: "utf8" });
const now = read("new-values-ledger.csv");
assert.ok(now.startsWith(prev), "ledger must be append-only");
assert.equal(now.split("\n").filter((x) => x.startsWith('"M9",')).length, 1);
const ctx = vm.createContext({});
for (const f of ["data.js", "policy-data.js", "personalized-data.js", "ai-tutoring-packet-data.js", "dec09-register.js"]) vm.runInContext(read(f), ctx);
const before = vm.runInContext("JSON.stringify(records)", ctx);
vm.runInContext(read("dec09-duration.js"), ctx);
const rows = JSON.parse(vm.runInContext("JSON.stringify(records)", ctx));
assert.equal(rows.length, 43);
assert.equal(JSON.stringify(rows.slice(0, -1)), before);
const m9 = rows.at(-1);
assert.deepEqual([m9.id, m9.metric, m9.value, m9.low, m9.high, m9.n, m9.design, m9.source], ["M9", "g", -0.254, -1.003, 0.494, null, "Intervention", "genaiLearning"]);
const html = read("index.html");
const pos = (s) => html.indexOf(s);
assert.ok(pos("dec09-register.js") < pos("dec09-duration.js") && pos("dec09-duration.js") < pos("app.js"));
assert.ok(pos("dec09-education.js") < pos("dec09-duration-integration.js"));
console.log("PASS: M9 appended as row 43, prior rows and Co-Existence files unchanged, append-only ledger.");
