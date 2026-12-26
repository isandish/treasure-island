"use strict";
/* ده مرحله، ده باس، قدرت‌های سورنا، آب‌وهوا و صحنه‌ی پایانی */
const L3=(a,b)=>[...a,...b];
const E=(o)=>Object.assign({ground:0xc9995c,ground2:0x6e4a26,snow:0,top:0x1f3372,hor:0xf28c40,sun:[2.15,1.45,.82],sunDir:[-.55,.62,.45],amb:[.24,.30,.50],fog:0xdb8c52,near:28,far:120,
  tree:null,trees:0,rocks:60,rock:0x9c7650,grass:0x9a8a3e,blades:60,mount:null,cap:false,columns:0,camp:false,weather:null,stars:0,water:false},o);
const STAGES=[
 {icon:'🏜️',name:'دشت حَرّان',en:"Harran Plain",env:E({columns:10,camp:true,tree:'palm',trees:5}),
  waves:[['legion','legion','legion'],['legion','legion','pilum','pilum']],
  boss:{name:'فرمانده‌ی لژیون',en:"Legion Commander",hp:450,size:1.4,moves:['atk','charge'],look:{armor:0xc4a04a,tunic:0x8a1c10,cape:0xa52a1f,crest:0xd93a20}}},
 {icon:'🌳',name:'جنگل هیرکانی',en:"Hyrcanian Forest",env:E({ground:0x4f7a2c,ground2:0x3a2c14,top:0x3b6fa8,hor:0xbcd6c0,sun:[1.9,1.75,1.3],fog:0x9dbb9a,near:18,far:75,tree:'leaf',trees:90,rocks:25,rock:0x6f7a62,grass:0x6fa02e,blades:420,weather:'leaf'}),
  waves:[['legion','legion','pilum','pilum'],['legion','legion','legion','centurion']],
  boss:{name:'شکارچی جنگل',en:"Forest Hunter",hp:520,size:1.35,moves:['atk','volley','blink'],look:{armor:0x5a6b34,tunic:0x2f4a20,cape:0x1f3a18,crest:0x8fbf3a}}},
 {icon:'⛰️',name:'کوه‌های زاگرس',en:"Zagros Mountains",env:E({ground:0x8a8a4a,ground2:0x6a5230,top:0x2457a8,hor:0xcfe0ee,sun:[2.3,2.0,1.5],fog:0xaebfd0,near:35,far:150,tree:'leaf',trees:28,rocks:110,rock:0x8a7d6c,blades:220,mount:0x7d6f60}),
  waves:[['legion','pilum','pilum','pilum'],['centurion','centurion','legion','legion']],
  boss:{name:'سنگ‌انداز کوهستان',en:"Mountain Stone Thrower",hp:600,size:1.65,moves:['atk','rocks','slam'],look:{armor:0x7a6a58,tunic:0x5a4030,cape:0x4a3a2a,crest:0xb0a090}}},
 {icon:'❄️',name:'برف البرز',en:"Alborz Snow",env:E({ground:0xe6edf5,ground2:0x9fb2c8,snow:.9,top:0x4a6a96,hor:0xdde6f0,sun:[1.45,1.5,1.65],amb:[.30,.38,.55],fog:0xc6d4e4,near:22,far:95,tree:'pine',trees:35,rocks:60,rock:0x8792a0,blades:30,mount:0x6f7f95,cap:true,weather:'snow'}),
  waves:[['legion','legion','legion','pilum','pilum'],['centurion','centurion','pilum','pilum']],
  boss:{name:'سردار یخ‌زده',en:"Frozen General",hp:680,size:1.55,moves:['atk','ring','slam'],look:{armor:0xaed4f2,tunic:0x2a5a8a,cape:0x7ec8f0,crest:0xffffff}}},
 {icon:'🌪️',name:'کویر لوت',en:"Lut Desert",env:E({ground:0xc4753a,ground2:0x7a3a1c,top:0x9a6a3a,hor:0xe9a860,sun:[2.5,1.7,.9],fog:0xd0955a,near:14,far:70,rocks:90,rock:0xa0603a,blades:10,weather:'sand'}),
  waves:[['legion','legion','legion','legion','pilum'],['centurion','centurion','centurion']],
  boss:{name:'گلادیاتور کویر',en:"Desert Gladiator",hp:760,size:1.6,moves:['atk','charge3','slam'],look:{armor:0x8a5a2a,tunic:0xb06020,cape:0xd97a20,crest:0x222222}}},
 {icon:'🌧️',name:'باران گیلان',en:"Gilan Rain",env:E({ground:0x3f6e38,ground2:0x2c2a18,top:0x39485a,hor:0x93a4ae,sun:[.9,1.0,1.1],amb:[.35,.42,.52],fog:0x7f929c,near:16,far:70,tree:'leaf',trees:55,rocks:30,rock:0x5a6460,grass:0x5f9a40,blades:380,weather:'rain',water:true}),
  waves:[['legion','legion','legion','legion','pilum','pilum'],['centurion','centurion','legion','pilum','pilum']],
  boss:{name:'دیوار سپر',en:"Shield Wall",hp:720,size:1.6,guard:true,moves:['atk','charge','ring'],look:{armor:0x3a4a5a,tunic:0x1a2a4a,cape:0x223a6a,crest:0x4aa0ff}}},
 {icon:'🌲❄️',name:'جنگل برفی اردبیل',en:"Ardabil Snow Forest",env:E({ground:0xd5e0e8,ground2:0x6f8a70,snow:.65,top:0x2f4a70,hor:0xb8c8d8,sun:[1.5,1.4,1.4],amb:[.28,.36,.52],fog:0x9fb2c4,near:18,far:80,tree:'pine',trees:100,rocks:40,rock:0x77828c,blades:120,mount:0x5f7088,cap:true,weather:'snow'}),
  waves:[['centurion','legion','legion','pilum','pilum','pilum'],['centurion','centurion','centurion','pilum','pilum']],
  boss:{name:'فرمانده‌ی هزار نفر',en:"Commander of a Thousand",hp:860,size:1.55,moves:['atk','summon','volley','charge'],look:{armor:0xd8d8e0,tunic:0x5a1a2a,cape:0x8a1a3a,crest:0xffd23a}}},
 {icon:'🌙',name:'شب کاشان',en:"Kashan Night",env:E({ground:0x8a6a48,ground2:0x3a2a22,top:0x050a22,hor:0x2a3a6a,sun:[.85,1.05,1.7],amb:[.16,.22,.45],fog:0x1c2648,near:20,far:80,columns:12,tree:'palm',trees:14,rocks:45,rock:0x5a5262,stars:1,weather:'firefly'}),
  waves:[['legion','legion','legion','centurion','pilum','pilum'],['centurion','centurion','centurion','legion','legion']],
  boss:{name:'سایه‌ی سزار',en:"Caesar's Shadow",hp:900,size:1.5,moves:['atk','blink','volley','ring'],look:{armor:0x2a2440,tunic:0x120c24,cape:0x3a1a6a,crest:0xb06aff}}},
 {icon:'🌋',name:'دامنه‌ی دماوند',en:"Damavand Slopes",env:E({ground:0x5a4640,ground2:0x241814,top:0x2a1428,hor:0xc0503a,sun:[2.0,1.0,.65],amb:[.30,.22,.34],fog:0x6a3030,near:22,far:100,rocks:130,rock:0x3f3432,blades:20,mount:0x4a3438,cap:true,weather:'ember'}),
  waves:[['centurion','centurion','pilum','pilum','pilum','legion'],['centurion','centurion','centurion','centurion','pilum']],
  boss:{name:'آتش‌افروز',en:"Fire Starter",hp:1050,size:1.75,moves:['atk','fire','rocks','charge'],look:{armor:0x8a2a10,tunic:0x2a0c08,cape:0xff5a1a,crest:0xffa21a}}},
 {icon:'🏛️',name:'تخت جمشید',en:"Persepolis",env:E({ground:0xcdb98c,ground2:0x8a7450,top:0x2a4a90,hor:0xf6b060,sun:[2.3,1.7,1.05],fog:0xe0a870,near:35,far:150,columns:14,camp:true,rocks:30,blades:20,mount:0x9a7458}),
  waves:[['centurion','centurion','legion','legion','pilum','pilum'],['centurion','centurion','centurion','centurion','pilum','pilum']],
  boss:{name:'کراسوس',en:"Crassus",hp:1500,size:1.8,moves:['atk','charge3','slam','volley','ring','rocks','summon'],look:{armor:0xe0b33c,tunic:0x4a1466,cape:0x7a1030,crest:0x9b2c8a}}},
];
/* قدرتی که با ورود به هر مرحله به سورنا می‌رسد */
const POWERS=[['⚔️','شمشیر و کمان',"Sword and bow"],['🏹🏹🏹','کمان سه‌تیر',"Triple-arrow bow"],['🛡️','زره پولادین',"Steel armor"],['🔥⚔️','شمشیر آتشین',"Flaming sword"],['💨💨','چابکی باد',"Swiftness of the wind"],['💥🏹','تیر انفجاری',"Exploding arrow"],['🗡️✨','شمشیر بلند زرین',"Golden longsword"],['🌪️🌪️','گردباد بزرگ',"Great whirlwind"],['🐂🔨','گرز گاوسر',"Ox-head mace"],['☀️⚔️','تیغ خورشید',"Sun blade"]];
const perks=n=>({dmg:1+n*.14,maxhp:150+n*18,arrows:n>=1?3:1,armor:n>=2?.52:.65,fire:n>=3,speed:n>=4?8.4:7,boom:n>=5,reach:n>=6?.7:0,spin:n>=7?6:4.2,mace:n===8,light:n>=9});

