// Adds the M9 duration result to the Co-Existence research guide card.
(()=>{
 const card=document.getElementById("genai-review");
 if(!card)return;
 const links=card.querySelector(".source-line");
 const p=document.createElement("p");
 p.innerHTML='Study length mattered. In the seven effects from studies lasting more than three months, the authors found no reliable gain (g = −0.254, 95% CI [−1.003, 0.494]), compared with g = 0.836 for studies up to one month and g = 1.002 for one to three months (Table 4). A short pilot result should be rechecked over a longer period. <a href="#record-M9">Studies longer than three months</a>';
 links?card.insertBefore(p,links):card.append(p);
 if(location.hash==="#record-M9")route();
})();
