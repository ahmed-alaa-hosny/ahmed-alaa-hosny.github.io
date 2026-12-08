const IC={home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',map:'<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',pen:'<path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4"/>',mic:'<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',flame:'<path d="M12 22c4 0 7-3 7-7 0-3-2-5-3-8-2 2-2 3-3 3 0-3-1-6-4-8 0 4-4 6-4 12 0 4 3 8 7 8z"/>',bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',turtle:'<path d="M3 15c0-5 4-8 9-8s9 3 9 8zM3 15h18M8 18v2M16 18v2"/>',play:'<path d="M7 4l13 8-13 8z"/>',book:'<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6"/><path d="M20 4v14h-6"/>',bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10c1 1 1 2 1 3h6c0-1 0-2 1-3a6 6 0 0 0-4-10z"/>',hp:'<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.5" y="14" width="5" height="7" rx="2.5"/><rect x="16.5" y="14" width="5" height="7" rx="2.5"/>'};
const ico=n=>`<svg class="ic" viewBox="0 0 24 24">${IC[n]}</svg>`;
const $=(s,e=document)=>e.querySelector(s);const $$=(s,e=document)=>[...e.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const KEY='deutschweg.v1';
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let S=load();
function load(){try{const j=JSON.parse(localStorage.getItem(KEY));if(j&&j.v===1){j.set=j.set||{};j.set.dict=false;j.rev=j.rev||{};return j}}catch(e){}return{v:1,xp:0,streak:0,last:'',days:{},items:{},cur:{u:'s0-greet',i:0},set:{dict:false,en:true,snd:true,goal:5},rev:{},best:0}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const unitById=id=>UNITS.find(u=>u.id===id);
const iid=(u,i)=>u+':'+i;
const itemState=(u,i)=>S.items[iid(u,i)]||{m:0,n:0,spk:0,wr:0};
const tomorrow=()=>{const d=new Date();d.setDate(d.getDate()+1);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function addRev(u,i){try{S.rev=S.rev||{};const k=iid(u,i),t=today(),tm=tomorrow(),c=S.rev[k];S.rev[k]={due:c&&c.due<t?c.due:tm,n:(c?c.n:0)+1};save()}catch(e){}}
function clearRev(k){try{if(S.rev&&S.rev[k]){delete S.rev[k];save()}}catch(e){}}
function revList(fn){try{return Object.entries(S.rev||{}).filter(fn).map(([k])=>k.split(':')).filter(a=>a.length===2&&unitById(a[0])&&isFinite(+a[1])).map(a=>[a[0],+a[1]]).slice(0,12)}catch(e){return[]}}
const revDue=()=>{const t=today();return revList(([k,v])=>v.due<=t)};
const revAll=()=>revList(()=>true);
function startRev(list){if(!list||!list.length)return;const q=list.slice(1);startItem(list[0][0],list[0][1],q)}
const unitDone=u=>unitById(u).items.filter((_,i)=>itemState(u,i).m>=1).length;
function levelProg(lv,trk){let d=0,t=0;UNITS.filter(u=>u.lvl===lv&&(!trk||u.trk===trk)).forEach(u=>{t+=u.items.length;d+=unitDone(u.id)});return{d,t}}
function bump(){const t=today();S.days[t]=(S.days[t]||0)+1;if(S.last!==t){const y=new Date();y.setDate(y.getDate()-1);const ys=y.getFullYear()+'-'+String(y.getMonth()+1).padStart(2,'0')+'-'+String(y.getDate()).padStart(2,'0');S.streak=S.last===ys?S.streak+1:1;S.last=t;S.best=Math.max(S.best,S.streak)}}
function curStreak(){const t=today();if(S.last===t)return S.streak;const y=new Date();y.setDate(y.getDate()-1);const ys=y.getFullYear()+'-'+String(y.getMonth()+1).padStart(2,'0')+'-'+String(y.getDate()).padStart(2,'0');return S.last===ys?S.streak:0}
// ---------- feedback ----------
let AC;function tone(f,t0,d,type='sine',v=.12){if(!S.set.snd)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,AC.currentTime+t0);g.gain.linearRampToValueAtTime(v,AC.currentTime+t0+.02);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+t0+d);o.connect(g);g.connect(AC.destination);o.start(AC.currentTime+t0);o.stop(AC.currentTime+t0+d+.05)}catch(e){}}
const sfx={good(){tone(659,0,.15);tone(880,.1,.15);tone(1319,.2,.3)},bad(){tone(196,0,.18,'triangle',.1);tone(147,.14,.28,'triangle',.1)},tap(){tone(520,0,.06,'sine',.05)},win(){[523,659,784,1047,1319].forEach((f,i)=>tone(f,i*.09,.25))}};
const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
function toast(m){let t=$('.toast');if(!t){t=document.createElement('div');t.className='toast';document.body.appendChild(t)}t.textContent=m;requestAnimationFrame(()=>t.classList.add('on'));clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2600)}
function confetti(n=90){const c=$('#fx');const x=c.getContext('2d');c.width=innerWidth*devicePixelRatio;c.height=innerHeight*devicePixelRatio;const k=devicePixelRatio;const cols=['#5b8cff','#35e0c2','#ffc857','#ff6b7a','#7c4dff','#fff'];const P=[...Array(n)].map(()=>({x:innerWidth/2*k,y:innerHeight*.55*k,vx:(Math.random()-.5)*16*k,vy:(-Math.random()*15-5)*k,r:(3+Math.random()*5)*k,c:cols[Math.random()*6|0],a:Math.random()*6,va:(Math.random()-.5)*.4}));let f=0;(function step(){x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.vy+=.5*k;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.globalAlpha=Math.max(0,1-f/70);x.fillRect(-p.r,-p.r/2,p.r*2,p.r);x.restore()});if(++f<75)requestAnimationFrame(step);else x.clearRect(0,0,c.width,c.height)})()}
function countUp(el,to){const t0=performance.now();(function s(t){const p=Math.min(1,(t-t0)/800);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(s)})(t0)}
function ringSVG(p,size=96,w=9,col='url(#g)',lab,sub){const r=(size-w)/2,c=2*Math.PI*r;return`<div class="ring" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5b8cff"/><stop offset="1" stop-color="#35e0c2"/></linearGradient></defs><circle class="bg" cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke-width="${w}"/><circle class="fg" cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${col}" stroke-width="${w}" stroke-dasharray="${c}" stroke-dashoffset="${c}" data-to="${c*(1-Math.min(1,p))}"/></svg><div class="c"><b>${lab??''}</b><span>${sub??''}</span></div></div>`}
function animRings(root=document){requestAnimationFrame(()=>requestAnimationFrame(()=>$$('.ring .fg',root).forEach(e=>e.style.strokeDashoffset=e.dataset.to)))}
// ---------- speech out ----------
let VOICES=[];function loadVoices(){try{VOICES=speechSynthesis.getVoices()||[]}catch(e){VOICES=[]}
 const box=document.getElementById('speechNote');if(box&&box.dataset.k==='voice'&&deVoice()){box.dataset.k='';box.innerHTML=''}}
if(typeof window.speechSynthesis!=='undefined'&&window.speechSynthesis){loadVoices();try{speechSynthesis.onvoiceschanged=loadVoices}catch(e){}}
function deVoice(){return VOICES.find(v=>/^de[-_]DE/i.test(v.lang))||VOICES.find(v=>/^de/i.test(v.lang))||null}
const canSpeak=(typeof window.speechSynthesis!=='undefined')&&!!window.speechSynthesis&&typeof window.speechSynthesis.speak==='function';
const SP_NO_AUDIO=['Audio does not play in this browser. Open the link in Chrome to hear the sentences. Reading and writing keep working.','الصوت لا يعمل في هذا المتصفح. افتح الرابط في كروم لتسمع الجُمل. القراءة والكتابة تعملان.'];
const SP_NO_VOICE=['No German voice is installed on this device, so playback can be silent or sound wrong. iPhone: Settings, Accessibility, Spoken Content, Voices, German. Android: Settings, System, Languages, Text-to-speech, install German.','لا يوجد صوت ألماني في هذا الجهاز، لذلك قد لا تسمع شيئًا أو يبدو النطق خاطئًا. آيفون: الإعدادات ثم تسهيلات الاستخدام ثم المحتوى المنطوق ثم الأصوات ثم الألمانية. أندرويد: الإعدادات ثم النظام ثم اللغات ثم تحويل النص إلى كلام ثم تثبيت الألمانية.'];
function speechNote(kind){const box=document.getElementById('speechNote');if(!box)return;if(box.dataset.k===kind)return;box.dataset.k=kind;const m=kind==='voice'?SP_NO_VOICE:SP_NO_AUDIO;box.innerHTML=`<div class="banner">${bi(m[0],m[1])}</div>`}
// ---------- pre-rendered audio bundles ----------
const MAN_URL='2-audio-manifest.json';
let MAN=null,MAN_ERR=false;
try{fetch(MAN_URL,{cache:'force-cache'}).then(r=>r.ok?r.json():null).then(m=>{if(m&&m.items&&m.items.length)MAN=m}).catch(()=>{MAN_ERR=true})}catch(e){MAN_ERR=true}
let CURSP=null;
const AEL=(typeof Audio!=='undefined')?new Audio():null;if(AEL)AEL.preload='auto';
let AEL_T=null;
function bundleReady(){return !!(MAN&&AEL)}
function bundleItem(){if(!MAN||!CURSP)return null;const it=MAN.items.find(x=>x.u===CURSP.u&&x.i===CURSP.i);return it||null}
function bundleStop(){try{clearTimeout(AEL_T)}catch(e){}try{if(AEL)AEL.pause()}catch(e){}}
function bundlePlay(rate,onstart,onend){
 if(!bundleReady())return false;const it=bundleItem();if(!it)return false;
 bundleStop();const r=rate||1;let fired=false,goed=false;
 const done=()=>{if(fired)return;fired=true;onend&&onend()};
 const go=()=>{if(goed)return;goed=true;try{AEL.onloadedmetadata=null}catch(e){}
  try{AEL.playbackRate=r}catch(e){}
  try{AEL.currentTime=(it.s/4000)+0.02}catch(e){}
  let pr;try{pr=AEL.play()}catch(e){speechNote('audio');done();return}
  const fin=()=>{onstart&&onstart();AEL_T=setTimeout(()=>{try{AEL.pause()}catch(e){};done()},Math.round(it.d/r)+220)};
  if(pr&&pr.then){pr.then(fin).catch(()=>{speechNote('audio');done()})}else{fin()}};
 AEL.onerror=()=>{speechNote('audio');done()};
 try{AEL.src=MAN.files[it.b]}catch(e){return false}
 AEL.onloadedmetadata=go;
 setTimeout(()=>{try{if(!goed&&AEL.readyState>=1)go()}catch(e){}},700);
 return true}
