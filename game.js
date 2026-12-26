'use strict';
// ===== 规则、界面、电脑对手 =====
{
const $=i=>document.getElementById(i), R=n=>Math.floor(Math.random()*n), pick=a=>a[R(a.length)], RM=v=>(v<0?'-':'')+'RM'+Math.abs(Math.round(v)).toLocaleString('en-US');
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), KEY='binwei-v1', MONTH=6; // 每月 6 回合
let S=null, pic={face:[],full:[],god:{},food:{},fest:{},story:{}}, act=null, busy=false, spd=1, sound=true;
const P=()=>S.pl[S.ti], ch=p=>CHARS[p.ch], alive=()=>S.pl.filter(p=>!p.dead), month=()=>Math.floor(S.day/MONTH), px=()=>S&&S.cpi||1; // 物价指数，开局是 1
const lx=n=>S.zi[n.zn||'ent'], rx=n=>lx(n)*(1+month()*.045); // 地价指数、过路费指数（各区不同）
const cost=v=>v<100?Math.max(1,Math.round(v*px())):Math.round(v*px()/10)*10, cpt=v=>Math.round(v*(1+(px()-1)*.5)/5)*5; // 东西的价钱、点券价
const ZK=[...Object.keys(ZONES),'ent'];
const ENT=[0,500,1000,1800,2800,4000,5500]; // 拥有 n 家企业时的过路费
const price=n=>Math.round(n.p*lx(n)/10)*10, upCost=n=>Math.round(n.p*KIND[n.k||'shop'].up*px()*(S&&S.rule==='cheap'?.5:1)/10)*10, lvn=(n,l)=>KIND[n.k].lv[l], owner=id=>S.land[id]&&S.pl[S.land[id].o];
const same=(n,o)=>N.filter(m=>m.t==='land'&&m.zn===n.zn&&S.land[m.id]&&S.land[m.id].o===o).length, ents=o=>N.filter(m=>m.t==='ent'&&S.land[m.id]&&S.land[m.id].o===o).length;
const parkUp=(n,o)=>N.reduce((a,m)=>a+(m!==n&&m.k==='park'&&m.zn===n.zn&&S.land[m.id]&&S.land[m.id].o===o?S.land[m.id].l*.1:0),0); // 同区公园加成
const rentAt=(n,l,k,o)=>Math.round(n.p*RENT[l]*KIND[n.k].r*(1+.25*(k-1)+(o===undefined?0:parkUp(n,o)))*rx(n)/10)*10;
const income=p=>Math.round(lands(p).reduce((a,n)=>a+(n.t==='land'?n.p*KIND[n.k].inc*S.land[n.id].l*px():0),0)/10)*10; // 住宅和工厂月收入
const wet=n=>S.flood&&S.flood.z===n.zn;
const tod=()=>S.day%4, war=()=>(S.rule==='war'?1.5:1)*(S.quick?1.6:1), wage=()=>cost(2000)*(S.rule==='pay'?2:1);
const rent=n=>{const d=S.land[n.id];return n.t==='ent'?Math.round(ENT[ents(d.o)]*rx(n)*war()/10)*10:wet(n)?0:Math.round(rentAt(n,d.l,same(n,d.o),d.o)*(WX[S.wx].rent[n.k]||1)*(TOD[tod()].r[n.k]||1)*war()*(S.tour&&S.tour.z===n.zn?S.tour.x:1)/10)*10};
const worth=n=>{const d=S.land[n.id];return price(n)+(d.l||0)*upCost(n)};
const lk=p=>p.luck||0; // 运气值
const lands=p=>N.filter(n=>S.land[n.id]&&S.land[n.id].o===p.i), stockV=p=>p.st.reduce((a,q,i)=>a+q*S.stk[i].p,0), total=p=>p.cash+p.bank+stockV(p)+lands(p).reduce((a,n)=>a+worth(n),0);

// ---- 声音 ----
let ac,mg,mt;const tone=(f,t=0,d=.12,ty='triangle',v=.16,to)=>{if(!ac||!sound)return;const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+t;o.type=ty;o.frequency.setValueAtTime(f,n);if(to)o.frequency.exponentialRampToValueAtTime(to,n+d);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.01);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+d+.02)};
const sfx={jet:()=>{tone(240,0,2.6,'sawtooth',.03,110);tone(520,0,2.6,'triangle',.03,190);tone(90,2.7,.5,'sawtooth',.06,60);tone(660,3.6,.3);tone(523,3.9,.5)},horn:()=>{tone(147,0,.9,'sawtooth',.07);tone(185,.02,.9,'sawtooth',.05);tone(147,1.1,.5,'sawtooth',.06)},hop:()=>tone(520,0,.07,'sine',.1,720),coin:()=>[988,1319].forEach((f,i)=>tone(f,i*.07,.2,'square',.05)),pay:()=>tone(330,0,.28,'sawtooth',.06,140),dice:()=>{for(let i=0;i<7;i++)tone(200+R(200),i*.09,.04,'square',.06)},build:()=>[392,523,659,784].forEach((f,i)=>tone(f,i*.07,.16)),bad:()=>[330,277,220].forEach((f,i)=>tone(f,i*.14,.22,'sawtooth',.06)),win:()=>[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,i*.12,.25,'triangle',.18)),tap:()=>tone(660,0,.05,'sine',.08)};
function audio(){if(ac||!(window.AudioContext||window.webkitAudioContext))return;try{ac=new(window.AudioContext||window.webkitAudioContext)();let k=0;const sc=[0,2,4,7,9,12,14,16],base=262,mel=[4,5,4,2,3,-1,2,1,0,-1,2,3,4,-1,-1,-1,5,6,5,4,3,-1,4,2,1,-1,2,1,0,-1,-1,-1],bs=[0,-1,4,-1,9,-1,4,-1,5,-1,0,-1,7,-1,2,-1];
 mt=setInterval(()=>{if(document.hidden||ac.state!=='running'||W.paused)return;const m=mel[k%32];if(m>=0)tone(base*2**(sc[m]/12)*(k%64>=32?2:1),0,.26,'triangle',.035);const b=bs[k%16];if(b>=0)tone(base/2*2**(b/12),0,.3,'sine',.06);k++},235)}catch(e){}}
addEventListener('pointerdown',()=>{audio();if(ac&&ac.state==='suspended')ac.resume()},true);

// ---- 界面 ----
const veil=$('veil'),sheet=$('sheet');
function open(html,btns=[]){return new Promise(r=>{sheet.innerHTML=html+(btns.length?_`<div class="bt">${btns.map((b,i)=>_`<button class="btn ${b[2]||''}" data-v="${i}" ${b[3]?'disabled':''}>${b[0]}</button>`).join('')}</div>`:'');veil.hidden=false;sheet.scrollTop=0;
 const done=v=>{veil.hidden=true;sheet.onclick=null;sheet.done=null;r(v)};sheet.done=done;sheet.onclick=e=>{const b=e.target.closest('[data-v]');if(b&&!b.disabled){sfx.tap();done(btns[b.dataset.v][1])}const q=e.target.closest('[data-r]');if(q&&!q.disabled){sfx.tap();done(q.dataset.r)}}})}
const head=(img,t,s='',c='')=>_`<div class="hd"><img src="${img}" alt="" style="--c:${c||'#f3e7cf'}"><div><h2>${t}</h2>${s?_`<p>${s}</p>`:''}</div></div>`;
const face=p=>pic.face[p.ch];
async function say(p,t,ms=1300){t=tr(t);S.log.unshift((p?tr(ch(p).n)+(LANG==='zh'?'：':': '):'')+t);S.log.length=Math.min(40,S.log.length);if(W.instant)return;const e=$('say');e.style.setProperty('--c',p?ch(p).c:'#0f7f80');e.innerHTML=(p?_`<img src="${face(p)}" alt="">`:'')+_`<span style="padding-left:${p?0:10}px">${t}</span>`;e.hidden=false;
 await Promise.race([W.wait(ms+t.length*28),new Promise(r=>e.onclick=r)]);e.hidden=true}
function fl(id,t,c){if(W.instant)return;const[x,y]=W.screen(id),d=document.createElement('div');d.className='fl';d.textContent=t;d.style.cssText=`left:${x}px;top:${y}px;--c:${c}`;$('fx').append(d);setTimeout(()=>d.remove(),1350)}
function hud(){if(W.instant)return;$('chips').innerHTML=S.pl.map(p=>_`<button data-p="${p.i}" class="${p.dead?'x':p.i===S.ti?'on':''}" style="--c:${ch(p).c}"><img src="${face(p)}" alt=""><span><em>${ch(p).n}</em><b>${p.dead?_('破产'):RM(p.cash+p.bank)}</b></span></button>`).join('');
 const nx=nextHol();$('date').innerHTML=_`<b>${fmt(dates(S.day)[0])} ${TOD[tod()].n}</b><small>${S.months?left(Math.max(0,S.months*MONTH-S.day))+(LANG==='zh'?'，':', '):''}${nx[1]?_`${nx[0].n}还有 ${nx[1]} 回合`:_`今天是${nx[0].n}`}</small>`;$('wx').innerHTML=ICON[S.wx]+_`<span>${WX[S.wx].n}</span>`+(S.warn?'<i></i>':'');
 const p=P(),me=act&&!p.ai;{const v=lk(p),e=$('luck');e.innerHTML=_`<span>运气：${LUCK[v+3]}</span>`+`<i>${[-3,-2,-1,0,1,2,3].map(i=>`<u class="${v>0&&i>0&&i<=v?'g':v<0&&i<0&&i>=v?'b':i===0?'z':''}"></u>`).join('')}</i>`}$('bar').hidden=!me;$('dn').hidden=!me;if(me){const d=p.slow?1:VEH[p.veh].d;p.nd=clamp(p.nd||d,1,d);$('roll').querySelector('small').textContent=p.slow?_('乌龟：走 1 步'):_`${VEH[p.veh].n}，${p.nd} 粒`;$('dn').innerHTML=(d>1?[1,2,3].slice(0,d).map(i=>_`<button data-d="${i}" class="${i===p.nd?'on':''}">${i} 粒骰子</button>`).join(''):'')+_`<button data-cab="1" class="cab" ${p.cab?'disabled':''}>${p.cab?_`叫车（${p.cab} 回合后）`:_('叫车')}</button>`}
 $('cpi').innerHTML=_`物价 ${up(S.cpi)}`;
 S.pl.forEach(q=>!q.dead&&W.aura(q.i,q.god?q.god.k:null))}
$('chips').onclick=e=>{const b=e.target.closest('[data-p]');if(b&&act)rich(+b.dataset.p)};$('dn').onclick=e=>{const b=e.target.closest('[data-d]');if(b){P().nd=+b.dataset.d;hud()}const c=e.target.closest('[data-cab]');if(c&&!c.disabled&&act&&!busy)hail(P())};
$('t-map').onclick=()=>{W.isFree()?W.focus(P().pos):W.over()};$('t-in').onclick=()=>W.zm(.8);$('t-out').onclick=()=>W.zm(1.25);$('t-spd').onclick=()=>{spd=spd===1?2:spd===2?4:1;W.setSpeed(spd);$('t-spd').innerHTML=_`<b>${spd}×</b>`};
const sub=n=>LANG==='zh'?n.bm:n.n+'\u200b'; // 副标题：另一种语言的地名
const back=[['关闭',0,'alt']];
async function info(id){const n=N[id],d=S.land[id],o=owner(id);let h;if(n.t==='land'||n.t==='ent'){h=_`<h2>${n.n}</h2><p>${sub(n)}${n.t==='land'?_`，${ZONES[n.zn].n}区`:_('，交通与景点企业')}</p><p>${o?_`地主：${ch(o).n}${n.t==='land'?_`，${lvn(n,d.l)}`:''}，过路费 <b>${RM(rent(n))}</b>`:_`还没有地主，售价 <b>${RM(price(n))}</b>`}</p>${S.tour&&n.zn===S.tour.z?_`<p><b>${S.tour.c}的旅客在这一区玩，过路费涨 ${S.tour.x===2?100:50}%，还有 ${S.tour.left} 回合。</b></p>`:''}${spot(n.n)}${table(n)}`}
 else h=_`<h2>${n.n}</h2><p>${sub(n)}</p>${spot(n.n)}<p>${{start:_('经过领薪水，还能选一块自己的地付费加盖。'),chance:_('抽一张机会，好事较多，也有陷阱。'),fate:_('抽一张命运，好坏难料。'),news:_('发生影响全体的大新闻。'),shop:_('用点券买卡片和交通工具。'),bank:_('经过或停留都能存取现金，每月有 3% 利息。'),hosp:_('受伤的人在这里休息。'),jail:_('被扣留的人在这里喝茶。'),temple:_('上香，可能请到好神明，也能送走坏神明。'),pts:_('拿到点券。'),toll:_('缴过桥费，会随物价调整。'),night:n.n==='夜市'?_('转夜市转盘。'):_('接榴梿换点券和现金。'),lotto:_('买一张幸运号码，月底开奖。'),mall:_('花钱消费，每样东西都有好处。节日期间全场五折。'),school:_('参观校园，或捐款帮助学校。'),food:_('品尝当地招牌菜，每道有不同好处。'),college:_('上一堂课，答对问题得 50 点券和一张卡片。')}[n.t]}</p>`;
 const lk=SPOT[n.n]&&W.LMK[n.n],x=lk?[[_('关闭'),0,'alt'],[_('看特写'),1]]:back;const r=await open(h,x);if(r==='story')await story(P());else if(r){await photo(n.n);W.focus(P().pos)}}
// ---- 景点介绍与图鉴 ----
const AK='binwei-spots';let album=[],tell=true;try{const a=JSON.parse(localStorage.getItem(AK));if(a){album=[...new Set((a.got||[]).map(k=>k==='科技园'?'ViTrox':k))].filter(k=>SPOT[k]);tell=a.tell!==false}}catch(e){}
const keep=()=>{try{localStorage.setItem(AK,JSON.stringify({got:album,tell}))}catch(e){}}, SK=Object.keys(SPOT);
const zoneOf=k=>{const n=N.find(n=>n.n===k);return n.zn?ZONES[n.zn].n:({ '合您广场':'北海滩','皇后湾广场':'东南岛','The Waterfront Shoppes':'东南岛','双威嘉年华广场':'威中','Design Village':'威南','明德正校':'威中','ViTrox':'威南','ViTrox College':'威南','光大':'乔治市','槟岛码头':'乔治市','夜市':'北海滩','国家公园':'北海滩','极乐寺':'山区','升旗山':'山区','榴梿园':'浮罗山背','槟城机场':'东南岛','北海中环':'威北','大山脚火车站':'威中','稻田乐园':'威北' })[k]||'过海'};
const spot=k=>SPOT[k]?_`<div class="sp"><b>${SPOT[k][0]}</b><p>${SPOT[k][1]}</p><small>推荐：${SPOT[k][2]}</small></div>${k==='ViTrox'||k==='ViTrox College'?_('<button class="sm" data-r="story" style="width:100%">看创办故事</button>'):''}`:'';
// ViTrox 创办故事
async function story(p){let i=0;for(;;){const[k,t,d]=STORY[i],end=i===STORY.length-1;const v=await open(_`<div style="text-align:center"><img src="${pic.story[k]}" alt="" style="width:min(230px,60vw);aspect-ratio:1"><p style="color:var(--soft)">第 ${i+1} 幕，共 ${STORY.length} 幕</p><h2>${t}</h2></div><p style="font-size:17px">${d}</p>${end?_('<p style="color:var(--soft);font-size:14px">资料来自 ViTrox 官网和公开报道。</p>'):''}`,[i?[_('上一幕'),-1,'alt']:[_('关闭'),0,'alt'],[end?_('说完了'):_('下一幕'),1]]);if(!v)return;if(end&&v>0)break;i+=v}
 if(S&&p&&!p.sty){p.sty=1;gain(p,30);luck(p,1);await say(p,_('听完创办故事，深受鼓舞！得 30 点券，运气升一级。'),900)}}
async function visit(p,n){if(p.ai||W.instant||!SPOT[n.n]||album.includes(n.n))return;album.push(n.n);keep();p.pts+=15;sfx.build();const z=zoneOf(n.n),all=SK.filter(k=>zoneOf(k)===z),full=all.every(k=>album.includes(k));if(full)p.pts+=60;hud();
 if(!W.instant&&tell)W.closeup(n.n,.2);
 if(!tell)return say(p,_`盖到${n.n}的景点章，得 15 点券。`,600);
 const v=await open(_`<div class="st"><h2>${n.n}</h2><i>到此一游</i></div><p>${sub(n)}</p>${spot(n.n)}<p>第一次来，得 15 点券。图鉴 ${album.length}/${SK.length}${full?_`。集满${z}，再得 60 点券！`:''}</p>`,[[_('以后不自动介绍'),'x','alt'],[_('看特写'),'z','alt'],[_('继续'),1]]);if(v==='z')await photo(n.n);if(v==='story')await story(p);if(v==='x'){tell=false;keep()}W.focus(p.pos);await W.wait(250)}
// 全屏特写
function photo(k){W.closeup(k,.04);const c=$('cap'),h=$('hud').hidden,t=$('title').style.visibility;$('hud').hidden=true;$('title').style.visibility='hidden';c.innerHTML=_`<span><b>${SPOT[k]?SPOT[k][0]:k}</b><small>拖动旋转，双指缩放</small></span><button class="btn">${_('关闭')}</button>`;c.hidden=false;return new Promise(r=>c.querySelector('button').onclick=()=>{sfx.tap();c.hidden=true;$('hud').hidden=h;$('title').style.visibility=t;r()})}
async function guide(){let y=0;for(;;){const zs=[...new Set(SK.map(zoneOf))],pr=open(_`<h2>槟城景点图鉴</h2><p>已盖章 ${album.length}/${SK.length}。没去过的也可以先看，点一个地方就带你飞过去。</p>${zs.map(z=>{const a=SK.filter(k=>zoneOf(k)===z);return _`<h3>${z} <small>${a.filter(k=>album.includes(k)).length}/${a.length}</small></h3><div class="ls">${a.map(k=>_`<button data-r="${k}"><span>${SPOT[k][0]}<small>${k}</small></span>${album.includes(k)?_('<b class="up">已盖章</b>'):''}</button>`).join('')}</div>`}).join('')}`,back);sheet.scrollTop=y;let last=0;sheet.onscroll=()=>last=sheet.scrollTop;const k=await pr;sheet.onscroll=null;y=last;if(typeof k!=='string')return;
  const t=$('title').hidden;$('title').style.visibility='hidden';W.closeup(k,.2);const r=await open(_`<h2>${k}</h2><p>${sub(N.find(n=>n.n===k))}</p>${spot(k)}`,[[_('关闭'),0,'alt'],[_('看特写'),'z','alt'],[_('回图鉴'),1]]);if(r==='z')await photo(k);if(r==='story')await story(S&&!$('hud').hidden?P():null);$('title').style.visibility='';if(t)W.focus(P().pos);else W.title();if(!r)return}}
