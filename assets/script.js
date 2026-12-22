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
