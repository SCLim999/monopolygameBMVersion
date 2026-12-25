'use strict';
// ===== 3D 世界：地形、道路、建筑、角色、镜头、骰子 =====
const W=(()=>{
const V=(x,y,z)=>new THREE.Vector3(x,y,z), still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let R,scene,cam,sun,canvas,sea,time=0,speed=1; const tweens=new Set(), spin=[], pawns=[], bld={}, traps={}, gods=[], rings=[];
const G={box:new THREE.BoxGeometry(1,1,1),cyl:new THREE.CylinderGeometry(.5,.5,1,14),cone:new THREE.ConeGeometry(.5,1,14),cone4:new THREE.ConeGeometry(.707,1,4).rotateY(Math.PI/4),sph:new THREE.SphereGeometry(.5,16,12),
 half:new THREE.SphereGeometry(.5,16,8,0,Math.PI*2,0,Math.PI/2),ico:new THREE.IcosahedronGeometry(.5,1),tor:new THREE.TorusGeometry(.5,.12,8,18),oct:new THREE.CylinderGeometry(.5,.5,1,8)};
{ // 三角屋顶
  const s=new THREE.Shape([new THREE.Vector2(-.5,0),new THREE.Vector2(.5,0),new THREE.Vector2(0,1)]);G.roof=new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false}).translate(0,0,-.5);}
// 把许多小零件合成一个网格，手机才跑得动
class Bake{constructor(){this.p=[];this.n=[];this.c=[]}
 a(g,col,x,y,z,sx=1,sy=sx,sz=sx,rx=0,ry=0,rz=0){const m=new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')),V(sx,sy,sz));return this.g(g,col,m)}
 g(g,col,m){let q=(g.index?g.toNonIndexed():g.clone());q.applyMatrix4(m);const p=q.attributes.position.array,n=q.attributes.normal.array,c=new THREE.Color(col).convertSRGBToLinear();
  for(let i=0;i<p.length;i++){this.p.push(p[i]);this.n.push(n[i])}for(let i=0;i<p.length/3;i++)this.c.push(c.r,c.g,c.b);return this}
 mesh(cast=true){const g=new THREE.BufferGeometry();for(const[k,a]of[['position',this.p],['normal',this.n],['color',this.c]])g.setAttribute(k,new THREE.Float32BufferAttribute(a,3));const m=new THREE.Mesh(g,mat);m.castShadow=cast;m.receiveShadow=true;return m}}
const mat=new THREE.MeshLambertMaterial({vertexColors:true}), lin=c=>new THREE.Color(c).convertSRGBToLinear();
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;

function init(cv){canvas=cv;R=new THREE.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:false});R.outputEncoding=THREE.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
 scene=new THREE.Scene();scene.background=lin('#7fd3e6');scene.fog=new THREE.Fog(lin('#7fd3e6'),70,190);
 cam=new THREE.PerspectiveCamera(38,1,.5,700);scene.add(new THREE.HemisphereLight(0xfff6e0,0x4d8c78,.78));
 sun=new THREE.DirectionalLight(0xffe9c0,.95);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const s=sun.shadow.camera;s.left=s.bottom=-26;s.right=s.top=26;s.near=10;s.far=120;sun.shadow.bias=-.0012;sun.shadow.normalBias=.04;scene.add(sun,sun.target);
 terrain();roads();tiles();deco();controls();size();addEventListener('resize',size);new ResizeObserver(size).observe(cv.parentElement);
 let last=performance.now();(function loop(now){requestAnimationFrame(loop);if(W.paused)return;const dt=Math.min(60,now-last);last=now;tick(dt)})(last)}
function size(){const p=canvas.parentElement,w=p.clientWidth||400,h=p.clientHeight||700;R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}

function shape(P,off=0){const c=P.map((p,i)=>{if(!off)return p;const a=P[(i-3+P.length)%P.length],b=P[(i+3)%P.length];let nx=b[1]-a[1],nz=a[0]-b[0];const l=Math.hypot(nx,nz);let s=1;if(inPoly(p[0]+nx/l*.6,p[1]+nz/l*.6,P))s=-1;return[p[0]+nx/l*off*s,p[1]+nz/l*off*s]});return new THREE.Shape(c.filter((_,i)=>i%2==0).map(p=>new THREE.Vector2(p[0],-p[1])))}
function terrain(){
 const tex=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#2ba7bd';g.fillRect(0,0,256,256);g.strokeStyle='rgba(255,255,255,.28)';g.lineWidth=3;g.lineCap='round';
  for(let i=0;i<13;i++){const x=20+rnd()*200,y=14+i*18.5;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+8,y-6,x+16,y);g.quadraticCurveTo(x+24,y+6,x+32,y);g.stroke()}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(68,68);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t})();
 sea=new THREE.Mesh(new THREE.PlaneGeometry(800,800),new THREE.MeshLambertMaterial({map:tex}));sea.rotation.x=-Math.PI/2;sea.position.y=-.9;sea.receiveShadow=true;scene.add(sea);
 for(const P of[isleP,mainP]){[[3,'#48bccb',-.88],[1.5,'#82d9d8',-.86],[.7,'#d9f5ea',-.84]].forEach(([o,c,y])=>{const m=new THREE.Mesh(new THREE.ShapeGeometry(shape(P,o)),new THREE.MeshLambertMaterial({color:lin(c)}));m.rotation.x=-Math.PI/2;m.position.y=y;m.receiveShadow=true;scene.add(m)});
  const ex=(o,d,b,c,y)=>{const m=new THREE.Mesh(new THREE.ExtrudeGeometry(shape(P,o),{depth:d,bevelEnabled:true,bevelThickness:.12,bevelSize:.18,bevelSegments:2}),new THREE.MeshLambertMaterial({color:lin(c)}));m.rotation.x=-Math.PI/2;m.position.y=y;m.receiveShadow=true;scene.add(m)};
  ex(.25,.5,0,'#f3dc9d',-1);ex(-.55,.3,0,'#74b858',-.43)}
}
function roads(){const b=new Bake();
 for(const s of SEGS){const c=s.curve;const fer=s.a==='bw';
  for(let i=0;i<c.length-1;i++){const[a,z]=[c[i],c[i+1]],dx=z[0]-a[0],dz=z[1]-a[1],l=Math.hypot(dx,dz),r=Math.atan2(dx,dz),x=(a[0]+z[0])/2,zz=(a[1]+z[1])/2,on=onLand(x,zz);
   if(fer&&!on){if(i%3==0)b.a(G.sph,'#fff',x,-.8,zz,.22);continue}
   b.a(G.box,'#5b5f6b',x,on?.02:0,zz,1.15,on?.08:.22,l+.12,0,r);if(i%2)b.a(G.box,'#ffe9a8',x,on?.065:.115,zz,.09,.012,l*.7,0,r);
   if(!on){const nx=Math.cos(r),nz=-Math.sin(r);for(const k of[-.62,.62])b.a(G.box,'#f4efe2',x+nx*k,.2,zz+nz*k,.08,.22,l+.05,0,r);if(i%4==0)b.a(G.box,'#cfd3d0',x,-.5,zz,1,.9,.24,0,r)}}
  // 斜拉桥塔
  if(s.a==='bl'){const on=s.b==='perai',pts=c.filter(p=>!onLand(p[0],p[1])),n=pts.length;for(const f of on?[.36,.64]:[.44,.58]){const k=Math.floor(n*f),p=pts[k],q=pts[k+1],r=Math.atan2(q[0]-p[0],q[1]-p[1]),nx=Math.cos(r),nz=-Math.sin(r),h=on?4.6:5.4,col=on?'#fff6e2':'#e9f2f6';
    for(const e of[-.8,.8]){b.a(G.box,col,p[0]+nx*e,h/2-.9,p[1]+nz*e,.24,h,.24,0,r);
     for(let j=1;j<5;j++)for(const d of[-1,1]){const L=j*.85,H=h-1.4-j*.1,hy=Math.hypot(L,H);b.a(G.box,'#fff',p[0]+nx*e+Math.sin(r)*d*L/2,H/2+.2,p[1]+nz*e+Math.cos(r)*d*L/2,.035,.035,hy,d*Math.atan2(H,L),r)}}
    b.a(G.box,'#e23b3b',p[0],h-1.3,p[1],1.7,.22,.26,0,r)}}
 }
 // 码头栈桥
 scene.add(b.mesh())}
