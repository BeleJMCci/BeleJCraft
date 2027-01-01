const CS=16, WORLD_CFG=(()=>{try{return GORSEL.cfg.dunya_ayarlari||{}}catch{return {}}})(), WORLD_T=WORLD_CFG.yer_yuzu||{}, H=(+WORLD_CFG.yukseklik===0?2048:Math.max(32,Math.min(2048,+WORLD_CFG.yukseklik||96))), WORLD_LIMIT=Math.max(0,+WORLD_CFG.sinir||0), WL=20;
// Editörün yetkili başlatmasıyla düzenleme dünyası: yalnızca y=0'da Ana Kaya, üstü hiçlik.
// ?boyut=N → platform yarıçapı (blok). 0 = tek blok, varsayılan 5 → 11×11.
let FLAT_WORLD=false, FLAT_RADIUS=5;
(function(){try{const q=new URLSearchParams(location.search);
  FLAT_WORLD=q.has('edit')&&!!window.BJ_EDITOR_LAUNCH;
  const b=q.get('boyut');if(b!=null&&b!==''){const n=Math.floor(+b);if(Number.isFinite(n))FLAT_RADIUS=Math.max(0,Math.min(128,n))}
}catch(e){}})();
const semiBlok=b=>typeof BLOCK_SEMI!=='undefined'&&!!BLOCK_SEMI[b];
let SEED=0,SV=0;
function setSeed(s){SEED=s;SV=s*.7311}
const TR={6:1,9:1,18:1,20:1,21:1,26:1,27:1,29:1};
let WORLD_DIM=0;
function setWorldDim(d){WORLD_DIM=(d|0)?1:0}
// Editörde işaretlenen şeffaf bloklar yüz kapatmaz; ışık ve AO hesaplarında da geçirgendir.
const transparentBlock=b=>!!TR[b]||!!(typeof GORSEL!=='undefined'&&GORSEL.cfg&&GORSEL.cfg.bloklar&&GORSEL.cfg.bloklar[b]&&GORSEL.cfg.bloklar[b].seffaf);
const hash=(x,z)=>{const n=Math.sin(x*127.1+z*311.7+SV)*43758.5453;return n-Math.floor(n)};
const h3=(x,y,z)=>{const n=Math.sin(x*12.9898+y*78.233+z*37.719+SV*1.37)*43758.5453;return n-Math.floor(n)};
function vn(x,z){const xi=Math.floor(x),zi=Math.floor(z),xf=x-xi,zf=z-zi,u=xf*xf*(3-2*xf),v=zf*zf*(3-2*zf);
  return(hash(xi,zi)*(1-u)+hash(xi+1,zi)*u)*(1-v)+(hash(xi,zi+1)*(1-u)+hash(xi+1,zi+1)*u)*v}
function vn3(x,y,z){const xi=Math.floor(x),yi=Math.floor(y),zi=Math.floor(z),L=(a,b,t)=>a+(b-a)*t*t*(3-2*t),
  c=(dy,dz)=>L(h3(xi,yi+dy,zi+dz),h3(xi+1,yi+dy,zi+dz),x-xi);
  return L(L(c(0,0),c(0,1),z-zi),L(c(1,0),c(1,1),z-zi),y-yi)}
const sst=(a,b,t)=>{t=Math.max(0,Math.min(1,(t-a)/(b-a)));return t*t*(3-2*t)};
// Bölgeler: 0 düz ovalar (artık yumuşatılmış orman benzeri, tepecikli; ağaçsız), 1 orman, 2 büyük tepeler, 3 dağlar
// Ek olarak: büyük okyanuslar ve nehirler (arazi yüksekliğini aşağı çeker, WL=su seviyesi)
const PL0=.225,PL1=.285; // ova bölgesi eşiği (eski .37/.43 idi: ova alanı ~%60 küçüldü)
function terrain(x,z){const t=vn(x/150+11.7,z/150+4.3),u=sst(PL0,PL1,t)+sst(.49,.55,t)+sst(.62,.68,t),
  p=19+vn(x/46+7.1,z/46+2.9)*9+vn(x/17+3.7,z/17+8.1)*3.5+vn(x/6,z/6)*1.4,
  f=14+vn(x/40,z/40)*16+vn(x/14,z/14)*6+vn(x/5,z/5)*2,
  hl=24+vn(x/55,z/55)*20+vn(x/22,z/22)*5,
  mt=Math.min(H-6,26+Math.pow(vn(x/80,z/80),1.2)*56+vn(x/28,z/28)*12),
  A=[p,f,hl,mt],i=Math.min(2,Math.floor(u)),fr=u-i;
  let h=A[i]*(1-fr)+A[i+1]*fr;
  // Nehirler: bükülmüş değer gürültüsünün 0.5 çizgisi boyunca yatak oyulur (yalnızca bazı bölgelerde, yüksek dağlarda değil)
  const wx=x+(vn(x/35+3,z/35+5)-.5)*26,wz=z+(vn(x/35+9,z/35+1)-.5)*26,
    rv=Math.abs(vn(wx/130+21.3,wz/130+8.7)-.5),rg=sst(.42,.52,vn(x/420+4.4,z/420+6.6)),
    rm=(1-sst(.03,.1,rv))*rg*(1-sst(38,60,h));
  if(rm>0)h=h*(1-rm)+(WL-3+vn(x/9,z/9)*1.5)*rm;
  // Okyanuslar: çok düşük frekanslı gürültü, kıyıdan derinliğe yumuşak geçiş
  const om=sst(.70,.78,vn(x/330+3.3,z/330+9.9));
  if(om>0)h=h*(1-om)+(6+vn(x/24,z/24)*4)*om;
  return[Math.floor(h),Math.round(u)]}
