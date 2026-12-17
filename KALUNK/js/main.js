(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],K="kalunk_bag";
const inr=n=>"₹"+n.toLocaleString("en-IN");
const get=()=>{try{return JSON.parse(localStorage.getItem(K))||[]}catch(e){return window._b||[]}};
const set=b=>{window._b=b;try{localStorage.setItem(K,JSON.stringify(b))}catch(e){}};
const root=document.body.dataset.root||"";
// header
const hd=$(".hd"),sc=()=>hd.classList.toggle("solid",scrollY>40||!document.body.hasAttribute("data-hero"));sc();addEventListener("scroll",sc,{passive:true});
$(".burger").onclick=()=>{const o=document.body.classList.toggle("menu-open");$(".burger").setAttribute("aria-expanded",o)};
// drawer
const dr=document.createElement("aside");dr.className="dr";dr.setAttribute("aria-label","Bag");dr.innerHTML='<div class="t"><span class="label">Your bag</span><button id="x">Close</button></div><ul></ul><div class="tot"><span>Total</span><strong></strong></div><a class="btn solid" href="'+root+'checkout.html">Checkout</a>';
const sh=document.createElement("div");sh.className="sh";document.body.append(sh,dr);
const open=v=>{dr.classList.toggle("on",v);sh.classList.toggle("on",v)};sh.onclick=$("#x",dr).onclick=()=>open(false);
addEventListener("keydown",e=>{if(e.key==="Escape")open(false)});$$("[data-bag]").forEach(b=>b.onclick=()=>open(true));
function draw(){const b=get(),ul=$("ul",dr);$$("[data-count]").forEach(c=>c.textContent=b.length);
ul.innerHTML=b.length?"":'<li class="e">Your bag is empty.</li>';
b.forEach((it,i)=>{const li=document.createElement("li");li.innerHTML='<img alt="" src="'+root+it.img+'"><div>'+it.name+'<br><small>Size '+it.size+' · '+inr(it.price)+'</small></div>';
const r=document.createElement("button");r.textContent="Remove";r.onclick=()=>{b.splice(i,1);set(b);draw()};li.append(r);ul.append(li)});
$("strong",dr).textContent=inr(b.reduce((s,x)=>s+x.price,0))}draw();
// product
let size=null;$$(".sizes button").forEach(b=>b.onclick=()=>{size=b.textContent;$$(".sizes button").forEach(c=>c.setAttribute("aria-pressed",c===b));$("#msg").textContent=""});
const add=$("[data-add]");if(add)add.onclick=()=>{if(!size){$("#msg").textContent="Choose a size first.";return}const b=get();b.push({name:add.dataset.name,price:+add.dataset.price,img:add.dataset.img,size});set(b);draw();open(true)};
// forms (preview only)
$$("form[data-demo]").forEach(f=>f.onsubmit=e=>{e.preventDefault();const m=$(".fm",f.parentNode)||f.nextElementSibling;m.textContent=f.dataset.demo;f.reset()});
// checkout page summary
const cs=$("#cs");if(cs){const b=get();cs.innerHTML=b.length?b.map(x=>'<p>'+x.name+' · Size '+x.size+' · '+inr(x.price)+'</p>').join("")+'<p style="margin-top:1rem"><strong>Total '+inr(b.reduce((s,x)=>s+x.price,0))+'</strong></p>':'<p>Your bag is empty.</p>'}
// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});$$("[data-r]").forEach(e=>io.observe(e));
})();