const up=v=>{const d=Math.round((v-1)*100);return`<b class="${d>=0?'up':'dn'}">${d>=0?'+':''}${d}%</b>`};
const kd=n=>_`<p>地价比开局 ${up(lx(n))}</p>`+kd0(n);
const kd0=n=>n.k?_`<p style="display:flex;gap:8px;align-items:center"><i class="dot" style="--c:${KIND[n.k].c};outline:2px solid #8a7a70"></i><span><b>${KIND[n.k].n}地段：</b> ${KIND[n.k].d}</span></p>`:'';
const table=n=>kd(n)+(n.t==='ent'?_`<div class="kv">${[1,2,3,4,5,6].slice(0,N.filter(m=>m.t==='ent').length).map(k=>_`<span>同一地主有 ${k} 家</span><b>${RM(Math.round(ENT[k]*rx(n)/10)*10)}</b>`).join('')}</div>`:_`<div class="kv">${KIND[n.k].lv.map((v,l)=>_`<span class="${S.land[n.id]&&S.land[n.id].l===l?'on':''}">${v}过路费</span><b>${RM(rentAt(n,l,1))}</b>`).join('')}<span>每加盖一层</span><b>${RM(upCost(n))}</b>${KIND[n.k].inc?_`<span>每层每月收入</span><b>${RM(Math.round(n.p*KIND[n.k].inc*px()/10)*10)}</b>`:''}</div><p>同区每多一块自己的地，过路费加两成半。</p>`);
async function rich(sel){const p=S.pl[sel??S.ti],r=alive().sort((a,b)=>total(b)-total(a)),ls=lands(p);const v=await open(head(face(p),ch(p).n,`${ch(p).job}${p.god?_`，${GODS[p.god.k].n}附身 ${p.god.left} 回合`:''}`,ch(p).c)+_`<div class="kv"><span>总资产${p.dead?'':_`，第 ${r.indexOf(p)+1} 名`}</span><b>${RM(total(p))}</b><span>现金</span><b>${RM(p.cash)}</b><span>存款</span><b>${RM(p.bank)}</b><span>股票</span><b>${RM(stockV(p))}</b><span>运气</span><b>${LUCK[lk(p)+3]}</b><span>每月收入</span><b>${RM(income(p))}</b><span>点券</span><b>${p.pts}</b><span>交通工具</span><b>${VEH[p.veh].n}</b></div><b>地产 ${ls.length} 处</b><div class="tags">${ls.map(n=>_`<i>${n.n} ${n.t==='land'?lvn(n,S.land[n.id].l):_('企业')}</i>`).join('')||_('<i>还没有</i>')}</div><div class="ls">${S.pl.filter(q=>q!==p).map(q=>_`<button data-r="${q.i}"><img src="${face(q)}" alt=""><span>${ch(q).n}<small>${q.dead?_('破产'):_`总资产 ${RM(total(q))}`}</small></span></button>`).join('')}</div>`,back);if(typeof v==='string')return rich(+v)}
const spark=h=>{const a=h.slice(-16),lo=Math.min(...a),hi=Math.max(...a)||1;return _`<svg width="64" height="30" viewBox="0 0 64 30" style="flex:none"><polyline fill="none" stroke="${a[a.length-1]>=a[0]?'#c4203c':'#12774a'}" stroke-width="2.5" points="${a.map((v,i)=>`${2+i*60/(a.length-1||1)},${27-(v-lo)/(hi-lo||1)*24}`).join(' ')}"/></svg>`};
function trade(p,i,q){const s=S.stk[i];if(q>0){q=Math.min(q,Math.floor((p.cash+p.bank)/s.p/100)*100);if(q<=0)return;take(p,q*s.p);p.st[i]+=q}else{q=Math.min(-q,p.st[i]);p.st[i]-=q;p.bank+=Math.round(q*s.p)}}
async function stocks(){const p=P();let v;for(;;){v=await open(_`<h2>槟城股市</h2>`+hint('stk',_('低价买，高价卖。每月还会派息。'))+_`<p>可用 ${RM(p.cash+p.bank)}，每手 100 股。卖出的钱进存款，月底派息 2%。公司都是虚构的。</p><div class="ls">${S.stk.map((s,i)=>{const c=(s.p/s.h[s.h.length-2]-1)*100||0;return _`<div style="flex-wrap:wrap"><span>${STOCKS[i]}<small>持有 ${p.st[i]} 股</small></span>${spark(s.h)}<b class="${c>=0?'up':'dn'}">${s.p.toFixed(2)}<small class="${c>=0?'up':'dn'}">${c>=0?'+':''}${c.toFixed(1)}%</small></b><div style="display:flex;gap:6px;width:100%"><button class="sm" style="flex:1" data-r="${i},100" ${p.cash+p.bank<s.p*100?'disabled':''}>买 1 手</button><button class="sm" style="flex:1" data-r="${i},500" ${p.cash+p.bank<s.p*100?'disabled':''}>买 5 手</button><button class="sm w" style="flex:1" data-r="${i},-999999" ${p.st[i]?'':'disabled'}>全部卖出</button></div></div>`}).join('')}</div>`,back);if(typeof v!=='string')return;const y=sheet.scrollTop,[i,q]=v.split(',').map(Number);trade(p,i,q);sfx.coin();hud();requestAnimationFrame(()=>sheet.scrollTop=y)}}
async function menu(){const v=await open(_('<h2>菜单</h2>'),[[_('景点图鉴'),'g','alt'],[_('美食图鉴'),'f','alt'],[_('物价行情'),'p','alt'],[_('ViTrox 创办故事'),'v','alt'],[_('世界旅客'),'w','alt'],[_('交通工具'),'m','alt'],[tell?_('关掉自动介绍'):_('打开自动介绍'),'t','alt'],[_('衣橱'),'c','alt'],[lite==='1'?_('关掉省电画质'):_('打开省电画质'),'e','alt'],[_('本局规则'),'r','alt'],[bankK==='cpp'?_('小考：C++ 题库'):_('小考：一般题库'),'z','alt'],[_('怎么玩'),'h','alt'],[_('最近发生的事'),'l','alt'],[sound?_('关掉声音'):_('打开声音'),'s','alt'],[_('回到标题'),'q','alt'],[_`${'语言'}: ${LN.find(l=>l[0]===LANG)[1]}`,'x','alt'],[_('继续玩'),0]]);if(v==='x'){const l=await open(_('<h2>语言</h2>'),LN.map(([k,t])=>[t,k,k===LANG?'':'alt']));if(l)setLang(l)}if(v==='h')await help();if(v==='c')await closet(P().ch);if(v==='z'){bankK=bankK==='cpp'?'':'cpp';S.qz=null;try{localStorage.setItem('binwei-quiz',bankK)}catch(e){}await say(null,bankK?_('ViTrox College 小考改用 C++ 题库。'):_('ViTrox College 小考改用一般题库。'),700)}if(v==='e')setLite(lite!=='1');if(v==='r')await open(ruleCard(),back);if(v==='g')await guide();if(v==='f')await foods();if(v==='p')await prices();if(v==='v')await story(P());if(v==='w')await world();if(v==='m')await rides();if(v==='t'){tell=!tell;keep()}if(v==='l')await open(_`<h2>最近发生的事</h2><div class="ls">${S.log.slice(0,24).map(t=>_`<div><span>${t}</span></div>`).join('')}</div>`,back);if(v==='s')sound=!sound;if(v==='q'&&await open(_('<h2>回到标题？</h2><p>进度已经存在这台设备，可以从标题继续。</p>'),[[_('留下'),0,'alt'],[_('回到标题'),1]]))location.reload()}
const help=async()=>{if(await helpText()==='t'){tips=tips.filter(k=>k==='x');if(act)await coach()}};
const helpText=()=>open(_`<h2>怎么玩</h2><p><b>目标：</b>让对手破产，或者时间到时总资产最高。</p><p><b>走路：</b>掷骰子前进。光大、峇六拜、大山脚有岔路，可以自己选。开局骑摩多，最多掷两粒；换国产车能掷三粒。</p><p><b>交通工具：</b>步行、脚车、摩多和国产车各有好处，到卡片行更换。掷骰前也可以叫车：Grab 车去前方 10 格内任何一格，Rapid On-Demand 在同一区内最便宜，德士全槟城都到。</p><p><b>地产：</b>停在空地可以买，再停一次，或经过光大时，可以付费加盖，最高五层。同区地越多，收得越多。</p><p><b>点券：</b>到卡片行换卡片和车。每回合掷骰前都能用卡片。</p><p><b>地段用途：</b>商业过路费稳定；住宅加盖便宜，每月收租；酒店过路费最高；工厂每月生产赚钱；公园拉高同区其他地段的过路费，来玩的人运气会变好。</p><p><b>广场：</b>地图上有五座广场，停下来就要消费，每样东西都有好处，节日期间全场五折。大山脚的明德正校可以参观或捐款。</p><p><b>渡轮：</b>经过槟岛码头或北海时可以买票上船，过海到对岸，或转火车去大山脚。雷雨会停航。</p><p><b>火车：</b>经过大山脚火车站，或停在北海中环时，可以搭火车到北海中环、打昔汝莪、新邦安拔或高渊。买下车站就能免费搭，还能收别人的车费。</p><p><b>世界旅客：</b>停在槟城机场，会有世界各地的旅客到访。你决定带他们去哪一区，那里的过路费会涨 3 回合。机场主人每班飞机都能收降落费，雷雨时航班延误。</p><p><b>资产总结：</b>每个月初公布大家的资产。每人都能打开一份神秘礼物，资产成长最快的是本月之星，有特写表扬，礼物加倍。</p><p><b>每局不同：</b>开局会抽一条特别规则，电脑对手也各有性格。中途会有突发事件，地上和地底都有宝箱。</p><p><b>日夜：</b>每回合换一个时段。傍晚商业地段过路费较高，夜晚酒店和商业较高，工厂和公园较低。</p><p><b>快玩：</b>一共 12 回合。每人先有三块盖好一层的地，过路费较高，电脑走得较快。</p><p><b>碰面：</b>停在同一格会遇到对方，可以猜拳，输的给钱。</p><p><b>日期和天气：</b>每回合是 5 天，节日照日历发生。天气会影响步数和过路费，九月十月雨水最多。点左上角的日期可以看日历、下回合天气和天灾警报。</p><p><b>天灾：</b>水灾、滑坡和风暴会先有警报，火灾和地震没有。可以在日历里买保险，警报期间保费较贵。</p><p><b>物价：</b>每月初，东西、过桥费、薪水和地价都会调整。各区涨幅不同，盖的楼越多涨得越快，新闻也会影响。早买地、买对区，资产就会升值。左上角可以看行情。</p><p><b>美食：</b>地图上有七个美食站，每区菜色不同。吃了可能加运气、多走几步、过路费减半、得点券或赶走坏神明。吃过的菜收在美食图鉴里。</p><p><b>运气：</b>机会和命运都有好有坏，机会好事较多，命运比较难料。运气越高，越容易抽到好事。上香、好神明、答对小考会加运气，坏神明和地雷会减。倒霉过后运气会回升，每月也会慢慢回到平平。</p><p><b>神明：</b>路上的小神明碰到就会附身，有好有坏。</p><p><b>景点：</b>真人第一次停在一个地方，会看到景点介绍并得 15 点券。集满一区再得 60 点券，全部收在图鉴里。</p><p><b>看地图：</b>单指拖动，双指缩放，点任何一格看资料。</p>`,[[_('看新手教学'),'t','alt'],[_('关闭'),0]]);

// ---- 新手教学 ----
const PARAM=new URLSearchParams(location.search), BOOTH=PARAM.has('booth'), TK='binwei-tips';let tips=[];try{tips=JSON.parse(localStorage.getItem(TK))||[]}catch(e){}if(BOOTH)tips=[];
const seenTip=k=>tips.includes(k), markTip=k=>{if(!seenTip(k)){tips.push(k);if(!BOOTH)try{localStorage.setItem(TK,JSON.stringify(tips))}catch(e){}}};
// 第一次碰到某件事时，在卡片里多一行提示
const hint=(k,t)=>{if(seenTip(k)||W.instant)return'';markTip(k);return _`<p class="tip"><b>小提示：</b>${t}</p>`};
const GUIDE=[[null,'怎样算赢','买地、盖楼、收过路费。时间到时，总资产最高的人就是槟威大亨。'],['roll','掷骰子','点这里前进。停在空地可以买，停在自己的地可以加盖。'],['dn','骰子和叫车','想走远就多用一粒骰子。也可以叫车，直接去想去的地方。'],['b-card','卡片','掷骰子前可以用卡片，例如遥控骰子和免租卡。'],['tools','看地图','拖动画面可以到处看，点格子能看地价。最下面的按钮调快慢。'],['date','日期和天气','天气、日夜和节日会影响过路费。点一下看月历。']];
function coach(){return new Promise(done=>{let i=0;const c=$('coach'),h=$('hole'),b=$('cb');c.hidden=false;busy=true;const end=()=>{c.hidden=true;busy=false;markTip('coach');removeEventListener('resize',show);done()},show=()=>{const[id,t,d]=GUIDE[i],r=id?$(id).getBoundingClientRect():null,H=innerHeight;if(r){Object.assign(h.style,{left:r.left-6+'px',top:r.top-6+'px',width:r.width+12+'px',height:r.height+12+'px'})}else Object.assign(h.style,{left:'50%',top:'-40px',width:'0px',height:'0px'});
   b.innerHTML=_`<h2>${t}</h2><p>${d}</p><div class="row"><button class="btn alt" data-k="x">跳过</button><button class="btn" data-k="n">${i===GUIDE.length-1?_('开始玩'):_('下一个')}</button></div>`+`<small>${i+1}/${GUIDE.length}</small>`;b.style.top=!r?'30%':r.top>H/2?'auto':Math.min(H-240,r.bottom+18)+'px';b.style.bottom=r&&r.top>H/2?H-r.top+18+'px':'auto'};
  b.onclick=e=>{const k=e.target.closest('[data-k]');if(!k)return;sfx.tap();if(k.dataset.k==='x'||++i>=GUIDE.length)end();else show()};addEventListener('resize',show);show()})}

// ---- 金钱 ----
function take(p,v){v=Math.round(v);const c=Math.min(p.cash,v);p.cash-=c;p.bank-=v-c}
async function earn(p,v,at=p.pos){p.cash+=Math.round(v);sfx.coin();fl(at,'+'+RM(v),'#c9820c');hud()}
async function pay(p,v,to){v=Math.round(v);if(v<=0||p.dead)return;const need=()=>v-p.cash-p.bank;
 if(need()>0)for(let i=0;i<8&&need()>0;i++)if(p.st[i])trade(p,i,-999999);
 if(need()>0){const l=lands(p).sort((a,b)=>worth(a)-worth(b));for(const n of l){if(need()<=0)break;p.bank+=Math.round(worth(n)*.6);delete S.land[n.id];W.setLand(n.id);await say(p,_`周转不灵，六折卖掉${n.n}。`,700)}}
 const got=Math.min(v,p.cash+p.bank),broke=got<v;take(p,got);if(to)to.cash+=got;sfx.pay();fl(p.pos,'-'+RM(got),'#c4203c');hud();if(broke)await bust(p)}
async function bust(p){p.dead=1;p.god=null;for(const n of lands(p)){delete S.land[n.id];W.setLand(n.id)}sfx.bad();await say(p,_`破产了！${ch(p).q.lose}`,1800);await W.flyOff(p.i);W.burst(p.pos,['#ffc93c','#fff'],20);hud()}
async function build(p,n,free){const d=S.land[n.id];if(!d||d.l>=5)return;if(!free)take(p,upCost(n));d.l++;sfx.build();W.burst(n.id,['#ffc93c','#fff',ch(p).c]);await W.setLand(n.id,d.l,ch(p).c,1);hud()}
async function own(p,n,l=0){S.land[n.id]={o:p.i,l};sfx.build();W.burst(n.id,[ch(p).c,'#ffc93c','#fff']);await W.setLand(n.id,l,ch(p).c,1);hud()}
async function setGod(p,k){p.god={k,left:7};luck(p,GODS[k].good?1:-1);GODS[k].good?sfx.build():sfx.bad();hud();if(!p.ai&&!W.instant)await open(head(pic.god[k],_`${GODS[k].n}附身`,_`${GODS[k].d}，维持 7 回合。`,GODS[k].c),[[_('知道了'),1]]);else await say(p,_`${GODS[k].n}附身，${GODS[k].d}。`)}
async function send(p,where,t=3){p.stay={w:where,left:t};p.pos=where==='hosp'?HOSP:JAIL;W.place(p.i,p.pos,p.veh);W.focus(p.pos);hud();await W.wait(500)}
const addCard=(p,k)=>p.cards.length<8&&p.cards.push(k), gain=(p,v)=>{p.pts+=v;sfx.coin();fl(p.pos,_`+${v} 点券`,'#d8336b')};

