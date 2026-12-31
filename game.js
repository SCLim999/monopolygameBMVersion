'use strict';
// ===== 规则、界面、电脑对手 =====
{
const $=i=>document.getElementById(i), R=n=>Math.floor(Math.random()*n), pick=a=>a[R(a.length)], RM=v=>(v<0?'-':'')+'RM'+Math.abs(Math.round(v)).toLocaleString('en-US');
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), KEY='binwei-v1', MONTH=6; // 每月 6 回合
let S=null, pic={face:[],full:[],god:{},food:{},fest:{},story:{}}, act=null, busy=false, spd=1, sound=true;
const NET={on:0,host:0,me:-1,drive:0,tn:null,to:undefined,mute:0}; // 联机状态，规则写在后面「联机」那一段
const P=()=>S.pl[S.ti], ch=p=>p.nm?{...CHARS[p.ch],n:p.nm}:CHARS[p.ch], alive=()=>S.pl.filter(p=>!p.dead), month=()=>Math.floor(S.day/MONTH), px=()=>S&&S.cpi||1; // 物价指数，开局是 1
const lx=n=>S.zi[n.zn||'ent'], rx=n=>lx(n)*(1+month()*.045); // 地价指数、过路费指数（各区不同）
const cost=v=>v<100?Math.max(1,Math.round(v*px())):Math.round(v*px()/10)*10, cpt=v=>Math.round(v*(1+(px()-1)*.5)/5)*5; // 东西的价钱、点券价
const ZK=[...Object.keys(ZONES),'ent'];
const ENT=[0,500,1000,1800,2800,4000,5500,7000,8500,10000,11500,13000,14500]; // 拥有 n 家企业时的过路费
const price=n=>Math.round(n.p*lx(n)/10)*10, upCost=n=>Math.round(n.p*KIND[n.k||'shop'].up*px()*(n.zn==='lk'?.8:1)*(S&&S.rule==='cheap'?.5:1)/10)*10, lvn=(n,l)=>KIND[n.k].lv[l], owner=id=>S.land[id]&&S.pl[S.land[id].o];
const same=(n,o)=>N.filter(m=>m.t==='land'&&m.zn===n.zn&&S.land[m.id]&&S.land[m.id].o===o).length, ents=o=>N.filter(m=>m.t==='ent'&&S.land[m.id]&&S.land[m.id].o===o).length;
const parkUp=(n,o)=>N.reduce((a,m)=>a+(m!==n&&m.k==='park'&&m.zn===n.zn&&S.land[m.id]&&S.land[m.id].o===o?S.land[m.id].l*.1:0),0); // 同区公园加成
const rentAt=(n,l,k,o)=>Math.round(n.p*RENT[l]*KIND[n.k].r*(1+.25*(k-1)+(o===undefined?0:parkUp(n,o)))*rx(n)/10)*10;
const chain=p=>lands(p).filter(n=>n.k==='ind').length; // 产业链：拥有几个工业区
const income=p=>Math.round(lands(p).reduce((a,n)=>a+(n.t==='land'?n.p*KIND[n.k].inc*S.land[n.id].l*px()*(n.k==='ind'?[1,1,1.5,2][chain(p)]:1)+(n.zn==='kd'||n.zn==='ki'?120*px():n.zn==='pk'||n.zn==='pi'?120*px()*(S.tin||1):0):0),0)/10)*10; // 住宅和工厂月收入
const wet=n=>S.flood&&S.flood.z===n.zn;
const tod=()=>S.day%4, war=()=>(S.rule==='war'?1.5:1)*(S.quick?1.6:1), wage=()=>cost(2000)*(S.rule==='pay'?2:1);
const rent=n=>{const d=S.land[n.id];return n.t==='ent'?Math.round(ENT[ents(d.o)]*rx(n)*war()/10)*10:wet(n)?0:Math.round(rentAt(n,d.l,same(n,d.o),d.o)*(WX[S.wx].rent[n.k]||1)*(TOD[tod()].r[n.k]||1)*war()*(S.tour&&S.tour.z===n.zn?S.tour.x:1)*hotX(n)/10)*10};
const worth=n=>{const d=S.land[n.id];return price(n)+(d.l||0)*upCost(n)};
const lk=p=>p.luck||0; // 运气值
const lands=p=>N.filter(n=>S.land[n.id]&&S.land[n.id].o===p.i), stockV=p=>p.st.reduce((a,q,i)=>a+q*S.stk[i].p,0), total=p=>p.cash+p.bank+stockV(p)+lands(p).reduce((a,n)=>a+worth(n),0);

// ---- 声音 ----
let ac,mg,mt;const tone=(f,t=0,d=.12,ty='triangle',v=.16,to)=>{if(!ac||!sound||(fast&&W.fz))return;const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+t;o.type=ty;o.frequency.setValueAtTime(f,n);if(to)o.frequency.exponentialRampToValueAtTime(to,n+d);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.01);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+d+.02)};
const sfx={jet:()=>{tone(240,0,2.6,'sawtooth',.03,110);tone(520,0,2.6,'triangle',.03,190);tone(90,2.7,.5,'sawtooth',.06,60);tone(660,3.6,.3);tone(523,3.9,.5)},horn:()=>{tone(147,0,.9,'sawtooth',.07);tone(185,.02,.9,'sawtooth',.05);tone(147,1.1,.5,'sawtooth',.06)},hop:()=>tone(520,0,.07,'sine',.1,720),coin:()=>[988,1319].forEach((f,i)=>tone(f,i*.07,.2,'square',.05)),pay:()=>tone(330,0,.28,'sawtooth',.06,140),dice:()=>{for(let i=0;i<7;i++)tone(200+R(200),i*.09,.04,'square',.06)},build:()=>[392,523,659,784].forEach((f,i)=>tone(f,i*.07,.16)),bad:()=>[330,277,220].forEach((f,i)=>tone(f,i*.14,.22,'sawtooth',.06)),win:()=>[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,i*.12,.25,'triangle',.18)),tap:()=>tone(660,0,.05,'sine',.08)};
function audio(){if(ac||!(window.AudioContext||window.webkitAudioContext))return;try{ac=new(window.AudioContext||window.webkitAudioContext)();let k=0;const sc=[0,2,4,7,9,12,14,16],base=262,mel=[4,5,4,2,3,-1,2,1,0,-1,2,3,4,-1,-1,-1,5,6,5,4,3,-1,4,2,1,-1,2,1,0,-1,-1,-1],bs=[0,-1,4,-1,9,-1,4,-1,5,-1,0,-1,7,-1,2,-1];
 mt=setInterval(()=>{if(document.hidden||ac.state!=='running'||W.paused)return;const m=mel[k%32];if(m>=0)tone(base*2**(sc[m]/12)*(k%64>=32?2:1),0,.26,'triangle',.035);const b=bs[k%16];if(b>=0)tone(base/2*2**(b/12),0,.3,'sine',.06);k++},235)}catch(e){}}
addEventListener('pointerdown',()=>{audio();if(ac&&ac.state==='suspended')ac.resume()},true);

// ---- 界面 ----
const veil=$('veil'),sheet=$('sheet');
const open=(html,btns=[])=>NET.on&&!W.instant?NET.open(html,btns):open0(html,btns);
function open0(html,btns=[]){return new Promise(r=>{sheet.innerHTML=html+(btns.length?_`<div class="bt">${btns.map((b,i)=>_`<button class="btn ${b[2]||''}" data-v="${i}" ${b[3]?'disabled':''}>${b[0]}</button>`).join('')}</div>`:'');veil.hidden=false;sheet.scrollTop=0;
 const done=v=>{veil.hidden=true;sheet.onclick=null;sheet.done=null;r(v)};sheet.done=done;sheet.onclick=e=>{const b=e.target.closest('[data-v]');if(b&&!b.disabled){sfx.tap();done(btns[b.dataset.v][1])}const q=e.target.closest('[data-r]');if(q&&!q.disabled){sfx.tap();done(q.dataset.r)}}})}
const head=(img,t,s='',c='')=>_`<div class="hd"><img src="${img}" alt="" style="--c:${c||'#f3e7cf'}"><div><h2>${t}</h2>${s?_`<p>${s}</p>`:''}</div></div>`;
const face=p=>pic.face[p.ch];
// 快速跳过电脑回合：和真人玩家有关的事才放慢
let fast=0,skip=0;try{skip=localStorage.getItem('binwei-skip')==='1'?1:0}catch(e){}
const pace=()=>{W.fz=!!fast;W.setSpeed(fast?22:spd*(S.quick&&P().ai?2:1))};
async function say(p,t,ms=1300){if(!fast||W.instant)return say0(p,t,ms);t=tr(t);const h=S.pl.find(h=>!h.ai&&!h.dead&&(h===p||t.includes(tr(ch(h).n))));if(!h)return say0(p,t,ms);W.fz=false;W.setSpeed(spd);W.focus(P().pos);await say0(p,t,ms);if(fast)pace()}
async function say0(p,t,ms=1300){t=tr(t);S.log.unshift((p?tr(ch(p).n)+(LANG==='zh'?'：':': '):'')+t);S.log.length=Math.min(40,S.log.length);if(W.instant)return;NET.cast&&NET.cast({k:'say',p:p?p.i:-1,t,ms});return bub(p,t,ms)}
async function bub(p,t,ms=1300){const e=$('say');e.style.setProperty('--c',p?ch(p).c:'#0f7f80');e.innerHTML=(p?_`<img src="${face(p)}" alt="">`:'')+_`<span style="padding-left:${p?0:10}px">${t}</span>`;e.hidden=false;
 await Promise.race([W.wait(ms+t.length*28),new Promise(r=>e.onclick=r)]);e.hidden=true}
function fl(id,t,c){if(W.instant)return;NET.cast&&NET.cast({k:'fl',a:[id,t,c]});const[x,y]=W.screen(id),d=document.createElement('div');d.className='fl';d.textContent=t;d.style.cssText=`left:${x}px;top:${y}px;--c:${c}`;$('fx').append(d);setTimeout(()=>d.remove(),1350)}
function hud(){if(W.instant)return;NET.dirty&&NET.dirty();$('chips').innerHTML=S.pl.map(p=>_`<button data-p="${p.i}" class="${p.dead?'x':p.i===S.ti?'on':''}${NET.on&&p.i===NET.me?' mine':''}" style="--c:${ch(p).c}"><img src="${face(p)}" alt=""><span><em>${ch(p).n}</em><b>${p.dead?_('破产'):RM(p.cash+p.bank)}</b></span></button>`).join('');
 const nx=nextHol();$('date').innerHTML=_`<b>${fmt(dates(S.day)[0])} ${TOD[tod()].n}</b><small>${S.months?left(Math.max(0,S.months*MONTH-S.day))+(LANG==='zh'?'，':', '):''}${nx[1]?_`${nx[0].n}还有 ${nx[1]} 回合`:_`今天是${nx[0].n}`}</small>`;$('wx').innerHTML=ICON[S.wx]+_`<span>${WX[S.wx].n}</span>`+(S.warn?'<i></i>':'');
 const p=P(),me=act&&!p.ai;{const v=lk(p),e=$('luck');e.innerHTML=_`<span>运气：${LUCK[v+3]}</span>`+`<i>${[-3,-2,-1,0,1,2,3].map(i=>`<u class="${v>0&&i>0&&i<=v?'g':v<0&&i<0&&i>=v?'b':i===0?'z':''}"></u>`).join('')}</i>`}$('bar').hidden=!me;$('dn').hidden=!me;if(me){const d=p.slow?1:VEH[p.veh].d;p.nd=clamp(p.nd||d,1,d);$('roll').querySelector('small').textContent=p.slow?_('乌龟：走 1 步'):_`${VEH[p.veh].n}，${p.nd} 粒`;$('dn').innerHTML=(d>1?[1,2,3].slice(0,d).map(i=>_`<button data-d="${i}" class="${i===p.nd?'on':''}">${i} 粒骰子</button>`).join(''):'')+_`<button data-cab="1" class="cab" ${p.cab?'disabled':''}>${p.cab?_`叫车（${p.cab} 回合后）`:_('叫车')}</button>`}
 $('cpi').innerHTML=_`物价 ${up(S.cpi)}`;$('task').hidden=!(S.task&&S.task.length);if(S.task)$('task').innerHTML=_`任务 ${S.task.filter(t=>t.by!==null).length}/3`+(S.hot?_`<small>热潮 ${zn(S.hot)}</small>`:'');$('skip').hidden=!(P().ai&&S.hum&&!S.over&&!fast&&(!NET.on||NET.host));NET.chip&&NET.chip();
 S.pl.forEach(q=>!q.dead&&W.aura(q.i,q.god?q.god.k:null))}
$('chips').onclick=e=>{const b=e.target.closest('[data-p]');if(b&&act)rich(+b.dataset.p)};$('dn').onclick=e=>{const b=e.target.closest('[data-d]');if(b){P().nd=+b.dataset.d;hud()}const c=e.target.closest('[data-cab]');if(c&&!c.disabled&&act&&!busy)hail(P())};
// ---- 全屏 ----
const isApp=()=>navigator.standalone===true||matchMedia('(display-mode:standalone)').matches, fullEl=()=>document.fullscreenElement||document.webkitFullscreenElement, root=document.documentElement, FULL='binwei-full';let leaving=0;
const canFull=()=>!!(document.fullscreenEnabled||document.webkitFullscreenEnabled)&&!!(root.requestFullscreen||root.webkitRequestFullscreen), full=v=>{try{if(v===undefined)return localStorage.getItem(FULL)==='1';localStorage.setItem(FULL,v?'1':'0')}catch(e){return false}};
const goFull=async()=>{try{await(root.requestFullscreen?root.requestFullscreen({navigationUI:'hide'}):root.webkitRequestFullscreen());return true}catch(e){return false}};
const fullBtn=()=>{const on=!!fullEl();document.querySelectorAll('.fs').forEach(b=>{b.hidden=isApp();b.setAttribute('aria-label',on?_('离开全屏'):_('全屏'));b.querySelector('path').setAttribute('d',on?'M10 4v6H4M22 10h-6V4M16 22v-6h6M4 16h6v6':'M4 10V4h6M16 4h6v6M22 16v6h-6M10 22H4v-6')})};
async function toggleFull(){sfx.tap();if(fullEl()){full(0);(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}if(canFull()&&await goFull()){full(1);return}
 if($('veil').hidden){const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.userAgent);await open0(`<h2>${_('全屏玩')}</h2>`+(ios?`<p>${_('iPhone 的浏览器没有全屏按钮，要先把游戏加到主屏幕：')}</p><div class="ls"><div><b>1</b><span>${_('用 Safari 打开公开网址，按「分享」。')}</span></div><div><b>2</b><span>${_('选「加入主屏幕」。')}</span></div><div><b>3</b><span>${_('从主屏幕的图标打开，就是全屏。')}</span></div></div><p>${_('主屏幕版的进度和 Safari 里的分开存，之前的进度不会带过去。')}</p>`:`<p>${_('这里不能全屏。请用 Chrome 打开公开网址再试。')}</p>`),[[_('知道了'),1]])}}
