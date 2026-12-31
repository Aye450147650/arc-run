'use strict';
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)],page=$('section'),movie=$('main');
const esc=s=>s.replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[k]);
const files=k=>'m/'+k;
const svg=k=>'<svg viewBox="0 0 24 24"><path d="'+({
 phone:'M4.7 2.4c.9-.6 2.1-.4 2.7.5L10 7.2c.5.9.4 1.8-.3 2.5L8 11.3a14 14 0 0 0 4.9 4.9l1.7-1.8c.7-.7 1.6-.8 2.4-.3l4.2 2.5c1 .6 1.2 1.8.6 2.8C20 22.6 17.7 23 14 21.5A22 22 0 0 1 2.5 10C1.2 6.9 1.6 4.7 4.7 2.4Z',
 sea:'M2 8q2.5-3 5 0t5 0 5 0 5 0M2 13q2.5-3 5 0t5 0 5 0 5 0M2 18q2.5-3 5 0t5 0 5 0 5 0',
 lamp:'M9 2h6m-3 0v3M9 20h6m-3 0v3M10 5q-5 6 0 13m4-13q5 6 0 13M9 5h6a6.5 6.5 0 0 1 0 13H9A6.5 6.5 0 0 1 9 5Z',
 heart:'M20 5C17 2 14 4 12 6 9 3 6 3 4 5c-5 5 1 10 8 16C19 15 25 10 20 5Z',
 star:'M12 1Q13 11 23 12Q13 13 12 23Q11 13 1 12Q11 11 12 1Z',
 sound:'M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14',
 mute:'M3 9h4l5-4v14l-5-4H3zM16 10l5 5m0-5-5 5'
})[k]+'"/></svg>';
let d={},level=0,paused=false,loop=null,queue=[],time=0,last=performance.now(),layer,videoID,ctx,master,muted=false;
function tick(now){
 const dt=Math.max(now-last,0);last=now;requestAnimationFrame(tick);
 if(paused||document.hidden)return;
 time+=dt;
 const ready=queue.filter(a=>a.t<=time);queue=queue.filter(a=>a.t>time);
 for(const a of ready)if(a.level===level)a.fn();
 if(loop)loop()
}
requestAnimationFrame(tick);
function later(ms,fn){queue.push({t:time+ms,fn,level})}
function show(mode){
 level++;loop=null;queue=[];page.innerHTML='';movie.dataset.mode=mode;
 $('#help').hidden=mode!=='home';$('#reset').hidden=mode==='home';$('time').textContent=['end','boom'].includes(mode)?'00:00':'23:59'
}
const images={},tracks={},playing={};
function cache(...ids){for(const id of ids)if(!images[id]){const i=new Image();i.src=files(id+(id==='qr'?'.png':'.jpg'));images[id]=i}}
function resumeVideo(){if(!paused&&!document.hidden)layer?.querySelector('video')?.play().catch(()=>{})}
function film(id){
 if(id===videoID){resumeVideo();return}
 videoID=id;const prev=layer,el=document.createElement('div'),v=document.createElement('video');layer=el;el.className='layer';
 el.style.backgroundImage=$('#back').style.backgroundImage='url("'+files(id+'.jpg')+'")';
 v.loop=true;v.autoplay=true;v.muted=true;v.defaultMuted=true;v.playsInline=true;v.setAttribute('webkit-playsinline','');v.setAttribute('x5-playsinline','');v.setAttribute('disablepictureinpicture','');
 v.poster=files(id+'.jpg');v.src=files(id+'.mp4');v.onerror=()=>v.style.display='none';el.append(v);$('#scene').append(el);resumeVideo();
 if(prev)setTimeout(()=>{let p=prev.querySelector('video');p.pause();p.removeAttribute('src');p.load();prev.remove()},420)
}
function wake(){try{if(!ctx){ctx=new(window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.connect(ctx.destination);master.gain.value=muted?0:1}if(!paused)ctx.resume().catch(()=>{})}catch{}}
function audio(id){
 if(!tracks[id])tracks[id]=fetch(files(id+'.mp3')).then(r=>r.arrayBuffer()).then(a=>new Promise((ok,no)=>ctx.decodeAudioData(a,ok,no))).catch(()=>null);
 return tracks[id]
}
function stop(id){
 const t=playing[id];delete playing[id];if(!t?.s)return;
 t.g.gain.setTargetAtTime(0,ctx.currentTime,.06);t.s.stop(ctx.currentTime+.28)
}
function play(id,vol=1,repeat=false){
 if(!ctx)return;stop(id);const t={};playing[id]=t;
 audio(id).then(a=>{if(!a||playing[id]!==t)return;
 const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=a;s.loop=repeat;g.gain.value=vol;s.connect(g);g.connect(master);t.s=s;t.g=g;s.start()})
}
const tap=()=>{play('click',.75);if(!muted)navigator.vibrate?.(22)};
const on=(id,f)=>$(id).onclick=()=>{if(!paused){wake();f()}};
const box=(s,extra='')=>page.innerHTML='<div class="box '+extra+'">'+s+'</div>';
const title=(a,b,p='')=>'<div class="gold">'+a+'</div><h2>'+b+'</h2>'+(p?'<p>'+p+'</p>':'');
const btn=(s,id='go',c='primary')=>'<button class="'+c+'" id="'+id+'">'+s+'</button>';
const opt=(id,ic,s,n)=>btn(svg(ic)+s+'<small>'+n+'</small>',id,'choice');
function sync(){
 last=performance.now();if(paused||document.hidden){layer?.querySelector('video')?.pause();ctx?.suspend().catch(()=>{})}
 else{resumeVideo();if(ctx)wake()}
}
document.addEventListener('visibilitychange',sync);document.addEventListener('WeixinJSBridgeReady',resumeVideo);
function closePop(){$('aside').hidden=true;$('article').innerHTML='';paused=false;sync()}
function popup(html,card=false){paused=true;sync();$('article').className=card?'card':'';$('article').innerHTML=html;$('aside').hidden=false;$('#close').onclick=closePop}
$('aside').onclick=e=>{if(e.target===$('aside'))closePop()};
document.onkeydown=e=>{if(paused&&e.key==='Escape')closePop()};
$('#sound').innerHTML=svg('sound');
on('#sound',()=>{muted=!muted;$('#sound').innerHTML=svg(muted?'mute':'sound');$('#sound').setAttribute('aria-label',muted?'打开声音':'关闭声音');if(master)master.gain.setTargetAtTime(muted?0:1,ctx.currentTime,.02)});
on('#reset',()=>{popup('<h2>重新接听？</h2><p>这会清空本局选择。想留住结局，记得先保存贺卡。</p>'+btn('重新开始','again')+btn('继续这一局','close','alt'));$('#again').onclick=()=>{closePop();home()}});
on('#help',()=>popup('<h2>零点来电</h2><p>选一条路，闯过两关，点亮烟花。结局有四种，换条路就有新故事。</p><p>只在本页处理称呼和愿望。贺卡二维码通往游戏首页，不含玩家信息。</p><p>故事为虚构。威海海岸实拍 © Fumikas Sagisavas，已剪辑、裁切、调色及重新配音。其余为情境实拍。</p><p><a href="https://commons.wikimedia.org/wiki/File:Weihai_coast_with_snow_falling_at_dusk.webm" target="_blank" rel="noopener">海岸原片</a>　<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>　<a href="m/OFL.txt" target="_blank">字体许可</a></p>'+btn('知道了','close')));
function home(){
 show('home');d={};Object.keys(playing).forEach(stop);film('ring');cache('night','shore','qr');
 page.innerHTML='<div class="hero"><div class="line mono">2026.12.31</div><h1>零点来电</h1></div><div class="call">一年后的你，正在呼叫…<small>互动电影 · 约 1 分钟</small><button id="answer"><span>'+svg('phone')+'</span>接听来电</button></div>';
 on('#answer',()=>{play('pulse',.95,true);if(ctx)audio('click');intro()})
}
function intro(){
 show('intro');film('night');cache('waves','ocean','lights','lanes');
 const say=s=>{box('<div class="wave">'+Array.from({length:13},(_,i)=>'<b style="animation-delay:-'+(i*79%1100)+'ms"></b>').join('')+'</div><h2>'+s+'</h2><br>'+btn('跳过剧情','skip','plain'));on('#skip',choose)};
 say('“别挂。我是明年今天的你。”');
 later(2550,()=>{film('shore');say('“还记得在威海许的那个愿吗？”')});
 later(4740,()=>{film('night');say('“那晚烟花没亮，愿望也没说出口。<br>这一次，换你来改写结局。”')});
 later(8550,choose)
}
function choose(){
 show('choice');film('night');stop('sea');
 box(title('通话中断　/　两处信号','你听见了哪种声音？','沿着声音，找回没说出口的愿望。')+opt('sea','sea','海浪拍岸','追逐微光')+opt('town','lamp','灯市欢笑','记忆挑战'));
 on('#sea',()=>brief(true));on('#town',()=>brief(false))
}
function brief(sea){
 d.sea=sea;d.retries=0;show('brief');film(sea?'waves':'lanes');if(sea)play('sea',.85,true);
 cache('heart','flash','boom','red','dawn','us','blue');if(ctx)audio('sky');
 box((sea?title('海岸线 · 浪花里的回声','风把愿望吹散了','海面上有三束微光。<br>在 8 秒内，依次点中移动的光。'):title('老街 · 灯火里的暗号','小女孩记得那晚的灯','她说，最后四次闪烁藏着一个愿望。<br>先看一遍，再按顺序点亮四次。'))+btn(sea?'去追光':'看灯记顺序')+btn('换一条路','change','plain'));
 on('#go',playRound);on('#change',choose)
}
function playRound(){
 show('play');film(d.sea?'ocean':'lights');
 page.innerHTML='<div class="hud"><h2 id="task"></h2><p id="tip"></p><div class="row"><div class="track"><i></i></div><strong class="mono" id="left">准备</strong></div></div><div id="field"></div><div id="hint"></div>';
 if(d.sea)hunt();else lamps()
}
function timer(sec,fn=()=>{}){
 const begin=time;loop=()=>{let t=(time-begin)/1000;if(t>=sec)return fail();
 $('.track i').style.transform='scaleX('+(1-t/sec)+')';$('#left').textContent=(sec-t).toFixed(1)+' s';if(sec-t<3)$('.track i').style.background='#ff8d73';fn()}
}
function hunt(){
 $('#task').textContent='捕捉海上的微光';$('#tip').textContent='点中正在移动的金色光点';
 let i=0,born,orb;const spots=[[.32,.28],[.69,.51],[.38,.74]];if(Math.random()<.5)for(const p of spots)p[0]=1-p[0];
 function move(){const a=(time-born)*.001*(d.retries?.62:1),p=spots[i];orb.style.left=(p[0]+.18*Math.sin(a*2.87))*100+'%';orb.style.top=(p[1]+.14*Math.sin(a*3.8))*100+'%'}
 function next(){
 $('#hint').textContent='已找回  '+i+' / 3';$('#field').innerHTML='<button class="orb" aria-label="捕捉第'+(i+1)+'束光">✦</button>';
 orb=$('.orb');born=time;move();
 const cur=orb;cur.onclick=()=>{if(paused||!cur.isConnected)return;tap();if(++i===3)return success();next()}
 }
 next();timer(d.retries?12:8,move)
}
function lamps(){
 const names=['春','福','喜'];let seq=[];
 for(let j=0;j<4;j++){let n=Math.floor(Math.random()*3);if(n===seq[j-1])n=(n+1)%3;seq.push(n)}
 if(d.retries)seq=[0,1,2,1];
 $('#task').textContent='看清闪烁顺序';$('#tip').textContent='先记住四次亮灯，等提示再点。';
 $('#field').innerHTML='<div class="mid">'+names.map(n=>'<button disabled class="lamp" aria-label="'+n+'灯">'+n+'</button>').join('')+'</div>';
 const lamps=all('.lamp'),step=d.retries?1100:890;
 const glow=(n,dur)=>{lamps[n].classList.add('lit');later(dur,()=>lamps[n].classList.remove('lit'))};
 $('#hint').textContent='准备看灯';
 seq.forEach((n,j)=>later(810+j*step,()=>{glow(n,.69*step);play('click',.61);$('#left').textContent=(j+1)+' / 4';$('#hint').textContent='第 '+(j+1)+' 盏　'+names[n]}));
 later(810+4*step,()=>{
 let k=0;$('#task').textContent='轮到你了';$('#tip').textContent='按刚才的顺序点四次。';$('#hint').textContent='○　○　○　○';
 lamps.forEach((el,i)=>{el.disabled=false;el.onclick=()=>{if(paused||!el.isConnected)return;if(seq[k]!==i)return fail(seq.map(n=>names[n]).join(' · '));tap();glow(i,220);k++;$('#hint').textContent=seq.map((n,j)=>j<k?names[n]:'○').join('　');if(k===4)success()}});timer(10)})
}
function fail(answer){
 d.retries++;show('retry');box(title('未来发来一次回拨',answer?'灯的顺序乱了':'只差一点，时间到了',answer?'刚才是 '+answer+'。下一轮会慢一点。':d.sea?'风小了，再给你 12 秒。':'别急，这次慢一点看。')+btn('再试一次')+btn('请未来的我帮忙过关','assist','plain'));
 on('#go',playRound);on('#assist',()=>success(true))
}
function success(a=false){
 show('who');stop('sea');film('heart');
 box(title(a?'回拨成功 · 愿望已找回':d.sea?'三束微光 · 全部找回':'暗号正确 · 花灯已亮','这场烟花，你想送给谁？','电话那头，传来了自己的笑声。')+opt('self','star','送给自己','留给新的一年')+opt('dear','heart','送给牵挂的人','替我说出来'));
 on('#self',()=>form(true));on('#dear',()=>form(false))
}
function form(self,edit=false){
 show('form');d.self=self;film(self?'ring':'heart');const wishes=self?['勇敢去远方','今年多爱自己一点','天天有好事']:['平安喜乐','我们常常见面','一路有你'];
 page.innerHTML='<form class="box" autocomplete="off">'+title('写进 2027 年的第一束烟花',self?'给自己，留一句话':'让在意的人看见')+'<label>送给谁<input id="name" maxlength="10" placeholder="'+(self?'自己，也可以写昵称':'想念的那个人')+'"></label><label>心愿或祝福<input id="wish" maxlength="24" placeholder="写一句，或选下面的心愿"></label>'+wishes.map(s=>'<button class="chip" type="button">'+s+'</button>').join('')+'<center><small>只在本机生成贺卡，不上传称呼和心愿</small>'+btn(edit?'更新我的贺卡':'带着心愿去点火')+'<button type="button" class="plain" id="back2">'+(edit?'取消修改':'重新选人')+'</button></center></form>';
 if(edit){$('#name').value=d.name;$('#wish').value=d.wish}
 all('.chip').forEach(b=>b.onclick=()=>$('#wish').value=b.textContent);on('#back2',()=>edit?end():success());
 $('form').onsubmit=e=>{e.preventDefault();wake();const clean=q=>$(q).value.replace(/[\u0000-\u001F\u202a-\u202e\u2066-\u2069]/g,'').trim();
 d.name=clean('#name')||(self?'努力了一年的我':'我牵挂的你');d.wish=clean('#wish')||wishes[0];document.activeElement?.blur();if(edit)end();else fuse()}
}
function fuse(){
 show('fuse');film('ring');let p=.02,center=.43+.14*Math.random(),w=.22,miss=0,start=time;
 box(title('最后一关　/　对准零点','让白线停在金色区','抓准时机点火。正中靶心有彩蛋！')+'<div class="meter"><i id="target"></i><i id="bar"></i></div>'+btn('点亮烟花')+'<button class="plain" id="auto" hidden>请未来的我点火</button>');
 const resize=()=>{$('#target').style.left=(center-w/2)*100+'%';$('#target').style.width=w*100+'%'};resize();
 loop=()=>{let t=(time-start)/(1030+miss*210);p=.02+.96*(1-Math.abs(1-t%2));$('#bar').style.left=p*100+'%'};
 function done(perfect){
 d.perfect=perfect;loop=null;tap();$('#auto').hidden=true;$('#go').disabled=true;$('#go').textContent='已点亮';$('h2').textContent=perfect?'正中靶心！':'点火成功！';$('p').textContent='准备好，一起倒数。';later(650,count)
 }
 on('#go',()=>{let dist=Math.abs(center-p);if(dist<=w/2)return done(dist<.06);
 miss++;w=Math.min(.66,w+.12);resize();$('h2').textContent=p<center?'偏左了，再来一次':'偏右了，再来一次';$('p').textContent='金色区域扩大了，等白线进来再点。';if(miss>=2)$('#auto').hidden=false});
 on('#auto',()=>done(false))
}
function path(){
 return d.sea?(d.self?['海上初阳','dawn','愿你走得再远，也记得为自己看一次日出。']:['山海相逢','us','山海再远，我们总会在下一场烟花下相见。']):(d.self?['满城星火','red','新的一年，愿你也成为自己眼里闪光的人。']:['灯火可亲','heart','愿往后每个平常的夜晚，都有人为你留灯。'])
}
function count(){
 show('count');film('night');stop('pulse');play('sky',.95);
 [3,2,1].forEach((n,i)=>later(i*1000,()=>page.innerHTML='<div class="num">'+n+'</div>'));
 later(3000,()=>{
 show('boom');film('boom');box('<div class="line">2027 . 01 . 01</div><h2 class="brush" style="margin:14px 0 7vh">元旦快乐</h2>');
 later(2620,()=>{film(d.sea?'flash':'red');box('<div style="margin-bottom:10vh" class="wish">'+title('这场烟花，送给 '+esc(d.name),esc(d.wish))+'</div>')});
 if(d.perfect)later(5240,()=>{film('blue');box(title('隐藏彩蛋 · 星河落在身边','“听，未来的我在鼓掌。”')+'<br><br>')});
 later(d.perfect?7740:5500,end)
 })
}
function end(){
 show('end');const [name,pic,poem]=path();film(pic);
 box('<div class="line">'+(d.perfect?'星河限定 · ':'')+name+'</div><h2 class="brush">元旦快乐</h2><div class="wish">'+esc(d.name)+'，'+esc(d.wish)+'</div><p>'+poem+'</p><div class="row">'+btn('保存专属贺卡','save')+btn('重看烟花','replay','alt')+'</div>'+btn('改祝福','edit','plain')+btn('再玩一局','again','plain'),'final');
 on('#replay',count);on('#edit',()=>form(d.self,true));on('#again',home);on('#save',card)
}
async function card(){
 const [title,pic,poem]=path(),key=level;
 let id=2027;for(const k of [title,d.name,d.wish,d.perfect].join('·'))id=(id*31+k.codePointAt(0))%1000000;
 const no=String(id).padStart(6,'0'),b=$('#save');b.disabled=true;b.textContent='正在冲印…';
 cache(pic,'qr');await Promise.race([Promise.allSettled([images[pic].decode?.(),images.qr.decode?.(),document.fonts?.ready]),new Promise(r=>setTimeout(r,1800))]);
 if(key!==level)return;
 const c=document.createElement('canvas');c.width=1080;c.height=1728;const x=c.getContext('2d'),night='#0a1422',gold='#ffe1a0',white='#fff6e6',family='-apple-system,"PingFang SC","Microsoft YaHei",sans-serif';
 const print=(v,y,s,f=family,col=white,w=916)=>{x.fillStyle=col;x.font=s+'px '+f;x.textAlign='center';x.fillText(v,540,y,w)};
 x.fillStyle=night;x.fillRect(0,0,1080,1728);
 const h=pic==='dawn'?1460:1236;
 if(images[pic].naturalWidth)x.drawImage(images[pic],0,0,540,h/2,0,0,1080,h);
 const shade=x.createLinearGradient(0,0,0,h);shade.addColorStop(0,'#0713247a');shade.addColorStop(.31,'#0913270d');shade.addColorStop(.62,'#0a1422b0');shade.addColorStop(.99,night);x.fillStyle=shade;x.fillRect(0,0,1080,1728);
 x.strokeStyle='#f9d69ccc';x.lineWidth=2;x.strokeRect(36,36,1008,1656);
 print('威 海    /    2 0 2 7 . 0 1 . 0 1',134,36);x.shadowColor='#09101a';x.shadowBlur=21;
 print('元旦快乐',401,195,'brush,serif');print((d.perfect?'✦  星河限定   ·   ':'')+title,844,48,'serif',gold);
 print('送给 '+d.name,969,68);
 let a=Array.from(d.wish),lines=[d.wish];if(a.length>13){let cut=Math.ceil(a.length/2);if('，。！？、：；'.includes(a[cut]))cut++;lines=[a.slice(0,cut).join(''),a.slice(cut).join('')]}
 lines.forEach((v,i)=>print(v,(lines.length===1?1123:1084)+i*93,71,'serif',white,897));
 x.shadowBlur=0;print(poem,1304,38,family,'#ffebca',883);
 x.strokeStyle='#ffe3ad70';x.beginPath();x.moveTo(102,1392);x.lineTo(978,1392);x.stroke();
 x.textAlign='left';x.fillStyle=gold;x.font='43px brush,serif';x.fillText('零点来电',111,1492);x.fillStyle=white;x.font='32px '+family;x.fillText(images.qr.naturalWidth?'扫码接听来自未来的电话':'愿每一个心愿都有回音',111,1555);
 x.fillStyle='#c9cdd5';x.font='28px monospace';x.fillText('2027   /   NO. '+no,111,1611);
 if(images.qr.naturalWidth){x.imageSmoothingEnabled=false;x.drawImage(images.qr,763,1441,212,212)}
 b.disabled=false;b.textContent='保存专属贺卡';
 const url=c.toDataURL('image/jpeg',.955);
 popup('<img alt="专属元旦贺卡"><p>长按图片保存，或截图留念</p><a download="2027元旦快乐_'+no+'.jpg">下载原图</a><button id="close">返回结局</button>',true);
 $('article img').src=url;$('article a').href=url
}
home()