// ---- 月度资产总结、表扬、神秘礼物 ----
const PART=[['现金','#0f8f8c'],['存款','#f0b323'],['股票','#d8336b'],['地产','#2b5fc4']],parts=p=>[p.cash,p.bank,stockV(p),lands(p).reduce((a,n)=>a+worth(n),0)].map(v=>Math.max(0,v));
const TITLE=[['地产大王','地产最多，眼光独到！',p=>lands(p).length],['建筑高手','楼盖得最高，槟城因你更漂亮！',p=>lands(p).reduce((a,n)=>a+(S.land[n.id].l||0),0)],['股市高手','股票赚得最多，出手又快又准！',stockV],['点券达人','点券最多，四处都有好收获！',p=>p.pts],['理财高手','存款最多，稳稳当当！',p=>p.bank]];
// 每人一个称号：先给领先的项目，不重复
const titles=()=>{const o={},a=alive();for(const t of TITLE){const s=[...a].sort((x,y)=>t[2](y)-t[2](x)),w=s[0];if(w&&t[2](w)>0&&(!s[1]||t[2](w)>t[2](s[1]))&&!o[w.i])o[w.i]=t}for(const p of a)o[p.i]=o[p.i]||['进步之星','每一步都算数，继续加油！'];return o};
const chart=(a,old,tt)=>{const mx=Math.max(1,...a.map(total));return _`<div class="lg">${PART.map(q=>_`<span><i style="--k:${q[1]}"></i>${q[0]}</span>`).join('')}</div><div class="as">${a.map((p,i)=>{const t=total(p),g=old&&old[p.i]!==undefined?t-old[p.i]:null;return _`<div><img src="${face(p)}" alt=""><span>${_`第 ${i+1} 名`} ${ch(p).n}<small>${p.dead?_('破产'):tt[p.i][0]}</small></span><b>${RM(t)}${g===null?'':`<br><em class="${g<0?'up':'dn'}">${g<0?'-':'+'}${RM(Math.abs(g))}</em>`}</b><div class="bar">${parts(p).map((v,k)=>`<i style="--k:${PART[k][1]};width:${v/mx*100}%"></i>`).join('')}</div></div>`}).join('')}</div>`};
const GIFT=[ // [名字, 说明, 效果, 条件]
 ['大红包','一笔现金直接进口袋。',p=>{const v=cost(800+R(5)*200);p.cash+=v;fl(p.pos,'+'+RM(v),'#c9820c')}],
 ['点券大礼','80 点券，去卡片行尽情换。',p=>gain(p,80)],
 ['神奇卡包','三张随机卡片。',p=>{for(let i=0;i<3;i++)addCard(p,pick(Object.keys(CARDS)))},p=>p.cards.length<6],
 ['幸运星','运气升到最高，大吉大利！',p=>luck(p,6),p=>lk(p)<3],
 ['国产车钥匙','全新国产车，马上能掷三粒骰子。',p=>{p.veh=2;W.ride(p.i,2)},p=>p.veh!==2&&!p.stay],
 ['建筑队','自己的一块地免费加盖一层。',async p=>{const n=pick(upg(p));W.focus(n.id);await W.wait(350);await build(p,n,1);await W.wait(500)},p=>upg(p).length],
 ['神秘地契','一块没有主人的地，免费送给你！',async p=>{const n=pick(idle());W.focus(n.id);await W.wait(350);await own(p,n);await W.wait(600);await say(p,_`${n.n}是我的了！`,700)},()=>idle().length&&R(3)===0]];
const upg=p=>lands(p).filter(n=>n.t==='land'&&S.land[n.id].l<5),idle=()=>N.filter(n=>n.t==='land'&&!S.land[n.id]);
async function present(p,big){const g=pick(GIFT.filter(q=>!q[3]||q[3](p)));if(!p.ai&&!W.instant){await open(_`<div class="ct"><h2>${big?_('本月之星加送一份！'):_`${ch(p).n}的神秘礼物`}</h2><p>三个盒子，选一个打开。</p></div><div class="gf">${[0,1,2].map(i=>_`<button data-r="${i}" aria-label="${_('神秘礼物')}"><img src="${pic.gift[i]}" alt=""></button>`).join('')}</div>`);sfx.win();W.burst(p.pos,['#ffc93c','#d8336b','#0f7f80','#fff'],36);
  await open(_`<div class="ct"><img src="${pic.gift[3]}" alt=""><h2>${g[0]}</h2><p>${g[1]}</p></div>`,[[_('收下'),1]])}
 else await say(p,_`打开神秘礼物，得到${g[0]}！`,big?900:500);await g[2](p);hud()}
async function praise(p,t,why,btn,los){W.star(p.i,los);sfx.win();for(let i=0;i<4;i++)if(!W.instant)setTimeout(()=>W.burst(p.pos,['#ffc93c','#d8336b','#0f7f80','#fff'],34),i*420);if(W.instant)return;await W.wait(900);veil.style.background='none';await open(_`<div class="ct"><h2>${t}</h2><p style="font-size:20px"><b>${ch(p).n}</b></p><p>${why}</p></div>`,[[btn,1]]);veil.style.background='';W.unstar();W.focus(p.pos)}
async function report(){const a=alive().sort((x,y)=>total(y)-total(x)),old=S.nw,tt=titles();S.nw=Object.fromEntries(S.pl.map(p=>[p.i,total(p)]));if(a.length<2)return;
 const gr=p=>old&&old[p.i]>0?total(p)/old[p.i]:total(p),s=[...a].sort((x,y)=>gr(y)-gr(x))[0],hum=a.some(p=>!p.ai)&&!W.instant;
 if(hum){await open(_`<h2>上个月资产总结</h2>${chart(a,old,tt)}`,[[_('看看谁是本月之星'),1]]);await praise(s,_`本月之星：${tt[s.i][0]}`,_`${tt[s.i][1]}${old?_`这个月资产成长最快，现在有 ${RM(total(s))}。`:''}`,_('掌声鼓励！'))}
 for(const p of a)await present(p,0);await present(s,1)}
// ---- 世界旅客 ----
const WK='binwei-world';let met=[];try{met=(JSON.parse(localStorage.getItem(WK))||[]).filter(c=>WORLD.some(w=>w[0]===c))}catch(e){}
function crowd(z,city,wish){S.tour={z,x:wish[1]===z?2:1.5,left:3,c:city};W.tour(z)}
const fee=n=>{const o=owner(n.id);if(!o)return 0;const f=cost(200);o.cash+=f;fl(n.id,'+'+RM(f),'#c9820c');return f};
async function flight(p,n){const hum=!p.ai&&!W.instant;if(S.wx==='storm'){if(hum)await say(p,_('雷雨，航班延误。'),700);return}
 const w=pick(WORLD),q=pick(WISH),mine=z=>lands(p).filter(m=>m.zn===z).reduce((a,m)=>a+rent(m),0);let z;
 if(!hum){z=Object.keys(ZONES).sort((a,b)=>mine(b)*(b===q[1]?2:1.5)-mine(a)*(a===q[1]?2:1.5))[0];if(!mine(z))z=q[1]}
 else{sfx.jet();$('bar').hidden=true;await W.landing();sfx.build();const nw=!met.includes(w[0]);if(nw){met.push(w[0]);try{localStorage.setItem(WK,JSON.stringify(met))}catch(e){}p.pts+=15;if(met.length===WORLD.length)p.pts+=100}
  await open(_`<div style="text-align:center"><img src="${pick(pic.trav)}" alt="" style="width:min(300px,82%);margin:-6px auto -4px;display:block"><h2>${w[1]}</h2><p>${w[0]}的旅客到槟城了！他们${q[0]}。</p>${nw?_`<p>第一次遇见，得 15 点券。世界旅客 ${met.length}/${WORLD.length}</p>`:''}</div>`,[[_('欢迎光临！'),1]]);
  z=await open(_`<h2>带他们去哪一区？</h2><p>旅客会玩 3 回合，那一区的过路费上涨。对手的地也会涨，选对自己有利的。</p><div class="ls">${Object.keys(ZONES).map(k=>{const a=N.filter(m=>m.zn===k&&S.land[m.id]),me=a.filter(m=>S.land[m.id].o===p.i).length;return _`<button data-r="${k}"><span>${ZONES[k].n}<small>${_`你有 ${me} 块，对手有 ${a.length-me} 块`}</small></span><b>${k===q[1]?_('最想去 +100%'):'+50%'}</b></button>`}).join('')}</div>`);W.leave()}
 crowd(z,w[0],q);const f=fee(n),t=cost(300);p.cash+=t;fl(p.pos,'+'+RM(t),'#c9820c');hud();W.focus(p.pos);
 await say(p,_`${w[0]}的旅客去${ZONES[z].n}玩，那里过路费涨 ${S.tour.x===2?100:50}%，我得小费 ${RM(t)}。`,1300);if(f)await say(owner(n.id),_`机场收到降落费 ${RM(f)}。`,700)}
async function visitors(){if(S.tour&&--S.tour.left<=0){S.tour=null;W.tour(null);await say(null,_('世界旅客回家了，过路费恢复正常。'),800)}
 else if(!S.tour&&S.day>1&&S.wx!=='storm'&&R(100)<(S.rule==='tour'?45:12)){const w=pick(WORLD),q=pick(WISH);crowd(q[1],w[0],q);const n=N.find(m=>m.n==='槟城机场'),f=fee(n);await say(null,_`${w[0]}的航班抵达槟城！旅客${q[0]}，${ZONES[q[1]].n}过路费涨 100%。`,1600);if(f)await say(owner(n.id),_`机场收到降落费 ${RM(f)}。`,700)}}
const world=()=>open(_`<h2>世界旅客</h2><p>停在槟城机场就能迎接他们。已遇见 ${met.length}/${WORLD.length}，全部遇见再得 100 点券。</p><div class="ls">${WORLD.map(w=>_`<div><span>${met.includes(w[0])?w[0]:'?'}<small>${met.includes(w[0])?w[1]:_('还没遇见')}</small></span></div>`).join('')}</div>`,back);
// ---- 叫车 ----
const linked=n=>[...new Set([...n.next,...N.filter(m=>m.next.includes(n.id)).map(m=>m.id)])];
// 路线：ahead=只往前走，否则两个方向都可以；不走渡轮
function routes(from,ahead,max=99){const pr={[from]:-1},d={[from]:0},q=[from];while(q.length){const a=q.shift();if(d[a]>=max)continue;for(const b of ahead?N[a].next:linked(N[a]))if(!(b in pr)&&!N[b].fer){pr[b]=a;d[b]=d[a]+1;q.push(b)}}return{d,to:t=>{const o=[];for(let a=t;a!==from;a=pr[a])o.unshift(a);return o}}}
const surge=()=>S.wx==='storm'?2:S.wx==='rain'?1.5:1, cabFare=(k,n)=>Math.round(cost(CAB[k].b+CAB[k].s*n)*(k==='grab'?surge():1)/10)*10;
const cabTo=(p,k)=>{const r=routes(p.pos,k==='grab',k==='grab'?10:99),z=zoneOf2(N[p.pos]);let l=Object.keys(r.d).map(Number).filter(i=>i!==p.pos&&!N[i].sea&&(k!=='rapid'||zoneOf2(N[i])===z));if(k!=='grab')l=l.filter(i=>!['chance','fate','news','toll','jail'].includes(N[i].t));l.sort((a,b)=>r.d[a]-r.d[b]);return{l,r}};
// 没有分区的格子，看最近的地段属于哪一区
const zoneOf2=n=>{if(n.zn)return n.zn;if(n.sea)return null;let b=null,q=1e9;for(const m of N)if(m.zn){const e=Math.hypot(m.x-n.x,m.z-n.z);if(e<q){q=e;b=m.zn}}return b};
const lotInfo=(p,i)=>{const n=N[i],o=owner(i);return n.t==='land'||n.t==='ent'?o?o===p?_('自己的'):_`${ch(o).n}的，过路费 ${RM(rent(n))}`:_`空地，售价 ${RM(price(n))}`:sub(n)};
async function hail(p){busy=true;try{for(;;){const v=await open(_`<h2>叫车</h2><p>这回合不掷骰子，直接坐车去目的地。坐完要等 3 回合才能再叫。</p><div class="ls">${Object.keys(CAB).map(k=>{const c=CAB[k],{l,r}=cabTo(p,k),lo=l.length?cabFare(k,r.d[l[0]]):0;return _`<button data-r="${k}" ${!l.length||p.cash+p.bank<lo?'disabled':''}><img src="${pic.veh[c.k]}" alt=""><span>${c.n}<small>${c.d}</small></span><b>${l.length?_`${RM(lo)} 起`:_('没有服务')}</b></button>`}).join('')}</div>`,[[_('不叫了'),0,'alt']]);if(typeof v!=='string')return;
  const{l,r}=cabTo(p,v),t=await where(v==='grab'&&surge()>1?_`去哪里？下雨加价 ${surge()} 倍`:_('去哪里？'),l.filter(i=>p.cash+p.bank>=cabFare(v,r.d[i])),i=>`${RM(cabFare(v,r.d[i]))}，${lotInfo(p,i)}`);if(t<0)continue;const a=act;act=null;a({k:v,path:r.to(t),f:cabFare(v,r.d[t])});return}}finally{busy=false}}
async function cab(p,g){const c=CAB[g.k];p.cab=4;take(p,g.f);fl(p.pos,'-'+RM(g.f),'#c4203c');hud();let path=g.path;if(g.k==='rapid'&&R(4)===0){const q=cabTo(p,'rapid').l.filter(i=>i!==path[path.length-1]);if(q.length){await say(p,_('司机要先送别的乘客，在前一站下车。'),800);path=routes(p.pos,false).to(pick(q))}}
 await say(p,_`搭${c.n}去${N[path[path.length-1]].n}，车费 ${RM(g.f)}。`,600);sfx.dice();W.ride(p.i,c.k);W.moving(true);const ms=Math.max(60,Math.min(190,3400/path.length));
 for(const to of path){await W.hop(p.i,to,ms);p.pos=to;if(g.k==='grab'){if(N[to].t==='start')await earn(p,wage());if(S.trap[to]==='block'){delete S.trap[to];W.setTrap(to);sfx.bad();await say(p,_('碰到路障，停下来了。'),700);break}}}
 W.moving(false);await W.settle(p.i,p.pos);W.ride(p.i,p.veh);W.focus(p.pos);await W.wait(250);await land(p);if(!p.dead)wane(p)}
// 电脑叫 Grab：前方有买得起的空地或能加盖的地
function aiCab(p){if(p.cab||p.cash+p.bank<6000*px()||R(100)>12)return null;const{l,r}=cabTo(p,'grab'),g=l.filter(i=>{const n=N[i],o=owner(i);return(n.t==='land'||n.t==='ent')&&(!o?price(n)<(p.cash+p.bank)*.5:o===p&&n.t==='land'&&S.land[i].l<5&&upCost(n)<(p.cash+p.bank)*.4)});if(!g.length)return null;const t=pick(g);return{k:'grab',path:r.to(t),f:cabFare('grab',r.d[t])}}
const rides=()=>open(_`<h2>交通工具</h2><p>自己的车到卡片行用点券换。叫车每回合都能用，坐完等 3 回合。</p><div class="ls">${[0,...SHOPV].map(i=>_`<div><img src="${pic.veh[i]}" alt=""><span>${VEH[i].n}<small>${VEH[i].f}</small></span></div>`).join('')}${Object.values(CAB).map(c=>_`<div><img src="${pic.veh[c.k]}" alt=""><span>${c.n}<small>${c.d}</small></span></div>`).join('')}<div><span>渡轮和火车<small>码头、北海和火车站才有，经过时可以买票。</small></span></div></div>`,back);
// ---- 走路 ----
async function choose(p){const n=N[p.pos];if(n.next.length<2)return n.next[0];if(p.ai||W.instant)return pick(n.next);W.ring(n.next);const v=await open(_`<h2>${n.n}路口，走哪边？</h2><div class="ls">${n.next.map((id,i)=>_`<button data-r="${id}"><span>${n.ways[i]}<small>下一站 ${N[id].n}</small></span></button>`).join('')}</div>`+hint('fork',_('黄圈标出下一站。不同的路会经过不同的区。')));W.ring([]);return+v}
async function walk(p,k){W.moving(true);for(let i=k;i>0&&!p.dead;i--){const to=await choose(p);sfx.hop();await W.hop(p.i,to,p.veh?190:290);p.pos=to;const n=N[to];
  const g=S.gods.findIndex(q=>q.at===to);if(g>=0){const k=S.gods[g].k;S.gods.splice(g,1);W.setGods(S.gods);await setGod(p,k)}
  const bx=(S.box||[]).indexOf(to);if(bx>=0){S.box.splice(bx,1);W.setBoxes(S.box);await chest(p,_('捡到宝箱！'))}
  if(n.t==='start'){await earn(p,wage());await say(p,_`经过光大，领薪水 ${RM(wage())}。`,600);await bonus(p)}
  if(S.trap[to]==='block'){delete S.trap[to];W.setTrap(to);sfx.bad();await say(p,_('碰到路障，停下来了。'),700);break}
  if(n.t==='bank'&&i>1)await bank(p);
  if((n.key==='dock'||n.key==='bw')&&await board(p,n))break;
  if((n.key==='rail'||(n.n==='北海中环'&&i===1))&&await rail(p,n))break}
 W.moving(false);await W.settle(p.i,p.pos)}
async function bonus(p){const a=lands(p).filter(n=>n.t==='land'&&S.land[n.id].l<5).sort((x,y)=>y.p-x.p),f=p.cash+p.bank;if(!a.length)return;let id;if(p.ai||W.instant)id=f-upCost(a[0])>2000*px()?a[0].id:-1;else id=await where(_('加盖一块自己的地？'),a.filter(n=>upCost(n)<=f).map(n=>n.id),i=>_`${lvn(N[i],S.land[i].l)} 变 ${lvn(N[i],S.land[i].l+1)}，${RM(upCost(N[i]))}`);if(id>=0){W.focus(id);await W.wait(350);await build(p,N[id]);await W.wait(450);W.focus(p.pos)}}
// ---- 渡轮模式 ----
const TRIP=[['看到乔治市的天际线，拍了好多照片，得 20 点券。',p=>gain(p,20)],['海豚跟着船游，运气升一级！',p=>luck(p,1)],['船上遇到老朋友，请你喝咖啡，下次多走 3 步。',p=>{p.boost=1}],['风平浪静，睡了个好觉。',()=>0],['帮游客指路，得到一张卡片。',p=>addCard(p,pick(Object.keys(CARDS)))]];
async function board(p,n){const isle=n.key==='dock',hum=!p.ai&&!W.instant,a=cost(50),b=cost(150),id=k=>N.findIndex(m=>m.key===k);
 if(S.wx==='storm'){if(hum)await say(p,_('雷雨太大，渡轮停航。'),700);return false}let v;
 if(hum){W.closeup('渡轮',.16);v=await open(_`<h2>${n.n}，要搭渡轮吗？</h2><p>上船后这回合就不再走了，到岸直接处理那一格。船上常有小惊喜。</p><div class="ls">${isle?_`<button data-r="bw" ${p.cash+p.bank<a?'disabled':''}><span>渡轮到北海<small>过海约一首歌的时间</small></span><b>${RM(a)}</b></button><button data-r="bm" ${p.cash+p.bank<b?'disabled':''}><span>渡轮加火车到大山脚<small>在北海中环转火车</small></span><b>${RM(b)}</b></button>`:_`<button data-r="dock" ${p.cash+p.bank<a?'disabled':''}><span>渡轮到槟岛码头<small>直达乔治市</small></span><b>${RM(a)}</b></button>`}</div>`,[[_('不搭，继续走'),0,'alt']]);if(typeof v!=='string'){W.focus(p.pos);return false}}
 else{if(p.cash+p.bank<3000||R(100)>(isle?18:35))return false;v=isle?pick(['bw','bm']):'dock'}
 take(p,v==='bm'?b:a);hud();sfx.horn();if(!hum)await say(p,_('搭渡轮去！'),500);$('bar').hidden=true;await W.sail(p.i,isle);
 const[t,f]=pick(TRIP);p.pos=id(v==='dock'?'dock':'bw');W.place(p.i,p.pos,p.veh);W.focus(p.pos);await say(p,t,1000);await f(p);hud();
 if(v==='bm'){await say(p,_('到北海中环转火车…'),700);await W.rail(p.i,'北海中环','大山脚火车站');p.pos=id('rail');W.place(p.i,p.pos,p.veh);W.focus(p.pos);await W.wait(700)}return true}
