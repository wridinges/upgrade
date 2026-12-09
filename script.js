'use strict';
const R=['Consumer Grade','Industrial Grade','Mil-Spec','Restricted','Classified','Covert','Extraordinary'],
C=['#b0c3d9','#5e98d9','#4b69ff','#8847ff','#d32ce6','#eb4b4b','#e4ae39'],
W=['Factory New','Minimal Wear','Field-Tested','Well-Worn','Battle-Scarred'],
WB=[[0,.07],[.07,.15],[.15,.38],[.38,.45],[.45,1]],M=[1,.7,.5,.38,.3],BASE=[.2,.6,2,8,30,120,900],
APIS=['https://bymykel.github.io/CSGO-API/api/en/skins.json','https://cdn.jsdelivr.net/gh/ByMykel/CSGO-API@main/public/api/en/skins.json','https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/skins.json'],
SEED='AK-47|Redline|Rifles|Classified;AK-47|Vulcan|Rifles|Covert;AK-47|Fire Serpent|Rifles|Covert;AK-47|Asiimov|Rifles|Covert;AK-47|Neon Rider|Rifles|Covert;AK-47|Slate|Rifles|Mil-Spec;AK-47|Elite Build|Rifles|Mil-Spec;AK-47|Safari Mesh|Rifles|Consumer Grade;M4A4|Howl|Rifles|Contraband;M4A4|Asiimov|Rifles|Covert;M4A4|Desolate Space|Rifles|Classified;M4A4|The Emperor|Rifles|Covert;M4A1-S|Printstream|Rifles|Covert;M4A1-S|Hyper Beast|Rifles|Covert;M4A1-S|Cyrex|Rifles|Classified;M4A1-S|Decimator|Rifles|Covert;FAMAS|Pulse|Rifles|Mil-Spec;Galil AR|Cerberus|Rifles|Classified;Galil AR|Sage Spray|Rifles|Consumer Grade;SG 553|Pulse|Rifles|Classified;AUG|Chameleon|Rifles|Restricted;AWP|Asiimov|Sniper Rifles|Covert;AWP|Dragon Lore|Sniper Rifles|Covert;AWP|Hyper Beast|Sniper Rifles|Covert;AWP|Neo-Noir|Sniper Rifles|Covert;AWP|Redline|Sniper Rifles|Classified;AWP|Atheris|Sniper Rifles|Restricted;AWP|Safari Mesh|Sniper Rifles|Consumer Grade;SSG 08|Blood in the Water|Sniper Rifles|Covert;SSG 08|Dragonfire|Sniper Rifles|Classified;SCAR-20|Cyrex|Sniper Rifles|Restricted;Glock-18|Fade|Pistols|Restricted;Glock-18|Water Elemental|Pistols|Restricted;Glock-18|Bunsen Burner|Pistols|Classified;Glock-18|Candy Apple|Pistols|Mil-Spec;USP-S|Kill Confirmed|Pistols|Covert;USP-S|Neo-Noir|Pistols|Covert;USP-S|Orion|Pistols|Classified;Desert Eagle|Blaze|Pistols|Restricted;Desert Eagle|Printstream|Pistols|Covert;Desert Eagle|Code Red|Pistols|Covert;P250|Sand Dune|Pistols|Consumer Grade;P250|Asiimov|Pistols|Classified;P250|Muertos|Pistols|Classified;Five-SeveN|Hyper Beast|Pistols|Classified;Tec-9|Fuel Injector|Pistols|Classified;CZ75-Auto|Victoria|Pistols|Classified;Dual Berettas|Cobalt Quartz|Pistols|Restricted;R8 Revolver|Fade|Pistols|Restricted;MP9|Hot Rod|SMGs|Classified;MAC-10|Neon Rider|SMGs|Covert;MAC-10|Silver|SMGs|Industrial Grade;P90|Asiimov|SMGs|Covert;P90|Death by Kitty|SMGs|Classified;UMP-45|Primal Saber|SMGs|Classified;MP7|Bloodsport|SMGs|Classified;PP-Bizon|Judgement of Anubis|SMGs|Classified;MP5-SD|Phosphor|SMGs|Restricted;Nova|Hyper Beast|Shotguns|Classified;XM1014|Tranquility|Shotguns|Classified;MAG-7|Bulldozer|Shotguns|Restricted;Sawed-Off|The Kraken|Shotguns|Classified;Negev|Power Loader|Machineguns|Mil-Spec;M249|Nebula Crusader|Machineguns|Restricted;★ Karambit|Doppler|Knives|Extraordinary;★ Karambit|Fade|Knives|Extraordinary;★ M9 Bayonet|Doppler|Knives|Extraordinary;★ Butterfly Knife|Fade|Knives|Extraordinary;★ Bayonet|Tiger Tooth|Knives|Extraordinary;★ Flip Knife|Marble Fade|Knives|Extraordinary;★ Huntsman Knife|Slaughter|Knives|Extraordinary;★ Talon Knife|Crimson Web|Knives|Extraordinary;★ Skeleton Knife|Case Hardened|Knives|Extraordinary;★ Gut Knife|Forest DDPAT|Knives|Extraordinary;★ Sport Gloves|Pandora\'s Box|Gloves|Extraordinary;★ Driver Gloves|King Snake|Gloves|Extraordinary;★ Specialist Gloves|Crimson Kimono|Gloves|Extraordinary;★ Hand Wraps|Cobalt Skulls|Gloves|Extraordinary;★ Moto Gloves|Spearmint|Gloves|Extraordinary;★ Hydra Gloves|Case Hardened|Gloves|Extraordinary',
$=s=>document.querySelector(s);
const DEF=()=>({bal:500,inv:[],hist:[],w:0,l:0,snd:true,init:false,coins:1000});
let DB=[],CATS=[],S=DEF(),U=localStorage.getItem('cs2up_u'),src=null,tgt=null,busy=false,lim=60,rot=0,srcName='';
let lastJ='';
const save=k=>{if(!U)return;const j=JSON.stringify({...S,ts:0});if(k){lastJ=j;localStorage.setItem('cs2up:'+U,JSON.stringify(S));return}
 if(j!==lastJ){lastJ=j;S.ts=Date.now();localStorage.setItem('cs2up:'+U,JSON.stringify(S));if(SES)push()}};