/* ---------- محیط ---------- */
const rgb=c=>hex(c);
function freeMesh(m){if(m){gl.deleteVertexArray(m.vao);gl.deleteBuffer(m.buf)}}
function buildEnv(n){
  const env=STAGES[n].env;solids.length=0;seed=31+n*97;freeMesh(world);
  world=mesh(()=>{
    const hill=(x,z)=>{const d=Math.hypot(x,z);return d<ARENA+4?0:Math.min(1,(d-ARENA-4)/25)*(3+Math.sin(x*.07+n)*3+Math.cos(z*.09+x*.03+n*2)*3)};
    const S=4;for(let x=-120;x<120;x+=S)for(let z=-120;z<120;z+=S){const P=(a,b)=>[a,hill(a,b),b],nr=(a,b)=>norm([hill(a-2,b)-hill(a+2,b),4,hill(a,b-2)-hill(a,b+2)]);
      for(const[a,b]of[[x,z],[x,z+S],[x+S,z+S],[x,z],[x+S,z+S],[x+S,z]])vert(P(a,b),nr(a,b),rgb(env.ground),-1)}
    const column=(x,z,h)=>{box(x,.25,z,1.8,.5,1.8,0xbfa57e);cyl([x,.5,z],[x,h,z],.62,.52,14,0xd8c19a);if(h>4)box(x,h+.2,z,1.6,.4,1.6,0xbfa57e);solids.push([x,z,.9])};
    for(let i=0;i<env.columns;i++){const a=i/env.columns*6.283+.3;column(Math.cos(a)*24,Math.sin(a)*24,n===9||i%3?5.5+(n===9?2:0):1.6+rnd()*2)}
    for(let i=0;i<env.rocks;i++){const a=rnd()*6.283,r=ARENA+1+rnd()*40,x=Math.cos(a)*r,z=Math.sin(a)*r,s=.5+rnd()*2;ball(x,hill(x,z)+s*.2,z,s,s*.65,s*.9,env.rock,0,.22,10)}
    for(let i=0;i<120;i++){const a=rnd()*6.283,r=rnd()*ARENA;ball(Math.cos(a)*r,.02,Math.sin(a)*r,.06+rnd()*.14,.05+rnd()*.07,.06+rnd()*.12,env.rock,0,.2,6)}
    for(let i=0;i<env.blades;i++){const a=rnd()*6.283,r=Math.sqrt(rnd())*(ARENA+8),x=Math.cos(a)*r,z=Math.sin(a)*r,y=hill(x,z);for(let k=0;k<5;k++){const b=rnd()*6.28,dx=x+(rnd()-.5)*.6,dz=z+(rnd()-.5)*.6;tri([dx-.05,y,dz],[dx+.05,y,dz],[dx+Math.cos(b)*.3,y+.25+rnd()*.35,dz+Math.sin(b)*.3],rgb(env.grass))}}
    for(let i=0;i<env.trees;i++){const a=rnd()*6.283,r=ARENA+1.5+rnd()*rnd()*45,x=Math.cos(a)*r,z=Math.sin(a)*r,y=hill(x,z),s=.8+rnd()*.7;
      if(env.tree==='pine'){cyl([x,y,z],[x,y+1.6*s,z],.3*s,.2*s,7,0x5a3f28);for(let k=0;k<3;k++){const b=y+(1.2+k*1.3)*s;cyl([x,b,z],[x,b+2.1*s,z],(1.9-k*.45)*s,0,9,0x2c5a3a);if(env.snow)cyl([x,b+1.1*s,z],[x,b+2.15*s,z],(.98-k*.23)*s,0,9,0xeaf2f8)}}
      else if(env.tree==='leaf'){cyl([x,y,z],[x,y+2.6*s,z],.36*s,.2*s,8,0x5c4128);const c=[0x2f6e2a,0x458a30,0x5f9a34,0x2a5c32][rnd()*4|0];ball(x,y+3.7*s,z,1.8*s,1.6*s,1.8*s,c,0,.22,11);ball(x+s,y+3.1*s,z+.4*s,1.1*s,1*s,1.1*s,c,0,.25,9);ball(x-.9*s,y+3.3*s,z-.5*s,1.1*s,1*s,1.1*s,c,0,.25,9)}
      else{let p=[x,y,z];for(let k=1;k<=6;k++){const q=[x+k*k*.04,y+k*s,z];cyl(p,q,.34-k*.025,.3-k*.025,8,k%2?0x8c6d4f:0x74553a);p=q}
        for(let k=0;k<9;k++){const b=k*.7,dx=Math.cos(b),dz=Math.sin(b),m=[p[0]+dx*2,p[1]+.6,p[2]+dz*2],e=[p[0]+dx*4,p[1]-1,p[2]+dz*4];for(const t of[1,-1]){const q=[m[0]-dz*.7*t,m[1]-.4,m[2]+dx*.7*t];tri(p,q,m,rgb(0x5d7f2c));tri(m,q,e,rgb(0x6f9234))}}}}
    if(env.mount)for(let i=0;i<16;i++){const a=i/16*6.283+rnd()*.2,r=95+rnd()*20,x=Math.cos(a)*r,z=Math.sin(a)*r,h=22+rnd()*26,w=22+rnd()*12;cyl([x,0,z],[x,h,z],w,0,9,env.mount);if(env.cap)cyl([x,h*.62,z],[x,h*1.005,z],w*.385,0,9,0xf2f6fa)}
    if(env.water)for(const[x,z,r]of[[-14,9,4],[12,-12,5],[17,14,3]])cyl([x,-.05,z],[x,.03,z],r,r,24,0x5f7f8c,.15);
    if(env.camp){for(const x of[-18,-10,10,18]){const z=-37,y=hill(x,z),c=rgb(0xd9cdb0),r=rgb(0x9b2c1f);quad([x-3,y,z+3],[x,y+3.2,z+3],[x,y+3.2,z-3],[x-3,y,z-3],c);quad([x,y+3.2,z+3],[x+3,y,z+3],[x+3,y,z-3],[x,y+3.2,z-3],c);tri([x-3,y,z+3],[x+3,y,z+3],[x,y+3.2,z+3],r)}}
    const flag=(x,z,c,top)=>{const y=hill(x,z);cyl([x,y,z],[x,y+6,z],.12,.1,8,0x5a3a1e);box(x,y+4.7,z+.05,1.6,2,.08,c,.12);box(x,y+5.75,z,2,.15,.15,0xd4a437);ball(x,y+6.3,z,.3,.3,.3,top,.3)};
    for(const x of[-6,6]){flag(x,-31,0xa52a1f,0xd4a437);flag(x,31,0x1f4e8c,0xffd36b)}
  });
}
function buildBoss(n){
  const d=STAGES[n].boss.look,old=M.boss;if(old)Object.values(old).flat().forEach(freeMesh);freeMesh(M.helm);
  Object.assign(LOOK.boss,{armor:d.armor,tunic:d.tunic,cape:d.cape});buildChar('boss');
  M.helm=mesh(()=>{ball(0,.31,-.02,.245,.21,.255,d.armor);cyl([0,.29,0],[0,.33,0],.262,.262,18,0xc4a04a);for(const x of[-.2,.2])box(x,.14,.07,.05,.22,.12,d.armor);box(0,.2,-.22,.3,.12,.08,d.armor);for(let i=-4;i<=4;i++)box(0,.57-i*i*.008,i*.055-.03,.08,.19,.058,d.crest)});
  STATS.boss.hp=STAGES[n].boss.hp;STATS.boss.size=STAGES[n].boss.size;STATS.boss.dmg=13+n*.6;
}