document.querySelectorAll('.fs').forEach(b=>b.onclick=toggleFull);for(const e of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(e,()=>{fullBtn();if(!fullEl()&&!leaving)full(0)});addEventListener('pagehide',()=>leaving=1);addEventListener('beforeunload',()=>leaving=1);
// 上次开了全屏，重新载入后点一下画面就恢复
if(full()&&canFull()&&!isApp())addEventListener('click',e=>{if(!fullEl()&&!e.target.closest('.fs'))goFull()},{once:true,capture:true});
fullBtn();
$('t-map').onclick=()=>{W.isFree()?W.focus(P().pos):W.over()};$('t-in').onclick=()=>W.zm(.8);$('t-out').onclick=()=>W.zm(1.25);$('t-spd').onclick=()=>{spd=spd===1?2:spd===2?4:1;S?pace():W.setSpeed(spd);$('t-spd').innerHTML=_`<b>${spd}×</b>`};
const sub=n=>LANG==='zh'?n.bm:n.n+'\u200b'; // 副标题：另一种语言的地名
const back=[['关闭',0,'alt']];
const info=id=>NET.quiet(()=>info0(id));
async function info0(id){const n=N[id],d=S.land[id],o=owner(id);let h;if(!n.on){await open(_`<h2>${n.n}</h2><p>${sub(n)}</p><p>这局的地图没有开放这里。开新局时可以选更大的地图。</p>${spot(n.n)}`,[[_('关闭'),0,'alt']]);return}if(n.t==='land'||n.t==='ent'){h=_`<h2>${n.n}</h2><p>${sub(n)}${n.t==='land'?_`，${ZONES[n.zn].n}区`:_('，交通与景点企业')}</p><p>${o?_`地主：${ch(o).n}${n.t==='land'?_`，${lvn(n,d.l)}`:''}，过路费 <b>${RM(rent(n))}</b>`:_`还没有地主，售价 <b>${RM(price(n))}</b>`}</p>${S.tour&&n.zn===S.tour.z?_`<p><b>${S.tour.c}的旅客在这一区玩，过路费涨 ${S.tour.x===2?100:50}%，还有 ${S.tour.left} 回合。</b></p>`:''}${spot(n.n)}${table(n)}`}
 else h=_`<h2>${n.n}</h2><p>${sub(n)}</p>${n.m==='candi'?relics():''}${spot(n.n)}<p>${{sight:n.m==='candi'?_('考古挖宝：挖三个地方，找出土文物。集齐六种有大奖。'):_('参观景点，得 25 点券，运气升一级。'),uni:_('免费选一门课：商业管理、金融或资讯科技，各有奖励。'),tin:_('洗琉琅小游戏：把锡米洗出来，照锡价卖钱。'),pier:n.key==='lmt'?_('坐渡轮去邦咯岛玩。'):n.key==='kkd'?_('坐船往返兰卡威。'):_('坐船往返槟岛码头和瓜拉吉打。每次经过，领环岛奖金。'),lair:_('搭飞机往返槟城机场。'),start:_('经过领薪水，还能选一块自己的地付费加盖。'),chance:_('抽一张机会，好事较多，也有陷阱。'),fate:_('抽一张命运，好坏难料。'),news:_('发生影响全体的大新闻。'),shop:_('用点券买卡片和交通工具。'),bank:_('经过或停留都能存取现金，每月有 3% 利息。'),hosp:_('受伤的人在这里休息。'),jail:_('被扣留的人在这里喝茶。'),temple:_('上香，可能请到好神明，也能送走坏神明。'),pts:_('拿到点券。'),toll:_('缴过桥费，会随物价调整。'),night:n.n==='夜市'?_('转夜市转盘。'):_('接榴梿换点券和现金。'),lotto:_('买一张幸运号码，月底开奖。'),mall:_('花钱消费，每样东西都有好处。节日期间全场五折。'),school:_('参观校园，或捐款帮助学校。'),food:_('品尝当地招牌菜，每道有不同好处。'),college:_('上一堂课，答对问题得 50 点券和一张卡片。')}[n.t]}</p>`;
 const lk=SPOT[n.n]&&W.LMK[n.n],x=lk?[[_('关闭'),0,'alt'],[_('看特写'),1]]:back;const r=await open(h,x);if(r==='story')await story(P());else if(r){await photo(n.n);W.focus(P().pos)}}
// ---- 景点介绍与图鉴 ----
const AK='binwei-spots';let album=[],tell=true;try{const a=JSON.parse(localStorage.getItem(AK));if(a){album=[...new Set((a.got||[]).map(k=>k==='科技园'?'ViTrox':k))].filter(k=>SPOT[k]);tell=a.tell!==false}}catch(e){}
const keep=()=>{try{localStorage.setItem(AK,JSON.stringify({got:album,tell}))}catch(e){}}, SK=Object.keys(SPOT);
const zoneOf=k=>{const n=N.find(n=>n.n===k);return n.zn?ZONES[n.zn].n:({ '合您广场':'北海滩','皇后湾广场':'东南岛','The Waterfront Shoppes':'东南岛','双威嘉年华广场':'威中','Design Village':'威南','明德正校':'威中','ViTrox':'威南','ViTrox College':'威南','光大':'乔治市','槟岛码头':'乔治市','夜市':'北海滩','国家公园':'北海滩','极乐寺':'山区','升旗山':'山区','榴梿园':'浮罗山背','槟城机场':'东南岛','北海中环':'威北','大山脚火车站':'威中','稻田乐园':'威北','瓜埠码头':'兰卡威','免税购物城':'兰卡威','兰卡威机场':'兰卡威','兰卡威缆车':'兰卡威','巨鹰广场':'兰卡威','亚罗士打塔':'吉打','查希尔清真寺':'吉打','稻米博物馆':'吉打','瓜拉吉打码头':'吉打','日莱峰':'吉打','布央谷':'吉打','乌鲁乐岗温泉':'吉打内陆','佩杜湖':'吉打内陆','皇家柏隆':'霹雳内陆','天猛莪湖':'霹雳内陆','北方大学':'吉打','红土坎码头':'霹雳','安顺斜塔':'霹雳','锡矿博物馆':'霹雳','凯利古堡':'霹雳','三宝洞':'霹雳','怡保旧街场':'霹雳','乌布迪亚清真寺':'霹雳','玲珑谷':'霹雳','太平动物园':'霹雳' })[k]||'过海'};
const spot=k=>SPOT[k]?_`<div class="sp"><b>${SPOT[k][0]}</b><p>${SPOT[k][1]}</p><small>推荐：${SPOT[k][2]}</small></div>${k==='ViTrox'||k==='ViTrox College'?_('<button class="sm" data-r="story" style="width:100%">看创办故事</button>'):''}`:'';
// ViTrox 创办故事
async function story(p){let i=0;for(;;){const[k,t,d]=STORY[i],end=i===STORY.length-1;const v=await open(_`<div style="text-align:center"><img src="${pic.story[k]}" alt="" style="width:min(230px,60vw);aspect-ratio:1"><p style="color:var(--soft)">第 ${i+1} 幕，共 ${STORY.length} 幕</p><h2>${t}</h2></div><p style="font-size:17px">${d}</p>${end?_('<p style="color:var(--soft);font-size:14px">资料来自 ViTrox 官网和公开报道。</p>'):''}`,[i?[_('上一幕'),-1,'alt']:[_('关闭'),0,'alt'],[end?_('说完了'):_('下一幕'),1]]);if(!v)return;if(end&&v>0)break;i+=v}
 if(S&&p&&!p.sty){p.sty=1;gain(p,30);luck(p,1);await say(p,_('听完创办故事，深受鼓舞！得 30 点券，运气升一级。'),900)}}
async function visit(p,n){if(p.ai||W.instant||!SPOT[n.n]||album.includes(n.n))return;album.push(n.n);keep();p.pts+=15;sfx.build();const z=zoneOf(n.n),all=SK.filter(k=>zoneOf(k)===z),full=all.every(k=>album.includes(k));if(full)p.pts+=60;hud();
 if(!W.instant&&tell)W.closeup(n.n,.2);
 if(!tell)return say(p,_`盖到${n.n}的景点章，得 15 点券。`,600);
 const v=await open(_`<div class="st"><h2>${n.n}</h2><i>到此一游</i></div><p>${sub(n)}</p>${spot(n.n)}<p>第一次来，得 15 点券。图鉴 ${album.length}/${SK.length}${full?_`。集满${z}，再得 60 点券！`:''}</p>`,[[_('以后不自动介绍'),'x','alt'],[_('看特写'),'z','alt'],[_('继续'),1]]);if(v==='z')await photo(n.n);if(v==='story')await story(p);if(v==='x'){tell=false;keep()}W.focus(p.pos);await W.wait(250)}
// 全屏特写
function photo(k){W.closeup(k,.04);const c=$('cap'),h=$('hud').hidden,t=$('title').style.visibility;$('hud').hidden=true;$('title').style.visibility='hidden';c.innerHTML=_`<span><b>${SPOT[k]?SPOT[k][0]:k}</b><small>拖动旋转，双指缩放</small></span><button class="btn">${_('关闭')}</button>`;c.hidden=false;return new Promise(r=>{const b=c.querySelector('button');b.onclick=()=>{sfx.tap();c.hidden=true;$('hud').hidden=h;$('title').style.visibility=t;r()};if(NET.on)setTimeout(()=>b.isConnected&&!c.hidden&&b.click(),20000)})}
async function guide(){let y=0;for(;;){const zs=[...new Set(SK.map(zoneOf))],pr=open(_`<h2>槟城景点图鉴</h2><p>已盖章 ${album.length}/${SK.length}。没去过的也可以先看，点一个地方就带你飞过去。</p>${zs.map(z=>{const a=SK.filter(k=>zoneOf(k)===z);return _`<h3>${z} <small>${a.filter(k=>album.includes(k)).length}/${a.length}</small></h3><div class="ls">${a.map(k=>_`<button data-r="${k}"><span>${SPOT[k][0]}<small>${k}</small></span>${album.includes(k)?_('<b class="up">已盖章</b>'):''}</button>`).join('')}</div>`}).join('')}`,back);sheet.scrollTop=y;let last=0;sheet.onscroll=()=>last=sheet.scrollTop;const k=await pr;sheet.onscroll=null;y=last;if(typeof k!=='string')return;
  const t=$('title').hidden;$('title').style.visibility='hidden';W.closeup(k,.2);const r=await open(_`<h2>${k}</h2><p>${sub(N.find(n=>n.n===k))}</p>${spot(k)}`,[[_('关闭'),0,'alt'],[_('看特写'),'z','alt'],[_('回图鉴'),1]]);if(r==='z')await photo(k);if(r==='story')await story(S&&!$('hud').hidden?P():null);$('title').style.visibility='';if(t)W.focus(P().pos);else W.title();if(!r)return}}
const up=v=>{const d=Math.round((v-1)*100);return`<b class="${d>=0?'up':'dn'}">${d>=0?'+':''}${d}%</b>`};
const kd=n=>_`<p>地价比开局 ${up(lx(n))}</p>`+kd0(n);
const kd0=n=>n.k?_`<p style="display:flex;gap:8px;align-items:center"><i class="dot" style="--c:${KIND[n.k].c};outline:2px solid #8a7a70"></i><span><b>${KIND[n.k].n}地段：</b> ${KIND[n.k].d}</span></p>`:'';
const table=n=>kd(n)+(n.t==='ent'?_`<div class="kv">${[1,2,3,4,5,6,7,8,9,10,11,12].slice(0,N.filter(m=>m.on&&m.t==='ent').length).map(k=>_`<span>同一地主有 ${k} 家</span><b>${RM(Math.round(ENT[k]*rx(n)/10)*10)}</b>`).join('')}</div>`:_`<div class="kv">${KIND[n.k].lv.map((v,l)=>_`<span class="${S.land[n.id]&&S.land[n.id].l===l?'on':''}">${v}过路费</span><b>${RM(rentAt(n,l,1))}</b>`).join('')}<span>每加盖一层</span><b>${RM(upCost(n))}</b>${KIND[n.k].inc?_`<span>每层每月收入</span><b>${RM(Math.round(n.p*KIND[n.k].inc*px()/10)*10)}</b>`:''}</div><p>同区每多一块自己的地，过路费加两成半。</p>`);
async function rich(sel){const p=S.pl[sel??S.ti],r=alive().sort((a,b)=>total(b)-total(a)),ls=lands(p);const v=await open(head(face(p),ch(p).n,`${ch(p).job}${p.god?_`，${GODS[p.god.k].n}附身 ${p.god.left} 回合`:''}`,ch(p).c)+_`<div class="kv"><span>总资产${p.dead?'':_`，第 ${r.indexOf(p)+1} 名`}</span><b>${RM(total(p))}</b><span>现金</span><b>${RM(p.cash)}</b><span>存款</span><b>${RM(p.bank)}</b><span>股票</span><b>${RM(stockV(p))}</b><span>运气</span><b>${LUCK[lk(p)+3]}</b><span>每月收入</span><b>${RM(income(p))}</b><span>点券</span><b>${p.pts}</b><span>交通工具</span><b>${VEH[p.veh].n}</b></div><b>地产 ${ls.length} 处</b><div class="tags">${ls.map(n=>_`<i>${n.n} ${n.t==='land'?lvn(n,S.land[n.id].l):_('企业')}</i>`).join('')||_('<i>还没有</i>')}</div><div class="ls">${S.pl.filter(q=>q!==p).map(q=>_`<button data-r="${q.i}"><img src="${face(q)}" alt=""><span>${ch(q).n}<small>${q.dead?_('破产'):_`总资产 ${RM(total(q))}`}</small></span></button>`).join('')}</div>`,back);if(typeof v==='string')return rich(+v)}
const spark=h=>{const a=h.slice(-16),lo=Math.min(...a),hi=Math.max(...a)||1;return _`<svg width="64" height="30" viewBox="0 0 64 30" style="flex:none"><polyline fill="none" stroke="${a[a.length-1]>=a[0]?'#c4203c':'#12774a'}" stroke-width="2.5" points="${a.map((v,i)=>`${2+i*60/(a.length-1||1)},${27-(v-lo)/(hi-lo||1)*24}`).join(' ')}"/></svg>`};
function trade(p,i,q){const s=S.stk[i];if(q>0){q=Math.min(q,Math.floor((p.cash+p.bank)/s.p/100)*100);if(q<=0)return;take(p,q*s.p);p.st[i]+=q}else{q=Math.min(-q,p.st[i]);p.st[i]-=q;p.bank+=Math.round(q*s.p)}}
async function stocks(){const p=P();let v;for(;;){v=await open(_`<h2>槟城股市</h2>`+hint('stk',_('低价买，高价卖。每月还会派息。'))+_`<p>可用 ${RM(p.cash+p.bank)}，每手 100 股。卖出的钱进存款，月底派息 2%。公司都是虚构的。</p><div class="ls">${S.stk.map((s,i)=>{const c=(s.p/s.h[s.h.length-2]-1)*100||0;return _`<div style="flex-wrap:wrap"><span>${STOCKS[i]}<small>持有 ${p.st[i]} 股</small></span>${spark(s.h)}<b class="${c>=0?'up':'dn'}">${s.p.toFixed(2)}<small class="${c>=0?'up':'dn'}">${c>=0?'+':''}${c.toFixed(1)}%</small></b><div style="display:flex;gap:6px;width:100%"><button class="sm" style="flex:1" data-r="${i},100" ${p.cash+p.bank<s.p*100?'disabled':''}>买 1 手</button><button class="sm" style="flex:1" data-r="${i},500" ${p.cash+p.bank<s.p*100?'disabled':''}>买 5 手</button><button class="sm w" style="flex:1" data-r="${i},-999999" ${p.st[i]?'':'disabled'}>全部卖出</button></div></div>`}).join('')}</div>`,back);if(typeof v!=='string')return;const y=sheet.scrollTop,[i,q]=v.split(',').map(Number);trade(p,i,q);sfx.coin();hud();requestAnimationFrame(()=>sheet.scrollTop=y)}}
const notice=()=>open(_`<h2>免责声明</h2>${NOTICE.map(q=>`<h3>${tr(q[0])}</h3><p style="font-size:15px;line-height:1.65">${tr(q[1])}</p>`).join('')}`,[[_('知道了'),0]]);
const menu=()=>NET.quiet(menu0);
async function menu0(){const v=await open(_('<h2>菜单</h2>'),[[_('景点图鉴'),'g','alt'],[_('美食图鉴'),'f','alt'],[_('物价行情'),'p','alt'],[_('ViTrox 创办故事'),'v','alt'],[_('世界旅客'),'w','alt'],[_('交通工具'),'m','alt'],[tell?_('关掉自动介绍'):_('打开自动介绍'),'t','alt'],...(NET.on?[]:[[_('衣橱'),'c','alt']]),[lite==='1'?_('关掉省电画质'):_('打开省电画质'),'e','alt'],[_('本局规则'),'r','alt'],[skip?_('电脑回合：自动快进'):_('电脑回合：正常播放'),'k','alt'],...(NET.on?[]:[[_('小考题库'),'z','alt']]),[_('怎么玩'),'h','alt'],[_('免责声明'),'d','alt'],[_('最近发生的事'),'l','alt'],[sound?_('关掉声音'):_('打开声音'),'s','alt'],[NET.on?_('离开房间'):_('回到标题'),'q','alt'],...(NET.on?[]:[[_`${'语言'}: ${LN.find(l=>l[0]===LANG)[1]}`,'x','alt']]),[_('继续玩'),0]]);if(v==='x'){const l=await open(_('<h2>语言</h2>'),LN.map(([k,t])=>[t,k,k===LANG?'':'alt']));if(l)setLang(l)}if(v==='k'){skip=skip?0:1;try{localStorage.setItem('binwei-skip',skip?'1':'0')}catch(e){}await say(null,skip?_('电脑回合会自动快进，和你有关的事才停下来。'):_('电脑回合改回正常播放。'),900)}if(v==='h')await help();if(v==='d')await notice();if(v==='c')await closet(P().ch);if(v==='z')await banks();if(v==='e')setLite(lite!=='1');if(v==='r')await open(ruleCard(),back);if(v==='g')await guide();if(v==='f')await foods();if(v==='p')await prices();if(v==='v')await story(P());if(v==='w')await world();if(v==='m')await rides();if(v==='t'){tell=!tell;keep()}if(v==='l')await open(_`<h2>最近发生的事</h2><div class="ls">${S.log.slice(0,24).map(t=>_`<div><span>${t}</span></div>`).join('')}</div>`,back);if(v==='s')sound=!sound;if(v==='q'&&NET.on){if(await open(_('<h2>离开房间？</h2><p>你走了以后，电脑会代你玩。房主离开的话，大家都要停下来。</p>'),[[_('留下'),0,'alt'],[_('离开房间'),1]]))NET.leave()}else if(v==='q'&&await open(_('<h2>回到标题？</h2><p>进度已经存在这台设备，可以从标题继续。</p>'),[[_('留下'),0,'alt'],[_('回到标题'),1]]))location.reload()}
const help=async()=>{if(await helpText()==='t'&&!NET.on){tips=tips.filter(k=>k==='x');if(act)await coach()}};
const helpText=()=>open(_`<h2>怎么玩</h2><p><b>目标：</b>让对手破产，或者时间到时总资产最高。</p><p><b>走路：</b>掷骰子前进。光大、峇六拜、大山脚有岔路，可以自己选。开局骑摩多，最多掷两粒；换国产车能掷三粒。</p><p><b>交通工具：</b>步行、脚车、摩多和国产车各有好处，到卡片行更换。掷骰前也可以叫车：Grab 车去前方 10 格内任何一格，Rapid On-Demand 在同一区内最便宜，德士全槟城都到。</p><p><b>地产：</b>停在空地可以买，再停一次，或经过光大时，可以付费加盖，最高五层。同区地越多，收得越多。</p><p><b>点券：</b>到卡片行换卡片和车。每回合掷骰前都能用卡片。</p><p><b>地段用途：</b>商业过路费稳定；住宅加盖便宜，每月收租；酒店过路费最高；工厂每月生产赚钱；公园拉高同区其他地段的过路费，来玩的人运气会变好。</p><p><b>工业区：</b>峇央峇鲁、北海和峇都交湾各有一个。拥有两个，生产收入多五成；三个全拿，收入加倍。</p><p><b>广场：</b>地图上有八座广场，停下来就要消费，每样东西都有好处，节日期间全场五折。大山脚的明德正校可以参观或捐款。</p><p><b>渡轮：</b>经过槟岛码头或北海时可以买票上船，过海到对岸，或转火车去大山脚。雷雨会停航。</p><p><b>火车：</b>经过大山脚火车站，或停在其他有火车站的格子时，可以搭火车，最远到怡保和亚罗士打。买下车站就能免费搭，还能收别人的车费。</p><p><b>兰卡威：</b>从槟岛码头坐快船，或从槟城机场搭飞机。岛上自成一圈，加盖便宜两成，免税购物城全年五折，每次经过瓜埠码头领环岛奖金。想回来，就到码头或机场。</p><p><b>吉打：</b>在稻田乐园选「北上吉打」，绕亚罗士打一圈再回到威北，也可以搭火车，或者在「叫车」选「自己开车」走南北大道。每次经过亚罗士打领奖金，每块吉打的地每月多收米粮钱。瓜拉吉打有船去兰卡威。</p><p><b>霹雳：</b>在 Design Village 选「南下霹雳」，走一圈海岸、怡保和太平，再回到高渊，也可以搭火车或自己开车去。经过怡保有白咖啡和奖金；霹雳每块地每月收锡矿钱，锡价每月不同。</p><p><b>世界旅客：</b>停在槟城机场，会有世界各地的旅客到访。你决定带他们去哪一区，那里的过路费会涨 3 回合。机场主人每班飞机都能收降落费，雷雨时航班延误。</p><p><b>资产总结：</b>每个月初公布大家的资产。每人都能打开一份神秘礼物，资产成长最快的是本月之星，有特写表扬，礼物加倍。</p><p><b>每局不同：</b>开局会抽一条特别规则，电脑对手也各有性格。中途会有突发事件，地上和地底都有宝箱。</p><p><b>日夜：</b>每回合换一个时段。傍晚商业地段过路费较高，夜晚酒店和商业较高，工厂和公园较低。</p><p><b>快玩：</b>一共 12 回合。每人先有三块盖好一层的地，过路费较高，电脑走得较快。</p><p><b>碰面：</b>停在同一格会遇到对方，可以猜拳，输的给钱。</p><p><b>日期和天气：</b>每回合是 5 天，节日照日历发生。天气会影响步数和过路费，九月十月雨水最多。点左上角的日期可以看日历、下回合天气和天灾警报。</p><p><b>天灾：</b>水灾、滑坡和风暴会先有警报，火灾和地震没有。可以在日历里买保险，警报期间保费较贵。</p><p><b>物价：</b>每月初，东西、过桥费、薪水和地价都会调整。各区涨幅不同，盖的楼越多涨得越快，新闻也会影响。早买地、买对区，资产就会升值。左上角可以看行情。</p><p><b>美食：</b>地图上有七个美食站，每区菜色不同。吃了可能加运气、多走几步、过路费减半、得点券或赶走坏神明。吃过的菜收在美食图鉴里。</p><p><b>运气：</b>机会和命运都有好有坏，机会好事较多，命运比较难料。运气越高，越容易抽到好事。上香、好神明、答对小考会加运气，坏神明和地雷会减。倒霉过后运气会回升，每月也会慢慢回到平平。</p><p><b>神明：</b>路上的小神明碰到就会附身，有好有坏。</p><p><b>景点：</b>真人第一次停在一个地方，会看到景点介绍并得 15 点券。集满一区再得 60 点券，全部收在图鉴里。</p><p><b>看地图：</b>单指拖动，双指缩放，点任何一格看资料。</p>`,[[_('看新手教学'),'t','alt'],[_('关闭'),0]]);

// ---- 新手教学 ----
const PARAM=new URLSearchParams(location.search), BOOTH=PARAM.has('booth'), TK='binwei-tips';let tips=[];try{tips=JSON.parse(localStorage.getItem(TK))||[]}catch(e){}if(BOOTH)tips=[];
const seenTip=k=>tips.includes(k), markTip=k=>{if(!seenTip(k)){tips.push(k);if(!BOOTH)try{localStorage.setItem(TK,JSON.stringify(tips))}catch(e){}}};
// 第一次碰到某件事时，在卡片里多一行提示
const hint=(k,t)=>{if(seenTip(k)||W.instant)return'';markTip(k);return _`<p class="tip"><b>小提示：</b>${t}</p>`};
const GUIDE=[[null,'怎样算赢','买地、盖楼、收过路费。时间到时，总资产最高的人就是槟威大亨。'],['roll','掷骰子','点这里前进。停在空地可以买，停在自己的地可以加盖。'],['dn','骰子和叫车','想走远就多用一粒骰子。也可以叫车，直接去想去的地方。'],['b-card','卡片','掷骰子前可以用卡片，例如遥控骰子和免租卡。'],['tools','看地图','拖动画面可以到处看，点格子能看地价。最下面的按钮调快慢。'],['date','日期和天气','天气、日夜和节日会影响过路费。点一下看月历。']];
const STEP=[1,0,4].map(i=>GUIDE[i]).sort((a,b)=>GUIDE.indexOf(a)-GUIDE.indexOf(b)),LATER=[2,3,5];
// 第一回合只教三样，之后每回合教一样
function teach(){if(NET.on||seenTip('coach'))return;if(!seenTip('c0'))return coach(STEP,'c0');const k=LATER.findIndex(i=>!seenTip('c'+i));if(k<0)return markTip('coach');return coach([GUIDE[LATER[k]]],'c'+LATER[k])}
function coach(GUIDE_=GUIDE,key='coach'){const GUIDE=GUIDE_;return new Promise(done=>{let i=0;const c=$('coach'),h=$('hole'),b=$('cb');c.hidden=false;busy=true;const end=()=>{c.hidden=true;busy=false;markTip(key);removeEventListener('resize',show);done()},show=()=>{const[id,t,d]=GUIDE[i],r=id?$(id).getBoundingClientRect():null,H=innerHeight;if(r){Object.assign(h.style,{left:r.left-6+'px',top:r.top-6+'px',width:r.width+12+'px',height:r.height+12+'px'})}else Object.assign(h.style,{left:'50%',top:'-40px',width:'0px',height:'0px'});
   b.innerHTML=_`<h2>${t}</h2><p>${d}</p><div class="row"><button class="btn alt" data-k="x">跳过</button><button class="btn" data-k="n">${i===GUIDE.length-1?key==='c0'||key==='coach'?_('开始玩'):_('知道了'):_('下一个')}</button></div>`+(GUIDE.length>1?`<small>${i+1}/${GUIDE.length}</small>`:'');b.style.top=!r?'30%':r.top>H/2?'auto':Math.min(H-240,r.bottom+18)+'px';b.style.bottom=r&&r.top>H/2?H-r.top+18+'px':'auto'};
  b.onclick=e=>{const k=e.target.closest('[data-k]');if(!k)return;sfx.tap();if(k.dataset.k==='x'){markTip('coach');end()}else if(++i>=GUIDE.length)end();else show()};addEventListener('resize',show);show()})}

// ---- 金钱 ----
function take(p,v){v=Math.round(v);const c=Math.min(p.cash,v);p.cash-=c;p.bank-=v-c}
async function earn(p,v,at=p.pos){p.cash+=Math.round(v);sfx.coin();fl(at,'+'+RM(v),'#c9820c');hud()}
async function pay(p,v,to){v=Math.round(v);if(v<=0||p.dead)return;const need=()=>v-p.cash-p.bank;
 if(need()>0)for(let i=0;i<8&&need()>0;i++)if(p.st[i])trade(p,i,-999999);
 if(need()>0){const l=lands(p).sort((a,b)=>worth(a)-worth(b));for(const n of l){if(need()<=0)break;p.bank+=Math.round(worth(n)*.6);delete S.land[n.id];W.setLand(n.id);await say(p,_`周转不灵，六折卖掉${n.n}。`,700)}}
 const got=Math.min(v,p.cash+p.bank),broke=got<v;take(p,got);if(to)to.cash+=got;sfx.pay();fl(p.pos,'-'+RM(got),'#c4203c');hud();if(broke)await bust(p)}
async function bust(p){p.dead=1;p.god=null;for(const n of lands(p)){delete S.land[n.id];W.setLand(n.id)}sfx.bad();await say(p,_`破产了！${ch(p).q.lose}`,1800);await W.flyOff(p.i);W.burst(p.pos,['#ffc93c','#fff'],20);hud()}
async function build(p,n,free){const d=S.land[n.id];if(!d||d.l>=5)return;if(!free)take(p,upCost(n));d.l++;sfx.build();W.burst(n.id,['#ffc93c','#fff',ch(p).c]);await W.setLand(n.id,d.l,ch(p).c,1);hud()}
async function own(p,n,l=0){S.land[n.id]={o:p.i,l};sfx.build();W.burst(n.id,[ch(p).c,'#ffc93c','#fff']);await W.setLand(n.id,l,ch(p).c,1);hud();if(n.k==='ind'&&chain(p)>1){sfx.win();W.react(p.i,'dance');await say(p,chain(p)>2?_('三个工业区到手，产业链完成！工业区收入加倍。'):_('产业链连上两个工业区，生产收入多五成！'),1100)}}
async function setGod(p,k){p.god={k,left:7};luck(p,GODS[k].good?1:-1);GODS[k].good?sfx.build():sfx.bad();hud();if(!p.ai&&!W.instant)await open(head(pic.god[k],_`${GODS[k].n}附身`,_`${GODS[k].d}，维持 7 回合。`,GODS[k].c),[[_('知道了'),1]]);else await say(p,_`${GODS[k].n}附身，${GODS[k].d}。`)}
async function send(p,where,t=3){p.stay={w:where,left:t};{const q=where==='hosp'?HOSP:JAIL;if(N[q].on)p.pos=q}W.place(p.i,p.pos,p.veh);W.focus(p.pos);hud();await W.wait(500)}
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
const upg=p=>lands(p).filter(n=>n.t==='land'&&S.land[n.id].l<5),idle=()=>N.filter(n=>n.on&&n.t==='land'&&!S.land[n.id]);
async function present(p,big){if(NET.on)return NET.gifts([p],big);const g=pick(GIFT.filter(q=>!q[3]||q[3](p)));if(!p.ai&&!W.instant){await open(_`<div class="ct"><h2>${big?_('本月之星加送一份！'):_`${ch(p).n}的神秘礼物`}</h2><p>三个盒子，选一个打开。</p></div><div class="gf">${[0,1,2].map(i=>_`<button data-r="${i}" aria-label="${_('神秘礼物')}"><img src="${pic.gift[i]}" alt=""></button>`).join('')}</div>`);sfx.win();W.burst(p.pos,['#ffc93c','#d8336b','#0f7f80','#fff'],36);
  await open(_`<div class="ct"><img src="${pic.gift[3]}" alt=""><h2>${g[0]}</h2><p>${g[1]}</p></div>`,[[_('收下'),1]])}
 else await say(p,_`打开神秘礼物，得到${g[0]}！`,big?900:500);await g[2](p);hud()}
async function praise(p,t,why,btn,los){W.star(p.i,los);sfx.win();for(let i=0;i<4;i++)if(!W.instant)setTimeout(()=>W.burst(p.pos,['#ffc93c','#d8336b','#0f7f80','#fff'],34),i*420);if(W.instant)return;await W.wait(900);veil.style.background='none';await open(_`<div class="ct"><h2>${t}</h2><p style="font-size:20px"><b>${ch(p).n}</b></p><p>${why}</p></div>`,[[btn,1]]);veil.style.background='';W.unstar();W.focus(p.pos)}
async function report(){const a=alive().sort((x,y)=>total(y)-total(x)),old=S.nw,tt=titles();S.nw=Object.fromEntries(S.pl.map(p=>[p.i,total(p)]));if(a.length<2)return;
 const gr=p=>old&&old[p.i]>0?total(p)/old[p.i]:total(p),s=[...a].sort((x,y)=>gr(y)-gr(x))[0],hum=a.some(p=>!p.ai)&&!W.instant;
 if(hum){await open(_`<h2>上个月资产总结</h2>${chart(a,old,tt)}`,[[_('看看谁是本月之星'),1]]);await praise(s,_`本月之星：${tt[s.i][0]}`,_`${tt[s.i][1]}${old?_`这个月资产成长最快，现在有 ${RM(total(s))}。`:''}`,_('掌声鼓励！'))}
 if(NET.on)await NET.gifts(a,0);else for(const p of a)await present(p,0);await present(s,1)}
// ---- 世界旅客 ----
const WK='binwei-world';let met=[];try{met=(JSON.parse(localStorage.getItem(WK))||[]).filter(c=>WORLD.some(w=>w[0]===c))}catch(e){}
const zones=()=>Object.keys(ZONES).filter(z=>N.some(n=>n.on&&n.zn===z)),wishes=()=>{const z=zones();return WISH.filter(q=>z.includes(q[1]))};
function crowd(z,city,wish){S.tour={z,x:wish[1]===z?2:1.5,left:3,c:city};W.tour(z)}
const fee=n=>{const o=owner(n.id);if(!o)return 0;const f=cost(200);o.cash+=f;fl(n.id,'+'+RM(f),'#c9820c');return f};
async function flight(p,n){const hum=!p.ai&&!W.instant;if(S.wx==='storm'){if(hum)await say(p,_('雷雨，航班延误。'),700);return}
 const w=pick(WORLD),q=pick(wishes()),mine=z=>lands(p).filter(m=>m.zn===z).reduce((a,m)=>a+rent(m),0);let z;
 if(!hum){z=zones().sort((a,b)=>mine(b)*(b===q[1]?2:1.5)-mine(a)*(a===q[1]?2:1.5))[0];if(!mine(z))z=q[1]}
 else{sfx.jet();$('bar').hidden=true;await W.landing();sfx.build();const nw=!met.includes(w[0]);if(nw){met.push(w[0]);try{localStorage.setItem(WK,JSON.stringify(met))}catch(e){}p.pts+=15;if(met.length===WORLD.length)p.pts+=100}
  await open(_`<div style="text-align:center"><img src="${pick(pic.trav)}" alt="" style="width:min(300px,82%);margin:-6px auto -4px;display:block"><h2>${w[1]}</h2><p>${w[0]}的旅客到槟城了！他们${q[0]}。</p>${nw?_`<p>第一次遇见，得 15 点券。世界旅客 ${met.length}/${WORLD.length}</p>`:''}</div>`,[[_('欢迎光临！'),1]]);
  z=await open(_`<h2>带他们去哪一区？</h2><p>旅客会玩 3 回合，那一区的过路费上涨。对手的地也会涨，选对自己有利的。</p><div class="ls">${zones().map(k=>{const a=N.filter(m=>m.zn===k&&S.land[m.id]),me=a.filter(m=>S.land[m.id].o===p.i).length;return _`<button data-r="${k}"><span>${ZONES[k].n}<small>${_`你有 ${me} 块，对手有 ${a.length-me} 块`}</small></span><b>${k===q[1]?_('最想去 +100%'):'+50%'}</b></button>`}).join('')}</div>`);W.leave()}
 crowd(z,w[0],q);const f=fee(n),t=cost(300);p.cash+=t;fl(p.pos,'+'+RM(t),'#c9820c');hud();W.focus(p.pos);
 await say(p,_`${w[0]}的旅客去${ZONES[z].n}玩，那里过路费涨 ${S.tour.x===2?100:50}%，我得小费 ${RM(t)}。`,1300);if(f)await say(owner(n.id),_`机场收到降落费 ${RM(f)}。`,700)}
async function visitors(){if(S.tour&&--S.tour.left<=0){S.tour=null;W.tour(null);await say(null,_('世界旅客回家了，过路费恢复正常。'),800)}
 else if(!S.tour&&S.day>1&&S.wx!=='storm'&&R(100)<(S.rule==='tour'?45:12)){const w=pick(WORLD),q=pick(wishes());crowd(q[1],w[0],q);const n=N.find(m=>m.n==='槟城机场'),f=fee(n);await say(null,_`${w[0]}的航班抵达槟城！旅客${q[0]}，${ZONES[q[1]].n}过路费涨 100%。`,1600);if(f)await say(owner(n.id),_`机场收到降落费 ${RM(f)}。`,700)}}
const world=()=>open(_`<h2>世界旅客</h2><p>停在槟城机场就能迎接他们。已遇见 ${met.length}/${WORLD.length}，全部遇见再得 100 点券。</p><div class="ls">${WORLD.map(w=>_`<div><span>${met.includes(w[0])?w[0]:'?'}<small>${met.includes(w[0])?w[1]:_('还没遇见')}</small></span></div>`).join('')}</div>`,back);
// ---- 叫车 ----
const linked=n=>[...new Set([...n.next,...N.filter(m=>m.on&&m.next.includes(n.id)).map(m=>m.id)])];
// 路线：ahead=只往前走，否则两个方向都可以；不走渡轮
function routes(from,ahead,max=99){const pr={[from]:-1},d={[from]:0},q=[from];while(q.length){const a=q.shift();if(d[a]>=max)continue;for(const b of ahead?N[a].next:linked(N[a]))if(!(b in pr)&&!N[b].fer){pr[b]=a;d[b]=d[a]+1;q.push(b)}}return{d,to:t=>{const o=[];for(let a=t;a!==from;a=pr[a])o.unshift(a);return o}}}
const surge=()=>S.wx==='storm'?2:S.wx==='rain'?1.5:1, cabFare=(k,n)=>Math.round(cost(CAB[k].b+CAB[k].s*n)*(k==='grab'?surge():k==='own'&&P().veh===1?.5:1)/10)*10;
const canDrive=p=>p.veh===1||p.veh===2;
const cabTo=(p,k)=>{if(k==='own'){const r=routes(p.pos,false);return{l:canDrive(p)?N.filter(n=>HWY.includes(n.n)&&n.id!==p.pos&&n.id in r.d).map(n=>n.id).sort((a,b)=>r.d[a]-r.d[b]):[],r}}if(k==='rapid'&&['lk','kd','pk','ki','pi'].includes(zoneOf2(N[p.pos])))return{l:[],r:routes(p.pos,false)};const r=routes(p.pos,k==='grab',k==='grab'?10:99),z=zoneOf2(N[p.pos]);let l=Object.keys(r.d).map(Number).filter(i=>i!==p.pos&&!N[i].sea&&(k!=='rapid'||zoneOf2(N[i])===z));if(k!=='grab')l=l.filter(i=>!['chance','fate','news','toll','jail'].includes(N[i].t));l.sort((a,b)=>r.d[a]-r.d[b]);return{l,r}};
// 没有分区的格子，看最近的地段属于哪一区
const zoneOf2=n=>{if(n.zn)return n.zn;if(n.sea)return null;let b=null,q=1e9;for(const m of N)if(m.zn){const e=Math.hypot(m.x-n.x,m.z-n.z);if(e<q){q=e;b=m.zn}}return b};
const lotInfo=(p,i)=>{const n=N[i],o=owner(i);return n.t==='land'||n.t==='ent'?o?o===p?_('自己的'):_`${ch(o).n}的，过路费 ${RM(rent(n))}`:_`空地，售价 ${RM(price(n))}`:sub(n)};
async function hail(p){busy=true;try{for(;;){const v=await open(_`<h2>叫车</h2><p>这回合不掷骰子，直接坐车去目的地。坐完要等 3 回合才能再叫。</p><div class="ls">${Object.keys(CAB).map(k=>{const c=CAB[k],{l,r}=cabTo(p,k),lo=l.length?cabFare(k,r.d[l[0]]):0;return _`<button data-r="${k}" ${!l.length||p.cash+p.bank<lo?'disabled':''}><img src="${pic.veh[k==='own'&&canDrive(p)?p.veh:c.k]}" alt=""><span>${c.n}<small>${c.d}</small></span><b>${l.length?_`${RM(lo)} 起`:k==='own'&&!canDrive(p)?_('没有车'):_('没有服务')}</b></button>`}).join('')}</div>`,[[_('不叫了'),0,'alt']]);if(typeof v!=='string')return;
  const{l,r}=cabTo(p,v),t=await where(v==='grab'&&surge()>1?_`去哪里？下雨加价 ${surge()} 倍`:_('去哪里？'),l.filter(i=>p.cash+p.bank>=fareTo(v,r.d[i],i)).sort((x,y)=>v==='taxi'?hotX(N[y])-hotX(N[x]):0),i=>`${hotX(N[i])>1?_('热潮')+' ':''}${RM(fareTo(v,r.d[i],i))}${LANG==='zh'?'，':', '}${lotInfo(p,i)}`);if(t<0)continue;const a=act;act=null;a({k:v,path:r.to(t),f:fareTo(v,r.d[t],t)});return}}finally{busy=false}}
async function cab(p,g){const c=CAB[g.k];p.cab=4;take(p,g.f);fl(p.pos,'-'+RM(g.f),'#c4203c');hud();let path=g.path;if(g.k==='rapid'&&R(4)===0){const q=cabTo(p,'rapid').l.filter(i=>i!==path[path.length-1]);if(q.length){await say(p,_('司机要先送别的乘客，在前一站下车。'),800);path=routes(p.pos,false).to(pick(q))}}
 await say(p,g.k==='own'?_`开车上南北大道，去${N[path[path.length-1]].n}，路费 ${RM(g.f)}。`:_`搭${c.n}去${N[path[path.length-1]].n}，车费 ${RM(g.f)}。`,600);sfx.dice();W.ride(p.i,g.k==='own'?p.veh:c.k);W.moving(true);const ms=Math.max(60,Math.min(190,3400/path.length));
 for(const to of path){await W.hop(p.i,to,ms);p.pos=to;if(g.k==='grab'){if(N[to].t==='start')await earn(p,wage());if(S.trap[to]==='block'){delete S.trap[to];W.setTrap(to);sfx.bad();await say(p,_('碰到路障，停下来了。'),700);break}}}
 W.moving(false);await W.settle(p.i,p.pos);W.ride(p.i,p.veh);W.focus(p.pos);await W.wait(250);await land(p);if(!p.dead)wane(p)}
// 电脑叫 Grab：前方有买得起的空地或能加盖的地
const fareTo=(k,d,i)=>Math.round(cabFare(k,d)*(k==='taxi'&&hotX(N[i])>1?.3:1)/10)*10;
function aiCab(p){if(S.hot&&!p.cab&&p.cash+p.bank>5000*px()&&zoneOf2(N[p.pos])!==S.hot&&R(100)<9){const{l,r}=cabTo(p,'taxi'),g=l.filter(i=>hotX(N[i])>1&&N[i].t==='land'&&(!owner(i)||owner(i)===p));if(g.length){const t=pick(g);return{k:'taxi',path:r.to(t),f:fareTo('taxi',r.d[t],t)}}}if(p.cab||p.cash+p.bank<6000*px()||R(100)>12)return null;if(canDrive(p)&&!['kd','pk','ki','pi'].includes(zoneOf2(N[p.pos]))&&R(3)===0){const q=cabTo(p,'own'),k=q.l.filter(i=>['kd','pk','ki','pi'].includes(N[i].zn));if(k.length){const t=pick(k);return{k:'own',path:q.r.to(t),f:cabFare('own',q.r.d[t])}}}const{l,r}=cabTo(p,'grab'),g=l.filter(i=>{const n=N[i],o=owner(i);return(n.t==='land'||n.t==='ent')&&(!o?price(n)<(p.cash+p.bank)*.5:o===p&&n.t==='land'&&S.land[i].l<5&&upCost(n)<(p.cash+p.bank)*.4)});if(!g.length)return null;const t=pick(g);return{k:'grab',path:r.to(t),f:cabFare('grab',r.d[t])}}
const rides=()=>open(_`<h2>交通工具</h2><p>自己的车到卡片行用点券换。叫车每回合都能用，坐完等 3 回合。</p><div class="ls">${[0,...SHOPV].map(i=>_`<div><img src="${pic.veh[i]}" alt=""><span>${VEH[i].n}<small>${VEH[i].f}</small></span></div>`).join('')}${Object.values(CAB).map(c=>_`<div><img src="${pic.veh[c.k]}" alt=""><span>${c.n}<small>${c.d}</small></span></div>`).join('')}<div><span>渡轮和火车<small>码头、北海和火车站才有，经过时可以买票。</small></span></div></div>`,back);
// ---- 走路 ----
async function choose(p){const n=N[p.pos];if(n.next.length<2)return n.next[0];if(p.ai||W.instant)return n.n==='稻田乐园'?n.next[R(100)<48?1+R(n.next.length-1):0]:n.n==='Design Village'?n.next[R(100)<48?1:0]:n.n==='The Waterfront Shoppes'?n.next[R(100)<35?1:0]:pick(n.next);W.ring(n.next);const v=await open(_`<h2>${n.n}路口，走哪边？</h2><div class="ls">${n.next.map((id,i)=>_`<button data-r="${id}"><span>${n.ways[i]}<small>下一站 ${N[id].n}</small></span></button>`).join('')}</div>`+hint('fork',_('黄圈标出下一站。不同的路会经过不同的区。')));W.ring([]);return+v}
async function walk(p,k){W.moving(true);for(let i=k;i>0&&!p.dead;i--){const to=await choose(p);sfx.hop();await W.hop(p.i,to,p.veh?190:290);p.pos=to;const n=N[to];
  const g=S.gods.findIndex(q=>q.at===to);if(g>=0){const k=S.gods[g].k;S.gods.splice(g,1);W.setGods(S.gods);await setGod(p,k)}
  const bx=(S.box||[]).indexOf(to);if(bx>=0){S.box.splice(bx,1);W.setBoxes(S.box);await chest(p,_('捡到宝箱！'))}
  if(n.t==='start'){await earn(p,wage());await say(p,_`经过光大，领薪水 ${RM(wage())}。`,600);await bonus(p)}
  if(S.trap[to]==='block'){delete S.trap[to];W.setTrap(to);sfx.bad();await say(p,_('碰到路障，停下来了。'),700);break}
  if(n.t==='bank'&&i>1)await bank(p);
  if((n.key==='dock'||n.key==='bw')&&await board(p,n))break;
  if(n.key==='ipoh'){p.boost=1;await earn(p,cost(700));await say(p,_`经过怡保，喝了白咖啡，下回合多走 3 步，领奖金 ${RM(cost(700))}。`,600)}
  if(n.key==='alor'){await earn(p,cost(1000));await say(p,_`经过亚罗士打，米乡丰收，领奖金 ${RM(cost(1000))}。`,600)}
  if((['lkp','lka','kkd'].includes(n.key)||n.n==='槟城机场')&&await ports(p,n))break;
  if((n.key==='rail'||(i===1&&STN.some(s=>s.n===n.n)))&&await rail(p,n))break}
 W.moving(false);await W.settle(p.i,p.pos)}
async function bonus(p){const a=lands(p).filter(n=>n.t==='land'&&S.land[n.id].l<5).sort((x,y)=>y.p-x.p),f=p.cash+p.bank;if(!a.length)return;let id;if(p.ai||W.instant)id=f-upCost(a[0])>2000*px()?a[0].id:-1;else id=await where(_('加盖一块自己的地？'),a.filter(n=>upCost(n)<=f).map(n=>n.id),i=>_`${lvn(N[i],S.land[i].l)} 变 ${lvn(N[i],S.land[i].l+1)}，${RM(upCost(N[i]))}`);if(id>=0){W.focus(id);await W.wait(350);await build(p,N[id]);await W.wait(450);W.focus(p.pos)}}
// ---- 渡轮模式 ----
const TRIP=[['看到乔治市的天际线，拍了好多照片，得 20 点券。',p=>gain(p,20)],['海豚跟着船游，运气升一级！',p=>luck(p,1)],['船上遇到老朋友，请你喝咖啡，下次多走 3 步。',p=>{p.boost=1}],['风平浪静，睡了个好觉。',()=>0],['帮游客指路，得到一张卡片。',p=>addCard(p,pick(Object.keys(CARDS)))]];
async function board(p,n){const LK=byKey('lkp').on,isle=n.key==='dock',hum=!p.ai&&!W.instant,a=cost(50),b=cost(150),id=k=>N.findIndex(m=>m.key===k);
 if(!byKey('bw').on)return false;if(S.wx==='storm'){if(hum)await say(p,_('雷雨太大，渡轮停航。'),700);return false}let v;
 if(hum){W.closeup('渡轮',.16);v=await open(_`<h2>${n.n}，要搭渡轮吗？</h2><p>上船后这回合就不再走了，到岸直接处理那一格。船上常有小惊喜。</p><div class="ls">${isle?_`<button data-r="bw" ${p.cash+p.bank<a?'disabled':''}><span>渡轮到北海<small>过海约一首歌的时间</small></span><b>${RM(a)}</b></button><button data-r="bm" ${p.cash+p.bank<b?'disabled':''}><span>渡轮加火车到大山脚<small>在北海中环转火车</small></span><b>${RM(b)}</b></button>${LK?_`<button data-r="lk" ${p.cash+p.bank<cost(250)?'disabled':''}><span>快船到兰卡威<small>${LKNOTE()}</small></span><b>${RM(cost(250))}</b></button>`:''}`:_`<button data-r="dock" ${p.cash+p.bank<a?'disabled':''}><span>渡轮到槟岛码头<small>直达乔治市</small></span><b>${RM(a)}</b></button>`}</div>`,[[_('不搭，继续走'),0,'alt']]);if(typeof v!=='string'){W.focus(p.pos);return false}}
 else{if(p.cash+p.bank<3000||R(100)>(isle?24:35))return false;v=isle?pick(LK?['bw','bm','lk']:['bw','bm']):'dock'}
 if(v==='lk')return cross(p,n,cost(250));
 take(p,v==='bm'?b:a);did(p).boat++;hud();sfx.horn();if(!hum)await say(p,_('搭渡轮去！'),500);$('bar').hidden=true;await W.sail(p.i,isle);
 const[t,f]=pick(TRIP);p.pos=id(v==='dock'?'dock':'bw');W.place(p.i,p.pos,p.veh);W.focus(p.pos);await say(p,t,1000);await f(p);hud();
 if(v==='bm'){await say(p,_('到北海中环转火车…'),700);await W.rail(p.i,'北海中环','大山脚火车站');p.pos=id('rail');W.place(p.i,p.pos,p.veh);W.focus(p.pos);await W.wait(700)}return true}
// ---- 兰卡威：坐船和搭飞机 ----
const LKNOTE=()=>_('现实中疫情后已停航，游戏里照样开船！');
const PAIR={kkd:'lkp',dock:'lkp',lkp:'dock',air:'lka',lka:'air'}, portOf=n=>n.key||'air', byKey=k=>k==='air'?N.find(m=>m.n==='槟城机场'):N.find(m=>m.key===k);
const SEA=[['海上看到海豚跳出水面，得 30 点券。',p=>gain(p,30)],['浪有点大，晕船了，运气降一级。',p=>luck(p,-1)],['船员教你看星星认方向，下次多走 3 步。',p=>{p.boost=1}],['在甲板上吹海风，运气升一级！',p=>luck(p,1)]],
 SKYT=[['靠窗位看到整片海岛，得 30 点券。',p=>gain(p,30)],['机上抽奖中了一张卡片！',p=>addCard(p,pick(Object.keys(CARDS)))],['行李晚到，买了新牙刷，花 RM60。',p=>pay(p,60)],['飞机早到，心情大好，运气升一级！',p=>luck(p,1)]];
async function cross(p,n,f,dest){const k=portOf(n),to=byKey(dest||PAIR[k]),kk=k==='kkd'||dest==='kkd',fly=k==='air'||k==='lka',out=to.key==='lkp'||to.key==='lka',o=k==='air'?owner(n.id):null;f=Math.min(f,Math.max(0,p.cash+p.bank));take(p,f);if(!fly)did(p).boat++;if(o&&o!==p){o.cash+=f;fl(n.id,'+'+RM(f),'#c9820c')}hud();fly?sfx.jet():sfx.horn();if(p.ai)await say(p,out?_('去兰卡威度假！'):kk?_('坐船去吉打！'):_('玩够了，回槟城！'),600);$('bar').hidden=true;await W.trip(p.i,fly,out,kk);
 p.pos=to.id;W.place(p.i,p.pos,p.veh);W.focus(p.pos);const[t,g]=pick(fly?SKYT:SEA);await say(p,t,1000);await g(p);hud();return true}
async function ports(p,n){if(n.key==='lmt')return false;if(!byKey(PAIR[portOf(n)]).on)return false;const k=portOf(n),fly=k==='air'||k==='lka',home=k==='lkp'||k==='lka',hum=!p.ai&&!W.instant,f=cost(fly?400:k==='kkd'?150:250);
 if(k==='lkp'){await earn(p,cost(800));await say(p,_`环岛一圈，领奖金 ${RM(cost(800))}。`,500)}
 if(S.wx==='storm'){if(hum)await say(p,fly?_('雷雨，航班延误。'):_('雷雨太大，渡轮停航。'),700);return false}
 if(!hum){if(R(100)>(home?45:9)||(!home&&p.cash+p.bank<4000))return false;return k==='lkp'&&R(2)?cross(p,n,cost(150),'kkd'):cross(p,n,f)}
 W.closeup(n.n,.16);
 if(k==='lkp'){const q=p.cash+p.bank,v=await open(_`<h2>${n.n}</h2><p>要坐船离开吗？上船后这回合就不再走了，到了直接处理那一格。</p><div class="ls"><button data-r="kkd"><span>${byKey('kkd').n}<small>${_('现实中每天都有船')}</small></span><b>${RM(Math.min(q,cost(150)))}</b></button><button data-r="dock"><span>${byKey('dock').n}<small>${LKNOTE()}</small></span><b>${RM(Math.min(q,f))}</b></button></div>`,[[_('不去，继续走'),0,'alt']]);if(typeof v!=='string'){W.focus(p.pos);return false}return cross(p,n,v==='kkd'?cost(150):f,v)}
 const to=byKey(PAIR[k]),own=k==='air'&&owner(n.id)===p,g=own?0:f,v=await open(_`<h2>${n.n}</h2><p>${fly?_`要搭飞机到${to.n}吗？`:_`要坐船到${to.n}吗？`}${_('上去后这回合就不再走了，到了直接处理那一格。')}</p>${fly?'':_`<p>${k==='kkd'?_('现实中也有这条船线，大约两个半小时。'):LKNOTE()}</p>`}`,[[_('不去，继续走'),0,'alt'],[g?_`出发 ${RM(Math.min(g,Math.max(0,p.cash+p.bank)))}`:_('免费出发'),1,'',!home&&p.cash+p.bank<g]]);if(!v){W.focus(p.pos);return false}return cross(p,n,g)}
// ---- 火车模式 ----
const RIDE=[['窗外是绿油油的稻田，拍了好多照片，得 20 点券。',p=>gain(p,20)],['邻座阿姨请你吃咸煎饼，运气升一级！',p=>luck(p,1)],['火车准时到站，心情好，下次多走 3 步。',p=>{p.boost=1}],['冷气太强，打了个喷嚏，运气降一级。',p=>luck(p,-1)],['捡到乘客的钱包，交给站长，得到一张卡片。',p=>addCard(p,pick(Object.keys(CARDS)))]];
async function rail(p,n){const hum=!p.ai&&!W.instant,o=owner(n.id),me=o===p,node=k=>N.find(m=>m.n===k),fare=s=>me?0:cost(20+Math.round(railPath(n.n,s.n).d/10)*10),L=STN.filter(s=>s.n!==n.n&&node(s.n).on);let v;if(!L.length)return false;
 if(hum){W.closeup(n.n,.16);v=await open(_`<h2>${n.n}，要搭火车吗？</h2><p>${me?_('这是你的车站，免费搭！'):_('上车后这回合就不再走了，到站直接处理那一格。')}</p><div class="ls two">${L.map((s,i)=>{const w=wet(node(s.n)),f=fare(s);return _`<button data-r="s${i}" ${w||p.cash+p.bank<f?'disabled':''}><span>${s.n}${w?_('<small>水灾，火车不停</small>'):''}</span><b>${w?_('停驶'):f?RM(f):_('免费')}</b></button>`}).join('')}</div>`,[[_('不搭，继续走'),0,'alt']]);if(typeof v!=='string'){W.focus(p.pos);return false}v=L[+v.slice(1)]}
 else{const q=L.filter(s=>!wet(node(s.n))),g=(S.task||[]).find(t=>t.k==='train'&&t.by===null),d=g&&q.find(s=>s.n===g.a);if(p.cash+p.bank<3000||!q.length||R(100)>(d?60:22))return false;v=d||pick(q)}
 const f=fare(v);did(p).train.push(v.n);if(f){take(p,f);if(o){o.cash+=f;fl(n.id,'+'+RM(f),'#c9820c')}}hud();sfx.horn();if(!hum)await say(p,_`搭火车去${v.n}！`,500);$('bar').hidden=true;await W.rail(p.i,n.n,v.n);
 const[t,g]=pick(RIDE);p.pos=node(v.n).id;W.place(p.i,p.pos,p.veh);W.focus(p.pos);await say(p,t,1000);await g(p);hud();return true}
async function bank(p){if(p.ai||W.instant){const t=p.cash+p.bank;p.cash=Math.min(t,1200+R(1500));p.bank=t-p.cash;return}const all=p.cash+p.bank;await new Promise(async r=>{const pr=open(_`<h2>银行</h2><p>存款每月有 3% 利息，也不怕均富卡；现金不会被查税。</p><div class="kv"><span>身上现金</span><b id="bk1"></b><span>银行存款</span><b id="bk2"></b></div><input id="bk" type="range" min="0" max="100" value="${Math.round(p.bank/(all||1)*100)}" aria-label="存款比例" style="width:100%;height:44px;accent-color:#d8336b">`,[[_('确定'),1]]);const f=()=>{p.bank=Math.round(all*$('bk').value/100);p.cash=all-p.bank;$('bk1').textContent=RM(p.cash);$('bk2').textContent=RM(p.bank);hud()};$('bk').oninput=f;$('bk1').textContent=RM(p.cash);$('bk2').textContent=RM(p.bank);await pr;r()})}

// ---- 停下来 ----
async function land(p){const n=N[p.pos],id=n.id;did(p).at.push(n.n);if(did(p).at.length>90)did(p).at.shift();if(hotX(n)>1)gain(p,20);if(S.trap[id]==='mine'){delete S.trap[id];W.setTrap(id);W.burst(id,['#ff5a1f','#ffc93c','#333'],34);sfx.bad();luck(p,-1);if(p.veh){p.veh=0;W.ride(p.i,0)}W.react(p.i,'dizzy');await say(p,_('踩到地雷！车没了，人进医院。'));return send(p,'hosp')}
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
  await say(p,_`${n.n}是${ch(o).n}的，过路费 ${RM(r)}。${r>800?ch(p).q.pay:''}`,1000);S.hi=S.hi||{};if(!S.hi.rent||r>S.hi.rent[0])S.hi.rent=[r,p.i,o.i,id];did(o).rent=Math.max(did(o).rent,r);await pay(p,r,o);if(r>800&&o.pos!==p.pos)W.react(o.i,'dance');if(!p.dead){W.react(p.i,r>800?'cry':'shock');if(n.k==='park'&&S.land[id]&&S.land[id].l)luck(p,1);if(r>1500)await say(o,ch(o).q.win,700)}return}
 switch(n.t){
 case'pts':gain(p,n.v);await say(p,_`${n.sea?(n.fer?_('搭渡轮吹海风'):_('过大桥看海景')):_('捡到点券')}，得 ${n.v} 点。`,600);break;
 case'start':await earn(p,1000);await say(p,_('正好停在光大，多领 RM1,000！'),700);break;
 case'uni':await uni(p);break;
 case'sight':if(n.m==='candi'){await dig(p);break}gain(p,25);luck(p,1);await say(p,_`参观${n.n}，得 25 点券，运气升一级。`,700);break;
 case'tin':await pan(p);break;
 case'pier':case'lair':if(n.key==='lmt'){await pangkor(p);break}gain(p,15);await say(p,_('海风好舒服，得 15 点券。'),600);break;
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
async function news(e){await say(null,_`槟城快讯：${e.s}`,1900);if(e.ind)for(const p of alive()){const v=lands(p).filter(n=>n.k==='ind').reduce((a,n)=>a+S.land[n.id].l,0)*Math.abs(cost(e.ind));if(v){if(e.ind>0){p.bank+=v;fl(p.pos,'+'+RM(v),'#c9820c')}else await pay(p,v)}}if(e.per)for(const p of alive())p.cash+=e.per*lands(p).length;if(e.stk)mv(...e.stk);if(e.cpi)S.cpi=clamp(S.cpi*(1+e.cpi),.8,4);if(e.z)shift(e.z,e.zv);if(e.cpi||e.z)tag();if(e.all)S.stk.forEach((u_,i)=>mv(i,e.all+Math.random()*.04-.02));if(e.each)alive().forEach(p=>p.cash+=e.each);if(e.btax)alive().forEach(p=>p.bank=Math.round(p.bank*(1-e.btax)));if(e.rob){const a=alive().sort((x,y)=>total(y)-total(x)),z=a[a.length-1];const v=Math.min(e.rob,a[0].cash+a[0].bank);take(a[0],v);z.cash+=v}hud()}
async function shop(p){if(p.ai||W.instant){if(!p.veh&&p.pts>=80&&R(3)){p.pts-=80;p.veh=1}else if(p.veh!==2&&p.pts>=cpt(200)){p.pts-=cpt(180);p.veh=2}W.ride(p.i,p.veh);for(let i=0;i<3;i++){const k=pick(Object.keys(CARDS));if(p.pts>=cpt(CARDS[k].p)&&p.cards.length<8){p.pts-=cpt(CARDS[k].p);p.cards.push(k)}}return say(p,_('到卡片行买了点好东西。'),700)}
 const ks=Object.keys(CARDS).sort(()=>Math.random()-.5).slice(0,7);for(;;){const v=await open(_`<h2>卡片行</h2><p>你有 <b>${p.pts}</b> 点券，卡片 ${p.cards.length}/8 张。</p><div class="ls">${SHOPV.map(i=>i!==p.veh?_`<button data-r="v${i}" ${p.pts<cpt(VEH[i].p)?'disabled':''}><img src="${pic.veh[i]}" alt=""><span>${VEH[i].n}<small>${VEH[i].f}</small></span><b>${cpt(VEH[i].p)} 点</b></button>`:'').join('')}${ks.map(k=>_`<button data-r="${k}" ${p.pts<cpt(CARDS[k].p)||p.cards.length>7?'disabled':''}><span>${CARDS[k].n}<small>${CARDS[k].d}</small></span><b>${cpt(CARDS[k].p)} 点</b></button>`).join('')}</div>`,[[_('离开'),0,'alt']]);if(!v)return;const y=sheet.scrollTop;if(v[0]==='v'&&v.length===2){p.veh=+v[1];p.pts-=cpt(VEH[p.veh].p);p.nd=0;W.ride(p.i,p.veh)}else{p.pts-=cpt(CARDS[v].p);p.cards.push(v);ks.splice(ks.indexOf(v),1)}sfx.coin();hud();requestAnimationFrame(()=>sheet.scrollTop=y)}}
// ---- 美食站 ----
const FK='binwei-food';let eaten=[];try{eaten=(JSON.parse(localStorage.getItem(FK))||[]).filter(k=>FOOD[k])}catch(e){}
async function food(p,n){const hum=!p.ai&&!W.instant;let k;
 if(hum)k=await open(_`<h2>美食站，想吃什么？</h2><p>每次选一道，第一次吃到的菜再得 10 点券。</p><div class="ls fd">${n.m.map(k=>_`<button data-r="${k}"><img src="${pic.food[k]}" alt=""><span>${FOOD[k].n}<small>${EAT[FOOD[k].e]}</small></span><b>RM${cost(FOOD[k].p)}${eaten.includes(k)?'':_('<small class="up">新</small>')}</b></button>`).join('')}</div>`,[[_('不饿'),0,'alt']]);
 else k=pick(n.m);if(typeof k!=='string'||p.cash+p.bank<cost(FOOD[k].p))return;
 const f=FOOD[k],nw=hum&&!eaten.includes(k);take(p,cost(f.p));did(p).food++;sfx.build();if(nw){eaten.push(k);try{localStorage.setItem(FK,JSON.stringify(eaten))}catch(e){}}
 if(hum)await open(_`<div style="text-align:center"><img src="${pic.food[k]}" alt="" style="width:190px;height:190px"><h2>${f.n}</h2><p>${f.d}</p><p><b class="up">${EAT[f.e]}</b></p>${nw?_('<p>第一次吃，再得 10 点券。</p>'):''}</div>`,[[_('好吃！'),1]]);
 const pt=(nw?10:0)+(f.e==='pts'?25:f.e==='clean'?10:0);if(pt)gain(p,pt);if(f.e==='luck')luck(p,1);if(f.e==='step')p.boost=1;if(f.e==='half')p.half=1;if(f.e==='clean'&&p.god&&!GODS[p.god.k].good)p.god=null;hud();
 await say(p,_`吃了${f.n}，${EAT[f.e]}。`,700)}
async function foods(){const A=Object.keys(FOOD);for(;;){const k=await open(_`<h2>美食图鉴</h2><p>已尝过 ${eaten.length}/${A.length}。到美食站品尝，每道菜有不同好处。</p><div class="fg">${A.map(k=>`<button data-r="${k}" class="${eaten.includes(k)?'':'no'}"><img src="${pic.food[k]}" alt=""><span>${tr(FOOD[k].n)}</span></button>`).join('')}</div>`,back);if(typeof k!=='string')return;const f=FOOD[k];if(!await open(_`<div style="text-align:center"><img src="${pic.food[k]}" alt="" style="width:190px;height:190px"><h2>${f.n}</h2><p>${f.d}</p><p>RM${S?cost(f.p):f.p}，${EAT[f.e]}</p></div>`,[[_('关闭'),0,'alt'],[_('回菜单'),1]]))return}}
// ---- 广场：消费 ----
async function mall(p,n){const hum=!p.ai&&!W.instant,duty=n.n==='免税购物城',sale=duty||holsOn(S.day).length>0,pr=k=>Math.max(5,Math.round(cost(BUY[k].p)*(sale?.5:1)/5)*5),ks=Object.keys(BUY).sort(()=>Math.random()-.5).slice(0,5).sort((a,b)=>BUY[a].p-BUY[b].p),park=cost(10),rich=p.cash+p.bank;let k;
 if(hum)k=await open(_`<h2>${n.n}，要买什么？</h2><p>来到广场就要消费，每样都有好处。</p>${duty?_('<div class="al"><b>免税岛，全场五折！</b></div>'):sale?_('<div class="al"><b>节日大减价，全场五折！</b></div>'):''}<div class="ls">${ks.map(k=>_`<button data-r="${k}" ${rich<pr(k)?'disabled':''}><span>${BUY[k].n}<small>${BUY[k].d}</small></span><b>${RM(pr(k))}</b></button>`).join('')}</div>`,[[_`只逛不买，停车费 ${RM(park)}`,0,'alt']]);
 else k=pick(ks.filter(k=>pr(k)<rich*.08));
 if(typeof k!=='string'){await say(p,_`${n.n}好好逛，什么都没买。`,600);return pay(p,park)}
 const b=BUY[k];take(p,pr(k));sfx.coin();fl(p.pos,'-'+RM(pr(k)),'#c4203c');W.burst(p.pos,['#c2185b','#ffc93c','#fff'],18);
 if(b.fx==='luck')luck(p,1);if(b.fx==='step')p.boost=1;if(b.fx==='pts')gain(p,b.v);if(b.fx==='half')p.half=1;if(b.fx==='umb')p.umb=6;if(b.fx==='card')addCard(p,pick(Object.keys(CARDS)));if(b.fx==='toy')gain(p,Math.random()<.4+lk(p)*.1?60:5);if(b.fx==='clean'){if(p.god&&!GODS[p.god.k].good)p.god=null;luck(p,1)}if(b.fx==='phone'){gain(p,40);for(let i=0;i<2;i++)addCard(p,pick(Object.keys(CARDS)))}
 hud();await say(p,_`逛${n.n}，买了${b.n}。${b.d}！`,900)}
// ---- 明德正校 ----
// ---- 布央谷考古 ----
const DK='binwei-relic';let found=[];try{found=(JSON.parse(localStorage.getItem(DK))||[]).filter(k=>RELIC[k])}catch(e){}
const ART={pot:'<path d="M22 14h20l-3 7c9 5 11 11 11 17 0 9-8 14-18 14s-18-5-18-14c0-6 2-12 11-17z" fill="#c8693a"/><path d="M15 34h34M17 41h30" stroke="#ffe1b0" stroke-width="3"/>',cer:'<path d="M12 22l22-10 18 14-6 20-22 6-14-12z" fill="#eef6fa" stroke="#9fb9c8" stroke-width="2"/><path d="M20 30c6-8 14 6 22-4M22 40c6-6 12 4 18-2" stroke="#2a6fc4" stroke-width="3" fill="none"/>',iron:'<path d="M10 46l8-24 16-8 18 12 2 20z" fill="#5a5f6b"/><circle cx="30" cy="34" r="9" fill="#2b2e36"/><path d="M24 36c4 4 9 4 12-1" stroke="#ff8a2f" stroke-width="4" fill="none"/>',tab:'<path d="M16 12h30l4 6v34H14V18z" fill="#a39c8c"/><path d="M21 22h20M21 29h15M21 36h22M21 43h12" stroke="#5f594c" stroke-width="3"/>',box:'<path d="M10 28h44v22H10z" fill="#8f887a"/><path d="M14 16h36l4 10H10z" fill="#b3ac9c"/><path d="M32 28v22M10 39h44" stroke="#6a6458" stroke-width="2"/>',orn:'<circle cx="32" cy="34" r="16" fill="none" stroke="#e0a81c" stroke-width="7"/><circle cx="32" cy="15" r="6" fill="#d8455a"/><circle cx="17" cy="40" r="3" fill="#fff3c0"/>',mud:'<path d="M8 46c4-16 14-22 24-22s20 6 24 22z" fill="#8a5a34"/><path d="M20 38h6M34 33h7M40 42h6" stroke="#6b4425" stroke-width="4"/>',no:'<ellipse cx="32" cy="38" rx="22" ry="11" fill="#5a3820"/><ellipse cx="32" cy="41" rx="15" ry="6" fill="#3f2614"/>'},art=(k,s=54,dim)=>`<svg viewBox="0 0 64 64" width="${s}" height="${s}" aria-hidden="true" style="display:block;margin:auto;${dim?'filter:grayscale(1) brightness(.8);opacity:.28':''}">${ART[k]}</svg>`;
const relics=()=>_`<p style="margin-bottom:4px">出土文物 ${found.length}/${Object.keys(RELIC).length}</p><div style="display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin-bottom:10px">${Object.keys(RELIC).map(k=>`<div>${art(k,40,!found.includes(k))}</div>`).join('')}</div>`;
async function dig(p){if(p.ai||W.instant){gain(p,40);if(!W.instant)await say(p,_('在布央谷挖到文物，得 40 点券。'),700);return}
 const K=Object.keys(RELIC).sort((a,b)=>found.includes(a)-found.includes(b)||Math.random()-.5),pit=[...K.slice(0,5),0,0,0,0].sort(()=>Math.random()-.5),op=[];let left=3,note=_('文物藏在土里，你有三次机会。选一个地方挖吧。'),all=0;
 for(;;){const v=await open(_`<h2>布央谷考古</h2>${relics()}<p aria-live="polite">${note}</p><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${pit.map((k,i)=>{const o=op.includes(i),c=o?k?tr(RELIC[k][0]):_('只有泥土'):left?_('挖这里'):'';return`<button ${!o&&left?`data-r="d${i}"`:'disabled'} style="min-height:92px;border-radius:16px;padding:6px;font-size:14px;color:#4a3320;opacity:1;background:${o?k?'#fff1c9':'#e6d3b6':'#f3dfbd'};box-shadow:inset 0 0 0 2px ${o&&k?'#e8a10c':'#dcc194'}">${art(o?k||'no':'mud')}${c}</button>`}).join('')}</div>`,left?[]:[[_('完成'),1]]);
  if(!left)break;if(typeof v!=='string')continue;const i=+v.slice(1),k=pit[i];op.push(i);left--;
  if(k){const nw=!found.includes(k),g=nw?30:15;if(nw){found.push(k);try{localStorage.setItem(DK,JSON.stringify(found))}catch(e){}if(found.length===Object.keys(RELIC).length)all=1}gain(p,g);sfx.coin?.();note=_`挖到${RELIC[k][0]}，得 ${g} 点券。${RELIC[k][1]}`}else{gain(p,5);note=_('这里只有泥土，得 5 点券。')}hud()}
 await say(p,_('把文物交给考古博物馆保管。'),700);if(all){gain(p,100);await earn(p,cost(1500));await say(p,_`六种文物集齐，得 100 点券和 ${RM(cost(1500))}！`,1200)}hud()}
// ---- 霹雳：洗琉琅和邦咯岛 ----
async function pan(p){const t=S.tin||1;let g=0;if(p.ai||W.instant)g=4+R(4);else for(let i=1;i<4;i++){const t0=performance.now(),at=()=>{const u=(performance.now()-t0)/(1500-i*230)%2;return u<1?u:2-u};
  const pr=open(_`<h2>洗琉琅</h2><p>第 ${i} 次，共 3 次。白点走到中间绿色时按「停」，锡米最多。</p><p>${_`今天的锡价是平时的 ${t} 倍。`}${g?_`已洗到 ${g} 斤`:''}</p><div style="position:relative;height:46px;border-radius:23px;margin:14px 0;background:linear-gradient(90deg,#c9a06a 0 30%,#ffc93c 30% 42%,#3fae5a 42% 58%,#ffc93c 58% 70%,#c9a06a 70%);box-shadow:inset 0 3px 6px rgba(80,40,10,.35)"><i id="pn" style="position:absolute;top:5px;left:0;width:36px;height:36px;margin-left:-18px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.4)"></i></div>`,[[_('停！'),1]]);
  let on=1;(function mv(){const e=$('pn');if(!on||!e)return;e.style.left=6+at()*88+'%';requestAnimationFrame(mv)})();await pr;on=0;const d=Math.abs((6+at()*88)-50);g+=d<8?3:d<20?2:1;(d<8?sfx.win:sfx.tap)()}
 const v=Math.round(cost(110)*g*t/10)*10;await earn(p,v);W.react(p.i,'dance');await say(p,_`洗到 ${g} 斤锡米，卖得 ${RM(v)}。`,1000);hud()}
async function pangkor(p){const f=cost(100),hum=!p.ai&&!W.instant;if(p.cash+p.bank<f*3||(!hum&&R(2)))return gain(p,15);if(hum){if(S.wx==='storm'){await say(p,_('雷雨太大，渡轮停航。'),700);return}W.closeup('邦咯岛',.12);const v=await open(_`<h2>邦咯岛</h2><p>坐渡轮去邦咯岛玩一天？玩完就回来，不影响下一回合。</p>`,[[_('不去'),0,'alt'],[_`去玩 ${RM(f)}`,1]]);if(!v){W.focus(p.pos);return gain(p,15)}sfx.horn()}
 take(p,f);did(p).boat++;const k=R(3);if(k===0){gain(p,50);luck(p,1);await say(p,_('在邦咯岛浮潜看鱼，得 50 点券，运气升一级。'),1100)}else if(k===1){gain(p,20);addCard(p,pick(Object.keys(CARDS)));await say(p,_('在邦咯岛吃海鲜、买鱼干，得一张卡片和 20 点券。'),1100)}else{luck(p,2);await say(p,_('在邦咯岛看日落，心情很好，运气升两级。'),1100)}if(hum)W.focus(p.pos);hud()}
async function uni(p){const f=Math.round(clamp(income(p),cost(500),cost(3000))/10)*10;let v=pick(['a','b','c']);if(!p.ai&&!W.instant)v=await open(_`<h2>北方大学</h2><p>来上一天短期课程，选哪一门？</p><div class="ls"><button data-r="a"><span>商业管理<small>学会管理地段，马上多收一笔收入</small></span><b>${RM(f)}</b></button><button data-r="b"><span>金融<small>可以拿去买卡片或换车</small></span><b>${_('40 点券')}</b></button><button data-r="c"><span>资讯科技<small>随机得一张卡片，运气升一级</small></span><b>${_('1 张卡片')}</b></button></div>`,[]);
 if(v==='b'){gain(p,40);await say(p,_('在北方大学修完金融课，得 40 点券。'),700)}else if(v==='c'){addCard(p,pick(Object.keys(CARDS)));luck(p,1);await say(p,_('在北方大学修完资讯科技课，得一张卡片。'),700)}else{await earn(p,f);await say(p,_`在北方大学修完商业管理课，多收 ${RM(f)}。`,700)}hud()}
async function school(p){const f=cost(500);let v;if(!p.ai&&!W.instant)v=await open(_`<h2>明德正校</h2><p>明德新民，止于至善。你想做什么？</p><div class="ls"><button data-r="a"><span>参观校园<small>看学生表演，得 15 点券</small></span><b>选这个</b></button><button data-r="b" ${p.cash+p.bank<f?'disabled':''}><span>捐款支持学校<small>运气升两级，再得一张卡片</small></span><b>${RM(f)}</b></button></div>`);else v=p.cash+p.bank>f*10&&R(2)?'b':'a';
 if(v==='b'){take(p,f);luck(p,2);addCard(p,pick(Object.keys(CARDS)));sfx.win();W.burst(p.pos,['#1c7c54','#ffc93c','#fff'],36);hud();return say(p,_('捐款给明德正校，全校师生鼓掌！'),900)}gain(p,15);hud();return say(p,_('参观明德正校，看了学生的精彩表演。'),900)}
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');let bankK=null;try{bankK=localStorage.getItem('binwei-quiz')}catch(e){}if(PARAM.get('quiz')==='cpp')bankK='cpp';
// ---- 老师出题：题目只存在这台设备；分享时整份题目放在链接的 # 后面，不经过服务器 ----
const OWNK='binwei-own', PUB='https://sclim999.github.io/monopolygameBMVersion/', NOTE=/^(说明|解释|penjelasan|nota|explanation|note)\s*[:：]\s*/i;
const cleanQ=a=>(Array.isArray(a)?a:[]).filter(q=>Array.isArray(q)&&typeof q[0]==='string'&&q[0].trim()&&Array.isArray(q[1])).map(q=>[q[0].trim().slice(0,300),q[1].filter(x=>typeof x==='string'&&x.trim()).map(x=>x.trim().slice(0,120)).slice(0,4),typeof q[2]==='string'?q[2].trim().slice(0,300):'']).filter(q=>q[1].length>1).slice(0,60);
let mineQ=[],qf=3;try{mineQ=cleanQ(JSON.parse(localStorage.getItem(OWNK)));const v=localStorage.getItem('binwei-qf');if(v!==null)qf=+v||0}catch(e){}
const bankQ=()=>bankK==='own'&&mineQ.length?mineQ:bankK==='cpp'?CPP:QUIZ;
const setBank=k=>{bankK=k;if(S)S.qz=null;try{localStorage.setItem('binwei-quiz',k)}catch(e){}}, saveOwn=()=>{if(S)S.qz=null;try{localStorage.setItem(OWNK,JSON.stringify(mineQ));localStorage.setItem('binwei-qf',String(qf))}catch(e){}};
function parseQ(t){const ok=[],bad=[];t.replace(/\r/g,'').split(/\n\s*\n/).map(b=>b.split('\n').map(l=>l.trim()).filter(Boolean)).filter(b=>b.length).forEach((b,i)=>{const ex=b.slice(1).filter(l=>NOTE.test(l)).map(l=>l.replace(NOTE,'')).join(' ');let o=b.slice(1).filter(l=>!NOTE.test(l)).map(l=>l.replace(/^(\*?)\s*[A-Da-d][.)、．]\s*/,'$1'));const s=o.findIndex(l=>/^\*[^*]/.test(l));if(s>0)o=[o[s],...o.filter((x,j)=>j!==s)];if(s>=0)o[0]=o[0].slice(1).trim();const q=cleanQ([[b[0].replace(/^\d+\s*[.)、．]\s*/,''),o,ex]])[0];if(q&&o.length<=4&&ok.length<60)ok.push(q);else bad.push(i+1)});return{ok,bad}}
const textQ=a=>a.map(q=>[q[0],...q[1],...(q[2]?[(LANG==='zh'?'说明：':LANG==='ms'?'Nota: ':'Note: ')+q[2]]:[])].join('\n')).join('\n\n');
const b64=u=>{let s='';for(const c of u)s+=String.fromCharCode(c);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}, un64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const flow=async(u,st)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(st)).arrayBuffer());
async function packQ(){const u=new TextEncoder().encode(JSON.stringify({f:qf,q:mineQ}));return window.CompressionStream?'1'+b64(await flow(u,new CompressionStream('deflate-raw'))):'0'+b64(u)}
async function openQ(c){try{let u=un64(c.slice(1));if(u.length>60000)return null;if(c[0]==='1')u=await flow(u,new DecompressionStream('deflate-raw'));const o=JSON.parse(new TextDecoder().decode(u)),q=cleanQ(o.q);return q.length?{f:[0,1,3].includes(o.f)?o.f:3,q}:null}catch(e){return null}}
const QEX=()=>tr('C++ 用哪个指令在屏幕上显示文字？')+'\ncout\ncin\nreturn\ninclude\n'+(LANG==='zh'?'说明：':LANG==='ms'?'Nota: ':'Note: ')+tr('cout 负责输出，cin 负责输入。');
async function editQ(){let t=textQ(mineQ),msg='';for(;;){const pr=open(_`<h2>自己的题目</h2><p>每题之间空一行。第一行写题目，第二行写正确答案，下面写 1 至 3 个错的答案。可以再加一行「说明：」。游戏会自动打乱答案。</p>`+(msg?`<p class="tip">${msg}</p>`:'')+`<textarea id="qe" rows="11" spellcheck="false" aria-label="${_('自己的题目')}" placeholder="${esc(QEX())}">${esc(t)}</textarea><p id="qn" aria-live="polite"></p>`,[[_('取消'),0,'alt'],[_('保存'),1]]);
 const e=$('qe'),n=$('qn'),cnt=()=>{const r=parseQ(e.value);n.textContent=_`读到 ${r.ok.length} 题`+(r.bad.length?(LANG==='zh'?'，':', ')+_`第 ${r.bad.join(', ')} 题格式不对`:'')};e.oninput=cnt;cnt();if(!await pr)return false;t=e.value;const r=parseQ(t);if(r.bad.length){msg=_`第 ${r.bad.join(', ')} 题格式不对，请检查：每题要有题目、正确答案和 1 至 3 个错的答案，最多 60 题。`;continue}mineQ=r.ok;saveOwn();if(mineQ.length)setBank('own');else if(bankK==='own')setBank('');return true}}
