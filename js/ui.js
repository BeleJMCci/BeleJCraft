// ===================== Açılış ekranı =====================
// Oyun açılırken animasyonlu "BeleJCraft" gösterilir; arkada dünya blokları yüklenir.
// Böylece menü açıldığında arka plandaki bloklar bir anda belirmez.
let splashSeen=false;try{splashSeen=!!sessionStorage.splashSeen}catch(e){} // ana menüye dönüş (sayfa yenilenir) yükleme ekranını tekrar göstermesin
// Yalnızca editörden doğrulanmış düzenleme modu açılışında yükleme ekranı atlanır
const _qs=(()=>{try{return new URLSearchParams(location.search)}catch{return new URLSearchParams()}})();
const _skipSplash=_qs.has('edit')&&!!window.BJ_EDITOR_LAUNCH;
if(_skipSplash)try{sessionStorage.splashSeen=1}catch(e){}
const splash={on:true,t0:performance.now(),fast:splashSeen||_skipSplash};
function splashTick(){
  stream(10); // her karede ~10 ms chunk yükle
  const pcx=Math.floor(P.x/16),pcz=Math.floor(P.z/16);let need=0,have=0;
  for(let dx=-R;dx<=R;dx++)for(let dz=-R;dz<=R;dz++){if(dx*dx+dz*dz>R*R)continue;need++;if(meshes.has(world.k(pcx+dx,pcz+dz)))have++}
  const pr=need?have/need:1,el=(performance.now()-splash.t0)/1000;
  const skip=!!(window.IntroFx&&IntroFx.skipped),minT=splash.fast?0:(skip?.5:3.6); // gösteri en az ~3,6 sn sürer; dokun/tuşa basınca dünya hazırsa hemen geçilir
  const shown=Math.min(pr,skip?1:el/(minT-.3));
  if($('sbarf'))$('sbarf').style.width=shown*100+'%';
  if($('spct'))$('spct').textContent=shown>=1?'Hazır!':'Dünya hazırlanıyor… %'+Math.floor(shown*100);
  if((el>=minT&&pr>=1)||el>12)endSplash()}
function endSplash(){if(!splash.on)return;splash.on=false;clearTimeout(splash.watchdog);try{sessionStorage.splashSeen=1}catch(e){}const e=$('splash');if(!e)return;try{window.IntroFx&&IntroFx.burst()}catch(x){}e.classList.add('out');setTimeout(()=>e.remove(),1000)}
// Güvenlik zamanlayıcısı: dünya yüklemesi/animasyon döngüsü takılsa bile açılış ekranı kapanır.
splash.watchdog=setTimeout(endSplash,9000);

// ===================== Tuş atamaları (PC) =====================
const KLIST=[
 ['Hareket',[['forward','İleri'],['back','Geri'],['left','Sol'],['right','Sağ'],['jump','Zıpla / Uçarken yüksel'],['sprint','Koş (hareket ederken sürer)'],['sneak','Eğil']]],
 ['Eylemler',[['brk','Kır / Saldır'],['use','Koy / Etkileşim / Ye'],['inv','Envanter'],['chat','Sohbet'],['fly','Uçmayı aç/kapat (yaratıcı)'],['persp','Kamera açısı (3. şahıs)'],['drop','Eşyayı yere at (koşu tuşuyla: hepsi)']]],
 ['Eşya Çubuğu',[1,2,3,4,5,6,7,8,9].map(i=>['h'+i,'Eşya '+i])]];