// ---- 火车模式 ----
const RIDE=[['窗外是绿油油的稻田，拍了好多照片，得 20 点券。',p=>gain(p,20)],['邻座阿姨请你吃咸煎饼，运气升一级！',p=>luck(p,1)],['火车准时到站，心情好，下次多走 3 步。',p=>{p.boost=1}],['冷气太强，打了个喷嚏，运气降一级。',p=>luck(p,-1)],['捡到乘客的钱包，交给站长，得到一张卡片。',p=>addCard(p,pick(Object.keys(CARDS)))]];
async function rail(p,n){const hum=!p.ai&&!W.instant,o=owner(n.id),me=o===p,node=k=>N.find(m=>m.n===k),fare=s=>me?0:cost(20+Math.round(railPath(n.n,s.n).d/10)*10),L=STN.filter(s=>s.n!==n.n);let v;
 if(hum){W.closeup(n.n,.16);v=await open(_`<h2>${n.n}，要搭火车吗？</h2><p>${me?_('这是你的车站，免费搭！'):_('上车后这回合就不再走了，到站直接处理那一格。')}</p><div class="ls">${L.map((s,i)=>{const w=wet(node(s.n)),f=fare(s);return _`<button data-r="s${i}" ${w||p.cash+p.bank<f?'disabled':''}><span>${s.n}<small>${w?_('水灾，火车不停'):sub(node(s.n))}</small></span><b>${w?_('停驶'):f?RM(f):_('免费')}</b></button>`}).join('')}</div>`,[[_('不搭，继续走'),0,'alt']]);if(typeof v!=='string'){W.focus(p.pos);return false}v=L[+v.slice(1)]}
 else{const q=L.filter(s=>!wet(node(s.n)));if(p.cash+p.bank<3000||!q.length||R(100)>22)return false;v=pick(q)}
 const f=fare(v);if(f){take(p,f);if(o){o.cash+=f;fl(n.id,'+'+RM(f),'#c9820c')}}hud();sfx.horn();if(!hum)await say(p,_`搭火车去${v.n}！`,500);$('bar').hidden=true;await W.rail(p.i,n.n,v.n);
 const[t,g]=pick(RIDE);p.pos=node(v.n).id;W.place(p.i,p.pos,p.veh);W.focus(p.pos);await say(p,t,1000);await g(p);hud();return true}
async function bank(p){if(p.ai||W.instant){const t=p.cash+p.bank;p.cash=Math.min(t,1200+R(1500));p.bank=t-p.cash;return}const all=p.cash+p.bank;await new Promise(async r=>{const pr=open(_`<h2>银行</h2><p>存款每月有 3% 利息，也不怕均富卡；现金不会被查税。</p><div class="kv"><span>身上现金</span><b id="bk1"></b><span>银行存款</span><b id="bk2"></b></div><input id="bk" type="range" min="0" max="100" value="${Math.round(p.bank/(all||1)*100)}" aria-label="存款比例" style="width:100%;height:44px;accent-color:#d8336b">`,[[_('确定'),1]]);const f=()=>{p.bank=Math.round(all*$('bk').value/100);p.cash=all-p.bank;$('bk1').textContent=RM(p.cash);$('bk2').textContent=RM(p.bank);hud()};$('bk').oninput=f;$('bk1').textContent=RM(p.cash);$('bk2').textContent=RM(p.bank);await pr;r()})}

// ---- 停下来 ----
async function land(p){const n=N[p.pos],id=n.id;if(S.trap[id]==='mine'){delete S.trap[id];W.setTrap(id);W.burst(id,['#ff5a1f','#ffc93c','#333'],34);sfx.bad();luck(p,-1);if(p.veh){p.veh=0;W.ride(p.i,0)}W.react(p.i,'dizzy');await say(p,_('踩到地雷！车没了，人进医院。'));return send(p,'hosp')}
 await visit(p,n);if(n.n==='槟城机场')await flight(p,n);
 const hd=(S.hid||[]).indexOf(id);if(hd>=0){S.hid.splice(hd,1);await chest(p,_('脚下有东西，挖到宝箱！'))}
 const hum=!p.ai&&!W.instant,cash=p.cash+p.bank,ty=TYPES[p.tp],keep=1500*px()*(ty?ty.k:1);
 if(n.t==='land'||n.t==='ent'){const o=owner(id);
  if(!o){const c=Math.round(price(n)*(S.sale&&n.t==='land'?.5:1)/10)*10;if(p.god&&p.god.k==='da'&&n.t==='land'){await say(p,_`大伯公保佑，${n.n}免费归我！`);return own(p,n)}
   if(cash<c){if(hum)await say(p,_`${n.n}要 ${RM(c)}，钱不够。`,900);return}
   let y;if(hum)y=await open(head(face(p),n.n,_`${sub(n)}，${n.t==='land'?_`${ZONES[n.zn].n}区`:_('交通与景点企业')}`,ch(p).c)+table(n)+_`<p>售价 <b>${RM(c)}</b>，你有 ${RM(cash)}${n.t==='land'?_`，同区已有 ${same(n,p.i)} 块`:''}。</p>`+hint('buy',_('同一区的地越多，每块收得越多。留一点钱付过路费。')),[[_('不买'),0,'alt'],[_`买下 ${RM(c)}`,1]]);else y=cash-c>keep*(n.t==='ent'||same(n,p.i)?.6:1);
   if(y){take(p,c);await own(p,n);W.react(p.i,'joy');await say(p,ch(p).q.buy,800)}return}
  if(o===p){if(n.k==='park'&&S.land[id].l){gain(p,15);luck(p,1);await say(p,_('在自己的公园散步，得 15 点券。'),600)}if(n.t==='ent'){gain(p,20);return say(p,_('巡视自己的企业，得 20 点券。'),700)}const d=S.land[id];if(d.l>=5)return say(p,_`${n.n}已经是地标大楼了。`,700);
   if(p.god&&p.god.k==='fu'){await say(p,_('福神帮忙，免费加盖！'));return build(p,n,1)}
   const c=upCost(n);if(cash<c)return;const y=hum?await open(head(face(p),_`加盖${n.n}`,_`${lvn(n,d.l)} 变 ${lvn(n,d.l+1)}`,ch(p).c)+_`<div class="kv"><span>现在过路费</span><b>${RM(rent(n))}</b><span>加盖后</span><b class="on">${RM(rentAt(n,d.l+1,same(n,p.i),p.i))}</b><span>你有</span><b>${RM(cash)}</b></div>`+hint('up',_('楼越高，过路费涨得越快，最高五层。')),[[_('先不要'),0,'alt'],[_`加盖 ${RM(c)}`,1]]):cash-c>keep*.7;if(y)await build(p,n);return}
  // 付过路费
  if(wet(n))return say(p,_`${n.n}淹水停业，不用付过路费。`);
  if(o.stay&&o.stay.left>0)return say(p,_`${ch(o).n}还在${o.stay.w==='hosp'?_('医院'):o.stay.w==='jam'?_('塞车'):_('扣留所')}，不用付过路费！`);
  let r=rent(n);if(p.god){if(p.god.k==='cai')r=Math.round(r/2);if(p.god.k==='shuai')r*=2}
  if(p.half){p.half=0;r=Math.round(r/2);await say(p,_('吃饱好讲价，过路费减半。'),600)}
  const gi=p.cards.indexOf('grab'),val=worth(n);
  if(gi>=0&&cash-r>=val&&(hum?await open(head(face(p),_`强购${n.n}？`,_`付 ${RM(val)} 给${ch(o).n}，这里就是你的。`,ch(p).c),[[_('不用'),0,'alt'],[_('使用强购卡'),1]]):cash-r-val>keep)){p.cards.splice(gi,1);take(p,val);o.cash+=val;await own(p,n,S.land[id].l);return say(p,_`强购${n.n}，现在是我的了！`)}
  const fi=p.cards.indexOf('free');if(fi>=0&&r>500){p.cards.splice(fi,1);return say(p,_`用免租卡，省下 ${RM(r)}！`)}
  await say(p,_`${n.n}是${ch(o).n}的，过路费 ${RM(r)}。${r>800?ch(p).q.pay:''}`,1000);S.hi=S.hi||{};if(!S.hi.rent||r>S.hi.rent[0])S.hi.rent=[r,p.i,o.i,id];await pay(p,r,o);if(r>800&&o.pos!==p.pos)W.react(o.i,'dance');if(!p.dead){W.react(p.i,r>800?'cry':'shock');if(n.k==='park'&&S.land[id]&&S.land[id].l)luck(p,1);if(r>1500)await say(o,ch(o).q.win,700)}return}
 switch(n.t){
 case'pts':gain(p,n.v);await say(p,_`${n.sea?(n.fer?_('搭渡轮吹海风'):_('过大桥看海景')):_('捡到点券')}，得 ${n.v} 点。`,600);break;
 case'start':await earn(p,1000);await say(p,_('正好停在光大，多领 RM1,000！'),700);break;
 case'toll':await say(p,_`缴过桥费 ${RM(cost(200))}。`,600);await pay(p,cost(200));break;
 case'bank':await bank(p);if(p.ai)await say(p,_('到银行办事。'),500);break;
 case'hosp':await say(p,_('来医院探病，顺便吃碗粥。'),600);break;case'jail':await say(p,_('路过扣留所，快走快走。'),600);break;
 case'temple':if(p.god&&!GODS[p.god.k].good){p.god=null;luck(p,1);await say(p,_('到极乐寺上香，坏神明走了。'))}else if(R(2))await setGod(p,pick(['cai','da','fu']));else{luck(p,1);gain(p,30);await say(p,_('在极乐寺放生池喂乌龟，心情平静，得 30 点券。'))}break;
 case'chance':await event(p,draw(p,CHANCE,.65),'机会');break;case'fate':await event(p,draw(p,FATE,.45),'命运');break;case'news':await news(pick(NEWS));break;
 case'college':await lesson(p);break;case'food':await food(p,n);break;case'mall':await mall(p,n);break;case'school':await school(p);break;case'shop':await shop(p);break;case'lotto':await lotto(p);break;case'night':n.n==='夜市'?await wheel(p):await durian(p);break}}
async function card(p,t,s,c,gd){if(p&&!p.ai&&!W.instant)await open(_`<div style="text-align:center;padding:10px 0"><h2 style="font-size:44px;color:${c}">${t}</h2><span class="lk ${gd?'g':'b'}">${gd?'好运':'坏运'}</span><p style="font-size:19px;font-weight:600">${s}</p></div>`,[[_('好'),1]]);else await say(p,s,1500)}
const isGood=e=>e.m>0||e.pt>0||e.veh>0||e.lv>0||!!e.card||!!e.go||!!(e.god&&GODS[e.god].good);
const draw=(p,deck,base)=>{const good=Math.random()<clamp(base+lk(p)*.1,.1,.9);return pick(deck.filter(e=>isGood(e)===good))};
function luck(p,d){const a=lk(p);p.luck=clamp(a+d,-3,3);d=p.luck-a;if(d&&!W.instant)setTimeout(()=>fl(p.pos,d>0?_`运气 +${d}`:_`运气 ${d}`,d>0?'#c9820c':'#5a5f78'),450);hud()}
async function event(p,e,t){const gd=isGood(e);gd?sfx.coin():sfx.bad();await card(p,t,e.s,t==='机会'?'#c96f00':'#7a35b8',gd);if(!gd)luck(p,1);
 if(e.pt)gain(p,e.pt);if(e.m>0)await earn(p,cost(e.m));if(e.m<0)await pay(p,cost(-e.m));if(p.dead)return;if(e.per)await pay(p,-e.per*lands(p).length);if(e.card)addCard(p,pick(Object.keys(CARDS)));if(e.god)await setGod(p,e.god);if(e.st)return send(p,e.st);
 if(e.veh!==undefined){if(!(e.veh&&p.veh%3))p.veh=e.veh;W.ride(p.i,p.veh)}if(e.go){p.pos=N.findIndex(n=>n.key===e.go);W.place(p.i,p.pos,p.veh);W.focus(p.pos);await W.wait(500);if(e.go==='komtar')await earn(p,2000);else await land(p)}
 if(e.lv){const l=lands(p).filter(n=>n.t==='land'&&(e.lv>0?S.land[n.id].l<5:S.land[n.id].l>0));if(l.length){const n=pick(l);if(e.lv>0)await build(p,n,1);else{S.land[n.id].l--;await W.setLand(n.id,S.land[n.id].l,ch(p).c,1)}}}hud()}
const mv=(i,f)=>{const s=S.stk[i];s.p=clamp(Math.round(s.p*(1+f)*100)/100,2,400)};
// ---- 物价 ----
const shift=(z,d)=>{S.zi[z]=clamp(S.zi[z]*(1+d),.5,6)}, tag=()=>{ZK.forEach(z=>S.zh[z].push(S.zi[z]));S.ch.push(S.cpi);for(const a of[S.ch,...Object.values(S.zh)])if(a.length>13)a.shift();if(!W.instant)W.relabel()};
const zn=z=>z==='ent'?'交通与景点企业':ZONES[z].n;
async function inflate(){const a=S.cpi;S.cpi=clamp(S.cpi*(1+.02+Math.random()*.05),.8,4);const hot=pick(ZK),cold=pick(ZK.filter(z=>z!==hot)),b={...S.zi};
 for(const z of ZK){const lv=N.reduce((s,n)=>s+(n.zn===z&&S.land[n.id]?S.land[n.id].l:0),0);shift(z,.02+Math.random()*.07+Math.min(.05,lv*.004)+(z===hot?.1:0)-(z===cold?.08:0))}tag();
 const g=z=>Math.round((S.zi[z]/b[z]-1)*100),o=[...ZK].sort((x,y)=>g(y)-g(x)),l=o[o.length-1],sg=v=>(v>=0?'+':'')+v+'%';
 await say(null,_`本月物价 ${sg(Math.round((S.cpi/a-1)*100))}。地价涨最多：${zn(o[0])} ${sg(g(o[0]))}，最弱：${zn(l)} ${sg(g(l))}。`,1700)}
async function prices(){const it=[['炒粿条',cost(9)],['亚参叻沙',cost(8)],['扁担饭',cost(14)],['过桥费',cost(200)],['幸运号码',cost(200)],['光大薪水',cost(2000)]],base=[9,8,14,200,200,2000];
 await open(_`<h2>物价行情</h2><p>每月初调整一次。涨跌都是和开局比较。</p><div class="ls"><div><span>物价指数<small>食物、过桥费、薪水、加盖费</small></span>${spark(S.ch)}${up(S.cpi)}</div></div><h3>各区地价</h3><p>盖的楼越多，那一区涨得越快。</p><div class="ls">${ZK.map(z=>_`<div><i class="dot" style="--c:${z==='ent'?'#2b3d8f':ZONES[z].c}"></i><span>${zn(z)}</span>${spark(S.zh[z])}${up(S.zi[z])}</div>`).join('')}</div><h3>日常价钱</h3><div class="kv">${it.map(([k,v],i)=>_`<span>${k}</span><b>${RM(v)}${v!==base[i]?_` <small style="color:var(--soft);font-weight:400">开局 ${RM(base[i])}</small>`:''}</b>`).join('')}</div>`,back)}
async function news(e){await say(null,_`槟城快讯：${e.s}`,1900);if(e.per)for(const p of alive())p.cash+=e.per*lands(p).length;if(e.stk)mv(...e.stk);if(e.cpi)S.cpi=clamp(S.cpi*(1+e.cpi),.8,4);if(e.z)shift(e.z,e.zv);if(e.cpi||e.z)tag();if(e.all)S.stk.forEach((u_,i)=>mv(i,e.all+Math.random()*.04-.02));if(e.each)alive().forEach(p=>p.cash+=e.each);if(e.btax)alive().forEach(p=>p.bank=Math.round(p.bank*(1-e.btax)));if(e.rob){const a=alive().sort((x,y)=>total(y)-total(x)),z=a[a.length-1];const v=Math.min(e.rob,a[0].cash+a[0].bank);take(a[0],v);z.cash+=v}hud()}
async function shop(p){if(p.ai||W.instant){if(!p.veh&&p.pts>=80&&R(3)){p.pts-=80;p.veh=1}else if(p.veh!==2&&p.pts>=cpt(200)){p.pts-=cpt(180);p.veh=2}W.ride(p.i,p.veh);for(let i=0;i<3;i++){const k=pick(Object.keys(CARDS));if(p.pts>=cpt(CARDS[k].p)&&p.cards.length<8){p.pts-=cpt(CARDS[k].p);p.cards.push(k)}}return say(p,_('到卡片行买了点好东西。'),700)}
 const ks=Object.keys(CARDS).sort(()=>Math.random()-.5).slice(0,7);for(;;){const v=await open(_`<h2>卡片行</h2><p>你有 <b>${p.pts}</b> 点券，卡片 ${p.cards.length}/8 张。</p><div class="ls">${SHOPV.map(i=>i!==p.veh?_`<button data-r="v${i}" ${p.pts<cpt(VEH[i].p)?'disabled':''}><img src="${pic.veh[i]}" alt=""><span>${VEH[i].n}<small>${VEH[i].f}</small></span><b>${cpt(VEH[i].p)} 点</b></button>`:'').join('')}${ks.map(k=>_`<button data-r="${k}" ${p.pts<cpt(CARDS[k].p)||p.cards.length>7?'disabled':''}><span>${CARDS[k].n}<small>${CARDS[k].d}</small></span><b>${cpt(CARDS[k].p)} 点</b></button>`).join('')}</div>`,[[_('离开'),0,'alt']]);if(!v)return;const y=sheet.scrollTop;if(v[0]==='v'&&v.length===2){p.veh=+v[1];p.pts-=cpt(VEH[p.veh].p);p.nd=0;W.ride(p.i,p.veh)}else{p.pts-=cpt(CARDS[v].p);p.cards.push(v);ks.splice(ks.indexOf(v),1)}sfx.coin();hud();requestAnimationFrame(()=>sheet.scrollTop=y)}}