const rarIdx=(n,c)=>{if(/knives|gloves/i.test(c))return 6;n=String(n||'').toLowerCase();if(n.startsWith('contra'))return 6;const i=R.findIndex(r=>n.startsWith(r.toLowerCase().slice(0,5)));return i<0?2:i};
const wearOf=f=>{const i=WB.findIndex(b=>f<b[1]);return i<0?4:i};
const price=(s,w)=>Math.max(.03,+(s.base*M[w]).toFixed(2));
const ph=o=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><rect width="200" height="120" fill="#151922"/><path d="M20 80L90 40L180 60L170 85Z" fill="${C[o.rar]}" opacity=".7"/><text x="100" y="108" fill="#fff" font-size="12" text-anchor="middle" font-family="sans-serif">${o.name.split(' | ')[0].replace(/[<&]/g,'')}</text></svg>`);
const norm=a=>{DB=a.map((x,i)=>{const rar=rarIdx(x.rarity,x.cat),h=[...x.name].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
 return{id:i,name:x.name,cat:x.cat||'Other',rar,min:x.min??0,max:x.max??1,img:x.image||'',base:BASE[rar]*(.6+(h%160)/100)}});CATS=[...new Set(DB.map(s=>s.cat))].sort()};
async function load(){
 const T=u=>fetch(u,{signal:AbortSignal.timeout(20000)}).then(r=>r.json());let n='API';
 const mp=x=>({name:x.name,cat:x.category?.name,rarity:x.rarity?.name,min:x.min_float,max:x.max_float,image:x.image});
 try{const a=(await Promise.any(APIS.map(u=>T(u).then(r=>{if(!(r.length>50))throw 0;return r})))).map(mp);norm(a);try{localStorage.setItem('cs2db',JSON.stringify(a))}catch{}}
 catch{try{norm(JSON.parse(localStorage.getItem('cs2db')));n='кэш API'}catch{try{norm(await T('skins.json'));n='skins.json'}catch{n='встроенная демо-база';norm(SEED.split(';').map(l=>{const[w,s,c,r]=l.split('|');return{name:w+' | '+s,cat:c,rarity:r}}))}}}
 srcName=n;
}
function mk(s,w){let[a,b]=WB[w];a=Math.max(a,s.min);b=Math.min(b,s.max);if(a>b)a=b=Math.min(Math.max(WB[w][0],s.min),s.max);
 const f=a+Math.random()*(b-a),wi=wearOf(f);return{uid:Date.now()+Math.random(),sid:s.id,name:s.name,cat:s.cat,rar:s.rar,img:s.img,f:+f.toFixed(4),w:wi,price:price(s,wi)}}
const cOf=(s,w)=>({id:s.id,name:s.name,cat:s.cat,rar:s.rar,img:s.img,w,price:price(s,w)});
const card=(o,bt)=>`<div class="card" style="--c:${C[o.rar]}"><img src="${o.img||ph(o)}" data-p="${ph(o)}" loading="lazy" alt=""><b title="${o.name}">${o.name}</b><small>${(o.rl||R[o.rar])} · ${(o.so?'Standoff 2':W[o.w])}${o.f!=null?' · '+o.f:''}</small><span class="pr">$${o.price.toFixed(2)}</span><div class="bt">${bt.map(([a,l])=>`<button data-a="${a}" data-i="${o.uid??o.id}" data-w="${o.w}">${l}</button>`).join('')}</div></div>`;
document.addEventListener('error',e=>{const t=e.target;if(t.tagName=='IMG'&&!t.dataset.f){t.dataset.f=1;t.src=t.dataset.p}},true);
const srt=(a,m)=>a.sort((x,y)=>m=='pa'?x.price-y.price:m=='r'?y.rar-x.rar||y.price-x.price:y.price-x.price);
const opt=(a,all)=>(all?`<option value="">${all}</option>`:'')+a.map((x,i)=>`<option value="${i}">${x}</option>`).join('');
// звук
let ac;const tone=(f,d=.12,t='sine')=>{if(!S.snd||S.vol===0)return;try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain();o.type=t;o.frequency.value=f;g.gain.setValueAtTime(.16*(S.vol??.5),ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch{}};
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),2000)};
const chance=()=>src&&tgt?Math.min(75,src.price/tgt.price*100):0;
const slot=(o,t)=>o?`<div style="display:contents"><img src="${o.img||ph(o)}" data-p="${ph(o)}" alt=""><b>${o.name}</b><small>${(o.rl||R[o.rar])} · ${(o.so?'Standoff 2':W[o.w])}${o.f!=null?' · float '+o.f:''}</small><span>$${o.price.toFixed(2)}</span></div>`:`<div class="empty">${t}</div>`;
function renderUp(){
 const sl=$('#sl'),sr=$('#sr');sl.innerHTML=slot(src,'Выберите свой предмет ниже');sr.innerHTML=slot(tgt,'Выберите цель');
 sl.style.setProperty('--c',src?C[src.rar]:'');sr.style.setProperty('--c',tgt?C[tgt.rar]:'');
 const c=chance();$('#pct').textContent=c.toFixed(2)+'%';$('#arc').style.strokeDasharray=`${c*3.267} 326.7`;$('#go').disabled=!(src&&tgt)||busy;
 $('#ug1').innerHTML=S.inv.length?srt([...S.inv],'pd').map(o=>card(o,[['sel','Выбрать']])).join(''):'<p class="empty">Инвентарь пуст — купите скин в каталоге</p>';
 const q=$('#us').value.toLowerCase();
 $('#ug2').innerHTML=DB.filter(s=>s.name.toLowerCase().includes(q)).map(s=>cOf(s,2)).filter(o=>!src||o.price>src.price).sort((a,b)=>a.price-b.price).slice(0,40).map(o=>card(o,[['tgt','Цель']])).join('')||'<p class="empty">Ничего не найдено</p>';
}
function renderInv(){
 const q=$('#iq').value.toLowerCase(),c=$('#ic').value,w=$('#iw').value;
 $('#ig').innerHTML=srt(S.inv.filter(i=>i.name.toLowerCase().includes(q)&&(c===''||i.cat===CATS[c])&&(w===''||i.w==w)),$('#is').value).map(o=>card(o,[['sell','Продать'],['del','Удалить']])).join('')||'<p class="empty">Нет предметов</p>';
}
function renderCat(){
 const q=$('#cq').value.toLowerCase(),c=$('#cc').value,r=$('#cr').value,w=+$('#cw').value;
 const l=srt(DB.filter(s=>s.name.toLowerCase().includes(q)&&(c===''||s.cat===CATS[c])&&(r===''||s.rar==r)).map(s=>cOf(s,w)),$('#cs').value);
 $('#cn').textContent=`База: ${srcName}. Найдено: ${l.length}. Цены демонстрационные.${/демо|skins/.test(srcName)?' ⚠ API не загрузилось — вместо картинок заглушки (проверьте интернет/блокировщик).':''}`;
 $('#cg').innerHTML=l.slice(0,lim).map(o=>card(o,[['buy','Купить'],['tgt','Цель']])).join('');$('#more').style.display=l.length>lim?'block':'none';
}
function renderHis(){
 const t=S.w+S.l;$('#st').innerHTML=`<div><b>${S.w}</b>Победы</div><div><b>${S.l}</b>Поражения</div><div><b>${t?(S.w/t*100).toFixed(1):0}%</b>Винрейт</div>`;
 $('#hl').innerHTML=S.hist.map(h=>`<div class="h ${h.win?'w':h.sv?'s':'l'}"><span>${h.src} → ${h.tgt}</span><span>${h.pc.toFixed(2)}% · ${h.win?'ВЫИГРЫШ':h.sv?'СПАСЁН ДИФУЗОМ':'ПРОИГРЫШ'} · ${new Date(h.t).toLocaleTimeString()}</span></div>`).join('')||'<p class="empty">Пока пусто</p>';
 $('#feed').innerHTML=S.hist.slice(0,12).map(h=>`<span style="border-color:${h.win?'#3ddc84':h.sv?'#3b82f6':'#e0405a'}">${h.src} → ${h.tgt}</span>`).join('')||'<span>нет данных</span>';
}
function view(k){
 $('#bal').textContent=isA()?'∞':'$'+S.bal.toFixed(2);$('#tot').textContent=`Инвентарь: $${S.inv.reduce((a,i)=>a+i.price,0).toFixed(2)} · ${S.w}W/${S.l}L`;
 $('#snd').textContent=S.snd?'🔊':'🔇';renderUp();renderInv();renderCat();renderHis();renderLb();renderCases();renderPaid();renderCx();renderWin();save(k);
}
function go(){
 const pc=chance();if(busy||!src||!tgt||pc<=0)return;busy=true;$('#go').disabled=true;
 const z=pc*3.6,roll=Math.random()*360,win=roll<z,sv=!win&&roll>=168&&roll<192,T=S.fast?1500:4500;
 rot=Math.ceil(rot/360)*360+1080+roll;const n=$('#needle');n.style.transition=`transform ${T}ms cubic-bezier(.12,.6,.1,1)`;n.style.transform=`rotate(${rot}deg)`;
 for(let i=0;i<32;i++)setTimeout(()=>tone(300+i*14,.04,'square'),(T-200)*Math.pow(i/32,1.7));
 setTimeout(()=>{
  const s=src,t=tgt;let got=null;
  if(win){S.inv=S.inv.filter(i=>i.uid!==s.uid);got=mk(DB[t.id],t.w);S.inv.push(got);S.w++;tgt=null}
  else if(!sv){S.inv=S.inv.filter(i=>i.uid!==s.uid);S.l++}
  xp(win?50:30);S.hist.unshift({t:Date.now(),src:s.name,tgt:t.name,pc,win,sv});S.hist=S.hist.slice(0,50);if(!sv)src=null;busy=false;
  win?[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,.25),i*120)):sv?[784,988,1175].forEach((f,i)=>setTimeout(()=>tone(f,.25),i*120)):[220,165,110].forEach((f,i)=>setTimeout(()=>tone(f,.3,'sawtooth'),i*150));
  const o=win?got:s;$('#ov').innerHTML=`<div class="res ${win?'win':sv?'save':'lose'}"><h1>${win?'ПОБЕДА!':sv?'ДИФУЗ СПАС!':'ПРОИГРЫШ'}</h1><img style="--c:${C[o.rar]}" src="${o.img||ph(o)}" data-p="${ph(o)}" alt=""><h2>${o.name}</h2><p>${win?'Скин добавлен в инвентарь · $'+o.price.toFixed(2):sv?'Стрелка попала на дифуз — предмет сохранён':'Предмет потерян'} · шанс был ${pc.toFixed(2)}%</p><p class="empty">Нажмите, чтобы закрыть</p></div>`;
  $('#ov').classList.add('on');view();
 },T+200);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,i=b.dataset.i,w=+b.dataset.w;
 if(a=='sel'&&!busy){src=S.inv.find(o=>o.uid==i);if(tgt&&src&&tgt.price<=src.price)tgt=null}
 if(a=='tgt'&&!busy){tgt=cOf(DB[i],w);document.querySelector('[data-p=up]').click()}
 if(a=='buy'){const o=mk(DB[i],w);if(!isA()){if(S.bal<o.price)return toast('Недостаточно средств (демо)');S.bal-=o.price}S.inv.push(o);tone(660,.1)}
 if(a=='sell'||a=='del'){const o=S.inv.find(x=>x.uid==i);if(!o)return;if(a=='sell')S.bal+=o.price;S.inv=S.inv.filter(x=>x!==o);if(src&&src.uid==o.uid)src=null}
 view();
});
$('#nav').onclick=e=>{const bt=e.target.closest('[data-p]');if(!bt)return;const p=bt.dataset.p;document.querySelectorAll('.pg,#nav button').forEach(x=>x.classList.remove('on'));$('#'+p).classList.add('on');bt.classList.add('on');scrollTo({top:0,behavior:'smooth'});if(p=='lb'&&SES)loadLb()};
$('#go').onclick=go;$('#ov').onclick=()=>$('#ov').classList.remove('on');
$('#top').onclick=()=>{S.bal+=1000;tone(880,.1);view()};
$('#snd').onclick=()=>{S.snd=!S.snd;view()};
$('#more').onclick=()=>{lim+=60;renderCat()};
['#us','#iq','#ic','#iw','#is','#cq','#cc','#cr','#cw','#cs','#ls','#kq'].forEach(s=>$(s).addEventListener('input',()=>{lim=60;view()}));
// кейсы: ежедневный дроп и ежедневный кейс
const DAY=864e5,WT=[40,28,17,9,4,1.6,.4];
const left=k=>isA()?0:Math.max(0,(S[k]||0)+DAY-Date.now());
const fmt=ms=>{const s=Math.ceil(ms/1000);return[s/3600|0,s%3600/60|0,s%60].map(x=>String(x).padStart(2,'0')).join(':')};
function renderCases(){[['dd','Забрать дроп'],['dc','Открыть кейс']].forEach(([k,t])=>{const b=$('#'+k),l=left(k);b.disabled=busy||l>0;b.textContent=l>0?'Следующий через '+fmt(l):t})}
setInterval(()=>{renderCases();renderWg()},1000);
function pickSkin(mx){const w=Array.isArray(mx)?mx:WT.slice(0,mx+1);let r=Math.random()*w.reduce((a,b)=>a+b),i=0;while(r>=w[i]&&i<w.length-1)r-=w[i++];const l=DB.filter(s=>s.rar==i);return l.length?l[Math.random()*l.length|0]:DB[Math.random()*DB.length|0]}
function reveal(o,t){$('#ov').innerHTML=`<div class="res win"><h1>${t}</h1><img style="--c:${C[o.rar]}" src="${o.img||ph(o)}" data-p="${ph(o)}" alt=""><h2>${o.name}</h2><p>${(o.rl||R[o.rar])} · ${(o.so?'Standoff 2':W[o.w])} · $${o.price.toFixed(2)} · добавлен в инвентарь</p><p class="empty">Нажмите, чтобы закрыть</p></div>`;$('#ov').classList.add('on')}
$('#dd').onclick=()=>{if(busy||left('dd'))return;const o=mk(pickSkin(2),Math.random()*5|0);S.dd=Date.now();S.bal+=2;xp(10);S.inv.push(o);[523,659,784].forEach((f,i)=>setTimeout(()=>tone(f,.2),i*110));reveal(o,'ДРОП +$2');view()};
const CASES=[
{n:'Стартовый кейс',ic:'📦',cost:1,col:'#b0c3d9',d:'Consumer – Restricted',w:[50,30,15,5,0,0,0]},
{n:'Классический кейс',ic:'🧰',cost:6,col:'#4b69ff',d:'Industrial – Covert',w:[0,20,45,25,9,1,0]},
{n:'Элитный кейс',ic:'💎',cost:25,col:'#d32ce6',d:'Restricted – Extraordinary',w:[0,0,0,55,33,11.5,.5]},
{n:'Золотой кейс',ic:'🗡️',cost:150,col:'#e4ae39',d:'Covert + ножи и перчатки (8%)',w:[0,0,0,0,0,92,8]}];
function renderPaid(){$('#pcs').innerHTML=CASES.map((c,i)=>`<div class="card" style="--c:${c.col}"><div class="ci">${c.ic}</div><b>${c.n}</b><small>${c.d}</small><span class="pr">$${c.cost.toFixed(2)}</span><div class="bt"><button data-k="${i}"${busy||(!isA()&&S.bal<c.cost)?' disabled':''}>Открыть</button></div></div>`).join('')}
function runReel(g,t,img){busy=true;const win=g(),x=$('#cx');S.inv.push(win);xp(25);view();
 x.innerHTML=`<div class="cb"><img src="${img}" data-p="${boxArt({col:'#4b69ff',ic:'📦'})}" alt=""><div class="rays"></div></div>`;
 document.body.classList.add('op');x.classList.add('on');
 [0,550,1100].forEach((d,i)=>setTimeout(()=>tone(180+i*40,.15,'triangle'),d+150));
 setTimeout(()=>{x.firstChild.classList.add('pop');tone(900,.35)},1750);
 setTimeout(()=>{x.classList.remove('on');document.body.classList.remove('op');busy=false;[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,.25),i*120));reveal(win,t);view()},2600)}
$('#dc').onclick=()=>{if(busy||left('dc'))return;S.dc=Date.now();runReel(()=>mk(pickSkin(6),Math.random()*5|0),'ЕЖЕДНЕВНЫЙ КЕЙС',boxArt({col:'#ff6a00',ic:'🎁'}))};
document.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b||busy)return;const c=CASES[+b.dataset.k];if(!isA()){if(S.bal<c.cost)return toast('Недостаточно средств на балансе');S.bal-=c.cost}runReel(()=>mk(pickSkin(c.w),Math.random()*5|0),c.n.toUpperCase(),boxArt(c))});
// кейсы CS2 (из API) и Standoff 2 (демо-набор с нарисованными картинками)
const CSW=[0,0,79.92,15.98,3.2,.64,.26],SOW=[45,28,15,8,3.5,.5,.05],SOR=['Common','Uncommon','Rare','Epic','Legendary','Arcane','Nameless'];
let CS=[],kl=24,pq='';
const hs=n=>[...n].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
const SOC=[
{name:'Кейс «Штурм»',ic:'🔶',cost:3.3,col:'#e4ae39',it:'AKR|Рассвет|0;M4|Графит|0;USP|Лесной|0;G22|Песок|1;UMP45|Ржавчина|1;AKR|Неон|2;M4|Кобальт|2;Desert Eagle|Пламя|3;AWM|Тайга|3;AKR|Дракон|4;M4|Ледник|4;AWM|Бездна|5'},
{name:'Кейс «Ночной патруль»',ic:'🌙',cost:6,col:'#8847ff',it:'UMP45|Сумерки|1;FAL|Тень|1;M110|Полночь|2;USP|Лунный свет|2;M4|Призрак|3;AKR|Охотник|3;Desert Eagle|Звёздная пыль|4;AWM|Аврора|4;Karambit|Фантом|5;Butterfly|Затмение|5'},
{name:'Кейс «Пустыня»',ic:'🏜️',cost:14,col:'#ff6a00',it:'M4|Дюна|2;AKR|Бархан|2;AWM|Оазис|3;Desert Eagle|Золотой песок|3;M110|Мираж|4;AKR|Фараон|4;Butterfly|Скарабей|5;Karambit|Сфинкс|5;Butterfly|Золото фараона|6'}];
const SOX=SOC.map(c=>({...c,so:1,w:SOW,items:c.it.split(';').map(l=>{const[w,k,r]=l.split('|');return{name:w+' | '+k,w,k,r:+r,so:1}})}));
const GUN={rifle:'<rect x="30" y="80" width="190" height="22" rx="5"/><rect x="220" y="86" width="62" height="8"/><path d="M30 80L8 92V114L30 102Z"/><path d="M112 102l-8 38h18l6-38z"/><path d="M72 102l-6 30h14l6-30z"/>',
pistol:'<rect x="90" y="70" width="110" height="24" rx="4"/><path d="M104 94l-8 48h28l8-48z"/><rect x="200" y="76" width="30" height="8"/>',
knife:'<path d="M50 140L215 62Q245 52 250 70L90 150Z"/><rect x="28" y="122" width="48" height="20" rx="8" transform="rotate(-25 52 132)"/>'};
GUN.sniper=GUN.rifle+'<rect x="110" y="62" width="64" height="12" rx="4"/>';
const uri=v=>'data:image/svg+xml,'+encodeURIComponent(v);
function soArt(it){const h=hs(it.name)%360,c=C[it.r],t=/Karambit|Knife|Butterfly/.test(it.w)?'knife':/AWM|M110/.test(it.w)?'sniper':/Eagle|USP|G22/.test(it.w)?'pistol':'rifle';
 return uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 180"><defs><radialGradient id="a" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="${c}" stop-opacity=".55"/><stop offset="1" stop-color="#0c0f16"/></radialGradient><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${h},75%,60%)"/><stop offset=".5" stop-color="hsl(${(h+50)%360},70%,40%)"/><stop offset="1" stop-color="hsl(${(h+120)%360},60%,25%)"/></linearGradient></defs><rect width="300" height="180" fill="url(#a)"/><g fill="url(#b)" stroke="#fff" stroke-opacity=".35">${GUN[t]}</g><text x="150" y="170" fill="#fff" font-size="13" font-family="sans-serif" text-anchor="middle" opacity=".85">${it.k}</text></svg>`)}