const FN='900 {}px "PingFang SC","Noto Sans SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif', fnt=n=>FN.replace('{}',n);
const TC={start:['#d8336b','起'],chance:['#f0920a','机'],fate:['#8b45c9','命'],news:['#1a8fd1','报'],shop:['#0f8f8c','卡'],bank:['#c9960c','银'],hosp:['#e23b3b','医'],jail:['#4a5068','扣'],temple:['#c23a1e','佛'],pts:['#e8569a','券'],toll:['#6a7078','税'],night:['#d1470c','市'],lotto:['#3f9a35','奖'],college:['#1f5fbf','学'],ent:['#2b3d8f','企']};
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function tiles(){const c=document.createElement('canvas'),S=204;c.width=c.height=2048;const g=c.getContext('2d');g.textAlign='center';g.textBaseline='middle';
 const pos=[],uv=[],nor=[],b=new Bake();
 for(const n of N){const cx=n.id%10*S,cy=Math.floor(n.id/10)*S,land=n.t==='land',col=land?ZONES[n.zn].c:TC[n.t][0];g.save();g.translate(cx,cy);
  g.fillStyle=col;g.fillRect(0,0,S,S);g.fillStyle='#fffaf0';rr(g,11,land?58:11,S-22,land?S-69:S-22,20);g.fill();
  if(land){g.fillStyle='#fff';g.font=fnt(32);g.fillText('RM'+n.p,S/2,31);g.fillStyle='#2a2320';const t=n.n;if(t.length>3){g.font=fnt(56);g.fillText(t.slice(0,2),S/2,94);g.fillText(t.slice(2),S/2,154)}else{g.font=fnt(t.length==3?58:74);g.fillText(t,S/2,126)}}
  else{g.fillStyle=col;g.beginPath();g.arc(S/2,82,54,0,7);g.fill();g.fillStyle='#fff';g.font=fnt(68);g.fillText(TC[n.t][1],S/2,86);g.fillStyle='#2a2320';g.font=fnt(n.n.length>9?24:n.n.length>4?32:n.n.length>3?40:46);g.fillText(n.n,S/2,166)}
  g.restore();
  const h=.96,y=.3,u0=cx/2048,u1=(cx+S)/2048,v0=1-cy/2048,v1=1-(cy+S)/2048,x0=n.x-h,x1=n.x+h,z0=n.z-h,z1=n.z+h;
  pos.push(x0,y,z0,x0,y,z1,x1,y,z1,x0,y,z0,x1,y,z1,x1,y,z0);uv.push(u0,v0,u0,v1,u1,v1,u0,v0,u1,v1,u1,v0);for(let i=0;i<6;i++)nor.push(0,1,0);
  b.a(G.box,col,n.x,.12,n.z,1.98,.34,1.98);if(n.fer){b.a(G.cyl,'#fff',n.x,-.55,n.z,2.9,.5,2.9);b.a(G.cyl,'#e23b3b',n.x,-.45,n.z,3,.14,3)}
  if(n.px!==undefined){b.a(G.box,land||n.t==='ent'?'#e9d9ae':'#d8d2c4',n.px,-.02,n.pz,1.78,.2,1.78)}}
 const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));ge.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));ge.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;const m=new THREE.Mesh(ge,new THREE.MeshLambertMaterial({map:t}));m.receiveShadow=true;scene.add(m,b.mesh())}

// ---- 建筑 ----
const win=(b,w,h,d,rows,cols,col,y0=.15,x=0,z=0)=>{for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const u=((c+.5)/cols-.5)*w*.9,y=y0+(r+.5)*(h-y0)/rows,s=w*.9/cols*.62,t=(h-y0)/rows*.55;b.a(G.box,col,x+u,y,z,s,t,d+.03);b.a(G.box,col,x,y,z+((c+.5)/cols-.5)*d*.9,w+.03,t,d*.9/cols*.62)}};
function house(l,col){const b=new Bake();
 b.a(G.cyl,'#7a4a2a',-.72,.5,.72,.06,1,.06);b.a(G.box,col,-.5,.86,.72,.42,.28,.04); // 旗
 if(l===1){b.a(G.box,'#c98a4b',.05,.35,0,.95,.5,.6);b.a(G.box,'#fff3d6',.05,.63,0,1.02,.06,.66);for(const[x,c]of[[-.25,'#e23b3b'],[.05,'#ffc93c'],[.33,'#5aa02c']])b.a(G.sph,c,x,.72,.05,.2,.18,.2);b.a(G.cyl,'#f6f0e4',.05,.9,-.1,.05,1.1,.05);b.a(G.oct,'#fff',.05,1.5,-.1,.4,.02,.4);b.a(new THREE.ConeGeometry(.78,.36,8),col,.05,1.5,-.1);for(const z of[-.32,.32])b.a(G.cyl,'#333',-.35,.18,z,.26,.06,.26,Math.PI/2)}
 if(l===2){for(const[x,w]of[[-.36,'#f8e3b0'],[.36,'#bfe6df']]){b.a(G.box,w,x,.72,-.08,.7,1.28,1.1);b.a(G.box,'#7a4a2a',x,.36,.49,.5,.5,.03);b.a(G.box,'#fff',x,.72,.55,.7,.08,.35);for(const k of[-.31,.31])b.a(G.box,'#fff',x+k,.4,.66,.07,.64,.07);for(const k of[-.18,.02,.22])b.a(G.box,'#1f7a78',x+k-.02,1.03,.48,.14,.36,.04);b.a(G.box,col,x,.86,.58,.6,.17,.05)}
  b.a(G.roof,'#c8552d',0,1.34,-.08,1.24,.45,1.5,0,Math.PI/2)}
 if(l===3){b.a(G.box,'#2f7fc4',0,.75,-.1,1.45,1.3,1.1);b.a(G.box,'#fff',0,.14,0,1.6,.1,1.5);for(const x of[-.6,-.2,.2,.6])b.a(G.cyl,'#fff',x,.72,.58,.1,1.1,.1);b.a(G.box,'#fff',0,1.3,.35,1.55,.08,.65);b.a(G.box,'#8a2f1c',0,.45,.46,.3,.6,.03);for(const x of[-.45,.45])for(const y of[.5,1.02])b.a(G.box,'#fff3d6',x,y,.46,.26,.32,.03);b.a(G.roof,'#a8432a',0,1.38,-.1,1.4,.5,1.65,0,Math.PI/2);b.a(G.box,'#ffc93c',0,1.6,.48,.5,.4,.1);b.a(G.box,col,0,1.6,.54,.36,.26,.05)}
 if(l===4){b.a(G.box,'#f7f1e3',-.32,1.35,-.1,.7,2.5,.95);b.a(G.box,'#f3c7b4',.42,1.05,0,.66,1.9,.9);win(b,.7,2.5,.95,8,3,'#4aa3b8',.25,-.32,-.1);win(b,.66,1.95,.9,6,3,'#4aa3b8',.25,.42,0);b.a(G.box,col,-.32,2.66,-.1,.76,.14,1.01);b.a(G.box,col,.42,2.06,0,.72,.14,.96);b.a(G.cyl,'#9fb3b8',-.32,2.84,-.1,.3,.26,.3)}
 if(l===5){b.a(G.box,'#d9e6ea',0,.45,0,1.6,.7,1.5);win(b,1.6,.75,1.5,2,5,'#ffd97a');b.a(G.oct,'#2f9fb8',0,2.2,0,1.05,2.9,1.05);for(let i=0;i<8;i++)b.a(G.cyl,'#eafcff',0,1+i*.35,0,1.09,.05,1.09);b.a(G.oct,col,0,3.75,0,.8,.24,.8);b.a(G.half,'#ffc93c',0,3.86,0,.6,.6,.6);b.a(G.cyl,'#fff',0,4.5,0,.05,.8,.05)}
 return b}
