const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const words=["B.Tech IT Student","Embedded Systems Enthusiast","Arduino Tinkerer","Future Software Developer"];
let w=0,c=0,del=false;
(function type(){const t=words[w];$("#typed").textContent=t.slice(0,c);
 if(!del&&c<t.length)c++;else if(del&&c>0)c--;
 else{if(!del){del=true;return setTimeout(type,1200)}del=false;w=(w+1)%words.length}
 setTimeout(type,del?40:90)})();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;
 e.target.classList.add("show");
 e.target.querySelectorAll("[data-w]").forEach(i=>i.style.width=i.dataset.w+"%");
 e.target.querySelectorAll("[data-count]").forEach(b=>{if(b.done)return;b.done=1;
  const end=+b.dataset.count,d=+(b.dataset.dec||0);let s=null;
  const step=t=>{s=s||t;const p=Math.min((t-s)/1500,1);b.textContent=(end*p).toFixed(d);if(p<1)requestAnimationFrame(step)};
  requestAnimationFrame(step)});
}),{threshold:.2});
$$(".reveal").forEach(e=>io.observe(e));
addEventListener("scroll",()=>{
 const h=document.documentElement;$("#progress").style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+"%";
 let cur="";$$("section").forEach(s=>{if(scrollY>=s.offsetTop-200)cur=s.id});
 $$("#links a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+cur));
});
$("#menu").onclick=()=>$("#links").classList.toggle("open");
$$("#links a").forEach(a=>a.onclick=()=>$("#links").classList.remove("open"));
$$(".tilt").forEach(el=>{
 el.addEventListener("mousemove",e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  el.style.transform=`perspective(700px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-4px)`});
 el.addEventListener("mouseleave",()=>el.style.transform="")});
const cv=$("#bg"),x=cv.getContext("2d");let P=[];
function size(){cv.width=innerWidth;cv.height=innerHeight;P=Array.from({length:Math.min(80,innerWidth/14)},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5}))}
size();addEventListener("resize",size);
(function draw(){x.clearRect(0,0,cv.width,cv.height);
 P.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>cv.width)p.vx*=-1;if(p.y<0||p.y>cv.height)p.vy*=-1;
  x.fillStyle="rgba(201,169,92,.7)";x.beginPath();x.arc(p.x,p.y,2,0,7);x.fill();
  for(let j=i+1;j<P.length;j++){const q=P[j],d=Math.hypot(p.x-q.x,p.y-q.y);
   if(d<120){x.strokeStyle=`rgba(88,166,255,${.25*(1-d/120)})`;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}});
 requestAnimationFrame(draw)})();

document.body.classList.add("loading");
(function(){const box=$(".intro-name");
 "GURUNATHAN S".split("").forEach((ch,i)=>{const s=document.createElement("span");s.className="l";s.textContent=ch===" "?"\u00a0":ch;s.style.animationDelay=(2.9+i*.07)+"s";box.appendChild(s)});
 let fin=false;const end=()=>{if(fin)return;fin=true;$("#intro").classList.add("done");document.body.classList.remove("loading");document.body.classList.add("ready")};
 setTimeout(end,5600);$("#skip").onclick=end})();
const cur=$("#cursor");
addEventListener("mousemove",e=>{cur.style.left=e.clientX+"px";cur.style.top=e.clientY+"px";
 document.documentElement.style.setProperty("--mx",e.clientX+"px");document.documentElement.style.setProperty("--my",e.clientY+"px");
 const nm=$(".name");if(nm&&scrollY<innerHeight){const x=(e.clientX/innerWidth-.5),y=(e.clientY/innerHeight-.5);
  nm.style.transform=`rotateY(${x*14}deg) rotateX(${-y*14}deg)`;
  $$(".orb").forEach((o,i)=>o.style.translate=`${x*(i?-60:60)}px ${y*(i?-60:60)}px`)}});
$$("a,button,.card").forEach(el=>{el.addEventListener("mouseenter",()=>cur.classList.add("big"));el.addEventListener("mouseleave",()=>cur.classList.remove("big"))});
$$(".magnetic").forEach(el=>{el.addEventListener("mousemove",e=>{const r=el.getBoundingClientRect();
 el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.3}px,${(e.clientY-r.top-r.height/2)*.4}px)`});
 el.addEventListener("mouseleave",()=>el.style.transform="")});
$$(".card").forEach(el=>el.addEventListener("mousemove",e=>{const r=el.getBoundingClientRect();
 el.style.setProperty("--cx",e.clientX-r.left+"px");el.style.setProperty("--cy",e.clientY-r.top+"px")}));
$$(".stats,.grid,.chips,.timeline,.bars").forEach(g=>{g.classList.add("stagger");[...g.children].forEach((c,i)=>c.style.transitionDelay=i*.12+"s");
 if(g.classList.contains("chips"))[...g.children].forEach((c,i)=>c.style.animationDelay=i*.12+"s")});
addEventListener("scroll",()=>{const h=$(".hero");if(scrollY<innerHeight){h.style.setProperty("--s",scrollY);
 $(".name").parentElement.style.opacity=1-scrollY/(innerHeight*.9)}});

$$(".lead").forEach(p=>{p.innerHTML=p.textContent.trim().split(/\s+/).map(w=>`<span class="w">${w}</span>`).join(" ")});
$$("section h2").forEach(h=>{const t=h.textContent;h.innerHTML=[...t].map(c=>c===" "?" ":`<span class="char">${c}</span>`).join("")});
function textScroll(){$$(".lead").forEach(p=>{const r=p.getBoundingClientRect(),prog=Math.min(1,Math.max(0,(innerHeight*.85-r.top)/(r.height+innerHeight*.3)));
 const ws=p.querySelectorAll(".w");ws.forEach((w,i)=>w.classList.toggle("on",i/ws.length<prog))});
 $$("section").forEach(s=>{const r=s.getBoundingClientRect();s.style.setProperty("--py",(-r.top*.12)+"px")});
 const bw=$(".bigword");if(bw&&scrollY<innerHeight)bw.style.translate=`0 ${scrollY*.25}px`}
addEventListener("scroll",textScroll);textScroll();
