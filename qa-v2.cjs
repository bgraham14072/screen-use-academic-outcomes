const assert=require('node:assert/strict'),{chromium}=require('playwright'),fs=require('fs');
(async()=>{
const b=await chromium.launch();try{
let p=await b.newPage(),errors=[];p.setDefaultTimeout(6000);
p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
const root=process.env.ROOT||'http://localhost:8972/';
await p.goto(root);let go=async hash=>{await p.evaluate(id=>{history.replaceState(null,'','#'+id);route()},hash)};
const archive=await b.newPage();await archive.goto(root+"archive/index.html#explorer");await archive.waitForSelector('#explorer:visible');assert.deepEqual(await archive.evaluate(()=>records),await p.evaluate(()=>db.records));
let routes=await p.evaluate(()=>[...Object.keys(pages),...audiences.map(a=>a[0]),...db.questions.map(q=>q.id),...items.filter(s=>!s.sourceLink).map(s=>s.id)]);
for(let w of [1366,390,320]){
await p.setViewportSize({width:w,height:860});
const issues=await p.evaluate(ids=>{let issues=[];for(let id of ids){history.replaceState(null,"","#"+id);route();if(document.documentElement.scrollWidth>innerWidth+1||!main.querySelector("h1")||/\bundefined\b/.test(main.innerText))issues.push(id)}return issues},routes);
console.log(w,routes.length,issues);assert.equal(issues.length,0)}
await p.setViewportSize({width:390,height:844});await go('home');await p.click('#menu');await p.click('nav [href="#library"]');await p.waitForSelector('#role');
assert.equal(await p.evaluate(()=>items.filter(i=>i.contextOnly).length),13);
await p.selectOption('#role','Teachers');await p.selectOption('#topic','AI');await p.fill('#query','Wagner');assert.equal(await p.locator('.listitem').count(),1);await p.click('.listitem');await p.click('.term');await p.waitForSelector('dialog[open]');await p.keyboard.press('Escape');await p.click('.split .link');await p.waitForSelector('#query');assert.equal(await p.inputValue('#query'),'Wagner');await p.click('#reset');
await p.selectOption('#type','Context archive');await p.click('#more');assert.equal(await p.locator('.listitem').count(),13);
await go('questions');assert.equal(await p.locator('.qlist a').count(),13);await p.click('[data-speak]');await p.waitForFunction(()=>clip?.currentTime>0);await p.click('#pause');assert(await p.evaluate(()=>clip.paused));await p.click('#pause');await p.evaluate(()=>clip.playbackRate=8);await p.waitForFunction(()=>clip?.src.endsWith('/2.mp3'));await p.click('#audio button:last-child');assert(await p.isHidden('#audio'));
await go("cost");let inputs=p.locator('#cost input');for(let [i,v] of [500,500,0,0,100,2,400,300,0,0,100,1].entries())await inputs.nth(i).fill(String(v));await p.click('#cost .primary');assert.match(await p.innerText('#totals'),/-\$3.00 per student/);
await go('audit');for(let el of await p.locator('#check select').all())await el.selectOption('Yes');for(let [idx,v,t] of [[0,'Yes','Adopt'],[7,'Unknown','pilot'],[7,'No','Discontinue'],[5,'Unknown','Hold']]){await p.locator('#check select').nth(idx).selectOption(v);await p.click('#check .primary');assert((await p.innerText('#advice')).includes(t))}
await go('library');await p.screenshot({path:'/tmp/libmobile.png'});await go('q10-ai-reading');await p.screenshot({path:'/tmp/qmobile.png'});
await go('home');await p.screenshot({path:'/tmp/homemobile.png'});
const links=await p.evaluate(ids=>{let set=new Set();for(let id of ids){history.replaceState(null,"","#"+id);route();document.querySelectorAll("main a").forEach(a=>set.add(a.getAttribute("href")))}return [...set]},routes);
let bad=links.filter(h=>h.startsWith('#')&&!routes.includes(h.slice(1).split('/')[0])||!h.startsWith('#')&&!h.startsWith('http')&&!fs.existsSync(__dirname+'/v2/'+h.split('#')[0]));
console.log("Internal link problems",bad,errors);assert.deepEqual(bad,[]);assert.deepEqual(errors,[]);
console.log('PASS: records, screens, navigation, audio, cost, audit, filters, source links');
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