const palm=(b,x,z,s=1)=>{const l=rnd()*.3-.15;b.a(G.cyl,'#9a6b3f',x+l*.5,.75*s,z,.1*s,1.5*s,.1*s,0,0,-l);for(let i=0;i<7;i++){const a=i*.9+rnd()*.3;b.a(G.ico,i%2?'#3f9a4a':'#57b456',x+l+Math.cos(a)*.38*s,1.45*s,z+Math.sin(a)*.38*s,.95*s,.07*s,.24*s,0,-a,-.42)}b.a(G.sph,'#d9a441',x+l,1.38*s,z,.2*s)};
const tree=(b,x,z,s=1,d)=>{const c=['#4da04a','#5fb04a','#3c8f52'][Math.floor(rnd()*3)];b.a(G.cyl,'#80552f',x,.3*s,z,.14*s,.6*s,.14*s);b.a(G.ico,c,x,.95*s,z,.95*s,1*s,.95*s,0,rnd()*6);b.a(G.ico,'#79c45a',x-.12*s,1.3*s,z+.05,.6*s,.55*s,.6*s,0,rnd()*6);if(d)for(let i=0;i<3;i++){const a=i*2+rnd();b.a(G.ico,'#d8c23a',x+Math.cos(a)*.44*s,.85*s,z+Math.sin(a)*.44*s,.2*s)}};
const pagoda=(b,x,z,s)=>{const cs=['#fff3d6','#ffe1a0'];for(let i=0;i<6;i++){const w=(1.2-i*.14)*s,y=(.35+i*.52)*s;b.a(G.oct,cs[i%2],x,y,z,w,.42*s,w);b.a(new THREE.ConeGeometry(.78*w,.2*s,8),i%2?'#1f8f7a':'#d1470c',x,y+.3*s,z)}b.a(G.cone,'#ffc93c',x,3.75*s,z,.22*s,.7*s,.22*s)};
const komtar=(b,x,z)=>{b.a(G.box,'#e9e2d2',x,.4,z,1.7,.7,1.7);win(b,1.7,.75,1.7,2,6,'#7a8a96',.1,x,z);b.a(G.cyl,'#f2ede0',x,3.2,z,1.05,5,1.05);for(let i=0;i<15;i++)b.a(G.cyl,'#7f93a3',x,.95+i*.31,z,1.09,.14,1.09);b.a(G.cyl,'#d8336b',x,5.8,z,1.12,.24,1.12);b.a(G.cyl,'#dff4f8',x,6,z,.8,.24,.8);b.a(G.cyl,'#fff',x,6.6,z,.06,1,.06)};
function special(n,b){const x=n.px,z=n.pz;switch(n.t){
 case'start':komtar(b,x,z);break;case'temple':pagoda(b,x,z,1.05);break;
 case'bank':b.a(G.box,'#fff6e2',x,.6,z-.1,1.45,1,1.1);for(const k of[-.6,-.2,.2,.6])b.a(G.cyl,'#fff',x+k,.6,z+.6,.16,1,.16);b.a(G.box,'#e8d9b0',x,1.15,z+.1,1.65,.14,1.5);b.a(G.roof,'#c9960c',x,1.22,z+.1,1.6,.5,1.4);b.a(G.cyl,'#ffc93c',x,1.42,z+.83,.3,.06,.3,Math.PI/2);break;
 case'hosp':b.a(G.box,'#fff',x,.75,z,1.5,1.3,1.1);win(b,1.5,1.4,1.1,3,4,'#7cc4d8',.2,x,z);b.a(G.box,'#fff',x,1.75,z,.7,.66,.3);b.a(G.box,'#e23b3b',x,1.75,z,.5,.15,.36);b.a(G.box,'#e23b3b',x,1.75,z,.15,.5,.36);break;
 case'college':b.a(G.box,'#dfe9ee',x,.12,z,1.7,.1,1.6);b.a(G.box,'#fff',x,.72,z-.3,1.6,1.15,.8);win(b,1.6,1.25,.8,3,6,'#3d8fc4',.2,x,z-.3);b.a(G.box,'#1f5fbf',x,1.34,z-.3,1.7,.12,.92);b.a(G.box,'#1f5fbf',x-.62,.75,z+.12,.3,1.3,.12);b.a(G.box,'#fff',x+.2,.62,z+.3,1,.08,.55);for(const k of[-.22,.62])b.a(G.cyl,'#fff',x+k,.36,z+.5,.07,.5,.07);b.a(G.box,'#1c2740',x+.1,1.72,z-.3,.95,.07,.95,0,Math.PI/4);b.a(G.cyl,'#1c2740',x+.1,1.56,z-.3,.5,.28,.5);b.a(G.box,'#ffc93c',x+.55,1.55,z+.1,.05,.35,.05);b.a(G.sph,'#ffc93c',x+.55,1.36,z+.1,.12);break;
 case'jail':b.a(G.box,'#aab0bd',x,.65,z,1.5,1.1,1.2);for(let i=0;i<6;i++)b.a(G.box,'#3a4050',x-.5+i*.2,.65,z+.61,.06,.6,.04);b.a(G.box,'#4a5068',x,1.25,z,1.6,.14,1.3);b.a(G.cyl,'#aab0bd',x-.62,1,z+.5,.35,1.8,.35);b.a(G.cone,'#4a5068',x-.62,2.05,z+.5,.5,.4,.5);break;
 case'shop':b.a(G.box,'#bfe6df',x,.6,z,1.4,1,1);b.a(G.box,'#5b3a24',x,.45,z+.51,.9,.6,.03);for(let i=0;i<7;i++)b.a(G.box,i%2?'#fff':'#d8336b',x-.6+i*.2,.95,z+.66,.2,.05,.45,.5);b.a(G.box,'#ffc93c',x-.18,1.5,z,.5,.75,.08,0,0,.18);b.a(G.box,'#d8336b',x+.2,1.5,z+.05,.5,.75,.08,0,0,-.18);break;
 case'night':for(const[u,v,c]of[[-.45,-.35,'#e23b3b'],[.45,-.35,'#ffc93c'],[-.45,.45,'#1a8fd1'],[.45,.45,'#e8569a']]){b.a(G.box,'#a86b3a',x+u,.3,z+v,.6,.4,.45);b.a(G.cyl,'#fff',x+u,.6,z+v,.04,.7,.04);b.a(G.cone4,c,x+u,1.02,z+v,.8,.3,.7);b.a(G.sph,'#e23b3b',x+u+.3,.78,z+v+.3,.14)}break;
 case'lotto':b.a(G.cyl,'#5fb04a',x,.12,z,1.6,.1,1.6);b.a(G.tor,'#d8336b',x,1.25,z,1.7);for(let i=0;i<8;i++){const a=i*Math.PI/4;b.a(G.box,'#fff',x+Math.cos(a)*.42,1.25+Math.sin(a)*.42,z,.86,.05,.05,0,0,a);b.a(G.sph,['#ffc93c','#1a8fd1','#e23b3b','#5aa02c'][i%4],x+Math.cos(a)*.87,1.25+Math.sin(a)*.87,z,.26)}for(const k of[-1,1])b.a(G.box,'#f6f0e4',x+k*.25,.6,z,.09,1.35,.4,0,0,k*.35);break;
 case'ent':({vitrox(){b.a(G.cyl,'#8fcf6a',x,.1,z,2.05,.08,1.7);b.a(G.cyl,'#eef4f7',x,.5,z,2.05,.75,1.25);for(const y of[.32,.55,.78])b.a(G.cyl,'#3d8fc4',x,y,z,2.09,.1,1.29);b.a(G.cyl,'#fff',x,.92,z,2.15,.1,1.36);b.a(G.cyl,'#6fb552',x,.98,z,1.75,.04,1.02);for(const k of[-1,1])for(let i=0;i<3;i++)b.a(G.box,'#23407a',x+k*.68,1.03,z-.24+i*.24,.3,.03,.18,.25);b.a(G.cyl,'#fff',x,1.02,z,.98,.14,.98);b.a(G.half,'#2f9fd0',x,1.06,z,.86,.7,.86);b.a(G.half,'#14233f',x,1.2,z,.5,.6,.5);b.a(G.sph,'#fff',x-.12,1.47,z+.1,.13);b.a(G.box,'#eef4f7',x,.3,z+.72,.55,.35,.3)},ferry(){b.a(G.box,'#fff6e2',x,.55,z,1.5,.9,1.1);b.a(G.roof,'#1a8fd1',x,1,z,1.7,.45,1.3);b.a(G.box,'#e8a10c',x,.45,z+.56,.7,.6,.03);b.a(G.box,'#fff6e2',x+.45,1.4,z,.42,1.3,.42);b.a(G.cone4,'#1a8fd1',x+.45,2.25,z,.55,.45,.55);b.a(G.cyl,'#fff',x+.45,1.75,z+.22,.3,.04,.3,Math.PI/2)},
  hill(){b.a(G.box,'#fff',x,.5,z,1.4,.8,1);b.a(G.roof,'#c23a1e',x,.9,z,1.6,.5,1.3);b.a(G.box,'#1a8fd1',x,.36,z+.68,.9,.5,.4);b.a(G.box,'#eafcff',x,.46,z+.7,.8,.2,.4)},
  plane(){b.a(G.box,'#dfe8ec',x,.4,z-.3,1.6,.6,.8);b.a(G.box,'#4aa3b8',x,.4,z+.11,1.4,.3,.03);b.a(G.cyl,'#fff',x+.6,1,z-.4,.22,1.6,.22);b.a(G.cyl,'#2f7fc4',x+.6,1.9,z-.4,.5,.3,.5);b.a(G.sph,'#fff',x-.2,1.25,z+.25,1.5,.3,.3,0,.3,.1);b.a(G.box,'#e23b3b',x-.2,1.23,z+.25,.35,.05,1.4,0,.3);b.a(G.box,'#e23b3b',x-.86,1.35,z+.45,.2,.4,.05,0,.3)},
  train(){b.a(G.box,'#f7f1e3',x,.65,z-.15,1.6,1.1,1);win(b,1.6,1.2,1,3,6,'#4aa3b8',.15,x,z-.15);b.a(G.cyl,'#0f8f8c',x,1.2,z-.15,1,1.62,1,0,0,Math.PI/2);b.a(G.box,'#ffc93c',x,.3,z+.65,1.5,.36,.3);b.a(G.box,'#2b3d8f',x,.36,z+.66,1.3,.14,.31)}})[n.m]();break}}