// ---- 美食站 ----
const FK='binwei-food';let eaten=[];try{eaten=(JSON.parse(localStorage.getItem(FK))||[]).filter(k=>FOOD[k])}catch(e){}
async function food(p,n){const hum=!p.ai&&!W.instant;let k;
 if(hum)k=await open(_`<h2>美食站，想吃什么？</h2><p>每次选一道，第一次吃到的菜再得 10 点券。</p><div class="ls fd">${n.m.map(k=>_`<button data-r="${k}"><img src="${pic.food[k]}" alt=""><span>${FOOD[k].n}<small>${EAT[FOOD[k].e]}</small></span><b>RM${cost(FOOD[k].p)}${eaten.includes(k)?'':_('<small class="up">新</small>')}</b></button>`).join('')}</div>`,[[_('不饿'),0,'alt']]);
 else k=pick(n.m);if(typeof k!=='string'||p.cash+p.bank<cost(FOOD[k].p))return;
 const f=FOOD[k],nw=hum&&!eaten.includes(k);take(p,cost(f.p));sfx.build();if(nw){eaten.push(k);try{localStorage.setItem(FK,JSON.stringify(eaten))}catch(e){}}
 if(hum)await open(_`<div style="text-align:center"><img src="${pic.food[k]}" alt="" style="width:190px;height:190px"><h2>${f.n}</h2><p>${f.d}</p><p><b class="up">${EAT[f.e]}</b></p>${nw?_('<p>第一次吃，再得 10 点券。</p>'):''}</div>`,[[_('好吃！'),1]]);
 const pt=(nw?10:0)+(f.e==='pts'?25:f.e==='clean'?10:0);if(pt)gain(p,pt);if(f.e==='luck')luck(p,1);if(f.e==='step')p.boost=1;if(f.e==='half')p.half=1;if(f.e==='clean'&&p.god&&!GODS[p.god.k].good)p.god=null;hud();
 await say(p,_`吃了${f.n}，${EAT[f.e]}。`,700)}
async function foods(){const A=Object.keys(FOOD);for(;;){const k=await open(_`<h2>美食图鉴</h2><p>已尝过 ${eaten.length}/${A.length}。到美食站品尝，每道菜有不同好处。</p><div class="fg">${A.map(k=>`<button data-r="${k}" class="${eaten.includes(k)?'':'no'}"><img src="${pic.food[k]}" alt=""><span>${tr(FOOD[k].n)}</span></button>`).join('')}</div>`,back);if(typeof k!=='string')return;const f=FOOD[k];if(!await open(_`<div style="text-align:center"><img src="${pic.food[k]}" alt="" style="width:190px;height:190px"><h2>${f.n}</h2><p>${f.d}</p><p>RM${S?cost(f.p):f.p}，${EAT[f.e]}</p></div>`,[[_('关闭'),0,'alt'],[_('回菜单'),1]]))return}}
// ---- 广场：消费 ----
async function mall(p,n){const hum=!p.ai&&!W.instant,sale=holsOn(S.day).length>0,pr=k=>Math.max(5,Math.round(cost(BUY[k].p)*(sale?.5:1)/5)*5),ks=Object.keys(BUY).sort(()=>Math.random()-.5).slice(0,5).sort((a,b)=>BUY[a].p-BUY[b].p),park=cost(10),rich=p.cash+p.bank;let k;
 if(hum)k=await open(_`<h2>${n.n}，要买什么？</h2><p>来到广场就要消费，每样都有好处。</p>${sale?_('<div class="al"><b>节日大减价，全场五折！</b></div>'):''}<div class="ls">${ks.map(k=>_`<button data-r="${k}" ${rich<pr(k)?'disabled':''}><span>${BUY[k].n}<small>${BUY[k].d}</small></span><b>${RM(pr(k))}</b></button>`).join('')}</div>`,[[_`只逛不买，停车费 ${RM(park)}`,0,'alt']]);
 else k=pick(ks.filter(k=>pr(k)<rich*.08));
 if(typeof k!=='string'){await say(p,_`${n.n}好好逛，什么都没买。`,600);return pay(p,park)}
 const b=BUY[k];take(p,pr(k));sfx.coin();fl(p.pos,'-'+RM(pr(k)),'#c4203c');W.burst(p.pos,['#c2185b','#ffc93c','#fff'],18);
 if(b.fx==='luck')luck(p,1);if(b.fx==='step')p.boost=1;if(b.fx==='pts')gain(p,b.v);if(b.fx==='half')p.half=1;if(b.fx==='umb')p.umb=6;if(b.fx==='card')addCard(p,pick(Object.keys(CARDS)));if(b.fx==='toy')gain(p,Math.random()<.4+lk(p)*.1?60:5);if(b.fx==='clean'){if(p.god&&!GODS[p.god.k].good)p.god=null;luck(p,1)}if(b.fx==='phone'){gain(p,40);for(let i=0;i<2;i++)addCard(p,pick(Object.keys(CARDS)))}
 hud();await say(p,_`逛${n.n}，买了${b.n}。${b.d}！`,900)}
// ---- 明德正校 ----
async function school(p){const f=cost(500);let v;if(!p.ai&&!W.instant)v=await open(_`<h2>明德正校</h2><p>明德新民，止于至善。你想做什么？</p><div class="ls"><button data-r="a"><span>参观校园<small>看学生表演，得 15 点券</small></span><b>选这个</b></button><button data-r="b" ${p.cash+p.bank<f?'disabled':''}><span>捐款支持学校<small>运气升两级，再得一张卡片</small></span><b>${RM(f)}</b></button></div>`);else v=p.cash+p.bank>f*10&&R(2)?'b':'a';
 if(v==='b'){take(p,f);luck(p,2);addCard(p,pick(Object.keys(CARDS)));sfx.win();W.burst(p.pos,['#1c7c54','#ffc93c','#fff'],36);hud();return say(p,_('捐款给明德正校，全校师生鼓掌！'),900)}gain(p,15);hud();return say(p,_('参观明德正校，看了学生的精彩表演。'),900)}
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');let bankK=null;try{bankK=localStorage.getItem('binwei-quiz')}catch(e){}if(PARAM.get('quiz')==='cpp')bankK='cpp';const bankQ=()=>bankK==='cpp'?CPP:QUIZ;
async function lesson(p){let ok=R(100)<60;if(!p.ai&&!W.instant){S.qz=S.qz&&S.qz.length?S.qz:bankQ().map((u_,i)=>i).sort(()=>Math.random()-.5);const q0=bankQ()[S.qz.pop()],q=[esc(tr(q0[0])),q0[1].map(x=>esc(tr(x))),esc(tr(q0[2]))],o=[0,1,2,3].sort(()=>Math.random()-.5);const v=await open(_`<h2>ViTrox College 小考</h2><p style="font-size:18px;font-weight:600">${q[0]}</p><div class="ls">${o.map(i=>_`<button data-r="${i}"><span>${q[1][i]}</span></button>`).join('')}</div>`);ok=v==='0';ok?sfx.win():sfx.bad();await open(_`<h2>${ok?_('答对了！'):_('差一点')}</h2><p>答案是：<b>${q[1][0]}</b></p><p>${q[2]}</p><p>${ok?_('得 50 点券和一张卡片。'):_('认真上课也有 10 点券。')}</p>`,[[_('继续'),1]])}
 gain(p,ok?50:10);if(ok)luck(p,1);if(ok)addCard(p,pick(Object.keys(CARDS)));hud();await say(p,ok?_('在 ViTrox College 学到新技能！'):_('下次再来 ViTrox College 上课。'),700)}
async function lotto(p){const used=S.pl.flatMap(q=>q.lot);const fr=[...Array(18)].map((u_,i)=>i+1).filter(i=>!used.includes(i));if(!fr.length||p.cash+p.bank<cost(200))return;let v;if(p.ai||W.instant)v=pick(fr);else v=+await open(_`<h2>幸运号码</h2><p>奖池 <b>${RM(S.pot)}</b>，月底开奖。一张 ${RM(cost(200))}。</p><div class="num">${[...Array(18)].map((u_,i)=>_`<button data-r="${i+1}" ${fr.includes(i+1)?'':'disabled'}>${i+1}</button>`).join('')}</div>`,[[_('不买'),0,'alt']]);if(!v)return;take(p,cost(200));S.pot+=cost(200);p.lot.push(v);hud();await say(p,_`选了幸运号码 ${v}。`,600)}
const PRZ=[['RM300','#d8336b',p=>earn(p,300)],['20 点','#0f7f80',p=>gain(p,20)],['RM1000','#e8a10c',p=>earn(p,1000)],['再来过','#8a7a70',()=>0],['卡片','#1a8fd1',p=>addCard(p,pick(Object.keys(CARDS)))],['60 点','#5aa02c',p=>gain(p,60)],['神明','#8b45c9',p=>setGod(p,pick(Object.keys(GODS)))],['RM600','#e8569a',p=>earn(p,600)]];
async function wheel(p){let k=R(8);if(!p.ai&&!W.instant){await new Promise(async r=>{const pr=open(_`<h2>夜市转盘</h2><p>老板说，每个人都有奖。</p><canvas id="wh" width="640" height="560" style="max-width:360px;margin:auto"></canvas><div class="bt"><button class="btn" id="whb">转！</button></div>`),c=$('wh'),g=c.getContext('2d');let a=0;const draw=()=>{g.clearRect(0,0,640,560);PRZ.forEach((q,i)=>{const s=a+i*Math.PI/4;g.fillStyle=q[1];g.beginPath();g.moveTo(320,290);g.arc(320,290,250,s,s+Math.PI/4);g.fill();g.save();g.translate(320,290);g.rotate(s+Math.PI/8);g.fillStyle='#fff';g.font='700 38px sans-serif';g.textAlign='right';g.textBaseline='middle';g.fillText(tr(q[0]),234,0);g.restore()});g.strokeStyle='#ffc93c';g.lineWidth=14;g.beginPath();g.arc(320,290,250,0,7);g.stroke();g.fillStyle='#fffaf0';g.beginPath();g.arc(320,290,44,0,7);g.fill();g.fillStyle='#c4203c';g.beginPath();g.moveTo(286,8);g.lineTo(354,8);g.lineTo(320,78);g.fill()};draw();
   $('whb').onclick=async()=>{const b=$('whb');b.disabled=true;const end=-Math.PI/2-(k+.5)*Math.PI/4+Math.PI*12,t0=performance.now();sfx.dice();await new Promise(q=>{(function f(){const t=Math.min(1,(performance.now()-t0)/2800);a=end*(1-Math.pow(1-t,3));draw();t<1?requestAnimationFrame(f):q()})()});await new Promise(q=>setTimeout(q,500));sheet.done(1)};await pr;r()})}
 await say(p,_`夜市转盘转到：${PRZ[k][0]}。`,700);await PRZ[k][2](p);hud()}
async function durian(p){let sc=R(9)*10;if(!p.ai&&!W.instant){sc=0;await open(head(pic.full[p.ch],_('接榴梿'),_('左右拖动篮子，15 秒内接越多越好。金榴梿 30 分，椰子扣 15 分。'),ch(p).c),[[_('开始'),1]]);
  await new Promise(async r=>{const pr=open('<canvas id="dg" width="640" height="820"></canvas>'),c=$('dg'),g=c.getContext('2d'),im=new Image();im.src=pic.full[p.ch];let x=320,it=[],t0=performance.now(),last=t0,nx=0;c.onpointerdown=c.onpointermove=e=>{const q=c.getBoundingClientRect();x=clamp((e.clientX-q.left)/q.width*640,50,590)};
   (function f(now){const T=(now-t0)/1000,dt=Math.min(.05,(now-last)/1000);last=now;if(now>nx){nx=now+Math.max(230,560-T*20);const k=Math.random();it.push({x:50+R(540),y:-30,v:300+T*22+R(120),k:k<.1?2:k<.32?1:0,r:Math.random()*6})}
    const s=g.createLinearGradient(0,0,0,820);s.addColorStop(0,'#9adbe8');s.addColorStop(1,'#e2f3c4');g.fillStyle=s;g.fillRect(0,0,640,820);g.fillStyle='#4c9a3a';for(let i=0;i<9;i++){g.beginPath();g.arc(i*82,0,70,0,7);g.fill()}g.fillStyle='#8a5a34';g.fillRect(0,790,640,30);
    for(const o of it){o.y+=o.v*dt;if(!o.d&&o.y>690&&o.y<750&&Math.abs(o.x-x)<66){o.d=1;sc=Math.max(0,sc+[10,-15,30][o.k]);o.k===1?sfx.bad():sfx.coin()}if(o.d)continue;g.save();g.translate(o.x,o.y);g.rotate(o.r);if(o.k===1){g.fillStyle='#6b4226';g.beginPath();g.arc(0,0,27,0,7);g.fill();g.fillStyle='#2f1a0e';for(const[a,b]of[[-8,-6],[8,-6],[0,8]]){g.beginPath();g.arc(a,b,4,0,7);g.fill()}}else{g.fillStyle=o.k?'#ffc21a':'#8fae2e';g.beginPath();for(let i=0;i<28;i++){const a=i*Math.PI/14,q=i%2?26:38;g.lineTo(Math.cos(a)*q,Math.sin(a)*q*.9)}g.fill();g.fillStyle=o.k?'#fff0a0':'#b9cc4a';g.beginPath();g.arc(-7,-7,11,0,7);g.fill()}g.restore()}it=it.filter(o=>!o.d&&o.y<860);
    if(im.complete)g.drawImage(im,x-65,690,130,130);g.fillStyle='#b9763a';g.beginPath();g.moveTo(x-62,700);g.lineTo(x+62,700);g.lineTo(x+46,748);g.lineTo(x-46,748);g.fill();g.fillStyle='#e0a35c';g.fillRect(x-68,692,136,14);g.fillStyle='#33211c';g.font='700 40px sans-serif';g.fillText(_`${sc} 分`,20,130);g.textAlign='right';g.fillText(_`${Math.max(0,Math.ceil(15-T))} 秒`,620,130);g.textAlign='left';T<15?requestAnimationFrame(f):sheet.done(1)})(t0);await pr;r()})}
 const v=Math.min(120,Math.round(sc/3));gain(p,v);await earn(p,Math.min(1500,sc*5));await say(p,_`接榴梿 ${sc} 分，得 ${v} 点券和 ${RM(Math.min(1500,sc*5))}。`,900)}

// ---- 卡片 ----
const ahead=(id,k)=>{const o=[];let f=[id];for(let i=0;i<k;i++){f=[...new Set(f.flatMap(j=>N[j].next))];o.push(...f)}return[...new Set(o)].filter(i=>!S.trap[i]&&i!==id)};
async function target(p,f=()=>1){const a=alive().filter(q=>q!==p&&f(q));if(!a.length)return null;if(p.ai||W.instant)return a.sort((x,y)=>total(y)-total(x))[0];const v=await open(_`<h2>选一个对手</h2><div class="ls">${a.map(q=>_`<button data-r="${q.i}"><img src="${face(q)}" alt=""><span>${ch(q).n}<small>总资产 ${RM(total(q))}</small></span></button>`).join('')}</div>`,[[_('取消'),0,'alt']]);return typeof v==='string'?S.pl[+v]:null}
async function where(t,ids,f){const v=await open(_`<h2>${t}</h2><div class="ls">${ids.map(i=>_`<button data-r="${i}"><i class="dot" style="--c:${N[i].zn?ZONES[N[i].zn].c:'#7a6358'}"></i><span>${N[i].n}<small>${f(i)}</small></span></button>`).join('')}</div>`,[[_('取消'),0,'alt']]);return typeof v==='string'?+v:-1}
async function use(p,k){ // 返回 true=用掉，数字=遥控步数
 const hum=!p.ai&&!W.instant;let q,id;switch(k){
 case'dice':if(p.slow)return false;{const v=hum?+await open(_`<h2>要走几步？</h2><div class="num">${[1,2,3,4,5,6].map(i=>_`<button data-r="${i}">${i}</button>`).join('')}</div>`,[[_('取消'),0,'alt']]):aiStep(p);return v||false}
 case'block':case'mine':{const a=ahead(p.pos,6).filter(i=>i!==HOSP&&i!==JAIL);id=hum?await where(_`${CARDS[k].n}放在哪里？`,a,i=>sub(N[i])):pick(a);if(!(id>=0))return false;S.trap[id]=k;W.setTrap(id,k);if(hum){W.focus(id);await W.wait(600);W.focus(p.pos)}break}
 case'build':{const a=lands(p).filter(n=>n.t==='land'&&S.land[n.id].l<5).map(n=>n.id).sort((a,b)=>N[b].p-N[a].p);if(!a.length){if(hum)await say(p,_('没有可以加盖的地。'));return false}id=hum?await where(_('加盖哪一块？'),a,i=>lvn(N[i],S.land[i].l)):a[0];if(id<0)return false;W.focus(id);await W.wait(400);await build(p,N[id],1);break}
 case'wreck':{const a=N.filter(n=>n.t==='land'&&S.land[n.id]&&S.land[n.id].o!==p.i&&S.land[n.id].l>0).map(n=>n.id).sort((a,b)=>rent(N[b])-rent(N[a])).slice(0,10);if(!a.length){if(hum)await say(p,_('对手还没有盖房子。'));return false}id=hum?await where(_('拆哪一块？'),a,i=>_`${ch(owner(i)).n}，${lvn(N[i],S.land[i].l)}`):a[0];if(id<0)return false;W.focus(id);await W.wait(400);W.burst(id,['#8a5a34','#c8552d','#ddd'],36);sfx.bad();S.land[id].l=Math.max(0,S.land[id].l-2);await W.setLand(id,S.land[id].l,ch(owner(id)).c,1);await W.wait(400);break}
 case'jam':q=await target(p,q=>!q.stay&&q.veh%3);if(!q)return false;q.stay={w:'jam',left:q.veh===1?1:2};W.focus(q.pos);sfx.bad();await say(q,_('大塞车，动不了啦！'));break;
 case'slow':q=await target(p,q=>!q.slow);if(!q)return false;q.slow=3;await say(q,_('怎么突然走得像乌龟？'));break;
 case'equal':{const a=alive(),m=Math.round(a.reduce((s,x)=>s+x.cash,0)/a.length);a.forEach(x=>x.cash=m);await say(p,_`均富！每人现金变成 ${RM(m)}。`);break}
 case'tax':q=await target(p);if(!q)return false;{const v=Math.round(q.bank*.2);q.bank-=v;await say(q,_`被查税，缴了 ${RM(v)}。`)}break;
 case'steal':q=await target(p,q=>q.cards.length);if(!q){if(hum)await say(p,_('对手都没有卡片。'));return false}{const c=q.cards.splice(R(q.cards.length),1)[0];p.cards.push(c);await say(p,_`从${ch(q).n}那里拿到${CARDS[c].n}。`)}break;
 case'god':await setGod(p,pick(['cai','da','fu']));break;
 case'send':if(!p.god){if(hum)await say(p,_('身上没有神明。'));return false}q=await target(p);if(!q)return false;{const g=p.god.k;p.god=null;await setGod(q,g)}break;
 case'red':case'black':{const s=k==='red'?1:-1;let i;if(hum){const v=await open(_`<h2>${CARDS[k].n}用在哪只股？</h2><div class="ls">${STOCKS.map((t,i)=>_`<button data-r="${i}"><span>${t}<small>你持有 ${p.st[i]} 股</small></span><b>${S.stk[i].p.toFixed(2)}</b></button>`).join('')}</div>`,[[_('取消'),0,'alt']]);if(typeof v!=='string')return false;i=+v}else i=s>0?p.st.indexOf(Math.max(...p.st)):R(8);mv(i,s*.25);await say(p,_`${STOCKS[i]}${s>0?_('大涨'):_('大跌')} 25%！`);break}
 default:if(hum)await say(p,k==='grab'?_('走到对手地上时会问你要不要用。'):_('付过路费时会自动使用。'));return false}
 hud();return true}
