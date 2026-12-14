const tags={Benefit:"Potential benefit",Caution:"Caution",Mixed:"Mixed findings",Unclear:"No clear difference",Context:"Context"};
const badge=s=>`<span class="badge ${s.result}">${tags[s.result]}</span>`;
const select=(id,label,options)=>`<label>${label}<select id="${id}">${options.map(o=>Array.isArray(o)?`<option value="${o[0]}">${o[1]}</option>`:`<option>${o}</option>`).join("")}</select></label>`;
const library=()=>`${title("Research library","Find evidence for your decision","Start with who uses the technology and what students need to learn. Research summaries and estimates can come from the same study. Do not add their samples.")}
<div class="actions">${link("archive/index.html#explorer","Advanced charts and tables","outline")}${link("#glossary","Statistics in plain language")}${link("#sources","Source notes")}</div>
<div class="filters"><label>Search studies<input id="query" type="search" placeholder="Try reading, AI or a researcher"></label>
${select("role","Technology user",["Everyone","Students","Teachers","Both"])}
${select("topic","Topic",["All topics","Literacy","Digital text","Math","Science","AI","Multilingual","Disability","Equity","Phones","Handwriting","Policy","Tutoring","Classroom experiences","Wellbeing"])}
${select("type","Evidence",["All evidence","Study summaries","Intervention estimates","Association estimates","Classroom experiences","Context archive"])}
${select("result","Finding",[["","All findings"],...Object.entries(tags)])}
${select("order","Sort by",["Featured","Student use first","Teacher use first","Author or source","Title"])}<button id="reset">Reset filters</button><details><summary>Grade level, study design and appraisal</summary><div class="two">${select("grade","Grade level",["All levels","Early years","Elementary","Secondary","College","Mixed or unspecified"])}${select("design","Research design",["All designs","Randomized trial","Quasi-experimental","Meta-analysis","Qualitative or case study","Observational","Other research or guidance"])}${select("rating","Appraisal",["All appraisals","Concerns noted","Not formally rated","Observational, unrated"])}</div></details></div>
<div class="split"><b id="count" role="status"></b>${help("Finding","How to read findings")}</div><div id="results"></div><button id="more" class="outline">Show more results</button>
<details style="margin-top:26px"><summary>Why separate recreational screen use?</summary><p>Watching television and playing recreational games answer a different question from using a device for a planned lesson. The context archive keeps those comparisons separate without deleting the original data. Instructional games remain in the main library.</p>${link("#library/context","Open context archive")}</details>
<details><summary>More topics from the collection</summary>${[["analog","Handwriting and digital notes"],["wellbeing","Sleep, attention and wellbeing"],["emerging","New York policy and literacy projects"],["mollick-education","AI and education reading guide"],["digital-divide","Digital divide"],["pulling-back","What happens when schools scale back?"]].map(([id,t])=>link("archive/index.html#"+id,t,"line")).join("")}</details>`;
let libraryState={},lastLib="library",limit=12;
function filters(route,back){
const controls=["query","role","topic","type","result","order","grade","design","rating"];
if(!back||route!==lastLib){libraryState={};limit=12}
lastLib=route;
const preset=route.split("/")[1];
if(preset==="teachers")$("#role").value="Teachers";
if(preset==="literacy")$("#topic").value="Literacy";
if(preset==="reading")$("#topic").value="Digital text";
if(preset==="context")$("#type").value="Context archive";
if(preset==="cases")$("#topic").value="Classroom experiences";
function show(){
libraryState=Object.fromEntries(controls.map(k=>[k,$("#"+k).value]));
let {query,role,topic,type,result,order,grade,design,rating}=libraryState;
let list=items.filter(s=>{
if(!!s.contextOnly!==(type==="Context archive"))return false;
if(role!=="Everyone"&&role!==s.role&&s.role!=="Both")return false;
if(result&&result!==s.result)return false;
if(grade!=="All levels"&&grade!==s.level||design!=="All designs"&&design!==s.kind||rating!=="All appraisals"&&rating!==s.rating)return false;
let topics=s.topic.replace(/Reading/g,"Literacy").split(" · ");
if(topic!=="All topics"&&!topics.includes(topic)&&!(topic==="AI"&&/^M[789]$/.test(s.key)))return false;
if(type==="Study summaries"&&s.key||type==="Intervention estimates"&&s.design!=="Intervention"||type==="Association estimates"&&s.design!=="Association"||type==="Classroom experiences"&&!topics.includes(type))return false;
const hay=[s.label,s.title,s.topic,s.meaning,s.key,s.finding,s.population,s.category,s.ageLabel,s.design,s.authors].join(" ").toLowerCase();
return query.toLowerCase().trim().split(/\s+/).every(v=>hay.includes(v))});
if(order!=="Featured")list.sort((a,b)=>{let k=order==="Title"?"title":order==="Author or source"?"label":"";if(k)return a[k].localeCompare(b[k]);let rank=order.startsWith("Teacher")?["Teachers","Both","Students"]:["Students","Both","Teachers"];return rank.indexOf(a.role)-rank.indexOf(b.role)});
$("#count").textContent=list.length+" results · "+Math.min(limit,list.length)+" shown";
$("#results").innerHTML=list.slice(0,limit).map(s=>`<a class="listitem" href="${s.sourceLink?"archive/index.html":""}#${s.id}"><div class="split"><span class="meta">${esc(s.label)} · ${s.key?s.design+" · "+s.key:esc(s.topic)}</span>${badge(s)}</div><h3>${esc(s.title)} ${icon("arrow-right")}</h3><p>${esc(s.meaning)}</p><div class="meta" style="margin-top:10px">${s.sourceLink?"Full source card":s.kind} · ${s.level} · ${s.rating}</div></a>`).join("")||'<div class="notice">No matching entries. Remove a filter or reset to see all school evidence.</div>';
$("#more").hidden=list.length<=limit;
}
controls.forEach(k=>{let c=$("#"+k);if(libraryState[k]!=null)c.value=libraryState[k];c.oninput=()=>{limit=12;show()}});
$("#more").onclick=()=>{let n=limit;limit+=12;show();$("#results").children[n]?.focus()};
$("#reset").onclick=()=>{controls.forEach(k=>k==="query"?$("#query").value="":$("#"+k).selectedIndex=0);limit=12;show()};show()
}
function study(s){
const row=s.key,assoc=s.design==="Association",na=assoc||s.kind==="Qualitative or case study"||["tracking","rand","delpit","unicef","wagner","study-unesco-gem-2023","study-vuorre","study-odgers","study-apa-2026"].includes(s.id);
const ci=row&&s.low!=null&&s.high!=null;
return `<div class="split">${link("#"+lastLib,"Research library")}${badge(s)}</div>
${title(esc(s.topic),esc(s.title),esc(s.meaning))}
<div class="research"><div class="meta">${esc(s.label)} · ${esc(s.category)} · ${s.role==="Both"?"Students and teachers":s.role}</div>
<h3>What does this mean?</h3><p>${esc(s.finding)}</p>
${row?`<div class="stats"><div>${help(s.design)}<b>${row}</b></div><div>${help("Effect size","Reported estimate")}<b>${s.metric==="PISA points"?Math.round(s.value):s.value} ${s.metric}</b></div><div>${help("95% confidence interval")}<b>${ci?"["+s.low+", "+s.high+"]":"NR"}</b></div></div>
<p>${assoc?"This is an association, not an intervention effect.":ci?s.low<=0&&s.high>=0?"The interval includes zero. The comparison did not establish a clear difference.":"The reported interval excludes zero. Judge practical importance in the context of the outcome.":"Without a verified interval, the precision is unclear."} ${s.metric==="PISA points"?"Only the displayed estimate uses whole points.":""}</p>
<div class="actions">${help("Scale")}${help("NR")}${link("archive/index.html#record-"+row,"Inspect original record")}</div>`:""}
<h3>Limits and confidence</h3><div class="actions">${help("Evidence confidence",esc(s.quality||"Not formally rated"))}${help("ESSA alignment","ESSA: "+(na?"Not applicable":"Not assessed"))}</div><p>${esc(s.limits)}</p>
${s.population||s.scope||s.context?`<details><summary>Who took part and what was compared?</summary>${[s.population||s.scope,s.design,s.context,s.sample,s.funder].filter(Boolean).map(v=>"<p>"+esc(v)+"</p>").join("")}</details>`:""}
<div class="muted">${esc(s.locator)}</div><div class="actions">${ext(s.url,row?"Source publication":"Read the source")}${s.key==="T1"?ext(db.sources.liao.extra,"Secondary review"):s.full&&s.full!==s.url?ext(s.full,"Full text"):""}${!row&&!additions.includes(s)?link("archive/index.html#"+s.id,"Full evidence card"):""}${link("#essa","ESSA criteria")}</div></div>${link("#"+lastLib,"Back to results")}`}
const auditQuestions=[
"Can we name the specific learning goal and the alternative?",
"Is there independent evidence relevant to the intended students?",
"Does the tool add value beyond that alternative?",
"Will a teacher guide use and check independent learning?",
"Can every student participate with required supports?",
"Have privacy, security and safety requirements been met?",
"Can we sustain the full cost and staff time?",
"Do local results show progress without unacceptable tradeoffs?",
"Is someone responsible for a review date and stopping rule?"];
const familyQs=[["What should my child learn?","Ask for an example your child could show you after the screen is closed."],["Why use a device for this activity?","Ask what the feature adds to a book, a conversation or hands-on practice."],["How will an adult help?","Find out who checks answers, corrects mistakes and notices frustration."],["What if the activity is hard to access?","Ask for an accessible format, language support or an offline option. Keep agreed accommodations."],["How will we know when to change course?","Ask when the teacher will check progress and what happens if the activity is not helping."]];
const lessonQs=["What will students learn?","What will the digital feature add?","How will you guide students and protect access?","What activity would it replace?","What will students explain or apply on a new task?","When will you review the work and decide whether to continue?"];
const printBtn=`<button class="outline" onclick="window.print()">${icon("printer")} Print or save PDF</button>`;
const cards=arr=>`<div class="grid">${arr.map(([k,i,h,p])=>`<a href="#${k}" class="listitem">${icon(i)}<h3>${h} ${icon("arrow-right")}</h3><p>${p}</p></a>`).join("")}</div>`;
const toolsPage=()=>title("Decision tools","What should we do next?","Choose a tool for a board meeting, a lesson or a conversation at home.")+cards([["audit","clipboard-check","School software audit","Review a purchase or renewal and get a suggested next step."],["cost","calculator","Cost and reach","Compare annual cost per student and staffing needs."],["family","users","Family conversation guide","Take five questions to a teacher conference."],["lesson","book-open","Classroom planning sheet","Plan a lesson and a check for learning."],["essa","scale","ESSA evidence check","Distinguish verified tiers from study design."],["review","messages-square","Review the resource","Test a task and record feedback."]])+`<div class="actions">${pdf("board","Board flowchart")}${pdf("family","Family guide")}${link("archive/screen-use-policy-brief.pdf","Original policy brief")}</div>`;
const audit=()=>title("Decision tools · School board","Should we adopt, renew or stop?","Use this checklist for discussion, not as a compliance determination. Choose “Unknown” when documentation is missing.")+`<div class="actions">${pdf("board","One-page flowchart")}${printBtn}</div><form id="check"><label>Program or practice<input placeholder="Optional, no student information"></label>${auditQuestions.map((t,i)=>`<label class="choice">${t}<select required><option value="">Select</option><option>Yes</option><option>No</option><option>Unknown</option></select></label>`).join("")}<label>Review owner and date<input placeholder="Role and review date"></label><button class="primary">See recommendation</button> <button type="reset" class="outline">Clear</button></form><div id="advice" role="status"></div>${link("#cost","Compare costs")}`;
function hookAudit(){let f=$("#check");f.onchange=f.onreset=()=>$("#advice").innerHTML="";f.onsubmit=e=>{e.preventDefault();let a=[...f.querySelectorAll("select")].map(el=>el.value);
let [h,p]=[4,5].some(i=>a[i]!=="Yes")?["Hold or decline","Do not proceed until accessibility and safety requirements are verified. Protect required accommodations."]:a[7]==="No"||a[2]==="No"?["Discontinue or decline","No added value or unfavorable local evidence calls for an alternative. Plan the transition with affected students and staff."]:[0,3,6,8].some(i=>a[i]!=="Yes")?["Modify the plan","Resolve the instructional goal, teacher support, resources and review plan before use."]:a.includes("Unknown")||a.includes("No")?["Consider a limited pilot","First confirm eligibility and local approvals. Set a comparison, an independent outcome and a stopping rule. Do not expand yet."]:["Adopt or continue with monitoring","Confirm local approvals. Revisit evidence, cost, access and student work on the review date."];
$("#advice").innerHTML=panel(h,"<p>"+p+"</p>"+a.map((v,i)=>v==="Yes"?"":"<p>"+auditQuestions[i]+" <b>"+v+"</b></p>").join(""));$("#advice").scrollIntoView({block:"center"})}}
const cost=()=>title("Decision tools · Local estimates","Compare cost and reach","Use the same school year and include each expense once. Enter zero for a genuine zero. Figures are your inputs, not published research.")+`<form id="cost"><div class="two">${["Current approach","Proposed approach"].map((t,i)=>panel(t,["Licenses and materials ($)","Staffing and benefits ($)","Training and support ($)","Other annual costs ($)","Students served","Staff time (FTE)"].map((l,n)=>`<label>${l}<input type="number" required min="${n===4?1:0}" step="${n===4?1:"0.01"}" aria-label="${t} ${l}"></label>`).join(""))).join("")}</div><button class="primary">Compare approaches</button> <button type="reset" class="outline">Clear</button></form><div id="totals" role="status"></div>${printBtn}<p class="notice">Lower cost alone does not establish cost-effectiveness. Compare the same independent learning outcome, student population, service quality and access before deciding.</p>${link("#chicago","Read the tutoring example")}`;
function hookCost(){let f=$("#cost");f.oninput=f.onreset=()=>$("#totals").innerHTML="";f.onsubmit=e=>{e.preventDefault();let values=[...f.querySelectorAll("input")].map(el=>+el.value),money=n=>n.toLocaleString("en-US",{style:"currency",currency:"USD"}),opts=[0,6].map(i=>{let v=values.slice(i,i+6),sum=v.slice(0,4).reduce((a,b)=>a+b);return {sum,unit:sum/v[4],reach:v[4],staff:v[5]}});let [a,b]=opts;
$("#totals").innerHTML=`<div class="notice"><h2>Proposed minus current</h2><p>${money(b.unit-a.unit)} per student · ${money(b.sum-a.sum)} total · ${b.reach-a.reach} students · ${+(b.staff-a.staff).toFixed(2)} FTE</p>${opts.map((o,i)=>`<p>${i?"Proposed":"Current"}: ${money(o.sum)} annually, ${money(o.unit)} per student</p>`).join("")}</div>`;$("#totals").scrollIntoView({block:"center"})}}
