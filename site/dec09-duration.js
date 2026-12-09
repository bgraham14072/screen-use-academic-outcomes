// M9 added 9 December 2026 at Brian Graham's request: duration subgroup from the same meta-analysis as M7 and M8.
{
 const key="genaiLearning", pdf=sources[key].extra, doi="https://doi.org/10.30191/ETS.202507_28(3).TP04";
 add("M9",key,"Generative AI and learning performance: studies longer than three months","Learning performance",["General learning"],"Intentional","Generative AI instruction","Mixed ages","Review spans K-12 through graduate education","Intervention","g",-0.254,-1.003,0.494,"7 effects",null,"Unique N: NR; subset of M7; do not sum overlapping estimates.","Multiple settings","Reporting concerns",sources[key].quality,"Table 4, p. 272, duration subgroup, more than three months row. Studies of 0 to 1 month: g = 0.836, 95% CI [0.316, 1.357]; 1 to 3 months: g = 1.002, 95% CI [0.540, 1.464]; difference across duration groups QB = 8.133, df = 2, p = .017. The longest studies show no reliable gain; this pattern fits a novelty or short-study effect but does not test one. Only seven effects.","Reporting concerns");
 records.at(-1).observed_at="2026-12-09";
 recordAudit.M9='Table 4, p. 272, duration subgroup. <a href="'+doi+'" target="_blank" rel="noopener">Original article</a> · <a href="#record-M7">Overall estimate</a> · <a href="#record-M8">Experimental subset</a> · <a href="#mollick-education">Interpretation and scope</a>.';
 recordAudit.M7+=' · <a href="#record-M9">Studies longer than three months</a>';
 if(typeof questionEvidence!=="undefined")questionEvidence.M9=["record-M9","M9 · Gökoğlu & Erdoğdu · Generative AI studies longer than three months"];
}
