"use strict";
/* بخش دوم: اسکله، کشتی، شهر ساحلی، رانندگی و مأموریت‌ها */
const PIER={z:12,x0:40,x1:63,y:.7};
const onPier=(x,z)=>x>PIER.x0&&x<PIER.x1&&Math.abs(z-PIER.z)<1.6;
const BOARD=[61,12];
const R=240, GAP=60;               // خیابان‌ها هر ۶۰ متر
const CAR0=[-180,243], PIER2=[-180,278];
const roadW=v=>v===0?26:14;
const SHOP=[150,-150];             // مرکز بلوک عتیقه‌فروشی
const SHOPDOOR=[150,-126];         // کنار خیابان جلوی مغازه
let cityMesh=null,citySea=null,cityBoxes=[],cityMapImg=null;
let car={x:CAR0[0],z:CAR0[1],h:Math.PI/2,v:0,fp:false,hit:0};
let traffic=[],mis=null,sailT=0;

/* ---------- مدل‌ها ---------- */
function carModel(col,taxi){
  box(0,.45,0,2,.6,4.2,col);box(0,1.05,-.25,1.8,.65,2.1,col);box(0,1.12,-.25,1.84,.45,1.7,0x23384a,0,.12);
  box(0,1.12,-.25,1.7,.45,2.14,0x23384a,0,.12);box(0,1.68,-.25,1.7,.07,1.9,col);
  for(const x of[-1,1])for(const z of[-1.35,1.35]){cyl([x*.85,.45,z],[x*1.12,.45,z],.46,.46,14,0x15171a);cyl([x*1.1,.45,z],[x*1.14,.45,z],.22,.22,10,0xc9cdd2)}
  for(const x of[-.65,.65]){box(x,.65,2.11,.4,.2,.05,0xfff3c4,0,.9);box(x,.65,-2.11,.4,.2,.05,0xd32222,0,.7)}
  if(taxi)box(0,1.75,-.25,.7,.25,.35,0xffd21a,0,.5);
}
function boat(){
  const hull=0x7a4625;
  box(0,-.8,0,6,2.2,12,hull);
  for(const s of[1,-1]){tri([-3,1.4,s*6],[0,1.4,s*10.5],[3,1.4,s*6],hex(0x8e5a30));tri([-3,-.8,s*6],[0,1.4,s*10.5],[-3,1.4,s*6],hex(hull));tri([3,1.4,s*6],[0,1.4,s*10.5],[3,-.8,s*6],hex(hull))}
  box(0,1.4,0,5.4,.12,12,0xb98a55);
  for(const x of[-2.9,2.9])box(x,1.5,0,.25,.8,12,0x5c3218);
  box(0,1.5,-3.6,4,2,3,0xe9e2cf);box(0,3.5,-3.6,4.4,.25,3.4,0xa8382c);
  cyl([0,1.5,1.5],[0,12,1.5],.22,.14,8,0x5a3a20);
  const s=hex(0xf2ead6);quad([0,11.5,1.6],[0,11,5.8],[0,4,6.4],[0,3.5,1.6],s);quad([0,11.2,1.3],[0,3.8,1.3],[0,4.2,-1.8],[0,9,-1],s);
  quad([0,12,1.5],[1.8,11.5,1.5],[1.8,10.7,1.5],[0,11,1.5],hex(0xd33b2f));
}
function person(coat,hat){
  cyl([-.16,0,0],[-.14,.85,0],.12,.15,10,0x2e3440);cyl([.16,0,0],[.14,.85,0],.12,.15,10,0x2e3440);
  cyl([0,.8,0],[0,1.55,0],.3,.36,14,coat);ball(0,1.52,0,.38,.2,.26,coat);
  for(const x of[-.45,.45])cyl([x,.8,0],[x*.85,1.5,0],.08,.11,8,coat);
  ball(0,1.88,0,.23,.27,.23,0xc48a62);for(const x of[-.08,.08])ball(x,1.9,.215,.03,.025,.02,0x14100c,0,0,8);
  cyl([0,2.04,0],[0,2.09,0],.4,.4,18,hat);cyl([0,2.08,0],[0,2.3,0],.25,.22,16,hat);
}
function initModels(){
  if(parts.boat)return;const keep=V;
  const part=(k,f)=>{V=[];f();parts[k]=mesh(V)};
  part('pier',()=>{for(let x=PIER.x0;x<PIER.x1;x+=1.2)box(x+.6,PIER.y-.2,PIER.z,1.1,.2,3.4,0x8a6238);
    for(let x=PIER.x0+2;x<=PIER.x1;x+=4)for(const s of[-1.6,1.6])cyl([x,-3,PIER.z+s],[x,PIER.y+.8,PIER.z+s],.2,.18,8,0x5e4024)});
  part('boat',boat);part('box2',()=>{box(0,0,0,2,1,1.3,0x8a4f22);box(0,1,0,2.05,.4,1.35,0x6d3b18);for(const x of[-.7,.7])box(x,0,0,.2,1.44,1.4,0xffc93c,0,.35);box(0,.75,.69,.34,.45,.06,0xffdd55,0,.5)});part('car',()=>carModel(0xd8342a));
  [0x2f6fd6,0xf2f2f2,0x3a3f46,0x2ea36b,0xf0b400,0x8a4fc4].forEach((c,i)=>part('t'+i,()=>carModel(c,i===4)));
  [[0x2d4f7c,0x20242c],[0x6b3f2a,0x3b2a1e],[0x35603f,0x8a7a4a]].forEach(([a,b],i)=>part('npc'+i,()=>person(a,b)));
  part('ring',()=>{for(let i=0;i<20;i++){const a=i/20*6.283,b=(i+1)/20*6.283,P=(t,r,y)=>[Math.cos(t)*r,y,Math.sin(t)*r],c=hex(0xffd23a);
    quad(P(a,4,0),P(b,4,0),P(b,4,1.2),P(a,4,1.2),c,.9)}});
  part('parcel',()=>{box(0,0,0,1.4,1.4,1.4,0xd99a45,.6,.35);box(0,.6,0,1.45,.2,1.45,0xd33b2f,.6,.5)});
  V=keep;
}