function mosque(b,x,z){b.a(G.box,'#fff6e2',x,.6,z,1.8,1.1,1.6);for(let i=0;i<4;i++)b.a(G.box,'#0f8f8c',x-.66+i*.44,.5,z+.81,.26,.62,.03);b.a(G.cyl,'#fff6e2',x,1.3,z,1,.35,1);b.a(G.half,'#d9a90c',x,1.45,z,1.1,1.3,1.1);b.a(G.cyl,'#fff',x,2.25,z,.05,.4,.05);for(const[u,v]of[[-.8,.7],[.8,.7]]){b.a(G.cyl,'#fff',x+u,1.2,z+v,.24,2.3,.24);b.a(G.half,'#d9a90c',x+u,2.35,z+v,.34,.5,.34)}}
function church(b,x,z){b.a(G.box,'#f4f6f2',x,.8,z,1.1,1.4,1.9);b.a(G.roof,'#4a6a9c',x,1.5,z,1.25,.65,2);b.a(G.box,'#f4f6f2',x,1.3,z+1,.55,2.4,.55);b.a(G.cone4,'#4a6a9c',x,3,z+1,.6,1,.6);b.a(G.box,'#ffc93c',x,3.75,z+1,.06,.5,.06);b.a(G.box,'#ffc93c',x,3.8,z+1,.28,.06,.06);b.a(G.cyl,'#e8569a',x,1.8,z+1.28,.32,.04,.32,Math.PI/2)}
function deco(){const b=new Bake();for(const n of N)if(n.px!==undefined&&n.t!=='land')special(n,b);
 const busy=[],free=(x,z,r)=>onLand(x+r*.5,z)&&onLand(x-r*.5,z)&&onLand(x,z+r*.5)&&onLand(x,z-r*.5)&&N.every(n=>Math.max(Math.abs(n.x-x),Math.abs(n.z-z))>.98+r&&(n.px===undefined||Math.max(Math.abs(n.px-x),Math.abs(n.pz-z))>.9+r))&&road.every(p=>Math.hypot(p[0]-x,p[1]-z)>.65+r)&&busy.every(p=>Math.hypot(p[0]-x,p[1]-z)>p[2]+r);
 const road=SEGS.flatMap(s=>s.curve);
 const near=(x,z,r)=>{let best=null,bd=1e9;for(let i=-9;i<=9;i++)for(let j=-9;j<=9;j++){const u=x+i*.5,v=z+j*.5,d=i*i+j*j;if(d<bd&&free(u,v,r)){bd=d;best=[u,v]}}if(best)busy.push([...best,r]);return best};
 const put=(x,z,r,f)=>{const p=near(x,z,r);if(p)f(p[0],p[1])};
 // 升旗山山脉
 const hill=(x,z,r,h,c)=>put(x,z,r,(u,v)=>{const gs=[c,'#5aa851','#6bb456','#4f9f58'],lobe=[[0,0,1.25,1]];for(let i=0;i<6;i++){const a=i*1.05+rnd()*.4;lobe.push([Math.cos(a)*r*.5,Math.sin(a)*r*.5,.8+rnd()*.25,.42+rnd()*.28])}lobe.forEach(([p,q,w,k],i)=>b.a(G.ico,gs[i%4],u+p,0,v+q,r*w,h*2*k,r*w,0,rnd()*6));
  for(let i=0;i<r*16;i++){const[p,q,w,k]=lobe[i%7],a=rnd()*6.3,e=.25+rnd()*.95,W2=r*w/2*.96;b.a(G.ico,gs[(i*3+1)%4],u+p+Math.cos(a)*Math.cos(e)*W2,h*k*Math.sin(e)+.08,v+q+Math.sin(a)*Math.cos(e)*W2,.42+rnd()*.3,.5+rnd()*.3,.42+rnd()*.3,0,rnd()*6)}if(h>3.4){b.a(G.box,'#fff',u,h+.2,v,1,.6,.7);b.a(G.roof,'#c23a1e',u,h+.5,v,1.1,.4,.9);b.a(G.box,'#8a6a4a',u+.2,h*.52,v+r*.62,.3,.08,h*1.15,Math.atan2(h,r)*.95);b.a(G.box,'#1a8fd1',u+.2,h*.62,v+r*.58,.42,.36,.6,Math.atan2(h,r)*.95)}});
 hill(-24,-12,4.2,4.4,'#3f8f4c');hill(-29,-11,3,3.1,'#4a9a4e');hill(-20.5,-15.5,1.9,2.2,'#4a9a4e');hill(-24,3,3,2.9,'#3f8f4c');hill(-25,8.5,2.8,2.4,'#4a9a4e');hill(-20,1,2.2,2,'#569f4a');hill(27,14,2.2,1.8,'#569f4a');
 put(-15,-9.5,1.25,(x,z)=>mosque(b,x,z));put(24.5,-2,1.3,(x,z)=>church(b,x,z));put(-13,-10,1,(x,z)=>{b.a(G.box,'#fff3d6',x,.5,z,1.5,.8,1.2);b.a(G.roof,'#d1470c',x,.9,z,1.7,.5,1.5,0,Math.PI/2);b.a(G.box,'#c23a1e',x,.45,z+.61,1.2,.6,.03);for(const k of[-.7,.7])b.a(G.cone,'#1f8f7a',x+k,1.45,z,.16,.4,.16,0,0,-k)});
 // 稻田
 for(const[x,z]of[[15,-13],[20,-13],[15,-9],[20,-9],[24.5,-10],[15,-5],[20,-5],[24,-6.5],[18,-16]])put(x,z,1.7,(u,v)=>{b.a(G.box,'#a9cf4f',u,.02,v,3,.1,3);b.a(G.box,'#8fd3cf',u,.05,v,2.7,.1,2.7);for(let i=0;i<7;i++)b.a(G.box,i%2?'#c6dd5a':'#7fbf3f',u-1.1+i*.37,.16,v,.17,.2,2.5)});
 // 工业园
 for(const[x,z]of[[12,14],[16,12],[16,16],[20,15]])put(x,z,1.45,(u,v)=>{b.a(G.box,'#eef2f3',u,.5,v,2.3,.9,1.6);for(let i=0;i<4;i++)b.a(G.roof,'#4aa3b8',u-.86+i*.575,.95,v,.57,.3,1.6);b.a(G.box,'#0f8f8c',u,.62,v+.81,2.1,.2,.03);b.a(G.cyl,'#fff',u+.9,1.1,v-.5,.24,1.6,.24)});
 // 店屋街
 for(let i=0;i<9;i++){put(-13+rnd()*5,-9+rnd()*6,.62,(x,z)=>{const c=['#f7b8a8','#ffe1a0','#bfe6df','#cfd8f5'][i%4];b.a(G.box,c,x,.6,z,.8,1.1,.8);b.a(G.roof,'#c8552d',x,1.15,z,.85,.35,.95,0,Math.PI/2);b.a(G.box,'#1f7a78',x,.82,z+.41,.5,.3,.03);b.a(G.box,'#7a4a2a',x,.32,z+.41,.4,.5,.03)})}
 for(const[x,z]of[[10,-4],[13,-3],[14,5],[-15,9],[-16,12],[28,1]])put(x,z,.8,(u,v)=>{const h=1.8+rnd()*1.6;b.a(G.box,'#fff6e2',u,h/2,v,.9,h,.9);win(b,.9,h,.9,Math.round(h*2.6),3,'#6bb7c9',.2,u,v);b.a(G.box,'#e8730c',u,h,v,.96,.12,.96)});
 // 树
 for(let i=0,k=0;i<2600&&k<235;i++){const x=-38+rnd()*72,z=-25+rnd()*51,s=.65+rnd()*.5;if(!free(x,z,.42))continue;k++;busy.push([x,z,.36]);const coast=!onLand(x+2,z)||!onLand(x-2,z)||!onLand(x,z+2)||!onLand(x,z-2);coast||rnd()<.12?palm(b,x,z,s*1.1):tree(b,x,z,s,x<-26&&z>-3&&z<16)}
 for(const m of[b.mesh()])scene.add(m);
 // 会动的：渡轮、飞机、云、舢板
 const f=new Bake();f.a(G.box,'#ffc93c',0,.1,0,1.7,.6,3.6);f.a(G.cone4,'#ffc93c',0,.1,2,1.2,.6,1);f.a(G.box,'#fff',0,.7,-.1,1.5,.6,2.8);win(f,1.5,1,2.8,1,7,'#2f7fc4',.42,0,-.1);f.a(G.box,'#e23b3b',0,1.05,-.1,1.7,.1,3);f.a(G.box,'#fff',0,1.35,.9,1,.5,.7);f.a(G.cyl,'#e23b3b',0,1.5,-.8,.4,.8,.4);const fm=f.mesh();scene.add(fm);spin.push(t=>{const s=Math.sin(t*.13);fm.position.set(-.8+s*3.6,-.8+Math.sin(t*1.7)*.05,-9.3+Math.cos(t*.13)*.6);fm.rotation.set(0,Math.cos(t*.13)>0?Math.PI/2:-Math.PI/2,Math.sin(t*1.3)*.03)});
 const p=new Bake();p.a(G.sph,'#fff',0,0,0,.6,.6,3);p.a(G.box,'#e23b3b',0,0,.1,3.2,.08,.6);p.a(G.box,'#e23b3b',0,.4,-1.3,.08,.7,.5);p.a(G.box,'#e23b3b',0,.1,-1.3,1.1,.06,.35);const pm=p.mesh();scene.add(pm);spin.push(t=>{const a=t*.09;pm.position.set(Math.cos(a)*34-4,15,Math.sin(a)*26);pm.rotation.set(0,-a,-.25)});
 const c=new Bake();for(const[x,y,z,s]of[[0,0,0,2.4],[1.6,-.15,.2,1.8],[-1.6,-.2,0,1.7],[.5,.5,-.2,1.7]])c.a(G.ico,'#ffffff',x,y,z,s*1.2,s*.7,s);for(let i=0;i<5;i++){const m=c.mesh(false);m.receiveShadow=false;const x=i*21,z=[-33,34,-38,33,-30][i];scene.add(m);spin.push(t=>m.position.set((x+t*.35)%110-55,5,z))}
 const s=new Bake();s.a(G.sph,'#2f8f6a',0,0,0,.7,.4,1.9);s.a(G.box,'#a86b3a',0,.14,0,.45,.08,1.3);s.a(G.cyl,'#7a4a2a',0,.7,0,.05,1.3,.05);s.a(G.roof,'#fff3d6',0,.3,.02,.9,1.1,.03);for(const[x,z,r]of[[0,8,1],[2,-3,2.3],[-2,14,.4],[-39,12,3],[-41,-16,1.7]]){const m=s.mesh();scene.add(m);spin.push(t=>{m.position.set(x+Math.sin(t*.1+r)*1.2,-.8+Math.sin(t*1.5+r)*.06,z);m.rotation.set(Math.sin(t+r)*.05,r,0)})}
}
// ---- 角色（全部原创）----
function person(i){const b=new Bake(),C=CHARS[i].c,skin=['#f3c49a','#f8d2b0','#c98f62','#a86b45','#e8b488','#f5caa2'][i],hair=['#8b8b88','#2b1c18','#221a18','#1c1414','#2a1d15','#5a3520'][i];
 const top=['#fbfbf6','#e8569a','#fff','#8b45c9','#7cb93a','#ffc93c'][i],bot=['#3a5a8a','#1f8f7a','#1f3a6b','#2c3350','#a86b3a','#3b6fb0'][i];
 for(const x of[-.13,.13]){b.a(G.cyl,i===4?skin:bot,x,.2,0,.17,.32,.17);b.a(G.sph,'#3a2a22',x,.06,.05,.2,.13,.3)}
 b.a(G.sph,top,0,.52,0,.56,.56,.46);b.a(G.cyl,bot,0,.36,0,i===1?.5:.46,.16,i===1?.46:.42);for(const x of[-1,1]){b.a(G.cyl,i===0?skin:top,x*.31,.54,.03,.13,.3,.13,0,0,x*.55);b.a(G.sph,skin,x*.4,.4,.05,.15)}
 const y=1.05;b.a(G.sph,skin,0,y,0,.78,.72,.7);for(const x of[-1,1]){b.a(G.sph,skin,x*.38,y-.02,0,.15);b.a(G.sph,'#fff',x*.15,y+.03,.3,.17,.21,.1);b.a(G.sph,'#1c1210',x*.14,y+.02,.345,.1,.14,.06);b.a(G.sph,'#fff',x*.14+.02,y+.06,.37,.035);b.a(G.sph,'#f08a78',x*.24,y-.11,.27,.14,.08,.08);b.a(G.box,hair,x*.15,y+.18,.32,.14,.03,.04,0,0,-x*.15)}
 b.a(G.sph,'#b5402e',0,y-.16,.32,.17,.09,.06);b.a(G.sph,skin,0,y-.05,.36,.09);
 const cap=(c,s=1)=>b.a(G.half,c,0,y+.06,-.04,.84*s,.68*s,.8*s);
 if(i===0){for(const x of[-1,1])b.a(G.sph,hair,x*.33,y+.1,-.08,.2,.36,.4);b.a(G.sph,hair,0,y+.02,-.24,.7,.5,.35);b.a(G.box,hair,0,y-.095,.365,.24,.05,.05);b.a(G.tor,'#e8f6f4',0,.74,.02,.46,.46,.5,Math.PI/2);b.a(G.box,'#5fc3b8',.17,.56,.22,.12,.34,.05);b.a(G.cyl,'#fff',-.4,.5,.16,.17,.16,.17);b.a(G.cyl,'#5a3018',-.4,.58,.16,.14,.02,.14)}
 if(i===1){cap(hair);b.a(G.sph,hair,0,y+.42,-.08,.36,.3,.34);for(let k=0;k<5;k++){const a=k*Math.PI/4;b.a(G.sph,k%2?'#fff':'#e23b3b',Math.cos(a)*.2,y+.4+Math.sin(a)*.12,.1,.1)}for(let k=0;k<3;k++)b.a(G.sph,'#ffc93c',0,.66-k*.12,.23,.07);b.a(G.box,'#ffd3e6',0,.4,.2,.36,.06,.06)}
 if(i===2){b.a(G.sph,hair,0,y+.04,-.14,.76,.6,.56);b.a(G.cyl,'#fff',0,y+.32,0,.76,.2,.72);b.a(G.cyl,'#fff',0,y+.45,0,.86,.1,.82);b.a(G.cyl,'#1f3a6b',0,y+.26,.01,.78,.09,.74);b.a(G.sph,'#1c1f2c',0,y+.23,.33,.52,.05,.3);b.a(G.sph,'#ffc93c',0,y+.34,.37,.12);for(const x of[-1,1])b.a(G.box,'#ffc93c',x*.26,.72,0,.2,.05,.2);b.a(G.box,'#1f3a6b',0,.6,.22,.1,.24,.05)}
 if(i===3){cap(hair);b.a(G.sph,hair,0,y-.02,-.3,.52,.62,.26);b.a(G.cyl,hair,.1,.66,-.27,.17,.6,.15);for(const x of[-1,1])b.a(G.tor,'#ffc93c',x*.15,y+.03,.37,.2,.2,.1);b.a(G.box,'#ffc93c',0,y+.05,.38,.08,.025,.02);b.a(G.box,'#fff',0,.55,.23,.24,.3,.03);b.a(G.box,'#0f8f8c',0,.6,.25,.14,.1,.02)}
 if(i===4){b.a(G.sph,'#8fae2e',0,y+.2,-.03,.92,.66,.86);for(let k=0;k<34;k++){const t=k*2.4,h=k/34,r=Math.sqrt(1-h*h);b.a(G.cone4,k%2?'#c3cf3f':'#a3bd35',Math.cos(t)*r*.47,y+.2+h*.34,Math.sin(t)*r*.44-.03,.12,.17,.12,Math.sin(t)*r*1.3,0,-Math.cos(t)*r*1.3)}b.a(G.cyl,'#7a5530',0,y+.62,-.03,.08,.2,.08)}
 if(i===5){b.a(G.sph,hair,0,y+.05,-.12,.84,.66,.66);b.a(G.sph,'#d8336b',.08,y+.33,-.02,.88,.24,.8,0,0,-.2);b.a(G.sph,'#d8336b',.1,y+.46,-.02,.08);b.a(G.cyl,'#a86b3a',.44,.55,.12,.05,.5,.05,0,0,-.3);b.a(G.sph,'#1a8fd1',.52,.82,.12,.1,.18,.1);for(const[x,q,c]of[[-.1,.6,'#1a8fd1'],[.1,.5,'#e23b3b'],[0,.42,'#5aa02c']])b.a(G.sph,c,x,q,.23,.1,.1,.04)}
 b.a(G.cyl,C,0,.01,0,.86,.04,.86);return b}
