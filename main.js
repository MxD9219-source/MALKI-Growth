const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const S=window.MG_SERVICES||[];
$$("#yr").forEach(e=>e.textContent=new Date().getFullYear());
const cur=location.pathname.split("/").pop()||"index.html";$$("#lk a").forEach(a=>{if(a.getAttribute("href")===cur)a.classList.add("a")});
addEventListener("load",()=>setTimeout(()=>$("#load")&&$("#load").classList.add("h"),sessionStorage.mg?250:1400));try{sessionStorage.mg=1}catch(e){}
const bg=$("#bg"),lk=$("#lk");const setMenu=o=>{lk.classList.toggle("o",o);bg.setAttribute("aria-expanded",o);bg.setAttribute("aria-label",o?"Menü schließen":"Menü öffnen")};bg.onclick=()=>setMenu(!lk.classList.contains("o"));lk.addEventListener("click",e=>{if(e.target.closest("a"))setMenu(false)});addEventListener("keydown",e=>{if(e.key==="Escape")setMenu(false)});
addEventListener("scroll",()=>{const h=document.documentElement,y=scrollY;$("#bar").style.width=y/(h.scrollHeight-innerHeight)*100+"%";$("#hd").classList.toggle("s",y>40);$("#top").classList.toggle("v",y>700)},{passive:true});
$("#top").onclick=()=>scrollTo({top:0});
addEventListener("pointermove",e=>{$("#glow").style.left=e.clientX+"px";$("#glow").style.top=e.clientY+"px"});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add("in");const n=e.target.querySelector("[data-n]");if(n){let t=+n.dataset.n,c=0;const id=setInterval(()=>{n.textContent=++c;if(c>=t)clearInterval(id)},t>5?110:350)}io.unobserve(e.target)}),{threshold:.12});
$$(".rv").forEach((el,i)=>{el.style.transitionDelay=(i%3)*.1+"s";io.observe(el)});
$$(".card").forEach(c=>{c.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;c.style.setProperty("--x",x+"px");c.style.setProperty("--y",y+"px");if(matchMedia("(hover:hover)").matches)c.style.transform=`perspective(800px) rotateX(${(y/r.height-.5)*-6}deg) rotateY(${(x/r.width-.5)*6}deg)`});c.addEventListener("pointerleave",()=>c.style.transform="")});
if($("#mq"))$("#mq").innerHTML=(S.map(s=>`<span>${s[1]}</span><i>◆</i>`).join("")).repeat(2);
if($("#tabs")){$("#tabs").onclick=e=>{const b=e.target.closest(".tab");if(!b)return;$$(".tab,.panel").forEach(x=>x.classList.remove("on"));b.classList.add("on");$$(".panel")[b.dataset.i].classList.add("on")};
const h=location.hash.replace("#","").toUpperCase(),i=S.findIndex(s=>s[0]===h);if(i>0)$$(".tab")[i].click()}
if($("#cv")){const cv=$("#cv"),cx=cv.getContext("2d");let W,H,P=[],m={x:-999,y:-999};
function rs(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;P=Array.from({length:Math.min(90,W/14)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.8+.5}))}
addEventListener("resize",rs);rs();cv.parentElement.addEventListener("pointermove",e=>{m={x:e.clientX,y:e.clientY}});
(function f(){cx.clearRect(0,0,W,H);P.forEach((a,i)=>{a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1;const dx=a.x-m.x,dy=a.y-m.y,d=Math.hypot(dx,dy);if(d<120){a.x+=dx/d*1.2;a.y+=dy/d*1.2}
cx.fillStyle="rgba(212,175,55,.8)";cx.beginPath();cx.arc(a.x,a.y,a.r,0,7);cx.fill();
for(let j=i+1;j<P.length;j++){const b=P[j],q=Math.hypot(a.x-b.x,a.y-b.y);if(q<130){cx.strokeStyle=`rgba(212,175,55,${.16*(1-q/130)})`;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}});requestAnimationFrame(f)})()}
const fm=$("#fm");if(fm){const p=new URLSearchParams(location.search);
$("#sl").innerHTML='<option>Leistungsbereich wählen</option>'+S.map(s=>`<option>${s[0]} – ${s[1]}</option>`).join("");
if(p.get("paket"))$("#sp").value=p.get("paket");const l=S.findIndex(s=>s[0]===(p.get("leistung")||"").toUpperCase());if(l>=0)$("#sl").selectedIndex=l+1;
const txt=()=>[...new FormData(fm)].filter(([k])=>!k.startsWith("_")).map(([k,v])=>k+": "+v).join("\n");
$("#mailb").onclick=()=>location.href="mailto:mxd9219@icloud.com?subject="+encodeURIComponent("Neue Anfrage über MALKI Growth")+"&body="+encodeURIComponent(txt());
$("#cpb").onclick=async()=>{try{await navigator.clipboard.writeText(txt());$("#msg").textContent="Text kopiert."}catch(e){$("#msg").textContent="Kopieren nicht möglich."}};
fm.onsubmit=async e=>{e.preventDefault();if(!fm.checkValidity()){$("#msg").textContent="Bitte alle Pflichtfelder ausfüllen und der Datenverarbeitung zustimmen.";return}
if(fm._honey.value)return;$("#msg").textContent="Wird gesendet …";
try{const r=await fetch(fm.action.replace("formsubmit.co/","formsubmit.co/ajax/"),{method:"POST",headers:{Accept:"application/json"},body:new FormData(fm)});if(!r.ok)throw 0;fm.reset();$("#msg").textContent="Vielen Dank! Ihre Anfrage ist eingegangen, wir melden uns bald."}catch(x){$("#msg").textContent="Senden fehlgeschlagen – bitte nutzen Sie E-Mail-App, Kopieren oder rufen Sie uns an."}}}

// WhatsApp-Button mit bestätigter Nummer, auf allen Seiten
const wa=document.createElement("a");wa.className="wa";wa.href="https://wa.me/491637860292?text="+encodeURIComponent("Guten Tag, ich interessiere mich für eine kostenlose Erstberatung bei MALKI Growth.");wa.target="_blank";wa.rel="noopener";wa.setAttribute("aria-label","MALKI Growth per WhatsApp kontaktieren: +49 163 7860292");wa.textContent="WhatsApp";document.body.appendChild(wa);