async function shareQ(){const link=PUB+'#q='+await packQ(),long=link.length>4000;const pr=open(_`<h2>分享给学生</h2><p>学生打开这个链接，就会用你的 ${mineQ.length} 道题。拿到链接的人都看得到题目和答案。</p>`+(long?_`<p class="tip">链接比较长，有些聊天软件可能会截断。可以把题目分成两份。</p>`:'')+`<textarea id="ql" rows="4" readonly aria-label="${_('分享链接')}">${link}</textarea>`,[[_('关闭'),0,'alt'],[_('复制链接'),1]]);if(!await pr)return;const e=$('ql');let ok=false;try{await navigator.clipboard.writeText(link);ok=true}catch(x){veil.hidden=false;e.focus();e.select();try{ok=document.execCommand('copy')}catch(y){}veil.hidden=true}await open(_`<h2>${ok?_('链接已复制'):_('复制不到')}</h2><p>${ok?_('贴到 WhatsApp 或课程网页就可以了。'):_('请长按链接，自己选取和复制。')}</p>`+(ok?'':`<textarea rows="4" readonly>${link}</textarea>`),[[_('知道了'),1]])}
async function banks(){for(;;){const sel=k=>(bankK==='own'&&mineQ.length?'own':bankK==='cpp'?'cpp':'')===k,row=(k,n,s,off)=>_`<button data-r="b${k}" ${off?'disabled':''}><i class="tk ${sel(k)?'on':''}"></i><span>${n}<small>${s}</small></span></button>`;
 const v=await open(_`<h2>小考题库</h2><div class="ls">`+row('',_('一般题库'),_('电脑、机器视觉和本地知识'))+row('cpp',_('C++ 题库'),_('程式设计基础'))+row('own',_('自己的题目'),mineQ.length?_`共 ${mineQ.length} 题`:_('还没有题目'),!mineQ.length)+'</div>'+(sel('own')?_`<p><b>多久问一题</b></p><div class="sg">`+[[0,_('只在学院')],[3,_('每 3 回合')],[1,_('每回合')]].map(([k,t])=>`<button data-r="f${k}" class="${qf===k?'on':''}">${t}</button>`).join('')+'</div>':''),[[_('编辑自己的题目'),'e','alt'],[_('分享给学生'),'s','alt',!mineQ.length],[_('完成'),0]]);
 if(!v)return;if(v==='e')await editQ();else if(v==='s')await shareQ();else if(v[0]==='b')setBank(v.slice(1));else if(v[0]==='f'){qf=+v[1];saveOwn()}}}
