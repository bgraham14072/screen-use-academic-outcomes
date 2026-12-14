const fs=require('fs'),vm=require('vm'),root=__dirname+'/v2/';
const data=vm.runInNewContext(['library','research'].map(n=>fs.readFileSync(root+n+'.js','utf8')).join('\n')+';additions');
const lines=[["Entry","Publication","Source type","Measure","Value as reported","Comparison or limit","Location","Original URL"]];
for(const s of data){
const entries=s.id==='chicago'?[["Per-pupil cost","approximately 30 percent lower","Abstract; discussion"],["Tutors needed for the same number of students","50% fewer","Discussion"]]:[["Narrative only","NR",s.locator]];
for(let [metric,value,page] of entries)lines.push([s.id,s.label,s.category,metric,value,s.limits,page,s.url]);
}
fs.writeFileSync(root+'supplement.csv',lines.map(line=>line.map(s=>'"'+s.replaceAll('"','""')+'"').join(',')).join('\r\n')+'\r\n');