const boxArt=c=>uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 180"><defs><radialGradient id="a" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="${c.col||'#4b69ff'}" stop-opacity=".6"/><stop offset="1" stop-color="#0c0f16"/></radialGradient><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.col||'#4b69ff'}"/><stop offset="1" stop-color="#1a1f2b"/></linearGradient></defs><rect width="300" height="180" fill="url(#a)"/><path d="M60 80L150 45L240 80V140L150 165L60 140Z" fill="url(#b)" stroke="#fff" stroke-opacity=".4"/><path d="M60 80L150 115L240 80M150 115V165" fill="none" stroke="#fff" stroke-opacity=".4"/><text x="150" y="104" font-size="30" text-anchor="middle">${c.ic||'📦'}</text></svg>`);
const itImg=x=>x.so?soArt(x):x.img||ph({rar:x.r,name:x.name});
function buildCs(a){const M2=new Map(DB.map(s=>[s.name,s]));
 const it=(x,r)=>{const rr=r??rarIdx(x.rarity?.name,'');return{name:x.name,img:x.image,r:rr,s:M2.get(x.name)||{id:-1,name:x.name,cat:'Other',rar:rr,min:0,max:1,img:x.image,base:BASE[rr]*(.6+hs(x.name)%160/100)}}};
 const ev=c=>{let t=0,n=0;for(let r=2;r<7;r++){const l=c.items.filter(x=>x.r==r);if(l.length){t+=CSW[r]*l.reduce((p,x)=>p+price(x.s,2),0)/l.length;n+=CSW[r]}}return n?t/n:1};
 return a.filter(c=>(c.type=='Case'||/ Case$/i.test(c.name))&&c.contains?.length).sort((x,y)=>(y.first_sale_date||'').localeCompare(x.first_sale_date||'')).map(c=>{
  const o={name:c.name,img:c.image,col:'#4b69ff',ic:'📦',w:CSW,items:[...c.contains.map(x=>it(x)),...(c.contains_rare||[]).map(x=>it(x,6))]};
  o.cost=Math.min(500,Math.max(1,Math.round(ev(o)*115)/100));return o})}