async function gotQ(){const h=location.hash;if(!h.startsWith('#q='))return;const r=await openQ(h.slice(3));try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}if(!r)return void await open(_('<h2>读不到题目</h2><p>链接可能不完整，请老师再发一次。</p>'),[[_('知道了'),1]]);if(await open(_`<h2>老师给你 ${r.q.length} 道题</h2><p>要在这台设备上使用吗？${mineQ.length?_('原本自己的题目会被换掉。'):''}</p>`,[[_('不用'),0,'alt'],[_('使用'),1]])){mineQ=r.q;qf=r.f;saveOwn();setBank('own')}}
async function askQ(p,title,win,lose){S.qz=S.qz&&S.qz.length?S.qz:bankQ().map((u_,i)=>i).sort(()=>Math.random()-.5);const bk=bankQ(),q0=bk[S.qz.pop()]||bk[0],mine=bk===mineQ,tx=t=>esc(mine?t:tr(t)),q=[tx(q0[0]),q0[1].map(tx),q0[2]?tx(q0[2]):''],o=q0[1].map((u_,i)=>i).sort(()=>Math.random()-.5);
 const v=await open(`<h2>${title}</h2><p style="font-size:18px;font-weight:600">${q[0]}</p><div class="ls">${o.map(i=>`<button data-r="${i}"><span>${q[1][i]}</span></button>`).join('')}</div>`),ok=v==='0';p.qr=p.qr||[0,0];p.qr[1]++;if(ok)p.qr[0]++;else if((S.qw=S.qw||[]).length<12&&!S.qw.some(x=>x[0]===q[0]))S.qw.push([q[0],q[1][0]]);ok?sfx.win():sfx.bad();
 await open(`<h2>${ok?_('答对了！'):_('差一点')}</h2><p>${_('答案是：')}<b>${q[1][0]}</b></p>${q[2]?`<p>${q[2]}</p>`:''}<p>${ok?win:lose}</p>`,[[_('继续'),1]]);return ok}