const height=(x,z)=>terrain(x,z)[0];
function findSpawn(){if(FLAT_WORLD)return{x:.5,y:2,z:.5};for(let r=0;r<400;r+=6){const n=r?Math.ceil(r/5):1;for(let a=0;a<n;a++){const t=a/n*6.2832,x=Math.round(Math.cos(t)*r),z=Math.round(Math.sin(t)*r),h=height(x,z);
  if(h>WL+1&&h<WL+14)return{x:x+.5,y:h+2,z:z+.5}}}return{x:.5,y:Math.max(height(0,0),WL)+3,z:.5}}
let _spS=null,_spV=null;function spawnC(){if(_spS!==SEED){_spS=SEED;_spV=findSpawn()}return _spV}
const rng=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// Yön gölgesi (x5'in %50'si): üst parlak, yan/alt daha koyu
const FACES=[
  [[1,0,0],[[1,0,1],[1,0,0],[1,1,0],[1,1,1]],.64],
  [[-1,0,0],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],.64],
  [[0,1,0],[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],1],
  [[0,-1,0],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],.56],
  [[0,0,1],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],.71],
  [[0,0,-1],[[1,0,0],[0,0,0],[0,1,0],[1,1,0]],.66]];
const AO_MUL=[.54,.61,.74,1];
const aoSolid=(w,x,y,z)=>{const b=w.get(x,y,z);return!!(b&&!transparentBlock(b))};
function vertAO(w,wx,y,wz,d,v){
  let s1,s2,c;
  if(d[0]){const ox=d[0],sy=v[1]>.5?1:-1,sz=v[2]>.5?1:-1;
    s1=aoSolid(w,wx+ox,y+sy,wz);s2=aoSolid(w,wx+ox,y,wz+sz);c=aoSolid(w,wx+ox,y+sy,wz+sz)}
  else if(d[1]){const oy=d[1],sx=v[0]>.5?1:-1,sz=v[2]>.5?1:-1;
    s1=aoSolid(w,wx+sx,y+oy,wz);s2=aoSolid(w,wx,y+oy,wz+sz);c=aoSolid(w,wx+sx,y+oy,wz+sz)}
  else{const oz=d[2],sx=v[0]>.5?1:-1,sy=v[1]>.5?1:-1;
    s1=aoSolid(w,wx+sx,y,wz+oz);s2=aoSolid(w,wx,y+sy,wz+oz);c=aoSolid(w,wx+sx,y+sy,wz+oz)}
  return AO_MUL[(s1&&s2)?0:3-(s1?1:0)-(s2?1:0)-(c?1:0)]}
// Blok ışığı (0–15): gorseller.json → bloklar[id].isik. Tanımsızsa eski varsayılanlar (lav 15, ateş 14, meşale 14), diğer bloklar 0.
const LIGHT_DEF={25:15,26:14,27:14};
let _LV=null;
function blockLight(b){
  if(!_LV){_LV=new Uint8Array(256);for(const k in LIGHT_DEF)_LV[k]=LIGHT_DEF[k];
    const bl=(typeof GORSEL!=='undefined'&&GORSEL.cfg&&GORSEL.cfg.bloklar)||{};
    for(const id in bl){const n=+id;if(!(n>0&&n<256))continue;const v=bl[id]&&bl[id].isik;
      if(v!==undefined&&v!==null&&v!==''){const x=Math.round(+v);_LV[n]=Number.isFinite(x)?Math.max(0,Math.min(15,x)):0}}}
  return b>0&&b<256?_LV[b]:0}
