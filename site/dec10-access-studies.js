{
 const wood=sources.woodReadAloud;
 const lee="https://www.tandfonline.com/doi/full/10.1080/09588221.2020.1774612";
 const studies=[
 {id:"study-read-aloud-access",view:"explorer",verified:"10 December 2026",label:wood.label,category:"Peer-reviewed meta-analysis",title:"Does reading aloud help students with reading disabilities understand a text?",authors:"Sarah G. Wood, Jerad H. Moxley, Elizabeth L. Tighe and Richard K. Wagner",venue:"Journal of Learning Disabilities (2018)",url:wood.url,full:wood.url,register:"M10",
 finding:"Across 22 studies, reading comprehension favored text-to-speech and related read-aloud supports on average (Hedges’ g = 0.35, 95% CI [0.14, 0.56]). The review included both accommodations for accessing text and interventions intended to improve independent reading.",
 design:"Random-effects meta-analysis. The authors write d̄ but define the measure as Hedges’ g, a bias-corrected standardized mean difference.",population:wood.scope,context:"Some students listened to synthesized speech; other studies used recorded speech or a human reader.",funder:"Eunice Kennedy Shriver National Institute of Child Health and Human Development.",
 limits:"The results depend on the comparison. Between-group studies favored read-aloud support (g = 0.61, 95% CI [0.39, 0.83]); within-person studies were inconclusive (g = 0.15, 95% CI [−0.13, 0.43]). The overall estimate is neither a software-only effect nor an estimate of faster unaided reading growth. We do not convert it to weeks.",locator:"Effect-size calculation; Results; Discussion (study-design moderator); Table 1"},
 {id:"study-english-learner-literacy",view:"explorer",verified:"10 December 2026",label:"Lee et al. · 2022 (online 2020)",category:"Peer-reviewed meta-analysis",title:"How did English learners fare in literacy lessons that integrated technology?",authors:"Sungyoon Lee, Li-Jen Kuo, Zhihong Xu and Xueyan Hu",venue:"Computer Assisted Language Learning (2022)",url:lee,full:lee,
 finding:"Across 36 articles with 42 independent samples and 4,354 K-12 English learners, technology-integrated classroom instruction produced a positive average literacy effect (ES = 0.47) compared with traditional instruction without technology.",design:"Meta-analysis of classroom literacy comparisons.",population:"English learners in kindergarten through high school.",context:"The comparisons concern instruction, not general screen exposure. Results varied by learning context and the literacy outcome assessed.",
 limits:"The publisher’s abstract gives ES without naming the estimator or printing the pooled 95% confidence interval. Estimator and 95% CI: NR in the accessible abstract. We keep this estimate out of the numerical register rather than treating it as d or g. It does not show that every tool benefits every English learner.",locator:"Publisher abstract and disclosure statement"}
 ];
 for(const c of studies){
 addedStudies.push(c);questionEvidence[c.id]=[c.id,c.label+" · "+c.category];questionCardTargets[c.id]={view:c.view,selector:"#"+c.id,index:0};
 }
 const q8=essentialQuestions.find(q=>q.n===8),q9=essentialQuestions.find(q=>q.n===9);
 q8.shows+=" In the Michigan survey, students without home internet were more likely to say they left homework unfinished because they lacked internet or a computer. Their lower average grades were an association, not proof that broadband raises grades.";
 q9.short="Read-aloud support can help students with reading disabilities understand a text, and English learners benefited on average when teachers integrated technology into literacy instruction. Neither finding tells us which support a particular student needs or how quickly that student will learn to read independently.";
 q9.shows+=" Wood and colleagues found a comprehension benefit across read-aloud studies, although the result was uncertain in studies comparing the same learners across conditions. Lee and colleagues found better literacy outcomes on average for English learners receiving technology-integrated instruction than for those receiving traditional instruction without technology.";
 q9.refs.push(...studies.map(s=>s.id));
}