function vehicle(k,c){const b=new Bake();if(k===1){for(const z of[-.48,.5])b.a(G.tor,'#222',0,.22,z,.4,.4,.7,0,Math.PI/2);b.a(G.box,c,0,.36,-.15,.24,.2,.8);b.a(G.box,'#222',0,.48,-.2,.26,.08,.55);b.a(G.box,c,0,.5,.42,.22,.5,.12,-.35);b.a(G.cyl,'#ddd',0,.78,.35,.05,.6,.05,0,0,Math.PI/2);b.a(G.sph,'#fff3b0',0,.66,.5,.16)}
 if(k===2){b.a(G.box,c,0,.34,0,.95,.32,1.7);b.a(G.box,c,0,.55,-.5,.9,.2,.5);b.a(G.box,'#fff',0,.42,.86,.6,.1,.03);for(const x of[-.33,.33])b.a(G.sph,'#fff3b0',x,.42,.84,.17);for(const x of[-.46,.46])for(const z of[-.52,.55])b.a(G.cyl,'#222',x,.2,z,.38,.14,.38,0,0,Math.PI/2);b.a(G.box,'#bfe6ef',0,.66,.36,.8,.3,.04,-.4)}return b.mesh()}
function boat(){const b=new Bake();b.a(G.sph,'#ffc93c',0,-.02,0,1.3,.5,1.9);b.a(G.cyl,'#fff',0,.16,0,1,.06,1);return b.mesh()}
function pawn(i,c){const g=new THREE.Group(),m=person(c).mesh();g.add(m);g.scale.setScalar(1.06);scene.add(g);pawns[i]={g,m,c,veh:null,vk:0,i};return g}
const OFF=[[-.42,.38],[.42,.38],[-.42,-.3],[.42,-.3]];
function place(i,id,v=0,hide=false){const p=pawns[i],n=N[id];p.at=id;p.g.visible=!hide;p.g.position.set(n.x+OFF[i][0],.3,n.z+OFF[i][1]);ride(i,v)}
function ride(i,v){const p=pawns[i],n=N[p.at],k=n&&n.fer?9:v;p.v=v;if(p.vk===k)return;if(p.veh)p.g.remove(p.veh);p.vk=k;p.veh=k?(k===9?boat():vehicle(k,CHARS[p.c].c)):null;if(p.veh)p.g.add(p.veh);p.m.position.y=k===1?.38:k===2?.32:k===9?.16:0;p.m.position.z=k===2?-.12:0}
function hop(i,to,ms){const p=pawns[i],a=p.g.position.clone(),n=N[to],o=onlyMoving?[0,.1]:OFF[i],e=V(n.x+o[0],.3,n.z+o[1]);p.at=to;ride(i,p.v||0);const r=Math.atan2(e.x-a.x,e.z-a.z);let d=r-p.g.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));const r0=p.g.rotation.y,up=p.vk?.18:.75;
 return tw(ms,t=>{p.g.position.lerpVectors(a,e,t);p.g.position.y=.3+Math.sin(t*Math.PI)*up;p.g.rotation.y=r0+d*Math.min(1,t*2.5);const s=p.vk?1:1+Math.sin(t*Math.PI*2)*.06;p.m.scale.set(1/s,s,1/s);follow(p.g.position.x,p.g.position.z)})}
