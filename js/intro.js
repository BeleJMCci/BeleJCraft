// BeleJCraft açılış gösterisi (canvas efektleri). Harf animasyonu CSS'te (style.css → #slogo), ilerleme çubuğu ui.js'te kalır.
// Burada: dönen ışık huzmeleri · oyunun kendi blok dokularıyla izometrik küp yağmuru · zeminden yükselen arazi ·
// harf inişlerinde toz / şok dalgası / titreşim · kor parçacıkları · çıkışta patlama ve arazinin çöküşü.
// Dış bağımlılık yok; dokular yüklenemezse renkli doku üretilir. Atlamak için dokun/tuşa bas (ui.js dünya hazır olunca kapatır).
(function(){
  const sp=document.getElementById('splash'),cv=document.getElementById('sfx'),ui=document.getElementById('sui'),logo=document.getElementById('slogo');
  const IF=window.IntroFx={skipped:false,burst(){},ready:false};
  if(!sp||!cv||!ui||getComputedStyle(sp).display==='none')return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){cv.remove();return}
  const g=cv.getContext('2d');let W=0,H=0,DPR=1;
  const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const eBack=t=>{const c=1.5,u=t-1;return 1+(c+1)*u*u*u+c*u*u},eOut=t=>1-Math.pow(1-t,3);

  // ---------- dokular (oyunun gerçek blok görselleri) ----------
  const NAMES=['cimen_ust','cimen_yan','toprak','tas','altin_cevheri','elmas_cevheri','tugla','lav','odun_ust','odun_yan'];
  const FB={cimen_ust:'#5fae3a',cimen_yan:'#7a5230',toprak:'#7a5230',tas:'#8a8a8a',altin_cevheri:'#b9a24a',elmas_cevheri:'#4fc9c2',tugla:'#9a4a3a',lav:'#ff7a10',odun_ust:'#b08850',odun_yan:'#6b4a26'};
  const T={};let loaded=0,sprites=null,terr=null,terrH=0,cols=[],B=48;
  function fake(n){const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d');x.fillStyle=FB[n];x.fillRect(0,0,16,16);
    for(let i=0;i<40;i++){x.fillStyle=Math.random()<.5?'#0003':'#fff2';x.fillRect(rnd(0,16)|0,rnd(0,16)|0,2,2)}return c}
  NAMES.forEach(n=>{const im=new Image();im.onload=()=>{T[n]=im;fin()};im.onerror=()=>{T[n]=fake(n);fin()};im.src='gorseller/bloklar/'+n+'.png'});
  function fin(){if(++loaded===NAMES.length){buildSprites();buildTerrain();IF.ready=true}}

  // izometrik küp: üst yüz + iki yan yüz, dokular afin dönüşümle (piksel kalitesi korunur)
  function cube(top,side,a){const h=Math.round(a*1.12),c=document.createElement('canvas');c.width=2*a;c.height=a+h;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
    const st=top.width||16,ss=side.width||16;
    x.setTransform(a/st,a/(2*st),-a/st,a/(2*st),a,0);x.drawImage(top,0,0);
    x.setTransform(a/ss,a/(2*ss),0,h/ss,0,a/2);x.drawImage(side,0,0);
    x.setTransform(a/ss,-a/(2*ss),0,h/ss,a,a);x.drawImage(side,0,0);
    x.setTransform(1,0,0,1,0,0);
    x.fillStyle='rgba(0,0,0,.22)';x.beginPath();x.moveTo(0,a/2);x.lineTo(a,a);x.lineTo(a,a+h);x.lineTo(0,a/2+h);x.fill();
    x.fillStyle='rgba(0,0,0,.45)';x.beginPath();x.moveTo(a,a);x.lineTo(2*a,a/2);x.lineTo(2*a,a/2+h);x.lineTo(a,a+h);x.fill();
    x.fillStyle='rgba(255,255,255,.10)';x.beginPath();x.moveTo(a,0);x.lineTo(2*a,a/2);x.lineTo(a,a);x.lineTo(0,a/2);x.fill();
    x.strokeStyle='rgba(0,0,0,.4)';x.lineWidth=1;x.beginPath();x.moveTo(.5,a/2);x.lineTo(a,0.5);x.lineTo(2*a-.5,a/2);x.lineTo(2*a-.5,a/2+h);x.lineTo(a,a+h-.5);x.lineTo(.5,a/2+h);x.closePath();x.moveTo(.5,a/2);x.lineTo(a,a);x.lineTo(2*a-.5,a/2);x.moveTo(a,a);x.lineTo(a,a+h);x.stroke();
    return c}
  function buildSprites(){const m=(t,s)=>cube(T[t],T[s],16);
    sprites=[m('cimen_ust','cimen_yan'),m('toprak','toprak'),m('tas','tas'),m('altin_cevheri','altin_cevheri'),m('elmas_cevheri','elmas_cevheri'),m('tugla','tugla'),m('lav','lav'),m('odun_ust','odun_yan')]}

  // ---------- arazi (yandan görünüş; kırmızı atmosfere boyanır) ----------
  function buildTerrain(){if(!T.tas)return;B=clamp(Math.round(W/20),36,72);const n=Math.ceil(W/B),maxRows=Math.max(2,Math.floor(H*.27/B));
    cols=[];let rows=1;for(let i=0;i<n;i++){let r=Math.round(2+Math.sin(i*.5)*.9+Math.sin(i*1.35+2)*.7+rnd(0,.5));r=clamp(r,2,maxRows);cols.push({h:r,t0:.2+(i/n)*.95+rnd(0,.18)});rows=Math.max(rows,r)}
    terrH=rows*B;terr=document.createElement('canvas');terr.width=n*B;terr.height=terrH;const x=terr.getContext('2d');x.imageSmoothingEnabled=false;
    cols.forEach((c,i)=>{for(let r=0;r<c.h;r++){let t=r===0?'cimen_yan':r<3?'toprak':'tas';
        if(r>=3&&Math.random()<.13)t=Math.random()<.3?'elmas_cevheri':'altin_cevheri';
        const im=T[t],y=terrH-c.h*B+r*B;x.drawImage(im,0,0,im.width||16,im.height||16,i*B,y,B,B)}});
    x.globalCompositeOperation='source-atop';x.fillStyle='rgba(150,0,22,.32)';x.fillRect(0,0,terr.width,terrH);
    const gr=x.createLinearGradient(0,0,0,terrH);gr.addColorStop(0,'rgba(40,0,8,0)');gr.addColorStop(1,'rgba(40,0,8,.72)');x.fillStyle=gr;x.fillRect(0,0,terr.width,terrH);
    x.globalCompositeOperation='source-over'}

  // ---------- sahne durumu ----------
  const cubes=[],parts=[],rings=[],embers=[];let t0=0,last=0,shake=0,ended=0,sinkT=0,landed=new Set();
  function spawnCube(init){const r=Math.random(),layer=r<.42?0:r<.8?1:2,sc=[1,2,3][layer];
    let x=rnd(0,W);if(layer===2)x=Math.random()<.5?rnd(-20,W*.2):rnd(W*.8,W+20);
    cubes.push({s:Math.floor(Math.random()*8),layer,sc,x,y:init?rnd(-H*.1,H*.9):rnd(-140,-40),vy:[55,95,150][layer]*rnd(.75,1.25),al:[.32,.55,.88][layer],ph:rnd(0,6.28),sw:rnd(6,22)})}
  function emb(init){embers.push({x:rnd(0,W),y:init?rnd(H*.5,H):H+8,vy:-rnd(22,70),ph:rnd(0,6.28),sz:Math.random()<.5?3:2,l:rnd(2.2,4.2),a:init?rnd(0,2):0,c:['#ffd23f','#ff9b2f','#fff2b0'][Math.floor(Math.random()*3)]})}
  function dust(x,y,n,spd,cols2){for(let i=0;i<n;i++){const an=rnd(-Math.PI,0),v=rnd(.3,1)*spd;parts.push({x:x+rnd(-8,8),y,vx:Math.cos(an)*v,vy:Math.sin(an)*v*.9,l:rnd(.4,.8),a:0,sz:Math.random()<.5?4:6,c:cols2[Math.floor(Math.random()*cols2.length)],g:520})}}
  function ring(x,y,mx,life){rings.push({x,y,mx,l:life,a:0})}

  function size(){DPR=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);buildTerrain()}
  addEventListener('resize',size);size();
  const initN=Math.round(clamp(W*H/52000,10,26));for(let i=0;i<initN;i++)spawnCube(true);for(let i=0;i<24;i++)emb(true);

  // harf inişleri: CSS animasyonundaki iniş anına (≈ gecikme + .33 sn) toz, şok dalgası ve titreşim
  const letters=[...logo.querySelectorAll('span')];
  letters.forEach((sEl,i)=>setTimeout(()=>{if(ended||!sp.isConnected)return;const r=sEl.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height*.84;
    dust(x,y,9,150,['#fff','#ffd0d3','#ffe36a']);ring(x,y,r.width*1.3,.45);shake=Math.max(shake,3.2+i*.1)},(.15+i*.08+.33)*1000+40));

  function draw(now){
    if(!sp.isConnected)return;requestAnimationFrame(draw);
    if(!t0){t0=now;last=now}
    const dt=Math.min(.05,(now-last)/1000),t=(now-t0)/1000;last=now;
    g.setTransform(DPR,0,0,DPR,0,0);g.clearRect(0,0,W,H);g.imageSmoothingEnabled=false;
    const cx=W/2,cy=H*.42;
    // ışık huzmeleri
    {const a=eOut(clamp((t-.2)/1.2,0,1))*(ended?1.6:1),R=Math.hypot(W,H)*.75;
      g.save();g.translate(cx,cy);g.rotate(t*.09);const gr=g.createRadialGradient(0,0,0,0,0,R);
      gr.addColorStop(0,`rgba(255,235,200,${.30*a})`);gr.addColorStop(1,'rgba(255,235,200,0)');g.fillStyle=gr;
      const n=14,w=Math.PI/n*.55;for(let k=0;k<n;k++){const an=k*2*Math.PI/n;g.beginPath();g.moveTo(0,0);g.arc(0,0,R,an,an+w);g.closePath();g.fill()}g.restore()}
    // yağan küpler (uzak + orta katmanlar arazinin arkasında, yakın katman önünde)
    if(sprites){while(cubes.length<initN&&!ended)spawnCube(false);
      for(const c of cubes){c.y+=c.vy*dt*(ended?3:1)}
      for(let i=cubes.length-1;i>=0;i--)if(cubes[i].y>H+120)cubes.splice(i,1);
      const dc=l=>{for(const c of cubes){if(c.layer!==l)continue;const s=sprites[c.s],w=s.width*c.sc,h=s.height*c.sc;g.globalAlpha=c.al*(ended?Math.max(0,1-(t-ended)*1.6):1);g.drawImage(s,Math.round(c.x+Math.sin(t*.8+c.ph)*c.sw-w/2),Math.round(c.y-h/2),w,h)}g.globalAlpha=1};
      dc(0);dc(1)}
    // arazi
    if(terr){const sink=ended?clamp((t-sinkT)/.7,0,1):0;
      for(let i=0;i<cols.length;i++){const c=cols[i],e=eBack(clamp((t-c.t0)/.55,0,1)),colH=c.h*B,dy=H-colH+(1-e)*(colH+40)+sink*sink*(terrH+80);
        if(e<=0&&!sink)continue;g.drawImage(terr,i*B,terrH-colH,B,colH,i*B,Math.round(dy),B,colH)}}
    // kor parçacıkları
    for(let i=embers.length-1;i>=0;i--){const p=embers[i];p.a+=dt;p.y+=p.vy*dt;p.x+=Math.sin(t*1.6+p.ph)*14*dt;
      if(p.a>p.l||p.y<-10){embers.splice(i,1);if(!ended)emb(false);continue}
      g.globalAlpha=Math.sin(p.a/p.l*Math.PI)*.9;g.fillStyle=p.c;g.fillRect(Math.round(p.x),Math.round(p.y),p.sz,p.sz)}g.globalAlpha=1;
    if(sprites){for(const c of cubes){if(c.layer!==2)continue;const s=sprites[c.s],w=s.width*c.sc,h=s.height*c.sc;g.globalAlpha=c.al*(ended?Math.max(0,1-(t-ended)*1.6):1);g.drawImage(s,Math.round(c.x+Math.sin(t*.8+c.ph)*c.sw-w/2),Math.round(c.y-h/2),w,h)}g.globalAlpha=1}
    // şok dalgaları
    for(let i=rings.length-1;i>=0;i--){const r=rings[i];r.a+=dt;if(r.a>r.l){rings.splice(i,1);continue}const k=r.a/r.l;
      g.globalAlpha=(1-k)*.7;g.strokeStyle='#fff';g.lineWidth=3*(1-k)+1;g.beginPath();g.ellipse(r.x,r.y,r.mx*eOut(k),r.mx*eOut(k)*.28,0,0,6.283);g.stroke()}g.globalAlpha=1;
    // toz / patlama parçacıkları
    for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.a+=dt;if(p.a>p.l){parts.splice(i,1);continue}
      p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;g.globalAlpha=1-p.a/p.l;g.fillStyle=p.c;g.fillRect(Math.round(p.x),Math.round(p.y),p.sz,p.sz)}g.globalAlpha=1;
    // titreşim
    if(!ended){if(shake>.15){ui.style.transform=`translate(${rnd(-shake,shake).toFixed(1)}px,${rnd(-shake,shake).toFixed(1)}px)`;shake*=Math.pow(.02,dt)}else if(shake){shake=0;ui.style.transform=''}}
  }
  requestAnimationFrame(draw);

  IF.burst=function(){if(ended)return;const now=performance.now();ended=Math.max(.01,(now-t0)/1000);sinkT=ended;shake=0;ui.style.transform='';
    const r=logo.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
    for(let i=0;i<80;i++){const an=rnd(0,6.283),v=rnd(160,620);parts.push({x:x+rnd(-r.width/3,r.width/3),y:y+rnd(-10,10),vx:Math.cos(an)*v,vy:Math.sin(an)*v-120,l:rnd(.5,.95),a:0,sz:Math.random()<.5?4:6,c:['#fff','#ffe36a','#ffb23f','#ffd0d3'][Math.floor(Math.random()*4)],g:380})}
    ring(x,y,Math.max(W,H)*.45,.7);ring(x,y,Math.max(W,H)*.3,.5)};

  // dokun / tuşla atla (ui.js yalnızca dünya hazırsa ve ilk saniyeden sonra dikkate alır)
  const skip=()=>{if((performance.now()-t0)/1000>1)IF.skipped=true};
  addEventListener('pointerdown',skip);addEventListener('keydown',skip);
})();