/* ---------- ساخت شهر ---------- */
function flat(x0,z0,x1,z1,y,col,g=0){const c=hex(col),n=[0,1,0];for(const p of[[x0,z0],[x0,z1],[x1,z1],[x0,z0],[x1,z1],[x1,z0]])vert([p[0],y,p[1]],n,c,g)}
function building(x,z,w,d,h,col){
  box(x,0,z,w,h,d,col,0,-4);box(x,h,z,w+.5,.6,d+.5,0x6e7076);
  if(rnd()<.6)box(x+(rnd()-.5)*w*.4,h+.6,z+(rnd()-.5)*d*.4,w*.25,1.5,d*.25,0x9a9da3);
  if(h>35)cyl([x,h+.6,z],[x,h+8,z],.2,.05,6,0xb0b4ba);
  cityBoxes.push([x-w/2,z-d/2,x+w/2,z+d/2]);
}
function tree(x,z){cyl([x,0,z],[x,2.4,z],.28,.18,7,0x6b4a2c);ball(x,3.6,z,1.7,1.8,1.7,[0x3f8a34,0x4f9a3a,0x2f7030][rnd()*3|0],0,.4,9)}
function buildCity(){
  if(cityMesh)return;initModels();const keep=V;V=[];cityBoxes=[];seed=99;
  flat(-R-30,-R-30,R+30,R+14,0,0x8f9094);                       // زمین
  flat(-R-30,R+14,R+30,R+24,.02,0xe8d29a);                      // ساحل
  box(0,-3,R+24,2*R+60,3,1,0x8d8a82);
  for(let v=-R;v<=R;v+=GAP){const w=roadW(v)/2;
    flat(v-w,-R-w,v+w,R+w,.06,0x34363b,-5);flat(-R-w,v-w,R+w,v+w,.07,0x34363b,-5)}
  for(let v=-R;v<=R;v+=GAP)for(let a=-R;a<R;a+=8){             // خط‌کشی
    const w=roadW(v)/2,cross1=Math.abs(a+2-Math.round(a/GAP)*GAP)<15;if(cross1)continue;
    const c=v===0?0xf2c230:0xe8e8e8;flat(v-.18,a,v+.18,a+4,.1,c);flat(a,v-.18,a+4,v+.18,.1,c);
    if(v===0)for(const s of[-6.5,6.5]){flat(v+s-.12,a,v+s+.12,a+4,.1,0xe8e8e8);flat(a,v+s-.12,a+4,v+s+.12,.1,0xe8e8e8)}}
  for(let i=-R;i<R;i+=GAP)for(let j=-R;j<R;j+=GAP){
    const x0=i+roadW(i)/2,x1=i+GAP-roadW(i+GAP)/2,z0=j+roadW(j)/2,z1=j+GAP-roadW(j+GAP)/2,cx=(x0+x1)/2,cz=(z0+z1)/2,W=x1-x0,D=z1-z0;
    flat(x0,z0,x1,z1,.18,0xb9b6ae);
    for(let k=0;k<3;k++){const t=(k+.5)/3;if(k!==1){tree(x0+1.6,z0+D*t);tree(x0+W*t,z1-1.6)}}
    for(const[a,b]of[[x0+.8,z0+.8],[x1-.8,z1-.8]]){cyl([a,0,b],[a,6,b],.14,.1,6,0x4a4f57);ball(a,6.1,b,.35,.25,.35,0xfff1b0,.9,0,7)}
    if(Math.abs(cx-SHOP[0])<15&&Math.abs(cz-SHOP[1])<15){shop();continue}
    const dist=Math.hypot(cx,cz),kind=rnd();
    if(kind<.14){flat(x0+4,z0+4,x1-4,z1-4,.22,0x5f9e3c);for(let k=0;k<9;k++)tree(cx+(rnd()-.5)*(W-14),cz+(rnd()-.5)*(D-14));cyl([cx,.2,cz],[cx,1,cz],4,4,20,0xcfc9bb);ball(cx,1.2,cz,2.8,.5,2.8,0x4fb6dc,.3);continue}
    const pal=dist<120?[0x6f93b5,0x8aa7b8,0x5f7f9c,0xb8c4cc,0x7d8fae]:[0xe0b184,0xd98e73,0xe8d5ab,0xa9bfa0,0xc9a3a0,0xd6d0c4];
    for(const a of[-1,1])for(const b of[-1,1]){
      const w=(W-12)/2-1-rnd()*3,d=(D-12)/2-1-rnd()*3,h=dist<120?18+rnd()*34:6+rnd()*14;
      building(cx+a*(W-12)/4,cz+b*(D-12)/4,w,d,h,pal[rnd()*pal.length|0]);}
  }
  for(let x=-R;x<=R;x+=18){palm2(x,R+17)}
  for(let x=PIER2[0]-2;x<=PIER2[0]+2;x+=4)for(let z=R+24;z<PIER2[1];z+=3.2){cyl([x,-3,z],[x,.3,z],.25,.2,8,0x5e4024)}
  for(let z=R+22;z<PIER2[1];z+=1.3)box(PIER2[0],0,z,5,.22,1.2,0x8a6238);
  for(let a=-R-20;a<=R;a+=26){                     // ساختمان‌ها و درخت‌های دور شهر
    for(const[x,z]of[[a,-R-28],[-R-28,a],[R+28,a]]){const h=10+rnd()*30;box(x,0,z,18,h,18,[0xb8c4cc,0xd6d0c4,0x8aa7b8,0xe0b184][rnd()*4|0],0,-4);tree(x+(x<-R?14:x>R?-14:0),z+(z<-R?14:0))}}
  cityMesh=mesh(V);
  const W=[];for(let x=-700;x<700;x+=50)for(let z=R+24;z<R+524;z+=50)for(const[a,b]of[[0,0],[0,50],[50,50],[0,0],[50,50],[50,0]])W.push(x+a,0,z+b,0,1,0,0,0,0,z+b<R+30?.6:4);
  citySea=mesh(W);V=keep;
  cityMapImg=document.createElement('canvas');cityMapImg.width=cityMapImg.height=240;
  const c=cityMapImg.getContext('2d'),P=v=>(v+270)/540*240;
  c.fillStyle='#8b9099';c.fillRect(0,0,240,240);c.fillStyle='#1b7fa3';c.fillRect(0,P(R+22),240,30);
  c.fillStyle='#2c2f36';for(let v=-R;v<=R;v+=GAP){const w=roadW(v)/540*240;c.fillRect(P(v)-w/2,P(-R),w,P(R)-P(-R));c.fillRect(P(-R),P(v)-w/2,P(R)-P(-R),w)}
  traffic=[];
  for(let i=0;i<34;i++){const ax=i%2,v=-R+GAP*((i*5+1)%9),dir=i%4<2?1:-1;traffic.push({ax,v,dir,p:-R+rnd()*2*R,sp:8+rnd()*7,m:'t'+i%6,x:0,z:0,h:0})}
}
function palm2(x,z){cyl([x,0,z],[x+.5,6,z],.35,.2,8,0x8c6d4f);for(let i=0;i<8;i++){const a=i*.785,dx=Math.cos(a),dz=Math.sin(a),p=[x+.5,6,z],m=[x+.5+dx*2,6.5,z+dz*2],e=[x+.5+dx*4,4.8,z+dz*4],c=hex(0x4f8f2c);
  for(const s of[1,-1]){const q=[m[0]-dz*.8*s,6.1,m[2]+dx*.8*s];tri(p,q,m,c);tri(m,q,e,c)}}}