function say(text,rate=1,onstart,onend){if(!deVoice()&&bundlePlay(rate,onstart,onend))return;if(!canSpeak){speechNote('audio');return}
try{speechSynthesis.cancel()}catch(e){}
const u=new SpeechSynthesisUtterance(text.replace(/\s+/g,' '));u.lang='de-DE';const v=deVoice();if(v)u.voice=v;u.rate=rate;u.pitch=1;let started=false;
u.onstart=()=>{started=true;onstart&&onstart()};
u.onerror=()=>{if(deVoice()||!bundleReady())speechNote(deVoice()?'audio':'voice');onend&&onend()};
u.onend=()=>{onend&&onend()};
try{setTimeout(()=>{try{speechSynthesis.speak(u)}catch(e){speechNote('audio');onend&&onend()}},30)}catch(e){speechNote('audio');return}
setTimeout(()=>{if(!started&&!deVoice()){if(!bundleReady())speechNote('voice');onend&&onend()}},2000)}
// ---------- text compare ----------
const NUM={0:'null',1:'eins',2:'zwei',3:'drei',4:'vier',5:'fünf',6:'sechs',7:'sieben',8:'acht',9:'neun',10:'zehn',11:'elf',12:'zwölf',13:'dreizehn',14:'vierzehn',15:'fünfzehn',16:'sechzehn',17:'siebzehn',18:'achtzehn',19:'neunzehn',20:'zwanzig',21:'einundzwanzig',22:'zweiundzwanzig',23:'dreiundzwanzig',30:'dreißig',40:'vierzig',50:'fünfzig',100:'hundert'};
const normW=w=>{w=w.toLowerCase().replace(/[.,!?:;"„“”'’()…]/g,'').replace(/-/g,'');if(/^\d+$/.test(w)&&NUM[+w])w=NUM[+w];return w.replace(/ß/g,'ss')};
const fold=w=>w.replace(/ae/g,'a').replace(/oe/g,'o').replace(/ue/g,'u').replace(/[äàá]/g,'a').replace(/[öòó]/g,'o').replace(/[üùú]/g,'u').replace(/ss/g,'s');
function lev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=[...Array(n+1).keys()];for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
const ratio=(a,b)=>lev(a,b)/Math.max(a.length,b.length,1);
function align(T,H,cost){const n=T.length,m=H.length;const D=Array.from({length:n+1},()=>Array(m+1).fill(0));for(let i=1;i<=n;i++)D[i][0]=i;for(let j=1;j<=m;j++)D[0][j]=j;
for(let i=1;i<=n;i++)for(let j=1;j<=m;j++)D[i][j]=Math.min(D[i-1][j]+1,D[i][j-1]+1,D[i-1][j-1]+cost(T[i-1],H[j-1]));
const ops=[];let i=n,j=m;while(i>0||j>0){if(i>0&&j>0&&Math.abs(D[i][j]-(D[i-1][j-1]+cost(T[i-1],H[j-1])))<1e-9){ops.push({t:T[i-1],h:H[j-1]});i--;j--}else if(i>0&&Math.abs(D[i][j]-(D[i-1][j]+1))<1e-9){ops.push({t:T[i-1],h:null});i--}else{ops.push({t:null,h:H[j-1]});j--}}return ops.reverse()}
// pronunciation compare
function compareSpeech(target,heard){const T=target.split(/\s+/).filter(Boolean);const H=heard.split(/\s+/).filter(Boolean);const Tn=T.map(normW),Hn=H.map(normW);
const cost=(a,b)=>{const x=normW(a),y=normW(b);if(x===y)return 0;if(fold(x)===fold(y))return .4;const r=ratio(x,y);return r<=.34?.5:1.4};
const ops=align(T,H,cost);let ok=0,close=0;const out=ops.map(o=>{if(o.t&&o.h){const x=normW(o.t),y=normW(o.h);if(x===y){ok++;return{w:o.t,s:'ok'}}if(fold(x)===fold(y)||ratio(x,y)<=.34){close++;return{w:o.t,s:'close',h:o.h}}return{w:o.t,s:'bad',h:o.h}}if(o.t)return{w:o.t,s:'miss'};return{w:o.h,s:'ext'}});
return{words:out,score:T.length?(ok+close*.5)/T.length:0}}
// pronunciation tips for German letter patterns
function tipsFor(word){const w=word.toLowerCase().replace(/[.,!?:;"„“”]/g,'');const t=[];const add=(k,m)=>{if(t.length<2&&!t.some(x=>x[0]===k))t.push([k,m])};
if(/sch/.test(w))add('sch','"sch" is like English "sh".');
else if(/ch/.test(w)){const i=w.indexOf('ch');const p=w[i-1]||'';/[aou]/.test(p)?add('ch-hard','After a, o, u: hard "ch" from the throat, like Arabic خ.'):add('ch-soft','After i, e, ä, ö, ü, l, n, r: soft "ch", like the "h" in "huge".')}
if(/chs/.test(w))add('x','"chs" sounds like "x".');
if(/[äö]/.test(w)&&/ö/.test(w))add('ö','ö: say "eh" with lips rounded as for "oh".');
if(/ü/.test(w))add('ü','ü: say "ee" with lips rounded as for "oo".');
if(/ä/.test(w))add('ä','ä: like the "e" in "bed".');
if(/ß/.test(w))add('ß','ß: a sharp "ss", the vowel before it is long.');
if(/^(sp|st)/.test(w))add('sp','At the start of a word, sp and st are "shp" and "sht".');
if(/ei/.test(w)&&!/ie/.test(w))add('ei','"ei" sounds like English "eye".');
if(/ie/.test(w))add('ie','"ie" is a long "ee".');
if(/eu|äu/.test(w))add('eu','"eu" and "äu" sound like "oy".');
if(/^z|z/.test(w))add('z','"z" is "ts".');
if(/w/.test(w))add('w','"w" is said like English "v".');
if(/^v/.test(w))add('v','"v" is usually "f" in German words (Vater, viel).');
if(/^j/.test(w))add('j','"j" is said like English "y".');
if(/pf/.test(w))add('pf','"pf": p and f together in one breath.');
if(/qu/.test(w))add('qu','"qu" is "kv".');
if(/ig$/.test(w))add('ig','-ig at the end is said "ich".');
if(/tsch/.test(w))add('tsch','"tsch" is like "ch" in "chip".');
if(/r/.test(w))add('r','German r: made in the back of the throat. After a vowel it is almost a soft "uh".');
if(/^s[aeiouäöü]/.test(w))add('s','"s" before a vowel is voiced, like English "z".');
if(/(.)\1/.test(w))add('dbl','Double letters mean the vowel before is short.');
return t}
// writing compare
const toks=s=>s.match(/[\p{L}\p{N}'’-]+|[^\s\p{L}\p{N}]/gu)||[];
const isW=t=>/[\p{L}\p{N}]/u.test(t);
const sameMulti=(a,b)=>a.length===b.length&&[...a].map(x=>x.toLowerCase()).sort().join('|')===[...b].map(x=>x.toLowerCase()).sort().join('|');
function explain(t,h){const tl=t.toLowerCase(),hl=h.toLowerCase();
if(t===h)return null;
if(tl===hl){if(/^\p{Lu}/u.test(t)&&/^\p{Ll}/u.test(h))return['Capital letter','All German nouns start with a capital letter. Here: "'+t+'".'];if(/^\p{Ll}/u.test(t)&&/^\p{Lu}/u.test(h))return['No capital','This word is not a noun, so it is written with a small letter (unless it starts the sentence).'];return['Capital letters','Check the capital letters: "'+t+'".']}
const f=x=>x.replace(/ß/g,'ss').replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u');
if(f(tl)===f(hl))return['Umlaut or ß','Expected "'+t+'". ä, ö, ü and ß are real letters in German, and a missing dot can change the meaning (schon/schön, Bruder/Brüder). On a phone keyboard, hold the letter to get them.'];
const x=hl.replace(/ae/g,'ä').replace(/oe/g,'ö').replace(/ue/g,'ü');if(x===tl||hl.replace(/ss/g,'ß')===tl)return['ae/oe/ue/ss','"'+h+'" is a workaround. Normal German writes "'+t+'".'];
if(/ie/.test(tl)&&/ei/.test(hl)&&tl.replace('ie','ei')===hl||/ei/.test(tl)&&/ie/.test(hl)&&tl.replace('ei','ie')===hl)return['ei or ie','Expected "'+t+'". ei sounds like "eye", ie sounds like "ee". These two are the most common spelling swap.'];
if(tl.replace(/(.)\1/g,'$1')===hl.replace(/(.)\1/g,'$1'))return['Double letter','Expected "'+t+'". After a short vowel the consonant is usually doubled (kommen, Sonne, Mittwoch).'];
if(ratio(tl,hl)<=.4)return['Spelling','Expected "'+t+'", you wrote "'+h+'". Say it slowly and check each letter.'];
return['Different word','Expected "'+t+'", you wrote "'+h+'".']}
function compareWrite(target,typed){const T=toks(target),H=toks(typed.trim());if(!H.length)return null;
if(T.join(' ')===H.join(' '))return{ok:true,diff:T.map(w=>({s:'ok',w})),ex:[]};
const cost=(a,b)=>{if(a===b)return 0;const al=a.toLowerCase(),bl=b.toLowerCase();if(!isW(a)||!isW(b))return 1.6;if(al===bl)return .3;const f=x=>x.replace(/ß/g,'ss').replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u');if(f(al)===f(bl))return .3;return ratio(al,bl)<=.4?.6:1.5};
const ops=align(T,H,cost);const diff=[],ex=[];
const wT=T.filter(isW),wH=H.filter(isW);
if(sameMulti(wT,wH)&&wT.join(' ').toLowerCase()!==wH.join(' ').toLowerCase())ex.push(['Word order','All the right words, wrong order. In a statement the conjugated verb must be in second position. Compare yours with the sentence above.']);
ops.forEach(o=>{if(o.t&&o.h){if(o.t===o.h)diff.push({s:'ok',w:o.h});else{diff.push({s:'e',w:o.h});const e=isW(o.t)&&isW(o.h)?explain(o.t,o.h):['Punctuation','Expected "'+o.t+'", you wrote "'+o.h+'".'];if(e&&!ex.some(z=>z[1]===e[1]))ex.push(e)}}
else if(o.t){diff.push({s:'m',w:isW(o.t)?'___':o.t});if(!isW(o.t)){ex.push(o.t===','?['Comma','A comma is missing. In German a comma goes before a subordinate clause (weil, dass, ob, obwohl, damit) and between main clauses.']:/[.!?]/.test(o.t)?['End of sentence','Finish the sentence with "'+o.t+'".']:['Punctuation','Missing: "'+o.t+'".'])}else ex.push(['Missing word','The word "'+o.t+'" is missing.'])}
else{diff.push({s:'e',w:o.h});ex.push(isW(o.h)?['Extra word','"'+o.h+'" is not in the sentence.']:['Extra punctuation','"'+o.h+'" is not needed here.'])}});
return{ok:false,diff,ex}}

const AR_TIP={'sch':'تُنطق «sch» مثل «ش».','ch-hard':'بعد a وo وu: صوت «ch» خشن من الحلق، قريب من «خ» العربية.','ch-soft':'بعد i وe وä وö وü وl وn وr: صوت «ch» خفيف، قريب من «ه» المهموسة مع رفع اللسان نحو سقف الفم.','x':'تُنطق «chs» مثل «كس».','ö':'انطق حرف الإمالة «e» مع تدوير الشفتين كما عند نطق «o».','ü':'انطق «ي» مع تدوير الشفتين كما عند نطق «و».','ä':'تُنطق مثل «e» في كلمة bed، أي فتحة مائلة إلى الكسرة.','ß':'صوت «سس» حاد، وحرف العلة قبله طويل.','sp':'في أول الكلمة تُنطق sp «شب» وst «شت».','ei':'تُنطق «ei» «آي» مثل eye.','ie':'تُنطق «ie» ياء ممدودة.','eu':'تُنطق «eu» و«äu» «أوي».','z':'تُنطق «z» «تس».','w':'تُنطق «w» مثل «v» الإنجليزية، أي «ڤ».','v':'غالباً تُنطق «v» «ف» في الكلمات الألمانية (Vater, viel).','j':'تُنطق «j» «ي».','pf':'«p» و«f» معاً بنفَس واحد. لا يوجد حرف p في العربية، فتدرّب ببطء.','qu':'تُنطق «qu» «كڤ».','ig':'النهاية -ig تُنطق «ich».','tsch':'تُنطق «tsch» «تش».','r':'يُنطق الراء الألماني من الحلق، وبعد حرف العلة يصبح خفيفاً جداً.','s':'تُنطق «s» قبل حرف العلة مثل «ز».','dbl':'الحرف المضاعف يعني أن حرف العلة قبله قصير.'};
const AR_EX={'Capital letter':'كل الأسماء في الألمانية تبدأ بحرف كبير.','No capital':'هذه الكلمة ليست اسماً، فتُكتب بحرف صغير (إلا في بداية الجملة).','Capital letters':'تحقق من الحروف الكبيرة.','Umlaut or ß':'الحروف ä وö وü وß حروف حقيقية، وغياب النقطتين قد يغيّر المعنى. على الهاتف اضغط مطولاً على الحرف.','ae/oe/ue/ss':'هذه طريقة بديلة عند الضرورة. الكتابة العادية تستخدم ä وö وü وß.','ei or ie':'تُنطق ei «آي» وie «ي». هذا من أكثر أخطاء الإملاء شيوعاً.','Double letter':'بعد حرف العلة القصير يُضاعَف الحرف الساكن غالباً (kommen, Sonne).','Spelling':'راجع حروف الكلمة حرفاً حرفاً.','Different word':'كلمة مختلفة عن المطلوبة.','Word order':'الكلمات صحيحة لكن ترتيبها خاطئ. في الجملة الخبرية يأتي الفعل المصرَّف في الموضع الثاني.','Comma':'تُوضع الفاصلة قبل الجملة الفرعية (weil, dass, ob, obwohl, damit).','End of sentence':'أنهِ الجملة بعلامة الترقيم المناسبة.','Missing word':'كلمة ناقصة.','Extra word':'كلمة زائدة.','Punctuation':'علامة ترقيم.','Extra punctuation':'علامة ترقيم زائدة.'};
const AR_GLOSS={TYPOS:'إملاء: الكلمة غير موجودة في القاموس.',CASING:'الحروف الكبيرة: الأسماء وبداية الجملة تُكتب بحرف كبير.',GRAMMAR:'قواعد: تحقق من النهايات والأداة وصيغة الفعل.',PUNCTUATION:'علامات الترقيم.',TYPOGRAPHY:'تنسيق: مسافات أو علامات اقتباس.',CONFUSED_WORDS:'كلمتان يسهل الخلط بينهما.',COMPOUNDING:'الكلمات المركبة تُكتب متصلة في الألمانية.',STYLE:'اقتراح أسلوبي وليس خطأ.',REDUNDANCY:'حشو في الصياغة.',SEMANTICS:'المعنى: الكلمات لا تتناسب مع بعضها.',MISC:'اقتراح آخر.'};
const arH=t=>arN(esc(t).split(/(&#?\w+;)/).map((p,k)=>k%2?p:p.replace(/([A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß0-9\s,.\-\/'+:]*[A-Za-zÄÖÜäöüß0-9])/g,'<bdi dir="ltr">$1</bdi>').replace(/(\d+[A-Za-z][A-Za-z0-9]*)/g,'<bdi dir="ltr">$1</bdi>')).join(''));
const arN=h=>h.split(/(<bdi[\s\S]*?<\/bdi>)/).map(p=>p.startsWith('<bdi')?p:p.replace(/\d+(?:[:.]\d+)?/g,'<bdi dir="ltr">$&</bdi>')).join('');
const arLine=t=>t?`<div class="ar" dir="rtl" lang="ar">${arH(t)}</div>`:'';

// ---------- INTERFACE STRINGS: [en, ar, de] ----------
const I18N={
home:['Home','الرئيسية','Heute'],path:['Path','المسار','Pfad'],practice:['Practice','تمرين','Üben'],free:['Write','كتابة','Frei'],
read:['Read','اقرأ','Lesen'],listen:['Listen','استمع','Hören'],speak:['Speak','تكلّم','Sprechen'],write:['Write','اكتب','Schreiben'],
normal:['Normal','عادي','Normal'],slow:['Slow','بطيء','Langsam'],
check:['Check my writing','تحقق من كتابتي','Schreiben prüfen'],skip:['Skip','تخطَّ','Überspringen'],
next:['Next sentence','الجملة التالية','Nächster Satz'],finish:['Finish unit','أنهِ الوحدة','Einheit beenden'],
showEn:['Show English','أظهر الإنجليزية','Englisch zeigen'],hideEn:['Hide English','أخفِ الإنجليزية','Englisch ausblenden'],rule:['Rule','القاعدة','Regel'],
yourPath:['Your path to B2','طريقك إلى B2','Dein Weg zu B2'],week:['This week','هذا الأسبوع','Diese Woche'],
streak:['day streak','أيام متتالية','Tage in Folge'],best:['best streak','أفضل سلسلة','beste Serie'],
how:['How a round works','كيف تعمل الجولة','So funktioniert eine Runde'],
core:['Core','الأساسي','Kern'],health:['Health','الصحة','Gesundheit'],
freeT:['Free writing','كتابة حرة','Freies Schreiben'],freeChk:['Check my German','صحّح ألماني','Mein Deutsch prüfen'],
morning:['Good morning','صباح الخير','Guten Morgen'],day:['Hello','مرحبًا','Guten Tag'],evening:['Good evening','مساء الخير','Guten Abend'],
start:['Start','ابدأ','Start'],cont:['Continue','تابع','Weiter'],
settings:['Settings','الإعدادات','Einstellungen'],close:['Close','إغلاق','Schließen'],reset:['Reset progress','مسح التقدم','Fortschritt löschen'],
sound:['Sound','الصوت','Ton'],on:['on','تشغيل','an'],off:['off','إيقاف','aus'],goal:['Daily goal','الهدف اليومي','Tagesziel'],rounds:['rounds','جولات','Runden'],
lang:['Interface language','لغة الواجهة','Sprache der Oberfläche'],
modeAuto:['Auto','تلقائي','Automatisch'],modeAe:['Arabic + English','عربي + إنجليزي','Arabisch + Englisch'],modeDe:['German','ألماني','Deutsch'],
goalDone:['Daily goal reached. Every extra round counts.','وصلت إلى هدفك اليومي. كل جولة إضافية تحسب.','Tagesziel erreicht. Jede weitere Runde zählt.'],
stage0:['Stage 0','المرحلة صفر','Stufe 0'],foundations:['Foundations','الأساسيات','Grundlagen'],
dictOn:['Dictation: hide sentence','إملاء: أخفِ الجملة','Diktat: Satz ausblenden'],dictOff:['Show sentence','أظهر الجملة','Satz zeigen']
};
const A2GATE='A2';
function a2Done(){const p=levelProg(A2GATE,'core');return p.t>0&&p.d>=p.t}
function uiMode(){return S.set.lang||(a2Done()?'de':'ae')}
const _ix=(k,i)=>(I18N[k]||[k,k,k])[i];
// html: English with Arabic beside it (before A2), or German only
function tx(k){const m=uiMode();if(m==='de')return _ix(k,2);return _ix(k,0)+`<span class="ar2"><s>·</s><bdi dir="rtl" lang="ar">${_ix(k,1)}</bdi></span>`}
// plain text for textContent and toasts
function tp(k){const m=uiMode();return m==='de'?_ix(k,2):_ix(k,0)+' · '+_ix(k,1)}

const lvName=id=>id==='S0'?tx('stage0'):id==='F'?tx('foundations'):esc(id);
// bilingual block, Arabic first and English beneath
const bi=(en,ar)=>`<span class="ar bi-ar" dir="rtl" lang="ar">${arH(ar)}</span><span class="bi-en">${esc(en)}</span>`;
const WHINT=['Or write it instead: open "Rule and more" under the sentence and tap "Write it".','أو اكتبها بدلًا من ذلك: افتح «القاعدة والمزيد» تحت الجملة واضغط «اكتبها».'];
const withWriteHint=h=>h+`<div class="sm mut" style="margin-top:6px">${bi(WHINT[0],WHINT[1])}</div>`;
I18N.sentences=['sentences','جملة','Sätze'];I18N.know=['I know this','أعرف هذا','Kenne ich schon'];
I18N.heardL=['heard','سُمع','gehört'];I18N.notHeard=['not heard','لم يُسمع','nicht gehört'];I18N.nextU=['Next','التالي','Weiter'];

// a count of sentences: Arabic first, English beneath, no dot separators
function cntLine(n){const m=uiMode();if(m==='de')return n+' Sätze';return `<bdi>${n}</bdi> <span dir="rtl" lang="ar">جملة</span><i class="en2i">sentences</i>`}
function arOnly(t){return `<span dir="rtl" lang="ar">${arH(t)}</span>`}

const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const NOUNS=new Set();UNITS.forEach(u=>u.items.forEach(it=>it[0].split(/,\s*/).forEach(p=>{const m=p.match(/^(der|die|das)\s+(\p{Lu}[\p{L}-]+)/u);if(m)NOUNS.add(m[2])})));
let L=null,rec=null,route='home',trk='core';
const GLOSS={TYPOS:'Spelling: this word is not in the dictionary.',CASING:'Capital letters: German nouns and sentence starts are capitalised.',GRAMMAR:'Grammar: check endings, articles or verb form.',PUNCTUATION:'Punctuation.',TYPOGRAPHY:'Typography: spacing or quotation marks.',CONFUSED_WORDS:'Two words that are easy to confuse.',COMPOUNDING:'Compound words are written together in German.',STYLE:'Style suggestion, not an error.',REDUNDANCY:'Redundant wording.',SEMANTICS:'Meaning: the words do not fit together.',MISC:'Other suggestion.'};
const app=()=>$('#app');
function navRender(){const n=$('nav.dock');n.classList.add('single');n.innerHTML=`<button id="navbtn" class="navone"><span class="dots">⋯</span><span class="lb">القائمة · Menu</span></button>`;closeNavSheet()}
function closeNavSheet(){const s=document.getElementById('navsheet');if(s)s.remove()}
function openSettings(){infoModal();setTimeout(()=>{const c=document.querySelector('.modal .card')||document.querySelector('.modal');const s=document.getElementById('setblk');if(c&&s)c.scrollTop=Math.max(0,s.offsetTop-16)},120)}
function toggleNavSheet(){const ex=document.getElementById('navsheet');if(ex){ex.remove();return}const d=document.createElement('div');d.id='navsheet';d.className='navsheet';d.innerHTML=[[ 'path',bi('المسار','Path')],['set',bi('الإعدادات','Settings')],['home',bi('الرئيسية','Home')]].map(x=>`<button data-r="${x[0]}">${x[1]}</button>`).join('');document.body.appendChild(d);d.onclick=e=>{const b=e.target.closest('button');if(!b)return;sfx.tap();closeNavSheet();const r=b.dataset.r;if(r==='set')openSettings();else go(r)}}
const sndL=()=>tx('sound')+': '+tx(S.set.snd?'on':'off');const goalL=()=>tx('goal')+': '+S.set.goal+' '+tx('rounds');const langL=()=>tx('lang')+': '+tx(S.set.lang==='de'?'modeDe':S.set.lang==='ae'?'modeAe':'modeAuto');
function go(r){route=r;if(r!=='loop'){stopAll()}render();scrollTo({top:0});$$('nav.dock button').forEach(b=>b.classList.toggle('on',b.dataset.r===r))}
function stopAll(){try{rec&&rec.abort()}catch(e){}rec=null;try{dlgStop()}catch(e){}if(canSpeak){try{speechSynthesis.cancel()}catch(e){}}}
function header(){const st=curStreak();return`<header class="top"><div class="logo"><div class="flag"><b></b><b></b><b></b></div><div>Deutsch-Weg<small>Null bis B2</small></div></div><div class="sp"></div><div class="chip fire hstat" title="Day streak">${ico("flame")} <span>${st}</span><small>أيام</small></div><div class="chip hstat" title="XP, points">${ico("bolt")} <span>${S.xp}</span><small>XP</small></div><button class="icon-b" id="info" aria-label="About">${ico("info")}</button></header>`}
function render(){navRender();const v=route==='home'?home():route==='path'?pathView():route==='loop'?loopView():freeView();app().innerHTML=header()+`<main class="view" id="v">${v}</main>`;$('#info').onclick=infoModal;wire();animRings(app())}
// ---------- HOME ----------
function nextTarget(){let u=unitById(S.cur.u)||UNITS[0],i=Math.min(S.cur.i,u.items.length-1);return{u,i}}
function home(){const t=nextTarget(),it=t.u.items[t.i];const td=S.days[today()]||0,goal=S.set.goal;const h=new Date().getHours();const gr=tx(h<11?'morning':h<18?'day':'evening');
const days=[...Array(7)].map((_,k)=>{const d=new Date();d.setDate(d.getDate()-(6-k));const key=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');return{n:S.days[key]||0,l:['S','M','T','W','T','F','S'][d.getDay()]}});const mx=Math.max(5,...days.map(d=>d.n));
const tot=UNITS.reduce((a,u)=>a+u.items.length,0),dn=UNITS.reduce((a,u)=>a+unitDone(u.id),0);
const rev=Object.entries(S.items).filter(([k,v])=>v.n>0&&v.m===0).length;
const lv=LEVELS.map(l=>{const p=levelProg(l.id);return`<div>${ringSVG(p.t?p.d/p.t:0,64,7,'url(#g)',l.id==='F'?'F':l.id==='S0'?'0':l.id,'')}<div style="margin-top:4px">${p.d}/${p.t}</div></div>`}).join('');
return`<div class="grid two"><div class="grid"><div class="card"><div class="hero">${ringSVG(Math.min(1,td/goal),104,10,'url(#g)',td,'of '+goal+' today')}<div><h1><span class="gt">${gr}</span><span class="nm">Ahmed</span></h1><div class="mut">${td>=goal?tx('goalDone'):bi('Complete '+(goal-td)+' more round'+(goal-td===1?'':'s')+' to hit today\'s goal.','أكمل '+(goal-td)+' من الجولات لتبلغ هدف اليوم.')}</div></div></div>
<button class="cont" id="cont"><div class="k">${lvName(t.u.lvl)}${t.u.trk==='health'?' · '+tx('health'):''}</div><div class="t">${esc(t.u.t)}</div><div class="mut">${esc(it[0])}</div></button>
${rev?`<button class="btn ghost block" id="rev" style="margin-top:10px">${bi('Review '+rev+' sentence'+(rev>1?'s':'')+' you attempted but have not written correctly yet','راجع '+rev+' من الجمل التي حاولتها ولم تكتبها بشكل صحيح بعد')}</button>`:''}</div>
<div class="card"><h2>${tx('yourPath')}</h2><div class="lv">${lv}</div><div class="bar"><i style="width:${dn/tot*100}%"></i></div><div class="sm mut">${bi(dn+' of '+tot+' sentences completed once or more. B2 is the target.','أنجزت '+dn+' من '+tot+' جملة مرة واحدة على الأقل. الهدف هو B2.')}</div></div></div>
<div class="grid"><div class="card"><h2>${tx('week')}</h2><div class="week">${days.map((d,k)=>`<div><i class="${d.n?'on':''}" style="height:${Math.max(6,d.n/mx*58)}px;animation-delay:${k*70}ms"></i>${d.l}</div>`).join('')}</div>
<div class="stat"><div><b>${curStreak()}</b><span>${tx('streak')}</span></div><div><b>${S.best}</b><span>${tx('best')}</span></div><div><b>${S.xp}</b><span>XP</span></div></div></div>
<div class="card"><h2>${tx('how')}</h2><ul class="pl sm"><li>${bi('Read the sentence. Tap any word to hear it.','اقرأ الجملة. المس أي كلمة لتسمعها.')}</li><li>${bi('Listen at normal or slow speed.','استمع بسرعة عادية أو بطيئة.')}</li><li>${bi('Speak it and see every word marked.','انطقها وشاهد كل كلمة وعليها علامة.')}</li><li>${bi('Write it from memory and get each mistake explained.','اكتبها من الذاكرة واقرأ شرح كل خطأ.')}</li></ul><div class="mut sm">${bi('Start from Stage 0 if you are at zero. You can skip any unit you already know from the path.','ابدأ من المرحلة صفر إذا كنت مبتدئًا. يمكنك تخطي أي وحدة تعرفها من صفحة المسار.')}</div></div></div></div>`}
// ---------- PATH ----------
function pathView(){let h=`<div class="seg"><button data-t="core" class="${trk==='core'?'on':''}">${tx('core')}</button><button data-t="health" class="${trk==='health'?'on':''}">${tx('health')}</button></div>`;
if(trk==='core'&&levelProg('F').d<levelProg('F').t)h+=`<div class="card" style="margin-bottom:6px">${bi('Starting from zero? Start with Stage 0, then the Foundations, in order. Already know a unit? Use "I know this" to skip it.','تبدأ من الصفر؟ ابدأ بالمرحلة صفر ثم الأساسيات بالترتيب. تعرف وحدة بالفعل؟ استخدم «أعرف هذا» لتخطيها.')}</div>`;
if(trk==='health')h+=`<div class="card" style="margin-bottom:6px">${bi('Health track. Vocabulary and sentences you will meet in a German hospital or at a health-IT employer. It starts at A1 and runs alongside the core path. Do Stage 0 and the Foundations in Core first.','مسار الصحة: مفردات وجمل ستقابلها في مستشفى ألماني أو عند جهة عمل في تقنية الصحة. يبدأ من A1 ويسير بجانب المسار الأساسي. أنهِ المرحلة صفر والأساسيات في المسار الأساسي أولًا.')}</div>`;
const cur=nextTarget().u.id;
LEVELS.forEach(l=>{const us=UNITS.filter(u=>u.lvl===l.id&&u.trk===trk);if(!us.length)return;const p=levelProg(l.id,trk);h+=`<div class="lvhead"><b>${lvName(l.id)}</b><span class="mut sm">${esc(l.sub)}</span></div><div class="bar"><i style="width:${p.t?p.d/p.t*100:0}%"></i></div><div class="sm mut">${cntLine(p.d+' / '+p.t)}</div><div class="path">${us.map((u,k)=>{const d=unitDone(u.id),n=u.items.length;return`<button class="node ${d===n?'done':''} ${u.id===cur?'cur':''}" data-u="${u.id}" style="animation-delay:${k*60}ms"><div class="nrow">${ringSVG(d/n,52,6,'url(#g)',d===n?'✓':d,'')}<div class="ntx"><div class="t">${esc(u.t)}</div><div class="s">${cntLine(n)}${u.trk==='health'?'<i class="tagh">'+arOnly('الصحة')+'</i>':''}</div></div></div>${d<n?`<span class="skipb" data-k="${u.id}">${tx('know')}</span>`:''}</button>`}).join('')}</div>`});
const pend=PENDING.filter(u=>u.trk===trk).length;const pmsg=pend>0?bi('Still being built. Only units that are checked and have Arabic explanations are shown. '+(trk==='core'?'Stage 0 and A1 come first, then A2, B1 and B2.':'The health track starts at A1 and grows with the core path.')+' '+pend+' more units are in preparation and are not shown yet.','ما زال البناء مستمرًا. لا تظهر هنا إلا الوحدات التي روجعت وفيها شرح بالعربية. '+(trk==='core'?'تأتي المرحلة صفر وA1 أولًا، ثم A2 وB1 وB2.':'يبدأ مسار الصحة من A1 وينمو مع المسار الأساسي.')+' هناك '+pend+' وحدات أخرى قيد الإعداد ولم تظهر بعد.'):bi('Every unit through B2 is here. A second review pass over the grammar and the Arabic is still running.','كل الوحدات حتى B2 موجودة هنا. وما زالت مراجعة ثانية للقواعد والعربية جارية.');h+=`<div class="card" style="margin-top:22px">${pmsg}</div>`;
return h}
// ---------- DIALOGUE ITEMS (A2 listening) ----------
const DLGS=[{
 id:'dlg-a2-01',lvl:'A2',trk:'core',t:'حوار · Am Empfang',audio:'dlg-a2-01.b64',"sec":25.36,"desc":"حوار على استقبال عيادة. بدون نص حتى الآن.","descEn":"A conversation at a reception desk. No text yet.",
 off:[0,4162,5698,9499,13979,15738,20090,22371],
 turns:[
  ['A','Guten Morgen. Ich habe um zehn Uhr einen Termin bei Doktor Weber.','Good morning. I have an appointment with Dr Weber at ten.','صباح الخير، عندي موعد مع دكتور فيبر الساعة عشرة.'],
  ['B','Wie heißen Sie bitte?','What is your name, please?','اسم حضرتك إيه؟'],
  ['A','Ahmed Alaa. Ich habe den Termin gestern am Telefon gemacht.','Ahmed Alaa. I made the appointment on the phone yesterday.','أحمد علاء. أنا عملت الموعد أمس على التليفون.'],
  ['B','Moment, ich schaue nach. Ich finde Sie nicht. Haben Sie die Überweisung dabei?','One moment, let me check. I cannot find you. Do you have the referral with you?','لحظة، أشوف. مش لاقي حضرتك. معاك ورقة التحويل؟'],
  ['A','Ja, hier bitte.','Yes, here you are.','أيوه، اتفضلي.'],
  ['B','Danke. Warten Sie bitte im zweiten Stock, Zimmer zweihundertvierzehn.','Thank you. Please wait on the second floor, room two hundred and fourteen.','شكرًا. استنى من فضلك في الدور التاني، أوضة مية وأربعتاشر.'],
  ['A','Entschuldigung, wo ist der Aufzug?','Excuse me, where is the lift?','لو سمحتي، الأسانسير فين؟'],
  ['B','Gleich links, hinter der Kaffeemaschine.','Just on the left, behind the coffee machine.','على الشمال على طول، ورا ماكينة القهوة.']
 ],
 qs:[
  {q:'Wo soll Ahmed warten?',en:'Where should Ahmed wait?',opts:['Im Erdgeschoss','Im zweiten Stock, Zimmer 214','Vor der Kaffeemaschine'],a:1},
  {q:'Was braucht die Frau am Empfang von ihm?',en:'What does the woman at reception need from him?',opts:['Seinen Ausweis','Die Überweisung','Seine Telefonnummer'],a:1}
 ],
 ar:'أحمد عنده موعد مع دكتور فيبر الساعة عشرة. الموظفة مش لاقية اسمه في النظام، فبتطلب منه ورقة التحويل، وبعدين تدله على مكان الانتظار وعلى الأسانسير.',
 vocab:[['der Termin','الموعد'],['die Überweisung','ورقة التحويل'],['der Aufzug','الأسانسير'],['der zweite Stock','الدور التاني'],['warten','يستنى']],
 gram:[['أمر الاحترام: الفعل ثم Sie','Warten Sie bitte im zweiten Stock.','استنى من فضلك في الدور التاني.'],['سؤال بـ wo: الأداة ثم الفعل','Wo ist der Aufzug?','الأسانسير فين؟']],
 street:[
  ['Wie heißen Sie bitte?','Wie war noch mal Ihr Name?','اسم حضرتك إيه تاني؟'],
  ['Moment, ich schaue nach.','Moment mal, ich guck mal nach.','لحظة، أشوف.'],
  ['Haben Sie die Überweisung dabei?','… haben Sie die Überweisung dabei, ne?','معاك ورقة التحويل، صح؟']
 ]
},{id:'dlg-a2-02',lvl:'A2',trk:'core',t:'حوار · In der Apotheke',audio:'dlg-a2-02.b64',"sec":23.03,"desc":"حوار في صيدلية. بدون نص حتى الآن.","descEn":"A conversation in a pharmacy. No text yet.",
 off:[0,3361,5009,9716,13156,15344,18416,19977],
 turns:[
  ['A','Guten Tag. Ich brauche etwas gegen Halsschmerzen.','Good afternoon. I need something for a sore throat.','نهارك سعيد. محتاج حاجة لالتهاب الزور.'],
  ['B','Haben Sie auch Fieber?','Do you have a fever too?','عندك سخونية كمان؟'],
  ['A','Ja, seit gestern Abend. Ich habe schon Tee getrunken, aber es hilft nicht.','Yes, since last night. I have already drunk tea, but it does not help.','أيوه، من إمبارح بالليل. شربت شاي كتير بس مش بيفيد.'],
  ['B','Nehmen Sie diese Tabletten, dreimal am Tag nach dem Essen.','Take these tablets, three times a day after meals.','خد الأقراص دي، تلات مرات في اليوم بعد الأكل.'],
  ['A','Wie viele sind in der Packung?','How many are in the pack?','في كام قرص في العلبة؟'],
  ['B','Zwanzig. Die Kasse ist vorne rechts.','Twenty. The till is at the front on the right.','عشرين. الكاشير قدام على اليمين.'],
  ['A','Was kostet das?','How much does that cost?','بكام ده؟'],
  ['B','Vier Euro fünfzig, rezeptfrei.','Four euros fifty, no prescription needed.','أربعة يورو وخمسين، من غير وصفة.']
 ],
 qs:[
  {q:'Wie oft soll er die Tabletten nehmen?',en:'How often should he take the tablets?',opts:['Einmal am Tag','Dreimal am Tag nach dem Essen','Nur abends'],a:1},
  {q:'Was kostet die Packung?',en:'What does the pack cost?',opts:['Vier Euro fünfzig','Zehn Euro','Nichts, es ist kostenlos'],a:0}
 ],
 ar:'أحمد في الصيدلية بيطلب حاجة لالتهاب الزور. الصيدلانية بتسأله لو عنده سخونية، وبتديله أقراص يتناولها تلات مرات في اليوم بعد الأكل. العلبة فيها عشرين قرص، والكاشير قدام على اليمين، والثمن أربعة يورو وخمسين من غير وصفة.',
 vocab:[['die Halsschmerzen','التهاب الزور'],['das Fieber','السخونية'],['die Tablette','القرص'],['die Packung','العلبة'],['rezeptfrei','من غير وصفة'],['die Kasse','الكاشير']],
 gram:[['أمر الاحترام: Nehmen Sie…','Nehmen Sie diese Tabletten.','خد الأقراص دي.'],['السؤال عن الكمية: Wie viele','Wie viele sind in der Packung?','في كام قرص في العلبة؟'],['الماضي التام: haben ثم التصريف الثالث','Ich habe schon Tee getrunken.','شربت شاي بالفعل.']],
 street:[
  ['Ich brauche etwas gegen Halsschmerzen.','Ich brauch was gegen Halsschmerzen.','محتاج حاجة للزور.'],
  ['Was kostet das?','Was macht das?','بكام ده؟'],
  ['Vier Euro fünfzig, rezeptfrei.','Vier fünfzig, rezeptfrei.','أربعة يورو وخمسين، من غير وصفة.']
 ]}
,{"id":"dlg-a2-03","lvl":"A2","trk":"core","t":"حوار · Beim Arzt","audio":"dlg-a2-03.b64","sec":23.15,"desc":"حوار في عيادة دكتور. بدون نص حتى الآن.","descEn":"A conversation at the doctor's practice. No text yet.","turns":[["A","Guten Tag. Ich habe einen Termin um zehn Uhr.","Good morning. I have an appointment at ten o'clock.","نهارك سعيد. عندي ميعاد الساعة عشرة."],["B","Ihr Name bitte, und die Versichertenkarte.","Your name, please, and your insurance card.","اسمك لو سمحت، وكارنيه التأمين."],["A","Ahmed Alaa. Ich habe seit drei Tagen Rückenschmerzen.","Ahmed Alaa. I have had back pain for three days.","أحمد علاء. عندي ألم في الضهر من تلات أيام."],["B","Wo genau tut es weh?","Where exactly does it hurt?","فين بالظبط اللي بيوجعك؟"],["A","Unten rechts. Ich habe letzte Woche schwer gehoben.","Lower right. I lifted something heavy last week.","تحت على اليمين. شلت حاجة تقيلة الأسبوع اللي فات."],["B","Dann schreibe ich Sie krank. Bleiben Sie zwei Tage im Bett.","Then I will sign you off sick. Stay in bed for two days.","يبقى هكتبلك إجازة مرضية. اقعد في السرير يومين."],["A","Brauche ich ein Rezept?","Do I need a prescription?","محتاج روشتة؟"],["B","Ja, ich schicke es an die Apotheke.","Yes, I will send it to the pharmacy.","أيوه، هبعتها للصيدلية."]],"qs":[{"q":"Warum ist Ahmed beim Arzt?","en":"Why is Ahmed at the doctor?","opts":["Er hat Fieber","Er hat Rückenschmerzen","Er braucht eine Brille"],"a":1},{"q":"Was soll Ahmed zu Hause machen?","en":"What should Ahmed do at home?","opts":["Zwei Tage im Bett bleiben","Viel Sport machen","Sofort ins Krankenhaus gehen"],"a":0}],"ar":"أحمد رايح للدكتورة وعنده ميعاد الساعة عشرة. بيديها كارنيه التأمين، وبيقولها إن عنده ألم في الضهر من تلات أيام، لأنه شال حاجة تقيلة الأسبوع اللي فات. الدكتورة بتكتبله إجازة مرضية وتقوله يقعد في السرير يومين، وبتبعتله الروشتة على الصيدلية.","vocab":[["die Rückenschmerzen","ألم في الضهر"],["der Termin","الميعاد"],["die Versichertenkarte","كارنيه التأمين"],["das Rezept","الروشتة"],["krank schreiben","يكتبله إجازة مرضية"],["die Praxis","العيادة"]],"gram":[["الماضي التام: haben + التصريف الثالث","Ich habe letzte Woche schwer gehoben.","أنا شلت حاجة تقيلة الأسبوع اللي فات."],["الطلب بصيغة الاحترام: Bleiben Sie…","Bleiben Sie zwei Tage im Bett.","اقعد في السرير يومين."],["حرف الجر seit مع المدة","Ich habe seit drei Tagen Rückenschmerzen.","عندي ألم في الضهر من تلات أيام."]],"street":[["Ich habe Rückenschmerzen.","Ich hab Rücken.","عندي ألم في الضهر."],["Wo genau tut es weh?","Wo tut's denn weh?","فين بالظبط اللي بيوجعك؟"],["Kommen Sie am Montag wieder.","Kommen Sie Montag nochmal vorbei.","تعالى تاني يوم الاتنين."]],"off":[0,3024,6336,9929,11769,15118,18702,20274]},{"id":"dlg-a2-04","lvl":"A2","trk":"core","t":"حوار · Im Krankenhaus","audio":"dlg-a2-04.b64","sec":24.8,"desc":"حوار في مستشفى. بدون نص حتى الآن.","descEn":"A conversation in a hospital. No text yet.","turns":[["A","Guten Tag. Ich suche die Station 3B.","Good morning. I am looking for ward 3B.","نهارك سعيد. بدور على القسم 3B."],["B","Dritter Stock. Nehmen Sie den Aufzug dort hinten.","Third floor. Take the lift back there.","الدور التالت. خد الأسانسير اللي ورا."],["A","Danke. Wo ist das Zimmer von Frau Weber?","Thank you. Where is Mrs Weber's room?","شكرًا. فين أوضة مدام فيبر؟"],["B","Zimmer 312. Links am Ende des Gangs.","Room 312. On the left at the end of the corridor.","أوضة 312. على الشمال في آخر الممر."],["A","Darf ich sie jetzt besuchen?","May I visit her now?","أقدر أزورها دلوقتي؟"],["B","Ja, bis achtzehn Uhr. Sie hat heute viel Besuch gehabt.","Yes, until six in the evening. She has had a lot of visitors today.","أيوه، لحد ستة بالليل. كان عندها زوار كتير النهاردة."],["A","Ich bin ihr Neffe, Ahmed Alaa.","I am her nephew, Ahmed Alaa.","أنا ابن أختها، أحمد علاء."],["B","Dann tragen Sie sich bitte hier ein.","Then please sign in here.","يبقى سجّل اسمك هنا لو سمحت."]],"qs":[{"q":"Wo liegt die Station 3B?","en":"Where is ward 3B?","opts":["Im Erdgeschoss","Im dritten Stock","Im Keller"],"a":1},{"q":"Bis wann darf Ahmed bleiben?","en":"Until when may Ahmed stay?","opts":["Bis achtzehn Uhr","Bis zwanzig Uhr","Bis sechzehn Uhr"],"a":0}],"ar":"أحمد في المستشفى وبيدور على القسم 3B عشان يزور مدام فيبر. الموظفة بتقوله يطلع بالأسانسير للدور التالت، والأوضة 312 على الشمال في آخر الممر. هو ابن أختها، فبيسجّل اسمه في الدفتر، ويقدر يقعد لحد ستة بالليل.","vocab":[["die Station","القسم في المستشفى"],["der Aufzug","الأسانسير"],["der Gang","الممر"],["der Besuch","الزيارة والزوار"],["sich eintragen","يسجّل اسمه"],["der Neffe","ابن الأخت أو الأخ"]],"gram":[["الماضي التام: hat … gehabt","Sie hat heute viel Besuch gehabt.","كان عندها زوار كتير النهاردة."],["الأمر المهذب: tragen Sie sich ein","Tragen Sie sich bitte hier ein.","سجّل اسمك هنا لو سمحت."],["الطوابق: dritter Stock","Dritter Stock.","الدور التالت."]],"street":[["Ich suche die Station 3B.","Ich such die Station 3B.","بدور على القسم 3B."],["Nehmen Sie den Aufzug dort hinten.","Nehmen Sie den Aufzug da hinten.","خد الأسانسير اللي ورا."],["Wo ist das Zimmer von Frau Weber?","Wo is'n das Zimmer von der Weber?","فين أوضة مدام فيبر؟"]],"off":[0,3175,6599,9646,13870,15930,20186,22571]},{"id":"dlg-a2-05","lvl":"A2","trk":"core","t":"حوار · Am Telefon: Termin machen","audio":"dlg-a2-05.b64","turns":[["A","Guten Tag. Ich brauche einen Termin.","Good morning. I need an appointment.","نهارك سعيد. محتاج ميعاد."],["B","Sind Sie schon Patient bei uns?","Are you already a patient with us?","إنت مريض عندنا قبل كده؟"],["A","Nein, ich bin neu hier.","No, I am new here.","لأ، أنا جديد هنا."],["B","Wie heißen Sie bitte?","What is your name, please?","اسمك إيه لو سمحت؟"],["A","Ahmed Alaa. Ich bin letzte Woche umgezogen.","Ahmed Alaa. I moved here last week.","أحمد علاء. أنا اتنقلت سكني الأسبوع اللي فات."],["B","Passt Ihnen Mittwoch um neun Uhr?","Does Wednesday at nine suit you?","يوم الأربع الساعة تسعة يناسبك؟"],["A","Lieber später, so um elf.","Later, please, around eleven.","أفضل بعدين، حوالي حداشر."],["B","Gut, Mittwoch elf Uhr. Bringen Sie Ihre Karte mit.","Good, Wednesday eleven. Bring your card with you.","تمام، الأربع الساعة حداشر. هات الكارنيه معاك."]],"qs":[{"q":"Wann hat Ahmed den Termin?","en":"When is Ahmed's appointment?","opts":["Am Montag um neun","Am Mittwoch um elf","Am Freitag um zehn"],"a":1},{"q":"Was soll Ahmed mitbringen?","en":"What should Ahmed bring?","opts":["Seine Versichertenkarte","Sein Rezept","Seinen Pass"],"a":0}],"ar":"أحمد بيكلم عيادة دكتور كلاين عشان يحجز ميعاد. هو مريض جديد، فبيسألوه على اسمه، وبيقول إنه اتنقل سكنه الأسبوع اللي فات. في الآخر بياخد ميعاد يوم الأربع الساعة حداشر، ولازم يجيب كارنيه التأمين معاه.","vocab":[["der Termin","الميعاد"],["der Patient","المريض"],["umziehen","ينقل سكنه"],["die Karte","الكارنيه"],["mitbringen","يجيب معاه"],["später","بعدين"]],"gram":[["الماضي التام مع sein: bin … umgezogen","Ich bin letzte Woche umgezogen.","أنا اتنقلت سكني الأسبوع اللي فات."],["السؤال عن الموافقة: Passt Ihnen …?","Passt Ihnen Mittwoch um neun Uhr?","يوم الأربع الساعة تسعة يناسبك؟"],["التفضيل: lieber","Lieber später, so um elf.","أفضل بعدين، حوالي حداشر."]],"street":[["Ich brauche einen Termin.","Ich brauch einen Termin.","محتاج ميعاد."],["Passt Ihnen Mittwoch um neun Uhr?","Geht Mittwoch um neun?","يوم الأربع تسعة ينفع؟"],["Bringen Sie Ihre Karte mit.","Bringen Sie Ihre Karte mit, ja?","هات الكارنيه معاك."]],"off":[0,2734,5326,7328,8912,12191,14527,16808],"sec":20.31,"descEn":"A phone call to a doctor's practice. No text yet.","desc":"مكالمة تليفون مع عيادة. بدون نص حتى الآن."},{"id":"dlg-a2-06","lvl":"A2","trk":"core","t":"حوار · Wohnung besichtigen","audio":"dlg-a2-06.b64","sec":24.24,"desc":"حوار وأحمد بيعاين شقة. بدون نص حتى الآن.","descEn":"A conversation while viewing a flat. No text yet.","turns":[["A","Guten Tag, ich komme wegen der Wohnung.","Good morning, I am here about the flat.","نهارك سعيد، أنا جاي بخصوص الشقة."],["B","Ja, kommen Sie rein. Zwei Zimmer, Küche, Bad.","Yes, come in. Two rooms, kitchen, bathroom.","أيوه، اتفضل ادخل. أوضتين ومطبخ وحمام."],["A","Wie groß ist sie?","How big is it?","مساحتها قد إيه؟"],["B","Fünfundfünfzig Quadratmeter. Der Balkon ist neu.","Fifty-five square metres. The balcony is new.","خمسة وخمسين متر. البلكونة جديدة."],["A","Und was kostet die Miete?","And what does the rent cost?","والإيجار بكام؟"],["B","Neunhundert Euro warm.","Nine hundred euros including heating.","تسعميت يورو شامل التدفئة."],["A","Das ist etwas viel. Ich habe letzte Woche zwei andere Wohnungen gesehen.","That is a bit much. I saw two other flats last week.","ده كتير شوية. أنا شفت شقتين تانيين الأسبوع اللي فات."],["B","Die sind aber kleiner. Wollen Sie die Wohnung nehmen?","But those are smaller. Do you want to take the flat?","بس دول أصغر. هتاخد الشقة؟"]],"qs":[{"q":"Wie viele Zimmer hat die Wohnung?","en":"How many rooms does the flat have?","opts":["Zwei","Drei","Vier"],"a":0},{"q":"Was kostet die Miete?","en":"What does the rent cost?","opts":["Siebenhundert Euro","Neunhundert Euro warm","Eintausend Euro kalt"],"a":1}],"ar":"أحمد بيروح يعاين شقة. فيها أوضتين ومطبخ وحمام، مساحتها خمسة وخمسين متر، والبلكونة جديدة. الإيجار تسعميت يورو شامل التدفئة، وأحمد شايف إنه غالي شوية، لأنه شاف شقتين تانيين الأسبوع اللي فات، لكن صاحب الشقة بيقوله إن دول أصغر.","vocab":[["die Wohnung","الشقة"],["die Miete","الإيجار"],["warm","شامل التدفئة"],["der Balkon","البلكونة"],["der Quadratmeter","المتر المربع"],["die Besichtigung","المعاينة"]],"gram":[["الماضي التام: habe … gesehen","Ich habe letzte Woche zwei Wohnungen gesehen.","أنا شفت شقتين الأسبوع اللي فات."],["السؤال عن المساحة: Wie groß ist sie?","Wie groß ist sie?","مساحتها قد إيه؟"],["warm و kalt في الإيجار","Neunhundert Euro warm.","تسعميت يورو شامل التدفئة."]],"street":[["Ich komme wegen der Wohnung.","Ich komm wegen der Wohnung.","أنا جاي بخصوص الشقة."],["Das ist etwas viel.","Das ist ein bisschen viel.","ده كتير شوية."],["Wollen Sie die Wohnung nehmen?","Na, nehmen Sie sie?","ها، هتاخدها؟"]],"off":[0,2548,6116,7909,12405,14523,16571,21139]},{"id":"dlg-a2-07","lvl":"A2","trk":"core","t":"حوار · Im Supermarkt","audio":"dlg-a2-07.b64","sec":20.11,"desc":"حوار في سوبر ماركت. بدون نص حتى الآن.","descEn":"A conversation in a supermarket. No text yet.","turns":[["A","Entschuldigung, wo finde ich die Milch?","Excuse me, where do I find the milk?","لو سمحت، ألاقي اللبن فين؟"],["B","Hinten links, neben dem Käse.","Back left, next to the cheese.","ورا على الشمال، جنب الجبنة."],["A","Danke. Haben Sie auch frisches Brot?","Thank you. Do you also have fresh bread?","شكرًا. عندكم عيش طازة كمان؟"],["B","Ja, aber nur bis achtzehn Uhr.","Yes, but only until six in the evening.","أيوه، بس لحد ستة بالليل."],["A","Ich habe gestern keins mehr bekommen.","I did not get any yesterday.","أنا ما لقيتش ولا واحد إمبارح."],["B","Heute ist noch viel da. Brauchen Sie eine Tüte?","There is plenty today. Do you need a bag?","النهاردة لسه فيه كتير. محتاج كيس؟"],["A","Nein danke, ich habe eine Tasche dabei.","No thank you, I have a bag with me.","لأ شكرًا، معايا شنطة."],["B","Gut. Die Kasse ist vorne rechts.","Good. The till is at the front on the right.","تمام. الكاشير قدام على اليمين."]],"qs":[{"q":"Wo steht die Milch?","en":"Where is the milk?","opts":["Vorne rechts","Hinten links, neben dem Käse","Neben der Kasse"],"a":1},{"q":"Bis wann gibt es frisches Brot?","en":"Until when is there fresh bread?","opts":["Bis achtzehn Uhr","Bis zwanzig Uhr","Den ganzen Tag"],"a":0}],"ar":"أحمد بيسأل على اللبن في السوبر ماركت، والموظف بيقوله ورا على الشمال جنب الجبنة. العيش الطازة بيخلص الساعة ستة بالليل، وأحمد ما لقيش عيش إمبارح، بس النهاردة لسه فيه كتير. الكاشير قدام على اليمين.","vocab":[["die Milch","اللبن"],["der Käse","الجبنة"],["das Brot","العيش"],["die Tüte","الكيس"],["die Kasse","الكاشير"],["frisch","طازة"]],"gram":[["الماضي التام: habe … bekommen","Ich habe gestern keins mehr bekommen.","أنا ما لقيتش ولا واحد إمبارح."],["السؤال عن المكان: Wo finde ich …?","Wo finde ich die Milch?","ألاقي اللبن فين؟"],["keins بدل الاسم المحذوف","Ich habe gestern keins mehr bekommen.","ما لقيتش ولا واحد."]],"street":[["Wo finde ich die Milch?","Wo steht die Milch?","اللبن فين؟"],["Brauchen Sie eine Tüte?","Brauchen Sie 'ne Tüte?","محتاج كيس؟"],["Die Kasse ist vorne rechts.","Die Kasse is vorne rechts.","الكاشير قدام على اليمين."]],"off":[0,2350,4719,7348,9652,11921,14993,17645]},{"id":"dlg-a2-08","lvl":"A2","trk":"core","t":"حوار · Am Bahnhof","audio":"dlg-a2-08.b64","sec":21.03,"desc":"حوار في محطة القطر. بدون نص حتى الآن.","descEn":"A conversation at the train station. No text yet.","turns":[["A","Entschuldigung, wann fährt der nächste Zug nach Köln?","Excuse me, when does the next train to Cologne leave?","لو سمحت، القطر الجاي على كولونيا بيقوم إمتى؟"],["B","Um vierzehn Uhr zwanzig, von Gleis drei.","At two twenty in the afternoon, from platform three.","الساعة اتنين وعشرين بعد الضهر، من رصيف تلاتة."],["A","Muss ich umsteigen?","Do I have to change trains?","لازم أغيّر قطر؟"],["B","Nein, der Zug fährt direkt.","No, the train goes direct.","لأ، القطر مباشر."],["A","Wie lange dauert die Fahrt?","How long does the journey take?","المشوار بياخد قد إيه؟"],["B","Etwa eine Stunde und zwanzig Minuten.","About an hour and twenty minutes.","حوالي ساعة وعشرين دقيقة."],["A","Ich habe gestern online eine Fahrkarte gekauft.","I bought a ticket online yesterday.","أنا اشتريت تذكرة أونلاين إمبارح."],["B","Dann zeigen Sie sie beim Schaffner. Gute Reise!","Then show it to the conductor. Have a good trip!","يبقى وريها للمساعد. رحلة سعيدة!"]],"qs":[{"q":"Von welchem Gleis fährt der Zug?","en":"From which platform does the train leave?","opts":["Gleis eins","Gleis drei","Gleis fünf"],"a":1},{"q":"Muss Ahmed umsteigen?","en":"Does Ahmed have to change trains?","opts":["Nein, der Zug fährt direkt","Ja, einmal in Bonn","Ja, zweimal"],"a":0}],"ar":"أحمد بيسأل في المحطة على القطر اللي بيروح كولونيا. القطر بيقوم الساعة اتنين وعشرين بعد الضهر من رصيف تلاتة، ومش محتاج يغيّر لأنه مباشر. المشوار بياخد ساعة وعشرين دقيقة تقريبًا، وهو كان اشترى التذكرة أونلاين إمبارح، فبيقلّه يوريها للمساعد.","vocab":[["der Zug","القطر"],["das Gleis","الرصيف"],["umsteigen","يغيّر قطر"],["die Fahrkarte","التذكرة"],["der Schaffner","مساعد القطر"],["die Fahrt","المشوار"]],"gram":[["الماضي التام: habe … gekauft","Ich habe gestern online eine Fahrkarte gekauft.","أنا اشتريت تذكرة أونلاين إمبارح."],["السؤال عن الوقت: Wann fährt …?","Wann fährt der nächste Zug nach Köln?","القطر الجاي على كولونيا بيقوم إمتى؟"],["المدة: Wie lange dauert …?","Wie lange dauert die Fahrt?","المشوار بياخد قد إيه؟"]],"street":[["Wann fährt der nächste Zug nach Köln?","Wann geht der nächste Zug nach Köln?","القطر الجاي على كولونيا إمتى؟"],["Muss ich umsteigen?","Muss ich umsteigen, oder?","لازم أغيّر ولا إيه؟"],["Gute Reise!","Gute Fahrt!","رحلة سعيدة!"]],"off":[0,3152,6288,8081,10417,12349,14973,17881]},{"id":"dlg-a2-09","lvl":"A2","trk":"core","t":"حوار · Im Restaurant","audio":"dlg-a2-09.b64","sec":24.79,"desc":"حوار في مطعم. بدون نص حتى الآن.","descEn":"A conversation in a restaurant. No text yet.","turns":[["A","Guten Abend. Haben Sie einen Tisch für zwei?","Good evening. Do you have a table for two?","مساء الخير. عندكم طرابيزة لاتنين؟"],["B","Ja, am Fenster. Möchten Sie die Karte?","Yes, by the window. Would you like the menu?","أيوه، جنب الشباك. تحب الفيش؟"],["A","Danke. Was empfehlen Sie heute?","Thank you. What do you recommend today?","شكرًا. بتقترح إيه النهاردة؟"],["B","Der Fisch ist frisch. Er kommt aus dem See.","The fish is fresh. It comes from the lake.","السمك طازة. جاي من البحيرة."],["A","Ich nehme den Fisch. Und einen Apfelsaft.","I will have the fish. And an apple juice.","هاخد السمك. وعصير تفاح."],["B","Sehr gern. Zahlen Sie zusammen oder getrennt?","Very good. Are you paying together or separately?","تمام. هتحسبوا مع بعض ولا كل واحد لوحده؟"],["A","Zusammen, bitte. Ich habe letzte Woche hier gut gegessen.","Together, please. I ate well here last week.","مع بعض لو سمحت. أنا أكلت كويس هنا الأسبوع اللي فات."],["B","Das freut mich. Ich bringe die Rechnung.","I am glad to hear it. I will bring the bill.","ده يفرحني. هجيبلك الحساب."]],"qs":[{"q":"Was empfiehlt der Kellner?","en":"What does the waiter recommend?","opts":["Das Fleisch","Den Fisch","Die Suppe"],"a":1},{"q":"Wie möchte Ahmed zahlen?","en":"How does Ahmed want to pay?","opts":["Zusammen, bitte","Getrennt","Er weiß es noch nicht"],"a":0}],"ar":"أحمد في المطعم مع حد تاني وبيطلب طرابيزة. الويتر بيقوله فيه طرابيزة جنب الشباك وبيجيبله الفيش. النهاردة بيقترح عليه السمك لأنه طازة وجاي من البحيرة، وأحمد بياخده مع عصير تفاح. في الآخر بيحسبوا مع بعض، وأحمد بيقوله إنه أكل كويس هنا الأسبوع اللي فات.","vocab":[["der Tisch","الطرابيزة"],["die Karte","الفيش"],["empfehlen","يقترح"],["der Fisch","السمك"],["getrennt","كل واحد لوحده"],["die Rechnung","الحساب"]],"gram":[["الماضي التام: habe … gegessen","Ich habe letzte Woche hier gut gegessen.","أنا أكلت كويس هنا الأسبوع اللي فات."],["الطلب: Ich nehme …","Ich nehme den Fisch.","هاخد السمك."],["zusammen و getrennt","Zahlen Sie zusammen oder getrennt?","هتحسبوا مع بعض ولا كل واحد لوحده؟"]],"street":[["Haben Sie einen Tisch für zwei?","Haben Sie einen Tisch für zwei frei?","فيه طرابيزة لاتنين؟"],["Was empfehlen Sie heute?","Was ist heute gut?","إيه الحلو النهاردة؟"],["Die Rechnung, bitte.","Zahlen, bitte!","الحساب لو سمحت."]],"off":[0,3001,5897,8688,11616,14710,17974,21764]},{"id":"dlg-a2-10","lvl":"A2","trk":"core","t":"حوار · Beim Amt: Anmeldung","audio":"dlg-a2-10.b64","sec":24.17,"desc":"حوار في مكتب التسجيل. بدون نص حتى الآن.","descEn":"A conversation at the registration office. No text yet.","turns":[["A","Guten Tag. Ich möchte mich anmelden.","Good morning. I would like to register.","نهارك سعيد. أنا عايز أسجّل نفسي."],["B","Haben Sie einen Termin?","Do you have an appointment?","عندك ميعاد؟"],["A","Ja, um neun Uhr dreißig.","Yes, at half past nine.","أيوه، الساعة تسعة ونص."],["B","Ihre Papiere, bitte. Und die Wohnungsgeberbestätigung.","Your papers, please. And the landlord confirmation.","أوراقك لو سمحت. وإقرار صاحب الشقة."],["A","Hier bitte. Ich bin vor zwei Wochen eingezogen.","Here you are. I moved in two weeks ago.","اتفضل. أنا اتنقلت للشقة من أسبوعين."],["B","Gut. Wie viele Personen wohnen in der Wohnung?","Good. How many people live in the flat?","تمام. كام واحد ساكن في الشقة؟"],["A","Zwei. Meine Frau und ich.","Two. My wife and I.","اتنين. أنا ومراتي."],["B","Dann unterschreiben Sie hier. Die Karte kommt per Post.","Then sign here. The card comes by post.","يبقى وقّع هنا. الكارنيه بييجي بالبريد."]],"qs":[{"q":"Wann hat Ahmed den Termin?","en":"When is Ahmed's appointment?","opts":["Um neun Uhr dreißig","Um zehn Uhr","Um acht Uhr fünfzehn"],"a":0},{"q":"Wie viele Personen wohnen in der Wohnung?","en":"How many people live in the flat?","opts":["Eine","Zwei","Drei"],"a":1}],"ar":"أحمد رايح مكتب التسجيل عشان يسجّل نفسه. عنده ميعاد الساعة تسعة ونص، وبيقدّم أوراقه وإقرار صاحب الشقة إنه ساكن عنده. هو اتنقل للشقة من أسبوعين، وساكن فيها هو ومراته، فبيوقّع على الورق، والكارنيه بييجي بالبريد.","vocab":[["sich anmelden","يسجّل نفسه"],["der Termin","الميعاد"],["die Papiere","الأوراق"],["unterschreiben","يوقّع"],["per Post","بالبريد"],["die Wohnung","الشقة"]],"gram":[["الماضي التام مع sein: bin … eingezogen","Ich bin vor zwei Wochen eingezogen.","أنا اتنقلت للشقة من أسبوعين."],["möchte للتأدب","Ich möchte mich anmelden.","أنا عايز أسجّل نفسي."],["السؤال عن العدد: Wie viele","Wie viele Personen wohnen in der Wohnung?","كام واحد ساكن في الشقة؟"]],"street":[["Ich möchte mich anmelden.","Ich will mich anmelden.","عايز أسجّل نفسي."],["Haben Sie einen Termin?","Ham Sie einen Termin?","عندك ميعاد؟"],["Hier bitte.","Hier, bitte schön.","اتفضل."]],"off":[0,2826,4442,6735,11055,14485,17765,20301]},{"id":"dlg-a2-11","lvl":"A2","trk":"core","t":"حوار · Ein Konto eröffnen","audio":"dlg-a2-11.b64","sec":22.5,"desc":"حوار في البنك. بدون نص حتى الآن.","descEn":"A conversation in a bank. No text yet.","turns":[["A","Guten Tag. Ich möchte ein Konto eröffnen.","Good morning. I would like to open an account.","نهارك سعيد. عايز أفتح حساب."],["B","Haben Sie einen Ausweis und eine Meldebescheinigung?","Do you have an ID and a registration certificate?","معاك بطاقة وإثبات سكن؟"],["A","Ja, hier. Ich habe die Anmeldung letzte Woche gemacht.","Yes, here. I did the registration last week.","أيوه، اتفضل. أنا عملت التسجيل الأسبوع اللي فات."],["B","Gut. Brauchen Sie auch eine Karte?","Good. Do you also need a card?","تمام. محتاج كارت كمان؟"],["A","Ja, bitte. Und Online-Banking.","Yes, please. And online banking.","أيوه لو سمحت. والبنك أونلاين."],["B","Dann füllen Sie dieses Formular aus.","Then fill in this form.","يبقى املأ الإستمارة دي."],["A","Muss ich etwas bezahlen?","Do I have to pay anything?","فيه حاجة أدفعها؟"],["B","Nein, das Konto ist kostenlos.","No, the account is free.","لأ، الحساب ببلاش."]],"qs":[{"q":"Was braucht die Bank von Ahmed?","en":"What does the bank need from Ahmed?","opts":["Ausweis und Meldebescheinigung","Nur den Pass","Ein Foto"],"a":0},{"q":"Kostet das Konto etwas?","en":"Does the account cost anything?","opts":["Ja, fünf Euro im Monat","Nein, es ist kostenlos","Nur die Karte"],"a":1}],"ar":"أحمد رايح البنك يفتح حساب. الموظف بيطلب منه البطاقة وإثبات السكن، وأحمد بيقوله إنه عمل التسجيل الأسبوع اللي فات. هو عايز كارت وخدمة البنك أونلاين، فبيملّي إستمارة، والحساب ببلاش من غير رسوم.","vocab":[["das Konto","الحساب البنكي"],["eröffnen","يفتح حساب"],["der Ausweis","البطاقة"],["die Meldebescheinigung","إثبات السكن"],["das Formular","الإستمارة"],["kostenlos","ببلاش"]],"gram":[["الماضي التام: habe … gemacht","Ich habe die Anmeldung letzte Woche gemacht.","أنا عملت التسجيل الأسبوع اللي فات."],["möchte + فعل في الآخر","Ich möchte ein Konto eröffnen.","عايز أفتح حساب."],["الجواب بـ Nein","Nein, das Konto ist kostenlos.","لأ، الحساب ببلاش."]],"street":[["Ich möchte ein Konto eröffnen.","Ich will ein Konto aufmachen.","عايز أفتح حساب."],["Muss ich etwas bezahlen?","Kostet das was?","فيه فلوس؟"],["Dann füllen Sie dieses Formular aus.","Dann füllen Sie das hier aus.","يبقى املأ الإستمارة دي."]],"off":[0,2943,6015,9898,11946,15155,17699,19748]},{"id":"dlg-a2-12","lvl":"A2","trk":"core","t":"حوار · Bewerbungsgespräch","audio":"dlg-a2-12.b64","sec":26.8,"desc":"حوار مقابلة شغل. بدون نص حتى الآن.","descEn":"A job interview. No text yet.","turns":[["A","Guten Tag. Ich habe ein Vorstellungsgespräch um zehn.","Good morning. I have a job interview at ten.","نهارك سعيد. عندي مقابلة الساعة عشرة."],["B","Ihren Namen bitte. Sie sind der Herr Alaa?","Your name, please. Are you Mr Alaa?","اسمك لو سمحت. حضرتك الأستاذ علاء؟"],["A","Ja. Ich komme aus Ägypten und arbeite als Zahnarzt.","Yes. I come from Egypt and I work as a dentist.","أيوه. أنا من مصر وبشتغل دكتور أسنان."],["B","Warum möchten Sie in Deutschland arbeiten?","Why do you want to work in Germany?","ليه عايز تشتغل في ألمانيا؟"],["A","Ich habe in Kairo fünf Jahre in einer Klinik gearbeitet.","I worked in a clinic in Cairo for five years.","أنا اشتغلت في القاهرة خمس سنين في عيادة."],["B","Sprechen Sie schon Deutsch?","Do you already speak German?","بتتكلم ألماني؟"],["A","Ich lerne seit drei Monaten. Ich verstehe viel, aber ich spreche noch langsam.","I have been learning for three months. I understand a lot, but I still speak slowly.","بتعلم من تلات شهور. بفهم كتير بس لسه بتكلم بالراحة."],["B","Das ist in Ordnung. Wir melden uns nächste Woche.","That is fine. We will get in touch next week.","ده تمام. هنكلمك الأسبوع الجاي."]],"qs":[{"q":"Wo hat Ahmed vorher gearbeitet?","en":"Where did Ahmed work before?","opts":["In einer Klinik in Kairo","In einem Büro in Berlin","In einer Schule"],"a":0},{"q":"Wie lange lernt Ahmed schon Deutsch?","en":"How long has Ahmed been learning German?","opts":["Seit einem Jahr","Seit drei Monaten","Seit zwei Wochen"],"a":1}],"ar":"أحمد رايح مقابلة شغل. بيقول إنه من مصر وبيشتغل دكتور أسنان، وإنه اشتغل خمس سنين في عيادة في القاهرة. بيتعلم ألماني من تلات شهور، بيفهم كتير بس لسه بيتكلم بالراحة، وهما هيبلغوه الأسبوع الجاي.","vocab":[["das Vorstellungsgespräch","مقابلة الشغل"],["die Klinik","العيادة"],["seit","من (مع المدة)"],["verstehen","يفهم"],["langsam","بالراحة"],["sich melden","يكلّم ويبلّغ"]],"gram":[["الماضي التام: habe … gearbeitet","Ich habe in Kairo fünf Jahre gearbeitet.","أنا اشتغلت في القاهرة خمس سنين."],["seit + المدة","Ich lerne seit drei Monaten Deutsch.","بتعلم ألماني من تلات شهور."],["aber للتعارض","Ich verstehe viel, aber ich spreche noch langsam.","بفهم كتير بس لسه بتكلم بالراحة."]],"street":[["Ich habe ein Vorstellungsgespräch um zehn.","Ich hab ein Gespräch um zehn.","عندي مقابلة الساعة عشرة."],["Sprechen Sie schon Deutsch?","Können Sie schon Deutsch?","بتتكلم ألماني؟"],["Wir melden uns nächste Woche.","Wir melden uns nächste Woche, ja?","هنكلمك الأسبوع الجاي."]],"off":[0,3639,6231,10184,12728,16170,18282,23024]},{"id":"dlg-a2-13","lvl":"A2","trk":"core","t":"حوار · Erster Tag im Krankenhaus","audio":"dlg-a2-13.b64","sec":26.5,"desc":"حوار أول يوم عمل في المستشفى. بدون نص حتى الآن.","descEn":"A first day at the hospital. No text yet.","turns":[["A","Guten Morgen. Ich bin der neue Arzt. Mein Name ist Alaa.","Good morning. I am the new doctor. My name is Alaa.","صباح الخير. أنا الدكتور الجديد. اسمي علاء."],["B","Willkommen! Ich zeige Ihnen die Station.","Welcome! I will show you the ward.","أهلًا بيك! هوريك القسم."],["A","Danke. Wo sind die Patientenzimmer?","Thank you. Where are the patient rooms?","شكرًا. فين أوض المرضى؟"],["B","Im dritten Stock. Die Übergabe ist um sieben Uhr.","On the third floor. The handover is at seven.","في الدور التالت. تسليم الوردية الساعة سبعة."],["A","Und wo finde ich den Chefarzt?","And where do I find the chief physician?","وفين ألاقي رئيس الأطباء؟"],["B","Sein Büro ist neben dem Aufenthaltsraum.","His office is next to the staff room.","مكتبه جنب غرفة الاستراحة."],["A","Ich habe gestern die Unterlagen per Mail bekommen.","I received the documents by email yesterday.","أنا استلمت الأوراق إيميل امبارح."],["B","Gut. Dann ziehen Sie bitte den Kittel an. Die Schlüssel liegen im Sekretariat.","Good. Then please put on the white coat. The keys are in the secretariat.","تمام. يبقى البس البالطو. المفاتيح في السكرتارية."]],"qs":[{"q":"Wo sind die Patientenzimmer?","en":"Where are the patient rooms?","opts":["Im dritten Stock","Im ersten Stock","Im Erdgeschoss"],"a":0},{"q":"Wann ist die Übergabe?","en":"When is the handover?","opts":["Um acht Uhr","Um sieben Uhr","Um neun Uhr"],"a":1}],"ar":"أول يوم ليه في المستشفى. بيعرّف نفسه إنه الدكتور الجديد، والزميلة بتوريه القسم. أوض المرضى في الدور التالت، وتسليم الوردية الساعة سبعة. مكتب رئيس الأطباء جنب غرفة الاستراحة، والأوراق وصلته إيميل امبارح، فبيقولوله يلبس البالطو والمفاتيح في السكرتارية.","vocab":[["die Station","القسم"],["die Übergabe","تسليم الوردية"],["der Chefarzt","رئيس الأطباء"],["der Kittel","البالطو"],["der Schlüssel","المفتاح"],["der Stock","الدور"]],"gram":[["الماضي التام: habe … bekommen","Ich habe gestern die Unterlagen bekommen.","أنا استلمت الأوراق امبارح."],["السؤال عن المكان: wo","Wo sind die Patientenzimmer?","فين أوض المرضى؟"],["الأمر المؤدب: ziehen Sie … an","Ziehen Sie bitte den Kittel an.","البس البالطو لو سمحت."]],"street":[["Ich bin der neue Arzt.","Ich bin neu hier.","أنا جديد هنا."],["Wo finde ich den Chefarzt?","Wo ist der Chefarzt?","فين رئيس الأطباء؟"],["Wo sind die Patientenzimmer?","Wo sind die Zimmer?","فين الأوض؟"]],"off":[0,3790,6590,9370,13002,15028,18116,21047]},{"id":"dlg-a2-14","lvl":"A2","trk":"core","t":"حوار · Im Zug: Verspätung","audio":"dlg-a2-14.b64","sec":25.55,"desc":"حوار في القطار عن التأخير. بدون نص حتى الآن.","descEn":"A conversation on the train about a delay. No text yet.","turns":[["A","Entschuldigung, fährt dieser Zug nach Frankfurt?","Excuse me, does this train go to Frankfurt?","لو سمحت، القطر ده رايح فرانكفورت؟"],["B","Ja, aber er hat heute zwanzig Minuten Verspätung.","Yes, but today it is twenty minutes late.","أيوه، بس النهاردة متأخر عشرين دقيقة."],["A","Warum? Ich habe einen Termin um elf.","Why? I have an appointment at eleven.","ليه؟ عندي ميعاد الساعة حداشر."],["B","Wegen einer Baustelle. Wir sind erst um Viertel vor elf da.","Because of roadworks. We only arrive at a quarter to eleven.","بسبب ورشة. هنوصل عشرة إلا ربع."],["A","Und mein Anschlusszug? Ich muss nach Mannheim.","And my connection? I have to get to Mannheim.","وقطر الوصل؟ لازم أروح مانهايم."],["B","Der wartet nicht. Nehmen Sie den nächsten um zwölf.","It will not wait. Take the next one at twelve.","ده مش هيستنى. خد اللي بعده الساعة اتناشر."],["A","Ich habe die Fahrkarte schon gestern gekauft.","I already bought the ticket yesterday.","أنا اشتريت التذكرة امبارح."],["B","Tut mir leid. Sie können sie umtauschen.","I am sorry. You can exchange it.","معلش، آسف. ممكن تغيّرها."]],"qs":[{"q":"Wie viel Verspätung hat der Zug?","en":"How late is the train?","opts":["Zehn Minuten","Zwanzig Minuten","Eine Stunde"],"a":1},{"q":"Wohin muss Ahmed weiterfahren?","en":"Where does Ahmed have to continue to?","opts":["Nach Mannheim","Nach Frankfurt","Nach Berlin"],"a":0}],"ar":"أحمد بيسأل لو القطر رايح فرانكفورت. أيوه بس النهاردة متأخر عشرين دقيقة بسبب ورشة، فهيوصل عشرة إلا ربع. عنده ميعاد الساعة حداشر، وقطر الوصل مش هيستنى، فبيقولوله ياخد اللي بعده الساعة اتناشر. التذكرة اشترها امبارح، وبيقولوله ممكن يغيّرها.","vocab":[["die Verspätung","التأخير"],["die Baustelle","ورشة / موقع بناء"],["der Anschlusszug","قطر الوصل"],["umtauschen","يغيّر / يستبدل"],["warten","يستنى"],["die Fahrkarte","التذكرة"]],"gram":[["الماضي التام: habe … gekauft","Ich habe die Fahrkarte gestern gekauft.","أنا اشتريت التذكرة امبارح."],["müssen للضرورة","Ich muss nach Mannheim.","لازم أروح مانهايم."],["الوقت: Viertel vor elf","Wir sind erst um Viertel vor elf da.","هنوصل عشرة إلا ربع."]],"street":[["Entschuldigung, fährt dieser Zug nach Frankfurt?","Entschuldigung, geht der Zug nach Frankfurt?","لو سمحت، القطر ده رايح فرانكفورت؟"],["Das tut mir leid.","Tut mir leid.","معلش، آسف."],["Sie können sie umtauschen.","Sie können die umtauschen.","ممكن تغيّرها."]],"off":[0,2885,6437,9379,13523,16721,19937,22508]},{"id":"dlg-a2-15","lvl":"A2","trk":"core","t":"حوار · Beim Zahnarzt","audio":"dlg-a2-15.b64","sec":24.62,"desc":"حوار عند دكتور الأسنان. بدون نص حتى الآن.","descEn":"A conversation at the dentist. No text yet.","turns":[["A","Guten Tag. Ich habe starke Zahnschmerzen.","Good day. I have bad toothache.","نهارك سعيد. عندي وجع سنان قوي."],["B","Wo tut es weh? Oben oder unten?","Where does it hurt? Top or bottom?","فين الوجع؟ فوق ولا تحت؟"],["A","Unten rechts. Ich habe die ganze Nacht nicht geschlafen.","Bottom right. I did not sleep all night.","تحت على اليمين. أنا مانمتش طول الليل."],["B","Bitte öffnen Sie den Mund. Der Zahn ist entzündet.","Please open your mouth. The tooth is inflamed.","افتح بقك لو سمحت. السن ملتهب."],["A","Müssen Sie ihn ziehen?","Do you have to pull it?","لازم تخلعه؟"],["B","Nein, wir machen zuerst eine Füllung. Das tut nicht weh.","No, first we do a filling. That does not hurt.","لأ، هنعمل حشو الأول. ده مش بيوجع."],["A","Ich habe Angst vor dem Bohrer.","I am afraid of the drill.","أنا خايف من الحفّار."],["B","Keine Sorge. Sie bekommen eine Spritze.","No worries. You will get an injection.","متقلقش. هتاخد إبرة تخدير."]],"qs":[{"q":"Wo hat Ahmed Schmerzen?","en":"Where does Ahmed have pain?","opts":["Unten rechts","Oben links","Im ganzen Mund"],"a":0},{"q":"Was macht der Arzt zuerst?","en":"What does the dentist do first?","opts":["Er zieht den Zahn","Er macht eine Füllung","Er schickt Ahmed nach Hause"],"a":1}],"ar":"أحمد عنده وجع سنان قوي، فبيروح للدكتور. الوجع تحت على اليمين، ومانامش طول الليل منه. الدكتور بيشوف السن وبيقوله ملتهب. أحمد خايف من الخلع، بس الدكتور بيطمنه وبيقوله هنعمل حشو الأول، وهيديه إبرة تخدير.","vocab":[["die Zahnschmerzen","وجع الأسنان"],["entzündet","ملتهب"],["die Füllung","الحشو"],["ziehen","يخلع"],["die Spritze","الإبرة / التخدير"],["Angst haben vor","يخاف من"]],"gram":[["الماضي التام: habe … geschlafen","Ich habe die ganze Nacht nicht geschlafen.","أنا مانمتش طول الليل."],["الضرورة: Müssen Sie …?","Müssen Sie ihn ziehen?","لازم تخلعه؟"],["الخوف: Angst haben vor","Ich habe Angst vor dem Bohrer.","أنا خايف من الحفّار."]],"street":[["Ich habe starke Zahnschmerzen.","Ich hab übel Zahnschmerzen.","عندي وجع سنان وحش."],["Wo tut es weh?","Wo tut's weh?","فين الوجع؟"],["Keine Sorge.","Keine Sorge, das geht schnell.","متقلقش، ده سريع."]],"off":[0,3070,5774,9355,13227,15067,18955,20957]},{"id":"dlg-b1-01","lvl":"B1","trk":"core","t":"نص · Ein Tag in der Notaufnahme","audio":"dlg-b1-01.b64","sec":33.96,"desc":"نص عن يوم في قسم الطوارئ. بدون نص حتى الآن.","descEn":"A passage about a day in the emergency room. No text yet.","turns":[["A","Ich arbeite seit zwei Jahren in der Notaufnahme eines großen Krankenhauses. Meine Schicht beginnt um sechs Uhr morgens. Zuerst lese ich die Berichte der Nacht und spreche mit den Kollegen, die bis dahin gearbeitet haben.","I have been working in the emergency room of a large hospital for two years. My shift starts at six in the morning. First I read the night reports and talk to the colleagues who worked until then.","أنا بشتغل من سنتين في الطوارئ في مستشفى كبير. الشيفت بيبدأ الساعة ستة الصبح. الأول بقرأ تقارير الليل وبكلّم الزمايل اللي اشتغلوا لحد ساعتها."],["A","Danach untersuche ich die neuen Patienten. Viele kommen mit Schmerzen in der Brust oder mit hohem Fieber. Wenn ein Fall dringend ist, rufen wir sofort den Oberarzt. In der Notaufnahme muss man schnell entscheiden, aber trotzdem ruhig bleiben.","After that I examine the new patients. Many come with chest pain or a high fever. If a case is urgent, we call the senior doctor at once. In the emergency room you have to decide fast, but stay calm anyway.","بعد كده بفحص المرضى الجدد. كتير بييجوا بوجع في الصدر أو سخونية عالية. لو الحالة مستعجلة بننده على الأستاذ فورًا. في الطوارئ لازم تقرر بسرعة، بس تفضل هادي برضه."],["A","Letzte Woche hatte ich einen Patienten, der nicht mehr sprechen konnte. Wir haben ihn sofort in den Schockraum gebracht, und zum Glück geht es ihm heute besser. Solche Tage vergisst man nicht.","Last week I had a patient who could no longer speak. We took him into the shock room at once, and luckily he is better today. You do not forget days like that.","الأسبوع اللي فات كان عندي مريض مابقاش يقدر يتكلم. ودّيناه أوضة الإنعاش على طول، والحمد لله بقى أحسن النهاردة. الأيام دي مش بتتنسي."]],"qs":[{"q":"Wann beginnt die Schicht?","en":"When does the shift start?","opts":["Um sechs Uhr morgens","Um acht Uhr morgens","Um zehn Uhr abends"],"a":0},{"q":"Was machen sie, wenn ein Fall dringend ist?","en":"What do they do when a case is urgent?","opts":["Sie warten auf den Chef","Sie rufen sofort den Oberarzt","Sie schicken den Patienten nach Hause"],"a":1},{"q":"Was war letzte Woche mit einem Patienten?","en":"What happened with a patient last week?","opts":["Er konnte nicht mehr sprechen","Er hatte nur Fieber","Er ist zu spät gekommen"],"a":0}],"ar":"الحكاية عن دكتور في الطوارئ. شيفته بيبدأ ستة الصبح، والأول بيقرأ تقارير الليل ويتكلم مع الزمايل. بعد كده بيفحص المرضى الجدد، وناس كتير بتيجي بوجع صدر أو سخونية. لو الحالة مستعجلة بيندهوا على الأستاذ فورًا، ولازم يقرروا بسرعة ويفضلوا هاديين. الأسبوع اللي فات مريض مابقاش يقدر يتكلم، ودّوه أوضة الإنعاش على طول وبقى أحسن.","vocab":[["die Notaufnahme","قسم الطوارئ"],["die Schicht","الشيفت / الوردية"],["untersuchen","يفحص"],["dringend","مستعجل"],["der Oberarzt","الأستاذ / كبير الأطباء"],["der Schockraum","أوضة الإنعاش"]],"gram":[["الماضي التام: haben … gebracht","Wir haben ihn sofort in den Schockraum gebracht.","ودّيناه أوضة الإنعاش على طول."],["seit + المدة","Ich arbeite seit zwei Jahren in der Notaufnahme.","أنا بشتغل من سنتين في الطوارئ."],["lassen + الفعل","Solche Tage vergisst man nicht.","الأيام دي مش بتتنسي."]],"street":[["Meine Schicht beginnt um sechs.","Mein Dienst fängt um sechs an.","شيفتي بتبدأ ستة."],["Wenn ein Fall dringend ist, rufen wir den Oberarzt.","Bei einem Notfall holen wir sofort den Oberarzt.","لو الحالة مستعجلة بننده على الأستاذ."],["Zum Glück geht es ihm besser.","Zum Glück geht's ihm besser.","الحمد لله بقى أحسن."]],"off":[0,11557,24670]}];
let DLGCACHE={},DLGA=null,DLGT=null;
function dlgCSS(){if(document.getElementById('dlgcss'))return;const s=document.createElement('style');s.id='dlgcss';s.textContent=`
.dcard{justify-content:flex-start;min-height:0;padding:16px 14px 20px}
.lplay{display:grid;gap:6px;margin-top:20px;width:100%}
.off{display:none !important}
.lshowrow{display:flex;justify-content:center;margin:2px 0 6px}
.lsee{display:flex;flex-direction:column;align-items:center;gap:6px;margin:18px 0 6px;text-align:center}
.lsee b{font-size:21px;line-height:1.35;color:#eaf0ff}
.lseeAr{font-size:14.5px;font-weight:600;color:var(--mut)}
.ltyped{display:flex;gap:8px;align-items:baseline;justify-content:center;font-size:13px;color:var(--mut);margin-bottom:8px}
.ltyped b{color:#ffd9a8;font-weight:700}
.lsee{display:flex;flex-direction:column;align-items:center;gap:6px;margin:18px 0 6px;text-align:center}
.lsee b{font-size:21px;line-height:1.35;color:#eaf0ff}
.lseeAr{font-size:14.5px;font-weight:600;color:var(--mut)}
.ltyped{font-size:13px;color:var(--mut);margin-bottom:8px}
.ltyped b{color:#ffd9a8;font-weight:700}
.lslow{justify-self:center}
.ltype{margin-top:4px}
.dhh{display:block;font-weight:500;font-size:11.5px;color:var(--mut);margin-top:3px}
.dqwrap{display:flex;flex-direction:column;gap:18px;margin-top:14px;width:100%}
.dqt{font-weight:800;font-size:15.5px;line-height:1.45;color:#eaf0ff}
.dqe{display:block;font-weight:500;font-size:12.5px;color:var(--mut);margin-top:3px}
.dopts{display:grid;gap:8px;margin-top:10px}
.dopt{text-align:start;padding:12px 14px;border-radius:14px;border:1px solid var(--line);background:rgba(30,48,98,.45);font-size:14.5px;color:#dbe4ff;line-height:1.4;transition:border-color .18s,background .18s}
.dopt.ok{border-color:rgba(61,220,151,.6);background:rgba(61,220,151,.14);color:#a9f5d0}
.dopt.bad{border-color:rgba(255,107,122,.55);background:rgba(255,107,122,.12);color:#ffc3c9}
.dwrap{display:flex;flex-direction:column;gap:7px;width:100%;margin-top:12px}
.dline{display:flex;gap:10px;align-items:flex-start;width:100%;text-align:start;padding:10px 12px;border-radius:14px;border:1px solid transparent;background:rgba(20,34,72,.5);transition:border-color .18s,background .18s}
.dline.on{border-color:rgba(91,140,255,.55);background:rgba(91,140,255,.16)}
.dspk{flex:none;width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11.5px;font-weight:800;background:rgba(91,140,255,.3);color:#dce7ff;margin-top:1px}
.dspk.b{background:rgba(53,224,194,.24);color:#c5fff2}
.dtx{display:block;direction:ltr;text-align:start;font-size:15px;line-height:1.5;color:#eaf0ff}
.dtar{display:none;font-size:13.5px;line-height:1.6;color:var(--mut);margin-top:5px}
.dwrap.dar .dtar{display:block}
.dnotes{width:100%;margin-top:18px}
.dnt{font-weight:800;font-size:13px;color:#c6d3ef;margin:16px 0 7px;letter-spacing:.01em}
.dpar{font-size:14.5px;line-height:1.85;color:#dfe7ff}
.dv{display:grid;grid-template-columns:1fr auto;gap:7px 12px;font-size:14px;align-items:baseline}
.dg{color:#eaf0ff;font-weight:600}
.dga{color:var(--mut)}
.dgr{display:flex;flex-direction:column;gap:2px;padding:10px 12px;border-radius:13px;border:1px solid var(--line);background:rgba(20,34,72,.45);margin-bottom:8px;font-size:14px}
.dgi{color:#b9c8ec;font-style:italic}
.dsm{font-size:12px;color:var(--mut);margin:-2px 0 8px}
.dstreet{padding:11px 12px;border-radius:13px;border:1px solid rgba(255,200,87,.28);background:rgba(255,200,87,.07);margin-bottom:8px}
.dst{font-size:14px;color:#ffe6ad}
.dss{font-size:14px;color:#eaf0ff;font-weight:700;margin-top:3px}
.dstreet .dga{font-size:13px;margin-top:4px;display:block}
.pwrap.dtxwrap{padding-bottom:28px;min-height:0}
.dacts{display:grid;gap:10px;width:100%;margin-top:20px}
`;document.head.appendChild(s)}
function dlgSrc(d){const k=d.audio;if(DLGCACHE[k])return Promise.resolve(DLGCACHE[k]);return fetch(d.audio,{cache:'force-cache'}).then(r=>r.text()).then(t=>{const b=atob(t.replace(/\s+/g,''));const u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);DLGCACHE[k]=URL.createObjectURL(new Blob([u],{type:'audio/mpeg'}));return DLGCACHE[k]})}
function dlgStop(){try{clearTimeout(DLGT)}catch(e){}try{if(DLGA)DLGA.pause()}catch(e){}}
function dlgPlay(d,idx,rate){return dlgSrc(d).then(url=>{if(!DLGA||DLGA.src!==url){DLGA=new Audio(url);DLGA.preload='auto'}
 const a=DLGA;dlgStop();a.playbackRate=rate||1;
 const from=(idx==null?0:d.off[idx])/1000;
 const to=idx==null?null:(d.off[idx+1]!=null?d.off[idx+1]/1000:null);
 try{a.currentTime=from}catch(e){}
 const p=a.play();if(p&&p.catch)p.catch(()=>toast('الصوت لم يبدأ · Audio did not start'));
 if(to!=null){const ms=Math.max(300,(to-from)*1000/(rate||1)+80);DLGT=setTimeout(()=>{try{a.pause()}catch(e){}},ms)}
 return true}).catch(()=>{toast('تعذّر تحميل الصوت · Audio did not load')})}
const dlgUnit=d=>({id:d.id,lvl:d.lvl,trk:d.trk,t:d.t,items:[[d.turns[0][1],'','','']],dlg:d});
DLGS.forEach(d=>{if(!unitById(d.id))UNITS.push(dlgUnit(d))});
function dlgView(u,it,n){const d=u.dlg;if(!L.dp){L.dp='play';L.qa={};L.qright=0;L.rep=0}
 const head=`<div class="pmeta"><div class="pmrow"><span class="punit">${esc(u.t)}</span>${L.q?'<span class="rvt">مراجعة · Review</span>':''}<span class="pnum">${L.i+1} / ${n}</span></div><div class="pbar"><i style="width:100%"></i></div></div>`;
 if(L.dp==='play')return `<div class="pwrap">${head}
<div class="pcenter"><div class="pcard">
 <div class="lhead">${ico('hp')} ${bi('Listen first','استمع أولًا')}</div>
 <div class="ldots">${d.turns.map((t,k)=>`<i style="animation-delay:${k*70}ms"></i>`).join('')}</div>
 <div class="lcount"><span>${bi(d.turns.length+' turns · about '+Math.round(d.sec||25)+' seconds',d.turns.length+' أدوار · حوالي '+String(Math.round(d.sec||25)).replace(/[0-9]/g,c=>'٠١٢٣٤٥٦٧٨٩'[c])+' ثانية')}</span><span style="margin-top:6px">${bi(d.descEn||'A conversation. No text yet.',d.desc||'حوار. بدون نص حتى الآن.')}</span></div>
</div>
<div class="lplay"><button class="bigbtn bplay" id="p1"><span>${ico('play')}</span><span class="bl"><b>استمع</b><i>Play</i></span></button><button class="linkbtn lslow" id="dslow">${ico('turtle')} بطيء · Slow</button></div></div>
<div class="pbottom"><button class="bigbtn bnext" id="dq"><span class="bl"><b>الأسئلة</b><i>${d.qs.length===3?'Three questions':'Two questions'}</i></span><span>→</span></button></div></div>`;
 if(L.dp==='q'){const done=Object.keys(L.qa).length>=d.qs.length;
  const qs=d.qs.map((q,qi)=>{const picked=L.qa[qi];const opts=q.opts.map((o,oi)=>{const st=picked==null?'':(oi===q.a?'ok':(oi===picked?'bad':''));return `<button class="dopt ${st}" data-q="${qi}" data-o="${oi}">${esc(o)}</button>`}).join('');
   return `<div class="dq"><div class="dqt">${qi+1}. ${esc(q.q)}<span class="dqe">${esc(q.en)}</span></div><div class="dopts">${opts}</div></div>`}).join('');
  return `<div class="pwrap">${head}<div class="pcenter"><div class="pcard dcard"><div class="lhead">${bi('Two questions','سؤالان')}<span class="dhh">${bi('Answer before you read the text','أجب قبل أن تقرأ النص')}</span></div><div class="dqwrap">${qs}</div></div></div>
<div class="pbottom"><button class="bigbtn bnext" id="dtx" ${done?'':'style="opacity:.45"'}><span class="bl"><b>أظهر النص</b><i>Show the transcript</i></span><span>→</span></button></div></div>`}
 const lines=d.turns.map((t,k)=>`<button class="dline" data-k="${k}"><span class="dspk ${t[0]==='B'?'b':''}">${t[0]}</span><span class="dtx">${esc(t[1])}<span class="dtar" dir="rtl" lang="ar">${arH(t[3])}</span></span></button>`).join('');
 return `<div class="pwrap dtxwrap">${head}
<div class="pcenter"><div class="pcard dcard">
 <div class="lhead">${bi('The transcript','النص')}<span class="dhh">${bi('Tap a line to hear it again','المس أي سطر لتسمعه مرة أخرى')}</span></div>
 <button class="glchip" id="dgl" style="margin:10px 0 0">${ico('bulb')} ${bi('Arabic','العربية')}</button>
 <div class="dwrap ${L.dgl?'dar':''}" id="dwrap">${lines}</div>
 <div class="dnotes">
  <div class="dnt">${bi('What happened','المعنى')}</div><div class="dpar" dir="rtl" lang="ar">${arH(d.ar)}</div>
  <div class="dnt">${bi('Words','مفردات')}</div><div class="dv">${d.vocab.map(v=>`<span class="dg">${esc(v[0])}</span><span class="dga" dir="rtl" lang="ar">${arH(v[1])}</span>`).join('')}</div>
  <div class="dnt">${bi('Grammar','قواعد')}</div>${d.gram.map(g=>`<div class="dgr"><b>${esc(g[0])}</b><span class="dgi">${esc(g[1])}</span><span class="dga" dir="rtl" lang="ar">${arH(g[2])}</span></div>`).join('')}
  <div class="dnt">${bi('Street German beside the standard form','ألماني الشارع بجانب الصيغة الفصحى')}</div>
  ${d.street.map(s=>`<div class="dstreet"><div class="dst">${esc(s[0])}</div><div class="dss">${esc(s[1])}</div><div class="dga" dir="rtl" lang="ar">${arH(s[2])}</div></div>`).join('')}
 </div>
</div></div>
<div class="dacts"><button class="bigbtn bplay" id="p1"><span>${ico('play')}</span><span class="bl"><b>استمع للكل</b><i>Play all</i></span></button>
<button class="bigbtn bnext" id="dfin"><span class="bl"><b>أنهِ الحوار</b><i>Finish</i></span><span>→</span></button></div>
</div></div>`}
function wireDlg(){if(!L)return;const u=unitById(L.u),d=u.dlg;
 const p1=$('#p1');if(p1)p1.onclick=()=>{p1.classList.add('on');sfx.tap();dlgPlay(d,null,1)};
 const sl=$('#dslow');if(sl)sl.onclick=()=>{sfx.tap();dlgPlay(d,null,.75)};
 const dq=$('#dq');if(dq)dq.onclick=()=>{dlgStop();L.dp='q';sfx.tap();render()};
 $$('.dopt').forEach(b=>b.onclick=()=>{const qi=+b.dataset.q,oi=+b.dataset.o;if(L.qa[qi]!=null)return;L.qa[qi]=oi;if(oi===d.qs[qi].a){L.qright++;sfx.good()}else{sfx.bad();buzz(40)}render()});
 const dtx=$('#dtx');if(dtx)dtx.onclick=()=>{if(Object.keys(L.qa).length<d.qs.length)return;L.dp='txt';sfx.tap();render()};
 $$('.dline').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;$$('.dline').forEach(x=>x.classList.remove('on'));b.classList.add('on');L.rep=(L.rep||0)+1;sfx.tap();dlgPlay(d,k,1)});
 const g=$('#dgl');if(g)g.onclick=()=>{L.dgl=!L.dgl;const w=$('#dwrap');if(w)w.classList.toggle('dar',L.dgl);g.classList.toggle('on',L.dgl);sfx.tap()};
 const fin=$('#dfin');if(fin)fin.onclick=dlgFinish}
function dlgFinish(){const u=unitById(L.u),d=u.dlg,k=iid(L.u,L.i),st=itemState(L.u,L.i);
 st.m=Math.min(3,(st.m||0)+1);st.n=(st.n||0)+1;st.lis=1;st.wr=(L.qright>=d.qs.length)?1:0;st.t=Date.now();S.items[k]=st;
 const perfect=L.qright>=d.qs.length;const xp=10+(perfect?10:0);S.xp+=xp;
 if(perfect)clearRev(k);else addRev(L.u,L.i);
 bump();save();sfx.good();buzz([30,50,30,50,60]);confetti(perfect?100:50);toast('+'+xp+' XP');
 const hs=$$('header .chip');if(hs[1])hs[1].lastElementChild.textContent=S.xp;if(hs[0])hs[0].lastElementChild.textContent=curStreak();
 advance()}
dlgCSS();

// ---------- LOOP ----------
function startItem(u,i,queue){const un=unitById(u);S.cur={u,i};save();const st=itemState(u,i);const mastered=!!(st.lis&&st.spk>0&&st.wr);L={u,i,q:queue||null,steps:{read:false,listen:false,speak:false,write:false},spk:null,mistakes:0,revealed:false,done:false,slow:false,ph:mastered?'card':'listen',gloss:false,miss:false,lbad:null,lhit:0,ltot:0,auto:0};go('loop')}
function glossHTML(it,on){return on?`<div class="pgloss" id="gloss"><span class="par" dir="rtl" lang="ar">${arH(it[3]||'')}</span><span class="pen" id="en">${esc(it[1]||'')}</span></div><button class="linkbtn gllhide" id="glh">${bi('Hide','أخفِ')}</button>`:`<button class="glchip" id="gl">${ico('bulb')} ${bi('Meaning','المعنى')}</button>`}
function sentenceHTML(it,marks){const ms=marks||null;return it[0].split(/\s+/).map((w,k)=>{const s=ms?ms[k]:null;const c=s==='ok'?'lok':s==='close'?'lclose':(s==='bad'||s==='miss')?'lbad':'';return `<button data-w="${esc(w)}" class="${c}" style="animation-delay:${k*45}ms">${esc(w)}</button>`}).join('')}
function loopView(){if(!L)return home();const u=unitById(L.u),it=u.items[L.i],n=u.items.length;CURSP={u:u.id,i:L.i};if(u.dlg)return dlgView(u,it,n);
if(L.ph==='listen'&&!canSpeak&&!bundleReady())L.ph='card';
if(L.ph==='listen')return listenView(u,it,n);
const dsk=(!canSpeak||(VOICES.length&&!deVoice()&&!bundleReady()))?(!canSpeak?'audio':(VOICES.length&&!deVoice()?'voice':'')):'';
const note=!canSpeak?`<div class="banner">${bi(SP_NO_AUDIO[0],SP_NO_AUDIO[1])}</div>`:((VOICES.length&&!deVoice()&&!bundleReady())?`<div class="banner">${bi(SP_NO_VOICE[0],SP_NO_VOICE[1])}</div>`:'');
return `<div class="pwrap">
<div class="pmeta">
 <div class="pmrow"><span class="punit">${esc(u.t)}</span>${L.q?'<span class="rvt">مراجعة · Review</span>':''}<span class="pnum">${L.i+1} / ${n}</span></div>
 <div class="pbar"><i style="width:${Math.round((L.i+1)/n*100)}%"></i></div>
</div>
<div class="pcenter"><div class="pcard">
 ${L.lbad?`<div class="lres">${bi((L.lhit||0)+' of '+(L.ltot||0)+(L.ltot===1?' word':' words')+' heard','سمعت '+(L.lhit||0)+' من '+(L.ltot||0)+' كلمة')}</div>`:''}
 ${L.ltyped?`<div class="ltyped"><span>كتبت · You wrote</span> <b>${esc(L.ltyped)}</b></div>`:''}
 <div class="pword" id="sent" style="--fs:${fsFor(it[0])}px">${sentenceHTML(it,L.lbad)}</div>
 <div id="glw">${glossHTML(it,L.gloss)}</div>
 ${L.miss?`<div class="rep"><button class="btn good" id="rep">${ico("play")} ${bi('Play it again','استمع مرة أخرى')}</button></div>`:''}
 <div class="phint">اضغط أي كلمة لتسمعها · Tap a word to hear it</div>
</div>
<div class="prow"><button class="linkbtn" id="more">${ico("book")} القاعدة والمزيد · Rule and more</button><button class="linkbtn" id="p2">${ico("turtle")} بطيء · Slow</button></div>
</div>
<div id="micmsg" class="sm mut"></div>
<div id="spk"></div>
<div id="speechNote" data-k="${dsk}">${note}</div>
<div class="pwrite" id="writeWrap" hidden>
 <div class="whead"><span class="lab">اكتبها · Type it</span><span class="wacts"><button class="linkbtn" id="reveal">أظهر · Show</button><button class="linkbtn" id="wclose">إغلاق · Close</button></span></div>
 <textarea class="in" id="in" lang="de" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="اكتب الجملة هنا · Type here"></textarea>
 <div class="row" style="margin-top:10px"><button class="btn good" id="chk">افحص · Check</button></div><div class="umrow"><button class="btn ghost sm" id="umk">ä</button><button class="btn ghost sm" id="umk2">ö</button><button class="btn ghost sm" id="umk3">ü</button><button class="btn ghost sm" id="umk4">ß</button></div>
 <div id="wr"></div>
</div>
<div class="morep" id="morePanel" hidden>
 <div class="row" style="flex-wrap:wrap"><button class="chip" id="wshow">${ico('pen')} Write it<span class="ar2"><bdi dir="rtl" lang="ar">اكتبها</bdi></span></button><button class="chip" id="t-en">${tx(S.set.en?'hideEn':'showEn')}</button><button class="chip" id="skip">${tx('skip')}</button></div>
 <div class="lesson" id="rule">${lessonHTML(u)}</div>
</div>
<div class="pbottom">
 <div class="pbtns">
  <button class="bigbtn bplay" id="p1"><span>${ico("play")}</span><span class="bl"><b>استمع</b><i>Play</i></span></button>
  <button class="bigbtn brec" id="mic"><span>${ico("mic")}</span><span class="bl"><b>سجّل</b><i>Record</i></span></button>
 </div>
 <button class="bigbtn bnext" id="nxt"><span class="bl"><b>${L.i+1<n?'التالي':'أنهِ الوحدة'}</b><i>${L.i+1<n?'Next':'Finish unit'}</i></span><span>→</span></button>
</div>
</div>`}
function listenView(u,it,n){const w=it[0].split(/\s+/).filter(Boolean);
return `<div class="pwrap">
<div class="pmeta">
 <div class="pmrow"><span class="punit">${esc(u.t)}</span>${L.q?'<span class="rvt">مراجعة · Review</span>':''}<span class="pnum">${L.i+1} / ${n}</span></div>
 <div class="pbar"><i style="width:${Math.round((L.i+1)/n*100)}%"></i></div>
</div>
<div class="pcenter"><div class="pcard">
 <div class="lhead">${ico("hp")} ${bi('Listen first','استمع أولًا')}</div>
 <div class="lshowrow"><button class="linkbtn" id="lshow">${L.lshow?bi('Hide','أخفِ'):bi('Show the words','أظهر الكلمات')}</button></div>
 <div class="ldots ${L.lshow?'off':''}" id="ldots">${w.map((_,k)=>`<i style="animation-delay:${k*70}ms"></i>`).join('')}</div>
 <div class="lsee ${L.lshow?'':'off'}" id="lsee"><b>${esc(it[0])}</b><span class="lseeAr" dir="rtl" lang="ar">${arH(it[3]||'')}</span></div>
 <div class="lcount">${bi(w.length===1?'1 word':w.length+' words',w.length===1?'كلمة واحدة':w.length+' كلمة')}</div>
 <div class="lplay"><button class="bigbtn bplay" id="p1"><span>${ico("play")}</span><span class="bl"><b>استمع</b><i>Play</i></span></button><button class="linkbtn lslow" id="p2">${ico("turtle")} بطيء · Slow</button></div>
</div>
</div>
<div id="micmsg" class="sm mut"></div>
<div class="ltype">
 <textarea class="in" id="lin" lang="de" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="اكتب ما سمعت · Type what you heard"></textarea>
 <button class="btn good block" id="lchk">افحص · Check</button>
 <button class="linkbtn lmissb" id="lmiss">لم أسمعها · I did not catch it</button>
</div>
</div>`}
function wireListen(){if(!L)return;const u=unitById(L.u),it=u.items[L.i];
const p1=$('#p1');if(p1)p1.onclick=()=>{p1.classList.add('on');say(it[0],.95,null,()=>p1.classList.remove('on'))};
const p2=$('#p2');if(p2)p2.onclick=()=>say(it[0],.55);
const sh=$('#lshow');if(sh)sh.onclick=()=>{L.lshow=!L.lshow;const a=$('#ldots'),b=$('#lsee');if(a)a.classList.toggle('off',L.lshow);if(b)b.classList.toggle('off',!L.lshow);sh.innerHTML=L.lshow?bi('Hide','أخفِ'):bi('Show the words','أظهر الكلمات');sfx.tap()};
if(!L.auto){L.auto=1;setTimeout(()=>{try{if(L&&L.ph==='listen')say(it[0],.95)}catch(e){}},420)}
const ta=$('#lin');
const lc=$('#lchk');if(lc)lc.onclick=()=>{const v=ta.value.trim();if(!v){ta.classList.remove('shake');void ta.offsetWidth;ta.classList.add('shake');return}
 const c=compareSpeech(it[0],v),tot=it[0].split(/\s+/).filter(Boolean).length;
 L.lhit=c.words.filter(x=>x.s==='ok'||x.s==='close').length;L.ltot=tot;L.lbad=c.words.filter(x=>x.s!=='ext').map(x=>x.s);
 L.ltyped=v;L.gloss=true;stepMark('listen');if(c.score<.6)addRev(L.u,L.i);else if(c.score>=.8)clearRev(iid(L.u,L.i));sfx.tap();L.ph='card';L.miss=false;render()};
const lm=$('#lmiss');if(lm)lm.onclick=()=>{stepMark('listen');addRev(L.u,L.i);sfx.tap();L.ph='card';L.miss=true;L.lbad=null;L.gloss=true;L.ltyped='';render()};
if(ta)ta.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();if(lc)lc.click()}});
}
function fsFor(t){const n=(t||'').replace(/\s+/g,' ').length;const vw=Math.min(window.innerWidth||390,430);
 if(n<=10)return Math.round(vw*0.112);if(n<=18)return Math.round(vw*0.094);if(n<=28)return Math.round(vw*0.078);
 if(n<=42)return Math.round(vw*0.064);if(n<=60)return Math.round(vw*0.055);return Math.round(vw*0.048)}
function lessonHTML(u){const ps=String(u.note).split('\n').map((p,k)=>`<p class="en2">${esc(p)}</p>`).join('');const arPs=u.noteAr?String(u.noteAr).split('\n').map(p=>`<p class="ar" dir="rtl" lang="ar">${arH(p)}</p>`).join(''):'';const tb=u.tbl?`<div class="tbw"><table class="tb">${u.tbl.map((r,k)=>`<tr>${r.map(c=>k===0&&u.th?`<th>${esc(c)}</th>`:`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table></div>${u.tbl[0].length>4?`<div class="tb-hint">${bi('Swipe the table sideways to see the other columns.','اسحب الجدول أفقيًا لرؤية بقية الأعمدة.')}</div>`:''}`:'';return`<div class="lt">${ico("book")} ${esc(u.t)}</div>${arPs}${ps}${tb}`}
function stepMark(s){L.steps[s]=true;const e=$(`#steps [data-s=${s}]`);if(e)e.classList.add('d');if(s==='listen'){const st=itemState(L.u,L.i);if(!st.lis){st.lis=1;S.items[iid(L.u,L.i)]=st;save()}}}
function wireLoop(){if(!L)return;const u=unitById(L.u),it=u.items[L.i];stepMark('read');
$$('#sent button').forEach(b=>b.onclick=e=>{e.stopPropagation();sfx.tap();b.classList.add('say');say(b.dataset.w.replace(/[.,!?:;]/g,''),.9,null,()=>b.classList.remove('say'))});
const p1=$('#p1');p1.onclick=()=>{p1.classList.add('on');say(it[0],.95,null,()=>{p1.classList.remove('on');stepMark('listen')})};
const p2=$('#p2');if(p2)p2.onclick=()=>{say(it[0],.55,null,()=>stepMark('listen'))};
const rev=$('#reveal');if(rev)rev.onclick=()=>{const sn=$('#sent');if(!sn)return;if(sn.classList.contains('blurred')){sn.classList.remove('blurred');rev.textContent='أخفِ · Hide';L.revealed=true}else{sn.classList.add('blurred');rev.textContent='أظهر · Show'}};
const wcl=$('#wclose');if(wcl)wcl.onclick=()=>{const w=$('#writeWrap');if(!w)return;w.hidden=true;const sn=$('#sent');if(sn)sn.classList.remove('blurred')};
$('#wshow').onclick=()=>{const w=$('#writeWrap');if(w){const mp=$('#morePanel');if(mp)mp.hidden=true;if(more)more.classList.remove('on');w.hidden=false;const sn=$('#sent');if(sn)sn.classList.add('blurred');const rv2=$('#reveal');if(rv2)rv2.textContent='أظهر · Show';w.scrollIntoView({block:'start'});const i=$('#in');if(i)setTimeout(()=>i.focus(),150)}};
const more=$('#more');if(more)more.onclick=()=>{const p=$('#morePanel');p.hidden=!p.hidden;if(!p.hidden){more.classList.add('on');p.scrollIntoView({block:'start'});fitRuleSoon()}else{more.classList.remove('on');p.style.maxHeight='';p.style.overflowY=''}};
$('#t-en').onclick=()=>{S.set.en=!S.set.en;save();render();wireLoop()};
$('#mic').onclick=()=>recordAttempt(it);
const glw=$('#glw');const bindGloss=()=>{if(!glw)return;const g=$('#gl');if(g)g.onclick=()=>{L.gloss=true;glw.innerHTML=glossHTML(it,true);bindGloss()};const gh=$('#glh');if(gh)gh.onclick=()=>{L.gloss=false;glw.innerHTML=glossHTML(it,false);bindGloss()}};bindGloss();
const rep=$('#rep');if(rep)rep.onclick=()=>{rep.classList.add('on');say(it[0],.95,null,()=>rep.classList.remove('on'))};
const ta=$('#in');[['#umk','ä'],['#umk2','ö'],['#umk3','ü'],['#umk4','ß']].forEach(([s,c])=>{const el=$(s);if(el)el.onclick=()=>{const a=ta.selectionStart;ta.setRangeText(c,a,ta.selectionEnd,'end');ta.focus()}});
$('#chk').onclick=()=>checkWrite(it);ta.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();checkWrite(it)}});
$('#nxt').onclick=advance;$('#skip').onclick=()=>advance(true);
setTimeout(()=>{if(canSpeak&&!deVoice()&&!bundleReady())speechNote('voice')},1500)}
function rateSelf(en,ar){const s=$('#spk');if(!s)return;
 s.innerHTML=(en?`<div class="banner">${bi(en,ar)}</div>`:'')+`<div class="row" style="margin-top:8px"><button class="btn good sm" data-r="1">${bi('Sounded right','بدا صحيحًا')}</button><button class="btn ghost sm" data-r="0">${bi('Not yet','ليس بعد')}</button></div>`;
 $$('#spk [data-r]').forEach(b=>b.onclick=()=>{if(b.dataset.r==='1'){stepMark('speak');L.spk=.8;sfx.good()}else sfx.bad()});fitSpkSoon()}
function fitSpk(){const s=$('#spk');if(!s)return;const pb=document.querySelector('.pbottom');
 if(!s.innerHTML.trim()){s.style.maxHeight='';s.style.overflowY='';return}
 s.style.maxHeight='';s.style.overflowY='visible';
 const lim=(pb?pb.getBoundingClientRect().top:innerHeight-200)-10;
 const nat=s.scrollHeight;
 let h=Math.max(96,lim-s.getBoundingClientRect().top);
 for(let i=0;i<3;i++){s.style.maxHeight=h+'px';const t=s.getBoundingClientRect().top;const nh=Math.max(96,lim-t);if(Math.abs(nh-h)<1){h=nh;break}h=nh}
 h=Math.min(nat,h);
 s.style.maxHeight=h+'px';s.style.overflowY=nat>h?'auto':'visible';s.style.overscrollBehavior='contain';s.style.scrollbarWidth='thin';s.scrollTop=0;
 const r=s.getBoundingClientRect();
 if(r.bottom>lim){const pageMax=Math.max(0,document.documentElement.scrollHeight-innerHeight);const need=Math.min(r.bottom-lim,pageMax);if(need>1)window.scrollBy(0,need)}
 if(!window.__fitObs){window.__fitObs=1;
  if(window.ResizeObserver){try{new ResizeObserver(()=>{clearTimeout(window.__fitS);window.__fitS=setTimeout(fitSpk,120)}).observe(document.body)}catch(e){}}
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>fitSpk()).catch(()=>{})}}
function fitSpkSoon(){fitSpk();setTimeout(fitSpk,350);setTimeout(fitSpk,900)}
function fitRule(){const p=$('#morePanel');if(!p||p.hidden)return;const pb=document.querySelector('.pbottom');
 p.style.maxHeight='';p.style.overflowY='visible';
 const lim=(pb?pb.getBoundingClientRect().top:innerHeight-200)-10;
 const nat=p.scrollHeight;
 let h=Math.max(120,lim-p.getBoundingClientRect().top);
 for(let i=0;i<3;i++){p.style.maxHeight=h+'px';const t=p.getBoundingClientRect().top;const nh=Math.max(120,lim-t);if(Math.abs(nh-h)<1){h=nh;break}h=nh}
 h=Math.min(nat,h);
 p.style.maxHeight=h+'px';p.style.overflowY=nat>h?'auto':'visible';p.style.overscrollBehavior='contain';p.style.scrollbarWidth='thin';p.style.scrollTop=0;
 const r=p.getBoundingClientRect();
 if(r.bottom>lim){const pageMax=Math.max(0,document.documentElement.scrollHeight-innerHeight);const need=Math.min(r.bottom-lim,pageMax);if(need>1)window.scrollBy(0,need)}
}
function fitRuleSoon(){fitRule();setTimeout(fitRule,350);setTimeout(fitRule,900)}
const legendSeen={};
function legendNote(){const seen=legendSeen[L.u];legendSeen[L.u]=1;
 if(seen)return bi('Green matched, amber close, red different, dashed not heard.','أخضر مطابق، أصفر قريب، أحمر مختلف، متقطع لم يُسمع.');
 return bi('Green: matched. Amber: close. Red: different word heard. Dashed: not heard. The browser\'s recogniser tends to guess the most likely German word, so it can be generous and it cannot judge fine accent. Treat the score as a guide, and use the slow playback to compare.','أخضر: مطابق. أصفر: قريب. أحمر: سُمعت كلمة مختلفة. متقطع: لم تُسمع. يميل المتصفح إلى تخمين أقرب كلمة ألمانية، لذلك قد يكون متساهلًا ولا يستطيع الحكم على اللكنة الدقيقة. اعتبر النتيجة دليلًا فقط، واستخدم التشغيل البطيء للمقارنة.')}
let silentKey=null,silentN=0;
addEventListener('resize',()=>{clearTimeout(window.__fitT);window.__fitT=setTimeout(()=>{fitSpk();fitRule()},120)});
function micLog(kind,o){try{o=o||{};const T={
 scored:['سُمع، الدقة '+o.pct+'%'+(o.heard?' · «'+String(o.heard).slice(0,40)+'»':''),'heard, '+o.pct+'% match'+(o.heard?' · "'+String(o.heard).slice(0,40)+'"':'')],
 nothing:['لم يسمع شيئًا','heard nothing'],
 selfrate:['لم يسمعك مرتين، انتقل إلى التقييم الذاتي','nothing twice, moved to self-rating'],
 startfail:['تعذّر تشغيل الميكروفون','could not start the microphone'],
 denied:['الميكروفون محظور لهذا الموقع','microphone blocked for this site'],
 nomedia:['هذا المتصفح لا يسجّل الصوت','this browser cannot record audio'],
 nomicro:['لا يوجد ميكروفون في الجهاز','no microphone found on this device'],
 nosr:['التعرّف على الكلام غير متاح في هذا المتصفح','speech recognition not available in this browser'],
 error:['تعذّر تشغيل الميكروفون','the microphone did not start'],
 err:['توقف التعرّف ('+(o.code||'?')+')','recognition stopped ('+(o.code||'?')+')']};
const t=T[kind];if(!t)return;
S.miclog=Array.isArray(S.miclog)?S.miclog:[];S.miclog.push({t:Date.now(),ar:t[0],en:t[1]});if(S.miclog.length>12)S.miclog=S.miclog.slice(-12);save()}catch(e){}}
function micLogText(){const L=Array.isArray(S.miclog)?S.miclog:[];const hhmm=t=>{const d=new Date(t);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const lines=L.slice().reverse().map(e=>hhmm(e.t)+' · '+e.ar+' / '+e.en);
const sr=!!SR;const dev=String(navigator.userAgent||'').replace(/\s+/g,' ').slice(0,110);
return ['Deutsch-Weg · سجل التسجيل / Record log','',...(lines.length?lines:['(فارغ / empty)']),'','الجهاز / device: '+dev,'التعرّف على الكلام / speech recognition: '+(sr?'متاح / available':'غير متاح / not available')].join('\n')}
function micLogView(){const L=Array.isArray(S.miclog)?S.miclog:[];const hhmm=t=>{const d=new Date(t);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const rows=L.length?L.slice().reverse().map(e=>`<div style="padding:6px 0;border-bottom:1px solid var(--line)"><b>${hhmm(e.t)}</b> · ${esc(e.ar)}<div class="sm mut">${esc(e.en)}</div></div>`).join(''):`<div class="sm mut">${bi('Nothing yet. Tap Record once and it appears here.','لا شيء بعد. المس «سجّل» مرة واحدة وسيظهر هنا.')}</div>`;
return rows+`<div class="row" style="margin-top:10px"><button class="btn good" id="mlgsh">${bi('Send it','أرسله')}</button></div><textarea class="in" id="mlgtx" readonly style="margin-top:8px;min-height:96px;font-size:12px">${esc(micLogText())}</textarea>`}
function micNote(kind){const m=$('#micmsg');if(!m)return;const T={
 denied:['Microphone is blocked for this site. Tap the lock icon next to the address, choose Permissions, allow the microphone, then tap Record again.','الميكروفون محظور لهذا الموقع. اضغط رمز القفل بجانب العنوان، اختر «الأذونات»، اسمح بالميكروفون، ثم اضغط سجّل مرة أخرى.'],
 nomedia:['This browser cannot record audio. Open the link in Chrome.','هذا المتصفح لا يستطيع التسجيل. افتح الرابط في كروم.'],
 nomicro:['No microphone was found on this device.','لم يُعثر على ميكروفون في هذا الجهاز.'],
 nosr:['Chrome on Android or Safari on iPhone can check your pronunciation. Here you rate yourself:','كروم على أندرويد أو سفاري على الآيفون يستطيع الحكم على نطقك. هنا قيّم نفسك:'],
 error:['The microphone did not start. Check the browser permissions and try again.','لم يعمل الميكروفون. تحقّق من أذونات المتصفح وحاول مرة أخرى.']};
 const t=T[kind]||T.error;m.innerHTML=withWriteHint(bi(t[0],t[1]));micLog(kind)}
async function recordAttempt(it){const mic=$('#mic');
 if(!SR){micNote('nosr');rateSelf();return}
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){micNote('nomedia');return}
 try{const st=await navigator.mediaDevices.getUserMedia({audio:true});st.getTracks().forEach(t=>t.stop())}
 catch(e){const n=(e&&e.name)||'';micNote(n==='NotAllowedError'||n==='SecurityError'?'denied':n==='NotFoundError'||n==='OverconstrainedError'?'nomicro':n==='NotSupportedError'?'nomedia':'error');return}
 toggleRec(it)}
function wireLoop2(){wireLoop()}
function toggleRec(it){const mic=$('#mic'),msg=$('#micmsg');
if(!SR){rateSelf('No speech recognition here. Say it aloud, then rate yourself:','لا يوجد تعرّف على الكلام هنا. انطق الجملة بصوت عالٍ ثم قيّم نفسك:');return}
if(rec){try{rec.stop()}catch(e){}return}
if(canSpeak){try{speechSynthesis.cancel()}catch(e){}};
const r=new SR();rec=r;r.lang='de-DE';r.interimResults=true;r.maxAlternatives=3;r.continuous=false;let got=false;
r.onstart=()=>{mic.classList.add('rec');msg.innerHTML=bi('Listening... say the sentence, then tap again or pause.','أنا أستمع... انطق الجملة ثم المس مرة أخرى أو توقف.');sfx.tap();buzz(15)};
r.onresult=e=>{const res=e.results[e.results.length-1];if(!res.isFinal){msg.innerHTML=bi('Hearing: '+res[0].transcript,'أسمع: '+res[0].transcript);return}got=true;let best=null;for(let k=0;k<res.length;k++){const c=compareSpeech(it[0],res[k].transcript);if(!best||c.score>best.c.score)best={c,t:res[k].transcript}}micLog('scored',{pct:Math.round(best.c.score*100),heard:best.t});showSpeech(it,best.c,best.t)};
r.onerror=e=>{micLog('err',{code:e.error});const m={'not-allowed':['Microphone blocked. Allow microphone access for this site in the browser settings, then try again.','الميكروفون محظور. اسمح لهذا الموقع باستخدام الميكروفون من إعدادات المتصفح ثم حاول مرة أخرى.'],'service-not-allowed':['Speech recognition is blocked on this device or browser.','التعرّف على الكلام محظور في هذا الجهاز أو المتصفح.'],'no-speech':['I did not hear anything. Move closer and try again.','لم أسمع شيئًا. اقترب من الميكروفون وحاول مرة أخرى.'],'audio-capture':['No microphone found.','لم يُعثر على ميكروفون.'],'network':['Speech recognition needs an internet connection.','التعرّف على الكلام يحتاج إلى اتصال بالإنترنت.'],'language-not-supported':['German speech recognition is not available in this browser.','التعرّف على الكلام الألماني غير متاح في هذا المتصفح.']}[e.error]||['Recognition stopped ('+e.error+').','توقف التعرّف على الكلام.'];
 if(e.error==='no-speech'){const sk=iid(L.u,L.i);if(silentKey!==sk){silentKey=sk;silentN=0}silentN++;
  if(silentN>=2){got=true;micLog('selfrate');$('#micmsg').innerHTML=bi('Tap the microphone to try again.','المس الميكروفون للمحاولة مرة أخرى.');rateSelf('Your phone is not hearing you. Say it aloud, then rate yourself:','ميكروفون هاتفك لا يسمعك. انطق الجملة بصوت عالٍ ثم قيّم نفسك:');return}}
 msg.innerHTML=withWriteHint(bi(m[0],m[1]));got=true};
r.onend=()=>{mic.classList.remove('rec');rec=null;if(!got){msg.innerHTML=withWriteHint(bi('I did not catch that. Tap the microphone and try again.','لم ألتقط ذلك. المس الميكروفون وحاول مرة أخرى.'));micLog('nothing')}};
try{r.start()}catch(e){rec=null;micLog('startfail');msg.innerHTML=withWriteHint(bi('Could not start the microphone.','تعذّر تشغيل الميكروفون.'))}}
function showSpeech(it,c,heard){const pct=Math.round(c.score*100);const col=pct>=80?'#3ddc97':pct>=50?'#ffc857':'#ff6b7a';
const bad=c.words.filter(w=>w.s==='bad'||w.s==='close'||w.s==='miss');const tips=[];bad.forEach(w=>{tipsFor(w.w).slice(0,1).forEach(t=>{if(!tips.some(x=>x.k===t[0]))tips.push({k:t[0],w:w.w,m:t[1]})})});
$('#spk').innerHTML=`<div class="score">${ringSVG(c.score,86,9,col,pct+'%','match')}<div><b>${pct>=90?bi('Very clear.','واضح جدًا.'):pct>=70?bi('Good, a few words to fix.','جيد، بعض الكلمات تحتاج إلى تصحيح.'):pct>=40?bi('Getting there. Listen again and repeat.','اقتربت. استمع مرة أخرى وكرّر.'):bi('Not recognised well. Listen, then try again.','لم أتعرّف عليها جيدًا. استمع ثم حاول مرة أخرى.')}</b><div class="mut sm">${bi('I heard: "'+heard+'"','سمعتُ: «'+heard+'»')}</div></div></div>
<div class="words">${c.words.map((w,k)=>`<div class="w ${w.s==='ok'?'ok':w.s==='close'?'close':w.s==='bad'?'bad':w.s==='miss'?'miss':'ext'}" style="animation-delay:${k*60}ms">${esc(w.w)}${w.h&&w.s!=='ok'?`<small>${tx('heardL')}: ${esc(w.h)}</small>`:w.s==='miss'?'<small>'+tx('notHeard')+'</small>':''}</div>`).join('')}</div>
${tips.length?`<div class="tips">${tips.slice(0,3).map(t=>`<div class="tip"><b>${esc(t.w)}</b>: ${esc(t.m)}${arLine(AR_TIP[t.k])}</div>`).join('')}</div>`:''}
<div class="note">${legendNote()}</div>`;
L.spk=Math.max(L.spk||0,c.score);if(c.score<.6)addRev(L.u,L.i);else if(c.score>=.8)clearRev(iid(L.u,L.i));animRings($('#spk'));$$('#spk .w').forEach(w=>w.onclick=()=>{if(w.classList.contains('ext'))return;say(w.firstChild.textContent,.7)});
if(c.score>=.7){stepMark('speak');sfx.good();buzz([20,40,20])}else{sfx.bad();buzz(40)}$('#micmsg').innerHTML=bi('Tap the microphone to try again.','المس الميكروفون للمحاولة مرة أخرى.');fitSpkSoon()}
async function checkWrite(it){const ta=$('#in'),v=ta.value.trim();if(!v)return;const r=compareWrite(it[0],v),box=$('#wr'),card=$('#loopc');
if(r.ok){const dif=`<div class="diff">${r.diff.map(d=>`<span class="ok">${esc(d.w)}</span>`).join(' ')}</div>`;
 if(L.revealed){box.innerHTML=dif+`<div class="note">${bi('That matches, but you revealed the sentence, so it does not count as a written answer. Close the drill, open it again and type it from memory to earn it.','الجملة مطابقة، لكنك أظهرت الجملة، لذلك لا تُحتسب كتابةً. أغلق التمرين وافتحه مرة أخرى واكتبها من ذاكرتك لتُحتسب.')}</div>`;complete(true);return}
 stepMark('write');clearRev(iid(L.u,L.i));box.innerHTML=dif+`<div class="ex" style="background:rgba(61,220,151,.1);border-color:rgba(61,220,151,.4)"><b style="color:#8bf0c1">${bi('Perfect. Every word, capital letter and mark is right.','ممتاز! كل كلمة وكل حرف كبير وكل علامة صحيحة.')}</b></div>`;card.classList.add('glow');setTimeout(()=>card.classList.remove('glow'),1000);complete(false);return}
L.mistakes++;if(r.ex.length>1)addRev(L.u,L.i);sfx.bad();buzz([30,30,30]);ta.classList.remove('shake');void ta.offsetWidth;ta.classList.add('shake');
box.innerHTML=`<div class="diff">${r.diff.map(d=>`<span class="${d.s}">${esc(d.w)}</span>`).join(' ')}</div><div class="exp">${r.ex.slice(0,6).map(e=>`<div class="ex"><b>${esc(e[0])}.</b> ${esc(e[1])}${arLine(AR_EX[e[0]])}</div>`).join('')}</div><div class="note">${bi('Correct sentence:','الجملة الصحيحة:')}<b>${esc(it[0])}</b>${bi('Fix it and check again.','صحّحها ثم افحص مرة أخرى.')}</div>`}
function complete(revealed){if(L.done)return;L.done=true;const k=iid(L.u,L.i),st=itemState(L.u,L.i);st.m=Math.min(3,st.m+1);st.n++;st.spk=Math.max(st.spk||0,L.spk||0);st.wr=revealed?0:1;if(revealed)st.rv=1;st.t=Date.now();S.items[k]=st;let xp=10+(L.spk>=.8?5:0)+((L.mistakes===0&&!revealed)?5:0);S.xp+=xp;bump();save();sfx.good();buzz([30,50,30,50,60]);confetti(revealed?40:(L.mistakes?50:100));toast('+'+xp+' XP'+((L.mistakes===0&&!revealed)?' · first try':''));const x=$('.chip span:last-child');$$('header .chip')[1].lastElementChild.textContent=S.xp;$$('header .chip')[0].lastElementChild.textContent=curStreak()}
function advance(skipped){stopAll();const u=unitById(L.u);if(!L.done&&skipped!==true&&false){}
if(!L.done){const k=iid(L.u,L.i);const st=itemState(L.u,L.i);st.n++;S.items[k]=st;save()}
if(L.q){const nx=L.q.shift();if(nx)return startItem(nx[0],nx[1],L.q);toast('Review done');return go('home')}
if(L.i+1<u.items.length)return startItem(L.u,L.i+1);
const cnt=unitDone(u.id)===u.items.length;sfx.win();confetti(160);const same=UNITS.filter(x=>x.trk===u.trk);const idx=same.findIndex(x=>x.id===u.id);const nx=same[idx+1];S.cur=nx?{u:nx.id,i:0}:{u:u.id,i:0};save();
const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="card" style="text-align:center"><div style="font-size:54px">🎉</div><h1>${cnt?bi('Unit complete','اكتملت الوحدة'):bi('Unit finished','انتهت الوحدة')}</h1><p class="mut">${esc(u.t)}</p><div class="sm" style="display:inline-block;text-align:start;margin:8px 0;line-height:1.75">${u.dlg?(()=>{const row=(a,b)=>`<div>${bi(a,b)}</div>`;const qr=(L&&L.qright)||0,rep=(L&&L.rep)||0;return row('Heard the dialogue','استمعت إلى الحوار')+row('Questions right: '+qr+' of '+u.dlg.qs.length,'أسئلة صحيحة: '+qr+' من '+u.dlg.qs.length)+row('Lines replayed: '+rep,'أسطر أعدت سماعها: '+rep)})():(()=>{const N=u.items.length,sts=u.items.map((_,i)=>itemState(u.id,i));const heard=sts.filter(s=>s.lis).length,spoke=sts.filter(s=>s.spk>0).length,wrote=sts.filter(s=>s.wr).length,left=N-wrote;const row=(a,b)=>`<div>${bi(a,b)}</div>`;return row('Heard '+heard+' of '+N,'استمعت إلى '+heard+' من '+N)+row('Spoke '+spoke+' of '+N,'تحدّثت '+spoke+' من '+N)+row('Wrote '+wrote+' of '+N+' correctly','كتبت '+wrote+' من '+N+' بشكل صحيح')+(left>0?row(left+' still to write. Come back to them from the path.',left+' لم تُكتب بعد. ارجع إليها من صفحة المسار.'):row('All '+N+' written correctly.','كتبت كل الجمل بشكل صحيح.'))})()}</div><div style="display:grid;gap:8px;margin-top:10px;text-align:center">${revAll().length?`<button class="btn good block" style="display:block" id="m-rv">${bi('Sentences due for review','جمل مستحقة للمراجعة')}<small style="display:block;font-weight:500;opacity:.85">${revAll().length} ${revAll().length===1?'sentence':'sentences'}</small></button>`:''}${nx?`<button class="btn block" style="display:block" id="m-n">${tx('nextU')}<small style="display:block;font-weight:500;opacity:.85">${esc(nx.t)}</small></button>`:''}<button class="btn ghost block" style="display:block;padding:11px 14px" id="m-h">${tx('home')}</button></div></div>`;document.body.appendChild(m);
const cl=()=>m.remove();if(nx)$('#m-n',m).onclick=()=>{cl();startItem(nx.id,0)};$('#m-h',m).onclick=()=>{cl();go('home')};const mrv=$('#m-rv',m);if(mrv)mrv.onclick=()=>{cl();startRev(revAll())}}
// ---------- FREE WRITE ----------
function freeView(){return`<div class="card"><h1>${tx('freeT')}</h1><p class="mut">${bi('Write any German you like: a sentence for work, an email line, a question. You get every mistake marked, with a short explanation.','اكتب أي جملة ألمانية تريدها: جملة للعمل أو سطرًا في بريد أو سؤالًا. ستحصل على كل خطأ مع علامة وشرح قصير.')}</p><textarea class="in" id="fin" lang="de" spellcheck="false" autocapitalize="sentences" placeholder="z. B. Ich habe heute einen Termin beim Arzt."></textarea><div class="row" style="margin-top:10px"><button class="btn good" id="fchk">${tx('freeChk')}</button><button class="btn ghost sm" id="fu1">ä</button><button class="btn ghost sm" id="fu2">ö</button><button class="btn ghost sm" id="fu3">ü</button><button class="btn ghost sm" id="fu4">ß</button></div><div id="fout"></div><div class="note">${bi('Your text is sent to the LanguageTool service (languagetool.org) to be checked. Do not type patient data or private details here.','يُرسل نصك إلى خدمة LanguageTool (languagetool.org) لفحصه. لا تكتب هنا بيانات مرضى أو تفاصيل خاصة.')}</div></div>`}
function localCheck(text){const out=[];const t=text.trim();if(!t)return out;if(/^\p{Ll}/u.test(t))out.push({m:'Sentences start with a capital letter.',s:0,l:1});
if(!/[.!?:]$/.test(t))out.push({m:'The sentence has no final punctuation (. ? !).',s:t.length,l:0});
if(/ {2,}/.test(t))out.push({m:'Double space.',s:t.search(/ {2,}/),l:2});
const re=/[\p{L}]+/gu;let m;while((m=re.exec(t))){const w=m[0];const c=w[0].toUpperCase()+w.slice(1);if(NOUNS.has(c)&&w!==c)out.push({m:'"'+w+'" is a noun. German nouns are written with a capital: "'+c+'".',s:m.index,l:w.length,fix:c})}
return out}
async function ltCheck(text){const ac=new AbortController();const to=setTimeout(()=>ac.abort(),8000);try{const r=await fetch('https://api.languagetool.org/v2/check',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({language:'de-DE',text}),signal:ac.signal});if(!r.ok)throw new Error('HTTP '+r.status);const j=await r.json();return j.matches||[]}finally{clearTimeout(to)}}
function renderMatches(text,ms,src){const mk=ms.map(m=>({s:m.offset??m.s,l:m.length??m.l,msg:m.message||m.m,cat:m.rule?.category?.id||'MISC',rep:(m.replacements||[]).slice(0,3).map(x=>x.value).concat(m.fix?[m.fix]:[]).slice(0,3),short:m.shortMessage})).sort((a,b)=>a.s-b.s);
let h='',p=0;mk.forEach((m,k)=>{if(m.s<p)return;h+=esc(text.slice(p,m.s))+`<span class="e" data-k="${k}">${esc(text.slice(m.s,m.s+m.l)||'\u00a0\u2423')}</span>`;p=m.s+m.l});h+=esc(text.slice(p));
if(!mk.length)return`<div class="ex" style="margin-top:14px;background:rgba(61,220,151,.1);border-color:rgba(61,220,151,.4)"><b style="color:#8bf0c1">${bi('No mistakes found.','لم أجد أخطاء.')}</b> ${src==='lt'?bi('The grammar checker found nothing to correct. It can miss errors, so read it once more.','لم يجد مدقق القواعد ما يصحّحه. قد تفوته أخطاء، لذلك اقرأ النص مرة أخرى.'):''}</div>`;
return`<div class="diff" style="margin-top:14px;white-space:pre-wrap;font-weight:500">${h}</div><div class="exp">${mk.map((m,k)=>`<div class="ex lt"><b>${esc(text.slice(m.s,m.s+m.l)||'(end of text)')}</b>: ${esc(m.msg)}<div class="mut sm">${esc(GLOSS[m.cat]||GLOSS.MISC)}${arLine(AR_GLOSS[m.cat]||AR_GLOSS.MISC)}</div>${m.rep.map(r=>`<button class="fix" data-s="${m.s}" data-l="${m.l}" data-r="${esc(r)}">${esc(r)}</button>`).join('')}</div>`).join('')}</div>`}
async function runFree(ta,out,after){const text=ta.value;if(!text.trim())return;out.innerHTML='<div class="note">'+bi('Checking...','جارٍ الفحص...')+'</div>';let html;try{const ms=await ltCheck(text);const loc=localCheck(text).filter(x=>!ms.some(m=>m.offset<=x.s&&m.offset+m.length>=x.s));html=renderMatches(text,ms.concat(loc),'lt')}catch(e){html=`<div class="banner">${bi('The online grammar checker is not reachable right now ('+(e.message||'offline')+'). Showing only the basic offline checks: capital letters, final punctuation, and nouns this app knows. Grammar is not checked.','مدقق القواعد عبر الإنترنت غير متاح الآن. أعرض فقط الفحوصات الأساسية دون إنترنت: الحروف الكبيرة وعلامات الترقيم الأخيرة والأسماء التي يعرفها التطبيق. القواعد لا تُفحص.')}</div>`+renderMatches(text,localCheck(text),'local')}
out.innerHTML=html;$$('.fix',out).forEach(b=>b.onclick=()=>{ta.value=text.slice(0,+b.dataset.s)+b.dataset.r+text.slice(+b.dataset.s+ +b.dataset.l);sfx.tap();runFree(ta,out,after)});after&&after(html)}
function wire(){if(route==='loop'){if(L&&unitById(L.u)&&unitById(L.u).dlg)wireDlg();else if(L&&L.ph==='listen')wireListen();else wireLoop()}if(route==='home'){$('#cont').onclick=()=>{const d=revDue();if(d.length)return startRev(d);const t=nextTarget();startItem(t.u.id,t.i)};const rv=$('#rev');if(rv)rv.onclick=()=>{const q=Object.entries(S.items).filter(([k,v])=>v.n>0&&v.m===0).map(([k])=>k.split(':')).map(a=>[a[0],+a[1]]);const f=q.shift();startItem(f[0],f[1],q)}}
if(route==='path'){$$('.seg button').forEach(b=>b.onclick=()=>{trk=b.dataset.t;render()});$$('.node').forEach(n=>n.onclick=e=>{const k=e.target.closest('[data-k]');if(k){e.stopPropagation();const id=k.dataset.k,u=unitById(id);u.items.forEach((_,i)=>{const s=itemState(id,i);if(s.m<1){s.m=1;s.skipped=1}S.items[iid(id,i)]=s});save();toast(u.t+': marked as known');render();return}const u=unitById(n.dataset.u);let i=u.items.findIndex((_,i)=>itemState(u.id,i).m<1);if(i<0)i=0;startItem(u.id,i)})}
if(route==='free'){const ta=$('#fin'),out=$('#fout');$('#fchk').onclick=()=>runFree(ta,out);[['#fu1','ä'],['#fu2','ö'],['#fu3','ü'],['#fu4','ß']].forEach(([s,c])=>$(s).onclick=()=>{ta.setRangeText(c,ta.selectionStart,ta.selectionEnd,'end');ta.focus()})}}
function infoModal(){const tot=UNITS.reduce((a,u)=>a+u.items.length,0);const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="card"><h1>Deutsch-Weg</h1><p class="mut">${bi('A personal German trainer, built for one learner, from zero to B2. One loop for every sentence: read, listen, speak, write.','مدرّب ألمانية شخصي صُنع لمتعلّم واحد، من الصفر حتى B2. حلقة واحدة لكل جملة: اقرأ، استمع، انطق، اكتب.')}</p>
<h2>${bi('What it can and cannot judge','ما يستطيع الحكم عليه وما لا يستطيع')}</h2><ul class="pl sm"><li>${bi('Speaking: uses your browser\'s speech recognition. It shows which words it understood. It cannot judge accent precisely and may be generous, because it guesses likely German words.','النطق: يستخدم التعرّف على الكلام في متصفحك. يُظهر الكلمات التي فهمها، لكنه لا يحكم على اللكنة بدقة وقد يتساهل لأنه يخمّن كلمات ألمانية محتملة.')}</li><li>${bi('Playback: uses your phone\'s German voice. Quality depends on the voice installed.','التشغيل الصوتي: يستخدم صوت الألمانية في هاتفك. تعتمد الجودة على الصوت المثبّت.')}</li><li>${bi('Writing: your sentence is compared with the target here, on your device. Free writing is checked by LanguageTool online. If it is unreachable you get only basic offline checks.','الكتابة: تُقارن جملتك بالجملة الصحيحة هنا على جهازك. الكتابة الحرة يفحصها LanguageTool عبر الإنترنت، وإن لم يكن متاحًا تحصل على فحوصات أساسية فقط.')}</li><li>${bi('Progress is stored in this browser only. Clearing site data erases it.','يُحفظ تقدمك في هذا المتصفح فقط. مسح بيانات الموقع يمحوه.')}</li></ul>
<h2>${bi('Content','المحتوى')}</h2><p class="sm mut">${bi(tot+' sentences in '+UNITS.length+' units are ready, written for this app. Only units with checked German and Arabic are shown. More units are being added. If you spot an error, tell me and it gets fixed.','هناك '+tot+' جملة في '+UNITS.length+' وحدة جاهزة، كُتبت لهذا التطبيق. لا تظهر إلا الوحدات التي روجع ألمانيّها وعربيّها. تُضاف وحدات أخرى. إذا وجدت خطأ فأخبرني ليُصحَّح.')}</p>
<h2 id="setblk">${tx('settings')}</h2><div class="row"><button class="chip" id="s-snd">${sndL()}</button><button class="chip" id="s-goal">${goalL()}</button><button class="chip" id="s-lang">${langL()}</button></div><div style="margin-top:16px"><button class="chip" id="mlg">${bi('Record log: what the microphone did','سجل التسجيل: ما فعله الميكروفون')}</button></div><div id="mlgbox" hidden style="margin-top:10px"></div>
<div class="row" style="margin-top:16px"><button class="btn" id="m-c">${tx('close')}</button><button class="btn ghost sm" id="m-r">${tx('reset')}</button></div></div>`;document.body.appendChild(m);
$('#m-c',m).onclick=()=>{m.remove();render()};$('#s-snd',m).onclick=e=>{S.set.snd=!S.set.snd;save();e.currentTarget.innerHTML=sndL();sfx.tap()};$('#s-goal',m).onclick=e=>{S.set.goal=S.set.goal>=20?3:S.set.goal===3?5:S.set.goal===5?10:20;save();e.currentTarget.innerHTML=goalL()};$('#s-lang',m).onclick=e=>{const o=[undefined,'ae','de'];S.set.lang=o[(o.indexOf(S.set.lang)+1)%3];if(!S.set.lang)delete S.set.lang;save();render();m.remove();infoModal()};
$('#mlg',m).onclick=()=>{const b=$('#mlgbox',m);b.hidden=!b.hidden;if(!b.hidden){b.innerHTML=micLogView();const sh=$('#mlgsh',m);if(sh)sh.onclick=async()=>{const txt=micLogText();try{if(navigator.share){await navigator.share({title:'Deutsch-Weg',text:txt});return}}catch(e){}const ta=$('#mlgtx',m);if(ta){ta.focus();ta.select();try{document.execCommand('copy')}catch(e){}toast('Copied')}}}};
$('#m-r',m).onclick=e=>{if(e.target.dataset.s){localStorage.removeItem(KEY);S=load();m.remove();go('home')}else{e.target.dataset.s=1;e.target.textContent='Tap again to erase everything'}};m.onclick=e=>{if(e.target===m){m.remove()}}}

// ---------- in-app browser gate ----------
const INAPP=/WhatsApp|FBAN|FBAV|Instagram|Line\/|MicroMessenger/i.test(navigator.userAgent);
function inAppGate(){
 if(!INAPP)return false;
 try{if(sessionStorage.getItem('dw.inapp')==='1')return false}catch(e){}
 const g=document.createElement('div');g.className='gate';g.id='gate';
 g.innerHTML=`<div class="gatecard">
 <div class="gatetop"><span class="flag"><b></b><b></b><b></b></span><b>Deutsch-Weg</b></div>
 <h1 dir="rtl" lang="ar">افتح الرابط في كروم</h1>
 <p dir="rtl" lang="ar" class="gar">أنت الآن داخل متصفح واتساب. هذا المتصفح لا يشغّل الصوت ولا الميكروفون، لذلك لا يعمل الاستماع ولا النطق هنا.</p>
 <ol dir="rtl" lang="ar" class="gar"><li>اضغط النقاط الثلاث ⋯ في أعلى الشاشة.</li><li>اختر «فتح في المتصفح» أو Open in browser.</li><li>إن لم تجدها، انسخ الرابط من الأسفل وألصقه في كروم.</li></ol>
 <p class="gaen"><b>Open the link in Chrome.</b> You are inside the WhatsApp browser, which blocks sound and the microphone, so listening and speaking cannot work here. Tap ⋯ at the top and choose Open in browser, or copy the link below into Chrome.</p>
 <div class="gateurl" id="gateurl">${esc(location.href)}</div>
 <a class="btn block" id="gatechrome" href="intent://${location.host}${location.pathname}#Intent;scheme=https;package=com.android.chrome;end">افتح في كروم · Open in Chrome</a>
 <div class="gaterow"><button class="btn ghost block" id="gateskip">أكمل بدون صوت · Continue without audio</button></div>
 </div>`;
 document.body.appendChild(g);
 $('#gateskip').onclick=()=>{try{sessionStorage.setItem('dw.inapp','1')}catch(e){}g.remove();go('home')};
 $('#gateurl').onclick=()=>{try{const r=document.createRange();r.selectNodeContents($('#gateurl'));const sel=getSelection();sel.removeAllRanges();sel.addRange(r);document.execCommand('copy');toast('تم نسخ الرابط · Link copied')}catch(e){}};
 return true;
}
document.addEventListener('DOMContentLoaded',()=>{$('nav.dock').classList.add('single');$('nav.dock').innerHTML=`<button id="navbtn" class="navone"><span class="dots">⋯</span><span class="lb">القائمة · Menu</span></button>`;$('nav.dock').onclick=e=>{const b=e.target.closest('button');if(!b)return;sfx.tap();toggleNavSheet()};if(inAppGate())return;const qp=new URLSearchParams(location.search),vw=qp.get('v');if(vw==='path'||vw==='free'||vw==='home'){go(vw)}else if(vw==='loop'){const qu=qp.get('u'),qi=parseInt(qp.get('i')||'0',10);if(qu&&unitById(qu)){const uu=unitById(qu);startItem(qu,(isFinite(qi)&&qi>=0&&qi<uu.items.length)?qi:0)}else if(S.cur&&unitById(S.cur.u)){const uu=unitById(S.cur.u);startItem(S.cur.u,(isFinite(S.cur.i)&&S.cur.i>=0&&S.cur.i<uu.items.length)?S.cur.i:0)}else{const t0=nextTarget();startItem(t0.u.id,t0.i)}}else if(!S.seen){S.seen=1;save();go('home')}else{const t0=nextTarget();startItem(t0.u.id,t0.i)}});