// Işık haritası: chunk + 1 hücre kenar. Gökyüzü + ışık yayan bloklar (blockLight: lav 15, ateş/meşale 14 ya da düzenleyicideki "ışık yayma" değeri).
function buildLight(w,cx,cz){
  const S=CS+2,L=new Uint8Array(S*H*S),idx=(x,y,z)=>((x+1)*H+y)*S+(z+1),q=[];
  const pass=(x,y,z)=>{if(x<-1||x>CS||y<0||y>=H||z<-1||z>CS)return false;const b=w.get(cx*CS+x,y,cz*CS+z);return!b||transparentBlock(b)};
  for(let x=-1;x<=CS;x++)for(let z=-1;z<=CS;z++){
    let sl=15;
    for(let y=H-1;y>=0;y--){
      const b=w.get(cx*CS+x,y,cz*CS+z);
      if(b&&!transparentBlock(b)){sl=0;L[idx(x,y,z)]=0}
      else{if(sl>L[idx(x,y,z)])L[idx(x,y,z)]=sl;if(b)sl=sl>0?sl-1:0}}}
  for(let x=-1;x<=CS;x++)for(let z=-1;z<=CS;z++)for(let y=0;y<H;y++){
    const b=w.get(cx*CS+x,y,cz*CS+z);if(!b)continue;
    const lv=blockLight(b);if(!lv)continue;
    if(lv>L[idx(x,y,z)]){L[idx(x,y,z)]=lv;q.push(x,y,z)}
    for(const[dx,dy,dz]of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){
      const nx=x+dx,ny=y+dy,nz=z+dz;if(!pass(nx,ny,nz))continue;
      const nl=lv-1;if(nl>L[idx(nx,ny,nz)]){L[idx(nx,ny,nz)]=nl;q.push(nx,ny,nz)}}}
  for(let x=-1;x<=CS;x++)for(let z=-1;z<=CS;z++)for(let y=0;y<H;y++)if(L[idx(x,y,z)]>1)q.push(x,y,z);
  let qi=0;while(qi<q.length){
    const x=q[qi++],y=q[qi++],z=q[qi++],lv=L[idx(x,y,z)];if(lv<=1)continue;
    for(const[dx,dy,dz]of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){
      const nx=x+dx,ny=y+dy,nz=z+dz;if(!pass(nx,ny,nz))continue;
      const nl=lv-1;if(nl>L[idx(nx,ny,nz)]){L[idx(nx,ny,nz)]=nl;q.push(nx,ny,nz)}}}
  return L}
