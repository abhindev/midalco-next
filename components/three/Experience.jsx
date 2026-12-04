'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import { WA_NUMBER, IMAGES, SYSTEM_IMAGES } from '../../lib/config';

// Runs the page behaviour once on the client. All listeners, GSAP tweens and
// ScrollTriggers created here are torn down on unmount (and StrictMode remount).
export default function Experience() {
  useEffect(() => {
    const ac = new AbortController();
    const add = window.addEventListener;
    window.addEventListener = function (t, f, o) {
      const opt = typeof o === 'object' ? o : { capture: !!o };
      return add.call(window, t, f, { ...opt, signal: ac.signal });
    };
    let R;
    const ctx = gsap.context(() => {

/* ===== CONFIG — replace placeholders ===== */
const P=[
{id:'T-62',t:'Multi-track sliding',c:['sliding'],cat:'Sliding system',d:'Sliding panels run along parallel tracks, making this useful where a swinging sash would take up room.',cf:'2, 2.5 and 3-track options, monorail, multi-panel doors and selected mesh configurations.',v:'slide'},
{id:'P-60',t:'Sliding system',c:['sliding','doors'],cat:'Sliding system',d:'2-track, 2.5-track with mesh, 3-track and four-panel door configurations.',cf:'2-track, 2.5-track with mesh, 3-track and four-panel door configurations.',v:'slide'},
{id:'T-60',t:'Casement system',c:['casement','doors'],cat:'Casement system',d:'Double-sash windows, inward and outward doors, slide-and-fold and louver configurations.',cf:'Double-sash windows, inward and outward doors, slide-and-fold and louver configurations.',v:'case'},
{id:'P-55',t:'Sliding and casement',c:['sliding','casement'],cat:'Sliding and casement',d:'Mesh-compatible slider and double-sash casement configurations.',cf:'Mesh-compatible slider and double-sash casement configurations.',v:'case'},
{id:'P-39',t:'Compact casement',c:['casement','compact'],cat:'Compact casement',d:'Top-hung window and fixed-louver configurations.',cf:'Top-hung window and fixed-louver configurations.',v:'top'}];
const FAQ=[['Which profile series should I choose?','It depends on the opening size, layout and required operation. Final selection follows site measurement and catalogue confirmation.'],
['Can I get an estimate before a site visit?','Share a few photos, your location and a short description of the project. MIDALCO can help identify what to discuss during a site visit.'],
['Are mosquito mesh options available?','The catalogue lists mesh in the 2.5-track P-60, mesh-compatible P-55 and selected T-62 configurations. Availability is confirmed per project.'],
['Can you install windows across Kerala?','Service is based in Wayanad and confirmed service areas. Share your project location to check.'],
['Can you repair an existing uPVC window?','Send details through the enquiry form and MIDALCO will confirm what can be done.'],
['What affects the quotation?','The selected profile series, opening sizes and number of openings, layout and required operation.']];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
gsap.registerPlugin(ScrollTrigger);
for(const k in IMAGES)$$('[data-k="'+k+'"]').forEach(e=>{e.style.backgroundImage='url('+IMAGES[k]+')';e.classList.add('has')});
/* nav */
const nav=$('#nav'),menu=$('#menu'),bg=$('#bg');
addEventListener('scroll',()=>nav.classList.toggle('s',scrollY>40),{passive:true});
bg.onclick=()=>{const o=menu.classList.toggle('o');bg.setAttribute('aria-expanded',o);bg.textContent=o?'CLOSE':'MENU';document.body.style.overflow=o?'hidden':''};
$$('#menu a').forEach(a=>a.onclick=()=>bg.click());
$$('section[id]').forEach(s=>ScrollTrigger.create({trigger:s,start:'top 50%',end:'bottom 50%',onToggle:e=>e.isActive&&$$('.links a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')=='#'+s.id))}));
/* split headlines */
$$('[data-split]').forEach(h=>{const w=h.textContent.split(' ');h.innerHTML=w.map(x=>'<span class="ln"><span>'+x+'</span></span>').join(' ');
 if(!RM)gsap.from(h.querySelectorAll('.ln>span'),{yPercent:110,duration:1,ease:'power4.out',stagger:.06,scrollTrigger:{trigger:h,start:'top 88%'}})});
if(!RM){$$('.rv').forEach(e=>{gsap.fromTo(e,{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',duration:1.2,ease:'power3.inOut',scrollTrigger:{trigger:e,start:'top 85%'}});
 gsap.fromTo(e,{backgroundPositionY:'30%'},{backgroundPositionY:'70%',ease:'none',scrollTrigger:{trigger:e,scrub:true}})});
 gsap.fromTo('#finbg',{yPercent:-8},{yPercent:8,ease:'none',scrollTrigger:{trigger:'.fin',scrub:true}});
 $$('.four>div').forEach((d,i)=>gsap.from(d,{y:40,opacity:0,duration:.9,delay:i*.08,ease:'power3.out',scrollTrigger:{trigger:d,start:'top 90%'}}));
 $$('.row').forEach(r=>gsap.from(r,{opacity:0,y:20,duration:.7,scrollTrigger:{trigger:r,start:'top 92%'}}))}
/* rows */
$('#rows').innerHTML=P.slice().sort((a,b)=>['T-62','T-60','P-60','P-55','P-39'].indexOf(a.id)-['T-62','T-60','P-60','P-55','P-39'].indexOf(b.id)).map(p=>`<div class="row"><b>${p.id}</b><div><div class="mono">${p.cat}</div></div><div class="c">${p.cf}</div><a href="#contact" data-enq="${p.id}">Enquire ↗</a></div>`).join('');
$$('[data-enq]').forEach(a=>a.onclick=()=>{$('[name=prod]').value='Profile systems';$('[name=d]').value='Enquiry about '+a.dataset.enq+'. '+$('[name=d]').value.replace(/^Enquiry about [^.]*\. /,'')});
/* timeline */
gsap.to('#pg',{scaleY:1,ease:'none',scrollTrigger:{trigger:'#tl',start:'top 70%',end:'bottom 60%',scrub:true}});
$$('.st').forEach(s=>ScrollTrigger.create({trigger:s,start:'top 65%',onEnter:()=>s.classList.add('on'),onLeaveBack:()=>s.classList.remove('on')}));
/* FAQ */
$('#faq').innerHTML=FAQ.map((f,i)=>`<h3><button class="q" aria-expanded="false" aria-controls="a${i}">${f[0]}<i>+</i></button></h3><div class="a" id="a${i}" role="region"><p>${f[1]}</p></div>`).join('');
$$('.q').forEach(b=>b.onclick=()=>{const open=b.getAttribute('aria-expanded')=='true';
 $$('.q').forEach(o=>{if(o!==b&&o.getAttribute('aria-expanded')=='true'){o.setAttribute('aria-expanded','false');gsap.to('#'+o.getAttribute('aria-controls'),{height:0,duration:.45,ease:'power3.inOut'})}});
 b.setAttribute('aria-expanded',!open);gsap.to('#'+b.getAttribute('aria-controls'),{height:open?0:'auto',duration:.5,ease:'power3.inOut',onComplete:()=>ScrollTrigger.refresh()})});
/* product showcase */
const TABS=[['all','All systems'],['sliding','Sliding'],['casement','Casement'],['doors','Doors'],['compact','Compact']];let cat='all',cur=P[0],busy=false;
const svg=v=>{const f='<rect x="20" y="20" width="360" height="260" fill="none" stroke="#111" stroke-width="10"/>';let b='';
 if(v=='slide')b='<rect x="30" y="30" width="170" height="240" fill="#1226ff14" stroke="#111" stroke-width="4"/><rect x="200" y="30" width="170" height="240" fill="#1226ff14" stroke="#111" stroke-width="4"/><path d="M250 150h80m-12-12 12 12-12 12" stroke="#1226ff" stroke-width="3" fill="none"/>';
 else if(v=='case')b='<path d="M30 30h170v240H30z M200 30h170v240H200z" fill="#1226ff14" stroke="#111" stroke-width="4"/><path d="M30 30l170 120L30 270M370 30 200 150l170 120" stroke="#1226ff" stroke-width="2" fill="none" stroke-dasharray="6 5"/>';
 else b='<rect x="30" y="30" width="340" height="150" fill="#1226ff14" stroke="#111" stroke-width="4"/><path d="M30 190h340M30 215h340M30 240h340M30 265h340" stroke="#111" stroke-width="3"/><path d="M110 180 200 120l90 60" stroke="#1226ff" stroke-width="2" fill="none" stroke-dasharray="6 5"/>';
 return `<svg viewBox="0 0 400 300" role="img" aria-label="Representative configuration diagram">${f}${b}</svg><small>REPRESENTATIVE DIAGRAM · NOT CATALOGUE IMAGERY</small>`};
const list=()=>cat=='all'?P:P.filter(p=>p.c.includes(cat));
function tabs(){$('#tabs').innerHTML=TABS.map(t=>`<button class="tab${t[0]==cat?' on':''}" role="tab" data-c="${t[0]}">${t[1]}</button>`).join('');
 $$('.tab').forEach(b=>b.onclick=()=>{cat=b.dataset.c;tabs();const l=list();pills();if(!l.includes(cur))pick(l[0])})}
function pills(){$('#pl').innerHTML=list().map(p=>`<button class="${p==cur?'on':''}" data-i="${p.id}">${p.id}</button>`).join('');$$('#pl button').forEach(b=>b.onclick=()=>pick(P.find(p=>p.id==b.dataset.i)))}
function draw(){const img=SYSTEM_IMAGES[cur.id];$('#vis').innerHTML=img?`<img src="${img}" alt="${cur.id} — ${cur.t}" />`:svg(cur.v);$('#pi').innerHTML=`<span class="mono">${cur.cat}</span><h3>${cur.id} — ${cur.t}</h3><p>${cur.d}</p><a class="btn" href="#contact" data-enq="${cur.id}">Enquire about ${cur.id} ↗</a>`;
 $$('#pi [data-enq]').forEach(a=>a.onclick=()=>{$('[name=prod]').value='Profile systems';$('[name=d]').value='Enquiry about '+a.dataset.enq+'.'})}
function pick(p){if(p==cur&&!busy){pills();return}cur=p;pills();const els=['#vis','#pi'];
 if(RM){draw();return}busy=true;gsap.to(els,{opacity:0,x:-30,duration:.3,ease:'power2.in',onComplete:()=>{draw();gsap.fromTo(els,{opacity:0,x:30},{opacity:1,x:0,duration:.6,ease:'power3.out',onComplete:()=>busy=false})}})}
tabs();pills();draw();
/* form */
$('#f').onsubmit=e=>{e.preventDefault();const f=e.target;let ok=true;
 [['name',v=>v.trim().length>1,'Please enter your name'],['phone',v=>/^[+\d][\d\s-]{7,}$/.test(v.trim()),'Enter a valid phone number'],['loc',v=>v.trim().length>1,'Please enter the project location']].forEach(([n,t,m])=>{const el=f[n],er=el.parentNode.querySelector('.err');const g=t(el.value);er.textContent=g?'':m;el.setAttribute('aria-invalid',!g);if(!g)ok=false});
 if(!ok)return;const t=`Hello MIDALCO, I’d like to enquire.\nName: ${f.name.value}\nPhone: ${f.phone.value}\nLocation: ${f.loc.value}\nInterest: ${f.prod.value}\nOpenings: ${f.n.value||'Not sure'}\nDetails: ${f.d.value||'—'}`;
 if(!WA_NUMBER)$('#fn').textContent='WhatsApp number not configured yet — opening WhatsApp so you can choose the contact. (Set WA_NUMBER in the page config.)';
 open('https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent(t),'_blank','noopener')};
/* ===== 3D ===== */
(function(){const cv=$('#gl');try{R=new THREE.WebGLRenderer({canvas:cv,antialias:innerWidth>820,alpha:true})}catch(e){cv.style.display='none';return}
 const mob=innerWidth<820;R.setPixelRatio(Math.min(devicePixelRatio,mob?1.5:2));
 const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(32,1,.1,60);
 S.add(new THREE.HemisphereLight(0xffffff,0xbfb8a8,.9));const dl=new THREE.DirectionalLight(0xffffff,1.1);dl.position.set(4,6,6);S.add(dl);const rl=new THREE.DirectionalLight(0xaab4ff,.5);rl.position.set(-6,2,-3);S.add(rl);
 const mF=new THREE.MeshStandardMaterial({color:0xf2f2ee,roughness:.45,metalness:.05}),mD=new THREE.MeshStandardMaterial({color:0x2a2c2f,roughness:.6}),
 mG=new THREE.MeshStandardMaterial({color:0x9fb8d0,roughness:.05,metalness:.8,transparent:true,opacity:.28,side:THREE.DoubleSide});
 const bx=(w,h,d,m,x,y,z)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z||0);return o};
 const frame=(w,h,t,d,m)=>{const g=new THREE.Group();g.add(bx(w,t,d,m,0,h/2-t/2),bx(w,t,d,m,0,-h/2+t/2),bx(t,h-2*t,d,m,-w/2+t/2,0),bx(t,h-2*t,d,m,w/2-t/2,0));return g};
 const W=new THREE.Group();S.add(W);W.scale.setScalar(mob?.62:1);
 const outer=frame(4.2,3.2,.22,.4,mF),track=new THREE.Group();track.add(bx(3.8,.07,.3,mD,0,-1.34),bx(3.8,.05,.06,mD,0,-1.3,.07),bx(3.8,.05,.06,mD,0,-1.3,-.07));
 const sash=()=>{const g=new THREE.Group(),fr=frame(2,2.76,.1,.1,mF),gl=new THREE.Mesh(new THREE.PlaneGeometry(1.8,2.56),mG);g.add(fr);g.add(gl);g.userData={gl,fr};return g};
 const sL=sash(),sR=sash(),pL=new THREE.Group(),pR=new THREE.Group();pL.add(sL);pR.add(sR);sL.position.x=.97;sR.position.x=-.97;W.add(outer,track,pL,pR);
 const cvs=document.createElement('canvas');cvs.width=cvs.height=128;const x=cvs.getContext('2d');x.strokeStyle='#333';x.lineWidth=1;for(let i=0;i<128;i+=4){x.moveTo(i,0);x.lineTo(i,128);x.moveTo(0,i);x.lineTo(128,i)}x.stroke();
 const tx=new THREE.CanvasTexture(cvs);tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(10,14);
 const mesh=new THREE.Mesh(new THREE.PlaneGeometry(1.8,2.56),new THREE.MeshBasicMaterial({map:tx,transparent:true,opacity:0,alphaMap:tx,side:THREE.DoubleSide}));W.add(mesh);
 const sh=new THREE.Mesh(new THREE.CircleGeometry(2.6,32),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.1}));sh.rotation.x=-Math.PI/2;sh.position.y=-1.9;sh.scale.set(1,.35,1);S.add(sh);
 const st={p:0,mx:0};const E=gsap.parseEase('power2.inOut'),seg=(p,a,b)=>E(Math.min(1,Math.max(0,(p-a)/(b-a))));
 function upd(){const p=st.p,e=seg(p,.2,.4)-seg(p,.5,.6),sl=seg(p,.55,.7)-seg(p,.7,.74),cs=seg(p,.74,.82)-seg(p,.88,.94);
  C.position.set(0,.2,THREE.MathUtils.lerp(mob?15:11,mob?10.5:7.6,seg(p,0,.2))+e*1.4);C.lookAt(0,0,0);
  W.rotation.y=-.5+seg(p,0,.2)*.8-e*.9+seg(p,.9,1)*.1+st.mx*.15;W.rotation.x=-.05+e*.12;
  outer.position.z=-1.5*e;track.position.set(0,-1.2*e,-.6*e);
  sL.position.z=.06+.5*e;sR.position.z=-.06+.9*e;sL.userData.gl.position.z=.9*e;sR.userData.gl.position.z=1.5*e;
  pL.position.x=-1.95;pR.position.x=1.95-sl*1.0;pL.rotation.y=-cs*1.25;pR.rotation.y=cs*1.25;pL.position.z=0;pR.position.z=0;
  mesh.position.set(.95,0,-.5-1.2*e);mesh.material.opacity=e*.55;
  document.querySelectorAll('.cap,.call').forEach(c=>{const[a,b]=c.dataset.r.split(',');c.classList.toggle('on',p>=+a&&p<+b)});
  R.render(S,C)}
 function size(){R.setSize(innerWidth,innerHeight,false);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix();upd()}
 addEventListener('resize',size);size();
 if(RM){st.p=.3;upd();return}
 /* hero sits left on desktop; shift object right */
 const shift=()=>{C.setViewOffset(innerWidth,innerHeight,mob?0:-innerWidth*.16,mob?-innerHeight*.12:0,innerWidth,innerHeight)};shift();addEventListener('resize',shift);
 ScrollTrigger.create({trigger:'#story',start:'top top',end:'bottom bottom',scrub:.8,onUpdate:s=>{st.p=s.progress;upd()}});
 gsap.to(st,{p:0,duration:0});
 addEventListener('pointermove',e=>{st.mx=e.clientX/innerWidth-.5;upd()},{passive:true});
 /* canvas only visible around hero/story */
 ScrollTrigger.create({trigger:'#story',start:'bottom top',onEnter:()=>cv.style.visibility='hidden',onLeaveBack:()=>cv.style.visibility='visible'});
 gsap.from(W.position,{y:-.6,duration:2,ease:'power3.out',onUpdate:upd});
})();

    });
    window.addEventListener = add;
    return () => {
      ac.abort();
      ctx.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
      if (R) R.dispose();
      document.body.style.overflow = '';
    };
  }, []);
  return null;
}