async function popQuiz(p){const f=cost(300);if(await askQ(p,_('老师考考你'),_`得 25 点券和 ${RM(f)}。`,_('没关系，得 5 点券，下次再试。'))){gain(p,25);await earn(p,f)}else gain(p,5);hud()}
async function lesson(p){let ok=R(100)<60;if(!p.ai&&!W.instant)ok=await askQ(p,_('ViTrox College 小考'),_('得 50 点券和一张卡片。'),_('认真上课也有 10 点券。'));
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
async function turn(p){NET.tn=p.i;S.ph=p.i;if(!p.ai)fast=0;else if(skip&&S.hum)fast=1;pace();if(p.cab)p.cab--;W.focus(p.pos);hud();save();
 const nh=S.pl.filter(q=>!q.ai&&!q.dead).length;if(!p.ai&&nh>1&&!W.instant&&!NET.on)await open(head(face(p),_`轮到${ch(p).n}`,_('把手机交给这位玩家。'),ch(p).c),[[_('准备好了'),1]]);
 if(p.god){if(p.god.k==='cai')await earn(p,300);if(p.god.k==='qiong')await pay(p,250);if(p.dead)return}
 if(!p.ai&&!W.instant){const w=fresh();if(w.length)await say(null,_`衣橱有新服装：${w.map(k=>tr(WEAR[k].n)).join(LANG==='zh'?'、':', ')}`,1200)}
 if(p.stay){p.stay.left--;const w=p.stay.w;await say(p,w==='hosp'?_('还在医院休息。'):w==='jam'?_('塞在路上，动不了。'):_('还在扣留所喝茶。'),700);if(p.stay.left<=0)p.stay=null;return wane(p)}
 if(!p.ai&&!W.instant&&bankK==='own'&&mineQ.length&&qf){p.qt=(p.qt||0)+1;if(p.qt%qf===0)await popQuiz(p)}
 let k;if(p.ai||W.instant){await W.wait(350);k=aiCab(p)||-(await aiPre(p))||VEH[p.veh].d}else k=await new Promise(r=>{act=r;hud();teach()});
 act=null;hud();if(typeof k==='object')return cab(p,k);if(p.veh%3===0)gain(p,5);let n;if(p.slow){n=1;p.slow--}else if(k<0)n=-k;else{const d=[...Array(k)].map(()=>1+R(6));sfx.dice();if(!W.instant)await W.dice(d,N[p.pos].x,N[p.pos].z);n=d.reduce((a,b)=>a+b);const ws=p.umb||p.veh===2?0:-WX[S.wx].step;if(ws&&n>1){const q=Math.min(ws,n-1);n-=q;await say(p,_`${WX[S.wx].n}，少走 ${q} 步。`,450)}if(p.boost){p.boost=0;n+=3;await say(p,_('吃饱有力气，多走 3 步！'),500)}
  if(p.veh===3){const x=p.ai||W.instant?R(4):+await open(_`<h2>掷到 ${n} 步，要多踩几步？</h2><div class="num">${[0,1,2,3].map(i=>_`<button data-r="${i}">+${i}</button>`).join('')}</div>`);n+=x}}
 fl(p.pos,_`走 ${n} 步`,ch(p).c);await walk(p,n);await land(p);if(!p.dead)await meet(p);if(!p.dead)wane(p)}
function wane(p){if(p.god&&--p.god.left<=0)p.god=null;hud()}
// ---- 本局任务：谁先完成谁拿奖 ----
const did=p=>p.did||(p.did={at:[],food:0,rent:0,train:[],boat:0});
const TASK={
 zone:[t=>_`在${zn(t.a)}拥有 2 块地`,(p,t)=>lands(p).filter(n=>n.zn===t.a).length>1],
 lv:[t=>_`把一栋建筑盖到 ${t.a} 层`,(p,t)=>lands(p).some(n=>n.t==='land'&&S.land[n.id].l>=t.a)],
 kind:[t=>_`拥有 ${t.a} 种不同用途的地`,(p,t)=>new Set(lands(p).filter(n=>n.t==='land').map(n=>n.k)).size>=t.a],
 ent:[t=>_`拥有 ${t.a} 家企业`,(p,t)=>ents(p.i)>=t.a],
 food:[t=>_`吃 ${t.a} 次美食`,(p,t)=>did(p).food>=t.a],
 pts:[t=>_`存到 ${t.a} 点券`,(p,t)=>p.pts>=t.a],
 rent:[t=>_`一次收到 ${RM(t.a)} 以上的过路费`,(p,t)=>did(p).rent>=t.a],
 visit:[t=>_`停在${tr(t.a)}`,(p,t)=>did(p).at.includes(t.a)],
 train:[t=>_`搭火车去${tr(t.a)}`,(p,t)=>did(p).train.includes(t.a)],
 boat:[()=>_('坐一次渡轮或快船'),p=>did(p).boat>0] };
function newTasks(area,quick){const zs=Object.keys(ZONES).filter(z=>N.filter(n=>n.on&&n.zn===z).length>2),st=STN.filter(s=>N.find(n=>n.n===s.n).on),go=N.filter(n=>n.on&&['sight','temple','uni','college','school','mall','tin','ent','night'].includes(n.t)&&/[\u4e00-\u9fffA-Z]/.test(n.n)),A=[()=>({k:'visit',a:pick(go).n}),()=>({k:'visit',a:pick(go).n})],B=[()=>({k:'zone',a:pick(zs)}),()=>({k:'lv',a:quick?2:3}),()=>({k:'kind',a:quick?4:5}),()=>({k:'ent',a:quick?1:2})],C=[()=>({k:'food',a:quick?1:3}),()=>({k:'pts',a:quick?120:200}),()=>({k:'rent',a:quick?800:1500})];
 if(area){if(st.length)A.push(()=>({k:'train',a:pick(st).n}));A.push(()=>({k:'boat'}))}return[A,B,C].map(l=>({...pick(l)(),by:null}))}
const prize=()=>cost(S.quick?800:1200);
const taskHtml=()=>S.task&&S.task.length?_`<p><b>本局任务：先完成的人领 ${RM(prize())} 和 40 点券</b></p><div class="ls">${S.task.map(t=>`<div>${t.by===null?'<i class="tk"></i>':`<img src="${face(S.pl[t.by])}" alt="">`}<span>${TASK[t.k][0](t)}<small>${t.by===null?_('还没有人完成'):_`${ch(S.pl[t.by]).n}已完成`}</small></span></div>`).join('')}</div>`:'';
const heatHtml=()=>S.hot?_`<p><b>区域热潮：${zn(S.hot)}</b><br>过路费加倍，停在那里得 20 点券，坐德士去只收三成车费。还有 ${3-S.day%3} 回合。</p>`:'';
async function tasks(){if(!S.task)return;for(const t of S.task)if(t.by===null)for(const p of [P(),...alive()])if(!p.dead&&TASK[t.k][1](p,t)){t.by=p.i;const v=prize();sfx.win();W.burst(p.pos,['#ffc93c','#fff','#d8336b'],30);W.react(p.i,'joy');await earn(p,v);gain(p,40);await say(p,_`完成任务「${TASK[t.k][0](t)}」，领 ${RM(v)} 和 40 点券！`,1300);
  if(S.task.every(q=>q.by===p.i)){await earn(p,v*2);await say(p,_`三个任务都是我完成的！再领 ${RM(v*2)}。`,1300)}hud();break}}
// ---- 区域热潮：每 3 回合换一区 ----
const hotX=n=>S.hot&&n.zn===S.hot?2:1;
async function heat(){if(!S.task||!S.task.length)return;const zs=zones().filter(z=>z!==S.hot),w=zs.map(z=>N.filter(n=>n.zn===z&&S.land[n.id]).length),two=zs.filter((z,i)=>w[i]>1);S.hot=pick(two.length&&R(4)?two:zs);W.hot=S.hot;if(W.instant)return;W.relabel();await say(null,_`区域热潮：${zn(S.hot)}过路费加倍，停在那里得 20 点券，坐德士去只收三成！`,1700)}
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
const anyTile=()=>pick(N.filter(n=>n.on&&!n.fer&&n.id!==START)).id;
const dry=()=>N.filter(n=>n.on&&!n.sea&&!n.fer&&!['start','hosp','jail'].includes(n.t)&&!(S.box||[]).includes(n.id)&&!S.trap[n.id]&&!S.pl.some(p=>!p.dead&&p.pos===n.id));
async function surprise(k){if(!k){if(S.day<3||alive().length<2||R(100)>=(S.rule==='zoo'?38:17))return;k=pick(Object.keys(SURP).filter(q=>q!==S.lastS))}S.lastS=k;const E=SURP[k],a=alive(),go=p=>{W.place(p.i,p.pos,p.veh)};
 if(landHum()){sfx.dice();S.log.unshift(tr(E.n)+(LANG==='zh'?'：':': ')+tr(E.d));await open(_`<div class="ct"><p class="lk g">突发事件</p><h2 style="font-size:42px">${E.n}</h2><p style="font-size:18px">${E.d}</p></div>`,[[_('看看会怎样'),1]])}else await say(null,_`突发事件：${E.n}`,600);
 if(k==='swap'){const f=a.filter(p=>!p.stay).sort(()=>Math.random()-.5);if(f.length>1){const[x,y]=f;[x.pos,y.pos]=[y.pos,x.pos];go(x);go(y);W.focus(x.pos);W.react(x.i,'dizzy');W.react(y.i,'dizzy');await say(x,_`怎么跑到${N[x.pos].n}来了？我和${ch(y).n}对调了！`,1000)}}
 if(k==='robin'){const s=[...a].sort((x,y)=>total(y)-total(x)),r=s[0],q=s[s.length-1],v=Math.round(Math.max(0,(r.cash+r.bank)*.08)/10)*10;take(r,v);q.cash+=v;W.focus(q.pos);fl(q.pos,'+'+RM(v),'#c9820c');W.react(q.i,'dance');await say(q,_`${ch(r).n}请客，我收到 ${RM(v)}！`,1000)}
 if(k==='monkey'){const f=a.filter(p=>p.cards.length).sort((x,y)=>y.cards.length-x.cards.length),x=f[0],y=pick(a.filter(p=>p!==x));if(x&&y){const c=x.cards.splice(R(x.cards.length),1)[0];addCard(y,c);W.focus(x.pos);W.react(x.i,'shock');await say(x,_`猴子抢走我的${CARDS[c].n}，送给了${ch(y).n}！`,1100)}}
 if(k==='wind'){for(const p of a)if(!p.stay){p.pos=pick(dry()).id;go(p);W.react(p.i,'dizzy')}if(!W.instant)W.shake(500);W.focus(P().pos);await say(null,_('风停了，大家都换了地方。'),1000)}
 if(k==='chest'){S.box=S.box||[];for(let i=0;i<3;i++){const n=pick(dry());S.box.push(n.id);W.burst(n.id,['#ffc93c','#fff'],16)}W.setBoxes(S.box);W.focus(S.box[S.box.length-1]);await say(null,_`宝箱掉在${S.box.slice(-3).map(i=>tr(N[i].n)).join(LANG==='zh'?'、':', ')}附近！`,1400)}
 if(k==='rain'){const got=NET.on?await Promise.all(a.map(p=>p.ai?8+R(14):NET.game(p))):null;for(const[j,p]of a.entries()){const n=got?got[j]:p.ai||W.instant?8+R(14):await angpow(p),v=cost(n*30);p.cash+=v;fl(p.pos,'+'+RM(v),'#c9820c');await say(p,_`抢到 ${n} 分红包，得 ${RM(v)}！`,500)}}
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
 if(hum){W.focus(p.pos);NET.to=me.i;const v=await open(head(face(it),_`${ch(p).n}碰到${ch(o).n}！`,_`猜拳决胜负，输的给对方 ${RM(bet)}。${ch(me).n}出什么？`,ch(it).c)+_`<div class="num rps">${RPS.map((t,i)=>_`<button data-r="${i}">${HAND[i]}<small>${t}</small></button>`).join('')}</div>`,[[_('挥挥手就好'),'x','alt']]);NET.to=undefined;if(v==='x'){W.react(p.i,'joy');W.react(o.i,'joy');return say(it,_('下次再玩！'),600)}a=+v}
 else if(R(2)){W.react(p.i,'joy');W.react(o.i,'joy');gain(p,10);gain(o,10);return say(p,_`${ch(o).n}，吃饱了没？两人各得 10 点券。`,700)}
 const d=(b-a+3)%3,win=d===1?me:d===2?it:null,lose=win===me?it:me,tx=_`${ch(me).n}出${RPS[a]}，${ch(it).n}出${RPS[b]}。`;
 if(!win){gain(p,10);gain(o,10);W.react(p.i,'joy');W.react(o.i,'joy');return say(it,tx+_('平手，各得 10 点券！'),1200)}
 win.rps=(win.rps||0)+1;if(!win.ai&&(!NET.on||win.i===NET.me)){cup.r++;saveCup()}await say(win,tx+_('我赢了！'),1100);W.react(win.i,'dance');W.react(lose.i,'cry');await pay(lose,bet,win);hud()}
const HAND=['<path d="M16 34c-5-3-7-8-6-14 1-5 4-7 8-7h13c5 0 8 3 8 8v7c0 6-4 10-10 10h-6z"/><path d="M18 13v9M25 13v9M32 14v8M10 22h14c3 0 4 5 0 6h-6"/>','<path d="M18 40c-5-3-7-8-6-13 1-3 3-4 6-4L13 7c-1-4 5-6 6-2l5 15 6-14c2-4 7-2 6 2l-5 15c4 0 6 3 6 7 0 6-4 10-9 10z"/><path d="M18 23c5-1 8 1 7 5h-6"/>','<path d="M17 42c-4-4-6-8-9-14-2-4 3-6 5-3l3 4V10c0-4 5-4 5 0v11V6c0-4 6-4 6 0v15V9c0-4 5-4 5 0v13-8c0-4 5-4 5 0v16c0 7-4 12-10 12z"/>'].map(d=>`<svg viewBox="0 0 48 48">${d}</svg>`);
// 知识彩蛋：偶尔出现，答错没有惩罚
async function egg(k){if(!landHum())return;if(!k){if(S.day<2||R(100)>=11)return;k=pick(['food','spot','fact'])}const p=pick(alive().filter(q=>!q.ai)),mix=a=>a.sort(()=>Math.random()-.5);
 if(k==='fact'){const s=pick(SK);await say(null,_`槟城冷知识：${s}，${SPOT[s][0]}。`,1800);return}
 const pool=k==='food'?Object.keys(FOOD):SK.filter(s=>W.LMK[s]),t=pick(pool),nm=q=>k==='food'?FOOD[q].n:q,o=mix([t,...mix(pool.filter(q=>q!==t)).slice(0,2)]);if(k==='spot')W.closeup(t,.2);
 NET.to=p.i;const v=await open(_`<div class="ct">${k==='food'?_`<img src="${pic.food[t]}" alt="">`:''}<h2>${k==='food'?_('猜猜这是什么美食？'):_('猜猜这是哪里？')}</h2><p>${ch(p).n}来猜，答对得 40 点券，答错也没关系。</p></div><div class="ls">${o.map((q,i)=>_`<button data-r="${i}"><span>${nm(q)}</span></button>`).join('')}</div>`),ok=o[+v]===t;NET.to=undefined;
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
 else if(S.day>4){const fit=q=>Object.keys(DIS).filter(k=>q.includes(k)&&(!DIS[k].w||DIS[k].w.includes(S.wxn)));if(Math.random()<.13){const c=fit(['flood','slide','gale']);if(c.length){const k=pick(c),z=pick(DIS[k].z.filter(q=>zones().includes(q)));S.warn={k,z};sfx.bad();hud();await say(null,_`气象局警报：${zn(z)}下回合可能有${DIS[k].n}。`,1700)}}
  else if(Math.random()<.05){const c=Object.keys(DIS).filter(k=>['fire','quake','dengue'].includes(k)&&(!DIS[k].w||DIS[k].w.includes(S.wx)));if(c.length)await strike(pick(c),null)}}
 for(const p of alive())if(p.ai&&!p.ins&&lands(p).filter(n=>n.t==='land'&&S.land[n.id].l>1).length>1&&Math.random()<(S.warn?.12:.08)){const f=cost(S.warn?1500:600);if(p.cash+p.bank>f*5){take(p,f);p.ins=12}}}
async function newDay(){fast=0;pace();S.day++;W.clock(tod());if(S.sale)S.sale--;S.stk.forEach((s,i)=>{s.d=clamp(s.d+(Math.random()-.5)*.02,-.02,.024);mv(i,s.d+(Math.random()-.49)*.09);s.h.push(s.p);if(s.h.length>24)s.h.shift()});
 while(S.gods.length<godN()){const at=anyTile();if(!S.gods.some(g=>g.at===at)&&!S.pl.some(p=>p.pos===at)&&!S.trap[at])S.gods.push({k:pick(Object.keys(GODS)),at})}W.setGods(S.gods);
 if(S.day%MONTH===0){if(S.months&&S.day>=S.months*MONTH)return;await inflate();
  for(const p of alive()){p.luck=lk(p)-Math.sign(lk(p));p.bank+=Math.round(p.bank*.03+stockV(p)*.02)}if(zones().includes('pk')){S.tin=pick([.5,.8,1,1.5,2,3]);await say(null,_`锡价变成平时的 ${S.tin} 倍，霹雳的地跟着调整收入。`,800)}for(const p of alive()){const v=income(p);if(v){p.bank+=v;if(!p.ai)await say(p,_`月初收入：住宅租金和工厂生产共 ${RM(v)}。`,900)}}await say(null,_('月初结算：存款利息 3%，股票派息 2%。'),900);
  const w=1+R(18),q=S.pl.find(p=>!p.dead&&p.lot.includes(w));await say(null,_`幸运号码开出 ${w}，${q?_`${ch(q).n}独得 ${RM(S.pot)}！`:_('没人中，奖池累积。')}`,1200);if(q){q.cash+=S.pot;S.pot=3000;sfx.win()}else S.pot+=1000;S.pl.forEach(p=>p.lot=[]);
  await report()}
 await sky();await visitors();if(S.day%3===0)await heat();if(S.rule==='card'&&S.day%3===0){for(const p of alive())addCard(p,pick(Object.keys(CARDS)));await say(null,_('卡片狂欢，每人送一张卡片！'),700)}await surprise();await egg();hud()}
// 旧地图存档换成新地图的格子编号
const MIG=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,45,37,38,39,40,46,47,48,60,57,52,53,54,55,56,58,59,50,63,51,65,66,71,67,68,69,82,72,74,76,62,75,79,80,81,83,73,86,87,91,85,90,93,94,95,96,97,95];
const MIG2=[0,1,2,3,4,5,6,7,8,9,10,29,11,12,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,37,30,31,32,33,34,35,36,38,39,40,41,42,43,44,45,46,47,48,49,50,52,53,54,55,56,57,58,59,60,61,62,63,64,66,81,67,69,71,72,73,74,75,76,89,77,79,80,85,82,83,84,86,87,88,23,90,91,92,93,94,95,96,97,98,99,100,101,102];
const MIG3=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103];
const MIG4=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,49,50,51,52,53,83,54,55,56,57,58,59,60,61,62,63,64,65,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,87,84,85,86,29,88,89,90,91,92,93,94,29,95,96,97,98,100,101,102,103,104];
const fixOld=s=>{if(s&&s.v===1&&!s.map){const m=o=>Object.fromEntries(Object.entries(o||{}).map(([k,v])=>[MIG[k],v]));s.land=m(s.land);s.trap=m(s.trap);s.gods.forEach(g=>g.at=MIG[g.at]);s.pl.forEach(p=>p.pos=MIG[p.pos]);s.map=2}if(s&&s.v===1&&s.map===2){const m=o=>Object.fromEntries(Object.entries(o||{}).map(([k,v])=>[MIG2[k],v]));s.land=m(s.land);s.trap=m(s.trap);s.gods.forEach(g=>g.at=MIG2[g.at]);s.pl.forEach(p=>p.pos=MIG2[p.pos]);s.map=3}if(s&&s.v===1&&s.map===3){const m=o=>Object.fromEntries(Object.entries(o||{}).map(([k,v])=>[MIG3[k],v]));s.land=m(s.land);s.trap=m(s.trap);s.gods.forEach(g=>g.at=MIG3[g.at]);s.pl.forEach(p=>p.pos=MIG3[p.pos]);s.map=4}if(s&&s.v===1&&s.map===4){const m=o=>Object.fromEntries(Object.entries(o||{}).map(([k,v])=>[MIG4[k],v])),a=l=>(l||[]).map(k=>MIG4[k]);s.land=m(s.land);s.trap=m(s.trap);s.box=a(s.box);s.hid=a(s.hid);if(s.hi&&s.hi.rent)s.hi.rent[3]=MIG4[s.hi.rent[3]];s.gods.forEach(g=>g.at=MIG4[g.at]);s.pl.forEach(p=>p.pos=MIG4[p.pos]);s.map=5}return s};
let memo='';const save=()=>{if(W.instant||(NET.on&&!NET.host))return;memo=JSON.stringify(S);try{localStorage.setItem(KEY,memo)}catch(e){}}, load=()=>{try{const s=fixOld(JSON.parse(localStorage.getItem(KEY)));return s&&s.v===1&&!s.over?s:null}catch(e){return null}};
async function run(){for(;;){if(NET.on)NET.sync();const p=P();if(!p.dead){if(NET.on&&NET.away(p))await NET.remote(p);else{await turn(p);await tasks()}NET.tn=null}if(NET.on)NET.sync();if(alive().length<2||(S.hum&&!alive().some(q=>!q.ai)))break;S.ti++;if(S.ti>=S.pl.length){S.ti=0;await newDay();if(S.months&&S.day>=S.months*MONTH)break}}
 S.over=1;save();if(NET.on)NET.finish();return end()}