async function fetchCs(){try{CS=buildCs(await Promise.any(APIS.map(u=>fetch(u.replace('skins.json','crates.json'),{signal:AbortSignal.timeout(30000)}).then(r=>r.json()))));$('#kn').textContent=`Кейсов CS2 из API: ${CS.length}. Цена в монетах считается из демо-цен содержимого, шансы как в игре.`}
 catch{CS=[];$('#kn').textContent='Не удалось загрузить кейсы CS2 (нужен интернет и доступ к GitHub).'}view()}
const pickFrom=(a,w)=>{const ws=w.map((x,i)=>a.some(y=>y.r==i)?x:0);let r=Math.random()*ws.reduce((p,q)=>p+q,0),i=0;while(r>=ws[i]&&i<6)r-=ws[i++];const l=a.filter(y=>y.r==i);return l[Math.random()*l.length|0]||a[0]};
function openCase(c){const it=pickFrom(c.items,c.w);
 if(c.so)return{uid:Date.now()+Math.random(),sid:-1,name:it.name,cat:'Standoff 2',rar:it.r,rl:SOR[it.r],so:1,img:soArt(it),f:null,w:0,price:Math.max(.03,+(BASE[it.r]*(.6+hs(it.name)%160/100)*.7).toFixed(2))};
 const o=mk(it.s,Math.random()*5|0);o.img=o.img||it.img;return o}
