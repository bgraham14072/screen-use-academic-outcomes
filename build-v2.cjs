const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch();try{
const p=await b.newPage();await p.route('https://**/*',r=>r.abort());
await p.goto('file://'+__dirname+'/site/index.html',{waitUntil:'domcontentloaded'});
const data=await p.evaluate(()=>({records,sources,questions:essentialQuestions.map(q=>({...q,links:[...document.querySelectorAll('#'+q.id+' .question-references a')].map(a=>[a.getAttribute('href'),a.textContent])})),studies:addedStudies,early:earlyReading.map(r=>({...r,...practiceSources[r.source]})),types:Object.fromEntries(Object.keys(sources).map(k=>[k,sourceCategory(k)]))}));
data.entries=await p.evaluate(()=>[...document.querySelectorAll("article[id]")].filter(n=>/^(wellbeing-|notes-|paper-|research-|nyc-screen|federal-policy|digital-divide|nigeria-tutoring|genai-review|human-tutoring|mooc-equity|cognitive-offloading)/.test(n.id)).map(n=>({id:n.id,title:n.querySelector("h3,h2").textContent,label:n.querySelector(".eyebrow")?.textContent||"Source collection",finding:n.querySelector("p")?.textContent,sourceLink:true})));
assert.equal(data.records.length,44);assert.equal(data.questions.length,13);
fs.writeFileSync(__dirname+'/v2/library.js','const db='+JSON.stringify(data)+';');
console.log(data.studies.map(s=>[s.id.slice(6),s.category,s.finding.slice(0,65)].join(' ')).join('\n'));
console.log([...new Set(data.questions.flatMap(q=>q.links.map(l=>l[0])).filter(l=>!/^#(record|study)/.test(l)))],data.records.map(r=>r.id+':'+r.low+','+r.high).join(' '));
}finally{await b.close()}})();