async function end(){$('skip').hidden=true;fast=0;W.fz=false;W.setSpeed(spd);const a=[...S.pl].sort((x,y)=>(x.dead||0)-(y.dead||0)||total(y)-total(x));if(W.instant)return a;const w=a[0];W.focus(w.pos);sfx.win();for(let i=0;i<4;i++)setTimeout(()=>W.burst(w.pos,['#ffc93c','#d8336b','#0f7f80','#fff'],40),i*350);W.mood(w.i,true);for(const p of a.slice(1).reverse()){W.focus(p.pos);if(!p.dead)W.react(p.i,'cry');await say(p,ch(p).q.lose,500)}W.focus(w.pos);await say(w,ch(w).q.win,1200);const nu=S.hum?trophy(NET.on?w.i===NET.me:!w.ai):[],tt=titles();await praise(w,_`${ch(w).n}成为槟威大亨！`,_`总资产 ${RM(total(w))}，${tt[w.i]?tt[w.i][1]:''}`,_('看资产总结'),a.slice(1).map(p=>p.i));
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
 for(const p of S.pl)if(p.qr)l.push([_('小考成绩'),_`${ch(p).n}答对 ${p.qr[0]} 题，共 ${p.qr[1]} 题`]);const wr=(S.qw||[]).length?_('<p><b>答错的题目，再看一次</b></p>')+`<div class="ls">${S.qw.map(q=>`<div><span>${q[0]}<small>${_('答案是：')}${q[1]}</small></span></div>`).join('')}</div>`:'';
 return wr+(l.length?_`<p><b>本局精彩回顾</b></p><div class="ls">${l.map(q=>_`<div><span>${q[0]}<small>${q[1]}</small></span></div>`).join('')}</div>`:'')}