async function cards(){const p=P();const v=await open(_`<h2>我的卡片</h2><p>点券 ${p.pts}，到卡片行可以买。</p><div class="ls">${p.cards.map((k,i)=>_`<button data-r="${i}"><span>${CARDS[k].n}<small>${CARDS[k].d}</small></span><b>使用</b></button>`).join('')||_('<div><span>还没有卡片</span></div>')}</div>`,back);if(typeof v!=='string')return;const k=p.cards[+v],r=await use(p,k);if(r!==false)p.cards.splice(p.cards.indexOf(k),1);hud();return typeof r==='number'?r:0}
function aiStep(p){let b=1,bs=-1e9,id=p.pos;for(let i=1;i<7;i++){id=N[id].next[0];const n=N[id],o=owner(id);let s=n.t==='land'||n.t==='ent'?(o?(o===p?n.p*.5:-rent(n)):n.p):['temple','shop'].includes(n.t)?400:0;if(S.trap[id])s=-3000;if(s>bs){bs=s;b=i}}return b}
async function aiPre(p){let st=0;for(const k of[...p.cards]){if(['free','grab'].includes(k)||R(100)>(TYPES[p.tp]?TYPES[p.tp].card:38))continue;if(k==='equal'&&p.cash>total(p)/3)continue;if(k==='send'&&(!p.god||GODS[p.god.k].good))continue;if(k==='god'&&p.god&&GODS[p.god.k].good)continue;if(k==='red'&&!stockV(p))continue;if(['tax'].includes(k)&&!alive().some(q=>q!==p&&q.bank>3000))continue;
  if(k!=='equal')await say(p,_`使用${CARDS[k].n}！`,600);const r=await use(p,k);if(r!==false){p.cards.splice(p.cards.indexOf(k),1);if(typeof r==='number')st=r}W.focus(p.pos);break}
 const sp=p.cash+p.bank-4000*px();if(sp>1500&&R(100)<(TYPES[p.tp]?TYPES[p.tp].stk:33)){const i=R(8);trade(p,i,Math.floor(sp*.3/S.stk[i].p/100)*100)}else if(R(6)===0){const i=p.st.findIndex((q,j)=>q&&S.stk[j].p>S.stk[j].h[Math.max(0,S.stk[j].h.length-6)]*1.15);if(i>=0)trade(p,i,-999999)}return st}

// ---- 回合 ----
const btn=(id,f)=>$(id).onclick=async()=>{if(!act||busy)return;busy=true;sfx.tap();const r=await f();busy=false;if(act&&r>0){const a=act;act=null;a(-r)}else hud()};
btn('b-card',cards);btn('b-stock',stocks);btn('b-rich',()=>rich());btn('b-menu',menu);btn('cpi',prices);btn('date',()=>cal());btn('wx',()=>cal());
$('roll').onclick=()=>{if(act&&!busy){const a=act;act=null;a(P().nd||1)}};
async function turn(p){S.ph=p.i;W.setSpeed(spd*(S.quick&&p.ai?2:1));if(p.cab)p.cab--;W.focus(p.pos);hud();save();
 const nh=S.pl.filter(q=>!q.ai&&!q.dead).length;if(!p.ai&&nh>1&&!W.instant)await open(head(face(p),_`轮到${ch(p).n}`,_('把手机交给这位玩家。'),ch(p).c),[[_('准备好了'),1]]);
 if(p.god){if(p.god.k==='cai')await earn(p,300);if(p.god.k==='qiong')await pay(p,250);if(p.dead)return}
 if(!p.ai&&!W.instant){const w=fresh();if(w.length)await say(null,_`衣橱有新服装：${w.map(k=>tr(WEAR[k].n)).join(LANG==='zh'?'、':', ')}`,1200)}
 if(p.stay){p.stay.left--;const w=p.stay.w;await say(p,w==='hosp'?_('还在医院休息。'):w==='jam'?_('塞在路上，动不了。'):_('还在扣留所喝茶。'),700);if(p.stay.left<=0)p.stay=null;return wane(p)}
 let k;if(p.ai||W.instant){await W.wait(350);k=aiCab(p)||-(await aiPre(p))||VEH[p.veh].d}else k=await new Promise(r=>{act=r;hud();if(!seenTip('coach'))coach()});
 act=null;hud();if(typeof k==='object')return cab(p,k);if(p.veh%3===0)gain(p,5);let n;if(p.slow){n=1;p.slow--}else if(k<0)n=-k;else{const d=[...Array(k)].map(()=>1+R(6));sfx.dice();if(!W.instant)await W.dice(d,N[p.pos].x,N[p.pos].z);n=d.reduce((a,b)=>a+b);const ws=p.umb||p.veh===2?0:-WX[S.wx].step;if(ws&&n>1){const q=Math.min(ws,n-1);n-=q;await say(p,_`${WX[S.wx].n}，少走 ${q} 步。`,450)}if(p.boost){p.boost=0;n+=3;await say(p,_('吃饱有力气，多走 3 步！'),500)}
  if(p.veh===3){const x=p.ai||W.instant?R(4):+await open(_`<h2>掷到 ${n} 步，要多踩几步？</h2><div class="num">${[0,1,2,3].map(i=>_`<button data-r="${i}">+${i}</button>`).join('')}</div>`);n+=x}}
 fl(p.pos,_`走 ${n} 步`,ch(p).c);await walk(p,n);await land(p);if(!p.dead)await meet(p);if(!p.dead)wane(p)}