class World{
  constructor(){this.c=new Map()}
  k(cx,cz){return(cx+32768)*65536+cz+32768}
  chunk(cx,cz){const k=this.k(cx,cz);let c=this.c.get(k);if(!c){c=new Uint8Array(CS*H*CS);c.maxY=0;if(WORLD_LIMIT&&Math.max(Math.abs(cx*CS),Math.abs(cz*CS))>WORLD_LIMIT){c.maxY=0}else this.gen(c,cx,cz);this.c.set(k,c)}return c}
  // Oyuncudan uzak, değiştirilmemiş chunk'ları bellekten at (uzağa gidince bellek şişmesin)
  evict(cs,d){for(const[k,c]of this.c){if(c.dirty)continue;const cx=Math.floor(k/65536)-32768,cz=k%65536-32768;
    if(cs.every(([a,b])=>Math.max(Math.abs(cx-a),Math.abs(cz-b))>d))this.c.delete(k)}}
  gen(c,cx,cz){
    const idx=(x,y,z)=>(x*H+y)*CS+z,hs=new Int16Array(CS*CS),bs=new Uint8Array(CS*CS);let maxY=0;
    if(WORLD_DIM===1){this.genNether(c,cx,cz,idx);return}
    // Düzenleme modu: spawn çevresinde Ana Kaya platformu (FLAT_RADIUS), gerisi hiçlik
    if(FLAT_WORLD){
      c.fill(0);
      const PR=Math.max(0,FLAT_RADIUS|0);
      for(let lx=0;lx<CS;lx++)for(let lz=0;lz<CS;lz++){
        const wx=cx*CS+lx,wz=cz*CS+lz;
        if(Math.abs(wx)<=PR&&Math.abs(wz)<=PR)c[idx(lx,0,lz)]=17}
      c.maxY=(Math.abs(cx*CS)<=PR+CS&&Math.abs(cz*CS)<=PR+CS)?1:0;
      return}
    for(let lx=0;lx<CS;lx++)for(let lz=0;lz<CS;lz++){
      const wx=cx*CS+lx,wz=cz*CS+lz,[h,b]=terrain(wx,wz);hs[lx*CS+lz]=h;bs[lx*CS+lz]=b;if(h>maxY)maxY=h;
      for(let y=0;y<=h;y++){let id=h>=54?3:y==h?(h<=WL+1?4:1):y>h-4?2:3;if(y==0)id=17;
        else if(y>2&&y<h-3&&y<52&&Math.abs(vn3(wx/14,y/9,wz/14)-.5)<.08&&Math.abs(vn3(wx/14+50,y/9+50,wz/14+50)-.5)<.08)id=y<=9&&hash(Math.floor(wx/32)*3.7+.2,Math.floor(wz/32)*5.3+.4)<.25?25:0;
        c[idx(lx,y,lz)]=id}
      for(let y=h+1;y<=WL;y++)c[idx(lx,y,lz)]=18;
    }
    // Çakıl kümeleri: her sütunda %0.125 ihtimalle bir merkez (eskiden %0.5; %75 azaltıldı); yalnızca taş ve kum bloklarının yerine yerleşir; yarısı yüzeyde, yarısı yer altında, grup halinde
    for(let gx=-5;gx<CS+5;gx++)for(let gz=-5;gz<CS+5;gz++){const wx=cx*CS+gx,wz=cz*CS+gz;if(hash(wx*1.31+.5,wz*1.77+.5)>=.00125)continue;
      const hh=height(wx,wz),surf=hash(wx+3.3,wz+9.1)<.5,rg=1.8+hash(wx+11.7,wz+5.3)*1.4;if(!surf&&hh<12)continue;
      const gy=surf?hh:4+Math.floor(hash(wx+19.9,wz+23.1)*(hh-8)),ry=surf?1.6:rg*.8;
      for(let x=Math.max(0,Math.floor(gx-rg));x<=Math.min(CS-1,Math.ceil(gx+rg));x++)for(let z=Math.max(0,Math.floor(gz-rg));z<=Math.min(CS-1,Math.ceil(gz+rg));z++)
        for(let y=Math.max(1,Math.floor(gy-ry));y<=Math.min(H-1,Math.ceil(gy+ry));y++){
          if(Math.hypot((x-gx)/rg,(y-gy)/ry,(z-gz)/rg)>1)continue;const i=idx(x,y,z),b=c[i];if(b==3||b==4)c[i]=15}}
    // Lav (oluşma sıklığı %75 düşürüldü: havuz .0004->.0001, cep .6->.15, mağara lavı %25): nadir yüzey havuzları (spawn noktasına 24 blok içinde yok). Yer altında ise mağaralar ve taş içi lav cepleri (aşağıda).
    const spw=spawnC();
    for(let gx=-4;gx<CS+4;gx++)for(let gz=-4;gz<CS+4;gz++){const wx=cx*CS+gx,wz=cz*CS+gz;if(hash(wx*2.17+7.7,wz*1.43+3.1)>=.0001)continue;
      const hc=height(wx,wz);if(hc<=WL+3||hc>=54||Math.hypot(wx-spw.x,wz-spw.z)<24)continue;const rl=2+hash(wx+5.5,wz+8.2)*1.6;
      for(let x=Math.max(0,Math.floor(gx-rl));x<=Math.min(CS-1,Math.ceil(gx+rl));x++)for(let z=Math.max(0,Math.floor(gz-rl));z<=Math.min(CS-1,Math.ceil(gz+rl));z++){
        if(Math.hypot(x-gx,z-gz)>rl)continue;const hcol=hs[x*CS+z];if(hcol<hc-1)continue;
        c[idx(x,hc-1,z)]=25;for(let y=hc;y<=hcol;y++)c[idx(x,y,z)]=0}}
    // Maden damarları: her cevher türünün farklı doğal jeolojik biçimi vardır.
    // Özellikler chunk seed'inden üretildiği için dünya yeniden açıldığında aynı kalır.
    const r=rng((cx*73856093)^(cz*19349663)^(SEED*83492791));
    const oreScale=Math.max(0,Math.min(100,+(WORLD_T.maden_siklik??100)))/100;
    const putOre=(id,x,y,z)=>{if(x<0||x>=CS||z<0||z>=CS||y<1||y>=Math.min(H,hs[x*CS+z]))return;const i=idx(x,y,z);if(c[i]===3)c[i]=id};
    const blob=(id,cx0,cy0,cz0,rx,ry,rz,rough=.16)=>{
      const x0=Math.max(0,Math.floor(cx0-rx-1)),x1=Math.min(CS-1,Math.ceil(cx0+rx+1));
      const z0=Math.max(0,Math.floor(cz0-rz-1)),z1=Math.min(CS-1,Math.ceil(cz0+rz+1));
      for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){
        const top=Math.min(H-1,hs[x*CS+z]-1),y0=Math.max(1,Math.floor(cy0-ry-1)),y1=Math.min(top,Math.ceil(cy0+ry+1));
        for(let y=y0;y<=y1;y++){
          const n=1+(h3(cx*CS+x+id*13,y+id*7,cz*CS+z)-.5)*rough*2;
          if(((x-cx0)/rx)**2+((y-cy0)/ry)**2+((z-cz0)/rz)**2<=n)putOre(id,x,y,z);
        }
      }
    };
    const path=(id,points,radius,vertical=1)=>{
      for(let i=0;i<points.length;i++){
        const a=points[i],b=points[Math.min(i+1,points.length-1)],steps=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])*1.4));
        for(let j=0;j<=steps;j++){const t=j/steps,wig=Math.sin((i+t)*2.1)*.22,xx=a[0]+(b[0]-a[0])*t+wig,yy=a[1]+(b[1]-a[1])*t,zz=a[2]+(b[2]-a[2])*t-wig;
          blob(id,xx,yy,zz,radius*(.72+r()*.55),Math.max(.7,radius*vertical*(.7+r()*.6)),radius*(.72+r()*.55),.22)}
      }
    };
    const makeOre=(id,kind,count,size,minY,maxY,low=false)=>{
      const amount=count*oreScale,whole=Math.floor(amount)+(r()<amount%1?1:0);
      for(let veinNo=0;veinNo<whole;veinNo++){
        const lx=r()*CS,lz=r()*CS,top=hs[Math.min(CS-1,Math.floor(lx))*CS+Math.min(CS-1,Math.floor(lz))],span=Math.max(0,Math.min(maxY,top-2)-minY);
        const cy=minY+(low?r()*r():r())*(span+1),base=Math.sqrt(size)*.55;
        if(kind==='pocket'){ // dar, sıkı ve yuvarlak
          blob(id,lx,cy,lz,base*.72,base*.62,base*.72,.12);
        }else if(kind==='long'){ // uzun, ince damar
          const a=r()*Math.PI*2,len=base*(1.8+r()*1.7),dx=Math.cos(a)*len,dz=Math.sin(a)*len;
          path(id,[[lx-dx*.5,cy-r()*1.2,lz-dz*.5],[lx,cy+(r()-.5)*2,lz],[lx+dx*.5,cy+(r()-.5)*2,lz+dz]],Math.max(.8,base*.48),.7);
        }else if(kind==='curved'){ // kıvrılarak ilerleyen damar ve küçük yan kollar
          const pts=[];let x=lx,y=cy,z=lz,ang=r()*6.28;
          for(let k=0;k<6;k++){pts.push([x,y,z]);ang+=(r()-.5)*1.15;x+=Math.cos(ang)*(.8+base*.42);z+=Math.sin(ang)*(.8+base*.42);y+=(r()-.5)*1.8}
          path(id,pts,Math.max(.9,base*.5),.8);
        }else if(kind==='massive'){ // büyük, düzensiz cevher kütlesi
          blob(id,lx,cy,lz,base*1.8,base*1.15,base*1.65,.3);
          for(let k=0;k<5;k++)blob(id,lx+(r()-.5)*base*2.5,cy+(r()-.5)*base*1.5,lz+(r()-.5)*base*2.5,base*(.45+r()*.5),base*(.35+r()*.45),base*(.45+r()*.5),.25);
        }else if(kind==='rift'){ // yüzeye doğru çıkan dar yarık/damar
          const surf=Math.min(top,cy+5+r()*Math.max(2,top-cy-4)),lean=(r()-.5)*2;
          path(id,[[lx,cy,lz],[lx+lean*.3,cy+(surf-cy)*.35,lz+lean],[lx+lean,surf,lz+lean*.5]],Math.max(.8,base*.43),1.9);
        }else if(kind==='outcrop'){ // yüzeye açılan maden başı; üst katmanda görünür
          const y=Math.max(minY,top-(2+r()*5));
          blob(id,lx,y,lz,base*1.1,base*.75,base*1.05,.24);
          path(id,[[lx,y-base*.6,lz],[lx+(r()-.5)*1.5,top,lz+(r()-.5)*1.5]],Math.max(.9,base*.42),1.3);
        }
      }
    };
    // Kömür: yaygın, küçük kümeler + uzun kıvrımlı damarlar; geniş yükseklik aralığı.
    makeOre(11,'pocket',8,13,3,H,false);makeOre(11,'curved',3,10,5,H,false);
    // Demir: orta boy kütleler ve yer yer uzun damarlar.
    makeOre(12,'massive',3,15,4,Math.min(H,48),true);makeOre(12,'long',4,9,8,H,false);
    // Altın: daha derin, dar ve kıvrımlı damarlar; nadiren yüzeye yaklaşan yarık.
    makeOre(13,'curved',3,8,2,28,true);makeOre(13,'rift',1,7,5,25,true);
    // Elmas: çok derin, küçük ve sıkı kümeler; çok nadiren devasa bir damar.
    makeOre(14,'pocket',3,5,1,14,true);makeOre(14,'massive',r()<.07?1:0,16,1,11,true);
    // Nadir yüzey maden çıkıntıları: özellikle kömür/demir, çok seyrek altın.
    makeOre(11,'outcrop',1,7,WL+2,H,false);makeOre(12,'outcrop',r()<.24?1:0,6,WL+2,H,false);
    if(r()<.025)makeOre(13,'outcrop',1,4,WL+2,H,false);
    if(r()<.15)blob(25,2+r()*(CS-4),3+r()*8,2+r()*(CS-4),1.7,1.3,1.7,.15); // taş içi lav cebi
    // Havaya (mağara/boşluk) temas eden madenler %50 ihtimalle taş'a döner
    const ORE_IDS={11:1,12:1,13:1,14:1};
    for(let lx=0;lx<CS;lx++)for(let lz=0;lz<CS;lz++)for(let y=1;y<H-1;y++){
      const i=idx(lx,y,lz);if(!ORE_IDS[c[i]])continue;
      let air=false;
      for(const[dx,dy,dz] of [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){
        const nx=lx+dx,ny=y+dy,nz=lz+dz;
        if(nx<0||nx>=CS||nz<0||nz>=CS||ny<0||ny>=H)continue;
        if(c[idx(nx,ny,nz)]===0){air=true;break}
      }
      if(air&&r()<.5)c[i]=3;
    }
    // Ağaçlar: ormanda sık, tepelerde seyrek, ovada ve dağda yok
    for(let lx=2;lx<14;lx++)for(let lz=2;lz<14;lz++){const b=bs[lx*CS+lz],h=hs[lx*CS+lz],wx=cx*CS+lx,wz=cz*CS+lz;
      const treeChance=Math.max(0,Math.min(100,+(WORLD_T.agac_siklik??1.5)))/100;
      if(WORLD_T.agaclar!==false&&(b==1||b==2)){if(h>WL+1&&h<54&&c[idx(lx,h,lz)]==1&&hash(wx*1.7,wz*2.3)<treeChance*(b==1?1:.35)){
        const amin=Math.max(1,+WORLD_T.agac_min||4),amax=Math.max(amin,+WORLD_T.agac_max||6),th=Math.round(amin+hash(wx,wz)*(amax-amin)),wood=+WORLD_T.agac_odun||5,leaf=+WORLD_T.agac_yaprak||6,put=(x,y,z,id)=>{const i=idx(x,y,z);if(y<H&&!c[i])c[i]=id};
        for(let y=1;y<=th;y++)put(lx,h+y,lz,wood);
        for(let dx=-2;dx<=2;dx++)for(let dz=-2;dz<=2;dz++)for(let dy=th-1;dy<=th+1;dy++)if(Math.abs(dx)+Math.abs(dz)+(dy-th+1)<4)put(lx+dx,h+dy,lz+dz,leaf);
        maxY=Math.max(maxY,h+th+2)}}}
    // Düzenleyicide tanımlanan yapılar: blok listesi varsa tam yerleşim, yoksa eski tek blok tabanı.
    const structures=Object.values((typeof GORSEL!=="undefined"&&GORSEL.cfg&&GORSEL.cfg.yapilar)||{});
    if(structures.length){const st=structures[Math.floor(hash(cx*17.3,cz*29.1)*structures.length)],chance=Math.max(0,Math.min(100,+st.siklik||0));
      if(hash(cx*91.7+SEED,cz*37.1-SEED)*100<chance){
        const bx=4+Math.floor(hash(cx+7,cz+3)*7),bz=4+Math.floor(hash(cx+2,cz+9)*7),base=hs[bx*CS+bz];
        const izin=Array.isArray(st.spawn_bloklari)?st.spawn_bloklari.map(String):[];
        const zemin=c[idx(bx,base,bz)];
        if(izin.length&&!izin.includes(String(zemin))){c.maxY=maxY+2;return c}
        const bl=Array.isArray(st.bloklar)?st.bloklar:null;
        if(bl&&bl.length){
          for(const row of bl){const rx=+row[0]|0,ry=+row[1]|0,rz=+row[2]|0,bid=Math.max(1,Math.min(255,+row[3]|0));
            const x=bx+rx,z=bz+rz,y=base+1+ry;if(x<0||x>=CS||z<0||z>=CS||y<0||y>=H)continue;c[idx(x,y,z)]=bid;if(y>maxY)maxY=y}
        }else{const bid=Math.max(1,Math.min(255,+st.blok||3));for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++){const x=bx+dx,z=bz+dz;if(x>=0&&x<CS&&z>=0&&z<CS)c[idx(x,base+1,z)]=bid}maxY=Math.max(maxY,base+1)}
      }}
    c.maxY=maxY+2}
  // Nether: nether taşı zemin/tavan, lav gölleri, engebeli sütunlar (ağaç/su yok)
  genNether(c,cx,cz,idx){
    c.fill(0);let maxY=0;
    const floorBase=28, ceilY=Math.min(H-2,72);
    for(let lx=0;lx<CS;lx++)for(let lz=0;lz<CS;lz++){
      const wx=cx*CS+lx,wz=cz*CS+lz;
      // Engebeli zemin yüksekliği
      const n1=vn(wx/40+3.1,wz/40+7.7),n2=vn(wx/12,wz/12);
      let h=floorBase+Math.floor(n1*10+n2*4);
      h=Math.max(8,Math.min(ceilY-8,h));
      // Lav okyanusu bölgelerinde zemin daha alçak
      const lavaSea=vn(wx/90+1.2,wz/90+4.5);
      if(lavaSea<.22)h=Math.min(h,12+Math.floor(lavaSea*20));
      for(let y=0;y<=h;y++){
        let id=28; // nether taşı
        if(y===0)id=17; // ana kaya alt
        else if(y<4&&lavaSea<.28)id=25; // alt lav
        else if(y===h&&lavaSea<.18)id=25; // yüzey lav gölü
        c[idx(lx,y,lz)]=id;
      }
      // Tavan
      const ch=ceilY-Math.floor(vn(wx/25,wz/25)*3);
      for(let y=ch;y<H;y++)c[idx(lx,y,lz)]=y===H-1?17:28;
      // Lav sütunları / dikey lav
      if(hash(wx*2.1,wz*3.3)<.008){
        const top=Math.min(ch-1,h+8+Math.floor(hash(wx,wz)*12));
        for(let y=h+1;y<=top;y++)if(!c[idx(lx,y,lz)])c[idx(lx,y,lz)]=25;
      }
      // Stalaktit / sütun
      if(hash(wx*1.9+9,wz*2.7+1)<.012){
        const ph=h+1+Math.floor(hash(wx+4,wz+8)*Math.max(4,ch-h-4));
        for(let y=h+1;y<ph&&y<ch;y++)c[idx(lx,y,lz)]=28;
      }
      if(ch>maxY)maxY=ch;
      if(h>maxY)maxY=h;
    }
    c.maxY=maxY;
  }
  get(x,y,z){if(y<0)return 0;if(y>=H)return 0;return this.chunk(x>>4,z>>4)[((x&15)*H+y)*CS+(z&15)]}
  set(x,y,z,id){if(y<0||y>=H)return;const c=this.chunk(x>>4,z>>4);c[((x&15)*H+y)*CS+(z&15)]=id;c.dirty=1;if(id==26&&typeof fireSet=='function')fireSet(x,y,z);if(id&&y>c.maxY)c.maxY=y}
  build(cx,cz){
    const mk=()=>({p:[],u:[],c:[],i:[],t:[],n:0}),A=mk(),W=mk(),SY=mk(),D=[],top=Math.min(H,this.chunk(cx,cz).maxY+2);
    const light=buildLight(this,cx,cz),S=CS+2;
    const li=(x,y,z)=>{x=Math.max(-1,Math.min(CS,x));y=Math.max(0,Math.min(H-1,y));z=Math.max(-1,Math.min(CS,z));return light[((x+1)*H+y)*S+(z+1)]};
    // 0 → koyu mağara (ama yüz tamamen yutulmasın), 15 → tam
    const lm=v=>.265+.735*(v/15); // maks. karanlık azaltıldı
    // Yatak: iki hücrelik (37 baş, 38 ayak) alçak geometri. Yön komşu parçadan çıkarılır;
    // bu nedenle yön ayrıca dünya kayıt formatına ihtiyaç duymadan korunur.
    const bedTile=(BLOCK_TILES[37]||[0])[0];
    const bedBox=(x,y,z,w,h,d,shade)=>{
      const faces=[
        [[x,y,z+d],[x+w,y,z+d],[x+w,y+h,z+d],[x,y+h,z+d]],
        [[x+w,y,z],[x,y,z],[x,y+h,z],[x+w,y+h,z]],
        [[x,y+h,z],[x+w,y+h,z],[x+w,y+h,z+d],[x,y+h,z+d]],
        [[x,y,z+d],[x+w,y,z+d],[x+w,y,z],[x,y,z]],
        [[x,y,z],[x,y,z+d],[x,y+h,z+d],[x,y+h,z]],
        [[x+w,y,z+d],[x+w,y,z],[x+w,y+h,z],[x+w,y+h,z+d]]
      ];
      const sh=[.82,.72,1,.55,.7,.7];
      for(let f=0;f<6;f++){const vs=faces[f],base=A.n;vs.forEach((v,i)=>{A.p.push(v[0],v[1],v[2]);const c=shade*sh[f];A.c.push(c,c,c);A.u.push(i===0||i===3?0:1,i<2?0:1)});A.i.push(base,base+1,base+2,base,base+2,base+3);A.t.push(bedTile);A.n+=4}
    };
    for(let lx=0;lx<CS;lx++)for(let lz=0;lz<CS;lz++)for(let y=0;y<top;y++){
      const wx=cx*CS+lx,wz=cz*CS+lz,b=this.get(wx,y,wz);if(!b)continue;if(b==20||b==21){D.push([lx,y,lz,b]);continue}
      if(b==37||b==38){
        const dirs=[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]];let partner=null;
        for(const q of dirs){const nb=this.get(wx+q[0],y,wz+q[2]);if((b==37&&nb==38)||(b==38&&nb==37)){partner=q;break}}
        // Bozuk/kayıp eşte de tek hücreli yatak görünür; sağlam eşleşmede başlık dış kenarda çizilir.
        const axis=partner&&Math.abs(partner[0])? 'x':'z';
        const shade=lm(Math.max(li(lx,y,lz),blockLight(37)));
        // Ayaklar, ahşap çerçeve ve üst yatak yüzeyi.
        bedBox(lx+.09,y+.02,lz+.09,.12,.19,.12,shade);
        bedBox(lx+.79,y+.02,lz+.09,.12,.19,.12,shade);
        bedBox(lx+.09,y+.02,lz+.79,.12,.19,.12,shade);
        bedBox(lx+.79,y+.02,lz+.79,.12,.19,.12,shade);
        bedBox(lx+.06,y+.16,lz+.06,.88,.13,.88,shade);
        bedBox(lx+.07,y+.29,lz+.07,.86,.055,.86,shade);
        if(b==37){
          if(partner){if(axis==='x'){const hx=partner[0]>0?lx+.02:lx+.82;bedBox(hx,y+.29,lz+.06,.16,.43,.88,shade)}else{const hz=partner[2]>0?lz+.02:lz+.82;bedBox(lx+.06,y+.29,hz,.88,.43,.16,shade)}}
          else bedBox(lx+.06,y+.29,lz+.06,.88,.43,.16,shade);
        }
        continue;
      }
      if(b==26||b==27){const tid=BLOCK_TILES[b][0],fl=lm(Math.max(li(lx,y,lz),blockLight(b)));
        for(const q of[[[0,0,0],[1,0,1],[1,1,1],[0,1,0]],[[1,0,0],[0,0,1],[0,1,1],[1,1,0]]])for(const rev of[0,1]){const vs=rev?[q[1],q[0],q[3],q[2]]:q;
          vs.forEach((v,i)=>{A.p.push(lx+v[0],y+v[1],lz+v[2]);A.c.push(fl,fl,fl);const L=rev?(i==1||i==2):(i==0||i==3);A.u.push(L?0:1,i<2?0:1)});
          A.i.push(A.n,A.n+1,A.n+2,A.n,A.n+2,A.n+3);A.t.push(tid);A.n+=4}
        continue}const o=b==18?W:semiBlok(b)?SY:A;
      for(let f=0;f<6;f++){const[d,vs,sh]=FACES[f];
        const nb=this.get(wx+d[0],y+d[1],wz+d[2]);if(nb&&!(transparentBlock(nb)&&!(b==nb&&(b==9||b==18))))continue;
        const bt=BLOCK_TILES[b],t=f==2?bt[1]:f==3?bt[2]:f==4&&bt[3]!=null?bt[3]:bt[0];
        // Dış hücre ışığı (kenar dahil); blok hücresiyle max → chunk kenarı / hatalı 0 yok
        const outL=lm(Math.max(li(lx+d[0],y+d[1],lz+d[2]),li(lx,y,lz)));
        vs.forEach((v,i)=>{const s=sh*vertAO(this,wx,y,wz,d,v)*outL;o.p.push(lx+v[0],y+v[1],lz+v[2]);o.c.push(s,s,s);o.u.push(i==0||i==3?0:1,i<2?0:1)});
        o.i.push(o.n,o.n+1,o.n+2,o.n,o.n+2,o.n+3);o.t.push(t);o.n+=4}
    }
    const mg=o=>{const g=new THREE.BufferGeometry(),by=new Map();
      for(let f=0;f<o.t.length;f++){const t=o.t[f]??0;if(!by.has(t))by.set(t,[]);by.get(t).push(...o.i.slice(f*6,f*6+6))}
      const indices=[];for(const[t,arr]of by){const start=indices.length;indices.push(...arr);g.addGroup(start,arr.length,t)}
      g.setAttribute('position',new THREE.Float32BufferAttribute(o.p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(o.u,2));
      g.setAttribute('color',new THREE.Float32BufferAttribute(o.c,3));g.setIndex(indices);return g};
    return[mg(A),mg(W),D,mg(SY)];
  }
}
