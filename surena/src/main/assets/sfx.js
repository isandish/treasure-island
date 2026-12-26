"use strict";
/* همه‌ی صداها همین‌جا ساخته می‌شوند (بدون فایل صوتی): محیط، قدم‌ها، ضربه‌ها، فریادها */
let AC,master,verb,nbuf,brown,soundOn=true;
function audio(){
  if(AC){AC.resume();return}
  try{
    AC=new (window.AudioContext||window.webkitAudioContext)();
    const comp=AC.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=5;comp.connect(AC.destination);
    master=AC.createGain();master.gain.value=.9;master.connect(comp);
    const rate=AC.sampleRate,mk=(sec,f)=>{const b=AC.createBuffer(1,rate*sec,rate),d=b.getChannelData(0);f(d);return b};
    nbuf=mk(2,d=>{for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1});
    brown=mk(4,d=>{let l=0;for(let i=0;i<d.length;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.5}});
    const imp=AC.createBuffer(2,rate*1.6,rate);for(let c=0;c<2;c++){const d=imp.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3.2)}
    verb=AC.createConvolver();verb.buffer=imp;const wet=AC.createGain();wet.gain.value=.22;verb.connect(wet).connect(master);
  }catch(e){AC=null}
}
function route(node,pan=0,rev=0){
  let n=node;if(pan&&AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,pan));n.connect(p);n=p}
  n.connect(master);if(rev){const s=AC.createGain();s.gain.value=rev;n.connect(s).connect(verb)}
}
function env(vol,dur,at=0,attack=.004){const g=AC.createGain(),t=AC.currentTime+at;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+attack);g.gain.exponentialRampToValueAtTime(.0001,t+dur);return g}
function tone(f,dur,type='sine',vol=.2,to=f,o={}){
  if(!AC||!soundOn)return;const s=AC.createOscillator(),t=AC.currentTime+(o.at||0),g=env(vol,dur,o.at,o.attack);s.type=type;s.frequency.setValueAtTime(f,t);s.frequency.exponentialRampToValueAtTime(to,t+dur);
  s.connect(g);route(g,o.pan,o.rev);s.start(t);s.stop(t+dur+.05)}
function noise(freq,dur,vol,o={}){
  if(!AC||!soundOn)return;const s=AC.createBufferSource(),f=AC.createBiquadFilter(),t=AC.currentTime+(o.at||0),g=env(vol,dur,o.at,o.attack);s.buffer=nbuf;f.type=o.type||'bandpass';f.Q.value=o.q||1;
  f.frequency.setValueAtTime(freq,t);if(o.to)f.frequency.exponentialRampToValueAtTime(o.to,t+dur);s.connect(f).connect(g);route(g,o.pan,o.rev);s.start(t,Math.random()*1.5);s.stop(t+dur+.05)}
/* صدای حنجره: موج دندانه‌ای از دو فیلتر دهان می‌گذرد */
function voice(f0,f1,dur,vol,o={}){
  if(!AC||!soundOn)return;const t=AC.currentTime+(o.at||0),s=AC.createOscillator(),g=env(vol,dur,o.at,.03);s.type='sawtooth';s.frequency.setValueAtTime(f0,t);s.frequency.exponentialRampToValueAtTime(f1,t+dur);
  const v=AC.createOscillator(),vg=AC.createGain();v.frequency.value=6+Math.random()*3;vg.gain.value=f0*.03;v.connect(vg).connect(s.frequency);
  for(const[fr,q,k]of[[o.a||650,7,1],[o.b||1100,9,.6],[2600,10,.2]]){const b=AC.createBiquadFilter(),kg=AC.createGain();b.type='bandpass';b.frequency.value=fr;b.Q.value=q;kg.gain.value=k*3;s.connect(b).connect(kg).connect(g)}
  route(g,o.pan,o.rev??.3);s.start(t);v.start(t);s.stop(t+dur+.05);v.stop(t+dur+.05);noise(1400,dur*.7,vol*.25,{pan:o.pan,at:o.at})}