function wane(p){if(p.god&&--p.god.left<=0)p.god=null;hud()}
// ---- 日期 ----
const DIM=(y,m)=>new Date(y,m+1,0).getDate(), dates=k=>{const y=2027+Math.floor(k/72),m=Math.floor(k/MONTH)%12,r=k%MONTH;return[new Date(y,m,r*5+1),new Date(y,m,r===5?DIM(y,m):r*5+5)]};
const fmt=d=>d.toLocaleDateString({zh:'zh-CN',ms:'ms-MY',en:'en-GB'}[LANG],{year:'numeric',month:LANG==='zh'?'long':'short',day:'numeric',weekday:'short'});
const holDate=(h,y)=>{const s=typeof h.d==='string'?h.d:h.d[y]||h.d[2028],[m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const holsOn=k=>{const[a,b]=dates(k);return HOL.filter(h=>{const d=holDate(h,a.getFullYear());return d>=a&&d<=b})};
const nextHol=()=>{for(let i=0;i<80;i++){const h=holsOn(S.day+i);if(h.length)return[h[0],i]}return[HOL[0],0]};
const left=n=>_`剩 ${n} 回合`;
const ic=(d,x='')=>`<svg class="i" viewBox="0 0 26 26" ${x}>${d}</svg>`, CL='<path d="M7 18a4 4 0 010-8 6 6 0 0111-1.500a4.500 4.500 0 011 9.500z" fill="#dfe8ec"/>';
const ICON={sun:ic('<circle cx="13" cy="13" r="5" fill="#ffc93c"/><path d="M13 2v3M13 21v3M2 13h3M21 13h3M5 5l2 2M19 19l2 2M5 21l2-2M19 7l2-2"/>','style="color:#d98a00"'),hot:ic('<circle cx="13" cy="13" r="6" fill="#ff7a2f"/><path d="M13 1v4M13 21v4M1 13h4M21 13h4M4 4l3 3M19 19l3 3M4 22l3-3M19 7l3-3"/>','style="color:#d1330c"'),cloud:ic(CL),rain:ic(CL+'<path d="M8 21l-1 3M13 21l-1 3M18 21l-1 3" stroke="#1a8fd1"/>'),storm:ic(CL+'<path d="M14 13l-4 6h4l-2 6" stroke="#e8a10c" fill="none"/>'),haze:ic('<path d="M3 8h14M7 13h16M3 18h13M19 18h4M20 8h3" stroke="#9a8450"/>')};
async function cal(){let off=0;const cur=dates(S.day);for(;;){const f=new Date(cur[0].getFullYear(),cur[0].getMonth()+off,1),y=f.getFullYear(),m=f.getMonth(),p=P(),fee=cost(S.warn?1500:600);
  const wd=[...Array(7)].map((q,i)=>new Date(2027,7,1+i).toLocaleDateString({zh:'zh-CN',ms:'ms-MY',en:'en-GB'}[LANG],{weekday:LANG==='zh'?'narrow':'short'})),hs=HOL.map(h=>[h,holDate(h,y)]).filter(q=>q[1].getMonth()===m);
  const cells=[...Array(f.getDay())].map(()=>'<span></span>').join('')+[...Array(DIM(y,m))].map((q,i)=>{const d=new Date(y,m,i+1),h=hs.find(q=>q[1].getDate()===i+1);return`<span class="${d>=cur[0]&&d<=cur[1]?'now ':''}${h?'hol':''}">${i+1}</span>`}).join('');
  const up=[];for(let i=0;i<72&&up.length<4;i++)for(const h of holsOn(S.day+i))up.push([h,i]);
  const w=(t,k)=>_`<div>${ICON[k]}<span><b>${t}：${WX[k].n}</b><small>${WX[k].d}</small></span></div>`;
  const v=await open(_`<h2>日历与天气</h2>${S.warn?_`<div class="al"><b>天灾警报</b><span>${zn(S.warn.z)}可能有${DIS[S.warn.k].n}</span></div>`:''}<div class="ls">${w(_('现在'),S.wx)}${w(_('下回合'),S.wxn)}</div>
<div class="cm"><button class="sm w" data-r="-">${_('上个月')}</button><b>${f.toLocaleDateString({zh:'zh-CN',ms:'ms-MY',en:'en-GB'}[LANG],{year:'numeric',month:'long'})}</b><button class="sm w" data-r="+">${_('下个月')}</button></div><div class="cg">${wd.map(q=>`<i>${q}</i>`).join('')}${cells}</div>
${hs.map(([h,d])=>_`<p><b class="up">${String(d.getDate())}</b> ${h.n}：${h.g}</p>`).join('')}
<h3>接下来的节日</h3><div class="ls">${up.map(([h,i])=>_`<div><img src="${pic.fest[h.i]}" alt=""><span>${h.n}<small>${h.g}</small></span><b>${i?left2(i):_('现在')}</b></div>`).join('')}</div>
<h3>天灾保险</h3><p>房屋被天灾损坏时，赔偿加盖费的 1.2 倍。</p>${p.ins?_`<p><b>还有 ${p.ins} 回合有效</b></p>`:`<button class="sm" data-r="i" style="width:100%" ${p.cash+p.bank<fee?'disabled':''}>${_`买 12 回合 ${RM(fee)}`}</button>`}`,back);
  if(typeof v!=='string')return;if(v==='-')off=Math.max(-12,off-1);if(v==='+')off=Math.min(24,off+1);if(v==='i'){take(p,fee);p.ins=12;sfx.coin();hud()}}}
const left2=n=>_`${n} 回合后`;
// ---- 节日 ----
async function festival(h){const hum=!W.instant&&S.pl.some(p=>!p.ai&&!p.dead);
 if(!W.instant){sfx.win();for(let i=0;i<7;i++)setTimeout(()=>W.burst(R(N.length),['#ffc93c','#d8336b','#1a8fd1','#5aa02c','#fff'],26),i*160);W.burst(P().pos,['#ffc93c','#d8336b','#fff'],40)}
 if(hum){S.log.unshift(tr(h.n)+(LANG==='zh'?'：':': ')+tr(h.g));await open(_`<div style="text-align:center"><img src="${pic.fest[h.i]}" alt="" style="width:170px;height:170px"><h2>${h.n}</h2><p>${fmt(holDate(h,dates(S.day)[0].getFullYear()))}</p><p>${h.s}</p><p><b class="up">${h.g}</b></p></div>`,[[_('太好了！'),1]])}
 for(const p of alive()){if(h.pts)p.pts+=h.pts;if(h.cash)p.cash+=h.cash;if(h.card)addCard(p,pick(Object.keys(CARDS)));if(h.luck)luck(p,1);if(h.clear&&p.god&&!GODS[p.god.k].good)p.god=null;if(h.boost)p.boost=1;if(h.zone)p.cash+=400*lands(p).filter(n=>n.zn==='gt').length}
 if(h.stk)mv(4,.25);if(h.ghost){S.gods=S.gods.map(g=>({...g,k:pick(['shuai','qiong'])}));W.setGods(S.gods)}hud()}
// ---- 宝箱、突发事件、猜拳、彩蛋 ----
const godN=()=>S.rule==='gods'?6:3, landHum=()=>!W.instant&&S.pl.some(p=>!p.ai&&!p.dead);
async function chest(p,t){p.bx=(p.bx||0)+1;if(!p.ai){cup.b++;saveCup()}sfx.win();W.burst(p.pos,['#ffc93c','#fff3b0','#e8730c'],34);W.react(p.i,'joy');const k=R(10),v=cost(400+R(7)*100);let s;
 if(k<4)s=_`宝箱里有 ${RM(v)}！`;else if(k<7)s=_('宝箱里有 60 点券！');else if(k<9)s=_('宝箱里有两张卡片！');else s=_('宝箱里跳出一只猫，跟你回家。运气升两级！');
 if(!p.ai&&!W.instant){await open(_`<div class="ct"><img src="${pic.gift[3]}" alt=""><h2>${t}</h2><p>${s}</p></div>`,[[_('收下'),1]]);S.log.unshift(tr(ch(p).n)+(LANG==='zh'?'：':': ')+s)}else await say(p,t+(LANG==='zh'?'':' ')+s,700);
 if(k<4)await earn(p,v);else if(k<7)gain(p,60);else if(k<9){for(let i=0;i<2;i++)addCard(p,pick(Object.keys(CARDS)))}else luck(p,2);hud()}
const dry=()=>N.filter(n=>!n.sea&&!n.fer&&!['start','hosp','jail'].includes(n.t)&&!(S.box||[]).includes(n.id)&&!S.trap[n.id]&&!S.pl.some(p=>!p.dead&&p.pos===n.id));
async function surprise(k){if(!k){if(S.day<3||alive().length<2||R(100)>=(S.rule==='zoo'?38:17))return;k=pick(Object.keys(SURP).filter(q=>q!==S.lastS))}S.lastS=k;const E=SURP[k],a=alive(),go=p=>{W.place(p.i,p.pos,p.veh)};
 if(landHum()){sfx.dice();S.log.unshift(tr(E.n)+(LANG==='zh'?'：':': ')+tr(E.d));await open(_`<div class="ct"><p class="lk g">突发事件</p><h2 style="font-size:42px">${E.n}</h2><p style="font-size:18px">${E.d}</p></div>`,[[_('看看会怎样'),1]])}else await say(null,_`突发事件：${E.n}`,600);
 if(k==='swap'){const f=a.filter(p=>!p.stay).sort(()=>Math.random()-.5);if(f.length>1){const[x,y]=f;[x.pos,y.pos]=[y.pos,x.pos];go(x);go(y);W.focus(x.pos);W.react(x.i,'dizzy');W.react(y.i,'dizzy');await say(x,_`怎么跑到${N[x.pos].n}来了？我和${ch(y).n}对调了！`,1000)}}
 if(k==='robin'){const s=[...a].sort((x,y)=>total(y)-total(x)),r=s[0],q=s[s.length-1],v=Math.round(Math.max(0,(r.cash+r.bank)*.08)/10)*10;take(r,v);q.cash+=v;W.focus(q.pos);fl(q.pos,'+'+RM(v),'#c9820c');W.react(q.i,'dance');await say(q,_`${ch(r).n}请客，我收到 ${RM(v)}！`,1000)}
 if(k==='monkey'){const f=a.filter(p=>p.cards.length).sort((x,y)=>y.cards.length-x.cards.length),x=f[0],y=pick(a.filter(p=>p!==x));if(x&&y){const c=x.cards.splice(R(x.cards.length),1)[0];addCard(y,c);W.focus(x.pos);W.react(x.i,'shock');await say(x,_`猴子抢走我的${CARDS[c].n}，送给了${ch(y).n}！`,1100)}}
 if(k==='wind'){for(const p of a)if(!p.stay){p.pos=pick(dry()).id;go(p);W.react(p.i,'dizzy')}if(!W.instant)W.shake(500);W.focus(P().pos);await say(null,_('风停了，大家都换了地方。'),1000)}
 if(k==='chest'){S.box=S.box||[];for(let i=0;i<3;i++){const n=pick(dry());S.box.push(n.id);W.burst(n.id,['#ffc93c','#fff'],16)}W.setBoxes(S.box);W.focus(S.box[S.box.length-1]);await say(null,_`宝箱掉在${S.box.slice(-3).map(i=>tr(N[i].n)).join(LANG==='zh'?'、':', ')}附近！`,1400)}
 if(k==='rain'){for(const p of a){const n=p.ai||W.instant?8+R(14):await angpow(p),v=cost(n*30);p.cash+=v;fl(p.pos,'+'+RM(v),'#c9820c');await say(p,_`抢到 ${n} 分红包，得 ${RM(v)}！`,500)}}
 if(k==='sale'){S.sale=2;await say(null,_('空地半价，把握机会！'),900)}
 if(k==='party'){for(const p of a){p.pts+=40;W.react(p.i,'dance');W.burst(p.pos,['#ffc93c','#d8336b','#1a8fd1'],20)}W.focus(P().pos);await say(null,_('全城一起跳！每人得 40 点券。'),1300)}
 hud()}
// 红包雨：点红包得分，点到鞭炮扣分
async function angpow(p){let sc=0;await open(head(face(p),_('红包雨'),_`${ch(p).n}准备！10 秒内点红包，金的 3 分，红的 1 分，鞭炮扣 2 分。`,ch(p).c),[[_('开始'),1]]);
 await new Promise(async r=>{const pr=open('<canvas id="ag" width="640" height="860" style="touch-action:none"></canvas>'),c=$('ag'),g=c.getContext('2d');let it=[],t0=performance.now(),last=t0,nx=0,pop=[];
  c.onpointerdown=e=>{const q=c.getBoundingClientRect(),x=(e.clientX-q.left)/q.width*640,y=(e.clientY-q.top)/q.height*860;for(let i=it.length-1;i>=0;i--){const o=it[i];if(Math.abs(o.x-x)<62&&Math.abs(o.y-y)<76){it.splice(i,1);const v=[1,3,-2][o.k];sc=Math.max(0,sc+v);v>0?sfx.coin():sfx.bad();pop.push({x:o.x,y:o.y,t:1,s:(v>0?'+':'')+v,v});return}}};
  (function f(now){const T=(now-t0)/1000,dt=Math.min(.05,(now-last)/1000);last=now;if(now>nx&&T<9.4){nx=now+Math.max(190,430-T*22);const k=Math.random();it.push({x:60+R(520),y:-70,v:270+T*26+R(140),k:k<.13?1:k<.33?2:0,r:Math.random()*.6-.3})}
   const s=g.createLinearGradient(0,0,0,860);s.addColorStop(0,'#27356e');s.addColorStop(1,'#d9778a');g.fillStyle=s;g.fillRect(0,0,640,860);
   for(const o of it){o.y+=o.v*dt;g.save();g.translate(o.x,o.y);g.rotate(o.r);if(o.k===2){g.strokeStyle='#ffe28a';g.lineWidth=5;g.beginPath();g.moveTo(0,-62);g.lineTo(0,44);g.stroke();for(let i=0;i<4;i++)for(const x of[-17,17]){g.fillStyle='#3a3a4a';g.fillRect(x-13,-46+i*24,26,20);g.fillStyle='#ff8a3c';g.fillRect(x-13,-46+i*24,26,5)}}else{g.fillStyle=o.k?'#ffc93c':'#e0262f';g.beginPath();g.rect(-40,-54,80,108);g.fill();g.fillStyle=o.k?'#e8930c':'#b5121c';g.beginPath();g.moveTo(-40,-54);g.lineTo(40,-54);g.lineTo(0,-12);g.fill();g.fillStyle=o.k?'#e0262f':'#ffc93c';g.beginPath();g.arc(0,-10,15,0,7);g.fill()}g.restore()}it=it.filter(o=>o.y<940);
   g.font='700 52px sans-serif';g.textAlign='center';for(const q of pop){q.t-=dt*1.6;q.y-=dt*120;g.globalAlpha=Math.max(0,q.t);g.fillStyle=q.v>0?'#ffe07a':'#fff';g.fillText(q.s,q.x,q.y)}g.globalAlpha=1;pop=pop.filter(q=>q.t>0);
   g.fillStyle='#fff';g.font='700 40px sans-serif';g.textAlign='left';g.fillText(_`${sc} 分`,24,62);g.textAlign='right';g.fillText(_`${Math.max(0,Math.ceil(10-T))} 秒`,616,62);T<10?requestAnimationFrame(f):sheet.done(1)})(t0);await pr;r()});return sc}
// 遇到别的玩家：打招呼或猜拳
const RPS=['石头','剪刀','布'];
async function meet(p){const o=pick(alive().filter(q=>q!==p&&q.pos===p.pos&&!q.stay));if(!o||p.stay||R(100)>=70)return;const bet=cost(300),hum=!W.instant&&(!p.ai||!o.ai),me=!p.ai?p:o,it=me===p?o:p;let a=R(3),b=R(3);
 if(hum){W.focus(p.pos);const v=await open(head(face(it),_`${ch(p).n}碰到${ch(o).n}！`,_`猜拳决胜负，输的给对方 ${RM(bet)}。${ch(me).n}出什么？`,ch(it).c)+_`<div class="num rps">${RPS.map((t,i)=>_`<button data-r="${i}">${HAND[i]}<small>${t}</small></button>`).join('')}</div>`,[[_('挥挥手就好'),'x','alt']]);if(v==='x'){W.react(p.i,'joy');W.react(o.i,'joy');return say(it,_('下次再玩！'),600)}a=+v}
 else if(R(2)){W.react(p.i,'joy');W.react(o.i,'joy');gain(p,10);gain(o,10);return say(p,_`${ch(o).n}，吃饱了没？两人各得 10 点券。`,700)}
 const d=(b-a+3)%3,win=d===1?me:d===2?it:null,lose=win===me?it:me,tx=_`${ch(me).n}出${RPS[a]}，${ch(it).n}出${RPS[b]}。`;
 if(!win){gain(p,10);gain(o,10);W.react(p.i,'joy');W.react(o.i,'joy');return say(it,tx+_('平手，各得 10 点券！'),1200)}
 win.rps=(win.rps||0)+1;if(!win.ai){cup.r++;saveCup()}await say(win,tx+_('我赢了！'),1100);W.react(win.i,'dance');W.react(lose.i,'cry');await pay(lose,bet,win);hud()}
const HAND=['<path d="M16 34c-5-3-7-8-6-14 1-5 4-7 8-7h13c5 0 8 3 8 8v7c0 6-4 10-10 10h-6z"/><path d="M18 13v9M25 13v9M32 14v8M10 22h14c3 0 4 5 0 6h-6"/>','<path d="M18 40c-5-3-7-8-6-13 1-3 3-4 6-4L13 7c-1-4 5-6 6-2l5 15 6-14c2-4 7-2 6 2l-5 15c4 0 6 3 6 7 0 6-4 10-9 10z"/><path d="M18 23c5-1 8 1 7 5h-6"/>','<path d="M17 42c-4-4-6-8-9-14-2-4 3-6 5-3l3 4V10c0-4 5-4 5 0v11V6c0-4 6-4 6 0v15V9c0-4 5-4 5 0v13-8c0-4 5-4 5 0v16c0 7-4 12-10 12z"/>'].map(d=>`<svg viewBox="0 0 48 48">${d}</svg>`);
// 知识彩蛋：偶尔出现，答错没有惩罚
async function egg(k){if(!landHum())return;if(!k){if(S.day<2||R(100)>=11)return;k=pick(['food','spot','fact'])}const p=pick(alive().filter(q=>!q.ai)),mix=a=>a.sort(()=>Math.random()-.5);
 if(k==='fact'){const s=pick(SK);await say(null,_`槟城冷知识：${s}，${SPOT[s][0]}。`,1800);return}
 const pool=k==='food'?Object.keys(FOOD):SK.filter(s=>W.LMK[s]),t=pick(pool),nm=q=>k==='food'?FOOD[q].n:q,o=mix([t,...mix(pool.filter(q=>q!==t)).slice(0,2)]);if(k==='spot')W.closeup(t,.2);
 const v=await open(_`<div class="ct">${k==='food'?_`<img src="${pic.food[t]}" alt="">`:''}<h2>${k==='food'?_('猜猜这是什么美食？'):_('猜猜这是哪里？')}</h2><p>${ch(p).n}来猜，答对得 40 点券，答错也没关系。</p></div><div class="ls">${o.map((q,i)=>_`<button data-r="${i}"><span>${nm(q)}</span></button>`).join('')}</div>`),ok=o[+v]===t;
 if(ok){sfx.win();gain(p,40);W.focus(p.pos);W.react(p.i,'dance');await say(p,_`答对了，是${nm(t)}！得 40 点券。`,900)}else{W.focus(p.pos);gain(p,5);await say(p,_`原来是${nm(t)}，安慰奖 5 点券。`,1100)}}
// ---- 天气与天灾 ----
const rollWx=k=>{const m=Math.floor(k/MONTH)%12,w=Math.min(.7,RAIN[m]/600),r=Math.random();if(r<w)return Math.random()<.36?'storm':'rain';if(m>=6&&m<=8&&Math.random()<.16)return'haze';if(m>=1&&m<=4&&Math.random()<.28)return'hot';return Math.random()<.6?'sun':'cloud'};
async function strike(k,z){const D=DIS[k],pool=N.filter(n=>n.t==='land'&&S.land[n.id]&&S.land[n.id].l>0&&(!z||n.zn===z)).sort(()=>Math.random()-.5).slice(0,D.m),hum=!W.instant&&S.pl.some(p=>!p.ai&&!p.dead);
 const spot=pool[0]||(z?N.find(n=>n.zn===z):N[P().pos]);if(!W.instant){W.focus(spot.id);sfx.bad();W.shake(k==='quake'?900:500);await W.wait(500)}
 if(k==='flood'){S.flood={z,left:2};W.flood(z)}
 if(k==='slide'){const t=N.filter(n=>n.zn===z&&!S.trap[n.id]);if(t.length){const n=pick(t);S.trap[n.id]='block';W.setTrap(n.id,'block');W.burst(n.id,['#7a5530','#a08060','#5a4030'],40)}}
 if(k==='quake')S.stk.forEach((q,i)=>mv(i,-.06-Math.random()*.05));if(z)shift(z,-.05);
 const loss={};for(const n of pool){const d=S.land[n.id],q=Math.min(D.l,d.l);d.l-=q;(loss[d.o]=loss[d.o]||[]).push([n,q]);W.burst(n.id,k==='fire'?['#ff5a1f','#ffc93c','#ff8a1f']:k==='flood'?['#48bccb','#bdeef5','#fff']:['#8a5a34','#c8552d','#ddd'],36);W.setLand(n.id,d.l,ch(S.pl[d.o]).c,1)}
 const pays={};for(const o in loss){const p=S.pl[o];if(p.ins){const v=Math.round(loss[o].reduce((a,[n,q])=>a+upCost(n)*q,0)*1.2/10)*10;p.bank+=v;pays[o]=v}}hud();
 const t=pool.length?_`受损：${pool.map(n=>tr(n.n)).join(LANG==='zh'?'、':', ')}`:k==='dengue'?'':_('没有房屋受损。');
 if(hum){S.log.unshift(tr(D.n)+(z?' '+tr(zn(z)):'')+' '+t);await W.wait(700);await open(`<div class="al big"><b>${tr(D.n)}</b>${z?`<span>${tr(zn(z))}</span>`:''}</div>`+_`<p>${D.d}</p>`+(t?`<p><b>${t}</b></p>`:'')+S.pl.filter(p=>!p.ai&&loss[p.i]).map(p=>`<p>${tr(ch(p).n)}: ${pays[p.i]?_`保险赔偿 ${RM(pays[p.i])}。`:_('你没有买保险，要自己承担。')}</p>`).join(''),[[_('知道了'),1]])}
 if(k==='dengue'){const a=alive().filter(p=>!p.stay);if(a.length)await send(pick(a),'hosp',1)}}
async function sky(){for(const p of S.pl){if(p.ins)p.ins--;if(p.umb)p.umb--}if(S.flood&&--S.flood.left<=0){S.flood=null;W.flood(null)}
 S.wx=S.wxn;S.wxn=rollWx(S.day+1);W.weather(S.wx);hud();
 for(const h of holsOn(S.day))await festival(h);
 if(S.warn){const w=S.warn;S.warn=null;if(Math.random()<.7)await strike(w.k,w.z);else await say(null,_`警报解除，${zn(w.z)}平安无事。`,900)}
 else if(S.day>4){const fit=q=>Object.keys(DIS).filter(k=>q.includes(k)&&(!DIS[k].w||DIS[k].w.includes(S.wxn)));if(Math.random()<.13){const c=fit(['flood','slide','gale']);if(c.length){const k=pick(c),z=pick(DIS[k].z);S.warn={k,z};sfx.bad();hud();await say(null,_`气象局警报：${zn(z)}下回合可能有${DIS[k].n}。`,1700)}}
  else if(Math.random()<.05){const c=Object.keys(DIS).filter(k=>['fire','quake','dengue'].includes(k)&&(!DIS[k].w||DIS[k].w.includes(S.wx)));if(c.length)await strike(pick(c),null)}}
 for(const p of alive())if(p.ai&&!p.ins&&lands(p).filter(n=>n.t==='land'&&S.land[n.id].l>1).length>1&&Math.random()<(S.warn?.12:.08)){const f=cost(S.warn?1500:600);if(p.cash+p.bank>f*5){take(p,f);p.ins=12}}}
async function newDay(){S.day++;W.clock(tod());if(S.sale)S.sale--;S.stk.forEach((s,i)=>{s.d=clamp(s.d+(Math.random()-.5)*.02,-.02,.024);mv(i,s.d+(Math.random()-.49)*.09);s.h.push(s.p);if(s.h.length>24)s.h.shift()});
 while(S.gods.length<godN()){const at=R(N.length);if(!S.gods.some(g=>g.at===at)&&!S.pl.some(p=>p.pos===at)&&!S.trap[at])S.gods.push({k:pick(Object.keys(GODS)),at})}W.setGods(S.gods);
 if(S.day%MONTH===0){if(S.months&&S.day>=S.months*MONTH)return;await inflate();
  for(const p of alive()){p.luck=lk(p)-Math.sign(lk(p));p.bank+=Math.round(p.bank*.03+stockV(p)*.02)}for(const p of alive()){const v=income(p);if(v){p.bank+=v;if(!p.ai)await say(p,_`月初收入：住宅租金和工厂生产共 ${RM(v)}。`,900)}}await say(null,_('月初结算：存款利息 3%，股票派息 2%。'),900);
  const w=1+R(18),q=S.pl.find(p=>!p.dead&&p.lot.includes(w));await say(null,_`幸运号码开出 ${w}，${q?_`${ch(q).n}独得 ${RM(S.pot)}！`:_('没人中，奖池累积。')}`,1200);if(q){q.cash+=S.pot;S.pot=3000;sfx.win()}else S.pot+=1000;S.pl.forEach(p=>p.lot=[]);
  await report()}
 await sky();await visitors();if(S.rule==='card'&&S.day%3===0){for(const p of alive())addCard(p,pick(Object.keys(CARDS)));await say(null,_('卡片狂欢，每人送一张卡片！'),700)}await surprise();await egg();hud()}
// 旧地图存档换成新地图的格子编号
const MIG=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,45,37,38,39,40,46,47,48,60,57,52,53,54,55,56,58,59,50,63,51,65,66,71,67,68,69,82,72,74,76,62,75,79,80,81,83,73,86,87,91,85,90,93,94,95,96,97,95];
const MIG2=[0,1,2,3,4,5,6,7,8,9,10,29,11,12,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,37,30,31,32,33,34,35,36,38,39,40,41,42,43,44,45,46,47,48,49,50,52,53,54,55,56,57,58,59,60,61,62,63,64,66,81,67,69,71,72,73,74,75,76,89,77,79,80,85,82,83,84,86,87,88,23,90,91,92,93,94,95,96,97,98,99,100,101,102];
const MIG3=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103];
const fixOld=s=>{if(s&&s.v===1&&!s.map){const m=o=>Object.fromEntries(Object.entries(o||{}).map(([k,v])=>[MIG[k],v]));s.land=m(s.land);s.trap=m(s.trap);s.gods.forEach(g=>g.at=MIG[g.at]);s.pl.forEach(p=>p.pos=MIG[p.pos]);s.map=2}if(s&&s.v===1&&s.map===2){const m=o=>Object.fromEntries(Object.entries(o||{}).map(([k,v])=>[MIG2[k],v]));s.land=m(s.land);s.trap=m(s.trap);s.gods.forEach(g=>g.at=MIG2[g.at]);s.pl.forEach(p=>p.pos=MIG2[p.pos]);s.map=3}if(s&&s.v===1&&s.map===3){const m=o=>Object.fromEntries(Object.entries(o||{}).map(([k,v])=>[MIG3[k],v]));s.land=m(s.land);s.trap=m(s.trap);s.gods.forEach(g=>g.at=MIG3[g.at]);s.pl.forEach(p=>p.pos=MIG3[p.pos]);s.map=4}return s};
let memo='';const save=()=>{if(W.instant)return;memo=JSON.stringify(S);try{localStorage.setItem(KEY,memo)}catch(e){}}, load=()=>{try{const s=fixOld(JSON.parse(localStorage.getItem(KEY)));return s&&s.v===1&&!s.over?s:null}catch(e){return null}};
async function run(){for(;;){const p=P();if(!p.dead)await turn(p);if(alive().length<2||(S.hum&&!alive().some(q=>!q.ai)))break;S.ti++;if(S.ti>=S.pl.length){S.ti=0;await newDay();if(S.months&&S.day>=S.months*MONTH)break}}
 S.over=1;save();return end()}
async function end(){const a=[...S.pl].sort((x,y)=>(x.dead||0)-(y.dead||0)||total(y)-total(x));if(W.instant)return a;const w=a[0];W.focus(w.pos);sfx.win();for(let i=0;i<4;i++)setTimeout(()=>W.burst(w.pos,['#ffc93c','#d8336b','#0f7f80','#fff'],40),i*350);W.mood(w.i,true);for(const p of a.slice(1).reverse()){W.focus(p.pos);if(!p.dead)W.react(p.i,'cry');await say(p,ch(p).q.lose,500)}W.focus(w.pos);await say(w,ch(w).q.win,1200);const nu=S.hum?trophy(!w.ai):[],tt=titles();await praise(w,_`${ch(w).n}成为槟威大亨！`,_`总资产 ${RM(total(w))}，${tt[w.i]?tt[w.i][1]:''}`,_('看资产总结'),a.slice(1).map(p=>p.i));
 await open(head(pic.full[w.ch],_('最后资产总结'),_`${ch(w).n}成为槟威大亨！`,ch(w).c)+chart(a,0,tt)+recap(),[[_('成绩卡'),2,'alt'],[nu.length?_('有新角色！'):_('再玩一局'),1]])===2&&await scoreCard(a,tt);for(const c of nu)await open(_`<div class="ct"><img src="${pic.full[c]}" alt=""><h2>解锁隐藏角色：${CHARS[c].n}</h2><p>${CHARS[c].job}。下一局可以选他上场。</p></div>`,[[_('太好了！'),1]]);location.reload()}