function shop(){
  const[x,z]=SHOP;
  box(x,0,z,30,11,26,0x7a2f3a,0,-4);box(x,11,z,31,1,27,0xd9b45a,0,.3);
  box(x,0,z+13.2,26,5.5,.4,0x2a1a12);for(const a of[-9,9])box(x+a,.8,z+13.5,6,3.6,.2,0xffdc8a,0,.85);box(x,0,z+13.5,4,4.4,.2,0x8a5a2b);
  for(let i=-7;i<7;i++)box(x+i*2+1,5.6,z+15,2,.35,4,i&1?0xf4ead2:0xc8302c);
  box(x,7,z+13.4,18,3,.3,0xf0c24b,0,.55);
  for(const a of[-13,13]){cyl([x+a,0,z+16],[x+a,1.6,z+16],.8,1.2,14,0xb5643a);ball(x+a,2.1,z+16,1,.9,1,0x3f8a34,0,.4)}
  cityBoxes.push([x-15,z-13,x+15,z+13]);
}

/* ---------- مأموریت‌ها ---------- */
const at=(i,j)=>[i*GAP,j*GAP];
const INFO=[at(-1,4),at(-3,2),at(-4,-1),at(-2,-3),at(1,-4),at(4,-3),at(3,0),at(1,2),at(3,3),at(-1,0)];
const MISSIONS=[
 {who:'ممد راننده',t:'آها، عتیقه‌فروشی؟ اول ببینم رانندگی بلدی. از همه‌ی حلقه‌های زرد رد شو!',type:'gates',time:60,pts:[at(-1,3),at(0,3),at(0,2),at(-2,2)],tip:'خوب رانندگی می‌کنی! برو سراغ «ننه گل‌بانو» توی غرب شهر.'},
 {who:'ننه گل‌بانو',t:'مادر، این آش نذری سرد نشه! زود برسونش دم خونه‌ی خواهرم.',type:'gates',time:45,pts:[at(-1,-1)],tip:'خدا خیرت بده. «اصغر پستچی» خبر داره، برو پیشش.'},
 {who:'اصغر پستچی',t:'بسته‌هام توی شهر پخش شده! هر پنج‌تا رو جمع کن.',type:'collect',time:100,pts:[at(-3,-1),at(-3,-2),at(-2,-1),at(-2,-2),at(-4,-2)],tip:'دمت گرم! «استاد رحیم مکانیک» مغازه‌ها رو خوب می‌شناسه.'},
 {who:'استاد رحیم',t:'این بار شیشه‌ست! برسونش، ولی بیشتر از دو بار تصادف نکن.',type:'careful',time:80,pts:[at(0,-4)],tip:'سالم رسید! برو پیش «نادر بادپا»، نزدیک برج‌های شمالی.'},
 {who:'نادر بادپا',t:'می‌خوای آدرس؟ اول سرعتت رو توی بزرگراه به ۱۱۰ برسون!',type:'speed',time:45,goal:110,pts:[],tip:'چه گازی! «بی‌بی ستاره» از قدیمی‌های شهره.'},
 {who:'بی‌بی ستاره',t:'یه ماشین سیاه کیف منو دزدید! برو بهش برسون و متوقفش کن.',type:'chase',time:75,pts:[],tip:'کیفم! «آقا فرهاد» دوستم کمکت می‌کنه.'},
 {who:'آقا فرهاد',t:'تاکسی ندارم. اول مسافرم رو از چهارراه سوار کن، بعد برسونش ترمینال.',type:'gates',time:80,pts:[at(2,1),at(4,4)],tip:'به موقع رسید! «سارا خبرنگار» ردّ عتیقه‌چی رو داره.'},
 {who:'سارا خبرنگار',t:'خلافکارها دنبال گنج تو هستن! ۳۰ ثانیه از دستشون فرار کن؛ نذار سه بار بهت بزنن.',type:'escape',time:30,pts:[],tip:'قالشون گذاشتی! «پهلوان صفدر» آخرین‌ها رو می‌دونه.'},
 {who:'پهلوان صفدر',t:'مسابقه‌ی بزرگ شهر! از همه‌ی حلقه‌ها به ترتیب رد شو.',type:'gates',time:95,pts:[at(3,1),at(1,1),at(1,-1),at(-1,-1),at(-1,1),at(0,1)],tip:'قهرمان! فقط «مرشد کاظم» وسط شهر آدرس دقیق رو داره.'},
 {who:'مرشد کاظم',t:'آخرین امتحان: شش سکه‌ی قدیمی رو دور شهر پیدا کن.',type:'collect',time:120,pts:[at(0,0),at(1,0),at(2,-1),at(2,-2),at(1,-2),at(0,-1)],tip:'آفرین! عتیقه‌فروشی «گوهرخانه» شمال‌شرقی شهره، با سایه‌بان قرمز و سفید.'},
];
const cityTarget=()=>G.stage===6?CAR0:G.stage!==7?null:mis?(mis.foe&&mis.d.type==='chase'?[mis.foe.x,mis.foe.z]:mis.pts[mis.i]||null):G.m<10?INFO[G.m]:SHOPDOOR;
const goalText=()=>{
  if(G.stage===5)return'گنج روی دوشت است. از اسکله‌ی شرق جزیره سوار کشتی شو.';
  if(G.stage===6)return'به شهر رسیدی! به ماشین قرمز کنار جاده‌ی ساحلی برو.';
  if(G.stage===8)return'گنج فروخته شد! آزادانه در شهر رانندگی کن.';
  if(mis)return mis.d.t;
  return G.m<10?'برو پیش «'+MISSIONS[G.m].who+'» و سراغ عتیقه‌فروشی را بگیر. ('+fa(G.m)+' از ۱۰ مأموریت)':'به عتیقه‌فروشی «گوهرخانه» برو.';
};
const refreshGoal=()=>$('qtext').textContent=goalText();
function talk(){
  const d=MISSIONS[G.m];car.v=0;
  show('<h2>🗣️ '+d.who+'</h2><div class="paper">«'+d.t+'»</div><p>مأموریت '+fa(G.m+1)+' از ۱۰'+(d.type==='speed'?'':' &nbsp;⏱ '+fa(d.time)+' ثانیه')+'</p>',[['قبول، بزن بریم!',()=>{startMission(d);play()},'main'],['بعداً',play]]);
}
function startMission(d){
  mis={d,left:d.time,i:0,pts:d.pts,hits:0,foe:null,foes:[]};
  if(d.type==='chase'){const v=Math.round(car.x/GAP)*GAP;mis.foe={x:v+3.5,z:car.z+(car.z>0?-35:35),h:car.z>0?Math.PI:0,sp:17,stun:0}}
  if(d.type==='escape')for(let k=0;k<2;k++)mis.foes.push({x:car.x+(k?30:-30),z:car.z+40*(car.z>0?-1:1),h:0,sp:14+k*2,stun:1.5+k});
}
function endMission(ok,why){
  const d=mis.d;mis=null;car.v=0;keys={};
  if(ok){G.m++;win();save();show('<h2>✅ مأموریت موفق!</h2><div class="paper">«'+d.tip+'»</div>',[['ادامه',play,'main']])}
  else{G.miss++;bad();show('<h2>مأموریت ناموفق</h2><p>'+why+'</p>',[['دوباره تلاش کن',()=>{startMission(d);play()},'main'],['بعداً',play]])}
}
function finale(){
  car.v=0;
  show('<h2>🏺 گوهرخانه</h2><div class="paper">عتیقه‌چی ذره‌بینش را برداشت: «این… گنج ناخدا بهرام است! سال‌ها منتظرش بودم. هزار سکه‌ی طلا می‌خرمش!»</div>',[['گنج را بفروش',()=>{G.stage=8;save();win();
    const m=Math.floor(G.time/60);show('<h1>🏆 پایان!</h1><p>ماجرا را کامل کردی و ثروتمند شدی!</p><p style="font-size:34px">'+'⭐'.repeat(G.miss>10?1:G.miss>4?2:3)+'</p><p>زمان بازی: '+fa(m)+' دقیقه<br>💰 ۱۰۰۰ سکه‌ی طلا</p>',[['گشت در شهر',play,'main'],['منوی اصلی',menu]])},'main']]);
}

