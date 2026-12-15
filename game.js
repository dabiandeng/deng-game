const find = selector => document.querySelector(selector);
const paths = {
  crown:'M3 18 1 6l6 5 5-9 5 9 6-5-2 12Z M4 21h16',
  reset:'M3 11a9 9 0 1 1 2 7M3 4v7h7',
  sound:'M3 9h4l5-5v16l-5-5H3Z M16 8q4 4 0 8 M19 5q7 7 0 14',
  mute:'M3 9h4l5-5v16l-5-5H3Z M16 9l6 6m0-6-6 6',
  gem:'M2 9l4-5h12l4 5-10 12Z M2 9h20M8 9l4-5 4 5-4 12Z',
  up:'M3 13l9-8 9 8M3 20l9-8 9 8',
  hand:'M7 13V4a2 2 0 0 1 4 0v7-4a2 2 0 0 1 4 0v4-2a2 2 0 0 1 4 0v2q3-2 3 2v2q0 7-8 7h-2q-3 0-5-3l-5-6q0-4 5 0Z',
  double:'M3 8l6 4-6 4M21 8l-6 4 6 4M12 2v5M12 17v5',
  corn:'M5 16Q4 4 13 2q12-1 4 13Q12 22 3 21Q2 11 9 10 M6 20q6-11 16-9 M10 5l6 6M15 4l3 3M9 13l8-10',
  cup:'M6 3h12v7a6 6 0 0 1-12 0ZM6 5H2q0 7 5 7M18 5h4q0 7-5 7M12 16v5m-5 0h10',
  play:'M3 3h18v18H3ZM9 8v8l7-4Z',cart:'M2 4h3l3 12h11l3-9H6M10 20h.5M18 20h.5',
  gear:'M9 2h6v3l3 2 3-1 2 5-3 2v2l1 3-4 3-3-2-4 2-4-1-1-4-3-2 1-6 4-1Z M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  sun:'M18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0M12 1v2M12 21v2M1 12h2M21 12h2M4 4l2 2M18 18l2 2M4 20l2-2M18 6l2-2',
  time:'M5 2h14M5 22h14M7 2v5l10 10v5M17 2v5L7 17v5',lock:'M5 10h14v11H5ZM8 10V6a4 4 0 1 1 8 0v4M12 14v3'
};
function icon(name) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
}
document.querySelectorAll('[data-icon]').forEach(node=>node.innerHTML=icon(node.dataset.icon));
const key = 'deng.quest.v1';
let state = fresh();
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (saved && stages[saved.stage] && saved.levels.length===upgrades.length) state=saved;
} catch {}
function save() {
  try { localStorage.setItem(key,JSON.stringify(state)); }
  catch { find('#save').textContent='浏览器不允许存档，请勿关闭页面'; }
}
window.addEventListener('pagehide',save);
setInterval(save,1500);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
function animate(node, frames, duration) {
  if (!reduced) node.animate(frames,{duration,easing:'ease-out'});
}
function sky() {
  const canvas=find('#sky'), pen=canvas.getContext('2d');
  const width=canvas.width=innerWidth, height=canvas.height=innerHeight;
  const center=width*(width>760?.29:.5), horizon=height*(width>760?.5:.38);
  const light=pen.createRadialGradient(center,horizon,5,center,horizon,Math.max(width*.55,height*.72));
  light.addColorStop(0,['#375caa','#266f88','#886334','#b1273d'][state.stage]);
  light.addColorStop(.54,['#172b59','#153547','#342847','#461731'][state.stage]);
  light.addColorStop(1,'#070c1c');
  pen.fillStyle=light;pen.fillRect(0,0,width,height);
  for(let index=0;index<width*height/1350;index++) {
    const left=Math.random()*width,top=Math.random()*height,size=Math.random()**3*1.4+.25;
    pen.fillStyle=index%4?'#edf5ff':'#ffdc9b';pen.globalAlpha=Math.random()*.8;
    pen.beginPath();pen.arc(left,top,size,0,Math.PI*2);pen.fill();
    if(index%31===0){pen.fillRect(left-5,top,10,.8);pen.fillRect(left,top-5,.8,10);}
  }
}
window.addEventListener('resize',sky);
const aura=find('#aura').getContext('2d');
let frame, lastDraw=0, pulse=-1000;
function drawAura(now){
  if(state.ending || state.stage<2) return;
  if(!reduced) frame=requestAnimationFrame(drawAura);
  if(now-lastDraw<32) return;
  lastDraw=now;
  const time=now/1000, fire=state.stage===3;
  const energy=Math.max(0,1-(now-pulse)/480);
  aura.setTransform(1,0,0,1,450,280);
  aura.clearRect(-450,-280,900,560);
  aura.globalCompositeOperation='lighter';
  for(const side of [-1,1]){
    aura.save();aura.scale(side,1);
    if(!fire){
      const gold=aura.createLinearGradient(190,0,430,0);
      gold.addColorStop(0,'#f5961922');gold.addColorStop(.6,'#ffba39a0');gold.addColorStop(1,'#fff9ad');
      aura.fillStyle=gold;aura.strokeStyle='#ffeaae';aura.lineWidth=2;
      for(let feather=0;feather<8;feather++){
        const tip=435-feather*23, height=-195+feather*49+16*Math.sin(time*2+feather*.25)-energy*25;
        aura.beginPath();aura.moveTo(180,feather*15-70);
        aura.quadraticCurveTo(310,feather*26-70,tip,height);
        aura.quadraticCurveTo(tip-30,height+90,175,feather*16-27);
        aura.fill();aura.stroke();
      }
    }else{
      for(let bolt=0;bolt<3;bolt++){
        aura.beginPath();aura.moveTo(175,0);
        for(let step=1;step<=12;step++){
          const wave=Math.sin(step*67+Math.floor(time*9)*21+bolt*81+side)*32;
          aura.lineTo(175+step*22,(bolt-1)*step*16+wave+45*Math.sin(time*4+bolt));
        }
        aura.strokeStyle='#ff312e88';aura.lineWidth=10+energy*12;aura.stroke();
        aura.strokeStyle='#ffe2c1';aura.lineWidth=2+energy*4;aura.stroke();
      }
    }
    aura.restore();
  }
  for(let index=0;index<64;index++){
    aura.save();aura.rotate(index*Math.PI/32+time*(fire?-.32:.14));
    const length=(fire?50:26)*(1+.55*Math.sin(index*23+time*5)+energy);
    aura.fillStyle=fire?'#ff361f9c':'#ffce6680';
    aura.beginPath();aura.moveTo(-12,202);aura.lineTo(0,202+length);aura.lineTo(12,202);aura.fill();
    aura.restore();
  }
  for(let index=0;index<76;index++){
    const age=(time*(fire?.55:.25)+index*.618)%1;
    const left=420*Math.sin(index*42)+24*Math.cos(age*6+index);
    const top=280-age*560;
    aura.globalAlpha=Math.sin(age*Math.PI);
    aura.fillStyle=fire?'#ff8d35':'#ffe995';
    aura.fillRect(left,top,4,fire?16:5);
    if(!fire && index%3===0) aura.fillRect(left-6,top+1,16,2);
  }
  aura.globalAlpha=1;
}
let audio, music=false, beat=0, song;
function tone(freq,length,volume=.05,delay=0) {
  if(!music) return;
  const osc=audio.createOscillator(), gain=audio.createGain(), start=audio.currentTime+delay;
  osc.frequency.value=freq;gain.gain.setValueAtTime(volume,start);
  gain.gain.exponentialRampToValueAtTime(.0001,start+length);
  osc.connect(gain).connect(audio.destination);osc.start(start);osc.stop(start+length);
}
function melody() {
  if(!music||state.ending) return;
  const base=[146.83,164.81,196,130.81][state.stage];
  const chord=[0,-4,-2,-5][Math.floor(beat/8)%4];
  const note=[0,7,12,15,19,15,12,7][beat%8];
  if(beat%4===0) tone(base*2**(chord/12)/2,2,.09);
  tone(base*2**((chord+note)/12),1.2,.038);
  beat++;song=setTimeout(melody,470-state.stage*75);
}
function soundButton() {
  const button=find('#audio');button.innerHTML=icon(music?'sound':'mute');
  button.title=music?'关闭音乐':'开启音乐';button.setAttribute('aria-label',button.title);
}
find('#audio').onclick=()=>{
  audio??=new AudioContext();audio.resume();music=!music;clearTimeout(song);melody();soundButton();
};
soundButton();
const format = value=> value>=1e8?(value/1e8).toFixed(2)+'亿':value>=10000?(value/10000).toFixed(2)+'万':value.toLocaleString('en-US');
const clock = ()=>[Math.floor(state.elapsed/60),Math.floor(state.elapsed%60)].map(value=>String(value).padStart(2,'0')).join(':');
const numerals=['Ⅰ','Ⅱ','Ⅲ','Ⅳ'];
let rows=[],current=-1,previousEffect=-1,noticeUntil=0;
function shop() {
  const list=find('#shop');list.replaceChildren();rows=[];
  const order=upgrades.map((item,index)=>index).filter(index=>upgrades[index][3]<=state.stage)
    .sort((first,second)=>upgrades[second][3]-upgrades[first][3]);
  for(const index of order){
    const [name,description,symbol,,,click,auto]=upgrades[index];
    const effect=index===2?'点击收益 ×2':[click&&`点击 +${format(click)}`,auto&&`每秒 +${format(auto)}`].filter(Boolean).join(' · ');
    const row=document.createElement('button');row.className='item';
    row.innerHTML=`<i class="badge">${icon(symbol)}</i><div class="desc"><b>${name}</b><em></em><span>${effect}</span><small>${description}</small></div><div class="price">${icon('gem')}<b></b></div>`;
    row.onclick=()=>{
      if(buy(state,index)){
        tone(550,.3);tone(825,.4,.05,.08);animate(row,[{filter:'brightness(2)'},{filter:'none'}],350);
        render();save();
      }
    };
    list.append(row);rows.push({index,row,level:row.querySelector('em'),price:row.querySelector('.price b')});
  }
  if(state.stage<3) list.insertAdjacentHTML('beforeend',`<div class="locked">${icon('lock')}阶段 ${numerals[state.stage+1]} 解锁更多升级</div>`);
  list.scrollTop=0;
}
function ending() {
  const final=state.ending===2;
  find('#scene').innerHTML=final?`<h1>「不去。」</h1>便便邓又躺了回去。<p>通关用时 ${clock()} · 共捏了 ${state.taps} 次</p>`:
    '你消耗了三千亿颗恒星。<br>你穿越了十七个平行宇宙。<br>你完成了人类文明从未设想过的壮举。<p>便便邓终于站了起来。</p>';
  find('#next').textContent=final?'再问一次 · 重新开始':'所以，去不去小卖部？';
  if(!find('#end').open) find('#end').showModal();
  animate(find('#scene'),[{opacity:0},{opacity:1}],1200);
}
function restart(){
  state=fresh();current=-1;noticeUntil=0;find('#end').close();save();render();clearTimeout(song);melody();window.scrollTo(0,0);
}
find('#end').oncancel=event=>event.preventDefault();
find('#next').onclick=()=>{
  if(state.ending===2) return restart();
  state.ending=2;tone(110,1);save();ending();
};
find('#reset').onclick=()=>{if(confirm('清除当前进度，从沉睡的便便重新开始？')) restart();};
function text(selector,value){
  const node=find(selector);if(node.textContent!==value)node.textContent=value;
}
function render(){
  const [name,max,quote,story]=stages[state.stage];
  if(current!==state.stage){
    current=state.stage;noticeUntil=0;
    text('#phase',`第 ${numerals[current]} 阶段`);text('h1',name);
    find('img').src=['0.jpg','1.jpg','3.jpg','2.jpg'][current];
    find('img').alt=name;document.body.dataset.form=current;
    cancelAnimationFrame(frame);aura.canvas.hidden=current<2;
    lastDraw=-1000;pulse=reduced?-1000:performance.now();drawAura(performance.now());
    sky();shop();save();
    animate(find('#orbit'),[{transform:'scale(.6) rotate(-12deg)',filter:'brightness(4)'},{transform:'scale(1)'}],750);
    [330,440,660,880].forEach((freq,index)=>tone(freq,.9,.07,index*.12));
    if(current && innerWidth<=760) window.scrollTo(0,0);
    if(current && !reduced){
      animate(find('main'),[0,-4,4,-2,2,0].map(offset=>({transform:`translateX(${offset}px)`})),320);
      for(let index=0;index<24;index++){
        const spark=document.createElement('span');spark.textContent='✦';
        spark.style.cssText='position:absolute;left:48%;top:48%;pointer-events:none;color:#ffe19a;font-size:22px';
        find('#orbit').append(spark);
        animate(spark,[{transform:'scale(.2)'},{transform:`rotate(${index*15}deg) translateY(-24vh)`,opacity:0}],850);
        setTimeout(()=>spark.remove(),840);
      }
    }
  }
  if(state.ending&&!find('#end').open){save();ending();}
  const [click,auto]=rates(state);
  text('time',clock());text('#coins',format(Math.floor(state.coins)));text('#power','+'+format(click));text('#auto','+'+format(auto));
  text('#hp',format(Math.ceil(state.hp))+' / '+format(max));
  find('#fill').style.width=100*state.hp/max+'%';
  const event=events[state.effect];
  if(previousEffect===3&&!event) noticeUntil=state.elapsed+4;
  previousEffect=state.effect;
  text('#quote',event?`「${event[0]}」`:quote);
  text('#story',event?event[1]+(state.effect===3?` ${Math.floor(100*(1-state.remaining/7))}%`:` · ${Math.ceil(state.remaining)}s`):
    state.elapsed<noticeUntil?'减肥进度 100% · 体重没有任何变化。':story);
  find('#story').style.color=event?'#ffdc89':'';
  for(const {index,row,price,level} of rows){
    const amount=cost(state,index);row.disabled=state.coins<amount;
    price.textContent=format(amount);level.textContent='Lv.'+state.levels[index];
  }
}
function tap(){
  if(state.ending)return;
  const amount=rates(state)[0];state.taps++;produce(state,amount);
  tone(360+Math.random()*80,.12);render();
  animate(find('img'),[{transform:'scale(1.12,.94)'},{transform:'scale(1)'}],170);
  if(reduced)return;
  if(current>=2) pulse=performance.now();
  const box=find('#photo').getBoundingClientRect();
  const pop=document.createElement('span');pop.className='float';pop.textContent='+'+format(amount);
  pop.style.left=box.left+box.width*(.18+.56*Math.random())+'px';pop.style.top=box.top+box.height*.42+'px';
  document.body.append(pop);setTimeout(()=>pop.remove(),850);
}
find('#tap').onclick=find('#photo').onclick=tap;
render();
let last=performance.now();
setInterval(()=>{
  const now=performance.now();
  if(!document.hidden&&!state.ending&&state.taps){tick(state,Math.min(.5,(now-last)/1000));render();}
  last=now;
},100);
