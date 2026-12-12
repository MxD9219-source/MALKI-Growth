const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const fmt=t=>{t=Math.floor(t/1000);return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")};
const fx=el=>{if(!el)return;el.classList.remove("tapfx");void el.offsetWidth;el.classList.add("tapfx");setTimeout(()=>el.classList.remove("tapfx"),1200)};
const tw=(el,to,d=1,sep=0)=>{const a=parseFloat(el.textContent.replace(",","."))||0,t0=performance.now();(function f(n){const p=Math.min(1,(n-t0)/800),v=a+(to-a)*p;el.textContent=v.toFixed(d).replace(".",sep?",":".");p<1&&requestAnimationFrame(f)})(t0)};
const Z={d1:[[[1.18,50,50],[1,50,50],[1.25,50,28],[1.1,50,0],[1.15,50,40]],[[1,50,50],[1.2,50,28],[1.15,50,70],[1.18,50,90],[1,50,50]]],
d2:[[[1,50,0],[1.3,50,15],[1.3,50,45],[1.25,50,60],[1,50,50]]],
d3:[[[1.15,50,40],[1.2,50,30],[1.35,50,45],[1.2,50,40],[1.2,50,30],[1.2,50,40]]]};
function demo(root,n,ms,cb){const phs=$$(".ip",root),li=$$(".st li",root),bar=$(".pg",root),pg=$(".pg u",root),tm=$(".tm",root),pp=$(".pp",root),sub=$(".sub",root),total=n*ms;
let t=0,play=true,vis=false,last=-1,prev=performance.now();
const set=k=>{last=k;phs.forEach((p,j)=>{p.dataset.s=k;const c=Z[root.id][j][k],cam=$(".cam",p);cam.style.setProperty("--z",c[0]);cam.style.setProperty("--ox",c[1]+"%");cam.style.setProperty("--oy",c[2]+"%")});li.forEach((x,j)=>x.classList.toggle("on",j===k));if(sub)sub.textContent=li[k].textContent;cb(k)};
(function f(now){const dt=now-prev;prev=now;if(play&&vis)t=(t+dt)%total;const k=Math.floor(t/ms);if(k!==last)set(k);pg.style.width=t/total*100+"%";tm.textContent=fmt(t)+" / "+fmt(total);requestAnimationFrame(f)})(prev);
new IntersectionObserver(e=>{vis=e[0].isIntersecting},{threshold:.25}).observe(root);
pp.onclick=()=>{play=!play;pp.textContent=play?"❚❚":"▶"};$(".rs",root).onclick=()=>{t=0;play=true;pp.textContent="❚❚"};
bar.onclick=e=>{const r=bar.getBoundingClientRect();t=Math.min(.999,(e.clientX-r.left)/r.width)*total};li.forEach((x,j)=>x.onclick=()=>{t=j*ms+1});}
/* 1 Kundenkarte */
demo($("#d1"),5,4000,i=>{const st=i>=2?8:7;$("#dots").innerHTML=Array.from({length:10},(_,k)=>`<i class="${k<st?"f":""}${k===7&&i===2?" pop":""}">${k<st?"★":""}</i>`).join("");
$("#sc").textContent=st;const pts=i>=2?160:140;tw($("#pts"),pts,0);tw($("#today"),i>=2?38:37,0);$("#pb").style.width=pts/200*100+"%";$("#pl").textContent=`Noch ${200-pts} Punkte bis zur nächsten Belohnung.`;
$("#rw").textContent=`Noch ${10-st} Stempel, dann gehört er Ihnen.`;$("#send").textContent=i===3?"✓ Aktion gesendet":"Aktion senden";
if(i===1)setTimeout(()=>fx($("#give")),1800);if(i===3)setTimeout(()=>fx($("#send")),600)});
/* 2 Instagram */
demo($("#d2"),5,4000,i=>{$$("#d2 .blk").forEach(b=>b.classList.toggle("up",+b.dataset.at<=i&&i>0));$("#d2 .toast").classList.toggle("s",i>=3);$("#d2 .gr").classList.toggle("s2",i>=2)});
/* 3 Google */
let tp;demo($("#d3"),6,4200,i=>{$$("#d3 .sn").forEach((s,k)=>s.classList.toggle("on",k===i));clearInterval(tp);const e=$("#typ"),T="Liebe Sarah, herzlichen Dank für Ihre tolle Bewertung! Wir freuen uns auf Ihren nächsten Besuch.";
if(i===3){e.textContent="";let k=0;tp=setInterval(()=>{e.textContent=T.slice(0,++k);if(k>=T.length)clearInterval(tp)},35);setTimeout(()=>fx($("#ans")),3200)}if(i>=4)e.textContent=T;
if(i===1)setTimeout(()=>fx($("#wr")),2200);if(i===2)setTimeout(()=>fx($("#pub")),3300);
$("#avg").textContent=i===5?"4,7":"4,6";$("#cnt").textContent=i===5?131:128;if(i===5){tw($("#avg2"),4.7,1,1)}else $("#avg2").textContent="4,6"});