const KNAMES={Space:'Boşluk',ShiftLeft:'Sol Shift',ShiftRight:'Sağ Shift',ControlLeft:'Sol Ctrl',ControlRight:'Sağ Ctrl',AltLeft:'Sol Alt',AltRight:'Sağ Alt',Tab:'Tab',Enter:'Enter',Backspace:'Geri Sil',CapsLock:'Caps Lock',ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→',Mouse0:'Sol Tık',Mouse1:'Orta Tık',Mouse2:'Sağ Tık',WheelUp:'Tekerlek Yukarı',WheelDown:'Tekerlek Aşağı',Mouse3:'Fare 4',Mouse4:'Fare 5',Backquote:'`',Minus:'-',Equal:'=',BracketLeft:'[',BracketRight:']',Semicolon:';',Quote:"'",Comma:',',Period:'.',Slash:'/',Backslash:'\\',Escape:'Esc'};
function keyName(c){if(KNAMES[c])return KNAMES[c];if(/^Key[A-Z]$/.test(c))return c.slice(3);if(/^Digit\d$/.test(c))return c.slice(5);if(/^Numpad/.test(c))return 'Num '+c.slice(6);return c}
const saveKB=()=>{try{localStorage.mckb=JSON.stringify(KB)}catch(e){}updateHelp()};
function assign(a,code){const old=KB[a],other=Object.keys(KB).find(x=>x!=a&&KB[x]==code);if(other)KB[other]=old;KB[a]=code;saveKB()} // aynı tuş başka eylemdeyse yer değiştirir
function stopCapture(){capture=null;if(stopCapture.mouse){removeEventListener('pointerdown',stopCapture.mouse,true);stopCapture.mouse=null}if(stopCapture.wheel){removeEventListener('wheel',stopCapture.wheel,true);stopCapture.wheel=null}}
function startCapture(a,btn){stopCapture();renderKeys();
  const b=$('keylist').querySelector(`[data-a="${a}"]`);if(b){b.textContent='Bir tuşa bas…';b.classList.add('wait')}
  const done=code=>{stopCapture();if(code!='Escape')assign(a,code);renderKeys()};
  capture=e=>{e.preventDefault();done(e.code)};
  stopCapture.mouse=ev=>{ev.preventDefault();ev.stopPropagation();if(ev.button==0){const k=x=>x.stopPropagation();addEventListener('click',k,{capture:true,once:true});setTimeout(()=>removeEventListener('click',k,true),400)}done('Mouse'+ev.button)};
  stopCapture.wheel=ev=>{ev.preventDefault();ev.stopPropagation();done(ev.deltaY<0?'WheelUp':'WheelDown')};
  addEventListener('pointerdown',stopCapture.mouse,true);addEventListener('wheel',stopCapture.wheel,{capture:true,passive:false})}
function renderKeys(){const L=$('keylist');L.innerHTML='';
  const row=(t,right,fixed)=>{const r=el('div','krow'+(fixed?' fixed':'')),l=document.createElement('span');l.textContent=t;r.appendChild(l);r.appendChild(right);L.appendChild(r)};
  for(const[title,items]of KLIST){const h=el('div','kh');h.textContent=title;L.appendChild(h);
    for(const[a,label]of items){const b=document.createElement('button');b.dataset.a=a;b.textContent=keyName(KB[a]);b.onclick=()=>startCapture(a,b);row(label,b)}}
  const h=el('div','kh');h.textContent='Sabit tuşlar';L.appendChild(h);
  for(const[t,k]of[['Menü / pencereyi kapat','Esc'],['Sohbet (alternatif)','Enter'],['Varsayılan eşya seçimi','Fare Tekerleği (atanmamışsa)'],['Kapı/sandık açmadan blok koy',keyName(KB.sneak)+' basılıyken Koy']]){const s=document.createElement('span');s.textContent=k;row(t,s,true)}}
$('b-keys').addEventListener('click',renderKeys);
$('b-keyreset').onclick=()=>{KB={...DEFKB};saveKB();renderKeys()};
function updateHelp(){const k=a=>keyName(KB[a]);
  $('help').textContent=mobileEnabled?'Sol alttaki tuşlarla yürü · Ekrana dokun: koy / etkileşim · Basılı tut: kır / saldır · ▲ zıpla (2 kez dokun: uç) · Ayarlar > Mobil Kontrolleri Düzenle'
   :`${k('forward')}${k('left')}${k('back')}${k('right')} yürü · ${k('jump')} zıpla · ${k('sprint')} koş · ${k('sneak')} eğil · ${k('fly')} uç · ${k('inv')} envanter · ${k('chat')} sohbet · ${k('persp')} kamera · ${k('drop')} eşya at · ${k('brk')} basılı tut: kır / saldır · ${k('use')}: koy / etkileşim`}

// ===================== Mobil kontroller (Minecraft Bedrock düzeni) =====================
const MB=[
 {id:'move',name:'Hareket (yön tuşları)'},{id:'jump',name:'Zıpla',t:'▲'},{id:'down',name:'Eğil / Uçarken aşağı in',t:'▼'},{id:'fly',name:'Uçma aç/kapat',t:'✈'},
 {id:'chat',name:'Sohbet',t:'💬'},{id:'pause',name:'Duraklat',t:'Ⅱ'},{id:'persp',name:'Kamera açısı',t:'📷'},{id:'inv',name:'Envanter',t:'···'},
 {id:'brk',name:'Kır / Saldır (isteğe bağlı)',t:'Kır'},{id:'use',name:'Koy / Etkileşim (isteğe bağlı)',t:'Koy'},{id:'drop',name:'Eşyayı yere at',t:'Q'}];
let MC={};try{MC=JSON.parse(localStorage.mcmob||'{}')}catch(e){}
const saveMob=()=>{try{localStorage.mcmob=JSON.stringify(MC)}catch(e){}};
function mbDefaults(){const w=innerWidth,h=innerHeight,hb=$('hotbar').getBoundingClientRect();
  return{move:{x:.13,y:.72,s:150,v:1},jump:{x:.9,y:.7,s:74,v:1},down:{x:.8,y:.83,s:52,v:1},fly:{x:.9,y:.42,s:48,v:0},
    chat:{x:.5-52/w,y:.07,s:40,v:1},pause:{x:.5,y:.07,s:40,v:1},persp:{x:.5+52/w,y:.07,s:40,v:1},
    inv:{x:Math.min(.97,(hb.right+30)/w),y:(hb.top+hb.height/2)/h,s:40,v:1},brk:{x:.76,y:.56,s:68,v:0},use:{x:.9,y:.56,s:68,v:0},drop:{x:.9,y:.28,s:44,v:1}}}
const mbEl={};let mbSel='move',drag=null,lastJump=0,lastMv=0,lastUp=0,mvPtr=null;
function buildMove(e){const joyMode=MC._t=='joy';e.className='mb mb-move '+(joyMode?'joy':'dpad');
  e.innerHTML=joyMode?'<i></i>':'<b data-d="u">▲</b><b data-d="l">◀</b><b data-d="c">⇧</b><b data-d="r">▶</b><b data-d="d">▼</b>'}
function layoutMobile(){const df=mbDefaults(),al=(MC._a??55)/100;$('mobile-ui').style.setProperty('--ma',al);
  for(const d of MB){const c={...df[d.id],...(MC[d.id]||{})},e=mbEl[d.id];
    e.style.left=c.x*100+'%';e.style.top=c.y*100+'%';e.style.width=e.style.height=c.s+'px';
    e.style.fontSize=Math.round(c.s*(d.id=='move'?.2:.42))+'px';
    e.style.display=(c.v||editing||(d.id=='inv'&&invOpen)||(d.id=='chat'&&chatOpen))?'':'none';e.classList.toggle('ghost',editing&&!c.v);e.classList.toggle('sel',editing&&mbSel==d.id)}}
function buildMobile(){const ui=$('mobile-ui');ui.innerHTML='';
  for(const d of MB){const e=document.createElement('div');e.dataset.id=d.id;if(d.id=='move')buildMove(e);else{e.className='mb mb-'+d.id;e.textContent=d.t}ui.appendChild(e);mbEl[d.id]=e}
  bindMobile();layoutMobile()}
function pauseGame(){state='menu';mouseL=false;mouseR=false;$('menu').style.display='flex';show('m-pause')}
function actDown(id){
  if(id=='jump'){const t=performance.now();V.jump=true;if(t-lastJump<300)press('fly',true);lastJump=t}
  else if(id=='down')V.hold=true;
  else if(id=='fly')press('fly',true);else if(id=='chat'){if(chatOpen)closeChat();else press('chat',true)}else if(id=='persp')press('persp',true);else if(id=='inv')press('inv',true);
  else if(id=='pause')pauseGame();else if(id=='brk')press('brk',true);else if(id=='use')press('use',true);else if(id=='drop')press('drop',true)}
function actUp(id){if(id=='jump')V.jump=false;else if(id=='down')V.hold=false;else if(id=='brk')press('brk',false);else if(id=='use')press('use',false)}
function moveCalc(e,ev,first){const r=e.getBoundingClientRect(),dx=ev.clientX-(r.left+r.width/2),dy=ev.clientY-(r.top+r.height/2),rad=r.width/2,now=performance.now();
  if(MC._t=='joy'){const m=rad*.6,l=Math.max(1,Math.hypot(dx,dy)),x=dx/l*Math.min(m,l),y=dy/l*Math.min(m,l);
    if(Math.hypot(x,y)<m*.2){joy.x=joy.y=0}else{joy.x=x/m;joy.y=y/m}
    e.querySelector('i').style.transform=`translate(${x}px,${y}px)`;if(first){if(now-lastMv<300)V.lock=true;lastMv=now}return}
  const arrows=e.querySelectorAll('b'),set=(k)=>arrows.forEach(b=>b.classList.toggle('on',k.includes(b.dataset.d)));
  if(Math.hypot(dx,dy)<rad*.3){joy.x=joy.y=0;set(first?'c':'');if(first)V.lock=!V.lock;return}
  const ax=Math.abs(dx),ay=Math.abs(dy),jx=ax>ay*.45?Math.sign(dx):0,jy=ay>ax*.45?Math.sign(dy):0;
  if(jy==-1&&joy.y!=-1){if(now-lastUp<320)V.lock=true;lastUp=now}
  joy.x=jx;joy.y=jy;set((jy<0?'u':jy>0?'d':'')+(jx<0?'l':jx>0?'r':''))}
function moveEnd(e){joy.x=joy.y=0;mvPtr=null;const k=e.querySelector('i');if(k)k.style.transform='';e.querySelectorAll('b').forEach(b=>b.classList.remove('on'))}
function bindMobile(){
  for(const d of MB){const e=mbEl[d.id];
    e.addEventListener('pointerdown',ev=>{ev.stopPropagation();ev.preventDefault();e.setPointerCapture(ev.pointerId);
      if(editing){mbSel=d.id;const c=mbCfg(d.id);drag={id:d.id,pid:ev.pointerId,ox:ev.clientX/innerWidth-c.x,oy:ev.clientY/innerHeight-c.y};syncPanel();layoutMobile();return}
      if(d.id=='move'){mvPtr=ev.pointerId;moveCalc(e,ev,true)}else{e.classList.add('on');actDown(d.id)}});
    e.addEventListener('pointermove',ev=>{
      if(editing){if(drag&&drag.pid==ev.pointerId){const c=MC[drag.id]??={};c.x=Math.max(.02,Math.min(.98,ev.clientX/innerWidth-drag.ox));c.y=Math.max(.03,Math.min(.97,ev.clientY/innerHeight-drag.oy));layoutMobile()}return}
      if(d.id=='move'&&mvPtr==ev.pointerId)moveCalc(e,ev,false)});
    const up=ev=>{if(editing){if(drag){drag=null;saveMob()}return}
      if(d.id=='move'){if(mvPtr==ev.pointerId)moveEnd(e)}else{e.classList.remove('on');actUp(d.id)}};
    e.addEventListener('pointerup',up);e.addEventListener('pointercancel',up)}}
const mbCfg=id=>({...mbDefaults()[id],...(MC[id]||{})});

// --- ekrana dokunma: sürükle = bak · kısa dokun = koy/etkileşim/vur · basılı tut = kır/saldır (yemek varsa ye)
const looks=new Map();
function aimMobTap(){const mt=mobTarget();if(!mt)return null;const bd=target?Math.hypot(target.hit[0]+.5-P.x,target.hit[1]+.5-(P.y+1.62),target.hit[2]+.5-P.z)-.6:99;return mt.d<=bd?mt:null}
function tapAct(){const mt=aimMobTap();if(mt){if(atkCd<=0)attackMob(mt.e);return}if(Net.on&&attackPlayers())return;doUse()}
document.addEventListener('pointerdown',e=>{if(!mobileEnabled||e.target!==renderer.domElement||!canAct())return;
  const g={x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t0:performance.now(),moved:false,hold:false,act:null};
  g.timer=setTimeout(()=>{if(!g.moved&&looks.get(e.pointerId)===g&&canAct()){g.hold=true;g.act=foodOf(held())?'use':'brk';press(g.act,true)}},320);
  looks.set(e.pointerId,g)});
document.addEventListener('pointermove',e=>{const g=looks.get(e.pointerId);if(!g||!canAct())return;
  if(Math.hypot(e.clientX-g.x0,e.clientY-g.y0)>10)g.moved=true;
  P.yaw-=(e.clientX-g.x)*sens*2.4;P.pitch=Math.max(-1.5,Math.min(1.5,P.pitch-(e.clientY-g.y)*sens*2.4));g.x=e.clientX;g.y=e.clientY});
const lookEnd=e=>{const g=looks.get(e.pointerId);if(!g)return;clearTimeout(g.timer);looks.delete(e.pointerId);
  if(g.hold)press(g.act,false);else if(!g.moved&&e.type=='pointerup'&&performance.now()-g.t0<320&&canAct())tapAct()};
document.addEventListener('pointerup',lookEnd);document.addEventListener('pointercancel',lookEnd);

// --- mobil düzenleme modu
function syncPanel(){const c=mbCfg(mbSel);$('me-sel').value=mbSel;$('me-vis').checked=!!c.v;$('me-size').value=c.s;$('me-alpha').value=MC._a??55}
function startEdit(){editing=true;mouseL=mouseR=false;document.body.classList.add('editing');$('menu').style.display='none';$('medit').hidden=false;
  const sel=$('me-sel');sel.innerHTML='';MB.forEach(d=>{const o=document.createElement('option');o.value=d.id;o.textContent=d.name;sel.appendChild(o)});
  mbSel='move';syncPanel();layoutMobile()}
function endEdit(){editing=false;document.body.classList.remove('editing');$('medit').hidden=true;$('menu').style.display='flex';saveMob();layoutMobile();show('m-set')}
$('b-mobedit').onclick=startEdit;$('me-done').onclick=endEdit;
$('me-sel').onchange=e=>{mbSel=e.target.value;syncPanel();layoutMobile()};
$('me-vis').onchange=e=>{(MC[mbSel]??={}).v=e.target.checked?1:0;layoutMobile();saveMob()};
$('me-size').oninput=e=>{(MC[mbSel]??={}).s=+e.target.value;layoutMobile()};$('me-size').onchange=saveMob;
$('me-alpha').oninput=e=>{MC._a=+e.target.value;layoutMobile()};$('me-alpha').onchange=saveMob;
$('me-reset').onclick=()=>{delete MC[mbSel];syncPanel();layoutMobile();saveMob()};
const moveTxt=()=>$('b-movetype').textContent='Hareket: '+(MC._t=='joy'?'Joystick':'Yön Tuşları');
$('b-movetype').onclick=()=>{MC._t=MC._t=='joy'?'dpad':'joy';joy.x=joy.y=0;buildMove(mbEl.move);layoutMobile();moveTxt();saveMob()};
addEventListener('resize',layoutMobile);
setInterval(()=>{const m=mbEl.move;if(m)m.classList.toggle('lock',!!V.lock)},100);

// --- mobil / PC modu
function syncSetButtons(){$('b-keys').style.display=mobileEnabled?'none':'';$('b-mobedit').style.display=mobileEnabled?'':'none';$('b-movetype').style.display=mobileEnabled?'':'none';updateHelp()}
function setMobile(v){mobileEnabled=!!v;document.body.classList.toggle('mobile',mobileEnabled);try{localStorage.mobile=mobileEnabled?'1':'0'}catch(e){}$('s-mobile').checked=mobileEnabled;syncSetButtons();if(mobileEnabled&&typeof goFullscreen=='function')goFullscreen();else if(mobileEnabled)lockLandscape()}
$('s-mobile').onchange=e=>setMobile(e.target.checked);
buildMobile();moveTxt();
{let m=null;try{m=localStorage.getItem('mobile')}catch(e){}
 setMobile(m===null?(matchMedia('(pointer:coarse)').matches&&'ontouchstart' in window):m==='1')}


// ===================== Minecraft tarzı ana menü başlığı =====================
// Harfler 5x7 piksel; taş dokulu, kenarları aydınlık/koyu, arkasında kalın "derinlik" gölgesi ve siyah dış çizgi.
(function menuLogo(){
  const F={B:['11110','10001','10001','11110','10001','10001','11110'],E:['11111','10000','10000','11110','10000','10000','11111'],
    L:['10000','10000','10000','10000','10000','10000','11111'],J:['00111','00010','00010','00010','10010','10010','01100'],
    C:['01111','10000','10000','10000','10000','10000','01111'],R:['11110','10001','10001','11110','10100','10010','10001'],
    A:['01110','10001','10001','11111','10001','10001','10001'],F:['11111','10000','10000','11110','10000','10000','10000'],
    T:['11111','00100','00100','00100','00100','00100','00100']};
  const TXT='BELEJCRAFT',S=8,DEP=7,PAD=4,cells=new Set();let cx=0;
  for(const ch of TXT){F[ch].forEach((row,y)=>[...row].forEach((v,x)=>{if(v=='1')cells.add((cx+x)+','+y)}));cx+=6}
  const cw=cx-1,W=cw*S+DEP+PAD*2,Hh=7*S+DEP+PAD*2,c=document.createElement('canvas');c.width=W;c.height=Hh;
  const g=c.getContext('2d');g.imageSmoothingEnabled=false;
  const has=(x,y)=>cells.has(x+','+y);let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const list=[...cells].map(k=>k.split(',').map(Number));
  g.fillStyle='#000';for(let k=0;k<=DEP;k++)for(const[x,y]of list)g.fillRect(PAD+x*S+k-2,PAD+y*S+k-2,S+4,S+4);   // siyah dış çizgi
  for(let k=DEP;k>=1;k--){g.fillStyle=k>DEP*.5?'#2f2f2f':'#3d3d3d';for(const[x,y]of list)g.fillRect(PAD+x*S+k,PAD+y*S+k,S,S)}      // derinlik
  for(const[x,y]of list){const v=(rnd()-.5)*26,b=Math.round(138+v),X=PAD+x*S,Y=PAD+y*S;
    g.fillStyle=`rgb(${b},${b},${b})`;g.fillRect(X,Y,S,S);
    for(let i=0;i<3;i++){const d=Math.round(b+(rnd()-.5)*40);g.fillStyle=`rgb(${d},${d},${d})`;g.fillRect(X+Math.floor(rnd()*6),Y+Math.floor(rnd()*6),2,2)}  // taş benekleri
    if(!has(x,y-1)){g.fillStyle='#d4d4d4';g.fillRect(X,Y,S,2)}if(!has(x-1,y)){g.fillStyle='#c0c0c0';g.fillRect(X,Y,2,S)}                  // aydınlık kenar
    if(!has(x,y+1)){g.fillStyle='#6a6a6a';g.fillRect(X,Y+S-2,S,2)}if(!has(x+1,y)){g.fillStyle='#777';g.fillRect(X+S-2,Y,2,S)}}               // koyu kenar
  const h=document.querySelector('#menu h1');if(!h)return;h.textContent='';h.setAttribute('aria-label','BeleJCraft');h.classList.add('mclogo');h.appendChild(c)})();