/* ---------- آب‌وهوا ---------- */
const WEATHER={snow:{n:170,part:'flake',vy:-2.2,vx:.6},rain:{n:220,part:'drop',vy:-18,vx:1.5},sand:{n:130,part:'grain',vy:-.3,vx:13},leaf:{n:40,part:'leafp',vy:-1,vx:1},ember:{n:90,part:'emberp',vy:1.6,vx:.8},firefly:{n:50,part:'fly',vy:0,vx:.3}};
let motes=[];
function initWeather(kind){const w=WEATHER[kind];motes=w?Array.from({length:w.n},()=>({x:Math.random()*40-20,y:Math.random()*12,z:Math.random()*40-20,p:Math.random()*6.28})):[]}
function weather(list,dt){
  const w=WEATHER[curEnv.weather];if(!w)return;const wrap=(v,c)=>((v-c+20)%40+40)%40-20+c;
  for(const m of motes){m.x=wrap(m.x+(w.vx+Math.sin(time*1.5+m.p)*.6)*dt,hero.x);m.z=wrap(m.z+Math.cos(time+m.p)*.5*dt,hero.z);m.y+=(w.vy+(w.vy===0?Math.sin(time*2+m.p)*.6:0))*dt;if(m.y<0)m.y+=12;if(m.y>12)m.y-=12;
    list.push([M[w.part],Tr(m.x,w.vy===0?.5+m.y*.25:m.y,m.z),0])}
}