let onlyMoving=false;const moving=v=>onlyMoving=v;
function settle(i,id){const p=pawns[i],n=N[id],a=p.g.position.clone(),e=V(n.x+OFF[i][0],.3,n.z+OFF[i][1]),r=p.g.rotation.y,q=Math.atan2(Math.sin(r),Math.cos(r));p.g.rotation.y=q;return tw(180,t=>{p.g.position.lerpVectors(a,e,t);p.g.rotation.y=q*(1-t)})}
function mood(i,good){const p=pawns[i];return tw(700,t=>{p.m.rotation.y=good?t*Math.PI*2:0;p.m.rotation.z=good?0:Math.sin(t*Math.PI*6)*.18;p.g.position.y=.3+(good?Math.abs(Math.sin(t*Math.PI*2))*.5:0)}).then(()=>{p.m.rotation.set(0,0,0);p.g.position.y=.3})}
function aura(i,k){const p=pawns[i];if(p.ak===k)return;if(p.aura)p.g.remove(p.aura);p.ak=k;p.aura=null;if(k){p.aura=god(k);p.aura.scale.setScalar(.55);p.g.add(p.aura);p.aura.position.set(.5,1.5,-.1)}}
function god(k){const b=new Bake(),c=GODS[k].c,g=GODS[k].good;b.a(G.cone,c,0,.45,0,.85,1,.75);b.a(G.sph,g?'#f8d2b0':'#b9c4b0',0,1.05,0,.66,.62,.6);for(const x of[-1,1]){b.a(G.sph,'#1c1210',x*.13,1.08,.28,.09,g?.05:.12,.05);if(g)b.a(G.sph,'#f08a78',x*.2,.97,.24,.12,.07,.06)}b.a(G.box,g?'#ffc93c':'#3a3a46',0,1.36,0,.62,.14,.5);b.a(G.cyl,c,0,1.48,0,.4,.2,.4);for(const x of[-1,1])b.a(G.sph,g?'#ffc93c':'#3a3a46',x*.42,1.38,0,.22,.08,.12);
 if(k==='da')b.a(G.cone,'#fff',0,.78,.27,.36,.5,.14,Math.PI);if(k==='cai')b.a(G.sph,'#ffc93c',0,.5,.42,.42,.24,.24);b.a(G.cyl,g?'#ffe9a8':'#6a6a78',0,-.02,0,1.1,.1,1.1);return b.mesh()}