const R=(a,b)=>a+Math.random()*(b-a);
const SFX={
  swish:(k=0)=>noise(700,.22+k*.05,.3+k*.08,{to:3800-k*700,q:2.5,attack:.07}),
  clang:p=>{for(const[f,v]of[[1180,.11],[2630,.08],[3920,.05],[5300,.03]])tone(f*R(.94,1.06),R(.25,.5),'sine',v,f*.99,{pan:p,rev:.5});noise(4500,.05,.3,{pan:p})},
  hit:p=>{tone(R(130,170),.13,'sine',.45,45,{pan:p});noise(R(500,900),.1,.4,{pan:p,type:'lowpass'});noise(3200,.06,.14,{pan:p,q:3})},
  grunt:(p,deep=1)=>voice(R(150,190)*deep,R(95,120)*deep,R(.16,.24),.16,{pan:p,a:R(500,750)}),
  die:(p,deep=1)=>{voice(R(210,260)*deep,R(80,100)*deep,R(.55,.8),.2,{pan:p,a:R(650,850),b:1250});noise(300,.3,.35,{at:.55,pan:p,type:'lowpass'});for(let i=0;i<4;i++)tone(R(1500,3600),.12,'triangle',.035,900,{at:.55+i*.05,pan:p,rev:.3})},
  roar:(deep=1)=>{deep=deep||1;voice(130*deep,78*deep,1.3,.34,{a:560,b:900,rev:.7});noise(250,1.2,.25,{type:'lowpass'})},
  bow:()=>{tone(190,.18,'triangle',.3,90);tone(420,.1,'sawtooth',.05,200);noise(1800,.3,.16,{to:5000,q:3,at:.02,attack:.05})},
  thunk:p=>{tone(210,.08,'square',.12,80,{pan:p});noise(1100,.05,.3,{pan:p})},
  roll:()=>{noise(380,.32,.3,{to:900,type:'lowpass',attack:.08});noise(2500,.2,.05,{at:.1})},
  boom:()=>{tone(75,.9,'sine',.6,28,{rev:.4});noise(350,.8,.5,{type:'lowpass',to:90,rev:.4})},
  horn:()=>{for(const[f,a]of[[147,0],[196,.55]])for(const d of[1,1.006])tone(f*d,.75,'sawtooth',.07,f*d*1.01,{at:a,attack:.12,rev:.9})},
  coin:()=>{tone(660,.25,'sine',.16,660,{rev:.4});tone(990,.35,'sine',.14,990,{at:.09,rev:.4})},
  step:(surf,vol=1,pan=0,armor=false)=>{const[f,d,v,t]={sand:[900,.11,.1,'bandpass'],snow:[2600,.13,.12,'bandpass'],grass:[1500,.09,.07,'highpass'],wet:[700,.14,.13,'bandpass'],stone:[1900,.05,.11,'bandpass'],ash:[500,.1,.14,'lowpass']}[surf];
    noise(f*R(.8,1.25),d,v*vol*R(.8,1.2),{type:t,pan,q:surf==='snow'?2.5:.8,attack:surf==='snow'?.025:.004});if(surf==='snow')noise(1100,.08,.06*vol,{at:.04,pan});if(surf==='wet')tone(R(280,420),.07,'sine',.04*vol,140,{pan});tone(95,.06,'sine',.07*vol,55,{pan});
    if(armor&&Math.random()<.6)tone(R(2400,4800),.06,'triangle',.018*vol,2000,{pan})},
};