// 成绩卡：一张可以分享的图
async function drawCard(a,tt){const c=document.createElement('canvas');c.width=1080;c.height=1350;const g=c.getContext('2d'),w=a[0],F='"ZCOOL KuaiLe","PingFang SC","Noto Sans SC",sans-serif',B='"PingFang SC","Noto Sans SC",system-ui,sans-serif',img=u=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u}),fit=(t,x,y,mw,s,f,al='left')=>{let z=s;do{g.font=`${z}px ${f}`;z-=2}while(g.measureText(t).width>mw&&z>16);g.textAlign=al;g.fillText(t,x,y)},box=(x,y,W2,H2,r,f)=>{g.fillStyle=f;g.beginPath();g.moveTo(x+r,y);g.arcTo(x+W2,y,x+W2,y+H2,r);g.arcTo(x+W2,y+H2,x,y+H2,r);g.arcTo(x,y+H2,x,y,r);g.arcTo(x,y,x+W2,y,r);g.fill()};
 g.fillStyle='#7fd3e6';g.fillRect(0,0,1080,1350);g.fillStyle='#8fd458';g.beginPath();g.ellipse(540,690,900,240,0,0,7);g.fill();
 g.lineJoin='round';g.strokeStyle='#d8336b';g.lineWidth=26;let z=132;const T=tr('槟威大亨');do{g.font=`${z}px ${F}`;z-=4}while(g.measureText(T).width>940);g.textAlign='center';g.strokeText(T,540,160);g.fillStyle='#fff';g.fillText(T,540,160);
 const p=await img(pic.full[w.ch]);if(p)g.drawImage(p,320,190,440,440);box(60,620,960,650,36,'#fffaf0');g.fillStyle='#33211c';fit(_`${ch(w).n}成为槟威大亨！`,540,705,880,62,F,'center');
 let y=740;for(const[i,q]of a.entries()){box(100,y,880,92,20,i?'#f7edd9':'#ffc93c');const f=await img(pic.face[q.ch]);if(f)g.drawImage(f,112,y+4,84,84);g.fillStyle='#33211c';fit(`${i+1}. ${tr(ch(q).n)}`,212,y+44,400,36,'700 36px '.slice(0,0)+B);g.fillStyle='#7a6358';fit(q.dead?_('破产'):tr(tt[q.i][0]),212,y+78,400,26,B);g.fillStyle='#33211c';fit(RM(total(q)),956,y+60,320,42,B,'right');y+=104}
 g.fillStyle='#7a6358';const r=RULES[S.rule]||RULES.classic;fit(_`本局规则：${r.n}`,540,1206,880,30,B,'center');fit('sclim999.github.io/monopolygameBMVersion',540,1250,880,28,B,'center');return c}
async function scoreCard(a,tt){try{await document.fonts.ready}catch(e){}const c=await drawCard(a,tt),u=c.toDataURL('image/jpeg',.92),bl=await new Promise(r=>c.toBlob(r,'image/jpeg',.92)),f=bl&&window.File?new File([bl],'penang-tycoon.jpg',{type:'image/jpeg'}):null;let can=false;try{can=!!(f&&navigator.canShare&&navigator.canShare({files:[f]}))}catch(e){}
 for(;;){const v=await open(_`<h2>成绩卡</h2><p>长按图片可以保存。</p><img class="sc" src="${u}" alt="${_('成绩卡')}">`,[...(can?[[_('分享'),2,'alt']]:[]),[_('完成'),1]]);if(v!==2)return;try{await navigator.share({files:[f]})}catch(e){}}}
// 本局精彩回顾
function recap(){const h=S.hi||{},top=k=>S.pl.filter(p=>p[k]).sort((x,y)=>y[k]-x[k])[0],r=h.rent,w=top('rps'),b=top('bx'),br=S.pl.filter(p=>p.dead),best=N.filter(n=>S.land[n.id]).sort((x,y)=>rent(y)-rent(x))[0],l=[];
 if(r)l.push([_('最痛的一次'),_`${ch(S.pl[r[1]]).n}在${N[r[3]].n}付了 ${RM(r[0])} 给${ch(S.pl[r[2]]).n}`]);if(best)l.push([_('最值钱的地'),_`${best.n}，过路费 ${RM(rent(best))}`]);if(w)l.push([_('猜拳王'),_`${ch(w).n}，赢了 ${w.rps} 次`]);if(b)l.push([_('寻宝王'),_`${ch(b).n}，开了 ${b.bx} 个宝箱`]);if(br.length)l.push([_('飞上天的人'),br.map(p=>tr(ch(p).n)).join(LANG==='zh'?'、':', ')]);
 return l.length?_`<p><b>本局精彩回顾</b></p><div class="ls">${l.map(q=>_`<div><span>${q[0]}<small>${q[1]}</small></span></div>`).join('')}</div>`:''}
const withPrice=s=>{if(s&&!s.wx){s.wx=s.day?rollWx(s.day):'sun';s.wxn=rollWx(s.day+1);s.flood=null;s.warn=null}if(s&&!s.zi){const v=1+Math.floor(s.day/MONTH)*.05;s.cpi=v;s.ch=[1,v];s.zi=Object.fromEntries(ZK.map(z=>[z,v]));s.zh=Object.fromEntries(ZK.map(z=>[z,[1,v]]))}return s};
function make(sel,months,cash,rule=pick(Object.keys(RULES).filter(k=>k!=='classic'))){const T=Object.keys(TYPES).sort(()=>Math.random()-.5),free=N.filter(n=>n.t==='land'&&n.p<2400).map(n=>n.id).sort(()=>Math.random()-.5),land0={},ex=()=>rule==='card'?[1,2,3].map(()=>pick(Object.keys(CARDS))):[];const quick=months===2?1:0;for(let k=0;k<(rule==='lot'?3:0)+(quick?3:0);k++)sel.forEach((x,i)=>{land0[free.pop()]={o:i,l:quick?1:0}});return withPrice({rule,quick,hid:free.slice(0,rule==='chest'?10:3),box:[],hi:{},v:1,map:4,nw:sel.map(()=>cash),day:0,ti:0,months,hum:sel.some(x=>x.r==='me')?1:0,land:land0,trap:{},gods:[],pot:5000,log:[],stk:STOCKS.map(()=>{const p=8+R(40);return{p,h:[p,p],d:.004}}),pl:sel.map((x,i)=>({i,ch:x.c,ai:x.r==='ai'?1:0,tp:x.r==='ai'?T[i%T.length]:null,cash:cash/2,bank:cash/2,pts:80,pos:START,veh:1,cards:[pick(Object.keys(CARDS)),'dice',...ex()],god:null,stay:null,slow:0,st:Array(8).fill(0),lot:[]}))})}
function stage(){W.clear();S.pl.forEach(p=>{W.pawn(p.i,p.ch);W.place(p.i,p.pos,p.veh,!!p.dead)});for(const id in S.land)W.setLand(+id,S.land[id].l,ch(S.pl[S.land[id].o]).c);for(const id in S.trap)W.setTrap(+id,S.trap[id]);W.setGods(S.gods);W.tour(S.tour?S.tour.z:null);W.setBoxes(S.box||[]);W.clock(tod())}
const ruleCard=()=>{const r=RULES[S.rule]||RULES.classic,a=S.pl.filter(p=>p.ai&&TYPES[p.tp]);return _`<div class="ct"><p class="lk g">本局规则</p><h2 style="font-size:42px">${r.n}</h2><p style="font-size:18px">${r.d}</p></div>${a.length?_`<p><b>对手性格</b></p><div class="ls">${a.map(p=>_`<div><img src="${face(p)}" alt=""><span>${ch(p).n}，${TYPES[p.tp].n}<small>${TYPES[p.tp].d}</small></span></div>`).join('')}</div>`:''}`};
async function begin(s){S=withPrice(s);watch();W.price=price;W.relabel();W.weather(S.wx);W.flood(S.flood?S.flood.z:null);$('title').hidden=true;$('hud').hidden=false;if(!S.gods.length)while(S.gods.length<godN())S.gods.push({k:pick(Object.keys(GODS)),at:4+R(N.length-4)});stage();W.focus(P().pos);hud();W.onTap(id=>{if(act&&!busy&&veil.hidden)info(id)});if(S.day===0&&S.ti===0&&!S.met){S.met=1;await say(null,_('欢迎来到槟城！大家从光大出发。'),700);await open(ruleCard(),[[_('开始！'),1]])}return run()}

// ---- 隐藏角色 ----
const CUP='binwei-cup';let cup={g:0,w:0,b:0,r:0,seen:[]};try{const c=JSON.parse(localStorage.getItem(CUP));if(c)cup={g:+c.g||0,w:+c.w||0,b:+c.b||0,r:+c.r||0,seen:Array.isArray(c.seen)?c.seen:[]}}catch(e){}
const saveCup=()=>{try{localStorage.setItem(CUP,JSON.stringify(cup))}catch(e){}};
const locked=i=>CHARS[i].need&&!UNLOCK[CHARS[i].need].f(cup);
function trophy(win){const was=CHARS.map((u_,i)=>locked(i));cup.g++;if(win)cup.w++;saveCup();return CHARS.map((u_,i)=>i).filter(i=>was[i]&&!locked(i))}
// ---- 衣橱 ----
const EK='binwei-wear',looks={};try{const w=JSON.parse(localStorage.getItem(EK));for(const k in w||{})if(CHARS[k]&&WEAR[w[k]])W.wear[k]=w[k]}catch(e){}
const have=k=>({food:eaten.length,met:met.length,spot:album.length})[WEAR[k].k]??cup[WEAR[k].k]??0, owned=k=>have(k)>=WEAR[k].v;
const fresh=()=>{const n=Object.keys(WEAR).filter(k=>owned(k)&&!cup.seen.includes(k));if(n.length){cup.seen.push(...n);saveCup()}return n};
function put(c,k){if(k)W.wear[c]=k;else delete W.wear[c];try{localStorage.setItem(EK,JSON.stringify(W.wear))}catch(e){}[pic.face[c],pic.full[c]]=pic.look(c,k);W.redress(c);if(S&&!$('hud').hidden)hud();else menuUI()}
async function closet(c=0){fresh();for(;;){const now=W.wear[c]||'',L=looks[c]=looks[c]||Object.fromEntries(['',...Object.keys(WEAR)].map(k=>[k,pic.look(c,k)[0]]));
 const y=sheet.scrollTop,pr=open(_`<h2>衣橱</h2><div class="who">${CHARS.map((q,i)=>locked(i)?'':_`<button data-r="c${i}" class="${i===c?'on':''}" aria-label="${q.n}"><img src="${pic.face[i]}" alt=""></button>`).join('')}</div><div class="ct"><img src="${pic.full[c]}" alt=""><p><b>${CHARS[c].n}</b>${now?_`，${WEAR[now].n}`:''}</p></div><div class="wr">${['',...Object.keys(WEAR)].map(k=>{const ok=!k||owned(k);return _`<button data-r="w${k}" class="${k===now?'on':''}" ${ok?'':'disabled'}><img src="${L[k]}" alt="">${k?WEAR[k].n:_('原本的样子')}<small>${ok?k===now?_('穿着'):'':_`${WEAR[k].t}（${Math.min(have(k),WEAR[k].v)}/${WEAR[k].v}）`}</small></button>`}).join('')}</div>`,[[_('完成'),0]]);sheet.scrollTop=y;const v=await pr;if(typeof v!=='string')return;if(v[0]==='c')c=+v.slice(1);else{put(c,v.slice(1));sfx.build()}}}
$('closet').onclick=()=>{audio();sfx.tap();closet(Math.max(0,pk.indexOf('me')))};
// ---- 画质：画面太慢时自动打开省电画质 ----
const QK='binwei-lite';let lite=null;try{lite=localStorage.getItem(QK)}catch(e){}
function setLite(v){lite=v?'1':'0';try{localStorage.setItem(QK,lite)}catch(e){}W.quality(!!v)}
function watch(){if(lite!==null)return;let n=0,t0=0,bad=0;const f=t=>{if(lite!==null)return;if(document.hidden||W.paused){n=0}else{if(!n)t0=t;if(++n>40){const ms=(t-t0)/(n-1);bad=ms>48?bad+1:0;n=0;if(bad>=3){setLite(true);say(null,_('手机有点慢，已打开省电画质。可以在菜单里关掉。'),1200);return}}}requestAnimationFrame(f)};setTimeout(()=>requestAnimationFrame(f),6000)}
// ---- 标题 ----
const pk=['me','ai','ai','ai','','','',''];let len=BOOTH||!cup.g?2:8,cash=20000,mode=1;
// ---- 语言 ----
const STAT=[],LN=[['zh','中文'],['ms','Bahasa Melayu'],['en','English']];
{const w=document.createTreeWalker($('app'),NodeFilter.SHOW_TEXT);while(w.nextNode()){const n=w.currentNode;if(/[\u4e00-\u9fff]/.test(n.data)&&!n.parentElement.closest('style'))STAT.push([v=>n.data=v,n.data])}
 document.querySelectorAll('#app [aria-label]').forEach(e=>/[\u4e00-\u9fff]/.test(e.ariaLabel)&&STAT.push([v=>e.setAttribute('aria-label',v),e.ariaLabel]))}
function applyLang(){document.documentElement.lang={zh:'zh-Hans',ms:'ms',en:'en'}[LANG];document.title=tr('槟威大亨');for(const[f,t]of STAT)f(tr(t.trim()))}
applyLang();
function setLang(l){LANG=l;try{localStorage.setItem('binwei-lang',l)}catch(e){}applyLang();W.relabel();menuUI();if(S)hud()}
$('lang').onclick=e=>{const b=e.target.closest('[data-l]');if(b){sfx.tap();setLang(b.dataset.l)}};
function menuUI(){$('lang').innerHTML=LN.map(([k,t])=>`<button data-l="${k}" class="${k===LANG?'on':''}">${t}</button>`).join('');$('pick').innerHTML=CHARS.map((c,i)=>_`<button data-c="${i}" class="${pk[i]}${locked(i)?' lkd':''}"><img src="${pic.face[i]}" alt="">${locked(i)?'？？？':c.n}<i>${locked(i)?UNLOCK[c.need].t:{me:_('真人'),ai:_('电脑')}[pk[i]]||_('休息')}</i></button>`).join('');
 const seg=(id,t,o,v,f)=>{$(id).innerHTML=_`<b>${t}</b>`+o.map(([a,b])=>_`<button data-s="${b}" class="${b===v?'on':''}">${a}</button>`).join('');$(id).onclick=e=>{const b=e.target.closest('[data-s]');if(b){sfx.tap();f(+b.dataset.s);menuUI()}}};
 seg('s-mode',_('玩法'),[[_('每局不同'),1],[_('经典'),0]],mode,v=>mode=v);seg('s-len',_('长度'),[[_('快玩'),2],[_('4 个月'),4],[_('8 个月'),8],[_('12 个月'),12],[_('打到破产'),0]],len,v=>len=v);seg('s-cash',_('本钱'),[[_('RM1 万'),10000],[_('RM2 万'),20000],[_('RM4 万'),40000]],cash,v=>cash=v);$('start').disabled=pk.filter(Boolean).length<2}
$('pick').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;sfx.tap();const i=+b.dataset.c;if(locked(i))return;const n=pk.filter(Boolean).length;pk[i]=pk[i]==='me'?'ai':pk[i]==='ai'?'':n<4?'me':'';menuUI()};
$('album').onclick=()=>{audio();sfx.tap();guide()};
const boot=d=>{d=fixOld(d);W.init($('c'));if(lite==='1')W.quality(true);pic=W.portraits();W.title();W.snap();menuUI();applyLang();$('load').remove();const sv=(d&&d.v===1&&!d.over)?d:load();if(sv&&!BOOTH){$('cont').hidden=false;$('cont').onclick=()=>begin(sv)}
 $('start').onclick=()=>begin(make(pk.map((r,c)=>({r,c})).filter(x=>x.r).sort((a,b)=>(a.r==='ai')-(b.r==='ai')),len,cash,mode?undefined:'classic'))};
window.claude?.hot?.snapshot(()=>{return memo?JSON.parse(memo):load()||{}});
// 摊位模式：网址加 ?booth，两分钟没人碰就回到标题
if(BOOTH){let last=Date.now();addEventListener('pointerdown',()=>last=Date.now(),true);setInterval(()=>{if(Date.now()-last>120000&&!$('hud').hidden)location.reload()},5000)}
window.BW={sim(months,cash,n=4){W.instant=true;const o={sel:CHARS.slice(0,n).map((u_,c)=>({c,r:'ai'}))};S=make(o.sel,months,cash);stage();return run().then(a=>({day:S.day,dead:S.pl.filter(p=>p.dead).length,top:Math.round(total(a[0])),tot:a.map(p=>Math.round(total(p))),land:Object.keys(S.land).length,lv:Math.max(0,...Object.values(S.land).map(d=>d.l))}))},wheel:()=>wheel(P()),story:()=>story(P()),board:k=>board(P(),N.find(n=>n.key===k)),coach:()=>coach(),card:()=>scoreCard([...S.pl].sort((x,y)=>total(y)-total(x)),titles()),lesson:()=>lesson(P()),closet:c=>closet(c),lite:v=>setLite(v),surprise:k=>surprise(k),egg:k=>egg(k),meet:()=>meet(P()),angpow:()=>angpow(P()),chest:()=>chest(P(),_('捡到宝箱！')),recap:()=>recap(),flight:()=>flight(P(),N.find(n=>n.n==='槟城机场')),visitors:()=>visitors(),report:()=>report(),end:()=>end(),train:k=>rail(P(),N.find(n=>n.n===k)),photo:k=>photo(k),strike:(k,z)=>strike(k,z),festival:i=>festival(HOL[i]),get S(){return S}};
setTimeout(()=>{const h=window.claude?.hot;h?.ready?h.ready(boot):boot(h?.data)},30);
}