/* ---------- کشتی ---------- */
function pickUp(){G.stage=5;yaw=-Math.PI/2+.0;pitch=.45;save();refreshGoal();beep([392,523,659]);toast('گنج را روی دوشت گذاشتی. برو سمت کشتی!')}
function board(){mode='sail';sailT=0;keys={};setJoy(0,0);toast('بادبان‌ها را بکشید! به سوی شهر…');beep([294,370,440,587])}
function arrive(){
  G.stage=6;G.x=PIER2[0];G.z=PIER2[1]-3;yaw=0;pitch=.4;buildCity();car={x:CAR0[0],z:CAR0[1],h:Math.PI/2,v:0,fp:false,hit:0};save();
  show('<h2>🏙️ بندر شهر</h2><div class="paper">کشتی پهلو گرفت. عتیقه‌فروشی جایی در این شهر بزرگ است. ماشینی کنار جاده‌ی ساحلی منتظر توست.</div>',[['پیاده می‌شوم',play,'main']]);
}
function enterCar(){G.stage=7;G.m=G.m||0;save();refreshGoal();beep([200,260,330],'sawtooth');toast('گنج روی سقف ماشین بسته شد. حرکت!')}

/* ---------- رانندگی ---------- */
const pedal={l:0,r:0,g:0,b:0};
const solidAt=(x,z)=>Math.abs(x)>R+12||z<-R-12||cityBoxes.some(b=>x>b[0]-1.4&&x<b[2]+1.4&&z>b[1]-1.4&&z<b[3]+1.4);   // پیاده: تا لب آب
function blocked(x,z){return z>R+13||solidAt(x,z)}                                                        // ماشین: داخل ساحل نمی‌رود
/* ---------- پرش ---------- */
let jy=0,vy=0;
function jump(){if(mode!=='play'||jy>0)return;vy=G.stage>=7?10:7.5;jy=.01;beep([300,520],'sine')}
function airborne(dt){if(jy>0||vy>0){vy-=22*dt;jy+=vy*dt;if(jy<=0){jy=0;vy=0}}}
function crash(){if(car.hit>0)return;car.hit=1;beep([90,70],'square');if(mis){mis.hits++;if(mis.d.type==='careful'&&mis.hits>2)endMission(false,'بار شیشه شکست!')}}
function chaser(f,dt,tx,tz,flee){
  if(f.stun>0){f.stun-=dt;return}
  let best=null,bs=-1e9;                     // روی شبکه‌ی خیابان حرکت می‌کند
  const gx=Math.round(f.x/GAP)*GAP,gz=Math.round(f.z/GAP)*GAP,cross0=Math.hypot(f.x-gx,f.z-gz)<1.5;
  if(cross0&&f.last!==gx+','+gz){f.last=gx+','+gz;
    for(const h of[0,Math.PI/2,Math.PI,-Math.PI/2]){const nx=gx+Math.round(Math.sin(h))*GAP,nz=gz+Math.round(Math.cos(h))*GAP;if(Math.abs(nx)>R||Math.abs(nz)>R)continue;
      const d=Math.hypot(nx-tx,nz-tz),back=Math.cos(h-f.h)<-.5,s=(flee?d:-d)-(back?200:0)+Math.random()*25;if(s>bs){bs=s;best=h}}
    if(best!==null){f.h=best;f.x=gx;f.z=gz}}
  f.x+=Math.sin(f.h)*f.sp*dt;f.z+=Math.cos(f.h)*f.sp*dt;
  if(Math.abs(f.x)>R){f.x=Math.sign(f.x)*R;f.h+=Math.PI}if(Math.abs(f.z)>R){f.z=Math.sign(f.z)*R;f.h+=Math.PI}
}
function drive(dt){
  if(blocked(car.x,car.z)){const rx=Math.round(car.x/GAP)*GAP,rz=Math.round(car.z/GAP)*GAP;
    if(Math.abs(car.x-rx)<Math.abs(car.z-rz))car.x=Math.max(-R,Math.min(R,rx)),car.z=Math.max(-R,Math.min(R,car.z));else car.z=Math.max(-R,Math.min(R,rz)),car.x=Math.max(-R,Math.min(R,car.x));car.v=0}
  const k=c=>keys[c]?1:0;
  const gas=Math.max(k('KeyW'),k('ArrowUp'),pedal.g),brake=Math.max(k('KeyS'),k('ArrowDown'),pedal.b);
  const steer=Math.max(k('KeyD'),k('ArrowRight'),pedal.r)-Math.max(k('KeyA'),k('ArrowLeft'),pedal.l);
  car.v+=gas*16*dt-brake*(car.v>0?32:10)*dt;
  car.v*=Math.pow(gas?.82:.55,dt);car.v=Math.max(-9,Math.min(36,car.v));if(!gas&&!brake&&Math.abs(car.v)<.4)car.v=0;
  car.h-=steer*dt*2.1*Math.max(-1,Math.min(1,car.v/9));
  const nx=car.x+Math.sin(car.h)*car.v*dt,nz=car.z+Math.cos(car.h)*car.v*dt;
  if(!blocked(nx,nz)){car.x=nx;car.z=nz}else{if(Math.abs(car.v)>6)crash();if(!blocked(nx,car.z))car.x=nx;else if(!blocked(car.x,nz))car.z=nz;car.v*=.5}
  car.hit=Math.max(0,car.hit-dt);
  for(const t of traffic){
    const lane=t.ax?t.v-t.dir*3.6:t.v+t.dir*3.6,ahead=t.ax?(car.z-lane):(car.x-lane),along=((t.ax?car.x:car.z)-t.p)*t.dir;
    if(!(Math.abs(ahead)<2.6&&along>0&&along<9))t.p+=t.dir*t.sp*dt;
    if(t.p>R)t.p=-R;if(t.p<-R)t.p=R;
    // محور ۰: حرکت در راستای z
    t.x=t.ax?t.p:t.v-t.dir*3.6;t.z=t.ax?t.v+t.dir*3.6:t.p;t.h=t.ax?t.dir*Math.PI/2:(t.dir>0?0:Math.PI);
    const d=Math.hypot(car.x-t.x,car.z-t.z);
    if(jy<1&&d<3&&d>.01){const px=car.x+(car.x-t.x)/d*(3-d),pz=car.z+(car.z-t.z)/d*(3-d);if(!blocked(px,pz)){car.x=px;car.z=pz}if(Math.abs(car.v)>5)crash();car.v*=.6}
  }
  if(mis){
    const m=mis,d=m.d;m.left-=dt;
    const near=(p,r)=>Math.hypot(car.x-p[0],car.z-p[1])<r;
    if((d.type==='gates'||d.type==='careful'||d.type==='collect')&&near(m.pts[m.i],7)){m.i++;beep([784,988]);if(m.i>=m.pts.length)return endMission(true)}
    if(d.type==='speed'&&Math.abs(car.v)*3.6>=d.goal)return endMission(true);
    if(d.type==='chase'){const f=m.foe;chaser(f,dt,car.x,car.z,true);if(near([f.x,f.z],5))return endMission(true)}
    if(d.type==='escape')for(const f of m.foes){chaser(f,dt,car.x,car.z,false);if(jy<1&&f.stun<=0&&near([f.x,f.z],3.4)){f.stun=3;m.hits++;beep([90,70],'square');toast('بهت زدن! ('+fa(m.hits)+' از ۳)');if(m.hits>=3)return endMission(false,'خلافکارها گیرت انداختند!')}}
    if(mis&&m.left<=0)return d.type==='escape'?endMission(true):endMission(false,'وقت تمام شد.');
  }
}
function cityAction(){
  if(G.stage===6&&Math.hypot(G.x-car.x,G.z-car.z)<5)return['🚗 گنج را روی ماشین بگذار و سوار شو',enterCar];
  if(G.stage===7&&!mis&&Math.abs(car.v)<8){const t=cityTarget();if(t&&Math.hypot(car.x-t[0],car.z-t[1])<12)return G.m<10?['🗣️ از خبرچین بپرس',talk]:['🏺 ورود به عتیقه‌فروشی',finale]}
  return null;
}
function cityWalk(dx,dz){
  const nx=G.x+dx,nz=G.z+dz;
  if(nz>R+23){if(Math.abs(nx-PIER2[0])<2.3&&nz<PIER2[1]){G.x=nx;G.z=nz}}else if(!solidAt(nx,nz)){G.x=nx;G.z=nz}
}