const dis=c=>busy||(!isA()&&S.bal<c.cost)?' disabled':'';
const ccard=(c,g,i)=>`<div class="card" style="--c:${c.col}"><img class="cimg" src="${c.img||boxArt(c)}" data-p="${boxArt(c)}" loading="lazy" alt=""><b title="${c.name}">${c.name}</b><small>${c.items.length} предметов${c.so?' · демо':''}</small><span class="pr">$${c.cost.toFixed(2)}</span><div class="bt"><button data-v="${g}:${i}">Состав</button><button data-o="${g}:${i}"${dis(c)}>Открыть</button></div></div>`;
function renderCx(){const q=$('#kq').value.toLowerCase();if(q!==pq){kl=24;pq=q}
 const L=CS.map((c,i)=>[c,i]).filter(([c])=>c.name.toLowerCase().includes(q));
 $('#kg').innerHTML=L.slice(0,kl).map(([c,i])=>ccard(c,'cs',i)).join('');$('#kmore').style.display=L.length>kl?'block':'none';
 $('#sg').innerHTML=SOX.map((c,i)=>ccard(c,'so',i)).join('')}
$('#kmore').onclick=()=>{kl+=24;renderCx()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-o],[data-v]');if(!b)return;const[g,i]=(b.dataset.o||b.dataset.v).split(':'),c=(g=='cs'?CS:SOX)[+i];if(!c)return;
 if(b.dataset.v!=null){$('#ov').innerHTML=`<div class="res"><h2>${c.name}</h2><div class="grid mini its">${c.items.map(x=>`<div class="card" style="--c:${C[x.r]}"><img src="${itImg(x)}" data-p="${ph({rar:x.r,name:x.name})}" alt=""><b title="${x.name}">${x.name}</b><small>${x.so?SOR[x.r]:R[x.r]}</small></div>`).join('')}</div><p class="empty">Нажмите, чтобы закрыть</p></div>`;$('#ov').classList.add('on');return}
 if(busy)return;if(!isA()){if(S.bal<c.cost)return toast('Недостаточно средств на балансе');S.bal-=c.cost}runReel(()=>openCase(c),c.name.toUpperCase(),c.img||boxArt(c))});
