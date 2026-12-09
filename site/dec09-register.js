{
 const key="genaiLearning", pdf="https://drive.google.com/file/d/1MlMQ2u7CEeZmTHOFWgMXTJ5Hs7_8eYBQ/view?usp=drive_link";
 const quality="Most comparisons were quasi-experimental. The abstract and section 3.1 report 2,646 participants; section 3.4 reports 2,842. Unique N is unresolved, so no count is used.";
 sources[key]={label:"Gökoğlu & Erdoğdu · 2025",title:"The effects of GenAI on learning performance: A meta-analysis study",url:"https://www.j-ets.net/collection/published-issues/28_3",extra:pdf,type:"Review/meta-analysis · peer-reviewed",scope:"K-12 through graduate education; mostly undergraduate comparisons. Subset and overall results overlap.",quality,context:"Generative-AI-supported instruction compared with control instruction across learning domains and assessment formats."};
 for(const [id,title,k,g,lo,hi,loc,other] of [
 ["M7","Generative AI and learning performance: all comparisons",33,0.689,0.376,1.003,"Table 3, random-effects row","M8"],
 ["M8","Generative AI and learning performance: true experimental subset",8,0.659,-0.045,1.364,"Table 4, research design, true experimental row","M7"]]){
 add(id,key,title,"Learning performance",["General learning"],"Intentional","Generative AI instruction","Mixed ages","Review spans K-12 through graduate education","Intervention","g",g,lo,hi,k+" effects",null,"Unique N: NR; do not sum overlapping estimates.","Multiple settings","Reporting concerns",quality,loc+". The experimental subset interval includes zero. A subgroup interval is not a test of the difference between designs.","Reporting concerns");
 records.at(-1).observed_at="2026-12-09";
 recordAudit[id]=loc+'. <a href="'+pdf+'" target="_blank" rel="noopener">Original tables</a> · <a href="#record-'+other+'">Paired estimate</a> · <a href="#mollick-education">Interpretation and scope</a>.';
 }
}