/* ---------- خطرهای روی زمین ---------- */
let hazards=[];
const hazard=(x,z,r,delay,dmg,o={})=>hazards.push({x,z,r,delay,dmg,t:0,dur:.25,...o});
function updateHazards(dt){
  for(const h of hazards){h.t+=dt;const d=Math.hypot(hero.x-h.x,hero.z-h.z);
    if(h.kind==='ring'){const R=h.t*11;if(!h.hit&&Math.abs(d-R)<.8&&hero.inv<=0){h.hit=true;hurtHero(h.dmg,h)}if(Math.random()<.8){const a=Math.random()*6.28;burst(h.x+Math.cos(a)*R,.2,h.z+Math.sin(a)*R,1,'dust',2)}if(R>16)h.gone=true;continue}
    if(h.t>=h.delay){
      if(h.kind==='fire'){if(d<h.r&&hero.inv<=0)hurtHero(h.dmg,h);if(Math.random()<.5)burst(h.x+(Math.random()-.5)*h.r,.3,h.z+(Math.random()-.5)*h.r,1,'emberp',3)}
      else if(!h.hit){h.hit=true;burst(h.x,.3,h.z,16,'dust',7);SFX.boom();shake=Math.max(shake,.25);if(d<h.r)hurtHero(h.dmg,h)}
      if(h.t>h.delay+h.dur)h.gone=true}}
  hazards=hazards.filter(h=>!h.gone);
}
function drawHazards(glow,solid){
  for(const h of hazards){
    if(h.kind==='ring'){const R=h.t*11;glow.push([M.warn,flat(h.x,.12,h.z,R+.5),0]);continue}
    if(h.t<h.delay){glow.push([M.warn,flat(h.x,.09,h.z,h.r),0]);glow.push([M.warn,flat(h.x,.1,h.z,h.r*h.t/h.delay),0]);if(h.kind!=='fire')solid.push([M.boulder,Tr(h.x,1+(h.delay-h.t)*13,h.z,h.r*.45),0])}
    else if(h.kind==='fire'){glow.push([M.fireDisc,flat(h.x,.06,h.z,h.r),0]);for(let i=0;i<5;i++){const a=i*1.26+h.x,k=.5+Math.abs(Math.sin(time*9+i*2))*.7;glow.push([M.flame,chain(Tr(h.x+Math.cos(a)*h.r*.55,0,h.z+Math.sin(a)*h.r*.55),new Float32Array([1,0,0,0,0,k,0,0,0,0,1,0,0,0,0,1])),0])}}
    else solid.push([M.boulder,Tr(h.x,.4,h.z,h.r*.45),0])}
}

