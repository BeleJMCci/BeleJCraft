// Ortak canlı simülasyonu: tek oyunculu ve sunucu tarafında aynı dosya kullanılır.
const MOBS={cow:{hp:10,sp:1.25},sheep:{hp:8,sp:1.3}};
const CUSTOM_MOBS=GORSEL.cfg.canlilar||{};
const MOB_BLOCKS=GORSEL.cfg.bloklar||{};
for(const [key,type] of [['cowBody','cow'],['wool','sheep']]){const d=(GORSEL.cfg.moblar||{})[key];if(d&&typeof d==='object')MOBS[type]={hp:Math.max(1,+d.can||MOBS[type].hp),sp:Math.max(0,+d.hiz||MOBS[type].sp)}}
for(const [id,d] of Object.entries(CUSTOM_MOBS)){if(!d||typeof d!=='object')continue;MOBS[id]={hp:Math.max(0,d.can===undefined?10:(+d.can||0)),sp:Math.max(0,d.hiz===undefined?1:(+d.hiz||0)),cfg:d,custom:true}}
const SHEEPW=[[0,81.8],[1,5],[2,5],[3,5],[4,3],[5,.164]];
class MobSim{
  constructor(w){this.w=w;this.mobs=[];this.nid=1;this.done=new Set();this.acc=0;this.R=6;this.onlyLoaded=false;this.attacks=[];this.spawnClock=0}
  r(a,b){return a+Math.random()*(b-a)}
  sheepVar(){let x=Math.random()*100;for(const[v,p]of SHEEPW){if((x-=p)<0)return v}return 0}
  solid(x,y,z){const b=this.w.get(x,y,z),q=MOB_BLOCKS[b]||{};return b&&!q.gecilir&&b!=18&&b!=21&&b!=25&&b!=26}
  sky(x,y,z){for(let yy=y+1;yy<H;yy++){const b=this.w.get(x,yy,z);if(b&&b!=6&&b!=9&&b!=18&&b!=20&&b!=21&&b!=26)return false}return true}
  top(x,z){for(let y=H-1;y>0;y--){const b=this.w.get(x,y,z);if(b==18)return -1;if(b&&b!=6)return y}return -1}
  ok(x,y,z){const b=this.w.get(x,y,z),cfg=MOB_BLOCKS[b]||{};return !this.w.get(x,y+1,z)&&!this.w.get(x,y+2,z)&&this.sky(x,y+1,z)&&(!cfg.gecilir)}
  add(t,x,y,z,v){const S=MOBS[t]||MOBS.cow;const m={id:this.nid++,t,x,y,z,yaw:this.r(0,6.28),hp:S.hp,v,hurt:0,panic:0,idle:this.r(0,5),tgt:null,kx:0,kz:0,mv:0,px:0,pz:0,attackCd:0,angry:0};this.mobs.push(m);return m}
  group(cx,cz,ps){const t=Math.random()<.6?'sheep':'cow';let x=cx*CS+(Math.random()*CS|0),z=cz*CS+(Math.random()*CS|0),n=0;
    for(let i=0;i<4;i++)for(let a=0;a<4;a++){x+=Math.floor(this.r(-5,6));z+=Math.floor(this.r(-5,6));const y=this.top(x,z);
      if(y>0&&this.ok(x,y,z)&&(!ps||ps.every(p=>Math.hypot(p.x-x,p.z-z)>24))){this.add(t,x+.5,y+1,z+.5,t==='sheep'?this.sheepVar():0);n++;break}}return n}
  customSpawn(x,z,ps){const y=this.top(x,z);if(y<=0||!this.ok(x,y,z))return 0;const block=this.w.get(x,y,z);let made=0;
    for(const[id,d]of Object.entries(CUSTOM_MOBS)){if(!d||!d.dogal_spawn)continue;const allowed=(d.spawn_bloklari||[]).map(String);if(!allowed.length||!allowed.includes(String(block)))continue;
      const chance=Math.max(0,Math.min(100,+d.spawn_sikligi||0));if(Math.random()*100>=chance)continue;
      if(this.mobs.length>=200)continue;if(ps&&ps.some(p=>Math.hypot(p.x-(x+.5),p.z-(z+.5))<24))continue;
      const min=Math.max(1,Math.floor(+d.spawn_min||1)),max=Math.max(min,Math.floor(+d.spawn_max||min)),count=Math.min(8,min+Math.floor(Math.random()*(max-min+1)));
      for(let i=0;i<count;i++){const ox=x+.5+this.r(-1.2,1.2),oz=z+.5+this.r(-1.2,1.2);this.add(id,ox,y+1,oz,0);made++}break}
    return made}
  fl(x,z,y){for(let yy=y;yy>y-8&&yy>0;yy--)if(this.solid(x,yy-1,z)&&!this.solid(x,yy,z)&&!this.solid(x,yy+1,z))return yy;return null}
  mv(m,dx,dz){for(const[ax,az]of[[dx,0],[0,dz]]){const nx=m.x+ax,nz=m.z+az,fx=Math.floor(nx),fz=Math.floor(nz),cy=Math.floor(m.y+.3),y=this.fl(fx,fz,cy+1);
    if(y==null||y-cy>1||cy-y>2||this.w.get(fx,y,fz)==18||this.w.get(fx,y-1,fz)==18||this.w.get(fx,y,fz)==25||this.w.get(fx,y-1,fz)==25)continue;m.x=nx;m.z=nz}}
  rm(m){this.mobs=this.mobs.filter(x=>x!==m)}
  step(dt,ps){this.attacks=[];this.acc+=dt;this.spawnClock+=dt;
    let budget=1;for(const p of ps){const pcx=Math.floor(p.x/CS),pcz=Math.floor(p.z/CS);
      for(let dx=-this.R;dx<=this.R&&budget>0;dx++)for(let dz=-this.R;dz<=this.R&&budget>0;dz++){const k=this.w.k(pcx+dx,pcz+dz);if(this.done.has(k)||(this.onlyLoaded&&!this.w.c.has(k)))continue;this.done.add(k);budget--;if(Math.random()<.05)this.group(pcx+dx,pcz+dz)}}
    // Özel canlı spawn denemeleri; blok başına oran yüzde olarak uygulanır.
    if(this.spawnClock>=2&&ps.length&&Object.keys(CUSTOM_MOBS).length){this.spawnClock=0;for(const p of ps){for(let n=0;n<5;n++){const a=this.r(0,Math.PI*2),d=this.r(25,Math.min(80,this.R*CS-4)),x=Math.floor(p.x+Math.cos(a)*d),z=Math.floor(p.z+Math.sin(a)*d),k=this.w.k(Math.floor(x/CS),Math.floor(z/CS));if(this.onlyLoaded&&!this.w.c.has(k))continue;this.customSpawn(x,z,ps)}}}
    if(this.acc>=40&&ps.length){this.acc=0;const cap=Math.max(4,Math.floor(5*ps.length*(2*this.R+1)**2/289));if(this.mobs.length<cap){const p=ps[Math.floor(Math.random()*ps.length)],a=this.r(0,6.28),d=this.r(30,this.R*CS-6);this.group(Math.floor((p.x+Math.cos(a)*d)/CS),Math.floor((p.z+Math.sin(a)*d)/CS),ps)}}
    if(this.mobs.length>250&&ps.length){const d=m=>Math.min(...ps.map(p=>Math.hypot(p.x-m.x,p.z-m.z)));this.mobs.sort((a,b)=>d(a)-d(b));this.mobs.length=200}
    for(const m of this.mobs.slice())if(ps.some(p=>Math.hypot(p.x-m.x,p.z-m.z)<110))this.ai(m,dt,ps)}
  ai(m,dt,ps){const S=MOBS[m.t]||MOBS.cow,C=S.cfg||{};m.hurt=Math.max(0,m.hurt-dt);m.attackCd=Math.max(0,m.attackCd-dt);m.angry=Math.max(0,m.angry-dt);
    const fy=this.fl(Math.floor(m.x),Math.floor(m.z),Math.floor(m.y+.3)+1);if(fy==null){m.y-=10*dt;if(m.y<-10)return this.rm(m)}else m.y+=(fy-m.y)*Math.min(1,dt*14);
    let sx=0,sz=0,sp=0,target=null;
    if(C.saldirir&&ps.length){const candidates=ps.filter(p=>Math.hypot(p.x-m.x,p.z-m.z)<(C.saldiri_kosulu==='hasar_alinca'?(m.angry>0?24:0):18));candidates.sort((a,b)=>Math.hypot(a.x-m.x,a.z-m.z)-Math.hypot(b.x-m.x,b.z-m.z));target=candidates[0]||null}
    if(target){const dx=target.x-m.x,dz=target.z-m.z,l=Math.hypot(dx,dz)||1;if(l>1.35){sx=dx/l;sz=dz/l;sp=S.sp}else if(m.attackCd<=0){this.attacks.push({playerId:target.id,damage:Math.max(.1,Math.min(128,+C.hasar||2)),mobId:m.id});m.attackCd=1.25}}
    if(!target&&m.panic>0){m.panic-=dt;const dx=m.x-m.px,dz=m.z-m.pz,l=Math.hypot(dx,dz)||1;sx=dx/l;sz=dz/l;sp=S.sp*2.2}
    else if(!target&&m.idle>0)m.idle-=dt;
    else if(!target){if(!m.tgt){const a=this.r(0,6.28),d=this.r(3,9);m.tgt={x:m.x+Math.cos(a)*d,z:m.z+Math.sin(a)*d,t:6}}const dx=m.tgt.x-m.x,dz=m.tgt.z-m.z,l=Math.hypot(dx,dz);m.tgt.t-=dt;if(l<.4||m.tgt.t<=0){m.tgt=null;m.idle=this.r(3,10)}else{sx=dx/l;sz=dz/l;sp=S.sp}}
    let moved=0;if(sp){const ox=m.x,oz=m.z;this.mv(m,sx*sp*dt,sz*sp*dt);moved=Math.hypot(m.x-ox,m.z-oz);if(moved<sp*dt*.3&&m.tgt){m.tgt=null;m.idle=this.r(1,3)}let d=Math.atan2(-sx,-sz)-m.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));m.yaw+=d*Math.min(1,dt*8)}
    if(m.kx||m.kz){this.mv(m,m.kx*dt,m.kz*dt);m.kx*=Math.max(0,1-dt*7);m.kz*=Math.max(0,1-dt*7);if(Math.abs(m.kx)+Math.abs(m.kz)<.2)m.kx=m.kz=0}m.mv=moved>0?1:0}
  hit(m,dmg,fx,fz,sprint){const S=MOBS[m.t]||MOBS.cow;if(S.hp===0)return null;
    if(m.hurt>0){if(dmg<=m.last)return null;m.hp-=dmg-m.last;m.last=dmg;if(m.hp<=0){this.rm(m);return this.drops(m)}return null}
    m.last=dmg;m.hp-=dmg;m.hurt=.5;m.panic=6;m.angry=30;m.px=fx;m.pz=fz;m.tgt=null;const dx=m.x-fx,dz=m.z-fz,l=Math.hypot(dx,dz)||1;const g=sprint?1.8:1;m.kx=dx/l*6*g;m.kz=dz/l*6*g;if(m.hp<=0){this.rm(m);return this.drops(m)}return null}
  drops(m){const S=MOBS[m.t]||MOBS.cow,C=S.cfg;if(C){return(C.dusuruler||[]).map(d=>{const min=Math.max(0,Math.floor(+d.min||0)),max=Math.max(min,Math.floor(+d.max||min));return[Math.floor(+d.id),min+Math.floor(Math.random()*(max-min+1))]}).filter(([id,n])=>id>0&&n>0)}const r=n=>1+Math.floor(Math.random()*n);return m.t==='cow'?[[145,r(3)],[180,r(3)]]:[[146,r(2)],[24,1]]}
  list(near,rad=110){return this.mobs.filter(m=>!near||Math.hypot(m.x-near.x,m.z-near.z)<rad).map(m=>[m.id,m.t==='cow'?0:m.t==='sheep'?1:String(m.t),+m.x.toFixed(2),+m.y.toFixed(2),+m.z.toFixed(2),+m.yaw.toFixed(2),m.hp,m.v,m.hurt>0?1:0,m.mv])}
}