const isA=()=>U&&U.toLowerCase()=='admin';
function renderLb(){
 const rows=SES?(LB||[]):Object.values(ACC()).filter(a=>a.n.toLowerCase()!='admin').map(a=>{const d=a.n==U?S:JSON.parse(localStorage.getItem('cs2up:'+a.n)||'null')||DEF(),iv=d.inv.reduce((x,i)=>x+i.price,0),t=d.w+d.l;return{n:a.n,nw:d.bal+iv,w:d.w,l:d.l,wr:t?d.w/t*100:0}});
 const k=$('#ls').value;rows.sort((a,b)=>b[k]-a[k]);
 $('#lt').innerHTML=rows.length?`<table class="lb"><tr><th>#</th><th>Игрок</th><th>Состояние</th><th>W/L</th><th>Винрейт</th></tr>${rows.map((r,i)=>`<tr class="${r.n==U?'me':''}"><td>${['🥇','🥈','🥉'][i]||i+1}</td><td>${r.n}</td><td>$${r.nw.toFixed(2)}</td><td>${r.w}/${r.l}</td><td>${r.wr.toFixed(1)}%</td></tr>`).join('')}</table>`:'<p class="empty">Пока нет игроков</p>';
}
// Supabase (REST, без библиотек)
const SB=window.CFG||{},cloud=()=>!!(SB.url&&SB.key&&!/YOUR/.test(SB.url+SB.key));
let SES=JSON.parse(localStorage.getItem('cs2up_ses')||'null'),LB=null,pt;
async function api(path,o={}){
 if(SES&&(path.startsWith('/rest')||path.startsWith('/auth/v1/user'))&&SES.expires_at-30<Date.now()/1000)await refresh();
 const tok=path.startsWith('/auth')&&!path.startsWith('/auth/v1/user')?null:SES?.access_token;
 const r=await fetch(SB.url+path,{...o,headers:{apikey:SB.key,...(tok?{Authorization:'Bearer '+tok}:{}),'Content-Type':'application/json',...o.headers}});
 const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.msg||j.error_description||j.message||j.error||'Ошибка сети');return j}
const store=r=>{r.expires_at=r.expires_at||Math.floor(Date.now()/1000)+(r.expires_in||3600);SES=r;localStorage.setItem('cs2up_ses',JSON.stringify(r))};
async function refresh(){store(await api('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:JSON.stringify({refresh_token:SES.refresh_token})}))}
let dirty=0;
const slim=()=>({...S,inv:S.inv.map(o=>o.so?{...o,img:''}:o)}),
fixInv=()=>S.inv.forEach(o=>{if(o.so&&!o.img){const[w,k]=o.name.split(' | ');o.img=soArt({name:o.name,w,k,r:o.rar})}}),
pushBody=()=>JSON.stringify({id:SES.user.id,username:U,state:slim(),nw:S.bal+S.inv.reduce((a,i)=>a+i.price,0),w:S.w,l:S.l});
const push=()=>{dirty=1;clearTimeout(pt);pt=setTimeout(async()=>{try{await api('/rest/v1/profiles?on_conflict=id',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:pushBody()});dirty=0}catch(e){console.warn('sync',e.message)}},1200)};
function cache(id,name,st){const loc=JSON.parse(localStorage.getItem('cs2up:'+name)||'null');const u=(loc&&loc.uid==id&&(loc.ts||0)>((st&&st.ts)||0))?loc:(st||DEF());u.uid=id;localStorage.setItem('cs2up:'+name,JSON.stringify(u))}
async function cloudEnter(r,name){store(r);let p=await api(`/rest/v1/profiles?id=eq.${r.user.id}&select=username,state`);
 if(!p.length){await api('/rest/v1/profiles',{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify({id:r.user.id,username:name,state:DEF(),nw:500,w:0,l:0})});p=[{username:name,state:null}]}
 cache(r.user.id,p[0].username,p[0].state);enter(p[0].username)}
async function pull(){if(!SES||!U||busy||dirty)return;try{const p=await api(`/rest/v1/profiles?id=eq.${SES.user.id}&select=state`);const st=p[0]?.state;if(st&&(st.ts||0)>(S.ts||0)){S=st;fixInv();src=tgt=null;view(true)}}catch{}}
setInterval(pull,30000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)pull()});
addEventListener('pagehide',()=>{if(SES&&dirty&&U)try{fetch(SB.url+'/rest/v1/profiles?on_conflict=id',{method:'POST',keepalive:true,headers:{apikey:SB.key,Authorization:'Bearer '+SES.access_token,'Content-Type':'application/json',Prefer:'resolution=merge-duplicates,return=minimal'},body:pushBody()})}catch{}});
$('#lkb').onclick=async()=>{const em=$('#lk1').value.trim(),nk=$('#lk2').value.trim(),pw=$('#lk3').value,er=$('#lke');er.textContent='';
 try{if(!/^\S+@\S+\.\S+$/.test(em))throw Error('Введите корректный email');if(!/^[\w\u0400-\u04FF-]{3,20}$/.test(nk)||/admin/i.test(nk))throw Error('Ник: 3–20 символов, без «admin»');if(pw.length<6)throw Error('Пароль минимум 6 символов');
  if((await api(`/rest/v1/profiles?username=eq.${encodeURIComponent(nk)}&select=id`)).length)throw Error('Ник уже занят');
  const u=await api('/auth/v1/user',{method:'PUT',body:JSON.stringify({email:em,password:pw,data:{username:nk}})});
  await api('/rest/v1/profiles?id=eq.'+SES.user.id,{method:'PATCH',headers:{Prefer:'return=minimal'},body:JSON.stringify({username:nk})});
  SES.user=u;store(SES);const old=U;U=nk;localStorage.setItem('cs2up_u',nk);localStorage.removeItem('cs2up:'+old);$('#un').textContent=nk;lastJ='';view();$('#lk').style.display='none';
  toast2('Готово! Теперь входите с любого устройства по email и паролю. Если пришло письмо — подтвердите email.')}catch(x){er.textContent=x.message}};
