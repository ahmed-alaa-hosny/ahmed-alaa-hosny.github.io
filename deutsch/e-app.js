/* Deutsch-Weg · Prüfungssimulator (mock exams) */
const EKEY='deutschweg.v1';
const EX=window.EXAM||[],EA=window.EAUDIO||{};
const $e=(s,e=document)=>e.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ar=s=>`<span class="ar" dir="rtl" lang="ar">${esc(s)}</span>`;
const arab=s=>`<div class="arblock" dir="rtl" lang="ar">${s}</div>`;
let S=loadS();
function loadS(){try{const j=JSON.parse(localStorage.getItem(EKEY));if(j&&j.v===1){j.ex=j.ex||{};return j}}catch(e){}
 return{v:1,xp:0,streak:0,last:'',days:{},items:{},cur:{u:'s0-greet',i:0},set:{dict:false,en:true,snd:true,goal:5},rev:{},best:0,ex:{}}}
function saveS(){try{localStorage.setItem(EKEY,JSON.stringify(S))}catch(e){}}
const au=new Audio();au.preload='none';window.__eau=au;let auEnd=0;
function playAt(i,txt){
  const o=EA.o?EA.o[i]:null;
  if(o==null||!EA.f)return speak(txt);
  if(!au.src||au.src.indexOf(EA.f)<0){au.src=EA.f}
  auEnd=o+(EA.d?EA.d[i]:4);
  try{au.currentTime=o}catch(e){}
  au.ontimeupdate=()=>{if(au.currentTime>auEnd-0.05){au.pause();au.ontimeupdate=null}};
  try{const p=au.play();if(p&&p.catch)p.catch(()=>{try{au.load()}catch(e){}setTimeout(()=>{try{const p2=au.play();if(p2&&p2.catch)p2.catch(()=>speak(txt))}catch(e){speak(txt)}},260)})}catch(e){speak(txt)}
}
function speak(t){try{const u=new SpeechSynthesisUtterance(t);u.lang='de-DE';u.rate=.92;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
function stopAu(){try{au.pause()}catch(e){}try{speechSynthesis.cancel()}catch(e){}}
let V={k:'list',lv:null,si:0,ii:0,ans:{},crit:{},marks:{},tEnd:0,timer:null};
function nav(h){location.hash=h}
function route(){
  const h=(location.hash||'').replace(/^#\/?/,'');
  if(!h){V.k='list';return}
  const m=h.match(/^(a1|a2|b1|b2)$/i);
  if(m){const lv=EX.find(l=>l.id.toLowerCase()===m[1].toLowerCase());if(lv){V.k='intro';V.lv=lv.id;return}}
  V.k='list';
}
const lvObj=()=>EX.find(l=>l.id===V.lv);
function secMax(s){
  if(s.id==='schreiben'||s.id==='sprechen')return s.parts.reduce((a,p)=>a+(p.crit||[]).length,0);
  return s.parts.reduce((a,p)=>a+((p.qs||[]).length),0);
}
function lvMax(l){return l.sections.reduce((a,s)=>a+secMax(s),0)}
function lvMin(l){return l.sections.reduce((a,s)=>a+s.min,0)}
function items(s){
  const out=[];
  if(s.id==='schreiben'||s.id==='sprechen'){s.parts.forEach((p,pi)=>out.push({t:'task',pi,p}))}
  else{s.parts.forEach((p,pi)=>(p.qs||[]).forEach((q,qi)=>out.push({t:'q',pi,qi,p,q})))}
  return out;
}
function head(back){
  return `<div class="xtop"><a class="xback" href="${back||'./'}"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>${esc(back?'التمرين':'رجوع')}</a><div style="flex:1"></div><div class="xchip">${V.lv?esc(V.lv):'Prüfung'}</div></div>`;
}
function listView(){
  const cards=EX.map(l=>{const b=S.ex[l.id];
    return `<button class="rcard ${b?'done':''}" data-lv="${l.id}"><span class="num">${esc(l.id)}</span><span class="tx"><b>${esc(l.de)}</b><span class="ar" dir="rtl" lang="ar">${esc(l.ar)}</span></span><span class="go">${b?b.pct+'%':'›'}</span></button>`}).join('');
  return head()+'<div class="card" style="margin-bottom:14px"><b style="display:block;font-size:15px">محاكي الامتحان · Prüfungssimulator</b><span style="font-size:13px;color:var(--mut)">أربع مستويات بنفس شكل امتحان Goethe: Lesen، Hören، Schreiben، Sprechen — كل قسم بوقت وبدرجات، والنتيجة بتقولك إيه اللي محتاج تشتغل عليه.</span></div>'+`<div class="rlist">${cards}</div>`+`<div class="xfoot">${ar('النتيجة بتتحفظ في نفس ملف التقدم بتاع التطبيق.')}</div>`;
}
function introView(){
  const l=lvObj();if(!l)return listView();
  const rows=l.sections.map(s=>`<tr><td class="de">${esc(s.de)}</td><td>${ar(s.ar)}</td><td>${secMax(s)}</td><td>${s.min} د</td></tr>`).join('');
  const b=S.ex[l.id];
  return head()+`<h1 class="rule-h">${esc(l.de)}</h1><div class="rule-sub">${esc(l.ar)}</div><div class="rulebox">${arab(l.intro)}</div>
  <div class="sec"><h2>${ar('الأقسام والدرجات')}</h2><table class="tbl"><tr><th>${ar('القسم')}</th><th>${ar('الوصف')}</th><th>${ar('درجة')}</th><th>${ar('وقت')}</th></tr>${rows}<tr><td class="de">${ar('الإجمالي')}</td><td></td><td><b>${lvMax(l)}</b></td><td><b>${lvMin(l)} د</b></td></tr></table></div>
  <div class="sec"><button class="btn block" data-start="1">${b?'أعد الامتحان':'ابدأ الامتحان'} · ${lvMax(l)} ${ar('درجة')}</button>${b?`<div class="xfoot">${ar('أفضل نتيجة: '+b.pct+'% بتاريخ '+b.date)}</div>`:''}<div class="xfoot">${ar('النجاح من ٦٠٪ زي Goethe.')}</div></div>`;
}
function runView(){
  const l=lvObj();if(!l)return listView();
  const s=l.sections[V.si],list=items(s),it=list[V.ii];
  if(!it)return secResult();
  const total=list.length;
  const left=Math.max(0,Math.round((V.tEnd-Date.now())/1000));
  const tm=`${String(Math.floor(left/60)).padStart(2,'0')}:${String(left%60).padStart(2,'0')}`;
  let body='';
  if(it.t==='q'){
    const q=it.q;
    const txt=it.p.text?`<div class="ptext" dir="ltr">${esc(it.p.text).replace(/\n/g,'<br>')}</div>`:'';
    const aud=it.p.au!=null?`<button class="play" data-pa="${it.p.au}" style="margin-bottom:10px">▶ ${ar('اسمع المقطع')}</button>`:'';
    body=txt+aud+`<div class="qtext" dir="ltr">${esc(q.q)}</div><div class="opts">${q.o.map((o,i)=>`<button class="opt" data-opt="${i}"><span class="k">${'ABC'[i]}</span><span dir="ltr">${esc(o)}</span></button>`).join('')}</div><div id="fb"></div>`;
  }else{
    const p=it.p;
    const aud=p.au!=null?`<button class="play" data-pa="${p.au}" style="margin-bottom:10px">▶ ${ar('اسمع الإجابة النموذجية')}</button>`:'';
    if(s.id==='schreiben'){
      body=`<div class="qtext" dir="ltr" style="white-space:pre-line">${esc(p.prompt)}</div><textarea id="wtx" class="in" dir="ltr" placeholder="Schreiben Sie hier …"></textarea>${aud}<div class="qfoot"><button class="btn ghost sm" data-model="1">${ar('الإجابة النموذجية')}</button><div style="flex:1"></div><button class="btn sm" data-done="1">${ar('خلّصت القسم')} ›</button></div><div id="mdl"></div>`;
    }else{
      body=`<div class="qtext" style="white-space:pre-line">${esc(p.prompt)}</div>${aud}<div class="qfoot"><button class="btn ghost sm" data-model="1">${ar('الإجابة النموذجية')}</button><div style="flex:1"></div><button class="btn sm" data-done="1">${ar('خلّصت القسم')} ›</button></div><div id="mdl"></div>`;
    }
  }
  const crit=it.t==='task'?`<div class="sec"><h2>${ar('قيّم نفسك: علّم على اللي عملته فعلًا')}</h2>${it.p.crit.map((c,i)=>`<label class="critbox"><input type="checkbox" data-crit="${it.pi}-${i}" ${V.crit[it.pi+'-'+i]?'checked':''}><span>${ar(c)}</span></label>`).join('')}</div>`:'';
  return head()+`<div class="qcard"><div style="display:flex;align-items:center;gap:10px"><div class="qnum">${esc(s.de)} · ${V.ii+1}/${total}</div><div style="flex:1"></div><div class="qnum" id="tmr" style="color:var(--amber)">⏱ ${tm}</div></div><div class="bar" style="margin:9px 0 12px"><i style="width:${Math.round(V.ii/total*100)}%"></i></div>${body}<div class="qfoot"><button class="btn ghost sm" data-quit="1">${ar('خروج')}</button><div style="flex:1"></div>${it.t==='q'?'<button class="btn sm" id="next" style="display:none">'+ar('التالي')+' ›</button>':''}</div></div>${crit}`;
}
function secResult(){
  const l=lvObj(),s=l.sections[V.si];
  const max=secMax(s),got=V.marks[s.id]||0,pct=max?Math.round(got/max*100):0;
  const next=V.si+1<l.sections.length;
  return head()+`<div class="qcard" style="text-align:center"><div class="scorebig" style="color:${pct>=60?'var(--green)':'var(--red)'}">${got}/${max}</div><div style="margin:8px 0 4px;font-weight:700">${esc(s.de)} · ${esc(s.ar)}</div><div class="ar" dir="rtl" lang="ar" style="color:var(--mut)">${esc(pct>=60?'القسم ده عدّى. كمّل.':'القسم ده تحت ٦٠٪، وهنرجعه في النتيجة.')}</div><div class="bar" style="margin:16px 0"><i style="width:${pct}%"></i></div><div style="display:grid;gap:9px"><button class="btn block" data-next-sec="1">${next?'القسم اللي بعده ›':'شوف النتيجة'}</button></div></div>`;
}
const FIX={lesen:'راجع القراءة في قسم القواعد وتمارين المفردات، واقرا كل سؤال قبل النص وحدد الكلمة اللي بتدور عليها.',hoeren:'اسمع مقاطع القسم ده تاني بالسرعة العادية، وبعدين اكتب اللي سمعته. السمع بيتحسن بالتكرار مش بالقراءة.',schreiben:'ارجع لقسم الكتابة: جملة كاملة لكل نقطة، تحية ونهاية رسمية، وعدد الكلمات المطلوب.',sprechen:'اتكلم بصوت عالي ٣ مرات على كل سؤال، وسجل نفسك واسمع. الطلاقة بتيجي من التكرار مش من الحفظ.'};
function finalView(){
  const l=lvObj();
  let got=0,max=0,rows='',weak=[];
  l.sections.forEach(s=>{const m=secMax(s),g=V.marks[s.id]||0;got+=g;max+=m;const p=m?Math.round(g/m*100):0;
    rows+=`<tr><td class="de">${esc(s.de)}</td><td>${g}/${m}</td><td style="color:${p>=60?'var(--green)':'var(--red)'}">${p}%</td></tr>`;
    if(p<60)weak.push(s);});
  const pct=max?Math.round(got/max*100):0;
  const pass=pct>=l.pass;
  const fix=weak.length?weak.map(s=>`<div class="tip"><b>${esc(s.de)}</b> — ${ar(FIX[s.id]||'')}</div>`).join(''):`<div class="tip">${ar('مفيش قسم تحت ٦٠٪. كمّل على المستوى اللي بعده.')}</div>`;
  const prev=S.ex[l.id];
  if(!prev||pct>prev.pct)S.ex[l.id]={pct,total:got,max,date:new Date().toISOString().slice(0,10),marks:Object.assign({},V.marks)};
  saveS();
  return head()+`<div class="qcard" style="text-align:center"><div class="scorebig" style="color:${pass?'var(--green)':'var(--red)'}">${pct}%</div><div style="margin:8px 0 4px;font-weight:700">${esc(l.de)} · ${got}/${max}</div><div class="ar" dir="rtl" lang="ar" style="color:var(--mut)">${esc(pass?'نجحت في المحاكي. ده مش امتحان رسمي، بس المستوى ده بقى في إيدك.':'لسه تحت ٦٠٪. شوف الأقسام الضعيفة تحت وارجع للقسم بتاعها في التطبيق.')}</div></div>
  <div class="sec"><h2>${ar('الدرجات بالقسم')}</h2><table class="tbl"><tr><th>${ar('القسم')}</th><th>${ar('الدرجة')}</th><th>%</th></tr>${rows}</table></div>
  <div class="sec"><h2>${ar('إيه اللي تحسنه')}</h2><div class="tips">${fix}</div></div>
  <div class="sec" style="display:grid;gap:9px"><button class="btn block" data-start="1">${ar('أعد الامتحان')}</button><button class="btn ghost block" data-home="1">${ar('رجوع للمستويات')}</button></div>`;
}
function startExam(){
  const l=lvObj();
  V={k:'run',lv:l.id,si:0,ii:0,ans:{},crit:{},marks:{},tEnd:Date.now()+l.sections[0].min*60000,timer:null};
  startTimer();render();
}
function startTimer(){
  clearInterval(V.timer);
  V.timer=setInterval(()=>{
    if(V.k!=='run'){clearInterval(V.timer);return}
    const left=Math.round((V.tEnd-Date.now())/1000);
    if(left<=0){clearInterval(V.timer);endSection();return}
    const el=$e('#tmr');if(el)el.textContent=`⏱ ${String(Math.floor(left/60)).padStart(2,'0')}:${String(left%60).padStart(2,'0')}`;
  },1000);
}
function answer(i){
  const l=lvObj(),s=l.sections[V.si],it=items(s)[V.ii];
  if(!it||it.t!=='q')return;
  const key=V.si+':'+V.ii;
  if(V.ans[key]!=null)return;
  V.ans[key]=i;
  const q=it.q,ok=i===q.a;
  [...document.querySelectorAll('.opt')].forEach((b,k)=>{if(k===q.a)b.classList.add('ok');else if(k===i)b.classList.add('no');b.disabled=true});
  const box=$e('#fb');
  if(box)box.innerHTML=`<div class="fb ${ok?'ok':'no'}"><b>${ok?'صح ✓':'غلط ✗'}</b>${ok?'':' — '+ar('الصح')+': <b dir="ltr">'+esc(q.o[q.a])+'</b>'}<span class="why ar" dir="rtl" lang="ar">${esc(q.whyAr||'')}</span></div>`;
  const n=$e('#next');if(n)n.style.display='inline-flex';
}
function nextItem(){
  const l=lvObj(),s=l.sections[V.si],list=items(s);
  V.ii++;
  if(V.ii>=list.length){endSection();return}
  render();scrollTo({top:0,behavior:'smooth'});
}
function endSection(){
  const l=lvObj(),s=l.sections[V.si];
  let got=0;
  if(s.id==='schreiben'||s.id==='sprechen'){
    s.parts.forEach((p,pi)=>(p.crit||[]).forEach((c,ci)=>{if(V.crit[pi+'-'+ci])got++}));
  }else{
    items(s).forEach((it,k)=>{if(it.t==='q'&&V.ans[V.si+':'+k]===it.q.a)got++});
  }
  V.marks[s.id]=got;
  clearInterval(V.timer);
  V.k='secres';render();scrollTo({top:0});
}
function nextSection(){
  const l=lvObj();
  V.si++;
  if(V.si>=l.sections.length){V.k='final';render();scrollTo({top:0});return}
  V.ii=0;
  V.tEnd=Date.now()+l.sections[V.si].min*60000;
  V.k='run';startTimer();render();scrollTo({top:0});
}
function render(){
  const app=$e('#gapp');
  app.innerHTML=V.k==='list'?listView():V.k==='intro'?introView():V.k==='run'?runView():V.k==='secres'?secResult():finalView();
  wire();
}
function wire(){
  document.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>nav(b.dataset.lv));
  const st=$e('[data-start]');if(st)st.onclick=()=>{startExam()};
  document.querySelectorAll('[data-opt]').forEach(b=>b.onclick=()=>answer(+b.dataset.opt));
  const nx=$e('#next');if(nx)nx.onclick=nextItem;
  document.querySelectorAll('[data-pa]').forEach(b=>b.onclick=()=>{const it=items(lvObj().sections[V.si])[V.ii];playAt(+b.dataset.pa,(it&&(it.p.text||it.p.say))||'')});
  document.querySelectorAll('[data-crit]').forEach(c=>c.onchange=()=>{V.crit[c.dataset.crit]=c.checked});
  const dm=$e('[data-model]');if(dm)dm.onclick=()=>{const it=items(lvObj().sections[V.si])[V.ii];const m=$e('#mdl');if(m)m.innerHTML=`<div class="sec"><h2>${ar('إجابة نموذجية')}</h2><div class="modelbox" dir="ltr">${esc(it.p.model).replace(/\n/g,'<br>')}</div></div>`;};
  const dn=$e('[data-done]');if(dn)dn.onclick=endSection;
  const ns=$e('[data-next-sec]');if(ns)ns.onclick=nextSection;
  const q=$e('[data-quit]');if(q)q.onclick=()=>{clearInterval(V.timer);stopAu();V.k='intro';render()};
  const hm=$e('[data-home]');if(hm)hm.onclick=()=>nav('');
}
window.addEventListener('hashchange',()=>{stopAu();clearInterval(V.timer);route();render()});
document.addEventListener('DOMContentLoaded',()=>{route();render()});