/* ---------- رفتار باس‌ها ---------- */
function updateBoss(f,dt,d,to,go,turn){
  const def=STAGES[stage].boss,h=hero,dmg=STATS.boss.dmg,rage=f.hp<f.max*.5;f.rage=rage;
  const done=cd=>{set(f,'idle');f.cd=rage?cd*.65:cd};
  if(f.state==='idle'){turn(4);
    if(f.cd<=0&&h.state!=='dead'){
      let opts=def.moves.filter(m=>m==='atk'?d<STATS.boss.reach:m==='slam'?d<8:m==='summon'?foes.filter(o=>o.state!=='dead').length<4:true);
      if(d<STATS.boss.reach&&Math.random()<.45)opts=['atk'];
      const m=opts[Math.random()*opts.length|0];
      if(m){set(f,m==='charge3'?'charge':m);f.face=to;f.n=m==='charge3'?3:1;if(m!=='atk')(m==='summon'?SFX.horn():SFX.roar(1.1-stage*.03))}}
    else if(d>2.6)go(to,STATS.boss.speed*(rage?1.3:1))}
  else if(f.state==='charge'){const w=f.n>1?.6:.85;
    if(f.t<w*.6)f.face=to;
    if(f.t>w){go(f.face,19);if(!f.hit&&d<2.6){f.hit=true;hurtHero(dmg*1.2,f)}if(Math.random()<.5)burst(f.x,.2,f.z,2,'dust',3)}
    if(f.t>w+.8||Math.hypot(f.x,f.z)>ARENA-.6){if(--f.n>0){set(f,'charge');f.face=to}else done(1.8)}}
  else if(f.state==='slam'){if(!f.hit&&f.t>1.1){f.hit=true;shake=.6;SFX.boom();burst(f.x,.2,f.z,50,'dust',12);if(d<7)hurtHero(dmg*1.2,f)}if(f.t>1.9)done(1.6)}
  else if(f.state==='volley'){if(f.t<.6)turn(8);if(!f.hit&&f.t>.9){f.hit=true;const k=stage>6?4:3;for(let i=-k;i<=k;i+=1)shots.push({x:f.x,z:f.z,y:1.6,a:f.face+i*.17,sp:15,t:0,dmg:dmg*.8});SFX.swish(2);SFX.bow()}if(f.t>1.5)done(1.6)}
  else if(f.state==='rocks'){if(!f.hit&&f.t>.6){f.hit=true;hazard(h.x,h.z,2.4,1.2,dmg*1.1);for(let i=0;i<(rage?7:4);i++)hazard(h.x+(Math.random()-.5)*14,h.z+(Math.random()-.5)*14,1.8,1.4+i*.15,dmg)}if(f.t>1.4)done(2)}
  else if(f.state==='ring'){if(!f.hit&&f.t>1){f.hit=true;shake=.4;SFX.boom();hazards.push({kind:'ring',x:f.x,z:f.z,t:0,dmg,r:0,delay:0});if(rage)hazards.push({kind:'ring',x:f.x,z:f.z,t:-.55,dmg,r:0,delay:0})}if(f.t>1.7)done(2)}
  else if(f.state==='fire'){if(!f.hit&&f.t>.6){f.hit=true;for(let i=0;i<(rage?6:4);i++){const k=i/(rage?5:3);EV.crackle(panOf(f));hazard(f.x+(h.x-f.x)*k+(i?(Math.random()-.5)*5:0),f.z+(h.z-f.z)*k+(i?(Math.random()-.5)*5:0),2,1,dmg*.55,{kind:'fire',dur:4.5})}}if(f.t>1.4)done(2.2)}
  else if(f.state==='blink'){if(!f.hit&&f.t>.5){f.hit=true;burst(f.x,1,f.z,20,'bit',6);f.x=h.x-Math.sin(h.face)*2.6;f.z=h.z-Math.cos(h.face)*2.6;keepIn(f);burst(f.x,1,f.z,20,'bit',6);tone(700,.3,'sine',.2,200)}if(f.t>.6){set(f,'atk');f.face=Math.atan2(h.x-f.x,h.z-f.z)}}
  else if(f.state==='summon'){if(!f.hit&&f.t>.8){f.hit=true;for(const a of[-1,0,1])spawn(a?(stage>5?'centurion':'legion'):'pilum',f.x+a*4,f.z-3)}if(f.t>1.4)done(2.5)}
}