const withPrice=s=>{if(s&&s.zi)for(const z of ZK)if(!(z in s.zi)){s.zi[z]=s.cpi;s.zh[z]=[...s.ch]}if(s&&!s.wx){s.wx=s.day?rollWx(s.day):'sun';s.wxn=rollWx(s.day+1);s.flood=null;s.warn=null}if(s&&!s.zi){const v=1+Math.floor(s.day/MONTH)*.05;s.cpi=v;s.ch=[1,v];s.zi=Object.fromEntries(ZK.map(z=>[z,v]));s.zh=Object.fromEntries(ZK.map(z=>[z,[1,v]]))}return s};
function make(sel,months,cash,rule=pick(Object.keys(RULES).filter(k=>k!=='classic')),area=3){setArea(area);const T=Object.keys(TYPES).sort(()=>Math.random()-.5),free=N.filter(n=>n.on&&n.t==='land'&&n.p<(area?2400:2900)).map(n=>n.id).sort(()=>Math.random()-.5),land0={},ex=()=>rule==='card'?[1,2,3].map(()=>pick(Object.keys(CARDS))):[];const quick=months===2?1:0;const give=Math.min((rule==='lot'?3:0)+(quick?3:0),Math.floor(free.length/sel.length/2)+(quick?1:0));for(let k=0;k<give;k++)sel.forEach((x,i)=>{land0[free.pop()]={o:i,l:quick?1:0}});return withPrice({area,rule,quick,hot:null,task:rule==='classic'?[]:newTasks(area,quick),hid:free.slice(0,rule==='chest'?10:3),box:[],hi:{},v:1,map:5,nw:sel.map(()=>cash),day:0,ti:0,months,hum:sel.some(x=>x.r==='me')?1:0,land:land0,trap:{},gods:[],pot:5000,log:[],stk:STOCKS.map(()=>{const p=8+R(40);return{p,h:[p,p],d:.004}}),pl:sel.map((x,i)=>({i,ch:x.c,ai:x.r==='ai'?1:0,tp:x.r==='ai'?T[i%T.length]:null,cash:cash/2,bank:cash/2,pts:80,pos:START,veh:1,cards:[pick(Object.keys(CARDS)),'dice',...ex()],god:null,stay:null,slow:0,st:Array(8).fill(0),lot:[]}))})}
function stage(){W.clear();S.pl.forEach(p=>{W.pawn(p.i,p.ch);W.place(p.i,p.pos,p.veh,!!p.dead)});for(const id in S.land)W.setLand(+id,S.land[id].l,ch(S.pl[S.land[id].o]).c);for(const id in S.trap)W.setTrap(+id,S.trap[id]);W.setGods(S.gods);W.tour(S.tour?S.tour.z:null);W.setBoxes(S.box||[]);W.clock(tod())}
const ruleCard=()=>{const r=RULES[S.rule]||RULES.classic,a=S.pl.filter(p=>p.ai&&TYPES[p.tp]);return _`<div class="ct"><p class="lk g">本局规则</p><h2 style="font-size:42px">${r.n}</h2><p style="font-size:18px">${r.d}</p></div>${taskHtml()}${heatHtml()}${a.length?_`<p><b>对手性格</b></p><div class="ls">${a.map(p=>_`<div><img src="${face(p)}" alt=""><span>${ch(p).n}，${TYPES[p.tp].n}<small>${TYPES[p.tp].d}</small></span></div>`).join('')}</div>`:''}`};
function enter(s){S=withPrice(s);W.area=AREA[S.area]?S.area:3;setArea(W.area);watch();W.price=price;W.hot=S.hot||null;W.relabel();W.weather(S.wx);W.flood(S.flood?S.flood.z:null);$('title').hidden=true;$('hud').hidden=false;if(!S.gods.length)while(S.gods.length<godN())S.gods.push({k:pick(Object.keys(GODS)),at:anyTile()});stage();W.focus(P().pos);hud();W.onTap(id=>{if(act&&!busy&&veil.hidden)info(id)});}
async function begin(s){enter(s);if(NET.on)NET.open_();if(S.day===0&&S.ti===0&&!S.met){S.met=1;if(S.task.length)for(let i=0;i<60&&S.task.some(t=>S.pl.some(p=>TASK[t.k][1](p,t)));i++)S.task=newTasks(S.area,S.quick);save();await say(null,_('欢迎来到槟城！大家从光大出发。'),700);await open(ruleCard(),[[_('开始！'),1]])}return run()}

// ---- 隐藏角色 ----
const CUP='binwei-cup';let cup={g:0,w:0,b:0,r:0,seen:[]};try{const c=JSON.parse(localStorage.getItem(CUP));if(c)cup={g:+c.g||0,w:+c.w||0,b:+c.b||0,r:+c.r||0,seen:Array.isArray(c.seen)?c.seen:[]}}catch(e){}
const saveCup=()=>{try{localStorage.setItem(CUP,JSON.stringify(cup))}catch(e){}};
const locked=i=>CHARS[i].need&&!UNLOCK[CHARS[i].need].f(cup);
function trophy(win){const was=CHARS.map((u_,i)=>locked(i));cup.g++;if(win)cup.w++;saveCup();return CHARS.map((u_,i)=>i).filter(i=>was[i]&&!locked(i))}
// ---- 衣橱 ----
const EK='binwei-wear',looks={};try{const w=JSON.parse(localStorage.getItem(EK));for(const k in w||{})if(CHARS[k]&&WEAR[w[k]])W.wear[k]=w[k]}catch(e){}
const have=k=>({food:eaten.length,met:met.length,spot:album.length})[WEAR[k].k]??cup[WEAR[k].k]??0, owned=k=>have(k)>=WEAR[k].v;
const fresh=()=>{const n=Object.keys(WEAR).filter(k=>owned(k)&&!cup.seen.includes(k));if(n.length){cup.seen.push(...n);saveCup()}return n};
function put(c,k){if(NET.on)return;if(k)W.wear[c]=k;else delete W.wear[c];try{localStorage.setItem(EK,JSON.stringify(W.wear))}catch(e){}[pic.face[c],pic.full[c]]=pic.look(c,k);W.redress(c);if(S&&!$('hud').hidden)hud();else menuUI()}
async function closet(c=0){fresh();for(;;){const now=W.wear[c]||'',L=looks[c]=looks[c]||Object.fromEntries(['',...Object.keys(WEAR)].map(k=>[k,pic.look(c,k)[0]]));
 const y=sheet.scrollTop,pr=open(_`<h2>衣橱</h2><div class="who">${CHARS.map((q,i)=>locked(i)?'':_`<button data-r="c${i}" class="${i===c?'on':''}" aria-label="${q.n}"><img src="${pic.face[i]}" alt=""></button>`).join('')}</div><div class="ct"><img src="${pic.full[c]}" alt=""><p><b>${CHARS[c].n}</b>${now?_`，${WEAR[now].n}`:''}</p></div><div class="wr">${['',...Object.keys(WEAR)].map(k=>{const ok=!k||owned(k);return _`<button data-r="w${k}" class="${k===now?'on':''}" ${ok?'':'disabled'}><img src="${L[k]}" alt="">${k?WEAR[k].n:_('原本的样子')}<small>${ok?k===now?_('穿着'):'':_`${WEAR[k].t}（${Math.min(have(k),WEAR[k].v)}/${WEAR[k].v}）`}</small></button>`}).join('')}</div>`,[[_('完成'),0]]);sheet.scrollTop=y;const v=await pr;if(typeof v!=='string')return;if(v[0]==='c')c=+v.slice(1);else{put(c,v.slice(1));sfx.build()}}}
$('closet').onclick=()=>{audio();sfx.tap();closet(Math.max(0,pk.indexOf('me')))};
// ---- 画质：画面太慢时自动打开省电画质 ----
const QK='binwei-lite';let lite=null;try{lite=localStorage.getItem(QK)}catch(e){}
function setLite(v){lite=v?'1':'0';try{localStorage.setItem(QK,lite)}catch(e){}W.quality(!!v)}
function watch(){if(lite!==null)return;let n=0,t0=0,bad=0;const f=t=>{if(lite!==null)return;if(document.hidden||W.paused){n=0}else{if(!n)t0=t;if(++n>40){const ms=(t-t0)/(n-1);bad=ms>48?bad+1:0;n=0;if(bad>=3){setLite(true);bub(null,_('手机有点慢，已打开省电画质。可以在菜单里关掉。'),1200);return}}}requestAnimationFrame(f)};setTimeout(()=>requestAnimationFrame(f),6000)}
// ---- 标题 ----
const pk=['me','ai','ai','ai','','','',''];let len=BOOTH||!cup.g?2:8,cash=20000,mode=1,area=null;const areaNow=()=>area??(BOOTH?1:len===2?0:len===4?1:3); // 没选过就按长度给合适的地图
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
 seg('s-area',_('地图'),[0,1,2,4,3].map(i=>[AREA[i].n,i]),areaNow(),v=>area=v);$('areat').textContent=tr(AREA[areaNow()].d);
 seg('s-mode',_('玩法'),[[_('每局不同'),1],[_('经典'),0]],mode,v=>mode=v);seg('s-len',_('长度'),[[_('快玩'),2],[_('4 个月'),4],[_('8 个月'),8],[_('12 个月'),12],[_('打到破产'),0]],len,v=>len=v);seg('s-cash',_('本钱'),[[_('RM1 万'),10000],[_('RM2 万'),20000],[_('RM4 万'),40000]],cash,v=>cash=v);$('start').disabled=pk.filter(Boolean).length<2}
