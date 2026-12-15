const $=id=>document.getElementById(id),V=(x,y,z)=>new THREE.Vector3(x,y,z);
const sm=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)},CX=z=>260*Math.sin(z*.0011)+90*Math.sin(z*.0029);
// fases
const LVS=[
{n:'Ravina',sky:0x8ecdf5,alt:[30,110],path:1,
H:(x,z)=>{const d=Math.abs(x-CX(z)),w=150+40*Math.sin(z*.002),f=-4+22*Math.min(1,d/80)+3*Math.sin(x*.05)*Math.cos(z*.04),t=sm((d-w)/190);return Math.max(0,f+t*(300+30*Math.sin(x*.01)*Math.cos(z*.008)+14*Math.sin(x*.05+z*.04)))},
col:h=>h<=.5?0x2a7fc4:h<9?0xe3d6a0:h<24?0x4f9a45:h>300?0x8a7a55:Math.sin(h*.13)>0?0xb85c38:0xd98e5a},
{n:'Ilhas tropicais',sky:0x7fd4ff,alt:[40,130],
H:(x,z)=>Math.max(0,60*Math.sin(x*.0013)*Math.cos(z*.0011)+40*Math.sin(x*.0031+z*.0027)+30*Math.sin(z*.0047-x*.002)-25),
col:h=>h<=.5?0x1f8fd6:h<6?0xf0e2a8:h<40?0x3e9b4a:h<90?0x2f7a3a:0x7a7468},
{n:'Deserto',sky:0xf2c98f,alt:[40,130],
H:(x,z)=>{const d=22+18*Math.sin(x*.005+2*Math.sin(z*.003))+8*Math.sin(z*.011+x*.004),m=sm((Math.sin(x*.0014+1)*Math.sin(z*.0012)-.6)*8);return Math.max(2,d+m*(180+40*Math.sin(x*.01+z*.008)))},
col:h=>h>60?(Math.sin(h*.2)>0?0xc4703a:0xe09a5c):h>30?0xe8c27a:0xdcb66a},
{n:'Montanhas nevadas',sky:0xbcd6ee,fog:0xdde9f4,alt:[60,160],
H:(x,z)=>{const r=1-Math.abs(Math.sin(x*.0011+1.5*Math.sin(z*.0009))),r2=1-Math.abs(Math.sin(z*.0013+x*.0007));return 20+360*r*r*r2+40*Math.sin(x*.004)*Math.cos(z*.005)},
col:h=>h<70?0x3d6b3a:h<200?0x7d7a74:h<290?0xb9b6b0:0xf6f8fb},
{n:'Vulcão',sky:0x1a0f1f,fog:0x2a1420,alt:[50,140],
H:(x,z)=>{const a=Math.sin(x*.0012+z*.0007)*Math.cos(z*.0013-x*.0005);return Math.max(0,260*a*a*(1+Math.sin(x*.004)*.3)-25+20*Math.sin(x*.02)*Math.sin(z*.02)*sm(a*a*8))},
col:h=>h<=.5?0xff5a1f:h<80?0x2b2226:h<180?0x4a3a3a:0x7a2f1d},
{n:'Cidade',sky:0x9fb8d6,alt:[50,140],
H:(x,z)=>{const i=Math.floor(x/120),j=Math.floor(z/120);if(x-i*120<40||z-j*120<40)return 2;return 30+230*(Math.abs(Math.sin(i*127.1+j*311.7)*43758.5453)%1)},
col:h=>h<=3?0x3a3d44:h<90?0x8a93a3:h<180?0x6f86a6:0x9fb4d0},
{n:'Ártico',sky:0xcfe8ff,fog:0xe6f2fb,alt:[40,130],
H:(x,z)=>Math.max(0,50*Math.sin(x*.002)*Math.cos(z*.0017)+35*Math.sin(x*.005-z*.004)+25*Math.sin(z*.006+x*.003)-30),
col:h=>h<=.5?0x2d6f9e:h<60?0xe8f4fb:0xbfdcf0},
{n:'Selva',sky:0xa5dcc4,alt:[50,140],
H:(x,z)=>{const h=70+50*Math.sin(x*.003)*Math.cos(z*.0025)+30*Math.sin(x*.007+z*.005)+12*Math.sin(x*.02)*Math.sin(z*.02),rv=Math.abs(Math.sin(x*.0013+1.3*Math.sin(z*.0016)));return Math.max(0,h*sm((rv-.03)/.1))},
col:h=>h<=.5?0x2a7fc4:h<20?0x7a9a3a:h<70?0x2f7d32:h<110?0x1f5f2a:0x5a5a4a},
{n:'Marte',sky:0xe8a37a,fog:0xe0a98a,alt:[50,150],
H:(x,z)=>{const r=1-Math.abs(Math.sin(x*.0017+z*.0009));return Math.max(3,30+30*Math.sin(x*.005)*Math.cos(z*.004)+170*Math.pow(r,6)+60*Math.pow(1-Math.abs(Math.sin(z*.0021-x*.0008)),8))},
col:h=>h<50?0xb5502e:h<110?0x8f3b22:0xd47a4a},
{n:'Tempestade',sky:0x3a4250,fog:0x4a5260,alt:[60,170],
H:(x,z)=>Math.max(0,sm((Math.sin(x*.003)*Math.sin(z*.0027)-.78)*30)*(300+30*Math.sin(x*.03+z*.02))),
col:h=>h<=.5?0x1d3a52:h<120?0x55595e:0x7a7f86}];
const GOAL=8;let LV,lv=0,inl=0,rd=32;
const R=new THREE.WebGLRenderer({antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(innerWidth,innerHeight);document.body.prepend(R.domElement);
const S=new THREE.Scene();S.background=new THREE.Color(0x8ecdf5);S.fog=new THREE.Fog(0x8ecdf5,200,1800);
const C=new THREE.PerspectiveCamera(65,innerWidth/innerHeight,1,5000);S.add(C);
addEventListener('resize',()=>{R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()});
S.add(new THREE.HemisphereLight(0xffffff,0x557755,.9));
const sun=new THREE.DirectionalLight(0xffffff,.7);sun.position.set(300,600,200);S.add(sun);
// terreno que acompanha o avião (mapa infinito)
const N=250,SZ=5000,CELL=SZ/N,G=new THREE.PlaneGeometry(SZ,SZ,N,N);G.rotateX(-Math.PI/2);
const P=G.attributes.position,col=new Float32Array(P.count*3),lx=new Float32Array(P.count),lz=new Float32Array(P.count);
for(let i=0;i<P.count;i++){lx[i]=P.getX(i);lz[i]=P.getZ(i)}
G.setAttribute('color',new THREE.BufferAttribute(col,3));
const T=new THREE.Mesh(G,new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true}));T.frustumCulled=false;S.add(T);
let tcx=1e9,tcz=1e9,pos,q,speed,thr,ringPos,prevPos,rang=0,msgT=0,running=false,total=0;
const cc=new THREE.Color();
function build(){tcx=Math.round(pos.x/CELL)*CELL;tcz=Math.round(pos.z/CELL)*CELL;
for(let i=0;i<P.count;i++){const x=tcx+lx[i],z=tcz+lz[i],h=LV.H(x,z);P.setY(i,h);cc.set(LV.col(h));col[i*3]=cc.r;col[i*3+1]=cc.g;col[i*3+2]=cc.b}
P.needsUpdate=true;G.attributes.color.needsUpdate=true;G.computeVertexNormals();T.position.set(tcx,0,tcz)}
// avião
const plane=new THREE.Group(),M=(g,color,x=0,y=0,z=0)=>{const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color}));m.position.set(x,y,z);plane.add(m);return m};
M(new THREE.CylinderGeometry(.6,1.2,10,8).rotateX(Math.PI/2),0xeeeeee);
M(new THREE.ConeGeometry(1.2,3,8).rotateX(-Math.PI/2),0xd92b2b,0,0,-6.5);
M(new THREE.BoxGeometry(16,.3,3),0xd92b2b,0,-.2,-.5);
M(new THREE.BoxGeometry(6,.2,1.6),0xd92b2b,0,0,4.5);
M(new THREE.BoxGeometry(.2,2.5,2),0xd92b2b,0,1.4,4.5);
const prop=M(new THREE.BoxGeometry(3.6,.25,.1),0x222222,0,0,-8.1);S.add(plane);
// cabine
const cp=new THREE.Group(),B=(g,color,x,y,z,rx=0,rz=0)=>{const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color}));m.position.set(x,y,z);m.rotation.set(rx,0,rz);cp.add(m);return m};
B(new THREE.BoxGeometry(3.4,.9,1.2),0x23272e,0,-1.15,-2.3,.35);
B(new THREE.BoxGeometry(.1,3,.1),0x15181d,-1.6,.2,-2.6,0,.3);B(new THREE.BoxGeometry(.1,3,.1),0x15181d,1.6,.2,-2.6,0,-.3);
B(new THREE.BoxGeometry(3.4,.1,.1),0x15181d,0,1.3,-2.6);
const hz=new THREE.Group();hz.position.set(0,-.69,-2.14);hz.rotation.x=-1.22;cp.add(hz);
const hin=new THREE.Group();hz.add(hin);
[[0,0x3c9be0],[Math.PI,0x8a5a2b]].forEach(([a,c])=>hin.add(new THREE.Mesh(new THREE.CircleGeometry(.3,24,a,Math.PI),new THREE.MeshBasicMaterial({color:c}))));
const mk=new THREE.Mesh(new THREE.BoxGeometry(.4,.02,.01),new THREE.MeshBasicMaterial({color:0xffd23f}));mk.position.z=.01;hz.add(mk);
cp.visible=false;C.add(cp);
let cockpit=false;
$('cam').onclick=()=>{cockpit=!cockpit;cp.visible=cockpit;plane.visible=!cockpit;$('cam').textContent=cockpit?'🎥 Externa':'📷 Cabine'};
// anel
const ring=new THREE.Mesh(new THREE.TorusGeometry(28,2,8,32),new THREE.MeshBasicMaterial({color:0xffd23f}));
const beam=new THREE.Mesh(new THREE.CylinderGeometry(3,3,900,8),new THREE.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:.25,fog:false}));
S.add(ring,beam);
function nextRing(first){prevPos=ringPos||pos.clone();let p;const a=LV.alt,ay=a[0]+Math.random()*(a[1]-a[0]);
if(LV.path){const z=first?-450:prevPos.z-450,x=CX(z)+(first?0:(Math.random()-.5)*100);p=V(x,LV.H(x,z)+ay,z)}
else{rang=first?0:rang+(Math.random()-.5)*1.4;const d=500+Math.random()*200,x=prevPos.x+Math.sin(rang)*d,z=prevPos.z-Math.cos(rang)*d;p=V(x,LV.H(x,z)+ay,z)}
const k=1-lv*.04;ring.scale.setScalar(k);rd=32*k;ringPos=p;ring.position.copy(p);ring.lookAt(prevPos);beam.position.set(p.x,p.y+400,p.z)}
function hud(){$('sc').innerHTML=`${inl}/${GOAL}<small>fase ${lv+1} · anéis</small>`}
function msg(t){$('msg').textContent=t;msgT=2}
function startLevel(i,n=0){lv=i;LV=LVS[i];S.background.set(LV.sky);S.fog.color.set(LV.fog||LV.sky);
const x0=LV.path?CX(0):0;let y=90;if(!LV.path){y=0;for(let t=0;t<=800;t+=50)y=Math.max(y,LV.H(0,-t));y+=90}
pos=V(x0,y,0);q=new THREE.Quaternion().setFromAxisAngle(V(0,1,0),LV.path?.5:0);speed=60;thr=.6;$('thr').value=60;
inl=n;ringPos=null;build();nextRing(true);hud();msg(`Fase ${i+1}: ${LV.n}`)}
let act;function showOv(t,p,b,f){running=false;$('ovh').textContent=t;$('ovt').textContent=p;$('go').textContent=b;$('go').style.display='';$('mn').style.display='none';act=f;$('ov').style.display='flex'}
$('go').onclick=()=>{$('ov').style.display='none';act();running=true};
startLevel(0);
const SK='voo-save';
function load(){try{return JSON.parse(localStorage.getItem(SK))}catch(e){return null}}
function save(){try{localStorage.setItem(SK,JSON.stringify({lv,inl,total}))}catch(e){}}
let armed=0;
function showMenu(){running=false;armed=0;const s=load();$('ovh').textContent='✈️ Simulador de Voo';$('ovt').textContent='Voe pelos anéis dourados sem bater. São 10 fases com cenários diferentes e o mapa não tem fim. Arraste o manche (esquerda) e use a barra da direita para a potência.';$('go').style.display='none';$('mn').style.display='flex';$('cont').disabled=!s;$('cont').textContent=s?`▶ Continuar (fase ${s.lv+1} · ${s.inl}/${GOAL})`:'▶ Continuar partida';$('new').textContent='✨ Nova partida';$('ov').style.display='flex'}
$('cont').onclick=()=>{const s=load();if(!s)return;total=s.total||0;$('ov').style.display='none';startLevel(s.lv,s.inl);running=true};
$('new').onclick=()=>{if(load()&&!armed){armed=1;$('new').textContent='⚠️ Apagar o jogo salvo? Toque de novo';return}armed=0;total=0;$('ov').style.display='none';startLevel(0);running=true;save()};
$('menu').onclick=()=>{if(running)save();showMenu()};
showMenu();
// controles
let sx=0,sy=0,kx=0,ky=0;const st=$('stick'),kn=$('knob');
function mv(e){const r=st.getBoundingClientRect();let x=(e.clientX-r.left-70)/60,y=(e.clientY-r.top-70)/60,l=Math.hypot(x,y);if(l>1){x/=l;y/=l}sx=x;sy=y;kn.style.transform=`translate(${x*50}px,${y*50}px)`}
st.addEventListener('pointerdown',e=>{st.setPointerCapture(e.pointerId);mv(e)});
st.addEventListener('pointermove',e=>{if(st.hasPointerCapture(e.pointerId))mv(e)});
const up=()=>{sx=sy=0;kn.style.transform=''};st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);
$('thr').oninput=e=>thr=e.target.value/100;
const K={};addEventListener('keydown',e=>{K[e.key]=1;if(e.key=='c')$('cam').click()});addEventListener('keyup',e=>{K[e.key]=0});
const e1=new THREE.Euler(),qa=new THREE.Quaternion(),Y=V(0,1,0);
function end(){showOv('Você bateu! 💥',`Fase ${lv+1} · anéis: ${inl}/${GOAL}`,'Tentar de novo',()=>{startLevel(lv);save()})}
let last=performance.now();
function loop(t){requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000);last=t;
if(running){
kx=(K.ArrowRight||K.d?1:0)-(K.ArrowLeft||K.a?1:0);ky=(K.ArrowDown||K.s?1:0)-(K.ArrowUp||K.w?1:0);
if(K.Shift)thr=Math.min(1,thr+dt*.5);if(K.Control)thr=Math.max(0,thr-dt*.5);$('thr').value=thr*100;
const ax=Math.max(-1,Math.min(1,sx+kx)),ay=Math.max(-1,Math.min(1,sy+ky));
let pitch=ay*1.1,roll=-ax*1.8;if(speed<32)pitch-=(32-speed)*.04;
q.multiply(qa.setFromEuler(e1.set(pitch*dt,0,roll*dt)));
const r=V(1,0,0).applyQuaternion(q);q.premultiply(qa.setFromAxisAngle(Y,r.y*.9*dt)).normalize();
const f=V(0,0,-1).applyQuaternion(q);
speed+=((25+thr*75)-speed)*dt*.5-f.y*30*dt;speed=Math.max(10,speed);
pos.addScaledVector(f,speed*dt);if(speed<40)pos.y-=(40-speed)*.4*dt;
if(Math.hypot(pos.x-tcx,pos.z-tcz)>700)build();
if(LV.path&&pos.y>360){pos.y=360;msg('Fique dentro da ravina!')}
if(pos.y<LV.H(pos.x,pos.z)+2.5)end();
const d=pos.distanceTo(ringPos);
if(d<rd){inl++;total++;hud();save();if(inl>=GOAL){lv=(lv+1)%LVS.length;inl=0;save();showOv(lv==0?`Você zerou o jogo! 🏆`:`Fase concluída! 🎉`,`Próxima: fase ${lv+1} — ${LVS[lv].n}`,'Continuar',()=>startLevel(lv))}else{msg('Anel '+inl+'! ✨');nextRing()}}
if(speed<34&&msgT<=0)msg('Velocidade baixa! Mais potência');
$('sp').firstChild.nodeValue=Math.round(speed*3.6);$('al').firstChild.nodeValue=Math.round(pos.y);$('ds').firstChild.nodeValue=Math.round(d);
}
if(msgT>0){msgT-=dt;if(msgT<=0)$('msg').textContent=''}
prop.rotation.z+=dt*40;plane.position.copy(pos);plane.quaternion.copy(q);
if(cockpit){C.position.copy(pos).add(V(0,1.2,-2).applyQuaternion(q));C.quaternion.copy(q);
const rr=V(1,0,0).applyQuaternion(q),uu=V(0,1,0).applyQuaternion(q);hin.rotation.z=-Math.atan2(rr.y,uu.y)}
else{const off=V(0,4,14).applyQuaternion(q).add(pos);C.position.lerp(off,1-Math.exp(-dt*6));C.lookAt(pos.clone().add(V(0,0,-20).applyQuaternion(q)))}
R.render(S,C)}
requestAnimationFrame(loop);