/* ---------- نمایش ---------- */
function cityScene(t,dyn){
  buildCity();
  if(G.stage===6){dyn.push(['car',model(car.x,0,car.z,car.h)]);dyn.push(['boat',model(PIER2[0]+7,.2+Math.sin(t)*.1,PIER2[1]-4,0)])}
  else{
    dyn.push(['boat',model(PIER2[0]+7,.2+Math.sin(t)*.1,PIER2[1]-4,0)]);
    if(!car.fp){dyn.push(['car',model(car.x,jy,car.z,car.h)]);if(G.stage===7)dyn.push(['box2',model(car.x-Math.sin(car.h)*.25,1.72+jy,car.z-Math.cos(car.h)*.25,car.h+Math.PI/2,.65)])}
    for(const c of traffic)if(Math.hypot(c.x-car.x,c.z-car.z)<190)dyn.push([c.m,model(c.x,0,c.z,c.h)]);
  }
  if(mis){
    const d=mis.d;
    if(mis.pts[mis.i])dyn.push([d.type==='collect'?'parcel':'ring',model(mis.pts[mis.i][0],d.type==='collect'?1.2:.1,mis.pts[mis.i][1],d.type==='collect'?t*2:0)]);
    if(mis.foe)dyn.push(['t2',model(mis.foe.x,0,mis.foe.z,mis.foe.h)]);
    for(const f of mis.foes)dyn.push(['t2',model(f.x,0,f.z,f.h)]);
  }else if(G.stage===7&&G.m<10){const p=INFO[G.m];dyn.push(['npc'+G.m%3,model(p[0]+roadW(p[0])/2+1.5,.18,p[1]+roadW(p[1])/2+1.5,Math.atan2(car.x-p[0],car.z-p[1]),1.25)])}
  const g=cityTarget();
  if(g)dyn.push(['beacon',model(g[0],(G.stage===6?4:G.m>=10&&!mis?17:7)+Math.sin(t*2.5)*.4,g[1],t*2,G.stage===6?1:2.6)]);
}
function cityMap(c,t){
  c.drawImage(cityMapImg,0,0,240,240);
  const P=(x,z)=>[(x+270)/540*240,(z+270)/540*240];
  c.font='20px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('🏺',...P(...SHOP));
  if(mis)for(const f of[mis.foe,...mis.foes])if(f){c.fillStyle='#111';c.beginPath();c.arc(...P(f.x,f.z),6,0,7);c.fill()}
  const g=cityTarget();if(g){c.fillStyle='#ffd21a';c.strokeStyle='#000';c.lineWidth=2;c.beginPath();c.arc(...P(...g),7+Math.sin(t*5)*2,0,7);c.fill();c.stroke()}
  const onFoot=G.stage===6,[x,y]=P(onFoot?G.x:car.x,onFoot?G.z:car.z),h=onFoot?yaw+Math.PI:car.h;
  c.save();c.translate(x,y);c.rotate(Math.PI-h);c.fillStyle='#e0262c';c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.moveTo(0,-12);c.lineTo(8,9);c.lineTo(-8,9);c.closePath();c.stroke();c.fill();c.restore();
}
function driveHud(){
  const on=G.stage>=7&&mode==='play';if(mode==='sail'){$('arrow').hidden=true;$('pads').hidden=true;$('joy').hidden=true;return}
  $('pads').hidden=!(on&&matchMedia('(pointer:coarse)').matches);$('dash').hidden=!(G.stage>=7);
  $('bCam').hidden=!(G.stage>=7);
  $('bJump').hidden=!(mode==='play'&&matchMedia('(pointer:coarse)').matches);
  if(G.stage>=7&&matchMedia('(pointer:coarse)').matches)$('joy').hidden=true;else if(matchMedia('(pointer:coarse)').matches)$('joy').hidden=false;
  const g=G.stage>=5?(G.stage===5?BOARD:cityTarget()):null;
  $('arrow').hidden=!g;
  const px=G.stage>=7?car.x:G.x,pz=G.stage>=7?car.z:G.z,h=G.stage>=7?car.h:yaw+Math.PI;
  if(g){const a=Math.atan2(g[0]-px,g[1]-pz);$('needle').style.transform=`rotate(${h-a}rad)`;$('dist').textContent=fa(Math.round(Math.hypot(g[0]-px,g[1]-pz)))+' متر'}
  if(G.stage>=7){let s='سرعت '+fa(Math.round(Math.abs(car.v)*3.6));
    if(mis){s+=' · ⏱ '+fa(Math.max(0,Math.ceil(mis.left)));if(mis.pts.length>1)s+=' · '+fa(mis.i)+'/'+fa(mis.pts.length);if(mis.d.type==='careful'||mis.d.type==='escape')s+=' · 💥 '+fa(mis.hits)}
    $('dash').textContent=s}
}
for(const[id,k]of[['pl','l'],['pr','r'],['pg','g'],['pb','b']]){
  const e=document.getElementById(id);
  e.onpointerdown=ev=>{e.setPointerCapture(ev.pointerId);pedal[k]=1};
  e.onpointerup=e.onpointercancel=e.onlostpointercapture=()=>pedal[k]=0;
  e.oncontextmenu=ev=>ev.preventDefault();
}