const toast2=t=>gift('☁️ АККАУНТ ПРИВЯЗАН',t);
async function loadLb(){try{LB=(await api('/rest/v1/profiles?select=username,nw,w,l&order=nw.desc&limit=100')).map(r=>({n:r.username,nw:+r.nw,w:r.w,l:r.l,wr:r.w+r.l?r.w/(r.w+r.l)*100:0}));renderLb()}catch{}}
function authUi(){const c=cloud(),reg=amode=='reg';$('#au0').style.display=c?'':'none';$('#au1').style.display=(!c||reg)?'':'none';$('#au1').placeholder=c?'Ник':'Логин'}
// зима: подарки, батлпасс, тема
const xp=n=>{S.xp=Math.min(2000,(S.xp||0)+n)};
const rew=n=>n%5==0?(n==20?'🔪 нож/перчатки':'🎁 скин'):'💵 $'+(1+n*.8).toFixed(2);
const gift=(t,x)=>{$('#ov').innerHTML=`<div class="res win"><h1>${t}</h1><h2>${x}</h2><p class="empty">Нажмите, чтобы закрыть</p></div>`;$('#ov').classList.add('on')};
function renderWg(){const b=$('#wgb');if(!b)return;const l=left('wgt'),n=S.wg||0;b.disabled=busy||l>0||n>=24;b.textContent=n>=24?'Все подарки получены':l>0?'Следующий через '+fmt(l):'Открыть подарок №'+(n+1)}
function renderWin(){const x=S.xp||0,L=Math.min(20,x/100|0),n=S.wg||0,bl=S.bpl||[];
 $('#adv').innerHTML=Array.from({length:24},(_,i)=>{const k=i+1;return`<div class="tile ${k<=n?'done':k==n+1?'cur':''}"><b>${k}</b><small>${k%6==0?(k==24?'🔪 нож/перчатки':'🎁 скин'):'💵 $'+(1+k*.75).toFixed(2)}</small>${k<=n?'✓':k==n+1?'🎁':'🔒'}</div>`}).join('');
 $('#bpt').textContent=`Уровень ${L}/20 · ${L>=20?'максимум':x%100+'/100 XP до следующего'}. XP: +25 за кейс, +30/50 за апгрейд, +10 за дроп и подарки.`;$('#bpi').style.width=(L>=20?100:x%100)+'%';
 $('#bpg').innerHTML=Array.from({length:20},(_,i)=>{const k=i+1,c=bl.includes(k);return`<div class="tile ${c?'done':k<=L?'cur':''}"><b>${k}</b><small>${rew(k)}</small>${c?'✓':k<=L?`<button data-bp="${k}">Забрать</button>`:'🔒'}</div>`}).join('');renderWg()}
$('#wgb').onclick=()=>{const n=(S.wg||0)+1;if(busy||left('wgt')||n>24)return;S.wg=n;S.wgt=Date.now();xp(10);
 if(n%6==0){const o=mk(pickSkin(n==24?[0,0,0,0,0,0,1]:Math.min(2+n/6|0,5)),Math.random()*5|0);S.inv.push(o);reveal(o,'ПОДАРОК №'+n)}else{const v=+(1+n*.75).toFixed(2);S.bal+=v;gift('🎁 ПОДАРОК №'+n,'+$'+v.toFixed(2))}
 [523,659,784].forEach((f,i)=>setTimeout(()=>tone(f,.2),i*110));view()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-bp]');if(!b||busy)return;const n=+b.dataset.bp,L=Math.min(20,(S.xp||0)/100|0);S.bpl=S.bpl||[];if(n>L||S.bpl.includes(n))return;S.bpl.push(n);
 if(n%5==0){const o=mk(pickSkin(n==20?[0,0,0,0,0,0,1]:n/5+2),Math.random()*5|0);S.inv.push(o);reveal(o,'БАТЛПАСС · УРОВЕНЬ '+n)}else{const v=+(1+n*.8).toFixed(2);S.bal+=v;gift('БАТЛПАСС · УРОВЕНЬ '+n,'+$'+v.toFixed(2))}view()});
const TH=()=>localStorage.getItem('cs2up_th')||([11,0,1].includes(new Date().getMonth())?'winter':'dark');
function theme(){const w=TH()=='winter';document.body.classList.toggle('winter',w);$('#snow').innerHTML=w?Array.from({length:45},()=>`<i style="left:${Math.random()*100}%;font-size:${8+Math.random()*14}px;animation-duration:${6+Math.random()*10}s;animation-delay:-${Math.random()*12}s">❄</i>`).join(''):''}
$('#cfgw').onchange=e=>{localStorage.setItem('cs2up_th',e.target.checked?'winter':'dark');theme()};
// быстрый выбор цели и настройки
$('#pre').onclick=e=>{const b=e.target.closest('[data-x]');if(!b||busy)return;if(!src)return toast('Сначала выберите свой предмет');
 const T=src.price*+b.dataset.x,l=[];DB.forEach(s=>{for(let w=0;w<5;w++){const p=price(s,w);if(p>src.price)l.push([Math.abs(p/T-1),s,w])}});
 if(!l.length)return toast('Нет подходящей цели');l.sort((a,b)=>a[0]-b[0]);const[,s,w]=l[Math.random()*Math.min(8,l.length)|0];tgt=cOf(s,w);view()};
