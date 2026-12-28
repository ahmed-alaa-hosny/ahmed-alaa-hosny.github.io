/* Deutsch-Weg · generic drill engine (nouns / verbs / job) */
const XKEY='deutschweg.v1';
const XD=window.XDATA||[],CFG=window.XCFG||{},XA=window.XAUDIO||{};
const $x=(s,e=document)=>e.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ar=s=>`<span class="ar" dir="rtl" lang="ar">${esc(s)}</span>`;
const arab=s=>`<div class="arblock" dir="rtl" lang="ar">${s}</div>`;
let S=loadS();
function loadS(){try{const j=JSON.parse(localStorage.getItem(XKEY));if(j&&j.v===1){j.xs=j.xs||{};j.xs[CFG.store]=j.xs[CFG.store]||{r:{}};j.xs[CFG.store].r=j.xs[CFG.store].r||{};return j}}catch(e){}
 return{v:1,xp:0,streak:0,last:'',days:{},items:{},cur:{u:'s0-greet',i:0},set:{dict:false,en:true,snd:true,goal:5},rev:{},best:0,xs:{[CFG.store]:{r:{}}}}}
function saveS(){try{localStorage.setItem(XKEY,JSON.stringify(S))}catch(e){}}
const ST=()=>S.xs[CFG.store]||(S.xs[CFG.store]={r:{}});
/* audio: one sprite, offsets in XA */
const au=new Audio();au.preload='none';window.__xau=au;let auEnd=0;
function playAt(i,txt){
  const o=XA.o?XA.o[i]:null;
  if(o==null||!XA.f){return speak(txt)}
  if(!au.src||au.src.indexOf(XA.f)<0){au.src=XA.f}
  auEnd=o+(XA.d?XA.d[i]:3);
  try{au.currentTime=o}catch(e){}
  au.ontimeupdate=()=>{if(au.currentTime>auEnd-0.05){au.pause();au.ontimeupdate=null}};
  try{
    const p=au.play();
    if(p&&p.catch)p.catch(()=>{try{au.load()}catch(e){}setTimeout(()=>{try{const p2=au.play();if(p2&&p2.catch)p2.catch(()=>speak(txt))}catch(e){speak(txt)}},260)});
  }catch(e){speak(txt)}
}
function speak(t){try{const u=new SpeechSynthesisUtterance(t);u.lang='de-DE';u.rate=.92;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
function stopAu(){try{au.pause()}catch(e){}try{speechSynthesis.cancel()}catch(e){}}
/* views */
let view={k:'list',g:(CFG.groups&&CFG.groups[0].id)||'all',id:null,qi:0,ans:null,score:0,wrong:[]};
function nav(h){location.hash=h}
function hashRoute(){
  const h=(location.hash||'').replace(/^#\/?/,'');
  if(!h){view={k:'list',g:view.g||(CFG.groups&&CFG.groups[0].id)};return}
  const m=h.match(/^([a-z0-9]+)(?:\/(\d+))?$/i);
  if(m){const d=XD.find(x=>x.id.toLowerCase()===m[1].toLowerCase());
    if(d){view={k:'card',g:d.g,id:d.id,qi:0,ans:null,score:0,wrong:[]};return}}
  view={k:'list',g:(CFG.groups&&CFG.groups[0].id)||'all'};
}
function head(){
  const b=CFG.back||{t:'رجوع',href:'./'};
  return `<div class="xtop"><a class="xback" href="${b.href}"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>${esc(b.t)}</a><div style="flex:1"></div><div class="xchip">${esc(CFG.chip||'')}</div></div>`;
}
function gtabs(cur){
  if(!CFG.groups||CFG.groups.length<2)return '';
  return `<div class="gtabs">${CFG.groups.map(g=>{const ds=XD.filter(d=>d.g===g.id),dn=ds.filter(d=>done(d.id)).length;
    return `<button data-g="${g.id}" class="${g.id===cur?'on':''}">${esc(g.t)}<small style="display:block;font-size:10px;font-weight:600;opacity:.72;margin-top:2px">${dn}/${ds.length||'—'}</small></button>`}).join('')}</div>`;
}
const rec=id=>ST().r[id];
const done=id=>{const r=rec(id);return r&&r.n>0};
const pct=id=>{const r=rec(id);return r&&r.t?Math.round(r.c/r.t*100):null};
function listView(){
  const ds=XD.filter(d=>!CFG.groups||CFG.groups.length<2||d.g===view.g);
  const dn=ds.filter(d=>done(d.id)).length;
  const cards=ds.map((d,i)=>{const p=pct(d.id),isDone=done(d.id);
    return `<button class="rcard ${isDone?'done':''}" data-go="${d.id}"><span class="num">${isDone?'✓':(d.g==='drill'?'▶':i+1)}</span><span class="tx"><b>${esc(d.de)}</b><span class="ar" dir="rtl" lang="ar">${esc(d.ar||'')}</span></span><span class="go">${p!=null?p+'%':'›'}</span></button>`}).join('');
  return head()+gtabs(view.g)+`<div class="card" style="margin-bottom:14px"><div style="display:flex;gap:12px;align-items:center"><div class="scorebig">${dn}<span style="font-size:16px;color:var(--mut)">/${ds.length}</span></div><div style="flex:1;min-width:0"><b style="display:block;font-size:15px">${esc(CFG.title)}</b><span style="font-size:13px;color:var(--mut)">${esc(CFG.sub)}</span></div></div><div class="bar"><i style="width:${ds.length?dn/ds.length*100:0}%"></i></div></div>`+`<div class="rlist">${cards}</div>`+`<div class="xfoot">${ar('التقدم بيتحفظ لوحده، ومحمول مع كود النسخ الاحتياطي بتاع التطبيق.')}</div>`;
}
function cardView(){
  const d=XD.find(x=>x.id===view.id);if(!d)return listView();
  const idx=XD.filter(x=>x.g===d.g).indexOf(d)+1;
  const tbl=d.tbl?`<div class="sec"><h2>${ar('الجدول')}</h2><table class="tbl"><tr>${d.tbl.head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr>${d.tbl.rows.map(row=>`<tr>${row.map((c,i)=>`<td class="${i===0?'de':''}">${esc(c)}</td>`).join('')}</tr>`).join('')}</table></div>`:'';
  const ex=(d.ex||[]).map((x,i)=>`<div class="ex"><button class="pl" data-au="${i}" aria-label="play"><svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg></button><div class="tx"><div class="de" dir="ltr">${esc(x.de)}</div><div class="ar" dir="rtl" lang="ar">${esc(x.ar||'')}</div></div></div>`).join('');
  const mis=d.mis?`<div class="sec"><h2>${ar('الغلطة الشائعة')}</h2><div class="mistake"><div class="row"><span class="bad" dir="ltr">${esc(d.mis.bad)}</span><span>→</span><span class="good" dir="ltr">${esc(d.mis.good)}</span></div><div class="ar" dir="rtl" lang="ar">${d.mis.ar}</div></div></div>`:'';
  const r=rec(d.id),n=(d.items||[]).length;
  return head()+`<div class="sec" style="margin-top:0"><div class="xchip" style="display:inline-block">${esc(d.g==='drill'?'مدرب':'قاعدة')} · ${idx}/${XD.filter(x=>x.g===d.g).length}</div></div><h1 class="rule-h">${esc(d.de)}</h1><div class="rule-sub">${ar(d.ar||'')}</div>
  <div class="rulebox">${arab(d.ruleAr||'')}</div>${tbl}
  ${ex?`<div class="sec"><h2>${ar('أمثلة')} · ${ar('دوس ▶ تسمع')}</h2>${ex}</div>`:''}${mis}
  <div class="sec"><button class="btn block" data-drill="1">${r&&r.n?'أعد التمارين · Wiederholen':'ابدأ · Üben'} (${n})</button>${r&&r.t?`<div class="xfoot">${ar('آخر نتيجة: '+(r.c||0)+' من '+(r.t||0))}</div>`:''}</div>`;
}
function fmtQ(t){return esc(t).replace(/___+/g,'<span class="blank">?</span>')}
function drillView(){
  const d=XD.find(x=>x.id===view.id);if(!d)return listView();
  const items=d.items||[];
  if(view.qi>=items.length)return endView(d);
  const q=items[view.qi];
  const p=Math.round(view.qi/items.length*100);
  let body='';
  if(q.t==='fill'){
    body=`<div class="fillrow"><input id="fin" type="text" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="…"><button class="btn" id="fgo">تحقق</button></div>`;
  }else{
    body=`<div class="opts">${q.o.map((o,i)=>`<button class="opt" data-opt="${i}"><span class="k">${'ABCD'[i]}</span><span dir="ltr">${esc(o)}</span></button>`).join('')}</div>`;
  }
  return head()+`<div class="qcard"><div style="display:flex;align-items:center;gap:10px"><div class="qnum">${ar('سؤال')} ${view.qi+1} / ${items.length}</div><div style="flex:1"></div><div class="qnum">${esc(d.de)}</div></div><div class="bar" style="margin:9px 0 4px"><i style="width:${p}%"></i></div>
  <div class="qtext" dir="ltr">${fmtQ(q.q)}</div>${q.h?`<div class="ar" dir="rtl" lang="ar" style="margin:-8px 0 12px;color:var(--mut);font-size:14px">${esc(q.h)}</div>`:''}${body}<div id="fb"></div><div class="qfoot"><button class="btn ghost sm" id="quit">${ar('خروج')}</button><div style="flex:1"></div><button class="btn sm" id="next" style="display:none">${ar('التالي')} ›</button></div></div>`;
}
function endView(d){
  const t=(d.items||[]).length,c=view.score,p=t?Math.round(c/t*100):0;
  const msg=p>=90?'ثابت. الجنس بقى في دمك.':p>=75?'كويس جداً. راجع الغلطات اللي تحت.':p>=50?'نص الطريق. راجع القواعد وشوف الغلطات.':'لسه محتاج جولة كمان. بص على الغلطات والقواعد الأول.';
  const wr=view.wrong.slice(0,40).map(w=>`<div class="missrow"><button class="pl" data-mau="${w.au!=null?w.au:''}" aria-label="play"><svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg></button><span class="de" dir="ltr">${esc(w.de)}</span></div>`).join('');
  return head()+`<div class="qcard" style="text-align:center"><div class="scorebig" style="color:${p>=75?'var(--green)':p>=50?'var(--amber)':'var(--red)'}">${c}/${t}</div><div style="margin:8px 0 4px;font-weight:700">${esc(d.de)}</div><div class="ar" dir="rtl" lang="ar" style="color:var(--mut)">${esc(msg)}</div><div class="bar" style="margin:16px 0"><i style="width:${p}%"></i></div><div style="display:grid;gap:9px"><button class="btn block" data-again="1">${ar('جرب تاني')}</button><button class="btn ghost block" data-back="1">${ar('رجوع')}</button></div></div>`+(wr?`<div class="sec"><h2>${ar('اللي غلطت فيه')} (${view.wrong.length})</h2><div class="card">${wr}</div></div>`:'');
}
function answer(i){
  const d=XD.find(x=>x.id===view.id),q=d.items[view.qi];
  if(view.ans!==null&&view.ans!==undefined)return;
  const ok=Array.isArray(q.a)?q.a.indexOf(i)>=0:i===q.a;
  view.ans=ok;
  const at=Array.isArray(q.a)?q.o[q.a[0]]:q.o[q.a];
  if(ok)view.score++;else view.wrong.push({de:q.q.indexOf('___')>=0?q.q.replace(/___+/,at):q.q+' → '+at,au:q.au});
  [...document.querySelectorAll('.opt')].forEach((b,k)=>{
    if(Array.isArray(q.a)?q.a.indexOf(k)>=0:k===q.a)b.classList.add('ok');
    else if(k===i)b.classList.add('no');
    b.disabled=true});
  if(q.au!=null)playAt(q.au,q.o[q.a]);
  fb(ok,q);
}
function norm(s){return String(s||'').toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[.,!?;:"'’„“]/g,'').replace(/\s+/g,' ').trim()}
function checkFill(){
  const d=XD.find(x=>x.id===view.id),q=d.items[view.qi];
  const inp=$x('#fin');if(!inp||view.ans!==null)return;
  const ok=(q.a||[]).some(a=>norm(a)===norm(inp.value));
  view.ans=ok;
  if(ok)view.score++;else view.wrong.push({de:q.q.indexOf('___')>=0?q.q.replace(/___+/,q.a[0]):q.q+' → '+q.a[0],au:q.au});
  inp.disabled=true;const g=$x('#fgo');if(g)g.disabled=true;
  inp.style.borderColor=ok?'rgba(61,220,151,.6)':'rgba(255,107,122,.6)';
  if(q.au!=null)playAt(q.au,q.o?q.o[q.a[0]]:q.a[0]);
  fb(ok,q);
}
function fb(ok,q){
  try{
  const box=$x('#fb');if(!box)return;
  let right='';
  try{right=q.o?(Array.isArray(q.a)?q.o[q.a[0]]:q.o[q.a]):(Array.isArray(q.a)?String(q.a[0]):String(q.a==null?'':q.a));}catch(e){right=Array.isArray(q.a)?String(q.a[0]):String(q.a)}
  box.innerHTML=`<div class="fb ${ok?'ok':'no'}"><b>${ok?'صح ✓':'غلط ✗'}</b>${ok?'':' — '+ar('الصح')+': <b dir="ltr">'+esc(right)+'</b>'}${q.why?`<span class="why" dir="ltr">${esc(q.why)}</span>`:''}${q.whyAr?`<span class="why ar" dir="rtl" lang="ar">${q.whyAr}</span>`:''}${q.au!=null?`<span class="pl" data-au2="${q.au}">▶ ${ar('اسمع')}</span>`:''}</div>`;
  const n=$x('#next');if(n)n.style.display='inline-flex';
  const pl=box.querySelector('[data-au2]');if(pl)pl.onclick=()=>playAt(q.au,right);
  }catch(e){}
}
function nextQ(){
  const d=XD.find(x=>x.id===view.id);
  view.qi++;view.ans=null;
  if(view.qi>=(d.items||[]).length){
    const prev=rec(d.id)||{n:0,c:0,t:0};
    ST().r[d.id]={n:Math.max(prev.n||0,1),c:view.score,t:(d.items||[]).length,ts:Date.now()};
    saveS();
  }
  render();scrollTo({top:0,behavior:'smooth'});
}
function render(){
  const app=$x('#gapp');
  app.innerHTML=view.k==='list'?listView():view.k==='card'?cardView():drillView();
  wire();
}
function wire(){
  document.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>nav(b.dataset.g));
  document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>nav(b.dataset.go));
  document.querySelectorAll('[data-au]').forEach(b=>b.onclick=()=>{
    const d=XD.find(x=>x.id===view.id),i=+b.dataset.au,x=d.ex[i];
    playAt(x.au,x.de);
    b.style.background='rgba(53,224,194,.3)';setTimeout(()=>b.style.background='',700)});
  document.querySelectorAll('[data-mau]').forEach(b=>b.onclick=()=>{const v=b.dataset.mau;if(v!=='')playAt(+v,'')});
  const dr=$x('[data-drill]');if(dr)dr.onclick=()=>{view.k='drill';view.qi=0;view.ans=null;view.score=0;view.wrong=[];render();scrollTo({top:0})};
  document.querySelectorAll('[data-opt]').forEach(b=>b.onclick=()=>answer(+b.dataset.opt));
  const fgo=$x('#fgo');if(fgo)fgo.onclick=checkFill;
  const fin=$x('#fin');if(fin)fin.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();checkFill()}};
  const nx=$x('#next');if(nx)nx.onclick=nextQ;
  const q=$x('#quit');if(q)q.onclick=()=>{stopAu();nav(view.g)};
  const ag=$x('[data-again]');if(ag)ag.onclick=()=>{view.k='drill';view.qi=0;view.ans=null;view.score=0;view.wrong=[];render();scrollTo({top:0})};
  const bk=$x('[data-back]');if(bk)bk.onclick=()=>nav(view.g);
}
window.addEventListener('hashchange',()=>{stopAu();hashRoute();render()});
document.addEventListener('DOMContentLoaded',()=>{hashRoute();render()});