/* ---------- صدای محیط ---------- */
let amb=null;
function loop(buf,type,freq,q,vol){const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=buf;s.loop=true;f.type=type;f.frequency.value=freq;f.Q.value=q;g.gain.value=vol;s.connect(f).connect(g).connect(master);s.start(0,Math.random());return{s,f,g,vol}}
const AMBIENT={ // باد[بسامد،بلندی] و رویدادهای گاه‌به‌گاه
  desert:{wind:[420,.16],ev:['eagle']},forest:{wind:[600,.08],ev:['bird','bird','bird','wood']},mountain:{wind:[500,.2],ev:['eagle','bird']},
  snow:{wind:[750,.24],ev:['gust','gust','crow']},storm:{wind:[650,.34],ev:['gust'],hiss:[3200,.07]},rain:{wind:[350,.1],ev:['thunder','drip','drip','drip'],hiss:[5200,.16]},
  night:{wind:[300,.07],ev:['cricket','cricket','cricket','cricket','owl','wolf']},volcano:{wind:[180,.3],ev:['rumble','crackle','crackle','crackle']},palace:{wind:[400,.07],ev:['bird','bird']}};
const EV={
  bird:p=>{const f=R(2200,3800);for(let i=0,n=R(2,6)|0;i<n;i++)tone(f*R(.9,1.15),.09,'sine',.05,f*R(.75,1.35),{at:i*.12,pan:p,rev:.6,attack:.015})},
  eagle:p=>tone(2300,.9,'sawtooth',.018,1500,{pan:p,rev:1,attack:.08}),
  crow:p=>{for(let i=0;i<3;i++)voice(520,420,.2,.05,{at:i*.3,pan:p,a:1300,b:2100,rev:.8})},
  wood:p=>{for(let i=0;i<7;i++)noise(900,.025,.12,{at:i*.055,pan:p,q:8,rev:.6})},
  gust:p=>noise(400,2.6,.22,{to:1200,q:2,attack:1.2,pan:p}),
  thunder:p=>{noise(1800,.2,.25,{pan:p,type:'highpass'});noise(220,3.2,.75,{at:.15,to:60,type:'lowpass',pan:p*.5,attack:.3,rev:.8})},
  drip:p=>tone(R(900,1700),.08,'sine',.05,R(2000,2600),{pan:p,rev:.7}),
  cricket:p=>{for(let i=0;i<5;i++)tone(4300+p*150,.035,'sine',.022,4300,{at:i*.055,pan:p})},
  owl:p=>{for(const a of[0,.55,.85])tone(390,.35,'sine',.07,350,{at:a,pan:p,rev:.9,attack:.08})},
  wolf:p=>voice(330,520,1.8,.045,{pan:p,a:600,b:950,rev:1}),
  rumble:()=>noise(70,2.8,.55,{type:'lowpass',attack:.9}),
  crackle:p=>{for(let i=0;i<6;i++)noise(R(1500,5000),.02,R(.05,.16),{at:R(0,.6),pan:p,q:5})},
};
let evT=1;
function setAmbient(kind){
  if(!AC||amb?.kind===kind)return;
  if(amb)for(const l of amb.loops){l.g.gain.setTargetAtTime(0,AC.currentTime,.4);l.s.stop(AC.currentTime+2)}
  const a=AMBIENT[kind],loops=[loop(brown,'bandpass',a.wind[0],.7,a.wind[1]*2)];if(a.hiss)loops.push(loop(nbuf,'highpass',a.hiss[0],.5,a.hiss[1]));
  amb={kind,loops,a};evT=1.5;
}
function updateAmbient(dt,time){
  if(!amb||!AC||!soundOn)return;const w=amb.loops[0],k=.7+.3*Math.sin(time*.37)+.2*Math.sin(time*1.13);
  w.g.gain.setTargetAtTime(w.vol*k,AC.currentTime,.3);w.f.frequency.setTargetAtTime(amb.a.wind[0]*(.75+k*.35),AC.currentTime,.4);
  evT-=dt;if(evT<=0){const list=amb.a.ev,n=list[Math.random()*list.length|0];EV[n](R(-.9,.9));evT=n==='thunder'?R(5,9):n==='cricket'||n==='crackle'||n==='drip'?R(.25,.9):R(1.5,5)}
}
function cheer(){for(let i=0;i<14;i++)voice(R(180,330),R(230,420),R(.5,1.3),.035,{at:R(0,1.2),pan:R(-1,1),a:R(700,950),b:R(1200,1600),rev:.9});noise(1500,2.5,.12,{attack:.5,rev:.6})}
