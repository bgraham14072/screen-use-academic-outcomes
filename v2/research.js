const NY="https://www.nysed.gov/accountability/evidence-based-interventions";
db.questions[0].short="Yes, when the activity gives students practice at the right level and useful feedback. Some math programs have helped, while other programs made little or no difference. Ask what the student will learn and how a teacher will check it.";
db.questions[12].short="Try the activity on a small scale and compare it with what you would otherwise teach. Check what students can do on a different task, not just what they finish in the app. Change course if learning stalls or the activity crowds out something more valuable.";
const additions=[
["chicago","Can tutoring reach more students with the same staff?","Bhatt et al. · NBER","Working paper, not peer-reviewed","Math · Cost and staffing","Both","Benefit","Students in Chicago and New York City alternated between a tutor and computer practice. The authors report approximately 30% lower costs per pupil and 50% fewer tutors needed for the same enrollment. Math gains were nearly as large as in an earlier tutoring study.","Compare the staff time needed to serve the same students. Keep trained tutors in the plan.","The randomized trial did not directly compare the two tutoring models. The cost and staffing comparison is with earlier work, not a promise of local savings or proof of equal outcomes.","https://www.nber.org/system/files/working_papers/w32510/w32510.pdf","Abstract and discussion · High school mathematics"],
["florit","When does paper help a beginning reader?","Florit et al.","Peer-reviewed study","Literacy · Digital text","Students","Mixed","First graders did better on main ideas and literal questions on screen. Children who had more trouble reading words did better on inference questions in print. There was no clear format preference.","Ask a child to explain what the author implies, not just recall a detail. Offer print when making inferences is difficult.","These results concern specific linear texts and tasks, not every book or reader.","https://onlinelibrary.wiley.com/doi/10.1111/jcal.12754","Abstract, results and conclusions"],
["pistre","Does chatbot practice help children learn letter sounds?","Pistre et al.","Peer-reviewed classroom experiment","Literacy · AI · Kindergarten","Both","Mixed","Children improved with both approaches. Among children starting with weaker skills, awareness of speech sounds improved more with chatbot practice. Most direct comparisons did not clearly favor the chatbot. Processing speed showed no AI advantage.","Try a short practice activity alongside teacher instruction. Listen to the child apply the skill without prompts.","The same pupils tried both approaches. A gain during one condition alone does not prove it worked better than the other. This was not a test of teacher-generated differentiated texts.","https://link.springer.com/article/10.1007/s11145-026-10764-x","Abstract and results"],
["tracking","Can eye movements flag reading difficulties?","Berns-Conner, Dieker & Roberts","Peer-reviewed study","Literacy · Disability · AI screening","Teachers","Mixed","Eye movement patterns differed between elementary students with and without reading disabilities. Researchers analyzed existing eye-tracking output, not the accuracy of the AI model itself.","Use a flag to prompt closer assessment. Ask a specialist to check the child’s reading before changing instruction.","Group differences do not establish diagnostic accuracy or show that changing instruction after a flag improves reading.","https://www.frontiersin.org/journals/education/articles/10.3389/feduc.2026.1790777/full","Abstract, methods and limitations"],
["voice","What can voice practice add to oral reading?","Elmaadaway et al.","Peer-reviewed study","Literacy · AI · Multilingual","Students","Benefit","The researchers report improved oral reading fluency and comprehension in a fourth-grade English voice chatbot study using pretests, posttests and interviews.","Listen to a fresh passage without assistance and check accuracy and meaning separately.","This classroom comparison is not evidence for every voice assistant or for lasting independent progress.","https://onlinelibrary.wiley.com/doi/10.1111/jcal.70019","Publisher abstract and funding statement"],
["shared","Should a reading chatbot offer choices or more direction?","Yuan et al.","Peer-reviewed randomized study","Literacy · AI · Shared reading","Students","Mixed","In Chinese kindergartens, typical readers had better language outcomes with more choice. Readers who struggled did better with more direction during shared book reading.","Adjust prompts to the child. Notice when an open question helps and when a clearer cue is needed.","This comparison of interaction styles is not a general finding that a chatbot beats a teacher.","https://www.tandfonline.com/doi/full/10.1080/09500782.2025.2501081","Abstract and disclosure"],
["wagner","How can a teacher adapt a reading passage?","Wagner","Peer-reviewed journal · Practice article","Literacy · AI · Differentiation","Teachers","Context","The author draws on teacher experience to describe using AI to create differentiated reading materials for children.","Check every generated passage for accuracy, decodability and respectful language. Keep the intended skill constant.","These are teaching suggestions, not a trial of achievement gains or evidence of time saved.","https://doi.org/10.1002/trtr.2361","Publisher abstract"],
["larson","What do children do with an electronic book?","Larson","Peer-reviewed case study","Literacy · Classroom experiences","Students","Context","The case study describes how second graders interacted with text and responded to a story using digital reading features.","Ask the child to show a note or a highlighted line and explain why it mattered.","Observations of individual readers do not establish an average comprehension advantage.","https://doi.org/10.1598/rt.64.1.2","Publisher abstract"],
["story","What role does a teacher play in AI storytelling?","Azzopardi","Journal article · Qualitative case study","Literacy · AI · Classroom experiences","Teachers","Context","Classroom observations and educator interviews in a Maltese kindergarten explored how a teacher blended AI with traditional storytelling.","Plan when to pause for children to retell, predict and talk to each other.","The case describes classroom practice. It does not isolate an effect on achievement.","https://doi.org/10.62695/WSRI5131","Abstract, classroom context and methods"],
["dyslexia","What makes assistive tools worth using over time?","Dyslexic students’ experiences · Swedish follow-up","Peer-reviewed qualitative study","Disability · Literacy · Classroom experiences","Students","Context","Students described sustained value in audiobooks and mixed experiences with speech-to-text. Classroom support, feelings about using a tool and personal strategies shaped continued use.","Ask students privately which tools they choose, where they feel comfortable using them and what gets in the way.","Interviews illuminate experience, not the average size of a learning effect.","https://www.tandfonline.com/doi/full/10.1080/17483107.2022.2161647","Abstract, results and conclusions"],
["languages","How can children tell a story in another language?","Critical Connections · Modern Languages Open","Peer-reviewed case study","Multilingual · Literacy · Classroom experiences","Both","Context","Children in an English primary school created a German digital story for a festival. The case describes how children used the new language creatively with teacher support.","Invite learners to rehearse a story aloud in a familiar language before recording it in another.","This is language learning in one setting, not an estimate for all English learners.","https://modernlanguagesopen.org/articles/10.3828/mlo.v0i0.348","Abstract and case description"],
["rand","What barriers do teachers see outside school?","Tosh et al. · RAND","Research organization report","Equity · Access","Teachers","Context","Teachers reported that lack of reliable home internet or devices can limit use of digital materials, particularly in schools serving more students from low-income families.","Provide an in-school opportunity or an equivalent offline option before assigning online work.","Teacher reports are not a direct test of the effects of restricting school devices.","https://www.rand.org/content/dam/rand/pubs/research_reports/RR2500/RR2575z17/RAND_RR2575z17.pdf","Figure 5 and implications"],
["unicef","Who can use the materials we choose?","UNICEF","Intergovernmental guidance","Equity · Disability · Access","Both","Context","UNICEF highlights accessible digital learning, connectivity and infrastructure as distinct inclusion priorities.","Check whether students can navigate, hear and understand the material, not just whether they can log in.","Guidance, not an intervention evaluation.","https://www.unicef.org/digitaleducation/equityandinclusion","Accessible Digital Learning"],
["delpit","Which skills are we assuming children already know?","Lisa Delpit · The Silenced Dialogue","Scholarly essay · Harvard Educational Review","Equity · Digital literacy","Teachers","Context","Delpit argues that schools should make the often unwritten rules of participation explicit. We apply that idea to digital literacy.","Demonstrate how to trace a claim to its source, check authorship and recognize when to seek help. Give students time to practice at school.","This is our application of an educational argument. Delpit did not test school screen restrictions.","https://people.wou.edu/~girodm/library/delpit.pdf","The culture of power"]
,["writing","Who makes the decisions in a story written with AI?","LaMear & von Gillern","Peer-reviewed journal · Classroom study","Literacy · AI · Classroom experiences","Both","Context","Elementary students used AI for brainstorming, feedback and illustrations. Researchers examined student writing, interviews and classroom materials and described both advantages and drawbacks.","Ask students to point to a suggestion they rejected, one they revised and a sentence they wrote independently.","The classroom project does not establish that AI caused better independent writing.","https://doi.org/10.1002/trtr.70014","Publisher abstract and conflict statement"]
].map(([id,title,label,category,topic,role,result,finding,meaning,limits,url,locator])=>({id,title,label,category,topic,role,result,finding,meaning,limits,url,locator}));
const notes=[
"Check phone use and discipline separately. Less phone use does not automatically mean better grades.",
"More practice time did not deliver proportionally greater gains. Protect time for other instruction.",
"Choose a specific mathematical task rather than ranking software by category averages.",
"Compare a tutor with the teaching it would actually replace.",
"Ask whether a student can participate more independently, even if test scores are not the target.",
"Country trends cannot tell a teacher what a particular lesson did.",
"Look at what a student does online and how they are doing, not total time alone.",
"Target practice to current skills and keep the instructor support in view.",
"Small, uncertain averages warrant a comparison against current teaching.",
"Use homework feedback to plan the next lesson. Check results on a separate assessment.",
"Do not assume that buying a software package will raise scores.",
"Check both the immediate and later assessments before drawing a conclusion.",
"Look at null results alongside the exceptions before renewing a product.",
"Ask whether improvement carries over to tests not written for the program.",
"Allow for implementation time, but specify when the program must show progress.",
"Identify what students actually do differently before adding a device.",
"Ask what else changed in these schools before attributing progress to a tool.",
"Do not promise the same outcome across subjects or districts.",
"Check what the activity replaces and ask students to explain their thinking.",
"Watch how students use the tool during a lesson. Observation alone cannot demonstrate a gain.",
"Adding practice is different from replacing small-group teaching.",
"A benefit over whole-class instruction does not imply an advantage over individual tutoring.",
"Check unaided work after practice. A completed answer can mask lost learning.",
"Do not generalize short university physics lessons to children learning to read.",
"Separate access to the platform from actual conversations with the chatbot.",
"The AI assisted a human tutor. This was not an automated replacement.",
"Separate changes in phone use from small changes in academic growth.",
"Providing a device alone did not establish a learning benefit.",
"Plan a change in teaching, not just a change in equipment.",
"Look at the randomized studies as well as the full review.",
"Distinguish access to the text from growth in independent reading.",
"Check the specific literacy goal and the students’ language needs."
];
const resultList="Mixed Mixed Benefit Mixed Context Context Mixed Benefit Mixed Benefit Benefit Unclear Mixed Mixed Benefit Mixed Mixed Benefit Mixed Context Context Mixed Mixed Caution Benefit Mixed Benefit Mixed Unclear Context Benefit Benefit Benefit".split(" ");
const narratives=db.studies.map((s,i)=>({...s,meaning:notes[i],role:[20,26].includes(i)?"Teachers":[3,9,10,12,16,17,18,19,21,29].includes(i)?"Both":"Students",result:resultList[i],topic:["Phones","Math","Math","AI","Disability","Wellbeing","Wellbeing","Math","Math","Math","Math","Literacy · Math","Math","Literacy · Math","Tutoring","Math","Instruction","Instruction","Instruction","Instruction","AI · Classroom experiences","Math","Tutoring","AI · Math","AI · Physics","AI · Math","AI · Tutoring","Phones","Access","Equity","Math","Disability · Literacy","Multilingual · Literacy"][i]}));
const rowNotes={
D1:"Mobile lessons showed a benefit across combined subjects. Check the stricter comparison in D2.",D2:"After higher-risk studies were removed, the interval included no difference.",L1:"The review found a modest average advantage for literacy teaching with technology.",L2:"Look at word reading separately from comprehension. The interval is not reported.",L3:"This estimate concerns understanding a text, not decoding. Its interval is unavailable.",N1:"The elementary subgroup favored technology in this language-learning setting.",N2:"Integrated instruction looked promising, but programs differed in more than just technology.",N3:"Extra digital activities did not show a clear advantage.",N4:"The randomized studies did not establish a clear advantage.",S1:"A positive math result is not a recommendation for more screen time.",S2:"Games built to teach numeracy are distinct from recreational games.",S3:"A touchscreen was part of the lesson. It need not be the reason for the gain.",S4:"Judge what the added visual information helps a student understand.",R1:"On average, readers understood comparable text better on paper. Check the task and reader.",M1:notes[2],M2:notes[9],M3:"Supplemental practice helped in this trial.",M4:"Replacing a lesson did not show a clear advantage.",M5:notes[22],M6:"The comparison did not establish that software outperformed a human tutor.",M7:"The broad average favored AI. Read the randomized and longer studies too.",M8:"The experimental subset did not establish a clear advantage.",M9:"The longer studies leave both benefit and harm possible.",M10:notes[31],T1:"The original scale needs separate interpretation. This record relies on a secondary account.",G1:"Reporting concerns limit what schools can infer about STEM games."};
const rows=db.records.map(r=>{
const s=db.sources[r.source],association=r.design==="Association",context=/^(J[1-6]|S[567]|P[2567])$/.test(r.id);
const uncertain=r.low!=null&&r.low<=0&&r.high>=0;
return {...r,id:"record-"+r.id,key:r.id,category:db.types[r.source],label:s.label,url:s.url,contextOnly:context,role:"Students",topic:r.subjects.join(" · ")+(r.id==="M10"?" · Disability":"")+(/^N/.test(r.id)?" · Multilingual":""),result:association?"Context":uncertain?"Unclear":r.id==="R1"?"Caution":r.low==null?"Context":"Benefit",meaning:rowNotes[r.id]||(uncertain?"The reported interval includes no difference.":"The measured outcome was "+(r.value<0?"lower":"higher")+" in this comparison. This association cannot show what caused the difference."),finding:r.note,limits:r.qualityNote,locator:r.ageLabel+" · "+r.k};
});
const early=db.early.map(s=>({...s,id:"reading-"+s.id,role:"Both",result:"Mixed",topic:"Literacy · Digital text",category:"Peer-reviewed "+(s.design==="synthesis"?"meta-analysis":"study"),meaning:s.application,locator:s.comparison}));
const archiveMeaning=[
"Check what access and adult support a student would lose before changing the rules.",
"Ask about bedtime interruptions rather than treating every screen activity alike.",
"Attention problems may precede as well as follow heavier media use.",
"An average association may not describe an individual student.",
"Separate social media risks from a teacher-guided lesson.",
"Plan movement breaks and check what sitting time replaces.",
"Uncertainty about memory is not proof of lasting harm.",
"Teacher support is a project goal, not a demonstrated reading gain.",
"An automated flag still needs professional review and follow-up.",
"Read agency recommendations as policy positions, not trials.",
"Separate a local rule from evidence about its results.",
"Check time pressure and task before choosing paper or a screen.",
"Consider what kind of text students are reading.",
"Ask students to summarize ideas rather than transcribe everything.",
"Later results do not support a universal handwriting rule.",
"Compare how students review notes as well as how they take them.",
"Brain activity does not by itself show achievement gains.",
"Check the experimental and longer-duration findings alongside the average.",
"Consider the teacher support alongside the AI component.",
"Human tutoring findings are not standalone evidence for software.",
"Giving everyone a login need not give everyone the same opportunity.",
"Self-reports do not establish that using AI causes a decline in thinking."
];
const related=db.entries.map((s,i)=>({...s,meaning:archiveMeaning[i],topic:i===0||i===20?"Equity":i<=6?"Wellbeing":i<=8?"AI · Literacy":i<=10?"Policy":i<=12?"Literacy · Digital text":i<=16?"Handwriting":i===21?"AI":"Tutoring · AI",result:"Context",role:[7,8].includes(i)?"Teachers":[0,9,10,18].includes(i)?"Both":"Students"}));
const items=[...additions,...narratives,...early,...rows,...related];
related.find(s=>s.id==="human-tutoring").topic="Tutoring";
related.find(s=>s.id==="genai-review").topic="AI";
narratives[25].role="Teachers";
narratives[26].role="Students";
narratives[19].role="Both";
rows.find(s=>s.key==="R1").topic="Reading · Digital text";
const earlyIDs="pistre shared story wagner study-outhwaite M3 M4 reading-takacs reading-segal reading-munzer reading-furenes research-aire".split(" ");
const elementary="florit tracking voice larson writing languages study-cristia-peru-olpc study-bettinger".split(" ");
const secondary="chicago study-allcott study-assistments-maine study-assistments-nc study-cognitive-tutor study-bastani-guardrails study-oreopoulos-khanmigo".split(" ");
for(let s of items){
const id=s.key||s.id;
s.level=earlyIDs.includes(id)?"Early years":elementary.includes(id)||s.age==="Primary"?"Elementary":secondary.includes(id)||s.age==="Adolescent"?"Secondary":["study-kestin-harvard","notes-original","notes-replication"].includes(id)?"College":"Mixed or unspecified";
s.kind=/^wellbeing-(attention|sleep)$/.test(id)||s.design==="Association"||["rand","mooc-equity","cognitive-offloading","tracking","study-vuorre"].includes(id)?"Observational":s.topic.includes("Classroom experiences")?"Qualitative or case study":/meta-analysis/i.test([s.design,s.category,s.label].join(" "))||s.key&&!["M2","M3","M4","T1"].includes(id)&&s.design==="Intervention"||["notes-synthesis","paper-clinton","paper-delgado"].includes(id)?"Meta-analysis":["study-bettinger","study-mindspark","study-assistments-maine","study-federal2007","study-assistments-nc","study-federal2009","study-cognitive-tutor","study-outhwaite","study-bastani-guardrails","study-kestin-harvard","study-oreopoulos-khanmigo","study-tutor-copilot","study-cristia-peru-olpc","chicago","shared","M2","M3","M4"].includes(id)?"Randomized trial":"Other research or guidance";
if(["study-allcott","study-rand2015","study-rand2017","study-cepr-phones-2026"].includes(id))s.kind="Quasi-experimental";
s.rating=/concern|mixed primary/i.test(s.quality||"")?"Concerns noted":s.kind==="Observational"?"Observational, unrated":"Not formally rated";
}
const extraRefs={1:["chicago"],8:["rand","delpit","unicef"],9:["dyslexia","languages","shared","florit"],10:["wagner","pistre","voice","story","larson"],11:["tracking"],12:["pistre","shared"],13:["chicago","rand"]};
db.questions[9].short="Teachers can use AI to draft different versions of a passage, then check the wording and reading demands. A kindergarten chatbot study found benefits for some skills, but that is a different question from whether teacher-created adaptations improve independent reading.";
db.questions[9].certainty="limited";
db.questions[9].shows="Wagner offers teaching suggestions rather than a test of reading gains. In the Pistre study, kindergarten children improved with and without chatbot support. The advantage for awareness of speech sounds among initially lower-performing children did not extend to every skill. "+db.questions[9].shows;
db.questions[10].shows="Berns-Conner and colleagues found differences in eye movements between groups. They did not validate the underlying AI or test whether acting on its alerts improved reading. "+db.questions[10].shows;
extraRefs[12].push("writing");
db.questions[10].short="A flag can prompt a closer look. Differences in eye movements do not establish an accurate diagnosis or prove that a child will read better. A teacher still needs to confirm the difficulty, choose instruction and check progress.";
db.questions[11].short="We still need to know whether early gains last and transfer to new tasks without the tool. A pilot should compare against current teaching, protect privacy and check who benefits or struggles.";
