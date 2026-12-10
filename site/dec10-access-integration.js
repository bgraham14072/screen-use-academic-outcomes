(()=>{
 const id="michigan-home-internet", url="https://quello.msu.edu/wp-content/uploads/2020/03/Broadband_Gap_Quello_Report_MSU.pdf";
 const original=document.querySelector('#digital-divide a[href="'+url+'"]').closest("p");
 const block=document.createElement("p");original.after(block);
 block.id=id;block.tabIndex=-1;
 block.innerHTML='In predominantly rural Michigan districts, 64% of students without home internet and 17% with fast home internet said they sometimes or often left homework unfinished because they lacked internet access or a computer. These are survey responses, not assignment records. '+out(url,"Quello Center report, Homework Completion")+'.';
 block.insertAdjacentHTML("afterend",'<p>The authors describe the unadjusted grade gap between students with fast access and those with no access or cell-only access as about half a letter grade. After accounting for low-income status (free or reduced-price lunch) and other factors, the overall GPA differences relative to fast access were −0.16 points for no access, −0.26 for cell-only access and −0.08 for slow access. These associations do not establish that changing connectivity would change grades. '+out(url,"Michigan State University research report (not peer-reviewed), Grade Point Average and Appendix D, Table D3")+'.</p>');
 questionCardTargets[id]={view:"wellbeing",selector:"#"+id,index:0};
 document.querySelector('#q8-digital-divide .question-references ul').insertAdjacentHTML("beforeend",'<li><a href="#'+id+'">Michigan: home internet, unfinished homework and grades</a></li>');
 for(const n of [8,9]){const t=document.querySelector('[data-question="'+n+'"] time');t.dateTime="2026-12-10";t.textContent="December 10, 2026";}
 if(location.hash==="#"+id)route();
})();
