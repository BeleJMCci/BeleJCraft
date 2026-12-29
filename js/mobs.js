// Ortak canlı simülasyonu: tek oyunculu ve sunucu tarafında aynı dosya kullanılır.
const MOBS={cow:{hp:10,sp:1.25},sheep:{hp:8,sp:1.3},chicken:{hp:4,sp:1.1}};
const CUSTOM_MOBS=GORSEL.cfg.canlilar||{};
const HAS_CUSTOM_SPAWN=Object.values(CUSTOM_MOBS).some(d=>d&&d.dogal_spawn&&Math.max(0,Math.min(100,+d.spawn_sikligi||0))>0);
const MOB_BLOCKS=GORSEL.cfg.bloklar||{};
for(const [key,type] of [['cowBody','cow'],['wool','sheep']]){const d=(GORSEL.cfg.moblar||{})[key];if(d&&typeof d==='object')MOBS[type]={hp:Math.max(1,+d.can||MOBS[type].hp),sp:Math.max(0,+d.hiz||MOBS[type].sp)}}
for(const [id,d] of Object.entries(CUSTOM_MOBS)){if(!d||typeof d!=='object')continue;MOBS[id]={hp:Math.max(0,d.can===undefined?10:(+d.can||0)),sp:Math.max(0,d.hiz===undefined?1:(+d.hiz||0)),cfg:d,custom:true}}
MOBS.zombie={hp:20,sp:1.15,cfg:{saldirir:true,hasar:3}};
MOBS.skeleton={hp:20,sp:1.05,cfg:{saldirir:true,hasar:3}};MOBS.spider={hp:16,sp:1.8,cfg:{saldirir:true,hasar:2}};MOBS.creeper={hp:20,sp:1.1,cfg:{saldirir:true,hasar:0}};
const SHEEPW=[[0,81.8],[1,5],[2,5],[3,5],[4,3],[5,.164]];
class MobSim{
  constructor(w){this.w=w;this.mobs=[];this.nid=1;this.done=new Set();this.acc=0;this.R=6;this.onlyLoaded=false;this.attacks=[];this.projectiles=[];this.spawnClock=0;this.spawnLightCache=new Map()}
  r(a,b){return a+Math.random()*(b-a)}
  sheepVar(){let x=Math.random()*100;for(const[v,p]of SHEEPW){if((x-=p)<0)return v}return 0}
  solid(x,y,z){const b=this.w.get(x,y,z),q=MOB_BLOCKS[b]||{};return b&&!q.gecilir&&b!=18&&b!=21&&b!=25&&b!=26}
  sky(x,y,z){for(let yy=y+1;yy<H;yy++){const b=this.w.get(x,yy,z);if(b&&b!=6&&b!=9&&b!=18&&b!=20&&b!=21&&b!=26)return false}return true}
  top(x,z){for(let y=H-1;y>0;y--){const b=this.w.get(x,y,z);if(b==18)return -1;if(b&&b!=6)return y}return -1}
  ok(x,y,z){const b=this.w.get(x,y,z),cfg=MOB_BLOCKS[b]||{};return !this.w.get(x,y+1,z)&&!this.w.get(x,y+2,z)&&this.sky(x,y+1,z)&&(!cfg.gecilir)}
  add(t,x,y,z,v){const S=MOBS[t]||MOBS.cow;const m={id:this.nid++,t,x,y,z,yaw:this.r(0,6.28),hp:S.hp,v,hurt:0,panic:0,idle:this.r(0,5),tgt:null,kx:0,kz:0,mv:0,px:0,pz:0,attackCd:0,angry:0};this.mobs.push(m);return m}
  group(cx,cz,ps){const roll=Math.random(),t=roll<.28?'chicken':roll<.64?'sheep':'cow',minX=cx*CS+1,maxX=cx*CS+CS-2,minZ=cz*CS+1,maxZ=cz*CS+CS-2;
    let x=minX+Math.floor(Math.random()*(maxX-minX+1)),z=minZ+Math.floor(Math.random()*(maxZ-minZ+1)),n=0;
    // Sürünün deneme noktaları chunk sınırları içinde tutulur; tek bir grup
    // denemesi komşu chunk'ları senkron biçimde üretip sunucuyu bloke etmez.
    for(let i=0;i<4;i++)for(let a=0;a<4;a++){x=Math.max(minX,Math.min(maxX,x+Math.floor(this.r(-5,6))));z=Math.max(minZ,Math.min(maxZ,z+Math.floor(this.r(-5,6))));const y=this.top(x,z);
      if(y>0&&this.ok(x,y,z)&&(!ps||ps.every(p=>Math.hypot(p.x-x,p.z-z)>24))){this.add(t,x+.5,y+1,z+.5,t==='sheep'?this.sheepVar():0);n++;break}}return n}
  customSpawn(x,z,ps){if(this.noSpawnChunkGen&&!this.w.c.has(this.w.k(x>>4,z>>4)))return 0;const y=this.top(x,z);if(y<=0||!this.ok(x,y,z))return 0;const block=this.w.get(x,y,z);let made=0;
    for(const[id,d]of Object.entries(CUSTOM_MOBS)){if(!d||!d.dogal_spawn)continue;const allowed=(d.spawn_bloklari||[]).map(String);if(!allowed.length||!allowed.includes(String(block)))continue;
      const chance=Math.max(0,Math.min(100,+d.spawn_sikligi||0));if(Math.random()*100>=chance)continue;
      if(this.mobs.length>=200)continue;if(ps&&ps.some(p=>Math.hypot(p.x-(x+.5),p.z-(z+.5))<24))continue;
      const min=Math.max(1,Math.floor(+d.spawn_min||1)),max=Math.max(min,Math.floor(+d.spawn_max||min)),count=Math.min(8,min+Math.floor(Math.random()*(max-min+1)));
      for(let i=0;i<count;i++){const ox=x+.5+this.r(-1.2,1.2),oz=z+.5+this.r(-1.2,1.2);this.add(id,ox,y+1,oz,0);made++}break}
    return made}
  fl(x,z,y){for(let yy=y;yy>y-16&&yy>0;yy--)if(this.solid(x,yy-1,z)&&!this.solid(x,yy,z)&&!this.solid(x,yy+1,z))return yy;return null}
  mv(m,dx,dz){for(const[ax,az]of[[dx,0],[0,dz]]){const nx=m.x+ax,nz=m.z+az,fx=Math.floor(nx),fz=Math.floor(nz),cy=Math.floor(m.y+.3),y=this.fl(fx,fz,cy+1);
    if(y==null||y-cy>1||cy-y>2||this.w.get(fx,y,fz)==18||this.w.get(fx,y-1,fz)==18||this.w.get(fx,y,fz)==25||this.w.get(fx,y-1,fz)==25)continue;m.x=nx;m.z=nz}}
  rm(m){this.mobs=this.mobs.filter(x=>x!==m)}
  step(dt,ps){this.attacks=[];this.booms=[];this.zombies(dt,ps);this.arrowStep(dt,ps);this.tnt(dt,ps);this.acc+=dt;this.spawnClock+=dt;
    let budget=1;for(const p of ps){const pcx=Math.floor(p.x/CS),pcz=Math.floor(p.z/CS);
      for(let dx=-this.R;dx<=this.R&&budget>0;dx++)for(let dz=-this.R;dz<=this.R&&budget>0;dz++){const k=this.w.k(pcx+dx,pcz+dz);if(this.done.has(k)||(this.onlyLoaded&&!this.w.c.has(k)))continue;this.done.add(k);budget--;if(Math.random()<.05)this.group(pcx+dx,pcz+dz)}}
    // Özel canlı spawn denemeleri; blok başına oran yüzde olarak uygulanır.
    if(this.spawnClock>=2&&ps.length&&HAS_CUSTOM_SPAWN){this.spawnClock=0;for(const p of ps){for(let n=0;n<5;n++){const a=this.r(0,Math.PI*2),d=this.r(25,Math.min(80,this.R*CS-4)),x=Math.floor(p.x+Math.cos(a)*d),z=Math.floor(p.z+Math.sin(a)*d),k=this.w.k(Math.floor(x/CS),Math.floor(z/CS));if(this.onlyLoaded&&!this.w.c.has(k))continue;this.customSpawn(x,z,ps)}}}
    if(this.acc>=40&&ps.length){this.acc=0;const cap=Math.max(4,Math.floor(5*ps.length*(2*this.R+1)**2/289));if(this.mobs.length<cap){const p=ps[Math.floor(Math.random()*ps.length)],a=this.r(0,6.28),d=this.r(30,this.R*CS-6);this.group(Math.floor((p.x+Math.cos(a)*d)/CS),Math.floor((p.z+Math.sin(a)*d)/CS),ps)}}
    if(this.mobs.length>250&&ps.length){const d=m=>Math.min(...ps.map(p=>Math.hypot(p.x-m.x,p.z-m.z)));this.mobs.sort((a,b)=>d(a)-d(b));this.mobs.length=200}
    for(const m of this.mobs.slice())if(ps.some(p=>Math.hypot(p.x-m.x,p.z-m.z)<110))this.ai(m,dt,ps)}
  ai(m,dt,ps){const S=MOBS[m.t]||MOBS.cow,C=S.cfg||{};m.hurt=Math.max(0,m.hurt-dt);m.attackCd=Math.max(0,m.attackCd-dt);m.angry=Math.max(0,m.angry-dt);
    const fy=this.fl(Math.floor(m.x),Math.floor(m.z),Math.floor(m.y+.3)+1);
    if(m.t==='chicken'){
      if(fy==null||m.y>fy+.08){m.falling=true;m.fallPeak=Math.max(m.fallPeak||m.y,m.y);m.y-=1.35*dt;if(fy!=null&&m.y<fy)m.y=fy;if(m.y<-10)return this.rm(m)}
      else{if(m.falling&&m.fallPeak-m.y>3){m.hp-=1;if(m.hp<=0){this.rm(m);return this.drops(m)}}m.falling=false;m.fallPeak=m.y;m.y+=(fy-m.y)*Math.min(1,dt*14)}
    }else if(fy==null){m.y-=10*dt;if(m.y<-10)return this.rm(m)}else m.y+=(fy-m.y)*Math.min(1,dt*14);
    let sx=0,sz=0,sp=0,target=null;
    if((m.t==='zombie'||m.t==='skeleton')&&this.sun(m,dt)){m.burn=(m.burn||0)+dt;if(m.burn>=1){m.burn-=1;m.hp-=2;if(m.hp<=0)return this.rm(m)}}else m.burn=0;
    if(C.saldirir&&ps.length){const range=m.t==='creeper'?18:m.t==='skeleton'?18:18;const candidates=ps.filter(p=>!p.cr&&Math.hypot(p.x-m.x,p.z-m.z)<range);candidates.sort((a,b)=>Math.hypot(a.x-m.x,a.z-m.z)-Math.hypot(b.x-m.x,b.z-m.z));target=candidates[0]||null}
    if(target){const dx=target.x-m.x,dz=target.z-m.z,l=Math.hypot(dx,dz)||1;
      if(m.t==='creeper'){if(l<=3.2){m.fuse=(m.fuse||0)+dt;m.white=1;if(m.fuse>=3){this.booms.push(this.boom(Math.floor(m.x),Math.floor(m.y),Math.floor(m.z),ps));this.rm(m);return}}else if(m.fuse>0){m.fuse=0;m.white=0}if(m.fuse>0){sx=sz=0;sp=0}else if(l>1.1){sx=dx/l;sz=dz/l;sp=S.sp}}
      else if(m.t==='skeleton'){if(l>8){sx=dx/l;sz=dz/l;sp=S.sp}else if(l<5){sx=-dx/l;sz=-dz/l;sp=S.sp*.8}if(l<=18&&m.attackCd<=0&&Math.abs(target.y-m.y)<3){this.fireArrow(m,target);m.attackCd=2.1}}
      else if(l>1.35){sx=dx/l;sz=dz/l;sp=S.sp}else if(m.attackCd<=0&&Math.abs(target.y-m.y)<2){this.attacks.push({playerId:target.id,damage:Math.max(.1,Math.min(128,+C.hasar||2)),mobId:m.id});m.attackCd=1.25}}
    if(!target&&m.panic>0){m.panic-=dt;const dx=m.x-m.px,dz=m.z-m.pz,l=Math.hypot(dx,dz)||1;sx=dx/l;sz=dz/l;sp=S.sp*2.2}
    else if(!target&&m.idle>0)m.idle-=dt;
    else if(!target){if(!m.tgt){const a=this.r(0,6.28),d=this.r(3,9);m.tgt={x:m.x+Math.cos(a)*d,z:m.z+Math.sin(a)*d,t:6}}const dx=m.tgt.x-m.x,dz=m.tgt.z-m.z,l=Math.hypot(dx,dz);m.tgt.t-=dt;if(l<.4||m.tgt.t<=0){m.tgt=null;m.idle=this.r(3,10)}else{sx=dx/l;sz=dz/l;sp=S.sp}}
    let moved=0;if(sp){const ox=m.x,oz=m.z;this.mv(m,sx*sp*dt,sz*sp*dt);moved=Math.hypot(m.x-ox,m.z-oz);if(moved<sp*dt*.3&&m.tgt){m.tgt=null;m.idle=this.r(1,3)}let d=Math.atan2(-sx,-sz)-m.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));m.yaw+=d*Math.min(1,dt*8)}
    if(m.kx||m.kz){this.mv(m,m.kx*dt,m.kz*dt);m.kx*=Math.max(0,1-dt*7);m.kz*=Math.max(0,1-dt*7);if(Math.abs(m.kx)+Math.abs(m.kz)<.2)m.kx=m.kz=0}m.mv=moved>0?1:0}
  fireArrow(m,target){
    const sx=target.x-m.x,sy=(target.y+.85)-(m.y+1.35),sz=target.z-m.z;
    const len=Math.hypot(sx,sy,sz)||1,spread=(Math.random()*10)*Math.PI/180,side=(Math.random()<.5?-1:1)*Math.random()*10*Math.PI/180;
    const yaw=Math.atan2(sx,sz)+side,pitch=Math.asin(Math.max(-.9,Math.min(.9,sy/len)))+((Math.random()<.5?-1:1)*spread);
    const cp=Math.cos(pitch),speed=13;
    this.projectiles.push({id:this.nid++,owner:m.id,target:target.id,x:m.x,y:m.y+1.35,z:m.z,vx:Math.sin(yaw)*cp*speed,vy:Math.sin(pitch)*speed,vz:Math.cos(yaw)*cp*speed,life:2.5});
  }
  arrowStep(dt,ps){
    for(const a of this.projectiles.slice()){
      a.life-=dt;a.x+=a.vx*dt;a.y+=a.vy*dt;a.z+=a.vz*dt;a.vy-=9.8*dt;
      const p=ps.find(q=>q.id===a.target);
      if(p&&!p.cr&&Math.hypot(p.x-a.x,(p.y+.85)-a.y,p.z-a.z)<.62){this.attacks.push({playerId:p.id,damage:3,mobId:a.owner,arrow:true});this.projectiles.splice(this.projectiles.indexOf(a),1);continue}
      if(a.life<=0||a.y<0)this.projectiles.splice(this.projectiles.indexOf(a),1);
    }
  }
  hit(m,dmg,fx,fz,sprint){const S=MOBS[m.t]||MOBS.cow;if(S.hp===0)return null;
    if(m.hurt>0){if(dmg<=m.last)return null;m.hp-=dmg-m.last;m.last=dmg;if(m.hp<=0){this.rm(m);return this.drops(m)}return null}
    m.last=dmg;m.hp-=dmg;m.hurt=.5;m.panic=6;m.angry=30;m.px=fx;m.pz=fz;m.tgt=null;const dx=m.x-fx,dz=m.z-fz,l=Math.hypot(dx,dz)||1;const g=sprint?1.8:1;m.kx=dx/l*6*g;m.kz=dz/l*6*g;if(m.hp<=0){this.rm(m);return this.drops(m)}return null}
  drops(m){if(m.t==='chicken'){const r=n=>1+Math.floor(Math.random()*n),f=Math.floor(Math.random()*3);return[[243,r(2)],...(f?[[245,f]]:[])]}if(m.t==='zombie')return Math.random()<.75?[[172,1]]:[];if(m.t==='spider')return Math.random()<.5?[[249,1]]:[[248,1]];if(m.t==='creeper')return[[250,1+Math.floor(Math.random()*2)]];if(m.t==='skeleton'){const out=[];if(Math.random()<.05)out.push([247,1,0]);if(Math.random()<.70)out.push([251,1+Math.floor(Math.random()*2)]);if(Math.random()<.75)out.push([246,1+Math.floor(Math.random()*2)]);if(out.length&&out[0][0]===247)out[0][2]=Math.round(384*(0.5+Math.random()*.4));return out};const S=MOBS[m.t]||MOBS.cow,C=S.cfg;if(C){return(C.dusuruler||[]).map(d=>{const min=Math.max(0,Math.floor(+d.min||0)),max=Math.max(min,Math.floor(+d.max||min));return[Math.floor(+d.id),min+Math.floor(Math.random()*(max-min+1))]}).filter(([id,n])=>id>0&&n>0)}const r=n=>1+Math.floor(Math.random()*n);return m.t==='cow'?[[145,r(3)],[180,r(3)]]:[[146,r(2)],[24,1]]}
  // --- Zombi ---
  sun(m,dt=0){
    if(this.night){m.sunT=0;m.sunNight=true;m.sunCached=false;return false}
    // Her canlı için gökyüzü/örtü taraması her kare yerine 0.5 saniyede bir yapılır.
    // Gün-gece değişiminde önbellek hemen geçersiz olur.
    if(m.sunNight!==this.night||!(m.sunT>0)){
      const x=Math.floor(m.x),z=Math.floor(m.z),y=Math.floor(m.y+.3);let exposed=this.w.get(x,y,z)!==18;
      if(exposed)for(let yy=y+1;yy<H;yy++){const b=this.w.get(x,yy,z);if(b&&b!=6&&b!=9&&b!=18&&b!=20&&b!=21&&b!=26&&b!=27){exposed=false;break}}
      m.sunCached=exposed;m.sunNight=this.night;m.sunT=.5;
    }else m.sunT-=dt;
    return !!m.sunCached
  }
  // Zombi doğma kontrolünde tüm ışık haritasını (BFS/flood-fill) tekrar
  // üretmek yerine, yüklenmiş komşu chunk'lardaki ışık kaynakları önbelleğe alınır.
  // Kaynaktan yeterince uzaktaki mağara noktaları karanlık kabul edilir.
  dark(x,y,z,surface=false){
    const cx=x>>4,cz=z>>4,key=this.w.k(cx,cz);let c=this.spawnLightCache.get(key);
    if(!c){
      const sources=[];
      for(let ax=-1;ax<=CS;ax++)for(let az=-1;az<=CS;az++){
        const wx=cx*CS+ax,wz=cz*CS+az;
        if(!this.w.c.has(this.w.k(wx>>4,wz>>4)))continue;
        for(let ay=0;ay<H;ay++){const lv=blockLight(this.w.get(wx,ay,wz));if(lv>0)sources.push([wx,ay,wz,lv])}
      }
      c={sources};this.spawnLightCache.set(key,c);
    }
    if(surface){
      if(!this.night)return false;
      for(const q of c.sources)if(Math.abs(q[0]-x)<=5&&Math.abs(q[1]-y)<=5&&Math.abs(q[2]-z)<=5)return false;
      return true;
    }
    // Işık engellerin arkasında sönümlenebilir; bu kontrol muhafazakârdır:
    // yakın ışık kaynağı varsa zombi doğmaz, uzaktaysa doğabilir.
    for(const q of c.sources)if(Math.abs(q[0]-x)+Math.abs(q[1]-y)+Math.abs(q[2]-z)<q[3])return false;
    return true;
  }
  zombies(dt,ps){this.mobs=this.mobs.filter(m=>m.t!=='zombie'||ps.some(p=>Math.hypot(p.x-m.x,p.z-m.z)<70));
    this.zc=(this.zc||0)+dt;if(this.zc<1)return;this.zc=0;this.spawnLightCache.clear();
    let zombieCount=0;for(const m of this.mobs)if(['zombie','skeleton','spider','creeper'].includes(m.t))zombieCount++;
    const zombieCap=16*ps.length;
    for(const p of ps)for(let i=0;i<28;i++){
      if(Math.random()>=.015||zombieCount>=zombieCap)continue;
      const a=this.r(0,6.28),d=this.r(12,40),x=Math.floor(p.x+Math.cos(a)*d),z=Math.floor(p.z+Math.sin(a)*d);
      // Zombi kontrolü yeni dünya chunk'ı üretmez; yalnızca zaten yüklenmiş
      // chunk'larda aday arar. Böylece tek bir simülasyon adımı ağ senkronunu bloke etmez.
      if(this.noSpawnChunkGen&&!this.w.c.has(this.w.k(x>>4,z>>4)))continue;
      let y=null;
      const surfaceY=this.top(x,z)+1,cands=[];
      if(this.night&&Math.random()<.5&&surfaceY>1)cands.push({y:surfaceY,surface:true});
      for(const ty of [Math.floor(p.y+this.r(-10,8)),Math.floor(2+this.r(0,Math.max(8,p.y))),Math.floor(2+this.r(0,28))]){
        const fy=this.fl(x,z,ty);if(fy)cands.push({y:fy,surface:fy===surfaceY});
      }
      for(const cand of cands){
        const cy=cand.y;if(!cy||cy<1||cy>=H-2)continue;
        if(this.w.get(x,cy,z)||this.w.get(x,cy+1,z)||!this.solid(x,cy-1,z))continue;
        if(!this.dark(x,cy,z,cand.surface))continue;
        y=cy;break;
      }
      if(!y)continue;
      const type=this.night?(['zombie','skeleton','spider','creeper'][Math.floor(Math.random()*4)]):'zombie';this.add(type,x+.5,y,z+.5,0);zombieCount++;
      if(zombieCount<zombieCap&&Math.random()<.1){
        const ox=x+(Math.random()<.5?-1:1),oz=z+(Math.random()<.5?-1:1);
        if(this.noSpawnChunkGen&&!this.w.c.has(this.w.k(ox>>4,oz>>4)))continue;
        const osurface=this.sky(ox,y,oz);
        if(!this.w.get(ox,y,oz)&&!this.w.get(ox,y+1,oz)&&this.solid(ox,y-1,oz)&&this.dark(ox,y,oz,osurface)){this.add(type,ox+.5,y,oz+.5,0);zombieCount++}
      }
    }
  }
  // --- TNT (39: TNT, 40: yanan TNT) ---
  ignite(x,y,z,t=5){this.fuses??=new Map();this.w.set(x,y,z,40);this.fuses.set(x+','+y+','+z,{x,y,z,t})}
  tnt(dt,ps){for(const[k,f]of this.fuses||[]){if((f.t-=dt)>0)continue;this.fuses.delete(k);if(this.w.get(f.x,f.y,f.z)==40)this.booms.push(this.boom(f.x,f.y,f.z,ps))}}
  hard(b){const c=MOB_BLOCKS[b]||{};if(b==17||b==40)return 1e9;if(c.kirilma_suresi!==undefined)return +c.kirilma_suresi||1e9;return b==16?50:1}
  // Aradaki engel: 0 yok, 1 normal blok, 2 obsidyen kadar/daha dayanıklı blok
  cover(a,b){let r=0;const l=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);for(let t=.2;t<l;t+=.2){const x=Math.floor(a[0]+(b[0]-a[0])*t/l),y=Math.floor(a[1]+(b[1]-a[1])*t/l),z=Math.floor(a[2]+(b[2]-a[2])*t/l),q=this.w.get(x,y,z);
    if(!q||q==18||q==25||!this.solid(x,y,z))continue;if(this.hard(q)>=50)return 2;r=1}return r}
  boom(x,y,z,ps){const out={x,y,z,changes:[],drops:[],players:[]},c=[x+.5,y+.5,z+.5];
    const wet=[[0,0,0],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].some(([a,b,d])=>this.w.get(x+a,y+b,z+d)==18);
    this.w.set(x,y,z,0);out.changes.push([x,y,z,0]);
    // Hasar, bloklar kırılmadan önce hesaplanır. 50 can = 25 kalp, 6 blok menzil.
    const calc=(e,h)=>{const pos=[e.x,e.y+h,e.z],dx=e.x-c[0],dz=e.z-c[2],l=Math.hypot(dx,dz)||1;if(Math.hypot(dx,pos[1]-c[1],dz)>6)return null;const k=this.cover(c,pos);
      return{damage:50*[1,.5,.25][k]*(wet||this.w.get(Math.floor(e.x),Math.floor(e.y+.5),Math.floor(e.z))==18?.75:1),kx:k?0:dx/l*12,kz:k?0:dz/l*12}};
    for(const p of ps){const r=calc(p,.9);if(r)out.players.push({id:p.id,...r})}
    for(const m of this.mobs.slice()){const r=calc(m,.7);if(!r)continue;m.hp-=r.damage;m.hurt=.5;m.kx=r.kx;m.kz=r.kz;
      if(m.hp<=0){this.rm(m);for(const[id,n,d=0]of this.drops(m))out.drops.push([id,n,d,m.x,m.y+.4,m.z])}}
    if(wet)return out;
    for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let d=-3;d<=3;d++){if(a*a+b*b+d*d>12)continue;const X=x+a,Y=y+b,Z=z+d,q=this.w.get(X,Y,Z);
      if(!q||q==18||q==25||this.hard(q)>=50)continue;
      if(q==39){this.ignite(X,Y,Z,this.r(.5,1.5));out.changes.push([X,Y,Z,40]);continue}
      this.w.set(X,Y,Z,0);out.changes.push([X,Y,Z,0]);
      if(q==26||q==38||Math.random()>=.5)continue;const cf=MOB_BLOCKS[q]||{};
      const list=cf.dusurme_listesi||[{esya:cf.dusur??({1:2,3:8,6:0,9:0,12:140,13:141,21:20}[q]??q),sans:cf.dusur_sansi,min:cf.dusur_min,max:cf.dusur_max}];
      for(const e of list){if(!(+e.esya>0)||Math.random()*100>=+(e.sans??100))continue;const mn=+(e.min??1),mx=+(e.max??mn),n=mn+Math.floor(Math.random()*(mx-mn+1));if(n>0)out.drops.push([+e.esya,n,X+.5,Y+.5,Z+.5])}}
    return out}
  list(near,rad=110){const out=this.mobs.filter(m=>!near||Math.hypot(m.x-near.x,m.z-near.z)<rad).map(m=>[m.id,m.t==='cow'?0:m.t==='sheep'?1:String(m.t),+m.x.toFixed(2),+m.y.toFixed(2),+m.z.toFixed(2),+m.yaw.toFixed(2),m.hp,m.v,m.hurt>0?1:0,m.mv,m.burn?1:0,m.falling?1:0,m.white?1:0]);for(const a of this.projectiles||[])if(!near||Math.hypot(a.x-near.x,a.z-near.z)<rad)out.push([-a.id,'arrow',a.x,a.y,a.z,Math.atan2(a.vx,a.vz),1,0,0,1,0,0,0]);return out}
  // Kayıt için tam mob durumu
  serialize(){return this.mobs.map(m=>({id:m.id,t:m.t,x:+m.x,y:+m.y,z:+m.z,yaw:+m.yaw||0,hp:m.hp,v:m.v||0,panic:m.panic||0,idle:m.idle||0,mv:m.mv||0,angry:m.angry||0,burn:m.burn?1:0,falling:!!m.falling,fallPeak:m.fallPeak||m.y,attackCd:m.attackCd||0,fuse:m.fuse||0,white:m.white||0}))}
  restore(list){
    this.mobs=[];if(!Array.isArray(list)||!list.length){this.done=new Set();return}
    let maxId=0;
    for(const m of list){
      if(!m||m.t==null)continue;
      const id=Number.isFinite(+m.id)?(+m.id):this.nid++;
      this.mobs.push({id,t:m.t,x:+m.x||0,y:+m.y||0,z:+m.z||0,yaw:+m.yaw||0,hp:m.hp==null?10:+m.hp,v:m.v||0,hurt:0,panic:m.panic||0,idle:m.idle||0,tgt:null,kx:0,kz:0,mv:m.mv||0,px:0,pz:0,attackCd:m.attackCd||0,angry:m.angry||0,burn:m.burn?1:0,falling:!!m.falling,fallPeak:m.fallPeak||m.y,fuse:m.fuse||0,white:m.white||0});
      if(id>maxId)maxId=id;
    }
    this.nid=Math.max(this.nid,maxId+1);
    // Bu chunk'larda yeniden doğal spawn olmasın
    this.done=new Set();
    for(const m of this.mobs){
      const cx=Math.floor(m.x/16),cz=Math.floor(m.z/16);
      for(let dx=-2;dx<=2;dx++)for(let dz=-2;dz<=2;dz++)this.done.add(this.w.k(cx+dx,cz+dz));
    }
  }
}

