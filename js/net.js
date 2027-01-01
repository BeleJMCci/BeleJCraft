const Net = {
  on:false, admin:false, id:Math.random().toString(36).slice(2,10), base:'', others:{}, m:{}, d:{}, busy:0,
  sleepSerial:0, ownerKey:(()=>{try{const u=new URL(location.href),k=u.searchParams.get('__owner')||'';if(k){sessionStorage.bj_owner=k;u.searchParams.delete('__owner');history.replaceState(null,'',u.pathname+u.search+u.hash)}return k||sessionStorage.bj_owner||''}catch{return ''}})(),
  dev:(()=>{try{const d=(document.cookie.match(/(?:^|; )bj_dev=([^;]+)/)||[])[1]||localStorage.bj_dev||Math.random().toString(36).slice(2)+Date.now().toString(36);localStorage.bj_dev=d;document.cookie='bj_dev='+d+'; path=/; max-age=315360000; SameSite=Lax';return d}catch{return Math.random().toString(36).slice(2)}})(),
  banned(b){this.on=false;clearInterval(this.iv);try{this.ws&&this.ws.close()}catch(e){}try{document.exitPointerLock()}catch(e){}if(window.BeleSes)BeleSes.game(false);
    const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:2147483647;background:#1b1b1b;color:#eee;font:18px system-ui;white-space:pre-wrap;padding:24px';
    d.textContent='BeleJCraft Sunucudan Atılma Nedeni:\nSebep: '+b.reason+'\nSunucu Bilgileri: '+b.server;document.body.replaceChildren(d);
    let n=0;const base=this.base;setInterval(()=>fetch(base+'/info').then(()=>n=0).catch(()=>{if(++n>1)d.textContent=''}),2000)},
  msgs:[], actions:[], mobs:[], health:20, dead:false, commandReady:false, since:0, out:[], tpN:0, token:'', chatSeen:new Set(), wvAck:0, lastInv:'',
  // Aktarım: önce WebSocket (tek kalıcı bağlantı), olmazsa zaman aşımlı HTTP. Takılan istek artık oyunu sonsuza dek kilitlemez.
  async post(data) {
    if(this.ws&&this.ws.readyState===1){
      return new Promise((ok,no)=>{
        const t=setTimeout(()=>{this.pend=null;try{this.ws.close()}catch(e){}no(Error('ws zaman aşımı'))},6000);
        this.pend={ok:v=>{clearTimeout(t);ok(v)},no:e=>{clearTimeout(t);no(e)}};
        try{this.ws.send(JSON.stringify(data))}catch(e){clearTimeout(t);this.pend=null;no(e)}});
    }
    this.wsRetry();
    const ac=new AbortController(),to=setTimeout(()=>ac.abort(),6000);
    try{
      const r=await fetch(this.base+'/sync',{method:'POST',headers:this.hdr(true),body:JSON.stringify(data),signal:ac.signal});
      if(r.status===401){clearInterval(this.iv);this.on=false;document.exitPointerLock();location.reload();throw Error('auth');}
      return await r.json();
    }finally{clearTimeout(to)}
  },
  wsOpen() {
    return new Promise(res=>{
      let ws;try{ws=new WebSocket(this.base.replace(/^http/,'ws')+'/ws'+(this.token?'?t='+encodeURIComponent(this.token):''))}catch(e){return res(false)}
      const fin=v=>{clearTimeout(t);res(v)},t=setTimeout(()=>{try{ws.close()}catch(e){}fin(false)},4000);
      ws.onopen=()=>{this.ws=ws;fin(true)};
      ws.onmessage=ev=>{const p=this.pend;this.pend=null;if(p){let j;try{j=JSON.parse(ev.data)}catch(e){return p.no(e)}p.ok(j)}};
      ws.onclose=ws.onerror=()=>{if(this.ws===ws){this.ws=null;if(this.pend){const p=this.pend;this.pend=null;p.no(Error('ws kapandı'))}}fin(false)};
    });
  },
  wsRetry() { const n=Date.now(); if(this.wsTry&&n-this.wsTry<8000)return; this.wsTry=n; if(this.on&&!this.ws)this.wsOpen(); },
  hdr(json) { const h={}; if(json)h['Content-Type']='application/json'; if(this.token)h['X-Auth']=this.token; return h; },
  async join(base,name,password) {
    this.base=base.replace(/\/$/,''); this.name=name.trim(); this.password=password||'';
    if(!this.name) throw Error('İsim zorunlu');
    // Şifreli (internet) sunucu: gerekirse 20 karakterlik şifre sorulur
    const pr=await fetch(this.base+'/info',{headers:this.hdr()});
    if(pr.status===403){const j=await pr.json().catch(()=>({}));if(j.ban){this.banned(j.ban);return}}
    if(pr.status===401){
      const pw=prompt('Bu sunucu şifreli. Sunucu ekranındaki 20 karakterlik şifreyi gir:');
      if(!pw) throw Error('Şifre gerekli');
      const a=await fetch(this.base+'/__auth',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({pw})});
      const j=await a.json().catch(()=>({}));
      if(!j.ok) throw Error(j.msg||'Şifre yanlış');
      this.token=j.token;
    }
    this.on=true; this.wsTry=Date.now(); await this.wsOpen(); await this.tick(); this.iv=setInterval(()=>this.tick(),100);
    document.getElementById('loc').style.display='block';
  },
  async tick() {
    if(this.busy||!this.on)return;
    this.busy=1; const say=this.msgs, actions=this.actions, out=this.out;
    this.msgs=[]; this.actions=[]; this.out=[];
    try {
      // Envanter anlık görüntüsü yalnızca değişince gönderilir; sunucu dayanıklılığı/sıvı işlemlerini bu yansıma üzerinde DOĞRULAR.
      const inv=slots.map(s=>s?[s.id,s.n,s.d||0]:0),invStr=JSON.stringify(inv),sendInv=invStr!==this.lastInv,chStr=JSON.stringify(storage);
      const arm=armorSlots.map(s=>s?[s.id,s.n,s.d||0]:0);
      const r=await this.post({id:this.id,name:this.name,x:P.x,y:P.y,z:P.z,yaw:P.yaw,pitch:P.pitch,sneak:sneakHeld(),swg:swingSeq,held:held(),say,actions,edits:out,dim:typeof DIM!=='undefined'?DIM:0,since:this.since,...(chStr!==this.lastCh?{chests:storage}:{}),cv:this.cv,cs:this.cs,ack:this.tpN,sel,cr:creative,wv:this.wvAck,ownerKey:this.ownerKey,dev:this.dev,password:this.password||'',...(sendInv?{inv}:{}),arm});
      if(sendInv)this.lastInv=invStr;this.lastCh=chStr;
      this.handle(r);
    } catch(e) { this.out=out.concat(this.out); this.msgs=say.concat(this.msgs); this.actions=actions.concat(this.actions); }
    this.busy=0;
  },
  handle(r) {
    if(r.portal&&typeof switchDimension==='function'){
      const to=r.portal.dim|0;if(to!==DIM)switchDimension(to);
      if(Number.isFinite(r.portal.x)){P.x=r.portal.x;P.y=r.portal.y;P.z=r.portal.z;P.vx=P.vy=P.vz=0}
      if(typeof portalCooldown!=='undefined'){portalCooldown=5;portalTimer=0}
      if(typeof toast==='function')toast((typeof dimLabel==='function'?dimLabel(DIM):('boyut '+DIM))+' boyutuna geçildi');
      if(typeof stream==='function')stream(40);
    }
    if(r.seed!==undefined&&r.seed!==SEED)resetWorld(r.seed);
    if(r.ban){this.banned(r.ban);return;}
    if(r.kick){if(r.warn){try{sessionStorage.bj_warn=r.warn}catch(e){}}clearInterval(this.iv);this.on=false;try{this.ws&&this.ws.close()}catch(e){}document.exitPointerLock();try{if(r.reason)sessionStorage.kick=r.reason}catch(e){}location.reload();return;}
    this.admin=!!r.admin;this.commandReady=!!r.commandReady;
    if(typeof r.cr==='boolean'&&creative!==r.cr){creative=r.cr;if(!creative)P.fly=false;modeTxt();apply();drawHot();hud();}
    if(Number.isFinite(r.dayTick)){worldTicks=r.dayTick;dayNightTick(0)}if(Number.isFinite(r.sleepSerial)&&r.sleepSerial>this.sleepSerial){this.sleepSerial=r.sleepSerial;sleeping=false;sleepTimer=0;sleepTarget=null;toast('Sabah oldu!')}else if(sleeping&&r.sleeping===false){sleeping=false;sleepTimer=0;sleepTarget=null;toast('Yatakta uyuyamadın. Gece olduğundan ve yatağın yerinde olduğundan emin ol.')} this.health=r.health??20; this.since=r.n??this.since;this.mobs=r.mobs||[];if(r.itemMeta&&typeof r.itemMeta==='object')window._itemMeta=Object.assign(window._itemMeta||{},r.itemMeta);
    (r.give||[]).forEach(g=>{const i=g[0],n=g[1],d=g[2],free=g[3];if(free){window._itemMeta=window._itemMeta||{};window._itemMeta[i]=Object.assign(window._itemMeta[i]||{},{free:true})}addItem(i,n,d)});this.dead=!!r.dead;if(!this.dead)rspPend=false;syncItems(r.items||[]);if(r.deaths!==undefined){if(this.deaths!==undefined&&r.deaths>this.deaths)onRespawn();this.deaths=r.deaths}
    if(r.chests){storage={...r.chests};this.lastCh=JSON.stringify(storage)}if(r.cv!==undefined)this.cv=r.cv;if(r.ct!==undefined)this.cs=r.ct;
    // Sunucu envanter yamaları (aşınma, kırılma, sıvı dönüşümü): sunucu doğrular, istemci uygular.
    if(r.wv!==undefined){if(r.wv<this.wvAck)this.wvAck=r.wv;
      for(const p of r.inv||[])if(p.v>this.wvAck)slots[p.s]=p.id?(p.d>0?{id:p.id,n:p.n,d:p.d}:{id:p.id,n:p.n}):null;
      if(r.wv>this.wvAck){this.wvAck=r.wv;this.lastInv='';drawHot();if(invOpen)renderInv()}}
    for(const t of r.notes||[])toast(t);
    for(const e of r.edits||[]) { const x=e[0],y=e[1],z=e[2],b=e[3],ed=e.length>4?e[4]:0;
      if(typeof DIM!=='undefined'&&ed!==DIM){if(typeof dimEdits!=='undefined')dimEdits[ed|0].set(x+','+y+','+z,b|0);continue}
      world.set(x,y,z,b); if(typeof dimEdits!=='undefined')dimEdits[DIM].set(x+','+y+','+z,b|0); if(typeof worldEdits!=='undefined')worldEdits.set(x+','+y+','+z,b|0);
      const cx=x>>4,cz=z>>4; if(meshes.has(world.k(cx,cz)))loadChunk(cx,cz); }
    // Konum yalnızca sunucu ışınlama/ölme gönderdiğinde değişir.
    // Eskiden her yanıttaki gecikmeli konum uygulandığı için karakter sürekli geri ışınlanıyordu.
    if(r.kb&&!creative){P.kx=r.kb.x;P.kz=r.kb.z;if(P.ground){P.vy=r.kb.y;P.ground=false}}
    if(r.tp&&r.tp.n>this.tpN){this.tpN=r.tp.n;P.x=r.tp.x;P.y=r.tp.y;P.z=r.tp.z;P.vx=P.vy=P.vz=0;if(typeof fallPeak!=='undefined')fallPeak=P.y;}
    for(const m of r.chat||[]) { const k=m.t+'|'+m.from+'|'+m.text; if(!this.chatSeen.has(k)){this.chatSeen.add(k);addChat(m);} }
    this.others={}; for(const id in r.players)if(id!==this.id)this.others[id]=r.players[id];
  },
  render() {
    if(!this.on)return;
    const loc=document.getElementById('loc');
    for(const id in this.others) {
      const o=this.others[id]; let m=this.m[id];
      if(!m){const color=new THREE.Color().setHSL(hash(id.charCodeAt(0),id.charCodeAt(1)),.7,.55);m=makePlayerModel(color);scene.add(m);this.m[id]=m;m.position.set(o.x,o.y,o.z);}
      let d=this.d[id];if(!d)d=this.d[id]=loc.appendChild(document.createElement('i'));
      // Ölü oyuncu: yeniden doğana kadar model ve locator göstergesi gizli kalır.
      if(o.dead){d.style.display='none';if(!m.userData.deathT){m.userData.deathT=.0001;m.userData.deathFx=typeof deathDust==='function'?deathDust(m.position.x,m.position.y,m.position.z):null}m.userData.deathT+=.016;m.visible=m.userData.deathT<.25;m.rotation.z=-Math.min(Math.PI/2,m.userData.deathT/.08*Math.PI/2);if(m.userData.deathFx){const fx=m.userData.deathFx;fx.t+=.016;for(const q of fx.group.children){q.position.addScaledVector(q.userData.v,.016);q.material.opacity=Math.max(0,.75-fx.t*2.5)}if(fx.t>=.25){scene.remove(fx.group);m.userData.deathFx=null}}continue}else{m.userData.deathT=0;m.rotation.z=0;m.visible=true;d.style.display='';}
      const u=m.userData,now=performance.now(),dt=Math.min(.1,Math.max(.001,(now-(u.lt||now))/1000));u.lt=now;
      const px=m.position.x,pz=m.position.z;m.position.lerp(new THREE.Vector3(o.x,o.y,o.z),.35);m.rotation.y=o.yaw;m.scale.y=o.sneak?.72:1;
      const spd=Math.min(8,Math.hypot(m.position.x-px,m.position.z-pz)/dt);
      if(o.swg!==undefined&&o.swg!==u.swg){if(u.swg!==undefined)u.st=0;u.swg=o.swg}
      let sw=-1;if(u.st>=0){u.st+=dt/.32;if(u.st>=1)u.st=-1;sw=u.st}
      animPlayer(m,spd,dt,sw,o.pitch||0);
      tintPlayer(m,o.hurt);m.rotation.z=o.sleep?1.35:0;
      m.userData.held.visible=!!o.held;updateHeldMesh(m.userData.held,o.held||0);
      if(typeof applyArmorVisual==='function'){const arm=(o.arm||[]).map(x=>x?{id:x[0]||x.id,n:x[1]||1,d:x[2]||0}:null);applyArmorVisual(m,arm);}
      let df=Math.atan2(-(o.x-P.x),-(o.z-P.z))-P.yaw;df=Math.atan2(Math.sin(df),Math.cos(df));
      const f=Math.max(-1,Math.min(1,-df/(Math.PI/3)));
      d.style.left=(50+f*48)+'%';d.style.background='#7fd';d.style.opacity=Math.abs(f)>=1 ? .5 : 1;
      d.dataset.n=o.name;d.textContent=o.y-P.y>3?'▲':o.y-P.y<-3?'▼':'';
    }
    for(const id in this.m)if(!this.others[id]){scene.remove(this.m[id]);delete this.m[id];if(this.d[id])this.d[id].remove();delete this.d[id];}
  }
};

// /kick uyarısı: sayfa yeniden yüklendikten sonra ekranda gösterilir
try{if(sessionStorage.bj_warn){const d=document.createElement('div'),p=document.createElement('p'),b=document.createElement('button');
  d.style.cssText='position:fixed;inset:0;z-index:2147483647;background:#000e;color:#fff;font:20px system-ui;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:24px;text-align:center';
  p.style.whiteSpace='pre-wrap';p.textContent='Sunucudan atıldın\n\n'+sessionStorage.bj_warn;b.textContent='Tamam';b.onclick=()=>d.remove();d.append(p,b);document.body.appendChild(d);sessionStorage.removeItem('bj_warn')}}catch(e){}
