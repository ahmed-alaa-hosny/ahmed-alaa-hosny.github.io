/* Deutsch-Weg · Grammatik engine */
const GKEY='deutschweg.v1';
const GD=(window.GDATA||[]).slice();
const GAUD=window.GAUDIO||{};
const LVL=['A1','A2','B1','B2'];
const $g=(s,e=document)=>e.querySelector(s);
const gesc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ar=s=>`<span class="ar" dir="rtl" lang="ar">${gesc(s)}</span>`;
const arab=s=>`<div class="arblock" dir="rtl" lang="ar">${s}</div>`;
let S=loadS();
function loadS(){try{const j=JSON.parse(localStorage.getItem(GKEY));if(j&&j.v===1){j.gr=j.gr&&j.gr.r?j.gr:{r:{},last:''};return j}}catch(e){}return{v:1,xp:0,streak:0,last:'',days:{},items:{},cur:{u:'s0-greet',i:0},set:{dict:false,en:true,snd:true,goal:5},rev:{},best:0,gr:{r:{},last:''}}}
function saveS(){try{localStorage.setItem(GKEY,JSON.stringify(S))}catch(e){}}
/* per-level example audio index */
const AUIDX={};LVL.forEach(L=>{const out=[];GD.filter(r=>r.lv===L).forEach(r=>(r.ex||[]).forEach(x=>out.push(x)));AUIDX[L]=out});
const au=new Audio();au.preload='none';window.__gau=au;let auTimer=null,auEnd=0,auOn=false;
function playEx(lv,i,txt){
  const g=GAUD[lv];
  if(!g||!g.f||g.o[i]==null){return speak(txt)}
  const base=g.f;
  if(!au.src||au.src.indexOf(base)<0){au.src=base}
  auEnd=g.o[i]+(g.d[i]||3);
  try{au.currentTime=g.o[i]}catch(e){}
  au.ontimeupdate=()=>{if(au.currentTime>auEnd-0.04){au.pause();au.ontimeupdate=null}};
  const p=au.play();if(p&&p.catch)p.catch(()=>{try{au.load()}catch(e){}setTimeout(()=>{const p2=au.play();if(p2&&p2.catch)p2.catch(()=>speak(txt))},260)});
}
function speak(t){try{const u=new SpeechSynthesisUtterance(t);u.lang='de-DE';u.rate=.92;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
function stopAu(){try{au.pause()}catch(e){}try{speechSynthesis.cancel()}catch(e){}}
/* routing */
let view={k:'list',lv:'A1',id:null,qi:0,ans:null,score:0,done:0};
function hashRoute(){
  const h=(location.hash||'').replace(/^#\/?/,'');
  if(!h){view={k:'list',lv:view.lv||'A1'};return}
  const m=h.match(/^([a-z]\d-\d\d)(?:\/(\d+))?$/i);
  if(m){const r=GD.find(x=>x.id===m[1].toLowerCase());if(r){view={k:'rule',lv:r.lv,id:r.id,qi:0,ans:null,score:0,done:0};return}}
  const L=h.toUpperCase();if(LVL.indexOf(L)>=0){view={k:'list',lv:L};return}
  view={k:'list',lv:'A1'};
}
function nav(h){location.hash=h}
/* header */
function head(){
  return `<div class="gtop"><a class="gback" href="./"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>${ar('التمرين')}</a><div class="sp" style="flex:1"></div><div class="chip lv">A1–B2</div></div>`;
}
function lvTabs(cur){
  return `<div class="lvtabs">${LVL.map(L=>{const rs=GD.filter(r=>r.lv===L),dn=rs.filter(r=>done(r.id)).length;return `<button data-lv="${L}" class="${L===cur?'on':''}">${L}<small>${dn}/${rs.length||'—'}</small></button>`}).join('')}</div>`;
}
const done=id=>{const g=S.gr.r[id];return g&&g.n>0};
const score=id=>{const g=S.gr.r[id];return g&&g.t?Math.round(g.c/g.t*100):null};
/* LIST */
function listView(){
  const rs=GD.filter(r=>r.lv===view.lv);
  const dn=rs.filter(r=>done(r.id)).length;
  const body=rs.length?rs.map(r=>{const sc=score(r.id),d=done(r.id);return `<button class="rcard ${d?'done':''}" data-go="${r.id}"><span class="num">${d?'✓':r.n}</span><span class="tx"><b>${gesc(r.de)}</b><span class="ar" dir="rtl" lang="ar">${gesc(r.ar)}</span></span><span class="go">${sc!=null?sc+'%':'›'}</span></button>`}).join('')
    :`<div class="card">${arab('القسم ده لسه بيتجهز.')}</div>`;
  return head()+lvTabs(view.lv)+`<div class="card" style="margin-bottom:14px"><div style="display:flex;gap:12px;align-items:center"><div class="scorebig">${dn}<span style="font-size:16px;color:var(--mut)">/${rs.length}</span></div><div style="flex:1;min-width:0"><b style="display:block;font-size:15px">${ar('قواعد '+view.lv)}</b><span style="font-size:13px;color:var(--mut)">${ar('كل قاعدة: شرح بالعربي، أمثلة بصوت، وتمارين بتصحيح فوري.')}</span></div></div><div class="bar"><i style="width:${rs.length?dn/rs.length*100:0}%"></i></div></div>`+`<div class="rlist">${body}</div>`+`<div class="gfoot">${ar('التقدم بيتحفظ لوحده، وبيتحفظ مع كود النسخ الاحتياطي بتاع التطبيق.')}</div>`;
}
/* RULE */
function ruleView(){
  const r=GD.find(x=>x.id===view.id);if(!r)return listView();
  const idx=GD.filter(x=>x.lv===r.lv).indexOf(r)+1;
  const tbl=r.tbl?`<div class="sec"><h2>${ar('الجدول')}</h2><table class="tbl"><tr>${r.tbl.head.map(h=>`<th>${gesc(h)}</th>`).join('')}</tr>${r.tbl.rows.map(row=>`<tr>${row.map((c,i)=>`<td class="${i===0?'de':''}">${gesc(c)}</td>`).join('')}</tr>`).join('')}</table></div>`:'';
  const ex=(r.ex||[]).map((x,i)=>`<div class="ex"><button class="pl" data-au="${i}" aria-label="play"><svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg></button><div class="tx"><div class="de" dir="ltr">${gesc(x.de)}</div><div class="ar" dir="rtl" lang="ar">${gesc(x.ar)}</div></div></div>`).join('');
  const mis=r.mis?`<div class="sec"><h2>${ar('الغلطة الشائعة')}</h2><div class="mistake"><div class="row"><span class="bad" dir="ltr">${gesc(r.mis.bad)}</span><span>→</span><span class="good" dir="ltr">${gesc(r.mis.good)}</span></div><div class="ar" dir="rtl" lang="ar">${gesc(r.mis.ar)}</div></div></div>`:'';
  const st=S.gr.r[r.id];
  return head()+`<div class="sec" style="margin-top:0"><div class="chip lv" style="display:inline-block">${r.lv} · ${idx}/${GD.filter(x=>x.lv===r.lv).length}</div></div><h1 class="rule-h">${gesc(r.de)}</h1><div class="rule-sub">${ar(r.ar)}</div>
  <div class="rulebox">${arab(r.ruleAr)}</div>${tbl}
  <div class="sec"><h2>${ar('أمثلة')} · ${ar('دوس على ▶ تسمع')}</h2>${ex}</div>${mis}
  <div class="sec"><button class="btn block" data-drill="1">${st&&st.n?'أعد التمارين · Wiederholen':'ابدأ التمارين · Üben'} (${(r.items||[]).length})</button>${st&&st.t?`<div class="gfoot">${ar('آخر نتيجة: '+(st.c||0)+' من '+(st.t||0))}</div>`:''}</div>`;
}
/* DRILL */
function drillView(){
  const r=GD.find(x=>x.id===view.id);if(!r)return listView();
  const items=r.items||[];
  if(view.qi>=items.length)return endView(r);
  const q=items[view.qi];
  const pct=Math.round(view.qi/items.length*100);
  let body='';
  if(q.t==='mcq'){
    body=`<div class="opts">${q.o.map((o,i)=>`<button class="opt" data-opt="${i}"><span class="k">${'ABCD'[i]}</span><span dir="ltr">${gesc(o)}</span></button>`).join('')}</div>`;
  }else{
    body=`<div class="fillrow"><input id="fin" type="text" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="…"><button class="btn" id="fgo">تحقق</button></div>`;
  }
  return head()+`<div class="qcard"><div style="display:flex;align-items:center;gap:10px"><div class="qnum">${ar('سؤال')} ${view.qi+1} / ${items.length}</div><div style="flex:1"></div><div class="qnum">${r.lv}</div></div><div class="bar" style="margin:9px 0 4px"><i style="width:${pct}%"></i></div>
  <div class="qtext" dir="ltr">${fmtQ(q.q)}</div>${q.h?`<div class="ar" dir="rtl" lang="ar" style="margin:-8px 0 12px">${gesc(q.h)}</div>`:''}${body}<div id="fb"></div><div class="qfoot"><button class="btn ghost sm" id="quit">${ar('خروج')}</button><div class="sp"></div><button class="btn sm" id="next" hidden>${ar('التالي')} ›</button></div></div>`;
}
function fmtQ(t){return gesc(t).replace(/___+/g,'<span class="blank">?</span>')}
function endView(r){
  const t=(r.items||[]).length,c=view.score,pct=t?Math.round(c/t*100):0;
  const msg=pct>=80?'ممتاز، القاعدة دي اتركبت.':pct>=50?'كويس، بس راجع الأمثلة تاني.':'راجع الشرح والأمثلة وبعدين جرب تاني.';
  return head()+`<div class="qcard" style="text-align:center"><div class="scorebig" style="color:${pct>=80?'var(--green)':pct>=50?'var(--amber)':'var(--red)'}">${c}/${t}</div><div style="margin:8px 0 4px;font-weight:700">${gesc(r.de)}</div><div class="ar" dir="rtl" lang="ar" style="color:var(--mut)">${gesc(msg)}</div><div class="bar" style="margin:16px 0"><i style="width:${pct}%"></i></div><div style="display:grid;gap:9px"><button class="btn block" data-again="1">${ar('جرب تاني')}</button><button class="btn ghost block" data-back="1">${ar('رجوع للقواعد')}</button><button class="btn ghost block" data-next-rule="1">${ar('القاعدة اللي بعدها')} ›</button></div></div>`;
}
/* answer handling */
function answer(i){
  const r=GD.find(x=>x.id===view.id),q=r.items[view.qi];
  if(view.ans)return;
  const ok=Array.isArray(q.a)?q.a.indexOf(i)>=0:i===q.a;
  view.ans=ok;if(ok)view.score++;
  const opts=[...document.querySelectorAll('.opt')];
  opts.forEach((b,k)=>{if(Array.isArray(q.a)?q.a.indexOf(k)>=0:k===q.a)b.classList.add('ok');else if(k===i)b.classList.add('no');b.disabled=true});
  fb(ok,q);
}
function checkFill(){
  const r=GD.find(x=>x.id===view.id),q=r.items[view.qi];
  const inp=$g('#fin');if(!inp||view.ans!==null&&view.ans!==false)return;
  const v=norm(inp.value);
  const ok=(q.a||[]).some(a=>norm(a)===v);
  view.ans=ok;if(ok)view.score++;
  inp.disabled=true;$g('#fgo').disabled=true;
  inp.style.borderColor=ok?'rgba(61,220,151,.6)':'rgba(255,107,122,.6)';
  fb(ok,q);
}
function norm(s){return String(s||'').toLowerCase().replace(/[.,!?;:"'’„“]/g,'').replace(/\s+/g,' ').trim()}
function fb(ok,q){
  const box=$g('#fb');if(!box)return;
  const right=Array.isArray(q.a)?q.o[q.a[0]]:q.o[q.a];
  box.innerHTML=`<div class="fb ${ok?'ok':'no'}"><b>${ok?'صح ✓':'غلط ✗'}</b>${ok?'':' — '+ar('الصح')+': <b dir="ltr">'+gesc(right)+'</b>'}${q.why?`<span class="why" dir="ltr">${gesc(q.why)}</span>`:''}${q.whyAr?`<span class="why ar" dir="rtl" lang="ar">${q.whyAr}</span>`:''}</div>`;
  const n=$g('#next');if(n)n.hidden=false;
}
function nextQ(){
  const r=GD.find(x=>x.id===view.id);
  view.qi++;view.ans=null;
  if(view.qi>=(r.items||[]).length){
    const prev=S.gr.r[r.id]||{n:0,c:0,t:0};
    S.gr.r[r.id]={n:Math.max(prev.n||0,1),c:view.score,t:(r.items||[]).length,ts:Date.now()};
    S.gr.last=r.id;saveS();
  }
  render();scrollTo({top:0,behavior:'smooth'});
}
/* render + wire */
function render(){
  const app=$g('#gapp');
  app.innerHTML=view.k==='list'?listView():view.k==='rule'?ruleView():drillView();
  wire();
}
function wire(){
  document.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>nav(b.dataset.lv));
  document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>nav(b.dataset.go));
  document.querySelectorAll('[data-au]').forEach(b=>b.onclick=()=>{const r=GD.find(x=>x.id===view.id);const i=+b.dataset.au;const x=r.ex[i];playEx(r.lv,i,x.de);b.style.background='rgba(53,224,194,.3)';setTimeout(()=>b.style.background='',700)});
  const d=$g('[data-drill]');if(d)d.onclick=()=>{view.k='drill';view.qi=0;view.ans=null;view.score=0;render();scrollTo({top:0})};
  document.querySelectorAll('[data-opt]').forEach(b=>b.onclick=()=>answer(+b.dataset.opt));
  const fgo=$g('#fgo');if(fgo)fgo.onclick=checkFill;
  const fin=$g('#fin');if(fin){fin.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();checkFill()}}}
  const n=$g('#next');if(n)n.onclick=nextQ;
  const q=$g('#quit');if(q)q.onclick=()=>{stopAu();nav(view.lv)};
  const ag=$g('[data-again]');if(ag)ag.onclick=()=>{view.k='drill';view.qi=0;view.ans=null;view.score=0;render();scrollTo({top:0})};
  const bk=$g('[data-back]');if(bk)bk.onclick=()=>nav(view.lv);
  const nr=$g('[data-next-rule]');if(nr)nr.onclick=()=>{const rs=GD.filter(x=>x.lv===view.lv);const i=rs.findIndex(x=>x.id===view.id);const nx=rs[i+1];nav(nx?nx.id:view.lv)};
}
window.addEventListener('hashchange',()=>{stopAu();hashRoute();render()});
document.addEventListener('DOMContentLoaded',()=>{hashRoute();render()});