$('#gear').onclick=()=>{$('#cfgv').value=(S.vol??.5)*100;$('#cfgs').checked=S.snd;$('#cfgf').checked=!!S.fast;$('#cfgw').checked=TH()=='winter';$('#lk').style.display=SES?.user?.is_anonymous?'flex':'none';$('#syn').textContent=SES?'☁️ Прогресс синхронизируется с облаком'+(SES.user?.is_anonymous?' (вы гость: привяжите email, чтобы войти с другого устройства)':''):'💾 Локальный режим: прогресс только в этом браузере';$('#cfg').classList.add('on')};
$('#cfgv').oninput=e=>{S.vol=e.target.value/100;save()};$('#cfgv').onchange=()=>tone(660,.15);
$('#cfgs').onchange=e=>{S.snd=e.target.checked;view()};$('#cfgf').onchange=e=>{S.fast=e.target.checked;save()};
$('#cfgr').onclick=()=>{if(confirm('Сбросить весь прогресс этого аккаунта?')){S=DEF();save();enter(U);$('#cfg').classList.remove('on')}};
$('#cfg').onclick=e=>{if(e.target.id=='cfg'||e.target.id=='cfgx')$('#cfg').classList.remove('on')};
// аккаунты (демо, хранятся в браузере)
const ACC=()=>JSON.parse(localStorage.getItem('cs2up_acc')||'{}');let amode='in';
const hash=async x=>{try{return[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('cs2up'+x)))].map(b=>b.toString(16).padStart(2,'0')).join('')}catch{return btoa(unescape(encodeURIComponent('cs2up'+x)))}};
function enter(u){U=u;localStorage.setItem('cs2up_u',u);S=JSON.parse(localStorage.getItem('cs2up:'+u)||'null')||DEF();
 if(!S.init){const l=DB.filter(s=>s.rar<=3);for(let k=0;k<3&&l.length;k++)S.inv.push(mk(l[Math.floor(Math.random()*l.length)],Math.floor(Math.random()*5)));S.init=true}
 S.inv=S.inv.filter(o=>o.name);fixInv();if(S.coins==null)S.coins=1000;src=tgt=null;if(SES)loadLb();$('#un').textContent=u;$('#au').classList.remove('on');view()}
document.querySelectorAll('#au [data-m]').forEach(b=>b.onclick=()=>{amode=b.dataset.m;document.querySelectorAll('#au [data-m]').forEach(x=>x.classList.toggle('on',x==b));$('#ab').textContent=amode=='in'?'Войти':'Создать аккаунт';$('#ae').textContent='';authUi()});
$('#af').onsubmit=async e=>{e.preventDefault();await ready;const er=$('#ae'),em=$('#au0').value.trim(),u=$('#au1').value.trim(),p=$('#au2').value;er.textContent='';
 const nameOk=/^[\w\u0400-\u04FF-]{3,20}$/.test(u);
 try{
 if(cloud()){
  if(!/^\S+@\S+\.\S+$/.test(em))return er.textContent='Введите корректный email';
  if(p.length<6)return er.textContent='Пароль минимум 6 символов';
  if(amode=='reg'){
   if(!nameOk||/admin/i.test(u))return er.textContent='Ник: 3–20 символов (буквы, цифры, _ -), без «admin»';
   if((await api(`/rest/v1/profiles?username=eq.${encodeURIComponent(u)}&select=id`)).length)return er.textContent='Ник уже занят';
   const r=await api('/auth/v1/signup',{method:'POST',body:JSON.stringify({email:em,password:p,data:{username:u}})});
   if(!r.access_token)return er.textContent='Аккаунт создан. Подтвердите email и войдите (или отключите «Confirm email» в Supabase).';
   await cloudEnter(r,u)}
  else{const r=await api('/auth/v1/token?grant_type=password',{method:'POST',body:JSON.stringify({email:em,password:p})});await cloudEnter(r,r.user?.user_metadata?.username||'Игрок')}
 }else{
  const A=ACC(),k=u.toLowerCase();
  if(!nameOk)return er.textContent='Логин: 3–20 символов (буквы, цифры, _ -)';
  if(p.length<4)return er.textContent='Пароль минимум 4 символа';
  const h=await hash(k+':'+p);
  if(amode=='reg'){if(A[k])return er.textContent='Такой логин уже занят';A[k]={n:u,h};localStorage.setItem('cs2up_acc',JSON.stringify(A));
   const old=localStorage.getItem('cs2up');if(old&&!localStorage.getItem('cs2up_mig')){localStorage.setItem('cs2up:'+u,old);localStorage.setItem('cs2up_mig','1')}}
  else if(!A[k]||A[k].h!==h)return er.textContent='Неверный логин или пароль';
  enter(A[k].n)}
 $('#au2').value=''}catch(x){er.textContent=x.message}};
$('#ag').onclick=async()=>{await ready;const er=$('#ae');er.textContent='';
 try{const nm='Гость-'+Math.random().toString(36).slice(2,6);
  if(cloud())await cloudEnter(await api('/auth/v1/signup',{method:'POST',body:'{}'}),nm);else enter(nm)}
 catch(x){er.textContent=x.message+' (в Supabase включите Anonymous sign-ins)'}};
$('#out').onclick=()=>{if(busy)return;if((SES?SES.user?.is_anonymous:/^Гость-/.test(U))&&!confirm('Гостевой аккаунт будет потерян после выхода (сначала привяжите email в настройках). Выйти?'))return;if(SES&&dirty)api('/rest/v1/profiles?on_conflict=id',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:pushBody()}).catch(()=>{});SES=null;localStorage.removeItem('cs2up_ses');localStorage.removeItem('cs2up_u');U=null;S=DEF();src=tgt=null;$('#un').textContent='Гость';$('#au').classList.add('on')};
const ready=load().then(async()=>{
 $('#ic').innerHTML=opt(CATS,'Все типы');$('#cc').innerHTML=opt(CATS,'Все типы');$('#iw').innerHTML=opt(W,'Любой износ');
 $('#cr').innerHTML=opt(R,'Любая редкость');$('#cw').innerHTML=opt(W);$('#cw').value=2;
 $('#ab').disabled=false;$('#ab').textContent=amode=='in'?'Войти':'Создать аккаунт';
 {const A=ACC();A.admin={n:'admin',h:await hash('admin:67678142')};localStorage.setItem('cs2up_acc',JSON.stringify(A))}
 if(cloud()&&SES){try{await refresh();const r=await api(`/rest/v1/profiles?id=eq.${SES.user.id}&select=username,state`);if(r[0]){cache(SES.user.id,r[0].username,r[0].state);enter(r[0].username)}}catch{if(U&&localStorage.getItem('cs2up:'+U))enter(U)}}
 else if(!cloud()&&U&&(ACC()[U.toLowerCase()]||/^Гость-/.test(U)))enter(U);
 fetchCs();
});

authUi();theme();
