import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const read=f=>fs.readFileSync(new URL("../site/"+f,import.meta.url),"utf8");
const ctx=vm.createContext({});
for(const f of ["data.js","policy-data.js","personalized-data.js","ai-tutoring-packet-data.js"]) vm.runInContext(read(f),ctx);
const original=vm.runInContext("JSON.stringify(records)",ctx);
vm.runInContext(read("dec09-register.js"),ctx);
const rows=JSON.parse(vm.runInContext("JSON.stringify(records)",ctx));
assert.equal(JSON.stringify(rows.slice(0,-2)),original);
assert.deepEqual(rows.slice(-2).map(r=>[r.id,r.metric,r.value,r.low,r.high,r.n]),[
 ["M7","g",0.689,0.376,1.003,null],["M8","g",0.659,-0.045,1.364,null]
]);
assert.equal(rows.at(-2).source,rows.at(-1).source);
assert.equal(rows.at(-1).status,"Reporting concerns");
for(const id of ["M7","M8","DEC09-NIGERIA","DEC09-BLOOM","DEC09-HANSEN","DEC09-HO","DEC09-GALLUP","DEC09-RUSSELL"])
 assert.equal(read("new-values-ledger.csv").split("\n").filter(x=>x.startsWith('"'+id+'",')).length,1);
console.log("PASS: prior records intact, exact paired effects and one ledger entry per numerical finding.");
