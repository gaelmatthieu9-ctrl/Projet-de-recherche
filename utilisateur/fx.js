(()=>{
const calme=matchMedia("(prefers-reduced-motion:reduce)").matches,q=s=>document.querySelectorAll(s);
addEventListener("pageshow",()=>document.body.classList.remove("sort"));
if(calme)return;
document.addEventListener("click",e=>{
 const b=e.target.closest(".btn");
 if(b){const r=b.getBoundingClientRect(),o=document.createElement("span");o.className="onde";o.style.left=e.clientX-r.left+"px";o.style.top=e.clientY-r.top+"px";b.append(o);setTimeout(()=>o.remove(),600)}
 const a=e.target.closest("a[href]");
 if(!a||e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||a.target||a.getAttribute("href")[0]=="#")return;
 e.preventDefault();document.body.classList.add("sort");setTimeout(()=>location.href=a.href,220)
});
document.addEventListener("invalid",e=>{const c=e.target.closest("label");c.classList.remove("secoue");void c.offsetWidth;c.classList.add("secoue")},true);
if("IntersectionObserver" in window){
 const io=new IntersectionObserver(l=>l.filter(x=>x.isIntersecting).forEach((x,i)=>{const t=x.target;setTimeout(()=>{t.classList.add("vu");t.classList.remove("rv")},i*110);io.unobserve(t)}),{threshold:.1});
 q(".box,.hero,main h2.titre,.note,.steps li").forEach(el=>{el.classList.add("rv");io.observe(el)})
}
const prog=document.createElement("div");prog.id="prog";document.body.append(prog);
const h=document.querySelector(".hero");if(h)h.insertAdjacentHTML("beforeend","<i></i><i></i><i></i>");
let mx=0,my=0;
const para=()=>{prog.style.scale=(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+" 1";q(".hero i").forEach((c,i)=>c.style.transform=`translate(${mx*(i+1)*25}px,${my*(i+1)*25+scrollY*(i+1)*.25}px)`)};
addEventListener("scroll",para,{passive:true});para();
if(matchMedia("(pointer:fine)").matches){
 addEventListener("mousemove",e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;para()});
 q(".grid .box").forEach(c=>{c.onmousemove=e=>{const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;c.style.setProperty("--x",x+"px");c.style.setProperty("--y",y+"px");c.style.transform=`perspective(700px) rotateX(${(.5-y/r.height)*7}deg) rotateY(${(x/r.width-.5)*7}deg)`};c.onmouseleave=()=>c.style.transform=""});
 q(".btn:not(.full)").forEach(b=>{b.onmousemove=e=>{const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.15}px ${(e.clientY-r.top-r.height/2)*.3}px`};b.onmouseleave=()=>b.style.translate=""})
}
q("#k h1").forEach(n=>{const fin=+n.textContent,t0=performance.now();const pas=t=>{const p=Math.min(1,(t-t0)/900);n.textContent=Math.round(fin*p);if(p<1)requestAnimationFrame(pas)};requestAnimationFrame(pas)})
})();
