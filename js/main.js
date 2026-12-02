// 1. Draw every star: <i class="star" data-color data-points data-rotate data-inner>
document.querySelectorAll('.star').forEach(el=>{
  const n=+el.dataset.points||9, inner=+el.dataset.inner||0.42, rot=+el.dataset.rotate||0;
  const pts=[];
  for(let i=0;i<n*2;i++){
    const a=(Math.PI*i/n)-Math.PI/2+rot*Math.PI/180, r=i%2?49*inner:49;
    pts.push((50+r*Math.cos(a)).toFixed(2)+','+(50+r*Math.sin(a)).toFixed(2));
  }
  el.innerHTML='<svg viewBox="0 0 100 100" aria-hidden="true"><polygon points="'+pts.join(' ')+'" fill="'+el.dataset.color+'" stroke="'+el.dataset.color+'" stroke-width="1.2" stroke-linejoin="round"/></svg>';
});

// 2. Intro: start the folder animation once the hero images are decoded
const hero=document.querySelector('.hero');
if(hero){
  const go=()=>hero.classList.add('is-ready');
  Promise.all([...hero.querySelectorAll('img')].map(i=>i.decode().catch(()=>{}))).then(()=>requestAnimationFrame(go));
  setTimeout(go,2500); // safety net on very slow connections
}

// 3. Scroll reveals (the "js" class is only set when the visitor allows motion)
if(document.documentElement.classList.contains('js')){
  // split the heading into words that rise out of a mask
  document.querySelectorAll('[data-reveal=words]').forEach(h=>{
    const label=h.textContent.replace(/\s+/g,' ').trim(); let i=0;
    const frag=document.createDocumentFragment();
    h.childNodes.forEach(node=>{
      if(node.nodeType===3){
        node.textContent.split(/\s+/).filter(Boolean).forEach(word=>{
          const m=document.createElement('span'); m.className='m'; m.setAttribute('aria-hidden','true');
          const w=document.createElement('span'); w.className='w'; w.style.setProperty('--i',i++); w.textContent=word;
          m.appendChild(w); frag.appendChild(m); frag.appendChild(document.createTextNode(' '));
        });
      } else frag.appendChild(node.cloneNode());   // keeps the <br>
    });
    h.setAttribute('aria-label',label); h.replaceChildren(frag);
  });
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}
  }),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
  document.querySelectorAll('[data-reveal]').forEach(el=>io.observe(el));
}

// 4. Project frames – every piece opens its own full-screen page
const root=document.documentElement;
const frames=[...document.querySelectorAll('dialog')];
const order=['book','character','packaging','type'];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const titleOf=id=>document.querySelector('#'+id+' h3').textContent;
let current=null;

// previous / next links at the bottom of each frame
order.forEach((id,i)=>{
  const d=document.getElementById(id), back=d.querySelector('.back');
  const nav=document.createElement('nav'); nav.className='hop'; nav.setAttribute('aria-label','More projects');
  [[order[(i+order.length-1)%order.length],'⟵ '],[order[(i+1)%order.length],' ⟶']].forEach(([to,arrow],k)=>{
    const b=document.createElement('button'); b.type='button';
    b.textContent=k?titleOf(to)+arrow:arrow+titleOf(to);
    b.addEventListener('click',()=>openFrame(to,null,'replace'));
    nav.appendChild(b);
  });
  back.before(nav);
});

function openFrame(id,origin,mode='push'){
  const d=document.getElementById(id); if(!d) return;
  if(current&&current!==d) current.close();
  current=d; root.style.overflow='hidden';
  d.showModal(); d.scrollTop=0;
  if(mode==='push') history.pushState({frame:id},'','#'+id);
  else if(mode==='replace') history.replaceState({frame:id},'','#'+id);
  if(!reduce&&d.animate){
    const r=origin||{x:innerWidth/2,y:innerHeight/2};
    d.animate({clipPath:['circle(0px at '+r.x+'px '+r.y+'px)','circle('+Math.hypot(innerWidth,innerHeight)+'px at '+r.x+'px '+r.y+'px)']},
      {duration:650,easing:'cubic-bezier(.2,.7,.2,1)'});
  }
}
function hideFrame(){
  const d=current; if(!d) return; current=null;
  const done=()=>{d.close();};
  if(!reduce&&d.animate){
    d.animate({opacity:[1,0],scale:[1,.98]},{duration:260,easing:'ease-in'}).finished.then(done,done);
  } else done();
}
function closeFrame(){
  if(history.state&&history.state.frame) history.back(); else hideFrame();
}
window.addEventListener('popstate',()=>{
  const id=location.hash.slice(1);
  if(order.includes(id)) openFrame(id,null,'none'); else hideFrame();
});

document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>{
  const r=b.getBoundingClientRect();
  openFrame(b.dataset.open,{x:r.left+r.width/2,y:r.top+r.height/2});
}));
frames.forEach(d=>{
  d.querySelector('.back').addEventListener('click',closeFrame);
  d.querySelector('.x').addEventListener('click',closeFrame);
  d.addEventListener('cancel',e=>{e.preventDefault();closeFrame();});   // Esc key
  d.addEventListener('close',()=>{if(!document.querySelector('dialog[open]')){root.style.overflow='';}d.scrollTop=0;});
});
// opened straight from a link like index.html#type
if(order.includes(location.hash.slice(1))) openFrame(location.hash.slice(1),null,'replace');
