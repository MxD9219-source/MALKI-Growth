const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
function demo(root,n,ms,cb){let i=-1,on=false,t;const li=$$(".st li",root),pg=$(".pg u",root),ph=$("[data-s]",root);
const go=k=>{i=k%n;ph.dataset.s=i;li.forEach((x,j)=>x.classList.toggle("on",j===i));pg&&(pg.style.width=(i+1)/n*100+"%");cb&&cb(i)};
const run=()=>{clearInterval(t);t=setInterval(()=>on&&go(i+1),ms)};
new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on&&i<0)go(0)},{threshold:.3}).observe(root);run();
$$("[data-a]",root).forEach(b=>b.onclick=()=>{if(b.dataset.a==="r"){go(0);run()}else{on=!on;b.textContent=on?"Pause":"Weiter"}});
li.forEach((x,j)=>x.onclick=()=>{go(j);run()})}
/* Kundenkarte */
(()=>{let st=7,pt=140,today=37;const d=$("#dots"),r=()=>{d.innerHTML=Array.from({length:10},(_,k)=>`<i class="${k<st?"f":""}">${k<st?"★":""}</i>`).join("");$("#sc").textContent=st;$("#left").textContent=Math.max(0,10-st);$("#pts").textContent=pt;$("#pb").style.width=pt/200*100+"%";$("#pl").textContent=pt<200?`Noch ${200-pt} Punkte bis zur nächsten Belohnung.`:"Belohnung erreicht!";$("#today").textContent=today;$("#rw").textContent=st>=10?"Gratis-Kaffee wartet auf Sie!":`Noch ${10-st} Stempel, dann gehört er Ihnen.`};
const give=()=>{if(st>=10){st=0;pt=0}else{st++;pt+=20;today++}r()};$("#give").onclick=()=>{give();clearInterval(a)};
$("#send").onclick=()=>{$("#ntf").classList.add("s");setTimeout(()=>$("#ntf").classList.remove("s"),3500)};r();
const a=setInterval(()=>{if(innerHeight>$("#give").getBoundingClientRect().top&&$("#give").getBoundingClientRect().bottom>0)give()},3200)})();
/* Instagram */
demo($("#d2"),5,4000,i=>{const at={0:0,1:1,2:2,3:3,4:4};$$("#d2 .blk").forEach(b=>b.classList.toggle("up",+b.dataset.at<=i&&i>0));$("#d2 .toast").classList.toggle("s",i===3||i===4);$("#d2 .gr").classList.toggle("s2",i>=2);$("#d2 .bd").style.opacity=i===4?1:0});
/* Google */
let tp;demo($("#d3"),6,4200,i=>{$$("#d3 .sn").forEach((s,k)=>s.classList.toggle("on",k===i));clearInterval(tp);const e=$("#typ"),T="Liebe Sarah, herzlichen Dank für Ihre tolle Bewertung! Wir freuen uns auf Ihren nächsten Besuch.";
if(i===3){e.textContent="";let k=0;tp=setInterval(()=>{e.textContent=T.slice(0,++k);if(k>=T.length)clearInterval(tp)},35)}if(i>=4)e.textContent=T;
if(i===5){let c=4.6,x=128;const z=setInterval(()=>{c=Math.min(4.7,c+.02);$("#avg").textContent=c.toFixed(1).replace(".",",");if(c>=4.7)clearInterval(z)},120);$("#cnt").textContent=131}else{$("#avg").textContent="4,6";$("#cnt").textContent=128}});