/* ---------- صحنه‌ی پایانی ---------- */
let ending=null,helmFly=null;
function startEnding(boss){
  mode='ending';ending={t:0,boss,part:0};keys={};joy=[0,0];$('hud').hidden=true;hazards=[];shots=[];drops=[];
  foes=[boss];boss.state='hurt';boss.t=0;boss.hp=0;
  const a=Math.atan2(boss.x-hero.x,boss.z-hero.z)||0;hero.x=boss.x-Math.sin(a)*2.4;hero.z=boss.z-Math.cos(a)*2.4;hero.face=a;boss.face=a+Math.PI;set(hero,'idle');hero.pose={};
}
function updateEnding(dt){
  const e=ending,h=hero,b=e.boss;e.t+=dt;
  b.flash=h.flash=0;
  if(e.part===0){ // ضربه‌ی آخر با حرکت آهسته
    const slow=e.t>1&&e.t<2.4?.35:1;h.t+=dt*slow;b.t+=dt*slow;
    if(e.t>1&&h.state!=='atk'){h.combo=2;set(h,'atk');SFX.swish(2);voice(160,260,.9,.28)}
    if(h.state==='atk'&&!h.hit&&h.t>=.3){h.hit=true;set(b,'dead');shake=.6;burst(b.x,2.6,b.z,30);SFX.hit(0);SFX.clang(0);SFX.boom();SFX.die(0,.65);helmFly={x:b.x,y:2.8,z:b.z,vx:Math.cos(h.face)*5,vy:7,vz:-Math.sin(h.face)*5,r:0};b.noHelm=true}
    if(helmFly){helmFly.vy-=12*dt*slow;helmFly.x+=helmFly.vx*dt*slow;helmFly.z+=helmFly.vz*dt*slow;helmFly.y=Math.max(.15,helmFly.y+helmFly.vy*dt*slow);if(helmFly.y>.15)helmFly.r+=8*dt*slow}
    $('fade').style.opacity=clamp((e.t-5)/1,0,1);
    if(e.t>6.2)toPalace();
  }else{
    $('fade').style.opacity=clamp(1-(e.t-6.2)/1.2,0,1);h.t+=dt;b.t=Math.max(b.t,1);
    danceMusic(dt);
    if(Math.random()<dt*14)fx.push({part:['petalR','petalG','bit'][Math.random()*3|0],x:(Math.random()-.5)*14,y:8,z:(Math.random()-.5)*8+2,vx:(Math.random()-.5),vy:-1.5,vz:0,life:5,g:0});
    if(e.t>16&&!e.done){e.done=true;screen('👑 ⭐⭐⭐','پیروزی ایران|Victory of Iran','🏠',()=>{ending=null;$('fade').style.opacity=0;showMenu()});mini('⚔️','بازی جدید|New game',()=>{$('fade').style.opacity=0;newGame()});mode='ending';$('screen').classList.add('low')}
  }
}
function toPalace(){
  ending.part=1;helmFly=null;fx=[];freeMesh(world);solids.length=0;world=mesh(buildPalace);
  curEnv=E({ground:0xcdb98c,ground2:0x8a7450,top:0x2450a0,hor:0xffc070,sun:[1.7,1.3,.85],sunDir:[.4,.6,.7],fog:0xe8b078,near:45,far:170});motes=[];
  const b=ending.boss;b.x=1.5;b.z=3.3;b.flash=0;hero.flash=0;b.face=Math.PI/2;b.state='dead';b.t=2;b.pose={};b.noHelm=true;
  foes=[b];for(const[x,z,a]of[[-2.6,4.6,.4],[3.2,5.2,-2.2],[-1,6.4,2.6]]){foes.push({kind:'legion',x,z,face:a,hp:0,max:1,state:'dead',t:1.2,pose:{},flash:0,size:1,walk:0,move:0})}
  setAmbient('palace');cheer();hero.x=0;hero.z=1.7;hero.face=0;set(hero,'dance');hero.pose={};hero.state='dance';
  helmFly={x:2.6,y:.18,z:5,vx:0,vy:0,vz:0,r:1.9};
}
function buildPalace(){
  const stone=0xd8c8a0,dark=0xb9a67c,gold=0xe0b33c;
  for(let x=-90;x<90;x+=6)for(let z=-90;z<60;z+=6)for(const[a,b]of[[0,0],[0,6],[6,6],[0,0],[6,6],[6,0]])vert([x+a,0,z+b],[0,1,0],hex(0xc9b080),-1);
  for(let i=0;i<5;i++)box(0,.2+i*.4,-7-i*.9,26,.4,1.2,i%2?dark:stone);
  box(0,1,-24,40,2,26,stone);
  for(const x of[-17,-12,-7,7,12,17])for(const z of[-13,-22]){box(x,2.3,z,1.8,.6,1.8,dark);cyl([x,2.6,z],[x,11,z],.62,.48,16,stone);box(x,11.3,z,1.2,.6,1.2,dark);
    for(const s of[-1,1]){ball(x+s*.9,11.9,z,.6,.5,.45,dark);ball(x+s*1.35,12.35,z,.33,.38,.33,dark);cyl([x+s*1.35,12.6,z],[x+s*1.75,13.2,z],.12,0,6,gold,.2)}
    box(x,12.6,z,1,.5,1.6,0x8a3a22)}
  box(0,7,-34,44,10,2,dark);for(let x=-21;x<=21;x+=2.4)box(x,12.6,-34,1.3,1.2,2,stone);box(0,9.5,-32.9,44,.5,.2,gold,.25);
  for(let x=-18;x<=18;x+=3)box(x,6,-32.9,1.4,4,.2,x%6?0x2a5a8a:0x8a3a22,.15);
  /* مقبره‌ی کوروش: شش پله و اتاقک با بام شیروانی */
  const tz=-18;let y=2;for(let i=0;i<6;i++){const w=10-i*1.1,h=i<3?.75:.55;box(0,y+h/2,tz,w,h,w*.8,i%2?0xcdb98c:0xe6d6ae);y+=h}
  box(0,y+1.1,tz,3.6,2.2,2.8,0xe6d6ae);box(0,y+.8,tz+1.42,.8,1.6,.1,0x3a2a18);box(0,y+2.3,tz,3.9,.22,3.1,dark);
  const a=hex(0xd8c8a0),t=y+2.4,p=(x,yy,z)=>[x,t+yy,tz+z];
  quad(p(-1.95,0,1.55),p(1.95,0,1.55),p(1.95,1,0),p(-1.95,1,0),a);quad(p(-1.95,1,0),p(1.95,1,0),p(1.95,0,-1.55),p(-1.95,0,-1.55),a);tri(p(-1.95,0,-1.55),p(-1.95,0,1.55),p(-1.95,1,0),a);tri(p(1.95,0,1.55),p(1.95,0,-1.55),p(1.95,1,0),a);
  for(const x of[-10,10]){box(x,1,-5,2,2,2,dark);box(x,2.6,-5,1.4,1.2,2.2,stone);ball(x,3.7,-4.2,.7,.75,.65,stone);for(const s of[-1,1])cyl([x+s*.45,4.1,-4.2],[x+s*.9,4.9,-4.2],.14,0,7,gold,.2)}
  for(const x of[-13,13]){cyl([x,0,0],[x,8,0],.14,.1,8,0x5a3a1e);box(x,6.4,.05,2,2.6,.08,0x1f4e8c,.15);ball(x,6.4,.15,.55,.55,.1,gold,.5);ball(x,8.3,0,.35,.35,.35,gold,.4)}
  for(let i=0;i<14;i++){const s=i<7?-1:1,x=s*(24+rnd()*12),z=8-rnd()*40;cyl([x,0,z],[x,2,z],.35,.25,7,0x5c4128);for(let k=0;k<3;k++)cyl([x,1.4+k*1.6,z],[x,4.4+k*1.6,z],1.5-k*.35,0,9,0x2f5e34)}
  for(let i=0;i<14;i++){const x=(i-6.5)*16+rnd()*5,h=20+rnd()*22;cyl([x,0,-105-rnd()*15],[x,h,-112],30,6,9,0x6f6a78);cyl([x,h*.8,-112+1],[x,h*1.01,-112+1],11,5.9,9,0xf2f4f8)}
}
/* آهنگ شاد شش‌ضربی با دف و سُرنا */
let danceT=0,step=0;
const TUNE=[587,659,698,659,587,523,587,0,698,784,880,784,698,659,587,0,880,880,784,698,784,659,698,587,523,587,659,587,523,440,587,0];
function danceMusic(dt){danceT-=dt;if(danceT>0)return;danceT+=.19;if(danceT<0)danceT=.19;const k=step%6;
  if(k===0||k===3){tone(85,.25,'sine',.55,48,{rev:.25});noise(250,.1,.2,{type:'lowpass'})}if(k===2||k===4||k===5){noise(2600,.07,.14,{q:2});noise(6000,.12,.04,{type:'highpass'})}if(step%96===95)cheer();
  const f=TUNE[step%TUNE.length];if(f){const o={attack:.02,rev:.35};tone(f,.22,'sawtooth',.055,f,o);tone(f*1.006,.22,'square',.022,f,o);tone(f/2,.22,'triangle',.045,f/2,o)}step++}