function setGods(list){while(gods.length)scene.remove(gods.pop());for(const q of list){const m=god(q.k),n=N[q.at];m.position.set(n.x,.5,n.z);m.scale.setScalar(.85);scene.add(m);gods.push(m)}}
function setTrap(id,k){if(traps[id]){scene.remove(traps[id]);delete traps[id]}if(!k)return;const b=new Bake(),n=N[id];if(k==='block'){for(const x of[-.5,.5])b.a(G.box,'#555',x,.25,0,.1,.5,.3);for(let i=0;i<6;i++)b.a(G.box,i%2?'#fff':'#e23b3b',-.625+i*.25,.45,0,.25,.24,.12)}else{b.a(G.half,'#2c2c36',0,0,0,.8,.6,.8);b.a(G.sph,'#e23b3b',0,.3,0,.2);for(let i=0;i<6;i++)b.a(G.cone,'#55555f',Math.cos(i)*.34,.16,Math.sin(i)*.34,.12,.16,.12)}const m=b.mesh();m.position.set(n.x,.3,n.z);scene.add(m);traps[id]=m}
function setLand(id,l,col,anim){const n=N[id];if(bld[id]){scene.remove(bld[id]);bld[id].geometry.dispose();delete bld[id]}if(!col)return;let m;if(n.t==='ent'){const b=new Bake();b.a(G.cyl,'#7a4a2a',-.8,1,.8,.07,2,.07);b.a(G.box,col,-.5,1.75,.8,.6,.4,.05);m=b.mesh()}else m=house(l,col).mesh();m.position.set(n.px,.08,n.pz);scene.add(m);bld[id]=m;
 const pad=new THREE.Mesh(G.box,new THREE.MeshLambertMaterial({color:lin(col)}));pad.scale.set(1.84,.1,1.84);pad.position.y=-.09;m.add(pad);if(anim)return tw(420,t=>{const s=t<1?1+Math.sin(t*Math.PI*2.4)*.25*(1-t):1;m.scale.set(1/Math.sqrt(s),Math.max(.05,t*s),1/Math.sqrt(s))}).then(()=>m.scale.set(1,1,1))}
// ---- 骰子 ----
let dmats;const UP={1:[0,0],6:[Math.PI,0],3:[0,Math.PI/2],4:[0,-Math.PI/2],2:[-Math.PI/2,0],5:[Math.PI/2,0]};
function dice(vals,x,z){if(!dmats)dmats=[3,4,1,6,2,5].map(v=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#fffdf6';g.fillRect(0,0,128,128);g.fillStyle=v===1||v===4?'#d8203b':'#1c2a5a';const P={1:[[64,64]],2:[[36,36],[92,92]],3:[[32,32],[64,64],[96,96]],4:[[36,36],[92,36],[36,92],[92,92]],5:[[34,34],[94,34],[64,64],[34,94],[94,94]],6:[[38,30],[90,30],[38,64],[90,64],[38,98],[90,98]]}[v];for(const[a,b]of P){g.beginPath();g.arc(a,b,v===1?24:14,0,7);g.fill()}const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return new THREE.MeshLambertMaterial({map:t})});
 const ds=vals.map((v,i)=>{const m=new THREE.Mesh(G.box,dmats);m.castShadow=true;m.scale.setScalar(1.15);scene.add(m);const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(UP[v][0],0,UP[v][1])),e=V(x+(i-(vals.length-1)/2)*1.5,2.3,z+2.6);return{m,q,e,ax:V(Math.random()+.3,Math.random()-.5,Math.random()+.2).normalize()}});
 return tw(900,t=>{for(const d of ds){const k=1-t;d.m.position.set(d.e.x-k*3.5,d.e.y+Math.abs(Math.cos(t*Math.PI*2.5))*k*4.5,d.e.z+k*2.5);d.m.quaternion.setFromAxisAngle(d.ax,k*k*16).multiply(d.q)}}).then(()=>wait(420)).then(()=>ds.forEach(d=>scene.remove(d.m)))}