$('pick').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;sfx.tap();const i=+b.dataset.c;if(locked(i))return;const n=pk.filter(Boolean).length;pk[i]=pk[i]==='me'?'ai':pk[i]==='ai'?'':n<4?'me':'';menuUI()};
$('teach').onclick=()=>{audio();sfx.tap();banks()};
$('disc').onclick=()=>{audio();sfx.tap();notice()};
$('task').onclick=()=>{if(act&&!busy&&veil.hidden)open(_('<h2>任务和热潮</h2>')+taskHtml()+heatHtml(),back)};
$('skip').onclick=()=>{fast=1;pace();hud()};
// ===== 联机：房主的手机主持，每人在自己的手机上走自己的回合，其他手机跟着播放 =====
// 连线用 PeerJS（WebRTC）。房主 = host，me = 自己的座位，drive = 现在由这台设备算结果
{
const PRE='penang-tycoon-', SK_='binwei-seat', RK='binwei-room', SHOW=['focus','react','burst','setLand','place','closeup','ride','setTrap','setGods','moving','tour','setBoxes','flood','weather','shake','settle','rail','hop','clock','star','unstar','trip','sail','landing','leave','flyOff','dice','mood','setSpeed','relabel'], SLOW=['settle','rail','hop','trip','sail','landing','flyOff','dice'];
const raw={}, ses=(k,v)=>{try{if(v===undefined)return JSON.parse(sessionStorage.getItem(k));v===null?sessionStorage.removeItem(k):sessionStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}, loc=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
const rid=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(b=>'abcdefghijkmnpqrstuvwxyz23456789'[b%32]).join('');
const nick=t=>String(t??'').replace(/[<>&"'`{}|\\\u200b]/g,'').trim().slice(0,10);
let peer=null, seats=[], ups=null, last=Date.now(), lang0=null, asks={}, aid=0, away=null, stop=0, lob=null, retry=0, idle_=60;
const now=()=>Date.now();
// 别人传来的文字先洗干净，才放进画面
const clean=t=>t.replace(/"/g,'&quot;').replace(/<(?!\/?(b|small|br)>)/g,'&lt;');
const safe=j=>JSON.parse(j,(k,v)=>typeof v==='string'?clean(v):v);
const OKT=new Set('DIV P H2 H3 B I EM SMALL SPAN BR IMG BUTTON SVG PATH CIRCLE RECT G POLYLINE U'.split(' '));
const wash=h=>{const t=document.createElement('template');t.innerHTML=h;for(const e of[...t.content.querySelectorAll('*')]){if(!OKT.has(e.tagName.toUpperCase())){e.remove();continue}for(const a of[...e.attributes])if(/^on|href|srcdoc|action/i.test(a.name)||(a.name==='src'&&!/^data:image\/|^@/.test(a.value))||/url\(|expression/i.test(a.value))e.removeAttribute(a.name)}return t.innerHTML};
// 图片每台手机都有，只传编号
let u2k=null,k2u={};const pics=()=>{if(u2k)return;u2k=new Map;const w=(o,p)=>{for(const k in o){const v=o[k],q=p+'.'+k;typeof v==='string'?(u2k.set(v,q),k2u[q]=v):v&&typeof v==='object'&&w(v,q)}};w(pic,'@')};
const pack=h=>{pics();return h.replace(/src="(data:[^"]+)"/g,(m,u)=>u2k.has(u)?`src="${u2k.get(u)}"`:'')}, unpack=h=>{pics();return wash(h).replace(/src="(@[^"]*)"/g,(m,k)=>k2u[k]?`src="${k2u[k]}"`:'')};
const tx=(c,m)=>{try{if(c&&c.open)c.send(JSON.stringify(m))}catch(e){}}, all=(m,no)=>seats.forEach((q,i)=>{if(i!==no&&q&&q.c)tx(q.c,m)});
const live=i=>{const q=seats[i];return!!(q&&q.c&&q.c.open)};
// ---- 发送：自己在走的时候，把动作告诉大家 ----
const shout=e=>{if(NET.host)all({t:'e',e});else tx(ups,{t:'e',e})};
let sent={},timer=0;
const flush=()=>{clearTimeout(timer);timer=0;if(!NET.on||!NET.drive||!S)return;const d={};let n=0;for(const k in S){const j=JSON.stringify(S[k]);if(j!==undefined&&sent[k]!==j){sent[k]=j;d[k]=S[k];n++}}if(n)shout({k:'S',d})};
Object.assign(NET,{
 cast(e){if(!NET.on||!NET.drive||NET.mute)return;shout(e)},
 dirty(){if(NET.on&&NET.drive&&!timer)timer=setTimeout(flush,250)},
 async quiet(f){NET.mute++;try{return await f()}finally{NET.mute--}},
 away:p=>NET.host&&!p.ai&&p.i!==NET.me,
 // 断线的人由电脑代打，回来就还给他
 sync(){if(!NET.host)return;S.pl.forEach((p,i)=>{if(!seats[i]||i===NET.me)return;const on=live(i);if(on&&p.off){p.off=0;p.ai=0;p.tp=null}else if(!on&&!p.off){p.off=1;p.ai=1;p.tp=p.tp||Object.keys(TYPES)[i%4]}});hud()},
 open(h,b){if(!NET.drive)return S&&S.over?open0(h,b):auto(h,b,idle_);const to=NET.to;
  if(to===undefined?NET.tn!==null&&NET.tn===NET.me:to===NET.me)return auto(h,b,idle_);
  if(to!==undefined)return ask(to,h,b);
  if(NET.host){flush();shout({k:'info',h:pack(h),b:b.map(q=>[q[0],0,q[2]||'',0])});return auto(h,b,12)}return auto(h,b,idle_)},
 // 礼物：大家同时选，再一个一个打开
 async gifts(a,big){const l=a.map(p=>{const g=pick(GIFT.filter(q=>!q[3]||q[3](p)));return{p,g}});flush();
  await Promise.all(l.map(async({p,g})=>{if(p.ai)return;await to(p,_`<div class="ct"><h2>${big?_('本月之星加送一份！'):_`${ch(p).n}的神秘礼物`}</h2><p>三个盒子，选一个打开。</p></div><div class="gf">${[0,1,2].map(i=>_`<button data-r="${i}" aria-label="${_('神秘礼物')}"><img src="${pic.gift[i]}" alt=""></button>`).join('')}</div>`,[],20);await to(p,_`<div class="ct"><img src="${pic.gift[3]}" alt=""><h2>${g[0]}</h2><p>${g[1]}</p></div>`,[[_('收下'),1]],12)}));
  for(const{p,g}of l){const h=!g[3]||g[3](p)||g[0]==='神秘地契'&&idle().length?g:GIFT[1];await say(p,_`打开神秘礼物，得到${h[0]}！`,big?900:500);await h[2](p)}hud()},
 game(p){if(p.i===NET.me)return angpow(p);return post(p.i,{k:'game',p:p.i},45,10).then(v=>clamp(Math.round(+v)||0,0,60))},
 async remote(p){const i=p.i,snap=JSON.stringify(S);NET.tn=i;flush();NET.drive=0;hud();tx(seats[i].c,{t:'turn',i,S:snap});all({t:'who',i},i);
  const ok=await new Promise(r=>{away={i,r,at:now(),snap}});away=null;NET.drive=1;sent={};NET.tn=null;
  if(ok){if(S.pl[i]&&S.pl[i].ai&&!S.pl[i].off)S.pl[i].ai=0;flush();return}
  // 中途断线：回到这回合开始的样子，由电脑走完
  q=[];S=JSON.parse(snap);NET.sync();if(!S.pl[i].off)Object.assign(S.pl[i],{off:1,ai:1,tp:S.pl[i].tp||Object.keys(TYPES)[0]});W.hot=S.hot;stage();W.relabel();all({t:'load',S:JSON.stringify(S)});await say(null,_`${ch(S.pl[i]).n}断线了，电脑先代打。`,900);await turn(P());await tasks()},
 finish(){flush();all({t:'over'});NET.drive=0;stop=1;loc(RK,{})},
 leave(){stop=1;ses(SK_,null);if(NET.host)all({t:'bye'});setTimeout(home,150)},
 chip(){const e=$('nt');if(!NET.on||!S||S.over){e.hidden=true;return}const p=P(),m=p.i===NET.me&&!!act;if(m){e.hidden=true;return}e.className='';e.hidden=!P()||P().ai||p.i===NET.me;if(!e.hidden)e.textContent=_`等${tr(ch(p).n)}行动…`},
 open_(){NET.tn=null;NET.drive=NET.host?1:0;sent={};if(NET.host)flush()}
});
const to=(p,h,b,sec)=>p.i===NET.me?auto(h,b,sec):ask(p.i,h,b,sec);
// ---- 时间到自动选，免得大家一直等 ----
const pre=(h,b)=>{const g=b.filter(q=>!q[3]),z=g.find(q=>q[1]===0)||g.find(q=>q[1]===1)||g[0];if(z)return z[1];const m=[...h.matchAll(/<button data-r="([^"]*)"([^>]*)>/g)].find(m=>!/disabled/.test(m[2]));return m?m[1]:1};
function auto(h,b,sec){const pr=open0(h,b),mine=sheet.done,end=now()+sec*1000,cd=$('cd'),t=setInterval(()=>{if(sheet.done!==mine){clearInterval(t);cd.hidden=true;return}const l=Math.ceil((end-now())/1000);cd.hidden=l>15||sec<20||/<canvas/.test(h);cd.textContent=_`${Math.max(0,l)} 秒后自动选择`;if(l<=0){clearInterval(t);cd.hidden=true;if(sec>15)idle_=12;mine(pre(h,b))}},500);return pr.finally(()=>{clearInterval(t);cd.hidden=true})}
addEventListener('pointerdown',()=>{idle_=60;rollT=0},true); // 没人碰手机就缩短等待，一碰就恢复 60 秒
let rollT=0;setInterval(()=>{if(!NET.on)return;const e=$('nt');if(!act){rollT=0;return}if(busy){rollT=now()+idle_*500;return}if(!rollT)rollT=now()+idle_*1000;const l=Math.ceil((rollT-now())/1000);if(l<=20){e.className='up';e.hidden=false;e.textContent=_`${Math.max(0,l)} 秒后自动掷骰子`}else e.hidden=true;if(l<=0){rollT=0;e.hidden=true;idle_=12;$('roll').click()}},500);
// 问另一台手机的玩家
function post(i,m,sec,def){if(!live(i))return Promise.resolve(def);const id=++aid;return new Promise(r=>{const t=setTimeout(()=>fin(def),(sec+15)*1000),fin=v=>{clearTimeout(t);delete asks[id];r(v)};asks[id]={i,fin,def};tx(seats[i].c,{t:'e',e:{...m,id}})})}
async function ask(i,h,b,sec=idle_){const d=pre(h,b),v=await post(i,{k:'ask',h:pack(h),b:b.map(q=>[q[0],0,q[2]||'',q[3]?1:0]),sec},sec,null);if(Array.isArray(v)){if(v[0]==='b'&&b[v[1]]&&!b[v[1]][3])return b[v[1]][1];if(v[0]==='r'&&new RegExp(`data-r="${String(v[1]).replace(/[^\w,-]/g,'')}"`).test(h))return String(v[1])}return d}
// ---- 播放：照顺序演出别人的动作 ----
let q=[],going=0;
const feed=e=>{q.push(e);if(q.length>160)jump();pump()};
function jump(){const keep=[],d={};for(const e of q){if(e.k==='S')Object.assign(d,e.d);else if(!['w','say','fl','sfx','info'].includes(e.k))keep.push(e)}take_(d);if(S)stage();q=keep} // 落后太多就直接跳到最新
const take_=d=>{if(!S)return;Object.assign(S,JSON.parse(JSON.stringify(d)));if('hot'in d)W.hot=S.hot;hud()};
async function pump(){if(going)return;going=1;while(q.length){const e=q.shift();try{await play(e)}catch(x){console.warn('net',x)}}going=0}
async function play(e){const hurry=q.length>25;switch(e.k){
 case'S':take_(e.d);break;
 case'w':{if(e.f==='setSpeed'){W.fz=!!e.z;raw.setSpeed(e.a[0]);break}const pr=raw[e.f](...e.a);if(SLOW.includes(e.f)||(e.f==='setLand'&&e.a[3])){if(hurry)raw.setSpeed(12);await pr}break}
 case'say':{const p=S.pl[e.p];if(hurry)raw.setSpeed(12);await bub(p,wash(e.t),hurry?200:e.ms);if(hurry&&!q.length)raw.setSpeed(spd);break}
 case'fl':fl(e.a[0],String(e.a[1]),/^#[0-9a-f]{3,8}$/i.test(e.a[2])?e.a[2]:'#333');break;
 case'sfx':sfx0[e.f]&&sfx0[e.f]();break;
 case'info':await auto(unpack(e.h),btns(e.b),10);break;
 case'ask':{const v=await auto(unpack(e.h),btns(e.b,1),e.sec||idle_);tx(ups,{t:'ans',id:e.id,v:typeof v==='string'?['r',v]:v});break}
 case'game':{const v=await angpow(S.pl[e.p]);tx(ups,{t:'ans',id:e.id,v});break}
 case'fn':await e.f();break}}
const btns=(b,ix)=>(b||[]).map((x,i)=>[wash(String(x[0])),ix?['b',i]:1,x[2]==='alt'?'alt':'',x[3]?1:0]);
for(const k of SHOW){const f=raw[k]=W[k];W[k]=(...a)=>{if(NET.on&&NET.drive&&!NET.mute&&!W.instant){if(k==='relabel')flush();while(a.length&&a[a.length-1]===undefined)a.pop();shout(k==='setSpeed'?{k:'w',f:k,a,z:W.fz}:{k:'w',f:k,a})}return f(...a)}}
const sfx0={};for(const k of['hop','coin','pay','dice','build','bad','win','jet','horn']){const f=sfx0[k]=sfx[k];sfx[k]=()=>{NET.cast({k:'sfx',f:k});return f()}}
// 分页被盖住时，画面会停；联机时用计时器让它继续走
{let t=now();setInterval(()=>{const n=now();if(NET.on&&document.hidden&&!W.paused&&S)for(let k=Math.min(2000,n-t);k>0;k-=60)W.tick(Math.min(60,k));t=n},250)}
// ---- 连线 ----
const lib=()=>window.Peer?Promise.resolve():new Promise((r,x)=>{const e=document.createElement('script');e.src='peerjs.min.js';e.onload=r;e.onerror=()=>x({type:'lib'});document.head.append(e)});
const make_=id=>lib().then(()=>new Promise((r,x)=>{const p=window.BWPEER?new Peer(id,window.BWPEER):id?new Peer(id):new Peer(),t=setTimeout(()=>{p.destroy();x({type:'timeout'})},15000);p.on('open',()=>{clearTimeout(t);r(p)});p.on('error',e=>{clearTimeout(t);x(e)})}));
const why=e=>({'peer-unavailable':_('找不到这个房间。请检查号码，或请房主重新开房。'),lib:_('连线程序载入失败，请检查网络。')})[e&&e.type]||_('连不上连线服务。请检查网络，或换成手机数据再试。联机只能在公开网址玩。');
const home=()=>{location.href=location.pathname};
const awake=async()=>{try{await navigator.wakeLock.request('screen')}catch(e){}};document.addEventListener('visibilitychange',()=>{if(NET.on&&!document.hidden)awake()});
const URL_=()=>'https://sclim999.github.io/monopolygameBMVersion/?r='+NET.code;
// ---- 房主 ----
async function host(code,sv){for(let i=0;;i++){NET.code=code||String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000);try{peer=await make_(PRE+NET.code);break}catch(e){if(e.type!=='unavailable-id'||i>4)throw e;if(code)await new Promise(r=>setTimeout(r,3000))}}
 NET.host=1;NET.me=0;peer.on('connection',c=>{c.on('data',m=>{try{hear(c,JSON.parse(m))}catch(e){console.warn('net',e)}});const off=()=>drop(c);c.on('close',off);c.on('error',off)});
 peer.on('disconnected',()=>{if(!stop)setTimeout(()=>{try{peer.reconnect()}catch(e){}},2000)});peer.on('error',()=>{});
 setInterval(()=>{all({t:'ping'});const n=now();seats.forEach((q,i)=>{if(q&&q.c&&n-q.at>20000)drop(q.c)});if(away&&n-away.at>(live(away.i)?150000:20000)){if(live(away.i))drop(seats[away.i].c);const a=away;a.r(false)}},4000)}
function drop(c){const i=seats.findIndex(q=>q&&q.c===c);try{c.close()}catch(e){}if(i<0)return;if(!S){seats.splice(i,1);lobby_();return}seats[i].c=null;for(const id in asks)if(asks[id].i===i)asks[id].fin(asks[id].def);if(away&&away.i===i)away.at=now()}
function hear(c,m){const i=seats.findIndex(q=>q&&q.c===c),z=seats[i];if(z)z.at=now();switch(m.t){
 case'join':{const k=String(m.key).slice(0,24),old=seats.findIndex(q=>q&&q.key===k);
  if(S){if(old<0||old===0){tx(c,{t:'no',why:'late'});return}const z=seats[old];if(z.c&&z.c!==c)try{z.c.close()}catch(e){}z.c=c;z.at=now();const mine=away&&away.i===old;tx(c,startMsg(old));if(mine){away.at=now();tx(c,{t:'turn',i:old,S:away.snap})}return}
  if(old>0)seats.splice(old,1);if(seats.length>3){tx(c,{t:'no',why:'full'});return}
  const z={key:k,c,at:now(),n:nick(m.n)||_`玩家 ${seats.length+1}`,ch:-1,w:WEAR[m.w]?m.w:''};seats.push(z);const f=pickCh(m.ch);z.ch=f;lobby_();break}
 case'ch':if(z&&!S&&CHARS[m.ch]&&!seats.some(q=>q.ch===+m.ch)){z.ch=+m.ch;z.w=WEAR[m.w]?m.w:'';lobby_()}break;
 case'ans':if(asks[m.id]&&asks[m.id].i===i)asks[m.id].fin(typeof m.v==='number'?m.v:Array.isArray(m.v)?m.v.slice(0,2):null);break;
 case'e':if(away&&away.i===i&&okE(m.e)){away.at=now();all({t:'e',e:m.e},i);feed(m.e.k==='S'?{k:'S',d:safe(JSON.stringify(m.e.d))}:m.e)}break;
 case'done':if(away&&away.i===i){const a=away,n=safe(m.S);feed({k:'fn',f(){if(n&&Array.isArray(n.pl)&&n.pl.length===S.pl.length&&n.ti===S.ti){S=n;W.hot=S.hot;hud()}a.r(true)}})}break}}
const okE=e=>e&&(e.k==='w'?SHOW.includes(e.f)&&Array.isArray(e.a):['S','say','fl','sfx'].includes(e.k));
const pickCh=w=>{const u=seats.map(q=>q.ch);if(CHARS[w]&&!u.includes(+w))return+w;return CHARS.findIndex((c,i)=>!c.need&&!u.includes(i))};
const startMsg=i=>({t:'start',i,S:JSON.stringify(S),lang:LANG,wear:W.wear,bank:[bankK,mineQ,qf]});
const view=()=>({code:NET.code,seats:seats.map(q=>({n:q.n,ch:q.ch})),ai:lob.ai,info:[areaNow(),len,cash]});
function lobby_(){if(!lob||S)return;all({t:'lobby',v:view()});seats.forEach((q,i)=>i&&tx(q.c,{t:'you',i}));if(lob.up)lob.up()}
const list=(v,me)=>`<div class="ls">${v.seats.map((q,i)=>`<div><img src="${pic.face[q.ch]||''}" alt=""><span>${nick(q.n)}<small>${tr(CHARS[q.ch]?CHARS[q.ch].n:'')}${i===0?' · '+_('房主'):''}${i===me?' · '+_('你'):''}</small></span>${me===0&&i?`<button class="sm w" data-r="k${i}">${_('移除')}</button>`:''}</div>`).join('')}${v.ai?`<div><span>${_`电脑对手 ${v.ai} 位`}</span></div>`:''}</div>`;
const chars=(v,me)=>`<p><b>${_('选你的角色')}</b></p><div class="wh">${CHARS.map((c,i)=>locked(i)?'':`<button data-r="c${i}" aria-label="${tr(c.n)}" class="${v.seats[me]&&v.seats[me].ch===i?'on':''}" ${v.seats.some((q,j)=>j!==me&&q.ch===i)?'disabled':''}><img src="${pic.face[i]}" alt=""></button>`).join('')}</div>`;
const what=v=>`<p>${_('地图')}: ${tr(AREA[v.info[0]].n)} · ${_('长度')}: ${v.info[1]===2?_('快玩'):v.info[1]?_`${v.info[1]} 个月`:_('打到破产')} · ${_('本钱')}: ${RM(v.info[2])}</p>`;
async function hostRoom(n){await open0Wait(_('正在开房间…'),()=>host());seats=[{key:'host',n,ch:Math.max(0,pk.indexOf('me')),c:null}];lob={ai:1};let note='';
 for(;;){const v=view(),mx=4-seats.length;lob.ai=v.ai=Math.min(lob.ai,mx);let up=0;const pr=open0(`<h2>${_('你的房间')}</h2><p>${_('朋友按「联机对战」，再输入这个号码：')}</p><div class="code">${NET.code}</div>${note?`<p><b>${note}</b></p>`:''}<button class="sm" data-r="s" style="width:100%">${_('分享加入链接')}</button>${list(v,0)}<p><b>${_('电脑对手')}</b></p><div class="num" style="grid-template-columns:repeat(4,1fr)">${[0,1,2,3].map(i=>`<button data-r="a${i}" class="${i===v.ai?'on':''}" ${i>mx?'disabled':''}>${i}</button>`).join('')}</div>${chars(v,0)}${what(v)}<p style="font-size:14px;color:var(--soft)">${_('房主要一直开着这个画面。每一步最多等 60 秒，之后自动选择。玩家的设备会直接连线，对方的设备可能得知你的网络地址，请只和认识的人玩。')}</p>`,[[_('关掉房间'),'x','alt'],[seats.length<2?_('等人加入…'):_('开始游戏'),'go','',seats.length<2]]),y=sheet.dataset.y|0;sheet.scrollTop=y;const d=sheet.done;lob.up=()=>{up=1;sheet.dataset.y=sheet.scrollTop;d('~')};const r=await pr;sheet.dataset.y=up?sheet.dataset.y:sheet.scrollTop;note='';
  if(r==='x')return NET.leave();if(r==='go')break;if(r==='s'){try{if(navigator.share)await navigator.share({title:tr('槟威大亨'),text:_`来玩槟威大亨！房间号 ${NET.code}`,url:URL_()});else{await navigator.clipboard.writeText(URL_());note=_('链接已复制。')}}catch(e){if(e.name!=='AbortError')note=URL_()}}
  if(r[0]==='a')lob.ai=+r[1];if(r[0]==='c')seats[0].ch=+r.slice(1);if(r[0]==='k'){const c=seats[+r[1]];if(c){tx(c.c,{t:'no',why:'out'});const k=c.c;setTimeout(()=>drop(k),200);seats.splice(+r[1],1)}}if(r!=='~'&&r!=='s'){const u=lob.up;lob.up=null;lobby_();lob.up=u}}
 lob.up=null;const free=CHARS.map((c,i)=>i).filter(i=>!CHARS[i].need&&!seats.some(q=>q.ch===i)),sel=[...seats.map(q=>({c:q.ch,r:'me'})),...free.slice(0,lob.ai).map(c=>({c,r:'ai'}))];
 const s=make(sel,len,cash,mode?undefined:'classic',areaNow());seats.forEach((q,i)=>{s.pl[i].nm=q.n;if(i){if(q.w)W.wear[q.ch]=q.w;else delete W.wear[q.ch];dress(q.ch)}});s.room=NET.code;go(s)}
const dress=c=>{[pic.face[c],pic.full[c]]=pic.look(c,W.wear[c]||'');u2k=null};
const keepRoom=()=>loc(RK,{code:NET.code,seats:seats.map(q=>({key:q.key,n:q.n,ch:q.ch}))});
function go(s){NET.on=1;awake();if(!s.gods.length)while(s.gods.length<(s.rule==='gods'?6:3))s.gods.push({k:pick(Object.keys(GODS)),at:pick(N.filter(n=>n.on&&!n.fer&&n.id!==START)).id});S=s;keepRoom();seats.forEach((z,i)=>i&&z.c&&tx(z.c,startMsg(i)));begin(s)}
// 房主重新打开网页：用原来的号码再开，朋友的手机会自己连回来
NET.resume=sv=>{const r=loc(RK);if(!sv||!sv.room||!r||r.code!==sv.room)return false;(async()=>{await open0Wait(_('正在重新打开房间…'),()=>host(r.code));seats=r.seats.map(q=>({...q,c:null,at:0}));S=sv;NET.on=1;await open0Wait(_('等朋友连回来…'),()=>new Promise(f=>{const t0=now(),t=setInterval(()=>{if(seats.every((q,i)=>!i||live(i))||now()-t0>25000){clearInterval(t);f()}},500)}));go(sv)})().catch(e=>fail(e));return true};
async function open0Wait(t,f){open0(`<h2>${t}</h2><p>${_('请等一下。')}</p>`);const d=sheet.done;try{return await f()}finally{if(sheet.done===d)d(0)}}
async function fail(e){NET.on=0;stop=1;try{peer&&peer.destroy()}catch(x){}ses(SK_,null);await open0(`<h2>${_('连线不成功')}</h2><p>${typeof e==='string'?e:why(e)}</p>`,[[_('知道了'),1]]);home()}
// ---- 加入的人 ----
async function joinRoom(code,n,key){NET.code=code;NET.key=key;NET.host=0;stop=0;peer=await make_();const c=peer.connect(PRE+code,{reliable:true});await new Promise((r,x)=>{const t=setTimeout(()=>x({type:'timeout'}),15000);c.on('open',()=>{clearTimeout(t);r()});peer.on('error',e=>{clearTimeout(t);x(e)})});ups=c;last=now();ses(SK_,{code,n,key});
 c.on('data',m=>{last=now();try{guest(JSON.parse(m))}catch(e){console.warn('net',e)}});c.on('close',lost);c.on('error',lost);setInterval(()=>{if(!stop&&now()-last>20000)lost()},3000);const me=Math.max(0,pk.indexOf('me'));tx(c,{t:'join',key,n,ch:me,w:W.wear[me]||''})}
function lost(){if(stop)return;stop=1;const q=ses(SK_);if(q){q.back=now();ses(SK_,q)}location.href=location.pathname}
let gv=null,gi=-1,ended=0;
function guest(m){switch(m.t){
 case'ping':tx(ups,{t:'pong'});break;
 case'lobby':gv=m.v;if(lob&&lob.up)lob.up();break;case'you':gi=m.i;if(lob&&lob.up)lob.up();break;
 case'no':stop=1;fail({late:_('这个房间已经开局了。'),full:_('这个房间满了，最多 4 个人。'),out:_('房主把你移出房间了。')}[m.why]||'');break;
 case'bye':stop=1;fail(_('房主关掉了房间。'));break;
 case'start':{const s=safe(m.S);NET.me=m.i;NET.on=1;NET.drive=0;awake();if(['zh','ms','en'].includes(m.lang)&&m.lang!==LANG){LANG=m.lang;applyLang()}for(const k in W.wear)delete W.wear[k];for(const k in m.wear)if(CHARS[k]&&WEAR[m.wear[k]])W.wear[k]=m.wear[k];CHARS.forEach((c,i)=>dress(i));if(m.bank){bankK=m.bank[0]==='own'||m.bank[0]==='cpp'?m.bank[0]:null;mineQ=cleanQ(m.bank[1]||[]);qf=+m.bank[2]||0}if(lob)lob.up=null;lob=null;if(sheet.done)sheet.done('start');q=[];enter(s);break}
 case'load':q=[];feed({k:'fn',f(){S=safe(m.S);W.hot=S.hot;stage();W.relabel();hud()}});break;
 case'who':feed({k:'fn',f(){S.ti=m.i;hud()}});break;
 case'e':{const e=m.e;feed(e.k==='S'?{k:'S',d:safe(JSON.stringify(e.d))}:e);break}
 case'turn':feed({k:'fn',async f(){S=safe(m.S);W.hot=S.hot;W.fz=false;sent={};for(const k in S)sent[k]=JSON.stringify(S[k]);NET.me=m.i;NET.drive=1;navigator.vibrate&&navigator.vibrate(60);await turn(P());await tasks();NET.tn=null;flush();NET.drive=0;act=null;tx(ups,{t:'done',S:JSON.stringify(S)});hud()}});break;
 case'over':if(!ended){ended=1;stop=1;ses(SK_,null);feed({k:'fn',f(){S.over=1;NET.drive=0;end()}})}break}}
async function wait_(){lob={};for(;;){const v=gv;let r;const pr=v?open0(`<h2>${_`房间 ${v.code}`}</h2><p>${_('等房主按「开始游戏」。')}</p>${list(v,gi)}${chars(v,gi)}${what(v)}`,[[_('离开房间'),'x','alt']]):open0(`<h2>${_('连上了')}</h2><p>${_('请等一下。')}</p>`),d=sheet.done;lob.up=()=>d('~');r=await pr;if(r==='start'||!lob)return;if(r==='x')return NET.leave();if(r&&r[0]==='c')tx(ups,{t:'ch',ch:+r.slice(1),w:W.wear[+r.slice(1)]||''})}}
// ---- 标题的「联机对战」 ----
const name_=()=>nick(loc('binwei-name')||'');
async function online(code=''){let err='';for(;;){const pr=open0(`<h2>${_('联机对战')}</h2><p>${_('最多 4 个人，每人用自己的手机。一个人开房间，其他人输入房间号。')}</p>${err?`<p class="err">${err}</p>`:''}<p><b>${_('你的名字')}</b></p><input class="inp" id="nn" maxlength="10" autocomplete="off" value="${name_()}" aria-label="${_('你的名字')}"><p><b>${_('房间号')}</b></p><input class="inp" id="rc" inputmode="numeric" maxlength="6" autocomplete="off" value="${code}" placeholder="${_('加入朋友的房间才要填')}" aria-label="${_('房间号')}">`,[[_('取消'),0,'alt'],[_('加入房间'),2],...(code?[]:[[_('开新房间'),1]])]);let n='',c='';const f=()=>{n=nick($('nn').value);c=$('rc').value.replace(/\D/g,'')};f();$('nn').oninput=$('rc').oninput=f;const v=await pr;if(!v)return;if(!n){err=_('请先写你的名字。');code=c;continue}loc('binwei-name',n);
  if(v===1){try{await hostRoom(n)}catch(e){await fail(e)}return}
  if(c.length!==6){err=_('房间号是 6 个数字。');code=c;continue}
  try{await open0Wait(_('正在加入…'),()=>joinRoom(c,n,rid(20)));return await wait_()}catch(e){err=why(e);code=c;try{peer&&peer.destroy()}catch(x){}}}}
$('online').onclick=()=>{audio();sfx.tap();online()};
// 打开网页时：有邀请链接就问要不要加入；刚断线就自动连回去
NET.link=()=>{const b=ses(SK_);if(b&&b.back&&now()-b.back<18e4){(async()=>{const t0=now();for(;;){try{await open0Wait(_('断线了，正在连回房间…'),()=>joinRoom(b.code,b.n,b.key));ses(SK_,{code:b.code,n:b.n,key:b.key});return await wait_()}catch(e){try{peer&&peer.destroy()}catch(x){}if(now()-t0>9e4)return fail(_('连不回房间。房主可能已经离开。'));await open0Wait(_('断线了，正在连回房间…'),()=>new Promise(r=>setTimeout(r,3000)))}}})();return true}
 const r=(PARAM.get('r')||'').replace(/\D/g,'');if(r.length===6){online(r);return true}return false};
}

$('album').onclick=()=>{audio();sfx.tap();guide()};
const boot=d=>{d=fixOld(d);W.init($('c'));if(lite==='1')W.quality(true);pic=W.portraits();W.title();W.snap();menuUI();applyLang();$('load').remove();const sv=(d&&d.v===1&&!d.over)?d:load();if(sv&&!BOOTH){$('cont').hidden=false;$('cont').onclick=()=>NET.resume(sv)||begin(sv)}
 if(!NET.link())gotQ();$('start').onclick=()=>begin(make(pk.map((r,c)=>({r,c})).filter(x=>x.r).sort((a,b)=>(a.r==='ai')-(b.r==='ai')),len,cash,mode?undefined:'classic',areaNow()))};
window.claude?.hot?.snapshot(()=>{return memo?JSON.parse(memo):load()||{}});
// 摊位模式：网址加 ?booth，两分钟没人碰就回到标题
if(BOOTH){let last=Date.now();addEventListener('pointerdown',()=>last=Date.now(),true);setInterval(()=>{if(Date.now()-last>120000&&!$('hud').hidden)location.reload()},5000)}
window.BW={net:NET,sim(months,cash,n=4,area=3){W.instant=true;const o={sel:CHARS.slice(0,n).map((u_,c)=>({c,r:'ai'}))};S=make(o.sel,months,cash,undefined,area);stage();return run().then(a=>({day:S.day,dead:S.pl.filter(p=>p.dead).length,top:Math.round(total(a[0])),tot:a.map(p=>Math.round(total(p))),land:Object.keys(S.land).length,lv:Math.max(0,...Object.values(S.land).map(d=>d.l))}))},wheel:()=>wheel(P()),story:()=>story(P()),board:k=>board(P(),N.find(n=>n.key===k)),coach:()=>coach(),card:()=>scoreCard([...S.pl].sort((x,y)=>total(y)-total(x)),titles()),lesson:()=>lesson(P()),closet:c=>closet(c),lite:v=>setLite(v),surprise:k=>surprise(k),egg:k=>egg(k),meet:()=>meet(P()),angpow:()=>angpow(P()),chest:()=>chest(P(),_('捡到宝箱！')),recap:()=>recap(),ports:k=>ports(P(),byKey(k)),flight:()=>flight(P(),N.find(n=>n.n==='槟城机场')),visitors:()=>visitors(),report:()=>report(),end:()=>end(),uni:()=>uni(P()),pan:()=>pan(P()),pangkor:()=>pangkor(P()),dig:()=>dig(P()),train:k=>rail(P(),N.find(n=>n.n===k)),photo:k=>photo(k),strike:(k,z)=>strike(k,z),festival:i=>festival(HOL[i]),get S(){return S}};
setTimeout(()=>{const h=window.claude?.hot;h?.ready?h.ready(boot):boot(h?.data)},30);
}