// ---- 特效 ----
function burst(id,cols,n=22){const g=new THREE.Group(),q=N[id],P=[];for(let i=0;i<n;i++){const m=new THREE.Mesh(G.box,new THREE.MeshBasicMaterial({color:lin(cols[i%cols.length])}));m.scale.setScalar(.12+Math.random()*.14);g.add(m);P.push([Math.random()*5-2.5,3+Math.random()*3.5,Math.random()*5-2.5])}g.position.set(q.x,.5,q.z);scene.add(g);tw(950,t=>g.children.forEach((m,i)=>{const p=P[i];m.position.set(p[0]*t,p[1]*t-6*t*t,p[2]*t);m.rotation.set(t*9,t*7,0);m.scale.setScalar((1-t)*.24+.01)})).then(()=>scene.remove(g))}
// ---- 动画时钟 ----
function tw(ms,f){return new Promise(r=>{if(W.instant){f(1);return r()}tweens.add({t:0,ms:still?Math.min(ms,120):ms,f,r})})}
const wait=ms=>W.instant?Promise.resolve():new Promise(r=>tweens.add({t:0,ms,f(){},r}));
function tick(dt){time+=dt/1000;for(const w of[...tweens]){w.t+=dt*speed;const k=Math.min(1,w.t/w.ms);w.f(k);if(k===1){tweens.delete(w);w.r()}}if(!still)for(const f of spin)f(time);else if(!tick.d){tick.d=1;spin.forEach(f=>f(8))}
 sea.material.map.offset.set(Math.sin(time*.2)*.02+time*.002,time*.003);gods.forEach((m,i)=>{m.position.y=.55+Math.sin(time*2.4+i)*.14;m.rotation.y=Math.sin(time+i)*.5});for(const p of pawns)if(p&&p.aura)p.aura.position.y=1.5+Math.sin(time*2.5)*.1;rings.forEach(r=>{const s=1+Math.sin(time*6)*.08;r.scale.set(s,s,1)});
 if(cv.orbit)cv.az=Math.sin(time*.05)*.5;const k=1-Math.pow(.004,dt/1000);for(const a of['x','z','d','po','az'])C[a]+=(cv[a]-C[a])*k;view();R.render(scene,cam)}
// ---- 镜头 ----
const cv={x:0,z:0,d:26,po:.86,az:0,orbit:false},C={x:0,z:0,d:60,po:.9,az:0};let zoom=1,free=false;
const fit=()=>cam.aspect<1?1/Math.pow(cam.aspect,.55):1;
function view(){scene.fog.near=C.d*1.5+30;scene.fog.far=C.d*2.4+130;const s=Math.sin(C.po),y=Math.cos(C.po),d=C.d;cam.position.set(C.x+Math.sin(C.az)*s*d,y*d,C.z+Math.cos(C.az)*s*d);cam.lookAt(C.x,0,C.z);sun.target.position.set(C.x,0,C.z);sun.position.set(C.x-22,38,C.z+14);const h=Math.max(26,Math.min(48,d*.62)),q=sun.shadow.camera;if(Math.abs(q.right-h)>3){q.left=q.bottom=-h;q.right=q.top=h;q.updateProjectionMatrix()}}
function follow(x,z){if(free)return;cv.orbit=false;cv.x=x;cv.z=z+1.6;cv.d=22*fit()*zoom;cv.po=.84;cv.az=0}
const focus=id=>{free=false;follow(N[id].x,N[id].z)};
function over(){free=true;cv.orbit=false;cv.x=-.5;cv.z=1;cv.d=Math.max(80,112/Math.max(.42,cam.aspect));cv.po=.5;cv.az=0}
function title(){free=true;cv.x=cam.aspect<1?-9:-6;cv.z=cam.aspect<1?-1:2;cv.d=cam.aspect<1?56:52;cv.po=1.02;cv.orbit=true}
let tapCb=null;
function controls(){const P=new Map();let pd=0,mv=0;const pos=e=>[e.clientX,e.clientY];
 canvas.addEventListener('pointerdown',e=>{canvas.setPointerCapture(e.pointerId);P.set(e.pointerId,pos(e));mv=0;pd=0});
 canvas.addEventListener('pointermove',e=>{const a=P.get(e.pointerId);if(!a)return;const b=pos(e);if(P.size===1){const dx=b[0]-a[0],dy=b[1]-a[1];mv+=Math.abs(dx)+Math.abs(dy);if(mv>8){free=true;cv.orbit=false;const s=C.d*.72/canvas.clientHeight;cv.x=C.x=Math.max(-40,Math.min(36,C.x-dx*s));cv.z=C.z=Math.max(-28,Math.min(30,C.z-dy*s*1.3))}}P.set(e.pointerId,b);
  if(P.size===2){mv=99;const[u,v]=[...P.values()],d=Math.hypot(u[0]-v[0],u[1]-v[1]);if(pd)zm(pd/d);pd=d}});
 const up=e=>{if(P.size===1&&mv<=8&&tapCb&&e.type==='pointerup'){const r=canvas.getBoundingClientRect(),ray=new THREE.Raycaster();ray.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:1-(e.clientY-r.top)/r.height*2},cam);const o=ray.ray,t=(.3-o.origin.y)/o.direction.y,x=o.origin.x+o.direction.x*t,z=o.origin.z+o.direction.z*t;let b=-1,bd=1.3;for(const n of N)for(const[u,v]of[[n.x,n.z],[n.px,n.pz]]){const d=Math.max(Math.abs(u-x),Math.abs(v-z));if(d<bd){bd=d;b=n.id}}if(b>=0)tapCb(b)}P.delete(e.pointerId);pd=0};
 canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);canvas.addEventListener('wheel',e=>{e.preventDefault();zm(e.deltaY>0?1.1:.9)},{passive:false})}
function zm(f){const d=Math.max(11,Math.min(260,cv.d*f));if(!free)zoom=Math.max(.6,Math.min(1.8,zoom*f));cv.d=d}
function ring(ids){while(rings.length)scene.remove(rings.pop());for(const id of ids){const m=new THREE.Mesh(new THREE.TorusGeometry(1.25,.13,8,28),new THREE.MeshBasicMaterial({color:lin('#fff04a')}));m.rotation.x=-Math.PI/2;m.position.set(N[id].x,.5,N[id].z);scene.add(m);rings.push(m)}}
// 头像：直接用 3D 模型拍照
function portraits(){const s=new THREE.Scene();s.add(new THREE.HemisphereLight(0xffffff,0xcbb8a0,.85));const l=new THREE.DirectionalLight(0xfff0d8,.7);l.position.set(-2,3,4);s.add(l);const c=new THREE.PerspectiveCamera(24,1,.1,20);const rt=new THREE.WebGLRenderTarget(192,192);rt.texture.encoding=THREE.sRGBEncoding;const buf=new Uint8Array(192*192*4);const cvs=document.createElement('canvas');cvs.width=cvs.height=192;const g=cvs.getContext('2d');
 const shot=(b,y,d)=>{const m=b.mesh?b.mesh(false):b;m.receiveShadow=false;m.rotation.y=-.22;s.add(m);c.position.set(0,y+.15,d);c.lookAt(0,y,0);R.setRenderTarget(rt);R.setClearColor(0,0);R.clear();R.render(s,c);R.readRenderTargetPixels(rt,0,0,192,192,buf);R.setRenderTarget(null);s.remove(m);const im=g.createImageData(192,192);for(let r=0;r<192;r++)im.data.set(buf.subarray((191-r)*768,(192-r)*768),r*768);g.putImageData(im,0,0);return cvs.toDataURL()};
 return{face:CHARS.map((_,i)=>shot(person(i),1.08,2.75)),full:CHARS.map((_,i)=>shot(person(i),.78,4.4)),god:Object.fromEntries(Object.keys(GODS).map(k=>[k,shot(god(k),.75,4.4)]))}}
function screen(id,h=2){const n=N[id],v=V(n.x,h,n.z).project(cam),r=canvas.getBoundingClientRect();return[(v.x+1)/2*r.width,(1-v.y)/2*r.height]}
function clear(){for(const id in bld)scene.remove(bld[id]),delete bld[id];for(const id in{...traps})setTrap(id);setGods([]);while(pawns.length){const p=pawns.pop();if(p)scene.remove(p.g)}ring([])}
return{init,pawn,place,ride,hop,moving,settle,mood,aura,setGods,setTrap,setLand,dice,burst,wait,focus,over,title,zm,ring,portraits,screen,clear,tick,pawns,onTap:f=>tapCb=f,setSpeed:v=>speed=v,isFree:()=>free,snap(){Object.assign(C,{x:cv.x,z:cv.z,d:cv.d,po:cv.po,az:cv.az})},instant:false,paused:false}
})();
