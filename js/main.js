// Tarayıcıda Ctrl+W etkin sekmeyi kapatır. Oyun açıkken bu kısayolu
// en erken aşamada yakala; sohbet/ayar giriş alanlarında da sekme kapanmasın.
document.addEventListener('keydown',e=>{if(e.ctrlKey&&(e.code==='KeyW'||e.key?.toLowerCase()==='w')){e.preventDefault();e.stopImmediatePropagation()}},true);

setSeed(Math.floor(Math.random()*1000000));let SP=findSpawn();
const world=new World(),skyColor=(GORSEL.cfg.dunya_ayarlari?.gok_yuzu?.renk||'#87ceeb'),sky=new THREE.Color(skyColor),$=id=>document.getElementById(id);
const NAMES={1:'Çimen',2:'Toprak',3:'Taş',4:'Kum',5:'Odun',6:'Yaprak',7:'Tahta',8:'Kırıktaş',9:'Cam',10:'Tuğla',11:'Kömür Cevheri',12:'Demir Cevheri',13:'Altın Cevheri',14:'Elmas Cevheri',15:'Çakıl',16:'Obsidyen',18:'Su',20:'Kapı',21:'Açık Kapı',22:'Sandık',23:'Fırın',140:'Ham Demir',141:'Ham Altın',142:'Demir Külçesi',143:'Altın Külçesi',144:'Pişmiş Yemek'};
let R=6,sens=.0022,fov=75,state='menu',invOpen=false,chatOpen=false,creative=false,EDIT_MODE=false;
NAMES[37]='Yatak';
try{const s=JSON.parse(localStorage.mc||'{}');R=s.R||R;sens=s.sens||sens;fov=s.fov||fov;creative=!!s.c}catch(e){}
const renderer=new THREE.WebGLRenderer({antialias:false,powerPreference:'high-performance'});
renderer.setSize(innerWidth,innerHeight);
// Yüz gölgelemesi (vertex color) zaten var; gerçek zamanlı gölge haritası her şeyi karartıyordu — kapalı.
renderer.shadowMap.enabled=false;
renderer.sortObjects=false;
const scene=new THREE.Scene();
scene.background=sky;
scene.fog=new THREE.Fog(sky,10,R*16-10);
const hemiLight=new THREE.HemisphereLight(0xeaf4ff,0x8a9070,1.55);
scene.add(hemiLight);
const ambientLight=new THREE.AmbientLight(0xffffff,0.55);
scene.add(ambientLight);
const sunLight=new THREE.DirectionalLight(0xfff7e8,0.85);
sunLight.castShadow=false;
scene.add(sunLight);
scene.add(sunLight.target);
// Oyun saati: varsayılan 20 tick/sn, 24000 tick = 20 dakika.
const initialWorldTick=Number(GORSEL.cfg.dunya_ayarlari?.gun_dongusu?.baslangic);
let worldTicks=Number.isFinite(initialWorldTick)?initialWorldTick:1000;
const dayCfg=()=>GORSEL.cfg.dunya_ayarlari?.gun_dongusu||{};
let dayVisualKey='';
let sleeping=false,sleepTimer=0,sleepTarget=null;
function dayLength(){const c=dayCfg();return Math.max(1200,Math.min(240000,Number(c.gun_tick)||24000))}
function isNight(){const t=((worldTicks%dayLength())+dayLength())%dayLength();return t>=12542&&t<23460} // MC: canavar spawni / uyku aralığı
function wakeMorning(){worldTicks=1000;sleeping=false;sleepTimer=0;sleepTarget=null;dayNightTick(0);toast('Sabah oldu!')}
function beginSleep(x,y,z){if(!isNight()){toast('Şu anda uyuyamazsın.');return}if(sleeping)return;sleeping=true;sleepTimer=0;sleepTarget={x,y,z};P.vx=P.vy=P.vz=0;mouseL=mouseR=false;brk.p=0;brk.k='';document.exitPointerLock();if(Net.on)Net.actions.push({type:'sleep',x,y,z});else toast('Uyuyorsun...');}
function leaveBed(){if(!sleeping)return;sleeping=false;sleepTimer=0;sleepTarget=null;if(Net.on)Net.actions.push({type:'wake'});toast('Yataktan kalktın.')}

function dayNightTick(dt){
 const c=dayCfg(),tps=Math.max(1,Math.min(200,Number(c.tick_saniye)||20)),dayLen=Math.max(1200,Math.min(240000,Number(c.gun_tick)||24000));
 // MC uyumu: 0=şafak, 6000=öğle, 12000=gün batımı, 18000=gece yarısı, 24000=şafak
 worldTicks=(worldTicks+dt*tps)%(dayLen);const phase=worldTicks/dayLen;
 // Güneş açısı: şafakta ufukta, öğleyin tepede
 const angle=phase*Math.PI*2-Math.PI/2;
 // daylight: sin(phase*2π) → 0..1..0 gündüz (0–12000), gece 0. ESKİ formül -π/2 kaymalıydı (öğleyi gece yapıyordu).
 const daylight=Math.max(0,Math.sin(phase*Math.PI*2));
 const amb=.12+daylight*.58,hemi=.18+daylight*1.12,sun=.04+daylight*.92;
 ambientLight.intensity=amb;hemiLight.intensity=hemi;sunLight.intensity=sun;
 sunLight.position.set(P.x+Math.cos(angle)*80,Math.max(8,P.y+Math.sin(angle)*90),P.z+25);
 const night=new THREE.Color('#071329'),day=new THREE.Color(c.gok_rengi||skyColor);
 const mix=Math.max(0,Math.min(1,(daylight-.02)/.42));
 const col=night.clone().lerp(day,mix);scene.background.copy(col);scene.fog.color.copy(col);
}

// Bulutlar: ayarlardan kapatılabilir; oyuncunun çevresinde yavaşça takip eder.
const skyCfg=GORSEL.cfg.dunya_ayarlari?.gok_yuzu||{},clouds=new THREE.Group();
if(skyCfg.bulutlar!==false){const cm=new THREE.MeshBasicMaterial({color:skyCfg.bulut_renk||'#ffffff'});for(let i=0;i<18;i++){const w=3+(i%3),h=.55+(i%2)*.25,d=2+(i%4)*.6,m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),cm);m.position.set(((i*37)%150)-75,72+(i%4)*2,((i*53)%150)-75);clouds.add(m)}scene.add(clouds)}
document.body.appendChild(renderer.domElement);
const cam=new THREE.PerspectiveCamera(fov,innerWidth/innerHeight,.05,300);cam.rotation.order='YXZ';
renderer.autoClear=false;const handScene=new THREE.Scene(),handCam=new THREE.PerspectiveCamera(fov,innerWidth/innerHeight,.01,10);handScene.add(handCam);
const chunkFrustum=new THREE.Frustum(),chunkMatrix=new THREE.Matrix4();
// Sadece görüş hacmi (frustum) + kameranın net arkası. Ray-oklüzyon y22 civarında tepeleri yanlışlıkla siliyordu (xray).
function cullChunks(){cam.updateMatrixWorld();chunkMatrix.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
  if(chunkFrustum.setFromProjectionMatrix)chunkFrustum.setFromProjectionMatrix(chunkMatrix);else chunkFrustum.setFromMatrix(chunkMatrix);
  const ex=cam.position.x,ez=cam.position.z;
  const lx=-Math.sin(P.yaw),lz=-Math.cos(P.yaw); // yatay bakış; pitch ile yükseklik oklüzyonu yapma
  for(const ms of meshes.values()){
    let vis=chunkFrustum.intersectsBox(ms.bounds);
    if(vis){
      const bx=(ms.bounds.min.x+ms.bounds.max.x)*.5,bz=(ms.bounds.min.z+ms.bounds.max.z)*.5;
      const vx=bx-ex,vz=bz-ez,vd=Math.hypot(vx,vz)||1;
      // Yalnızca uzakta ve net arkada olanları gizle (yüksekliğe bağlı değil)
      if(vd>32&&(vx*lx+vz*lz)/vd<-.55)vis=false}
    for(const m of ms)m.visible=vis}}
function draw(){cullChunks();renderer.clear();renderer.render(scene,cam);if(state=='play'&&hand.visible){handCam.fov=cam.fov;handCam.aspect=cam.aspect;handCam.rotation.z=cam.rotation.z;handCam.updateProjectionMatrix();renderer.clearDepth();renderer.render(handScene,handCam)}}
addEventListener('resize',()=>{renderer.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()});
function apply(){scene.fog.far=R*16-10;cam.fov=fov;cam.updateProjectionMatrix();try{localStorage.mc=JSON.stringify({R,sens,fov,c:creative})}catch(e){}}
$('s-rd').value=R;$('s-se').value=sens*1000;$('s-fv').value=fov;
$('s-rd').oninput=e=>{R=+e.target.value;apply()};$('s-se').oninput=e=>{sens=e.target.value/1000;apply()};$('s-fv').oninput=e=>{fov=+e.target.value;apply()};
(function(){const el=$('s-music'),val=$('s-music-val');if(!el)return;const cur=(window.BeleSes&&BeleSes.getMusicVol)?BeleSes.getMusicVol():100;el.value=cur;if(val)val.textContent=cur;el.oninput=e=>{const v=+e.target.value;if(val)val.textContent=v;if(window.BeleSes)BeleSes.setMusicVol(v)}}());
const atlas=makeAtlas(); // Yalnızca 2D envanter ikonları için; WebGL blok dokusu olarak kullanılmaz.
// Her blok dokusu doğrudan kendi PNG/JPG dosyasından yüklenir.
// Canvas atlası WebGL'e aktarılmadığı için file:// kaynaklı kirli-canvas hatası blokları karartamaz.
const tileCount=Object.keys(GORSEL.cfg.dokular||{}).length+1;
const makeBlockMaterials=(extra={})=>Array.from({length:tileCount},(_,i)=>new THREE.MeshBasicMaterial({map:GORSEL.texture(i),vertexColors:true,...extra}));
const mat=makeBlockMaterials({alphaTest:.5});
const matW=makeBlockMaterials({transparent:true,opacity:.65,depthWrite:false,alphaTest:.5});
const matYari=makeBlockMaterials({transparent:true,depthWrite:false,side:THREE.DoubleSide,alphaTest:.01});
function tileTex(t){return GORSEL.texture(t)}
const doorGeo=new THREE.BoxGeometry(.12,1,.92),doorMat=new THREE.MeshBasicMaterial({map:tileTex(BLOCK_TILES[20][0])}),meshes=new Map(),rm=m=>{scene.remove(m);if(!m.userData.shared)m.geometry.dispose()};
function loadChunk(cx,cz){const k=world.k(cx,cz),old=meshes.get(k);if(old)old.forEach(rm);
  const[ga,gw,ds,gs]=world.build(cx,cz),ms=[new THREE.Mesh(ga,mat),new THREE.Mesh(gw,matW),new THREE.Mesh(gs,matYari)];
  ms.forEach((m,i)=>{m.position.set(cx*CS,0,cz*CS);m.castShadow=i===0;m.receiveShadow=true;scene.add(m)});
  ds.forEach(([lx,y,lz,b])=>{const d=new THREE.Mesh(doorGeo,doorMat);d.userData.shared=1;d.castShadow=true;d.receiveShadow=true;d.position.set(cx*CS+lx+.5,y+.5,cz*CS+lz+.5);if(b==21)d.rotation.y=Math.PI/2;scene.add(d);ms.push(d)});
  ms.cx=cx;ms.cz=cz;ms.bounds=new THREE.Box3(new THREE.Vector3(cx*CS,0,cz*CS),new THREE.Vector3((cx+1)*CS,H,(cz+1)*CS));meshes.set(k,ms)}
const P={x:SP.x,y:SP.y,z:SP.z,vx:0,vy:0,vz:0,yaw:0,pitch:0,ground:false,fly:false};
const eyeHeight=()=>sneakHeld()?1.12:1.62, playerHeight=()=>sneakHeld()?1.24:1.79;
const blockCfg=id=>(GORSEL.cfg.bloklar||{})[id]||{};
const isLiquidId=id=>!!(id&&blockCfg(id).sivi)||id===18||id===25;
const liquidExtinguishesId=id=>id===18||!!(id&&blockCfg(id).ates_sondurur);
const sol=(x,y,z)=>{const b=world.get(x,y,z),q=blockCfg(b);return b&&!q.gecilir&&!q.sivi&&b!=18&&b!=21&&b!=25&&b!=26};
const hit=(px,py,pz)=>{const r=.3,h=playerHeight();for(let x=Math.floor(px-r);x<=Math.floor(px+r);x++)for(let y=Math.floor(py);y<=Math.floor(py+h-.01);y++)for(let z=Math.floor(pz-r);z<=Math.floor(pz+r);z++)if(sol(x,y,z))return true;return false};
// Eğilirken kenardan düşmemek için: ayakların altında en az bir katı destek var mı?
const hasGroundSupport=(px,py,pz)=>{const r=.3,y=Math.floor(py-.05);for(let x=Math.floor(px-r);x<=Math.floor(px+r);x++)for(let z=Math.floor(pz-r);z<=Math.floor(pz+r);z++)if(sol(x,y,z))return true;return false};
// hotbar & envanter & üretim
Object.assign(NAMES,{17:'Ana Kaya',25:'Lav',27:'Meşale',160:'Çakmak',161:'Çakıl Taşı',19:'Çalışma Masası',100:'Çubuk',110:'Tahta Kazma',111:'Taş Kazma',112:'Demir Kazma',113:'Altın Kazma',114:'Elmas Kazma',120:'Tahta Kürek',121:'Taş Kürek',122:'Demir Kürek',123:'Altın Kürek',124:'Elmas Kürek',130:'Tahta Kılıç',131:'Taş Kılıç',132:'Demir Kılıç',133:'Altın Kılıç',134:'Elmas Kılıç',150:'Tahta Balta',151:'Taş Balta',152:'Demir Balta',153:'Altın Balta',154:'Elmas Balta',243:'Çiğ Tavuk Eti',244:'Pişmiş Tavuk Eti',245:'Tüy',246:'Ok',247:'Yay',248:'İplik',249:'Örümcek Gözü',250:'Barut',251:'Kemik'});
const slots=Array(36).fill(null),armorSlots=Array(4).fill(null),ARMOR_SLOT_NAMES=['kask','gogus','bacak','bot'],REC={},ALL=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,18,19,20,22,23,100,110,111,112,113,114,120,121,122,123,124,130,131,132,133,134,150,151,152,153,154,140,141,142,143,144,145,146,147,148,24,25,27,37,160,161,243,244,245,246,247,248,249,250,251],TCOL={110:[160,128,80],111:[130,130,130],112:[216,175,147],113:[252,205,60],114:[93,219,213],120:[160,128,80],121:[130,130,130],122:[216,175,147],123:[252,205,60],124:[93,219,213],130:[160,128,80],131:[130,130,130],132:[216,175,147],133:[252,205,60],134:[93,219,213]};
let sel=0,cursor=null,craft=Array(9).fill(null),csz=2;let bowCharging=false,bowCharge=0;const ARROWS=new Map();let arrowSeq=1;
const RR=(rows,o,n)=>REC[rows.map(r=>r.join(',')).join('|')]=[o,n];
// Özelleştirme uygulamasından eklenen blok/item kayıtlarını oyunun envanterine ve üretim sistemine bağla.
for(const [id,b] of Object.entries(GORSEL.cfg.bloklar||{})){const n=+id;if(n>0&&n<256){NAMES[n]=b.ad||('Blok '+n);if(!ALL.includes(n))ALL.push(n);}} // DROP burada henüz tanımlı değil; 'dusur' değerleri aşağıda (HARD/NEED/DROP satırından sonra) okunur
for(const [id,it] of Object.entries(GORSEL.cfg.esyalar||{})){const n=+id;if(n>=100&&n<256){NAMES[n]=it.ad||NAMES[n]||('Item '+n);if((n>=162||n>=200)&&!ALL.includes(n))ALL.push(n);}}
// Düzenleyicide silinen eşyalar yaratıcı listeden de kalkar (kayıt listesi doluysa)
if(Object.keys(GORSEL.cfg.esyalar||{}).length)for(let i=ALL.length-1;i>=0;i--){const n=ALL[i];if(n>=100&&!GORSEL.cfg.esyalar[n])ALL.splice(i,1)}
for(const [id,b] of Object.entries(GORSEL.cfg.bloklar||{})){if(b.tarif)kayitliTarif(b,id)}
for(const [id,b] of Object.entries(GORSEL.cfg.esyalar||{})){if(b.tarif)kayitliTarif(b,id)}
// Düzenleyicide oluşturulan tarifler: çalışma masası, serbest üretim ve fırın.
const SERBEST_REC=[],FURNACE_RECIPES=[];
for(const r of Object.values(GORSEL.cfg.tarifler||{})){if(!r||!r.sonuc)continue;const out=[+r.sonuc,Math.max(1,+r.sonuc_miktar||1)];
 if(r.tur==='calisma_masasi'&&Array.isArray(r.oruntu)){try{const rows=[0,1,2].map(y=>r.oruntu.slice(y*3,y*3+3).map(Number));const cols=[0,1,2].filter(x=>rows.some(y=>y[x]));const norm=rows.filter(y=>y.some(Boolean)).map(y=>cols.map(x=>y[x]||0));if(norm.length)REC[norm.map(y=>y.join(',')).join('|')]=out}catch(e){console.warn('Geçersiz çalışma masası tarifi',r)}}
 else if(r.tur==='serbest'&&Array.isArray(r.malzemeler))SERBEST_REC.push({malzemeler:r.malzemeler.filter(m=>m&&+m.id>0).map(m=>({id:+m.id,n:Math.max(1,+m.miktar||1)})),out});
 else if(r.tur==='firin'&&+r.girdi>0)FURNACE_RECIPES.push({girdi:+r.girdi,girdi_miktar:Math.max(1,+r.girdi_miktar||1),yakit_miktar:Math.max(1,+r.yakit_miktar||1),sure:Math.max(.1,+r.pisirme_suresi||10),out});
}
function kayitliTarif(b,id){try{const rows=b.tarif.split('/').map(r=>r.split(',').map(Number));const cols=[0,1,2].filter(c=>rows.some(r=>(r[c]||0)!==0));const norm=rows.filter(r=>r.some(Boolean)).map(r=>cols.map(c=>r[c]||0));if(norm.length)REC[norm.map(r=>r.join(',')).join('|')]=[+id,+b.tarif_miktar||1]}catch(e){console.warn('Geçersiz özel tarif',id,e)}}
// Eski (kodda gömülü) tarifler yalnızca gorseller.json'da hiç tarif yoksa devreye girer; aksi halde tarifler tamamen düzenleyiciden okunur (silinen tarif geri gelmez).
const ESKI_TARIF=!Object.keys(GORSEL.cfg.tarifler||{}).length;
if(ESKI_TARIF){
RR([[5]],7,4);RR([[7],[7]],100,4);RR([[7,7],[7,7]],19,1);
[[7,110],[8,111],[142,112],[143,113],[14,114]].forEach(([m,o])=>RR([[m,m,m],[0,100,0],[0,100,0]],o,1));
[[7,120],[8,121],[142,122],[143,123],[14,124]].forEach(([m,o])=>RR([[m],[100],[100]],o,1));
[[7,130],[8,131],[142,132],[143,133],[14,134]].forEach(([m,o])=>RR([[m],[m],[100]],o,1));
[[7,150],[8,151],[142,152],[143,153],[14,154]].forEach(([m,o])=>{RR([[m,m],[m,100],[0,100]],o,1);RR([[m,m],[100,m],[100,0]],o,1)});
RR([[5,5],[5,5]],22,1);RR([[8,8,8],[8,0,8],[8,8,8]],23,1);RR([[7,7],[7,7],[7,7]],20,1);
RR([[11],[100]],27,4); // meşale: kömür + çubuk
RR([[24,24,24],[7,7,7]],37,1); // yatak: üç yün + üç tahta
}
let recipeConsume=null;
function recipe(){recipeConsume=null;const fl=craft.slice(0,csz*csz).filter(Boolean);if(ESKI_TARIF&&fl.length==2&&fl.some(s=>s.id==142)&&fl.some(s=>s.id==161))return[160,1]; // çakmak: demir külçesi + çakıl taşı
  const g=[];for(let r=0;r<csz;r++)g.push(craft.slice(r*csz,r*csz+csz).map(s=>s?s.id:0));
  const rows=g.filter(r=>r.some(Boolean));if(!rows.length)return null;const cols=[...Array(csz).keys()].filter(c=>g.some(r=>r[c]));
  const exact=REC[rows.map(r=>cols.map(c=>r[c]).join(',')).join('|')];if(exact)return exact;
 const have=new Map();for(const st of craft.slice(0,csz*csz))if(st)have.set(st.id,(have.get(st.id)||0)+st.n);
 for(const rr of SERBEST_REC){const need=new Map();for(const m of rr.malzemeler)need.set(m.id,(need.get(m.id)||0)+m.n);if(need.size===have.size&&[...need].every(([k,n])=>have.get(k)===n)){recipeConsume=need;return rr.out}}return null}
const TOOLK=[11,12,13,15],TOOLMAX=[59,131,250,32,1561]; // tahta, taş, demir, altın, elmas (Minecraft değerleri)
// 5. aşama: dayanıklılık / hasar / tür / yığın kuralları js/esya.js (EsyaLib) içindedir; istemci ve sunucu aynı kodu kullanır.
const itemCfg=id=>(GORSEL.cfg.esyalar||{})[id]||{},durMax=id=>EsyaLib.durMax(GORSEL.cfg,id),isTool=id=>EsyaLib.durable(GORSEL.cfg,id),
  itemMetaOf=id=>(window._itemMeta&&window._itemMeta[id])||null,
  maxStack=id=>{const m=itemMetaOf(id);if(m&&m.free)return 9999;return EsyaLib.maxStack(GORSEL.cfg,id)},
  itemKind=id=>EsyaLib.kind(GORSEL.cfg,id),weaponDmg=id=>{const m=itemMetaOf(id);if(m&&m.hasar!=null)return Number(m.hasar)||0;return EsyaLib.weaponDamage(GORSEL.cfg,id)};
function toast(t){const e=$('toast');if(!e)return;e.textContent=t;e.classList.remove('on');void e.offsetWidth;e.classList.add('on')}
function icon(c,id){c.width=c.height=32;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(getIcon(id),0,0)}

const armorCfg=id=>{const r=itemCfg(id);return r&&r.zirh_slot?r:null};
const armorSlotIndex=id=>{const r=armorCfg(id);if(!r)return-1;return ARMOR_SLOT_NAMES.indexOf(r.zirh_slot)};
const armorDefense=()=>{let t=0;for(const s of armorSlots)if(s){const r=armorCfg(s.id);if(r)t+=Number(r.zirh_puan)||0}return t};
function tryEquipArmor(fromArr,fromIdx){const s=fromArr[fromIdx];if(!s)return false;const si=armorSlotIndex(s.id);if(si<0)return false;
  const prev=armorSlots[si];armorSlots[si]={id:s.id,n:1,d:s.d||0};fromArr[fromIdx]=prev;return true}
function isHiddenCreative(id){const r=itemCfg(id);if(r&&r.gizle_yaratici)return true;const b=(GORSEL.cfg.bloklar||{})[id];return!!(b&&b.gizle_yaratici)}
const creativeList=()=>ALL.filter(id=>!isHiddenCreative(id));
function fill(d,it){d.innerHTML='';if(!it)return;const c=document.createElement('canvas');icon(c,it.id);d.appendChild(c);
  if(it.n>1&&!creative){const b=document.createElement('b');b.textContent=it.n;d.appendChild(b)}let tt=NAMES[it.id];
  if(isTool(it.id)){const mx=durMax(it.id),dm=Math.min(mx,it.d||0),left=mx-dm;tt+=` (${left}/${mx})`;
    const r=left/mx,b=el('div','dur'),i=document.createElement('i');i.style.width=Math.max(4,Math.round(r*100))+'%';i.style.background=r>.5?'#3ec43e':r>.2?'#f0c020':'#e03030';b.appendChild(i);d.appendChild(b)}
  d.title=tt}
const el=(t,c)=>{const e=document.createElement(t);e.className=c;return e};
const hb=$('hotbar');for(let i=0;i<9;i++){const d=el('div','slot');d.onclick=()=>setSel(i);hb.appendChild(d)}
const drawHot=()=>slots.slice(0,9).forEach((s,i)=>fill(hb.children[i],s));
const setSel=i=>{sel=(i+9)%9;[...hb.children].forEach((e,j)=>e.classList.toggle('sel',j==sel))};
function addItem(id,n,d){const ms=maxStack(id);for(const s of slots)if(s&&s.id==id&&s.n<ms&&n){const m=Math.min(ms-s.n,n);s.n+=m;n-=m}
  for(let i=0;i<36&&n;i++)if(!slots[i]){const m=Math.min(ms,n);slots[i]={id,n:m};if(d)slots[i].d=d;n-=m}drawHot();return n}
function canFit(id,n){const ms=maxStack(id);let room=0;for(const s of slots){if(!s)room+=ms;else if(s.id==id)room+=Math.max(0,ms-s.n)}return room>=n}
function lclick(a,i){const s=a[i];if(cursor&&s&&s.id==cursor.id&&maxStack(s.id)>1){const m=Math.min(maxStack(s.id)-s.n,cursor.n);s.n+=m;cursor.n-=m;if(!cursor.n)cursor=null}else{a[i]=cursor;cursor=s}renderInv()}
function rclick(a,i){const s=a[i];if(!cursor){if(s){const h=Math.ceil(s.n/2);cursor={...s,n:h};s.n-=h;if(!s.n)a[i]=null}}
  else if(!s){a[i]={...cursor,n:1};if(!--cursor.n)cursor=null}else if(s.id==cursor.id&&s.n<maxStack(s.id)){s.n++;if(!--cursor.n)cursor=null}renderInv()}
function takeRes(){const r=recipe();if(!r||(cursor&&(cursor.id!=r[0]||cursor.n+r[1]>maxStack(r[0]))))return;
  cursor={id:r[0],n:(cursor?cursor.n:0)+r[1]};if(recipeConsume){craft=craft.map(s=>{if(!s)return null;const n=Math.min(s.n,recipeConsume.get(s.id)||0);if(!n)return s;s.n-=n;recipeConsume.set(s.id,(recipeConsume.get(s.id)||0)-n);return s.n?s:null})}else craft=craft.map(s=>s&&(--s.n?s:null));renderInv()}
let station=null;
const furnaces={},SMELT=ESKI_TARIF?{140:142,141:143,4:9,8:3,145:147,146:148}:{},FUEL={5:15,7:15,100:5,11:80},SMELT_TIME={},SMELT_INPUT={},SMELT_FUEL={},SMELT_OUTPUT={};
for(const r of FURNACE_RECIPES){SMELT[r.girdi]=r.out[0];SMELT_TIME[r.girdi]=r.sure;SMELT_INPUT[r.girdi]=r.girdi_miktar;SMELT_FUEL[r.girdi]=r.yakit_miktar;SMELT_OUTPUT[r.girdi]=r.out[1]}
for(const [id,v] of Object.entries(GORSEL.cfg.esyalar||{}))if(v.yakit)FUEL[+id]=Math.max(0,+v.yakit_suresi||0);
for(const [id,v] of Object.entries(GORSEL.cfg.bloklar||{}))if(v.yakit)FUEL[+id]=Math.max(0,+v.yakit_suresi||0);
const fget=k=>furnaces[k]??=({s:[null,null,null],prog:0,burn:0,max:1});
function takeOut(a){const o=a[2];if(!o||(cursor&&(cursor.id!=o.id||cursor.n+o.n>64)))return;cursor={id:o.id,n:(cursor?cursor.n:0)+o.n};a[2]=null;renderInv()}
function renderInv(){drawHot();fill($('cur'),cursor);const iv=$('ivbody');iv.innerHTML='';
  const mk=(a,i)=>{const d=el('div','slot');fill(d,a[i]);d.onclick=()=>lclick(a,i);d.oncontextmenu=e=>{e.preventDefault();
    if(!cursor&&a[i]&&armorSlotIndex(a[i].id)>=0){tryEquipArmor(a,i);renderInv();return}
    rclick(a,i)};return d};
  const mkArmor=i=>{const d=el('div','slot armor-slot');d.title=['Kask','Göğüslük','Pantolon','Bot'][i];
    fill(d,armorSlots[i]);d.onclick=()=>{
      if(cursor){const si=armorSlotIndex(cursor.id);if(si!==i)return;const prev=armorSlots[i];armorSlots[i]={id:cursor.id,n:1,d:cursor.d||0};cursor=prev}
      else{cursor=armorSlots[i];armorSlots[i]=null}renderInv()};
    d.oncontextmenu=e=>{e.preventDefault();if(cursor){const si=armorSlotIndex(cursor.id);if(si!==i)return;if(!armorSlots[i]){armorSlots[i]={id:cursor.id,n:1,d:cursor.d||0};if(!--cursor.n)cursor=null;renderInv()}}
      else if(armorSlots[i]){cursor=armorSlots[i];armorSlots[i]=null;renderInv()}};return d};
  // Zırh sütunu + üst alan
  const row=el('div','inv-main-row');
  const armCol=el('div','armor-col');
  for(let i=0;i<4;i++)armCol.appendChild(mkArmor(i));
  row.appendChild(armCol);
  const top=el('div','crow');
  if(station&&station.type=='furnace'){const f=fget(station.key),ok=(i,it)=>!it||(i==0?SMELT[it.id]:FUEL[it.id]);
    const fs=i=>{const d=el('div','slot');fill(d,f.s[i]);d.onclick=()=>{if(i==2)takeOut(f.s);else if(ok(i,cursor))lclick(f.s,i)};
      d.oncontextmenu=e=>{e.preventDefault();if(i==2)takeOut(f.s);else if(ok(i,cursor))rclick(f.s,i)};return d};
    const col=el('div','fcol'),fl=el('span','');fl.id='fflame';fl.textContent='🔥';col.append(fs(0),fl,fs(1));
    const bar=el('div','');bar.id='fprogw';const pg=el('div','');pg.id='fprog';bar.appendChild(pg);top.append(col,bar,fs(2))}
  else if(station&&station.type=='chest'){const cs=storage[station.key]??=Array(27).fill(null),g=el('div','grid');cs.forEach((_,i)=>g.appendChild(mk(cs,i)));top.appendChild(g)}
  else if(!(creative&&!station)){const cg=el('div','cgrid');cg.style.gridTemplateColumns=`repeat(${csz},44px)`;
    for(let i=0;i<csz*csz;i++)cg.appendChild(mk(craft,i));top.appendChild(cg);
    const r=recipe(),rs=el('div','slot');if(r){fill(rs,{id:r[0],n:r[1]});rs.onclick=takeRes}top.append('→',rs)}
  else{const tip=el('div','');tip.style.cssText='color:#aaa;font-size:12px;max-width:200px';tip.textContent='Yaratıcı: sağdaki listeden al, envantere koy';top.appendChild(tip)}
  row.appendChild(top);
  const left=el('div','inv-left');
  left.appendChild(row);
  const mg=el('div','grid');for(let i=9;i<36;i++)mg.appendChild(mk(slots,i));left.appendChild(mg);
  const hg=el('div','grid');for(let i=0;i<9;i++)hg.appendChild(mk(slots,i));left.appendChild(hg);
  // Yaratıcı: sağ sütunda tüm blok/eşya listesi
  if(creative&&!station){
    const outer=el('div','inv-outer');
    outer.appendChild(left);
    const wrap=el('div','creative-panel');const g=el('div','grid creative-grid');
    creativeList().forEach(id=>{const d=el('div','slot');fill(d,{id,n:1});
      d.onclick=()=>{cursor={id,n:maxStack(id)};renderInv()};
      d.oncontextmenu=e=>{e.preventDefault();cursor={id,n:1};renderInv()};g.appendChild(d)});
    wrap.appendChild(g);outer.appendChild(wrap);iv.appendChild(outer);
  }else iv.appendChild(left)}
function syncOverlayUI(){document.body.classList.toggle('invopen',invOpen);document.body.classList.toggle('chatopen',chatOpen);
  if(typeof layoutMobile=='function'&&typeof mbEl!='undefined'&&mbEl.inv){mbEl.inv.textContent=invOpen?'✕':'···';mbEl.chat.textContent=chatOpen?'✕':'💬';layoutMobile()}}
function openInv(tbl,st){invOpen=true;station=st||null;csz=tbl?3:2;$('inv').style.display='flex';
  $('ivt').textContent=station?(station.type=='furnace'?'Fırın':'Sandık'):creative?'Yaratıcı Envanter':tbl?'Çalışma Masası':'Envanter';document.exitPointerLock();renderInv();syncOverlayUI()}
function guvenliFareKilidi(){if(mobileEnabled||!renderer?.domElement||document.pointerLockElement)return;try{const p=renderer.domElement.requestPointerLock();if(p&&typeof p.catch==='function')p.catch(e=>console.warn('Fare kilidi alınamadı. Oyun alanına tıklayarak yeniden deneyebilirsin.',e));}catch(e){console.warn('Fare kilidi alınamadı. Oyun alanına tıklayarak yeniden deneyebilirsin.',e)}}
function closeInv(nl){invOpen=false;syncOverlayUI();station=null;$('inv').style.display='none';craft.forEach(s=>s&&addItem(s.id,s.n,s.d));craft=Array(9).fill(null);
  if(cursor){addItem(cursor.id,cursor.n,cursor.d);cursor=null}$('cur').innerHTML='';if(state==='play'&&!chatOpen&&!menuOpen())guvenliFareKilidi()}
const toggleInv=()=>invOpen?closeInv():openInv(false);
addEventListener('mousemove',e=>{if(invOpen){$('cur').style.left=e.clientX-20+'px';$('cur').style.top=e.clientY-20+'px'}});
setSel(0);drawHot();
// sohbet
const cin=$('cin'),chat=$('chat'),cmdSuggest=$('cmd-suggestions');
let cmdOptions=[],cmdActive=0;
function addChat(m){const d=document.createElement('div');
  d.textContent=m.link?m.text.replace(m.link,''):(m.from=='Sunucu'?'[Sunucu] ':m.from?'<'+m.from+'> ':'')+m.text;
  if(m.link){const a=document.createElement('a');a.href=m.link;a.target='_blank';a.rel='noopener';a.textContent='[Davete katıl]';d.appendChild(a)}
  chat.appendChild(d);while(chat.children.length>14)chat.firstChild.remove();setTimeout(()=>d.classList.add('old'),12000)}
function openChat(){chatOpen=true;syncOverlayUI();document.exitPointerLock();$('cinw').style.display='block';chat.classList.add('open');cin.value='';cin.focus();updateCommandSuggestions()}
function closeChat(nl){chatOpen=false;syncOverlayUI();$('cinw').style.display='none';chat.classList.remove('open');cmdSuggest.hidden=true;cmdOptions=[]}
function commandCatalog(){
 const out=[{name:'/list',desc:'Listeleme',args:['items','blocks','mobs','players','all'],always:true},{name:'/locate',desc:'Oyuncu veya yapı konumu bul',args:['player','structure'],always:true}];
 if(!Net.on){out.push({name:'/gamemode',desc:'Oyun modu',args:['creative','survival']},{name:'/gm',desc:'Oyun modu',args:['c','s']},{name:'/give',desc:'Eşya ver',args:[]},{name:'/konum',desc:'Konumu göster',args:[]},{name:'/time',desc:'Oyun saatini ayarla',args:['set']});return out}
 if(!Net.commandReady&&!Net.admin)return out;
 if(Net.admin)out.push({name:'/time',desc:'Oyun saatini ayarla',args:['set'],admin:true});
 const defaults={tp:{satir:'/tp',ad:'Işınlan',admin_olmayan:true},gamemode:{satir:'/gamemode',ad:'Oyun modu'},gm:{satir:'/gm',ad:'Oyun modu'},give:{satir:'/give',ad:'Eşya ver'}};
 const defs=Object.assign({},defaults,GORSEL.cfg.komutlar||{});
 for(const v of Object.values(defs)){const name=String(v?.satir||v?.cagirma_satiri||'').trim().split(/\s+/)[0].toLowerCase();if(name&&name[0]==='/'&&(Net.admin||v.admin_olmayan))out.push({name,desc:v.ad||'Komut',admin:!v.admin_olmayan,args:name==='/gamemode'?['creative','survival']:name==='/gm'?['c','s']:name==='/tp'?['@s','@a','@r']:[]})}
 if(Net.admin)for(const name of ['/op','/deop','/kick','/ban','/pardon'])out.push({name,desc:'Yönetim komutu',admin:true,args:['@a','@s','@r']});
 return out.filter((v,i,a)=>a.findIndex(x=>x.name===v.name)===i);
}
function updateCommandSuggestions(){
 if(!chatOpen)return;const raw=cin.value,trim=raw.trimStart();if(!trim.startsWith('/')){cmdSuggest.hidden=true;cmdOptions=[];return}
 const trailing=/\s$/.test(raw),parts=trim.split(/\s+/),cmd=(parts[0]||'').toLowerCase(),catalog=commandCatalog();let opts=[];
 if(parts.length===1&&!trailing){opts=catalog.filter(v=>v.name.startsWith(cmd)).map(v=>({value:v.name,label:v.name,desc:v.desc}));}
 else{
  const entry=catalog.find(v=>v.name===cmd);if(entry){const argIndex=parts.length-(trailing?1:2);let candidates=entry.args||[];
   if(cmd==='/time'&&parts[1]?.toLowerCase()==='set')candidates=['day','moon','night','midnight'];
   else if(cmd==='/time'&&argIndex===0)candidates=['set'];
   else if(cmd==='/gamemode'||cmd==='/gm')candidates=entry.args;
   const prefix=(cmd==='/time'&&parts.length===2&&parts[1]?.toLowerCase()==='set'&&!trailing)?'':(trailing?'':(parts[parts.length-1]||'').toLowerCase());opts=candidates.filter(v=>v.toLowerCase().startsWith(prefix)).map(v=>({value:v,label:v,desc:cmd==='/time'&&parts[1]==='set'?({day:'Sabah',moon:'Öğlen',night:'Gece',midnight:'Gece yarısı'}[v]||''):''}));
  }
 }
 cmdOptions=opts;cmdActive=0;cmdSuggest.replaceChildren();if(!opts.length){cmdSuggest.hidden=true;return}
 opts.slice(0,12).forEach((o,i)=>{const d=document.createElement('div');d.className='cmd-opt'+(i===cmdActive?' active':'');d.setAttribute('role','option');d.setAttribute('aria-selected',i===cmdActive?'true':'false');const a=document.createElement('span');a.textContent=o.label;d.appendChild(a);if(o.desc){const sm=document.createElement('small');sm.textContent=o.desc;d.appendChild(sm)}d.addEventListener('mousedown',e=>{e.preventDefault();applyCommandSuggestion(i)});cmdSuggest.appendChild(d)});cmdSuggest.hidden=false;
}
function applyCommandSuggestion(i){const o=cmdOptions[i];if(!o)return;const raw=cin.value,trim=raw.trimStart(),parts=trim.split(/\s+/),trailing=/\s$/.test(raw),cmd=(parts[0]||'').toLowerCase();if(parts.length===1&&!trailing)cin.value=o.value+' ';else if(cmd==='/time'&&parts.length===2&&parts[1].toLowerCase()==='set'&&!trailing)cin.value=parts.join(' ')+' '+o.value+' ';else{parts[parts.length-1]=o.value;cin.value=parts.join(' ')+' '}cin.focus();updateCommandSuggestions()}
function submitChat(){const t=cin.value.trim();if(t){if(Net.on)Net.msgs.push(t);else{if(t[0]==='/')runLocalCommand(t);else addChat({from:'Sen',text:t})}}closeChat()}
cin.addEventListener('input',updateCommandSuggestions);
cin.onkeydown=e=>{if(e.key==='Tab'&&cmdOptions.length){e.preventDefault();applyCommandSuggestion(cmdActive);return}if((e.key==='ArrowDown'||e.key==='ArrowUp')&&cmdOptions.length){e.preventDefault();cmdActive=(cmdActive+(e.key==='ArrowDown'?1:-1)+cmdOptions.length)%cmdOptions.length;[...cmdSuggest.children].forEach((n,i)=>{n.classList.toggle('active',i===cmdActive);n.setAttribute('aria-selected',i===cmdActive?'true':'false')});return}if(e.key==='Enter'){submitChat()}else if(e.key==='Escape')closeChat()};
function isBannedNameLocal(name){const plain=String(name||'').trim().toLowerCase().replace(/\u0131/g,'i').replace(/\u0130/g,'i').replace(/ı/g,'i').replace(/İ/g,'i').replace(/ş/g,'s').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ö/g,'o').replace(/ç/g,'c').replace(/[^a-z0-9]/g,'');return plain==='belej'||plain==='belejcraft'||plain==='belejmcci'}
function runLocalCommand(text){
  const parts=String(text||'').trim().split(/\s+/),line=(parts.shift()||'').toLowerCase(),args=parts;
  const say=m=>addChat({from:'Sunucu',text:String(m)});
  if(line==='/list'){const c=GORSEL.cfg,k=(args[0]||'').toLowerCase(),rows=o=>Object.entries(o||{}).map(([n,v])=>(v.ad||'?')+':'+n),
    g={items:()=>rows(c.esyalar),blocks:()=>rows(c.bloklar),mobs:()=>[...new Set(['cow','sheep',...Object.keys(c.canlilar||{})])].map(n=>String(c.canlilar?.[n]?.ad||(n==='cow'?'İnek':n==='sheep'?'Koyun':n)).replace(' (yerleşik)','')+':'+n),players:()=>['Sen:'+Net.id]},
    keys=k==='all'?Object.keys(g):g[k]?[k]:null;say(keys?keys.map(x=>'--- '+x.toUpperCase()+' ---\n'+g[x]().join('\n')).join('\n'):'Kullanım: /list <items|blocks|mobs|players|all>');return}
  if(line==='/time'){if((args[0]||'').toLowerCase()!=='set'){say('Kullanım: /time set day | moon | night | midnight');return}const v=(args[1]||'').toLowerCase(),times={day:1000,moon:6000,night:13000,midnight:18000},labels={day:'Sabah',moon:'Öğlen',night:'Gece',midnight:'Gece yarısı'};if(!Object.prototype.hasOwnProperty.call(times,v)){say('Kullanım: /time set day | moon | night | midnight');return}worldTicks=times[v]%dayLength();dayNightTick(0);say('Oyun zamanı '+labels[v]+' olarak ayarlandı.');return}
  if(line==='/tp'){say('Tek oyunculuda ışınlanma hedefi yok. Kullanım online: /tp ...');return}
  if(line==='/gamemode'||line==='/gm'){const m=(args[0]||'').toLowerCase();if(['creative','c','yaratici','yaratıcı'].includes(m)){creative=true;P.fly=P.fly;modeTxt();apply();drawHot();hud();say('Oyun modu Yaratıcı');}else if(['survival','s','hayatta'].includes(m)){creative=false;P.fly=false;modeTxt();apply();drawHot();hud();say('Oyun modu Hayatta Kalma');}else say('Kullanım: /gamemode creative | survival');return}
  if(line==='/give'){
    const [isimHam,miktarHam,ozelHam]=args;if(!isimHam){say('Kullanım: /give <eşya> <miktar> [free,eat:...,damage:...,health:...]');return}
    let itemId=null;const isim=String(isimHam).toLowerCase().replace(/\s+/g,'_');
    if(/^\d+$/.test(isim))itemId=+isim;
    else{for(const[id,it]of Object.entries(GORSEL.cfg.esyalar||{})){const ad=String(it.ad||'').toLowerCase().replace(/\s+/g,'_');if(ad===isim){itemId=+id;break}}
      if(itemId==null)for(const[id,b]of Object.entries(GORSEL.cfg.bloklar||{})){const ad=String(b.ad||'').toLowerCase().replace(/\s+/g,'_');if(ad===isim){itemId=+id;break}}}
    if(!itemId){say('Eşya bulunamadı: '+isimHam);return}
    const miktar=Math.max(1,Math.floor(Number(miktarHam)||1));
    const flags={free:false,eat:null,damage:null,health:null};const ozelStr=(ozelHam||'').trim();
    if(ozelStr)ozelStr.split(',').map(s=>s.trim()).filter(Boolean).forEach(part=>{const low=part.toLowerCase();if(low==='free')flags.free=true;else if(low.startsWith('eat:')){const bits=part.split(':');flags.eat={aclik:Number(bits[1])||0,can:Number(bits[2])||0};}else if(low.startsWith('damage:'))flags.damage=Number(part.split(':')[1])||0;else if(low.startsWith('health:')){const h=Number(part.split(':')[1]);flags.health=Number.isFinite(h)?h:null;}});
    if(flags.free){window._itemMeta=window._itemMeta||{};window._itemMeta[itemId]=Object.assign(window._itemMeta[itemId]||{},{free:true,yenilebilir:!!flags.eat,aclik:flags.eat&&flags.eat.aclik,yeme_can:flags.eat&&flags.eat.can,hasar:flags.damage});addItem(itemId,miktar,0)}
    else{let left=miktar;while(left>0){const n=Math.min(maxStack(itemId),left);addItem(itemId,n,0);left-=n}
      if(flags.eat||flags.damage!=null){window._itemMeta=window._itemMeta||{};window._itemMeta[itemId]=Object.assign(window._itemMeta[itemId]||{},{yenilebilir:!!flags.eat,aclik:flags.eat&&flags.eat.aclik,yeme_can:flags.eat&&flags.eat.can,hasar:flags.damage})}}
    if(flags.health!=null){const h=flags.health===0?1e9:flags.health;if(Net.on)Net.actions.push({type:'heal',amount:h});else hp=Math.min(playerMaxHp?playerMaxHp():20,h);hud()}
    say('Verildi: #'+itemId+' x'+miktar);return}
  if(line==='/konum'){say('Konum: X='+P.x.toFixed(1)+' Y='+P.y.toFixed(1)+' Z='+P.z.toFixed(1)+'  ['+dimLabel(DIM)+']');return}
  if(line==='/op'||line==='/deop'){say('Bu komut yalnızca çok oyunculuda kullanılır.');return}
  say('Bilinmeyen komut: '+line);
}
const modeTxt=()=>$('b-mode').textContent='Mod: '+(creative?'Yaratıcı':'Hayatta Kalma');modeTxt();
$('b-mode').onclick=()=>{if(Net.on){if(!Net.admin){addChat({from:'Sunucu',text:'Çok oyunculuda oyun modunu yalnızca admin komutla değiştirebilir.'});return}Net.msgs.push('/gamemode '+(creative?'survival':'creative'));return}creative=!creative;modeTxt();apply();drawHot();hud()};
// menü
let cur='m-main',prev='m-main';
function show(id){if(id=='back')id=prev;else if(id=='m-set'&&cur!='m-set'&&cur!='m-keys')prev=cur;cur=id;
  document.querySelectorAll('.p').forEach(e=>e.style.display=e.id==id?'flex':'none');
  if(id=='m-online'){
    const locked=!!window.BJ_MP_LOCKED;
    $('addr').value=location.protocol.startsWith('http')?location.origin:'http://';
    const joinB=$('b-join'),nm=$('nm'),pw=$('pw'),addr=$('addr');
    if(joinB)joinB.disabled=locked;if(nm)nm.disabled=locked;if(pw)pw.disabled=locked;if(addr)addr.disabled=locked;
    if(locked){
      $('srv').textContent=(window.BJ_MP_LOCK_REASON||'Çok oyunculu kilitli.')+' Güncelleme veya internet gerekir.';
      $('err').textContent='Çok oyunculu şu an kullanılamıyor.';
    }else{
      $('srv').textContent='Sunucu için baslat.bat çalıştır; verilen adresi arkadaşlarına ver.';
      $('err').textContent='';
      if(location.protocol.startsWith('http'))fetch('/info').then(r=>r.json()).then(j=>$('srv').textContent='Bu sunucunun adresi: '+j.urls.join('  |  ')).catch(()=>{});
    }
  }
  if(id=='m-worlds')setTimeout(refreshWorldList,30);
  if(id=='m-world-new'){const n=$('wn-name'),s=$('wn-seed'),m=$('wn-msg');if(n&&!n.value)n.value='Yeni Dünya';if(s)s.value='';if(m)m.textContent=''}}
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>show(b.dataset.go));show('m-main');
try{if(sessionStorage.kick){$('kick').textContent='Sunucu kapandı, oyundan atıldın.';sessionStorage.removeItem('kick')}}catch(e){}
function lockLandscape(){try{if(screen.orientation&&screen.orientation.lock){const p=screen.orientation.lock('landscape');if(p&&p.catch)p.catch(()=>{})}}catch(e){}}
function goFullscreen(){const el=document.documentElement;try{const r=(el.requestFullscreen||el.webkitRequestFullscreen||el.msRequestFullscreen||(()=>{})).call(el);
  if(r&&r.then)r.then(lockLandscape,()=>{});else lockLandscape()}catch(e){}}
const play=()=>{try{document.activeElement&&document.activeElement.blur()}catch(e){}if(window.BeleSes)BeleSes.game(!!Net.on);state='play';$('menu').style.display='none';if(mobileEnabled)goFullscreen();else guvenliFareKilidi()};
$('b-res').onclick=play;
$('b-exit').onclick=async()=>{try{await saveActiveWorld()}catch(e){}location.reload()};
if(window.BeleSes)BeleSes.menu();
// Dünya listesi butonları
(function(){
  const goPanel=id=>{const panels=document.querySelectorAll('#menu .p');panels.forEach(p=>p.style.display=p.id===id?'':'none');const main=$('menu');if(main)main.dataset.panel=id};
  const bind=()=>{
    document.querySelectorAll('[data-go="m-worlds"]').forEach(b=>b.addEventListener('click',()=>setTimeout(refreshWorldList,50)));
    const playB=$('b-world-play'),delB=$('b-world-del'),createB=$('b-world-create'),imp=$('b-world-import'),editB=$('b-world-edit'),expB=$('b-world-export'),renB=$('b-world-rename');
    if(playB)playB.onclick=async()=>{const msg=$('world-msg');if(!selectedWorld){if(msg)msg.textContent='Bir dünya seç';return}try{const j=await WorldSave.load(selectedWorld);if(!j.ok){if(msg)msg.textContent=j.msg||'Yüklenemedi';return}await enterWorld(selectedWorld,j.data)}catch(e){if(msg)msg.textContent=String(e.message||e)}};
    if(delB)delB.onclick=async()=>{const msg=$('world-msg');if(!selectedWorld){if(msg)msg.textContent='Bir dünya seç';return}if(!confirm('"'+selectedWorld+'" silinsin mi?\nBu işlem geri alınamaz.'))return;try{await WorldSave.remove(selectedWorld);if(msg)msg.textContent='Silindi';selectedWorld='';refreshWorldList()}catch(e){if(msg)msg.textContent=String(e.message||e)}};
    if(createB)createB.onclick=async()=>{const msg=$('wn-msg'),name=($('wn-name')&&$('wn-name').value)||'',seed=($('wn-seed')&&$('wn-seed').value)||'';if(msg)msg.textContent='';try{const j=await WorldSave.create(name,seed===''?null:seed);if(!j.ok){if(msg)msg.textContent=j.msg||'Hata';return}await enterWorld(j.data.name,j.data)}catch(e){if(msg)msg.textContent=String(e.message||e)}};
    if(imp)imp.onchange=async e=>{const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;const msg=$('world-msg');try{const j=await WorldSave.importFile(f);if(msg)msg.textContent=j.ok?('İçe aktarıldı: '+j.name):(j.msg||'Hata');selectedWorld=j.name||selectedWorld;refreshWorldList()}catch(err){if(msg)msg.textContent=String(err.message||err)}};
    if(editB)editB.onclick=()=>{if(!selectedWorld)return;const inp=$('we-name');if(inp)inp.value=selectedWorld;const msg=$('we-msg');if(msg)msg.textContent='';show('m-world-edit')};
    if(renB)renB.onclick=async()=>{const msg=$('we-msg'),nn=($('we-name')&&$('we-name').value)||'';if(!selectedWorld){if(msg)msg.textContent='Dünya seçili değil';return}try{const j=await WorldSave.rename(selectedWorld,nn);selectedWorld=j.name;if(msg)msg.textContent='Kaydedildi';show('m-worlds');setTimeout(refreshWorldList,50)}catch(e){if(msg)msg.textContent=String(e.message||e)}};
    if(expB)expB.onclick=async()=>{if(!selectedWorld)return;try{const blob=await WorldSave.exportBlob(selectedWorld);const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=selectedWorld+'.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}catch(e){const msg=$('world-msg');if(msg)msg.textContent=String(e.message||e)}};
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bind);else bind();
})();

// Düzenleme modu yalnızca editörden gelen doğrulanmış tek kullanımlık anahtarla açılır.
function startEditMode(){if(!window.BJ_EDITOR_LAUNCH)return;FLAT_WORLD=true;EDIT_MODE=true;creative=true;modeTxt();apply();
  if(typeof splash!=='undefined'&&splash.on&&typeof endSplash==='function')endSplash();
  const exp=$('b-export-struct');if(exp)exp.hidden=false;
  resetWorld(Math.floor(Math.random()*1e6));play()}

// ESC menüsünden yapı indir (düzenleme modu)
function exportStructure(){
  const blocks=[];let minX=Infinity,minY=Infinity,minZ=Infinity,maxX=-Infinity,maxY=-Infinity,maxZ=-Infinity;
  // Yüklenmiş chunk'lardaki hava olmayan blokları topla (düzenleme platformundaki Ana Kaya hariç tutulur)
  for(const[k,c]of world.c){const cx=Math.floor(k/65536)-32768,cz=k%65536-32768;
    for(let lx=0;lx<16;lx++)for(let lz=0;lz<16;lz++)for(let y=0;y<H;y++){
      const id=c[((lx*H+y)*16)+lz];if(!id)continue;
      if(FLAT_WORLD&&y===0&&id===17)continue; // zemin ana kaya yapıya dahil edilmez
      const x=cx*16+lx,z=cz*16+lz;
      blocks.push([x,y,z,id]);
      if(x<minX)minX=x;if(y<minY)minY=y;if(z<minZ)minZ=z;
      if(x>maxX)maxX=x;if(y>maxY)maxY=y;if(z>maxZ)maxZ=z}}
  if(!blocks.length){alert('İndirilecek blok yok. Önce dünyaya blok koy.');return}
  // Göreli koordinatlara çevir
  const rel=blocks.map(([x,y,z,id])=>[x-minX,y-minY,z-minZ,id]);
  const data={ad:'Yapi_'+new Date().toISOString().slice(0,19).replace(/[:T]/g,'-'),
    ox:0,oy:0,oz:0,w:maxX-minX+1,h:maxY-minY+1,d:maxZ-minZ+1,
    bloklar:rel,surum:1,kaynak:'BeleJCraft-duzenleme'};
  const blob=new Blob([JSON.stringify(data)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=(data.ad||'yapi')+'.json';
  document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
const bExp=$('b-export-struct');if(bExp)bExp.onclick=exportStructure;

if($('b-quit'))$('b-quit').onclick=()=>{try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){};try{window.close()}catch(e){};setTimeout(()=>{try{location.href='about:blank'}catch(e){}},100)};
$('b-respawn').onclick=()=>{$('death').style.display='none';respawn();play()};$('b-dmenu').onclick=()=>location.reload();
$('b-join').onclick=async()=>{if(window.BJ_MP_LOCKED){$('err').textContent=window.BJ_MP_LOCK_REASON||'Çok oyunculu kilitli';return}$('err').textContent='Bağlanılıyor...';
  {const raw=$('nm').value;if(raw!==raw.trim()){$('err').textContent='İsim başında veya sonunda boşluk olamaz.';return}
   if(!raw.trim()){$('err').textContent='Çok oyunculu için bir isim girmelisin.';return}
   if(typeof isBannedNameLocal==='function'&&isBannedNameLocal(raw.trim())){$('err').textContent='Bu isim kullanılamaz.';return}}
  try{await Net.join($('addr').value,$('nm').value.trim(),($('pw')&&$('pw').value)||'');$('err').textContent='';if(window.BeleSes)BeleSes.game(true);play()}catch(e){$('err').textContent=/^Şifre/.test(e.message)?e.message:'Bağlanılamadı: adresi ve sunucuyu kontrol et'}};
document.addEventListener('pointerlockchange',()=>{if(document.pointerLockElement)$('menu').style.display='none';
  else if(state=='play'&&!invOpen&&!chatOpen){$('menu').style.display='flex';show('m-pause')}});
const keys={};let capture=null,editing=false;
// ---- Tuş atamaları: eylem -> tuş kodu (klavye: KeyW, Space ... / fare: Mouse0, Mouse1, Mouse2)
const DEFKB={forward:'KeyW',back:'KeyS',left:'KeyA',right:'KeyD',jump:'Space',sprint:'ControlLeft',sneak:'ShiftLeft',fly:'KeyF',inv:'KeyE',chat:'KeyT',persp:'F5',drop:'KeyQ',brk:'Mouse0',use:'Mouse2'};
for(let i=1;i<=9;i++)DEFKB['h'+i]='Digit'+i;
let KB={...DEFKB};try{const sv=JSON.parse(localStorage.mckb||'{}');for(const a in DEFKB)if(typeof sv[a]=='string')KB[a]=sv[a];if(/^Shift/.test(sv.sprint||'')&&!sv.sneak){KB.sprint='ControlLeft';KB.sneak=sv.sprint}}catch(e){}
const V={lock:false,hold:false,jump:false}; // mobil sanal tuşlar
let sprintToggled=false,sprintHasMoved=false;
const dn=a=>!!(a==='sprint'?(sprintToggled||V.lock):(keys[KB[a]]||(a==='jump'&&V.jump))),
  sneakHeld=()=>!!(keys[KB.sneak]||(KB.sneak==='ShiftLeft'&&keys.ShiftRight)||V.hold),
  actionsFor=c=>Object.keys(KB).filter(a=>KB[a]==c),
  menuOpen=()=>$('menu').style.display!='none',
  canAct=()=>state=='play'&&!invOpen&&!chatOpen&&!menuOpen()&&!editing;
function press(a,down){
  if(a=='brk'){if(down){if(canAct())mouseL=true}else{mouseL=false;brk.p=0;crack.visible=false}return}
  if(a=='use'){if(down){if(canAct()){mouseR=true;if(held()===247){bowCharge=0;bowCharging=true}else doUse()}}else{if(bowCharging){fireBow();bowCharging=false;bowCharge=0}mouseR=false}return}
  if(!down)return;
  if(a==='sprint'){sprintToggled=!sprintToggled;sprintHasMoved=false;return}
  if(a=='inv'){if(state=='play'&&!chatOpen&&!menuOpen()&&!editing)toggleInv();return}
  if(!canAct())return;
  if(a=='chat')openChat();else if(a=='fly'){if(creative)P.fly=!P.fly}else if(a=='persp')cyclePersp();else if(a=='drop')dropHeld();else if(a[0]=='h')setSel(+a.slice(1)-1)}
addEventListener('keydown',e=>{
  if(capture){capture(e);return}
  if(e.target.tagName=='INPUT')return;
  if(state=='play'&&!editing&&(e.code=='F5'||actionsFor(e.code).length||(e.ctrlKey&&e.code==='KeyW'))){e.preventDefault();if(e.ctrlKey&&e.code==='KeyW')e.stopPropagation()} // Oyun içindeyken tarayıcı kısayollarını mümkün olduğunca engelle
  keys[e.code]=true;
  if(e.code=='Escape'&&sleeping){e.preventDefault();leaveBed();return}
  if(e.code=='Escape'&&invOpen)closeInv();
  // G: oyun modu değiştir (Yaratıcı <-> Hayatta Kalma) — düzenleme modunda da çalışır
  if(state=='play'&&!chatOpen&&!e.repeat&&!Net.on&&(e.code=='KeyG'||e.key==='g'||e.key==='G')){
    e.preventDefault();creative=!creative;if(!creative)P.fly=false;modeTxt();apply();drawHot();hud();return}
  if(state!='play'||menuOpen()||editing)return;
  if(!invOpen&&!chatOpen&&e.code=='Enter'){e.preventDefault();openChat();return}
  if(chatOpen||e.repeat)return;
  const acts=actionsFor(e.code);if(e.code==='ControlRight'&&KB.sprint==='ControlLeft')acts.push('sprint');acts.forEach(a=>press(a,true))});
addEventListener('keyup',e=>{keys[e.code]=false;actionsFor(e.code).forEach(a=>{if(a=='brk'||a=='use')press(a,false)})});
addEventListener('blur',()=>{for(const k of Object.keys(keys))keys[k]=false;V.hold=false;sprintToggled=false;sprintHasMoved=false;mouseL=mouseR=false;});
addEventListener('wheel',e=>{if(capture&&capture.wheel){e.preventDefault();e.stopPropagation();capture.wheel(e);return}if(state==='play'&&!menuOpen()&&!invOpen&&!chatOpen){const c=e.deltaY<0?'WheelUp':'WheelDown',acts=actionsFor(c);if(acts.length){e.preventDefault();keys[c]=true;acts.forEach(a=>press(a,true));setTimeout(()=>{keys[c]=false;acts.forEach(a=>press(a,false))},120)}else setSel(sel+(e.deltaY>0?1:-1))}},{passive:false});
addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('mousemove',e=>{if(!document.pointerLockElement)return;P.yaw-=e.movementX*sens;P.pitch=Math.max(-1.55,Math.min(1.55,P.pitch-e.movementY*sens))});
// hedef, kır/koy
const box=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.005,1.005,1.005)),new THREE.LineBasicMaterial({color:0}));box.visible=false;scene.add(box);
let target=null;
function ray(){const ex=P.x,ey=P.y+eyeHeight(),ez=P.z,cp=Math.cos(P.pitch),dx=-Math.sin(P.yaw)*cp,dy=Math.sin(P.pitch),dz=-Math.cos(P.yaw)*cp;
  let last=null;for(let t=0;t<6;t+=.03){const x=Math.floor(ex+dx*t),y=Math.floor(ey+dy*t),z=Math.floor(ez+dz*t);
    if(last&&last[0]==x&&last[1]==y&&last[2]==z)continue;
    {const b=world.get(x,y,z);if(b&&!isLiquidId(b))return{hit:[x,y,z],prev:last}}last=[x,y,z]}return null}
// lv: değişen bloğun ışık miktarı. Işık komşu chunk'a (lv-2) bloğa kadar sızabildiği için yakın kenardaki komşu chunk'lar da yenilenir.
function remesh(x,y,z,lv=0){const cx=x>>4,cz=z>>4,lx=x&15,lz=z&15,r=Math.max(0,lv-2);loadChunk(cx,cz);
  const L=lx<=r,R=15-lx<=r,B=lz<=r,F=15-lz<=r;
  if(L)loadChunk(cx-1,cz);if(R)loadChunk(cx+1,cz);if(B)loadChunk(cx,cz-1);if(F)loadChunk(cx,cz+1);
  if(lv>0){if(L&&B)loadChunk(cx-1,cz-1);if(L&&F)loadChunk(cx-1,cz+1);if(R&&B)loadChunk(cx+1,cz-1);if(R&&F)loadChunk(cx+1,cz+1)}}
function temasKuraliniUygula(ax,ay,az,bx,by,bz){
 const a=Number(world.get(ax,ay,az))||0,b=Number(world.get(bx,by,bz))||0;
 if(!a||!b)return false;
 // Kural, kendi ayarlandığı bloğun hangi bloğa değdiğini kontrol eder;
 // dönüşüm de kuralı taşıyan bloğun bulunduğu hücrede yapılır.
 const dene=(sahipId,dokunulanId,x,y,z)=>{
  const c=blockCfg(sahipId),mode=c.temas_eylemi||'hicbir_sey';
  if(mode==='hicbir_sey')return false;
  if(mode==='yok_ol'){
   world.set(x,y,z,0);remesh(x,y,z,blockLight(sahipId));
   if(Net.on)Net.out.push([x,y,z,0]);
   return true;
  }
  if(mode!=='blok_degistir')return false;
  const kurallar=Array.isArray(c.temas_kurallari)?c.temas_kurallari:[];
  for(const r of kurallar){
   // JSON anahtarları string, dünya blok kimlikleri number olabilir.
   if(Number(r.dokunulan)!==Number(dokunulanId))continue;
   const ihtimal=Number(r.ihtimal??100);
   if(!Number.isFinite(ihtimal)||ihtimal<=0||Math.random()*100>=Math.min(100,ihtimal))continue;
   const yeniId=Number(r.hedef);
   if(!Number.isInteger(yeniId)||yeniId<=0||!blockCfg(yeniId)||!Object.prototype.hasOwnProperty.call(GORSEL.cfg.bloklar||{},String(yeniId)))continue;
   world.set(x,y,z,yeniId);
   remesh(x,y,z,Math.max(blockLight(sahipId),blockLight(yeniId)));
   if(Net.on)Net.out.push([x,y,z,yeniId]);
   return true;
  }
  return false;
 };
 // İki olasılık da kontrol edilir: yeni yerleştirilen blok diğerine değebilir,
 // ya da komşu blok yeni yerleştirilen bloğa tepki verebilir.
 if(dene(a,b,ax,ay,az))return true;
 const guncelB=Number(world.get(bx,by,bz))||0;
 return guncelB?dene(guncelB,a,bx,by,bz):false;
}
function blokTemaslariniKontrolEt(x,y,z,id){
 if(!id)return;
 const dirs=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
 for(const [dx,dy,dz] of dirs){
  const nx=x+dx,ny=y+dy,nz=z+dz;
  if(world.get(nx,ny,nz))temasKuraliniUygula(x,y,z,nx,ny,nz);
 }
}
const worldEdits=new Map();let activeWorldName='';
// Boyut: 0 = Dünya, 1 = Nether
let DIM=0;
const dimEdits=[new Map(), new Map()];
const OBS_ID=16, PORTAL_ID=29, NETHER_STONE=28, FIRE_ID=26;
let portalCooldown=0, portalTimer=0;
function dimLabel(d){return d===1?'Nether':'Dünya'}

function edit(x,y,z,id){
 const eski=world.get(x,y,z);world.set(x,y,z,id);remesh(x,y,z,Math.max(blockLight(eski),blockLight(id)));
 if(Net.on)Net.out.push([x,y,z,id,DIM]);
 worldEdits.set(x+','+y+','+z,id|0);dimEdits[DIM].set(x+','+y+','+z,id|0);
 if(id)blokTemaslariniKontrolEt(x,y,z,id)
}
function applyWorldEdits(list,dim){if(!Array.isArray(list))return;const d=dim==null?DIM:(dim|0);
 for(const e of list){if(!Array.isArray(e)||e.length<4)continue;const x=+e[0],y=+e[1],z=+e[2],id=+e[3];
  if(d===DIM){world.set(x,y,z,id);worldEdits.set(x+','+y+','+z,id|0)}
  dimEdits[d].set(x+','+y+','+z,id|0)}}

function _isObs(x,y,z){return world.get(x,y,z)===OBS_ID}
function _portalEmpty(x,y,z){const b=world.get(x,y,z);return !b||b===FIRE_ID||b===PORTAL_ID}
// Ateş noktasından X veya Z ekseninde portal çerçevesi dene (MC: min iç 2x3, çerçeve obsidyen)
function _tryFrameFromCell(axis, cx, cy, cz){
  if(!_portalEmpty(cx,cy,cz))return null;
  // Yatay sınırlar
  let minA=0,maxA=0;
  if(axis==='x'){
    while(_portalEmpty(cx+minA-1,cy,cz)&&minA>-22)minA--;
    while(_portalEmpty(cx+maxA+1,cy,cz)&&maxA<22)maxA++;
  }else{
    while(_portalEmpty(cx,cy,cz+minA-1)&&minA>-22)minA--;
    while(_portalEmpty(cx,cy,cz+maxA+1)&&maxA<22)maxA++;
  }
  const w=maxA-minA+1;if(w<2||w>21)return null;
  // Dikey
  let minY=0,maxY=0;
  while(_portalEmpty(cx,cy+minY-1,cz)&&minY>-22)minY--;
  while(_portalEmpty(cx,cy+maxY+1,cz)&&maxY<22)maxY++;
  const h=maxY-minY+1;if(h<3||h>21)return null;
  const ix0=axis==='x'?cx+minA:cx, iz0=axis==='z'?cz+minA:cz, iy0=cy+minY;
  // Tüm iç boş
  for(let i=0;i<w;i++)for(let j=0;j<h;j++){
    const x=axis==='x'?ix0+i:ix0, z=axis==='z'?iz0+i:iz0, y=iy0+j;
    if(!_portalEmpty(x,y,z))return null;
  }
  // Alt/üst kenar obsidyen
  for(let i=-1;i<=w;i++){
    const x=axis==='x'?ix0+i:ix0, z=axis==='z'?iz0+i:iz0;
    if(!_isObs(x,iy0-1,z)||!_isObs(x,iy0+h,z))return null;
  }
  // Yan kenarlar
  for(let j=-1;j<=h;j++){
    const y=iy0+j;
    if(axis==='x'){if(!_isObs(ix0-1,y,iz0)||!_isObs(ix0+w,y,iz0))return null}
    else{if(!_isObs(ix0,y,iz0-1)||!_isObs(ix0,y,iz0+w))return null}
  }
  return {axis,ix0,iy0,iz0,w,h};
}
function tryFormPortal(fx,fy,fz){
  // Ateş ve komşu boş hücrelerden dene
  const cells=[[fx,fy,fz]];
  for(const[dx,dy,dz] of [[0,0,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,1,0],[0,-1,0]])cells.push([fx+dx,fy+dy,fz+dz]);
  let frame=null;
  for(const[x,y,z] of cells){
    frame=_tryFrameFromCell('x',x,y,z)||_tryFrameFromCell('z',x,y,z);
    if(frame)break;
  }
  if(!frame)return false;
  const {axis,ix0,iy0,iz0,w,h}=frame;
  for(let i=0;i<w;i++)for(let j=0;j<h;j++){
    const x=axis==='x'?ix0+i:ix0, z=axis==='z'?iz0+i:iz0, y=iy0+j;
    if(world.get(x,y,z)!==PORTAL_ID)edit(x,y,z,PORTAL_ID);
  }
  if(world.get(fx,fy,fz)===FIRE_ID)edit(fx,fy,fz,0);
  toast('Nether geçidi açıldı!');
  return true;
}

function findPortalNear(tx,ty,tz,radius){
  const r=radius|0;let best=null,bestD=1e9;
  for(const[k,id]of dimEdits[DIM]){
    if(id!==PORTAL_ID)continue;
    const parts=k.split(','),x=+parts[0],y=+parts[1],z=+parts[2];
    const d=Math.hypot(x-tx,z-tz)+Math.abs(y-ty)*.25;
    if(d<bestD&&Math.hypot(x-tx,z-tz)<=r){bestD=d;best={x,y,z}}
  }
  for(let x=tx-r;x<=tx+r;x++)for(let z=tz-r;z<=tz+r;z++){
    if(Math.hypot(x-tx,z-tz)>r)continue;
    for(let y=Math.max(1,ty-16);y<=Math.min(H-2,ty+16);y++){
      if(world.get(x,y,z)===PORTAL_ID){
        const d=Math.hypot(x-tx,z-tz)+Math.abs(y-ty)*.25;
        if(d<bestD){bestD=d;best={x,y,z}}
      }
    }
  }
  return best;
}

function placePortalFrame(cx,cy,cz,axis){
  const w=2,h=3,ix0=cx,iy0=cy,iz0=cz;
  for(let dx=-2;dx<=3;dx++)for(let dz=-2;dz<=3;dz++){
    const x=cx+dx,z=cz+dz;
    if(!world.get(x,cy-1,z)||world.get(x,cy-1,z)===25)edit(x,cy-1,z,DIM===1?NETHER_STONE:3);
  }
  for(let i=-1;i<=w;i++){
    const x=axis==='x'?ix0+i:ix0, z=axis==='z'?iz0+i:iz0;
    edit(x,iy0-1,z,OBS_ID);edit(x,iy0+h,z,OBS_ID);
  }
  for(let j=-1;j<=h;j++){
    const y=iy0+j;
    if(axis==='x'){edit(ix0-1,y,iz0,OBS_ID);edit(ix0+w,y,iz0,OBS_ID)}
    else{edit(ix0,y,iz0-1,OBS_ID);edit(ix0,y,iz0+w,OBS_ID)}
  }
  for(let i=0;i<w;i++)for(let j=0;j<h;j++){
    const x=axis==='x'?ix0+i:ix0, z=axis==='z'?iz0+i:iz0, y=iy0+j;
    edit(x,y,z,PORTAL_ID);
  }
  return {x:ix0+0.5,y:iy0,z:iz0+0.5};
}

function createPortalAt(tx,ty,tz){
  let gy=Math.max(2,Math.min(H-8,Math.floor(ty)));
  let found=false;
  for(let y=gy;y>=2;y--){
    if(sol(tx,y,tz)&&!sol(tx,y+1,tz)&&!sol(tx,y+2,tz)){gy=y+1;found=true;break}
  }
  if(!found){
    for(let y=gy;y<H-8;y++){
      if(sol(tx,y,tz)&&!sol(tx,y+1,tz)){gy=y+1;found=true;break}
    }
  }
  if(!found){
    gy=Math.max(4,Math.min(H-10,32));
    for(let dx=-2;dx<=3;dx++)for(let dz=-1;dz<=2;dz++)edit(tx+dx,gy-1,tz+dz,DIM===1?NETHER_STONE:3);
  }
  // Clear air for frame
  for(let dx=-1;dx<=2;dx++)for(let dy=0;dy<=4;dy++)for(let dz=-1;dz<=1;dz++){
    const b=world.get(tx+dx,gy+dy,tz+dz);
    if(b&&b!==OBS_ID&&b!==PORTAL_ID)edit(tx+dx,gy+dy,tz+dz,0);
  }
  return placePortalFrame(tx,gy,tz,'x');
}

function switchDimension(toDim){
  if(toDim===DIM)return;
  DIM=toDim|0;
  if(typeof setWorldDim==='function')setWorldDim(DIM);
  for(const k of[...ITEMS.keys()])killItem(k);goneItems.clear();
  world.c.clear();
  for(const[,ms]of meshes)ms.forEach(rm);meshes.clear();
  if(sim){sim.mobs=[];if(sim.done)sim.done.clear()}
  if(typeof fireB!=='undefined')fireB.clear();
  worldEdits.clear();
  for(const[k,id]of dimEdits[DIM]){
    const parts=k.split(','),x=+parts[0],y=+parts[1],z=+parts[2];
    world.set(x,y,z,id);worldEdits.set(k,id);
  }
  try{
    if(DIM===1){
      scene.background=new THREE.Color(0x1a0505);
      if(scene.fog){scene.fog.color.set(0x2a0808);scene.fog.near=4;scene.fog.far=Math.min(80,R*16-10)}
    }else{
      dayNightTick(0);
      if(scene.fog)scene.fog.far=R*16-10;
    }
  }catch(e){}
  stream(40);
}

function portalTravel(){
  if(portalCooldown>0)return;
  const from=DIM, to=from===0?1:0;
  const scale=from===0?(1/8):8;
  let tx=Math.floor(P.x*scale), tz=Math.floor(P.z*scale), ty=Math.floor(P.y);
  if(Net.on){
    Net.actions.push({type:'portal',from:from,to:to,x:P.x,y:P.y,z:P.z,tx:tx,ty:ty,tz:tz});
    portalCooldown=4;portalTimer=0;return;
  }
  switchDimension(to);
  let dest=findPortalNear(tx,ty,tz,64);
  if(!dest) dest=createPortalAt(tx,ty,tz);
  P.x=dest.x;P.y=dest.y;P.z=dest.z;
  P.vx=0;P.vy=0;P.vz=0;
  portalCooldown=5;portalTimer=0;
  toast(dimLabel(DIM)+' boyutuna geçildi');
  stream(40);
}

function portalTick(dt){
  if(portalCooldown>0){portalCooldown-=dt;return}
  const bx=Math.floor(P.x),by=Math.floor(P.y),bz=Math.floor(P.z);
  const inPortal=world.get(bx,by,bz)===PORTAL_ID||world.get(bx,by+1,bz)===PORTAL_ID;
  if(inPortal){portalTimer+=dt;if(portalTimer>=2)portalTravel()}
  else portalTimer=0;
}

async function saveActiveWorld(){if(!activeWorldName||typeof WorldSave==='undefined'||Net.on)return;try{const name=WorldSave.safeName(activeWorldName)||activeWorldName;activeWorldName=name;
  const owEdits=[],neEdits=[];
  for(const[k,id]of dimEdits[0]){const parts=k.split(',');owEdits.push([+parts[0],+parts[1],+parts[2],id])}
  for(const[k,id]of dimEdits[1]){const parts=k.split(',');neEdits.push([+parts[0],+parts[1],+parts[2],id])}
  const data=WorldSave.collect({worldName:name,seed:SEED,dayTick:worldTicks,x:P.x,y:P.y,z:P.z,yaw:P.yaw,pitch:P.pitch,hp,food,creative,dim:DIM,
    slots:slots.map(s=>s?{id:s.id,n:s.n,d:s.d||0}:null),armor:armorSlots.map(s=>s?{id:s.id,n:s.n,d:s.d||0}:null),sel,storage,furnaces,
    worldEdits:dimEdits[0],mobs:(sim&&sim.serialize)?sim.serialize():(sim?sim.mobs:[])});
  data.name=name;data.netherEdits=neEdits;data.edits=owEdits;
  if(data.player)data.player.dim=DIM;
  await WorldSave.save(name,data)}catch(e){console.warn('Kayıt:',e)}}
// Otomatik kayıt: aynı dünyanın üstüne yazar (yeni dünya oluşturmaz)
setInterval(()=>{if(state==='play'&&activeWorldName&&!Net.on)saveActiveWorld()},30000);
async function enterWorld(name,data){activeWorldName=WorldSave.safeName(name)||name;worldEdits.clear();dimEdits[0].clear();dimEdits[1].clear();
 const seed=(data&&Number.isFinite(+data.seed))?+data.seed:Math.floor(Math.random()*1e9);
 DIM=0;if(typeof setWorldDim==='function')setWorldDim(0);
 resetWorld(seed);
 if(data){
  if(Number.isFinite(+data.dayTick))worldTicks=+data.dayTick;
  applyWorldEdits(data.edits,0);
  applyWorldEdits(data.netherEdits,1);
  if(data.storage){for(const k of Object.keys(storage))delete storage[k];Object.assign(storage,data.storage)}
  if(data.furnaces){for(const k of Object.keys(furnaces))delete furnaces[k];Object.assign(furnaces,data.furnaces)}
  const pl=data.player;if(pl){
   if(Number.isFinite(pl.x)){P.x=pl.x;P.y=pl.y;P.z=pl.z;P.yaw=pl.yaw||0;P.pitch=pl.pitch||0}
   if(pl.hp!=null)hp=pl.hp;if(pl.food!=null)food=pl.food;
   if(Array.isArray(pl.slots))for(let i=0;i<36;i++)slots[i]=pl.slots[i]?{id:pl.slots[i].id,n:pl.slots[i].n,d:pl.slots[i].d||0}:null;
   if(Array.isArray(pl.armor))for(let i=0;i<4;i++)armorSlots[i]=pl.armor[i]?{id:pl.armor[i].id,n:pl.armor[i].n,d:pl.armor[i].d||0}:null;
   if(pl.sel!=null)sel=pl.sel|0;if(pl.creative!=null)creative=!!pl.creative;
   if((pl.dim|0)===1){const px=P.x,py=P.y,pz=P.z;switchDimension(1);P.x=px;P.y=py;P.z=pz}
  }
  if(sim&&sim.restore)sim.restore(data.mobs||[])
 }
 dayNightTick(0);drawHot();play()}
let selectedWorld='';
async function refreshWorldList(){const box=$('world-list'),msg=$('world-msg');if(!box)return;box.innerHTML='';if(msg)msg.textContent='';const setBtns=on=>{['b-world-play','b-world-del','b-world-edit','b-world-export'].forEach(id=>{const el=$(id);if(el)el.disabled=!on})};setBtns(!!selectedWorld);
 try{if(typeof WorldSave==='undefined'){box.innerHTML='<div class="w-empty">Kayıt sistemi yüklenemedi</div>';return}
  const j=await WorldSave.list();if(!j.ok){box.innerHTML='<div class="w-empty">'+(j.msg||'Liste alınamadı')+'</div>';return}
  const worlds=j.worlds||[];if(!worlds.length){box.innerHTML='<div class="w-empty">Henüz dünya yok<br><small>Yeni Dünya Oluştur ile başla</small></div>';selectedWorld='';setBtns(false);return}
  const fmt=ts=>{if(!ts)return '';try{return new Date(ts).toLocaleString('tr-TR')}catch{return ''}};
  worlds.forEach(w=>{const d=document.createElement('div');d.className='w-item'+(selectedWorld===w.name?' on':'');
   d.innerHTML='<div class="w-name"></div><div class="w-meta"></div>';
   d.querySelector('.w-name').textContent=w.name;
   d.querySelector('.w-meta').textContent=(w.mode||'Hayatta Kalma')+'  ·  Seed: '+w.seed+(w.savedAt?'  ·  '+fmt(w.savedAt):'');
   d.onclick=()=>{selectedWorld=w.name;[...box.querySelectorAll('.w-item')].forEach(x=>x.classList.remove('on'));d.classList.add('on');setBtns(true)};
   d.ondblclick=()=>$('b-world-play')&&$('b-world-play').click();
   box.appendChild(d)});
  if(selectedWorld&&![...worlds].some(w=>w.name===selectedWorld)){selectedWorld='';setBtns(false)}
 }catch(e){box.innerHTML='<div class="w-empty">Kayıt okunamadı: '+String(e.message||e)+'</div>'}
}

const crackCanvas=GORSEL.canvas('efektler','catlak',64);const crackTex=new THREE.CanvasTexture(crackCanvas);const crack=new THREE.Mesh(new THREE.BoxGeometry(1.012,1.012,1.012),new THREE.MeshBasicMaterial({map:crackTex,transparent:true,opacity:0,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}));crack.visible=false;scene.add(crack);
const HARD={26:.01,27:.05,1:.6,2:.5,3:1.5,4:.5,5:2,6:.2,7:2,8:2,9:.3,10:2,11:3,12:3,13:3,14:3,15:.6,16:50,19:2.5,20:3,21:3,22:2.5,23:3.5,24:.8},NEED={3:1,8:1,10:1,11:1,12:2,13:3,14:3,16:4,23:1},DROP={1:2,3:8,6:0,9:0,21:20,26:0};
for(const [id,b] of Object.entries(GORSEL.cfg.bloklar||{})){if(b.kirilma_suresi!==undefined)HARD[id]=+b.kirilma_suresi;if(b.dusur!==undefined)DROP[id]=+b.dusur}
const TIER={110:1,111:2,112:3,113:1,114:4},SPEED=[2,4,6,12,8],STONEY=[3,8,10,11,12,13,14,16,23],SOFT=[1,2,4,15],AXEB=[5,7,19,20,21,22];
let mouseL=false,brk={k:'',p:0};
const held=()=>slots[sel]?.id||0;const noBreak=()=>EsyaLib.noBreak(GORSEL.cfg,held()); // kılıç türü eşyalar blok kırmaz, yalnızca vurur
const pickT=()=>EsyaLib.toolLevel(GORSEL.cfg,held()),toolSp=b=>{const h=held(),kind=itemKind(h);const ok=(STONEY.includes(b)&&kind==='kazma')||(SOFT.includes(b)&&kind==='kürek')||(AXEB.includes(b)&&kind==='balta');return ok?(SPEED[h%10]||4):1};
// Aşınma: op = 'kirma' (blok gerçekten kırıldı) | 'saldiri' (canlıya/oyuncuya vuruldu) | 'kullanim' (çakmak gibi). Miktar eşya kaydındaki asinma_<op> alanından gelir (varsayılan 1/1/0).
// Çevrimiçi modda aşınmayı SUNUCU uygular ve istemciye yama olarak döner; istemci kendi başına dayanıklılık düşürmez.
function wear(op,x,y,z){if(creative)return;
  if(Net.on){if(op!=='saldiri')Net.actions.push({type:'wear',op,x,y,z});return}
  const r=EsyaLib.planWear(GORSEL.cfg,slots,sel,op);if(!r.ok)return;
  if(r.broke){slots[sel]=null;toast((NAMES[r.id]||'Eşya')+' kırıldı!')}else slots[sel].d=r.patch.d;drawHot();if(invOpen)renderInv()}
// Blok için gereken seviye ve alet türü (özel bloklarda düzenleyici değerleri, yerleşik taş/cevherlerde kazma)
function blockNeeds(b){const c=blockCfg(b);let rk=c.kiran_esya&&c.kiran_esya!=='serbest'?String(c.kiran_esya):(NEED[b]&&STONEY.includes(b)?'kazma':'serbest');if(rk==='kurek')rk='kürek';
  const n=c.seviye!==undefined?+c.seviye||0:(NEED[b]||0);return{n,typeOk:rk==='serbest'||itemKind(held())===rk}}
function breakTime(b){if(creative)return .2;if(b==17)return 1e9;const cfg=blockCfg(b),hard=cfg.kirilma_suresi!==undefined?+cfg.kirilma_suresi:(HARD[b]??1);if(hard===0)return 1e9;
  const{n,typeOk}=blockNeeds(b);return Math.max(.001,hard)*(!typeOk||(n&&pickT()<n)?5:1.5)/toolSp(b)}
function harvest(x,y,z,b){if(b===37||b===38){
 const dirs=[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]];let pair=null;for(const q of dirs){const nx=x+q[0],nz=z+q[2],nb=world.get(nx,y,nz);if((b===37&&nb===38)||(b===38&&nb===37)){pair=[nx,y,nz];break}}
 if(sleeping&&sleepTarget&&(sleepTarget.x===x&&sleepTarget.y===y&&sleepTarget.z===z||pair&&sleepTarget.x===pair[0]&&sleepTarget.y===pair[1]&&sleepTarget.z===pair[2]))leaveBed();
 edit(x,y,z,0);if(pair)edit(pair[0],pair[1],pair[2],0);if(!creative)dropItem(37,1,0,x+.5,y+.35,z+.5,rnd(-.5,.5),1.8,rnd(-.5,.5),.25);return;
 }if(window.BeleSes)BeleSes.event('block',{block:b,action:'kirma'});if(!creative)exh+=.005;const{n,typeOk}=blockNeeds(b),can=!n||(typeOk&&pickT()>=n),key=`${x},${y},${z}`;if(b!=26)wear('kirma',x,y,z);
  const spill=s=>s&&dropItem(s.id,s.n,s.d,x+.5,y+.5,z+.5,rnd(-1.2,1.2),2.5,rnd(-1.2,1.2),.5);
  if(b==22&&storage[key]){storage[key].forEach(spill);delete storage[key]}
  if(b==23&&furnaces[key]){furnaces[key].s.forEach(spill);delete furnaces[key]}
  const cfg=blockCfg(b);edit(x,y,z,0);
  // İçinde saklanan blok, kapsayıcı blok kırıldığında ayrıca düşer.
  if(!creative&&can&&cfg.blok_alir&&cfg.icindeki_blok!==undefined&&cfg.icindeki_blok!==''&&+cfg.icindeki_blok>0)
    dropItem(+cfg.icindeki_blok,1,0,x+.5,y+.45,z+.5,rnd(-.8,.8),2.5,rnd(-.8,.8),.4);
  if(!creative&&can){
    const legacy=()=>{let d=b==12?140:b==13?141:(b in DROP?DROP[b]:b),chance=cfg.dusur_sansi===undefined?100:+cfg.dusur_sansi,mn=cfg.dusur_min===undefined?1:+cfg.dusur_min,mx=cfg.dusur_max===undefined?mn:+cfg.dusur_max;if(cfg.dusur!==undefined)d=+cfg.dusur;if(b==15&&Math.random()<.1)d=161;return[{esya:d,sans:chance,min:mn,max:mx,basarisiz:[]}]};
    const roots=Array.isArray(cfg.dusurme_listesi)?cfg.dusurme_listesi:legacy();
    const dene=(r)=>{const item=Number(r.esya)||0;
      // Boş hedef bir düşürme başarısı sayılmaz; alt başarısızlık kuralları denenebilir.
      if(item<=0){for(const child of (Array.isArray(r.basarisiz)?r.basarisiz:[]))if(dene(child))return true;return false;}
      const sans=Math.max(0,Math.min(100,Number(r.sans??100)));
      if(Math.random()*100<sans){
        const mn=Math.max(0,Math.floor(Number(r.min??1))),mx=Math.max(0,Math.floor(Number(r.max??mn)));
        const count=Math.floor(Math.min(mn,mx)+Math.random()*(Math.abs(mx-mn)+1));
        if(count>0)dropItem(item,count,0,x+.5,y+.4,z+.5,rnd(-1,1),2.5,rnd(-1,1),.4);
        return true;
      }
      for(const child of (Array.isArray(r.basarisiz)?r.basarisiz:[]))if(dene(child))return true;
      return false;
    };
    roots.forEach(dene);
  }}
// ---- Sıvı kapları (5. aşama): boş kapla sıvı al, dolu kapla sıvı bırak. Kurallar EsyaLib'de; çevrimiçinde sunucu doğrular.
const LIQ_MSG={envanter_dolu:'Envanter dolu: sıvı alınamadı',sivi_izinli_degil:'Bu eşya bu sıvıyı alamaz',donusum_yok:'Bu sıvı için dönüşüm tanımlı değil',sivi_alamaz:'Bu eşya sıvı alamaz',hedef_dolu:'Sıvı buraya bırakılamaz'},liquidFail=r=>toast(LIQ_MSG[r]||'İşlem yapılamadı');
function rayLiquid(){const ex=P.x,ey=P.y+eyeHeight(),ez=P.z,cp=Math.cos(P.pitch),dx=-Math.sin(P.yaw)*cp,dy=Math.sin(P.pitch),dz=-Math.cos(P.yaw)*cp;let last=null;
  for(let t=0;t<5.5;t+=.03){const x=Math.floor(ex+dx*t),y=Math.floor(ey+dy*t),z=Math.floor(ez+dz*t);if(last&&last[0]==x&&last[1]==y&&last[2]==z)continue;last=[x,y,z];
    const b=world.get(x,y,z);if(!b)continue;if(isLiquidId(b))return{hit:[x,y,z],id:b};if(sol(x,y,z))return null}return null}
function liquidTake(s){if(!itemCfg(s.id).sivi_alir)return false;const lq=rayLiquid();if(!lq)return false;const[x,y,z]=lq.hit;
  if(Net.on){startSwing();Net.actions.push({type:'use_liquid',mode:'take',x,y,z,itemId:s.id});return true}
  const r=EsyaLib.planTake(GORSEL.cfg,slots,sel,lq.id);if(!r.ok){liquidFail(r.reason);return true} // önce envanter planı; olmazsa dünya DEĞİŞMEZ (sıvı kaybolmaz)
  startSwing();EsyaLib.applyPatches(slots,r.patches);
  // Cam şişe gibi sivi_tuketmez: kaynak sıvı blok silinmez
  if(!itemCfg(s.id).sivi_tuketmez)edit(x,y,z,0);
  drawHot();if(invOpen)renderInv();return true}
function liquidPlace(s){const fi=EsyaLib.filledInfo(GORSEL.cfg,s.id);if(!fi)return false;if(!target||!target.prev)return true;const[x,y,z]=target.prev;
  if(Net.on){startSwing();Net.actions.push({type:'use_liquid',mode:'place',x,y,z,itemId:s.id});return true}
  if(world.get(x,y,z)!==0){liquidFail('hedef_dolu');return true}
  const r=EsyaLib.planPlace(GORSEL.cfg,slots,sel);if(!r.ok){liquidFail(r.reason);return true}
  startSwing();EsyaLib.applyPatches(slots,r.patches);edit(x,y,z,fi.liquid);if(window.BeleSes)BeleSes.event('block',{block:fi.liquid,action:'koyma'});drawHot();if(invOpen)renderInv();return true}
function doUse(){const sHeld=slots[sel];if(sHeld&&window.BeleSes)BeleSes.event('item',{item:sHeld.id});{const s0=slots[sel];if(s0&&liquidTake(s0))return}if(!target)return;const[hx,hy,hz]=target.hit,bk=world.get(hx,hy,hz),kk=hx+','+hy+','+hz;if(window.BeleSes)BeleSes.event('block',{block:bk,action:'etkilesim'});
  const s=slots[sel];
  if(bk==37||bk==38){beginSleep(hx,hy,hz);return}
  if(!sneakHeld()){if(bk==19){openInv(true);return}if(bk==22){openInv(false,{type:'chest',key:kk});return}if(bk==23){openInv(false,{type:'furnace',key:kk});return}if(bk==20||bk==21){startSwing();edit(hx,hy,hz,bk==20?21:20);return}}
  if(s&&s.id==160){useLighter();return}if(s&&liquidPlace(s))return; // sıvı kabı önce denenir; başarılıysa normal blok koyma çalışmaz
  if(!s||s.id>=100||!target.prev)return;const[x,y,z]=target.prev;
  if(s.id===37){
    const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);let dx=0,dz=0;
    if(Math.abs(fx)>Math.abs(fz))dx=fx>0?1:-1;else dz=fz>0?1:-1;
    const hx=x+dx,hz=z+dz;
    const free=(a,b,c)=>world.get(a,b,c)===0;
    const supported=(a,b,c)=>sol(a,b-1,c);
    const overlaps=(a,b,c)=>Math.abs(P.x-(a+.5))<.72&&Math.abs(P.z-(c+.5))<.72&&P.y<b+1.75&&P.y+playerHeight()>b;
    if(!free(x,y,z)||!free(hx,y,hz)||!supported(x,y,z)||!supported(hx,y,hz)||overlaps(x,y,z)||overlaps(hx,y,hz)){toast('Yatak için iki boş ve sağlam zeminli blok alanı gerekli.');return}
    startSwing();edit(x,y,z,38);edit(hx,y,hz,37);if(window.BeleSes)BeleSes.event('block',{block:37,action:'koyma'});if(!creative&&!--s.n)slots[sel]=null;drawHot();return;
  }
  const old=world.get(x,y,z);world.set(x,y,z,s.id);
  if(!isLiquidId(s.id)&&hit(P.x,P.y,P.z))world.set(x,y,z,old);else{startSwing();edit(x,y,z,s.id);if(window.BeleSes)BeleSes.event('block',{block:s.id,action:'koyma'});if(!creative&&!--s.n)slots[sel]=null;drawHot()}}
addEventListener('pointerdown',e=>{if(e.pointerType!='mouse'||mobileEnabled||editing||capture)return;if(state!='play'||menuOpen()||invOpen||chatOpen)return;
  if(!document.pointerLockElement){if(e.target===renderer.domElement)guvenliFareKilidi();return}
  const c='Mouse'+e.button;keys[c]=true;actionsFor(c).forEach(a=>press(a,true))});
addEventListener('pointerup',e=>{if(e.pointerType!='mouse')return;const c='Mouse'+e.button;keys[c]=false;actionsFor(c).forEach(a=>press(a,false))});

// Fırın, sandık ve ortak oyun arayüzleri
let storage={},stationTimer=null,mobileEnabled=false,joy={x:0,y:0};
setInterval(()=>{let ch=0;for(const k in furnaces){const f=furnaces[k],s=f.s,out=s[0]&&SMELT[s[0].id],outCount=SMELT_OUTPUT[s[0]?.id]||1,can=out&&(!s[2]||(s[2].id==out&&s[2].n+outCount<=64));
  if(f.burn>0)f.burn=Math.max(0,f.burn-.1);
  const needFuel=SMELT_FUEL[s[0]?.id]||1,needInput=SMELT_INPUT[s[0]?.id]||1,smeltTime=SMELT_TIME[s[0]?.id]||10;
  if(can&&s[0].n>=needInput&&f.burn<=0&&s[1]&&FUEL[s[1].id]&&s[1].n>=needFuel){f.burn=f.max=FUEL[s[1].id];s[1].n-=needFuel;if(s[1].n<=0)s[1]=null;ch=1}
  if(can&&s[0].n>=needInput&&f.burn>0){f.prog+=.2; /* 2x hız: süre değerleri değişmez */if(f.prog>=smeltTime){f.prog=0;s[0].n-=needInput;if(s[0].n<=0)s[0]=null;if(s[2])s[2].n+=outCount;else s[2]={id:out,n:outCount};ch=1}}else f.prog=Math.max(0,f.prog-.2)}
  if(station&&station.type=='furnace'){if(ch)renderInv();const f=furnaces[station.key],pg=$('fprog');if(pg&&f){pg.style.width=f.prog*10+'%';$('fflame').style.opacity=f.burn>0?1:.3}}},100);
// Mobil kontroller: js/ui.js
// Görsel model: baş, gövde, kollar ve bacaklar; elde tutulan eşya görünür.
const playerCfg=()=>GORSEL.cfg.oyuncu||{};
const heldMats={};
function heldMat(id){if(!heldMats[id]){if(id>=100){const t=new THREE.CanvasTexture(getIcon(id));t.magFilter=t.minFilter=THREE.NearestFilter;heldMats[id]=new THREE.MeshBasicMaterial({map:t,transparent:true,alphaTest:.5,side:THREE.DoubleSide})}
  else{const bt=BLOCK_TILES[id]||BLOCK_TILES[1],f=t=>new THREE.MeshBasicMaterial({map:tileTex(t),transparent:true,alphaTest:.01});heldMats[id]=[f(bt[0]),f(bt[0]),f(bt[1]),f(bt[2]),f(bt[3]!=null?bt[3]:bt[0]),f(bt[0])]}}return heldMats[id]}
function updateHeldMesh(mesh,id){if(mesh.userData.lastHeld===id)return;mesh.userData.lastHeld=id;mesh.geometry.dispose();
  mesh.geometry=id>=100?new THREE.PlaneGeometry(.6,.6):new THREE.BoxGeometry(.34,.34,.34);mesh.material=heldMat(id||1)}
let _ft=null;function faceTex(){if(_ft)return _ft;const face=playerCfg().yuz,path=typeof face==='string'?face:face?.dosya,im=path&&GORSEL.img[path];const c=im?(()=>{const a=document.createElement('canvas');a.width=a.height=8;const x=a.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(im,0,0,8,8);return a})():GORSEL.canvas('oyuncu','yuz',8);
  _ft=new THREE.CanvasTexture(c);_ft.magFilter=_ft.minFilter=THREE.NearestFilter;return _ft}
function makePlayerModel(color){const g=new THREE.Group(),M=c=>new THREE.MeshBasicMaterial({color:c}),pmat=k=>{const path=playerCfg()[k],im=path&&GORSEL.img[path];if(!im)return null;const tx=new THREE.CanvasTexture(im);tx.magFilter=tx.minFilter=THREE.NearestFilter;return new THREE.MeshBasicMaterial({map:tx})},sk=M(0xd8a77b),shirt=pmat('govde')||M(color),pants=pmat('bacak')||M(0x344c8a),hair=M(0x4a3020);
  const box=(w,h,d,mat,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);(par||g).add(m);return m};
  const piv=(x,y)=>{const p=new THREE.Group();p.position.set(x,y,0);g.add(p);return p};
  const body=box(.58,.72,.3,shirt,0,1.05,0);
  const head=piv(0,1.42);box(.52,.52,.52,[sk,sk,hair,sk,hair,new THREE.MeshBasicMaterial({map:faceTex(),color:0xffffff,side:THREE.DoubleSide})],0,.3,0,head);
  const armL=piv(-.42,1.39),armR=piv(.42,1.39),armMat=pmat('kol')||shirt;for(const a of[armL,armR]){box(.22,.46,.24,armMat,0,-.23,0,a);box(.22,.22,.24,sk,0,-.57,0,a)}
  const legL=piv(-.16,.72),legR=piv(.16,.72);for(const l of[legL,legR])box(.25,.72,.27,pants,0,-.36,0,l);
  const heldMesh=new THREE.Mesh(new THREE.BoxGeometry(.13,.5,.13),M(0xc69a54));heldMesh.position.set(0,-.6,-.2);heldMesh.rotation.y=Math.PI/2;armR.add(heldMesh);
  // Zırh: Minecraft tarzı katmanlı parçalar (kutu stilinde, oyunun bloğu bozmadan)
  const hide=m=>{m.visible=false;return m};
  const helmG=new THREE.Group();head.add(helmG);helmG.position.set(0,.3,0);
  const helmTop=box(.56,.18,.56,M(0x888888),0,.22,0,helmG);
  const helmSideL=box(.08,.36,.52,M(0x777777),-.28,.02,0,helmG);
  const helmSideR=box(.08,.36,.52,M(0x777777),.28,.02,0,helmG);
  const helmBack=box(.52,.36,.08,M(0x777777),0,.02,-.28,helmG);
  const helmVisor=box(.48,.12,.08,M(0x555555),0,-.06,.28,helmG);
  const helmBrim=box(.58,.06,.58,M(0x666666),0,.12,0,helmG);
  helmG.visible=false;
  // Göğüslük + omuzluk + etek
  const chestG=new THREE.Group();g.add(chestG);
  const chestBody=box(.62,.58,.36,M(0x888888),0,1.12,0,chestG);
  const chestSkirt=box(.64,.2,.38,M(0x777777),0,.78,0,chestG);
  const shoulderL=box(.2,.22,.32,M(0x999999),-.36,1.36,0,chestG);
  const shoulderR=box(.2,.22,.32,M(0x999999),.36,1.36,0,chestG);
  const chestPlate=box(.36,.28,.08,M(0xaaaaaa),0,1.16,.2,chestG);
  const belejOrb=box(.14,.14,.14,M(0x00dcd2),0,1.14,.24,chestG);belejOrb.visible=false;
  chestG.visible=false;
  // Kol zırhı (göğüslükle birlikte)
  const armArmorL=box(.26,.5,.28,M(0x888888),0,-.23,0,armL);armArmorL.visible=false;
  const armArmorR=box(.26,.5,.28,M(0x888888),0,-.23,0,armR);armArmorR.visible=false;
  // Pantolon: bacak kılıfı + diz
  const pantsL=box(.29,.58,.31,M(0x666666),0,-.28,0,legL);pantsL.visible=false;
  const pantsR=box(.29,.58,.31,M(0x666666),0,-.28,0,legR);pantsR.visible=false;
  const kneeL=box(.31,.14,.33,M(0x555555),0,-.5,0,legL);kneeL.visible=false;
  const kneeR=box(.31,.14,.33,M(0x555555),0,-.5,0,legR);kneeR.visible=false;
  // Bot: üst + burun
  const bootL=box(.29,.22,.33,M(0x444444),0,-.66,0,legL);bootL.visible=false;
  const bootR=box(.29,.22,.33,M(0x444444),0,-.66,0,legR);bootR.visible=false;
  const toeL=box(.29,.1,.12,M(0x333333),0,-.72,.18,legL);toeL.visible=false;
  const toeR=box(.29,.1,.12,M(0x333333),0,-.72,.18,legR);toeR.visible=false;
  g.userData={held:heldMesh,head,armL,armR,legL,legR,body,chestG,ph:0,armor:{
    helmG,helmTop,helmSideL,helmSideR,helmBack,helmVisor,helmBrim,
    chestG,chestBody,chestSkirt,shoulderL,shoulderR,chestPlate,belejOrb,armArmorL,armArmorR,
    pantsL,pantsR,kneeL,kneeR,bootL,bootR,toeL,toeR
  }};return g}
function armorPalette(id){
  // ana, koyu, açık, vurgu — Minecraft metal/deri hissi
  const P={
    200:[0x9a6a3a,0x6a4525,0xc49a62,0x7a5230],201:[0x9a6a3a,0x6a4525,0xc49a62,0x7a5230],202:[0x8a5a32,0x5a3a20,0xb48a52,0x6a4525],203:[0x7a4a28,0x4a2e18,0xa47a48,0x5a3a20],
    210:[0xc8c8d2,0x8a8a96,0xe8e8f0,0xa0a0ac],211:[0xc0c0cc,0x80808c,0xe0e0ec,0x9898a4],212:[0xb0b0bc,0x70707c,0xd0d0dc,0x888894],213:[0xa0a0ac,0x60606c,0xc0c0cc,0x787884],
    220:[0xf0c830,0xb88810,0xffe878,0xd4a820],221:[0xe8c028,0xb08010,0xffe060,0xcc9a18],222:[0xd8b020,0xa07010,0xf0d050,0xbc8a14],223:[0xc8a018,0x906010,0xe0c040,0xac7a10],
    230:[0x48e0e0,0x20a0b0,0xa8ffff,0x30c8d0],231:[0x40d8d8,0x1898a8,0x98f8f8,0x28c0c8],232:[0x38c8d0,0x108898,0x88e8f0,0x20b0b8],233:[0x30b8c0,0x087888,0x78d8e0,0x18a0a8],
    240:[0x14235a,0x0a1230,0x2a4a9a,0x00dcd2]
  };
  return P[id]||[0x888888,0x555555,0xaaaaaa,0x666666];
}
function tintMesh(mesh,hex){for(const t of[].concat(mesh.material))t.color.setHex(hex)}
function applyArmorVisual(m,arm){
  const u=m.userData.armor;if(!u)return;
  const id0=arm&&arm[0]&&arm[0].id,id1=arm&&arm[1]&&arm[1].id,id2=arm&&arm[2]&&arm[2].id,id3=arm&&arm[3]&&arm[3].id;
  // Kask
  u.helmG.visible=!!id0;
  if(id0){const[a,d,l,h]=armorPalette(id0);tintMesh(u.helmTop,a);tintMesh(u.helmSideL,d);tintMesh(u.helmSideR,d);tintMesh(u.helmBack,d);tintMesh(u.helmVisor,h);tintMesh(u.helmBrim,l)}
  // Göğüslük
  u.chestG.visible=!!id1;u.armArmorL.visible=!!id1;u.armArmorR.visible=!!id1;u.belejOrb.visible=id1===240;
  if(id1){const[a,d,l,h]=armorPalette(id1);tintMesh(u.chestBody,a);tintMesh(u.chestSkirt,d);tintMesh(u.shoulderL,l);tintMesh(u.shoulderR,l);tintMesh(u.chestPlate,id1===240?h:l);tintMesh(u.armArmorL,a);tintMesh(u.armArmorR,a);if(id1===240)tintMesh(u.belejOrb,0x00f0e8)}
  // Pantolon
  const showLeg=!!id2;u.pantsL.visible=showLeg;u.pantsR.visible=showLeg;u.kneeL.visible=showLeg;u.kneeR.visible=showLeg;
  if(id2){const[a,d]=armorPalette(id2);tintMesh(u.pantsL,a);tintMesh(u.pantsR,a);tintMesh(u.kneeL,d);tintMesh(u.kneeR,d)}
  // Bot
  const showBoot=!!id3;u.bootL.visible=showBoot;u.bootR.visible=showBoot;u.toeL.visible=showBoot;u.toeR.visible=showBoot;
  if(id3){const[a,d]=armorPalette(id3);tintMesh(u.bootL,a);tintMesh(u.bootR,a);tintMesh(u.toeL,d);tintMesh(u.toeR,d)}
}
function animPlayer(m,spd,dt,sw,pitch,crouch){const u=m.userData;u.ph+=spd*dt*2.3;const k=Math.min(1,spd/3),a=Math.sin(u.ph)*.85*k;
  // Minecraft tarzı eğilme: dikey basma yerine diz bükme + gövdeyi öne/aşağı alma
  if(crouch){
    const squat=.72,lean=.18;
    u.legL.rotation.x=squat+a*.25;u.legR.rotation.x=squat-a*.25;
    u.armL.rotation.x=-.35-a*.35;u.armR.rotation.x=-.35+a*.35;
    if(sw>=0)u.armR.rotation.x=Math.sin(sw*Math.PI)*1.2-.2;
    u.head.rotation.x=Math.max(-1.1,Math.min(1.1,pitch+.15));
    u.head.position.y=1.12;u.armL.position.y=1.08;u.armR.position.y=1.08;
    u.legL.position.y=.55;u.legR.position.y=.55;
    if(u.body)u.body.position.y=.78;
    if(u.chestG)u.chestG.position.y=-.28;
    m.rotation.x=lean;
  }else{
    u.legL.rotation.x=a;u.legR.rotation.x=-a;u.armL.rotation.x=-a*.8;u.armR.rotation.x=a*.8;
    if(sw>=0)u.armR.rotation.x=Math.sin(sw*Math.PI)*1.7;
    u.head.rotation.x=Math.max(-1.1,Math.min(1.1,pitch));
    u.head.position.y=1.42;u.armL.position.y=1.39;u.armR.position.y=1.39;
    u.legL.position.y=.72;u.legR.position.y=.72;
    if(u.body)u.body.position.y=1.05;
    if(u.chestG)u.chestG.position.y=0;
    m.rotation.x=0;
  }}
const hand=new THREE.Group(),arm=new THREE.Mesh(new THREE.BoxGeometry(.17,.32,.18),new THREE.MeshBasicMaterial({color:0x478fca})),palm=new THREE.Mesh(new THREE.BoxGeometry(.16,.16,.18),new THREE.MeshBasicMaterial({color:0xd8a77b})),heldHand=new THREE.Mesh(new THREE.BoxGeometry(.13,.42,.13),new THREE.MeshBasicMaterial({color:0xb38a52}));arm.position.set(0,-.12,0);palm.position.set(0,-.34,-.015);heldHand.position.set(.02,-.25,-.14);hand.add(arm,palm,heldHand);hand.userData.held=heldHand;hand.position.set(.42,-.3,-.62);handCam.add(hand);scene.add(cam);
// Hasar alan oyuncu modeli moblardaki gibi kızarır (eldeki eşya malzemeleri paylaşıldığı için atlanır)
function tintPlayer(m,on){m.traverse(o=>{if(!o.material||o===m.userData.held)return;for(const t of[].concat(o.material)){const b=t.userData.base||(t.userData.base=t.color.clone());t.color.copy(b);if(on)t.color.multiply(HURTC)}})}
let meHurt=0,meHp=20,localDeathFx=null,localDeathT=0;
const me=makePlayerModel(0x478fca);me.visible=false;scene.add(me);
// el sallama (kırarken / vururken / koyarken) ve kamera açısı (F5)
let swingT=-1,swingSeq=0,persp=0;
const startSwing=()=>{if(swingT<0){swingT=0;swingSeq++}};
// Birinci şahıs el: eşya değiştirme, yürüme sallanması, bakış gecikmesi, vuruş ve yeme animasyonları
{const dir=new THREE.Vector3(-.45,.55,-.7).normalize(),q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,-1,0),dir),c=new THREE.Vector3(.06,-.1,.06);
 arm.scale.y=1.6;arm.quaternion.copy(q);palm.quaternion.copy(q);arm.position.copy(c);palm.position.copy(c).addScaledVector(dir,.336);
 for(const m of [arm,palm]){const base=m.material.color;m.material=[.8,.65,1,.55,.9,.7].map(f=>new THREE.MeshBasicMaterial({color:base.clone().multiplyScalar(f)}))}} // yüzlere gölge
const heldPivot=new THREE.Group();hand.add(heldPivot);heldPivot.add(hand.userData.held);
let hShown=-1,hEquip=1,hWalk=0,hAmp=0,hSwayX=0,hSwayY=0,hYaw=P.yaw,hPitch=P.pitch,hEat=0,hTime=0;
function setHandItem(id){const m=hand.userData.held;hShown=id;while(m.children.length)m.remove(m.children[0]);m.visible=id!=0;arm.visible=palm.visible=id==0;if(!id)return;
  updateHeldMesh(m,id);
  if(id>=100){for(let i=1;i<=6;i++){const l=new THREE.Mesh(m.geometry,m.material);l.position.z=-i*.006;m.add(l)} // düz ikona kalınlık
    m.position.set(0,0,0);m.rotation.set(0,-1.15,.15);m.scale.setScalar(.75)}
  else{m.position.set(0,-.02,0);m.rotation.set(.08,Math.PI/4,0);m.scale.setScalar(.8)}}
function animHand(dt){dt=Math.max(dt,.001);hTime+=dt;
  if(swingT>=0){swingT+=dt/.3;if(swingT>=1)swingT=-1}
  const id=held();
  if(id!==hShown){hEquip=Math.max(0,hEquip-dt*7);if(hEquip===0||hShown<0)setHandItem(id)}else hEquip=Math.min(1,hEquip+dt*5);
  const speed=P.ground&&!P.fly?Math.hypot(P.vx,P.vz):0;hAmp+=(Math.min(1,speed/4.3)-hAmp)*Math.min(1,dt*8);hWalk+=speed*dt*2.1;
  const k=Math.min(1,dt*12),dy=Math.atan2(Math.sin(P.yaw-hYaw),Math.cos(P.yaw-hYaw)),dp=P.pitch-hPitch;hYaw+=dy*k;hPitch+=dp*k;
  hSwayX=Math.max(-.08,Math.min(.08,dy*.25));hSwayY=Math.max(-.08,Math.min(.08,-dp*.25));
  hEat+=((eatP>0?1:0)-hEat)*Math.min(1,dt*10);
  const s=Math.max(0,swingT),q=Math.sqrt(s),a=Math.sin(s*s*Math.PI),b=Math.sin(q*Math.PI),c=Math.sin(q*Math.PI*2),d=Math.sin(s*Math.PI);
  const bx=Math.sin(hWalk)*.035*hAmp,by=-Math.abs(Math.cos(hWalk))*.035*hAmp+Math.sin(hTime*1.6)*.004,chew=Math.abs(Math.sin(hTime*14))*.045*hEat;
  const X=.46,Y=-.34;
  hand.position.set(X-.3*b*(1-hEat)+bx+hSwayX-(X-.08)*hEat, Y+.14*c-.45*(1-hEquip)+by+hSwayY+(.1+chew)*hEat, -.66-.16*d+.08*hEat);
  hand.rotation.set(-b*1.1+.25*hEat, b*.35-a*.3+.5*hEat, -b*.35);
  // Yay gerildikçe eldeki yay geriye çekilir ve kol gerilim pozuna geçer.
  if(bowCharging&&id===247){const pull=Math.min(1,bowCharge);hand.position.z+=pull*.22;hand.rotation.x-=pull*.42;hand.rotation.z+=pull*.12;}
}
function cyclePersp(){persp=(persp+1)%3;toast(['Kamera: Birinci Şahıs','Kamera: Üçüncü Şahıs (Arka)','Kamera: Üçüncü Şahıs (Ön)'][persp])}
function tpCamera(){if(!persp)return;const cp=Math.cos(P.pitch),dx=-Math.sin(P.yaw)*cp,dy=Math.sin(P.pitch),dz=-Math.cos(P.yaw)*cp,sg=persp==1?-1:1,ex=P.x,ey=P.y+eyeHeight(),ez=P.z;
  let t=3.6;for(let d=.25;d<=3.6;d+=.1){if(sol(Math.floor(ex+dx*sg*d),Math.floor(ey+dy*sg*d),Math.floor(ez+dz*sg*d))){t=Math.max(.25,d-.2);break}}
  cam.position.set(ex+dx*sg*t,ey+dy*sg*t,ez+dz*sg*t);if(persp==2){cam.rotation.x=-P.pitch;cam.rotation.y=P.yaw+Math.PI}}
function updateMe(dt){const crouch=sneakHeld();me.scale.set(1,1,1);if(health()<meHp)meHurt=performance.now()+400;meHp=health();tintPlayer(me,performance.now()<meHurt);const v=persp>0&&state=='play';me.visible=v;hand.visible=persp==0;if(!v)return;
  me.position.set(P.x,P.y,P.z);me.rotation.y=P.yaw;const h=held();me.userData.held.visible=h!=0;updateHeldMesh(me.userData.held,h);applyArmorVisual(me,armorSlots);
  const eff=playerModifiers(),face=eff.gorsel||playerCfg().yuz||'';if(me.userData.facePath!==face){me.userData.facePath=face;const headMesh=me.userData.head?.children?.[0];if(headMesh&&Array.isArray(headMesh.material)){const mats=headMesh.material.slice(),im=face&&GORSEL.img[face];if(im){const tx=new THREE.CanvasTexture(im);tx.magFilter=tx.minFilter=THREE.NearestFilter;mats[5]=new THREE.MeshBasicMaterial({map:tx})}else mats[5]=new THREE.MeshBasicMaterial({map:faceTex()});headMesh.material=mats}}
  animPlayer(me,P.ground&&!P.fly?Math.hypot(P.vx,P.vz):0,dt,swingT,P.pitch,crouch)}
// ---- vuruş: her tık bir saldırı; bekleme süresi dolmadıysa hasar azalır
let atkT=9,atkHeld=-1,prevL=false;
function takeHit(){const T=EsyaLib.cooldown(GORSEL.cfg,held()),charge=Math.min(1,(atkT+.025)/T),sprint=!!(dn('sprint')&&!sneakHeld()&&(P.vx||P.vz)&&(food>6||creative));atkT=0;
  const wet=isLiquidId(world.get(Math.floor(P.x),Math.floor(P.y+.5),Math.floor(P.z)));
  return{charge,sprint:sprint&&charge>.9,crit:charge>.9&&!P.ground&&P.vy<0&&!P.fly&&!wet}}
// Minecraft'taki gibi: dolarken çubuk; dolunca kaybolur
function atkBar(){const T=EsyaLib.cooldown(GORSEL.cfg,held()),c=Math.min(1,(atkT+.025)/T),el=$('atkbar');
  el.hidden=c>=1;el.firstElementChild.style.width=c*100+'%'}
// Otomatik zıplama: yürüme yönünde 1 blokluk (üstü boş) bir engel varsa true
let autoJump=false;try{autoJump=localStorage.bj_autojump==='1'}catch(e){}
$('s-autojump').checked=autoJump;$('s-autojump').onchange=e=>{autoJump=e.target.checked;try{localStorage.bj_autojump=autoJump?'1':'0'}catch(x){}};
function needJump(jv){if(!autoJump||jv*jv/56<1.02||hit(P.x,P.y+1.01,P.z))return false; // 56 = 2×yerçekimi
  const v=Math.hypot(P.vx,P.vz);if(!v)return false;
  const step=(dx,dz)=>hit(P.x+dx,P.y,P.z+dz)&&!hit(P.x+dx,P.y+1.01,P.z+dz);
  // eksenler ayrı: duvara sürtünerek yürürken gereksiz zıplamasın
  return (Math.abs(P.vx)>v*.35&&step(Math.sign(P.vx)*.35,0))||(Math.abs(P.vz)>v*.35&&step(0,Math.sign(P.vz)*.35))}
// Kritik vuruş parçacıkları (doku: efektler/kritik, görsel düzenleyiciden değiştirilebilir)
const critTex=new THREE.CanvasTexture(GORSEL.canvas('efektler','kritik',16));critTex.magFilter=critTex.minFilter=THREE.NearestFilter;
const critMat=new THREE.SpriteMaterial({map:critTex,transparent:true,depthWrite:false}),crits=[];
function critFx(x,y,z){for(let i=0;i<18;i++){const s=new THREE.Sprite(critMat),r=()=>Math.random()*2-1;s.position.set(x+r()*.3,y+r()*.4,z+r()*.3);s.scale.setScalar(.22);
  scene.add(s);crits.push({s,vx:r()*3,vy:Math.random()*3+.5,vz:r()*3,t:.4+Math.random()*.3})}}
function critTick(dt){for(let i=crits.length-1;i>=0;i--){const p=crits[i];p.t-=dt;if(p.t<=0){scene.remove(p.s);crits.splice(i,1);continue}
  p.vy-=10*dt;p.s.position.x+=p.vx*dt;p.s.position.y+=p.vy*dt;p.s.position.z+=p.vz*dt;p.s.scale.setScalar(.22*Math.min(1,p.t*4))}}
function rayBox(x,y,z,hw,hh,max){const ex=P.x,ey=P.y+eyeHeight(),ez=P.z,cp=Math.cos(P.pitch),dx=-Math.sin(P.yaw)*cp,dy=Math.sin(P.pitch),dz=-Math.cos(P.yaw)*cp;let t0=0,t1=max;
  for(const[o,d,lo,hi]of[[ex,dx,x-hw,x+hw],[ey,dy,y,y+hh],[ez,dz,z-hw,z+hw]]){
    if(Math.abs(d)<1e-6){if(o<lo||o>hi)return null}else{let a=(lo-o)/d,b=(hi-o)/d;if(a>b)[a,b]=[b,a];t0=Math.max(t0,a);t1=Math.min(t1,b);if(t0>t1)return null}}
  return t0<max?t0:null}
function playerTarget(){if(!Net.on)return null;let best=null,bd=3;for(const[id,o]of Object.entries(Net.others)){if(o.dead)continue;const t=rayBox(o.x,o.y,o.z,.4,1.85,bd);if(t!=null){bd=t;best=id}}return best?{id:best,d:bd}:null}
function attackPlayer(id){const h=takeHit(),o=Net.others[id];if(h.crit&&o)critFx(o.x,o.y+1.1,o.z);Net.actions.push({type:'hit',target:id,...h});startSwing();wear('saldiri')}

// Açlık, can, moblar, ekran sarsıntısı
Object.assign(NAMES,{24:'Yün',145:'Çiğ Biftek',146:'Çiğ Koyun Eti',147:'Pişmiş Biftek',148:'Pişmiş Koyun Eti'});
// Yenilebilir eşyalar artık gorseller.json'dan okunur (EsyaLib.foodInfo): aclik (doyurma, negatif olabilir), yeme_can (+ can verir / - can alır), tokluk.
const foodOf=id=>{const m=itemMetaOf(id);if(m&&m.yenilebilir)return{aclik:Number(m.aclik)||0,can:Number(m.yeme_can)||0,tokluk:Math.max(0,(Number(m.aclik)||0)*1.2),tokken_yenebilir:true};const fi=EsyaLib.foodInfo(GORSEL.cfg,id);if(fi){const r=itemCfg(id);if(r&&r.tokken_yenebilir)fi.tokken_yenebilir=true;return fi}return null};
const canEat=fd=>food<20||fd.tokken_yenebilir||fd.aclik<0||fd.can!==0; // açlık doluyken yalnızca can/zehir etkisi olan ya da açlık azaltan eşyalar yenir
let dead=false,burnT=0,lavaT=.5,blockHurtT=0,rspPend=false,hp=20,food=20,sat=5,exh=0,regenT=0,starveT=0,eatP=0,mouseR=false,shake=0,tilt=1,bobT=0,bobA=0,sprintK=0,lastH=20,fallPeak=0,wasAir=false,atkCd=0,lx=P.x,lz=P.z,hudKey='';
const sim=new MobSim(world);sim.onlyLoaded=true;const health=()=>Net.on?(Net.health??20):hp,mobList=()=>Net.on?Net.mobs:sim.list(P,96);
function heal(a){if(Net.on)Net.actions.push({type:'heal',amount:a});else hp=Math.min(playerMaxHp(),hp+a)}
function hurt(a){if(dead||creative)return;const red=Math.min(.8,armorDefense()*.04);a=Math.max(.5,a*(1-red));if(window.BeleSes)BeleSes.event('player',{});if(Net.on)Net.actions.push({type:'hurt',amount:a});else{hp=Math.max(0,hp-a);if(hp<=0)die()}}
function respawn(){localDeathFx=null;localDeathT=0;me.rotation.z=0;me.visible=false;dead=false;burnT=0;lavaT=.5;hp=playerMaxHp();food=20;sat=5;exh=0;P.x=SP.x;P.z=SP.z;P.y=SP.y;P.vx=P.vy=P.vz=0;P.fly=false;lastH=20;fallPeak=P.y;wasAir=false;
  if(Net.on){rspPend=true;Net.actions.push({type:'respawn'})}}
function onRespawn(){food=20;sat=5;exh=0;lastH=20;burnT=0;lavaT=.5}
const sI=[0,1,2].map(s=>statIcon('heart',s)),fI=[0,1,2].map(s=>statIcon('food',s));
for(let i=0;i<10;i++){$('hearts').appendChild(document.createElement('i'));$('foods').appendChild(document.createElement('i'))}
function hud(){const h=Math.ceil(health()),arm=armorSlots.reduce((n,s)=>n+(s?Number((GORSEL.cfg.esyalar||{})[s.id]?.zirh_puan)||0:0),0),k=h+'|'+Math.floor(food)+'|'+creative+'|'+arm;if(k==hudKey)return;hudKey=k;$('stats').style.display=creative?'none':'grid';
  for(let i=0;i<10;i++){$('hearts').children[i].style.backgroundImage=`url(${sI[Math.max(0,Math.min(2,h-i*2))]})`;$('foods').children[i].style.backgroundImage=`url(${fI[Math.max(0,Math.min(2,Math.floor(food)-i*2))]})`}
 let bar=$('armorbar');if(!bar){bar=document.createElement('div');bar.id='armorbar';bar.style.cssText='display:flex;gap:0;width:200px;height:10px;margin:0;box-sizing:border-box;grid-column:1;grid-row:1;justify-content:flex-start';$('stats').insertBefore(bar,$('hearts'))}
 bar.style.display=!creative&&arm>0?'flex':'none';bar.innerHTML='';for(let i=0;i<10;i++){const q=document.createElement('i');q.style.cssText='display:block;flex:0 0 20px;width:20px;height:10px;box-sizing:border-box;background:'+(i<Math.ceil(arm/2)?'#d9e2ed':'#39414c')+';border:1px solid #111';bar.appendChild(q)}}
function survival(dt,inW){
  if(Net.on&&Net.dead&&!rspPend)die();
  const dist=Math.min(Math.hypot(P.x-lx,P.z-lz),2);lx=P.x;lz=P.z;
  if(!creative){exh+=dist*(inW?.01:(dn('sprint')&&!sneakHeld()&&food>6&&P.ground)?.1:0);
    while(exh>=4){exh-=4;if(sat>0)sat=Math.max(0,sat-1);else food=Math.max(0,food-1)}
    const h=health();
    if(food>=20&&sat>0&&h<20){regenT+=dt;if(regenT>=.5){regenT=0;heal(1);exh+=6}}
    else if(food>=18&&h<20){regenT+=dt;if(regenT>=4){regenT=0;heal(1);exh+=6}}
    else if(food<=0){regenT=0;starveT+=dt;if(starveT>=4){starveT=0;if(h>1)hurt(1)}}else regenT=0;
    const fd=foodOf(held());
    if(mouseR&&fd&&canEat(fd)){
      // Yeme / içme sesi (sürekli tutarken aralıklı tetiklenir)
      if(window.BeleSes)BeleSes.event('item',{item:held()});
      eatP+=dt;if(eatP>=1.6){eatP=0;const s=slots[sel];const cfgItem=itemCfg(s&&s.id);
      const after=cfgItem&&cfgItem.yeme_sonrasi!=null?+cfgItem.yeme_sonrasi:null;
      if(after&&Number.isFinite(after)){
        // Su şişesi gibi: içince boş kaba dönüş
        if(s.n<=1){slots[sel]={id:after,n:1,d:0}}
        else{s.n--;if(!addItem(after,1,0)){/* envanter doluysa yine de düşür */}}
      }else{if(!--s.n)slots[sel]=null}
      drawHot();
      if(fd.aclik>=0){food=Math.min(20,food+fd.aclik);sat=Math.min(food,sat+fd.tokluk)}else{food=Math.max(0,food+fd.aclik);sat=Math.min(sat,food)}
      if(fd.can>0)heal(fd.can);else if(fd.can<0)hurt(-fd.can)}}else eatP=0}
  if(P.ground||inW||P.fly||creative){const d=fallPeak-P.y;if(wasAir&&d>3&&!inW&&!P.fly&&!creative){
      const landingId=world.get(Math.floor(P.x),Math.floor(P.y-.08),Math.floor(P.z)),landingCfg=blockCfg(landingId);
      const raw=Math.floor(d-3),protect=landingCfg.dusme_engeller?Math.max(0,Math.min(100,+landingCfg.dusme_engel_yuzde||0)):0;
      const finalDamage=Math.floor(raw*(1-protect/100));if(finalDamage>0)hurt(finalDamage);
    }fallPeak=P.y;wasAir=false}
  else{if(!wasAir){wasAir=true;fallPeak=P.y}else fallPeak=Math.max(fallPeak,P.y)}
  const h=health();if(h<lastH){shake=Math.min(1,.45+(lastH-h)*.1);tilt=Math.random()<.5?-1:1}lastH=h;
  if(!Net.on){sim.R=Math.min(R,6);sim.night=isNight();sim.step(dt,[{id:'me',x:P.x,y:P.y,z:P.z,cr:!!creative}]);for(const a of sim.attacks)if(a.playerId==='me'&&!creative&&!dead){const m=sim.mobs.find(x=>x.id===a.mobId);if(m){const dx=P.x-m.x,dz=P.z-m.z,l=Math.hypot(dx,dz)||1;P.kx=dx/l*8;P.kz=dz/l*8;if(P.ground){P.vy=6;P.ground=false}}hurt(a.damage)}for(const b of sim.booms)applyBoom(b)}
  for(const e of mobList())if(e[10]&&Math.random()<dt*20)emitFire(e[2],e[3],e[4],1,1.8,.3);
  hud()}
function applyBoom(o){emitFire(o.x+.5,o.y,o.z+.5,120,2,2);shake=1;
  for(const[x,y,z,id]of o.changes){const k=x+','+y+','+z;if(!id){for(const s of[storage[k],furnaces[k]?.s])if(s)s.forEach(i=>i&&dropItem(i.id,i.n,i.d,x+.5,y+.5,z+.5,rnd(-1,1),2.5,rnd(-1,1),.5));delete storage[k];delete furnaces[k]}world.set(x,y,z,id)}
  for(const k of new Set(o.changes.map(([x,,z])=>(x>>4)+','+(z>>4))))for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const[cx,cz]=k.split(',').map(Number);if(meshes.has(world.k(cx+a,cz+b)))loadChunk(cx+a,cz+b)}
  for(const[id,n,d=0,x,y,z]of o.drops)dropItem(id,n,d,x,y,z,rnd(-1.5,1.5),3,rnd(-1.5,1.5),.5);
  for(const p of o.players)if(!creative){P.kx=p.kx;P.kz=p.kz;if(p.kx||p.kz){P.vy=7;P.ground=false}hurt(p.damage)}}
function camFx(dt){
  const mov=P.ground&&!P.fly&&(P.vx||P.vz),sp=dn('sprint')&&!sneakHeld()&&food>6&&mov;
  bobA+=((mov?(sp?.07:.04):0)-bobA)*Math.min(1,dt*9);if(mov)bobT+=dt*(sp?15:10.5);
  sprintK+=((sp?1:0)-sprintK)*Math.min(1,dt*7);const f=fov+sprintK*7;if(Math.abs(cam.fov-f)>.05){cam.fov=f;cam.updateProjectionMatrix()}
  // Koşma/yürüme sallanması: SADECE yukarı-aşağı (sağa-sola kayma ve yan yatma yok)
  const s=Math.sin(bobT);cam.position.y+=Math.abs(s)*bobA-bobA*.5;
  cam.rotation.z=0;cam.rotation.x+=Math.abs(Math.cos(bobT))*bobA*.25;
  // Ekranı sağa/sola döndürünce hafif yan yatma (dönüş hızına bağlı)
  if(camFx.py===undefined)camFx.py=P.yaw,camFx.lean=0;
  let dy=P.yaw-camFx.py;camFx.py=P.yaw;if(dy>Math.PI)dy-=2*Math.PI;else if(dy<-Math.PI)dy+=2*Math.PI;
  const tl=Math.max(-.07,Math.min(.07,dy/Math.max(dt,.001)*.025));
  camFx.lean+=(tl-camFx.lean)*Math.min(1,dt*10);cam.rotation.z=camFx.lean;
  // Hasar sarsıntısı: SADECE yukarı-aşağı
  if(shake>0){shake=Math.max(0,shake-dt*2);const k=shake,w=Math.sin(performance.now()/1000*48);
    cam.position.y+=w*k*.12;cam.rotation.x+=w*k*.05}
  $('hurtfx').style.opacity=Math.min(.6,shake*.9)}
function mobTarget(){let best=null,bd=3;for(const e of mobList()){const[,t,x,y,z]=e,d=rayBox(x,y,z,.45,t==='zombie'?1.95:t?1.3:1.4,bd);if(d!=null){bd=d;best=e}}return best?{e:best,d:bd}:null}
function attackMob(e){const h=takeHit();if(window.BeleSes)BeleSes.event('canli',{mob:e[1],action:'hasar',x:e[2],y:e[3],z:e[4]});const dmg=EsyaLib.attackDamage(GORSEL.cfg,held(),h.charge,h.crit);startSwing();wear('saldiri');if(!creative)exh+=.1;if(h.crit)critFx(e[2],e[3]+.9,e[4]);
  if(Net.on)Net.actions.push({type:'mobhit',id:e[0],damage:dmg,...h});
  else{const m=sim.mobs.find(x=>x.id==e[0]);if(m){const d=sim.hit(m,dmg,P.x,P.z,h.sprint);if(d&&window.BeleSes)BeleSes.event('canli',{mob:m.t,action:'olme',x:m.x,y:m.y,z:m.z});if(d)d.forEach(([i,n,dur=0])=>dropItem(i,n,dur,m.x,m.y+.4,m.z,rnd(-1.5,1.5),3,rnd(-1.5,1.5),.5))}}}
// chunk akışı — bakış yönündekiler önce, arkadakiler (uzaksa) hiç üretilmez
function stream(bud){const pcx=Math.floor(P.x/16),pcz=Math.floor(P.z/16),t0=performance.now();
  const flx=-Math.sin(P.yaw),flz=-Math.cos(P.yaw);let best;
  do{best=null;let bs=1e9;
  for(let dx=-R;dx<=R;dx++)for(let dz=-R;dz<=R;dz++){
    const d2=dx*dx+dz*dz;if(d2>R*R||meshes.has(world.k(pcx+dx,pcz+dz)))continue;
    const dist=Math.sqrt(d2)||.01,dot=(dx*flx+dz*flz)/dist;
    // Arkada ve yakından uzaktaysa yükleme/işleme yok
    if(dot<-.15&&dist>1.2)continue;
    const score=dist-dot*5; // öndekiler öncelikli
    if(score<bs){bs=score;best=[pcx+dx,pcz+dz]}}
  if(best)loadChunk(...best)}while(best&&bud&&performance.now()-t0<bud);
  for(const[k,ms]of meshes)if(Math.hypot(ms.cx-pcx,ms.cz-pcz)>R+2){ms.forEach(rm);meshes.delete(k)}
  if(!stream.t||performance.now()-stream.t>2000){stream.t=performance.now();world.evict([[pcx,pcz]],R+10)}}
let _playerEffectState='';
function playerEffectSources(){const c=playerCfg(),active=new Set(),heldId=held();
 const r=.3,x0=Math.floor(P.x-r),x1=Math.floor(P.x+r),z0=Math.floor(P.z-r),z1=Math.floor(P.z+r),y0=Math.floor(P.y),y1=Math.floor(P.y+playerHeight()-.01);
 for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++){const id=world.get(x,y,z),b=(GORSEL.cfg.bloklar||{})[id];if(id&&b?.oyuncu_etkisi)active.add('bloklar:'+id)}
 const it=(GORSEL.cfg.esyalar||{})[heldId];if(heldId&&it?.elde_oyuncu_etkisi)active.add('esyalar:'+heldId);
 for(const m of mobList()){const id=m[1],x=m[2],y=m[3],z=m[4],cfg=(GORSEL.cfg.canlilar||{})[id];if(cfg?.temas_oyuncu_etkisi&&Math.abs(x-P.x)<.85&&Math.abs(z-P.z)<.85&&Math.abs(y-P.y)<2)active.add('canlilar:'+id)}
 return active;
}
function playerModifiers(){const c=playerCfg(),active=playerEffectSources(),rules=(c.etkiler||[]);let speed=0,jump=0,hpPct=0,gorsel='';for(const r of rules)if(active.has(r.kaynak)){speed+=Number(r.hiz)||0;jump+=Number(r.ziplama)||0;hpPct+=Number(r.can)||0;if(r.gorsel)gorsel=r.gorsel}
 return {active,speed:Math.max(-99,speed),jump:Math.max(-99,jump),hpPct:Math.max(-99,hpPct),gorsel,baseSpeed:Number.isFinite(Number(c.hiz))&&c.hiz!==undefined?Math.max(0,Number(c.hiz)):4.3,baseJump:Number.isFinite(Number(c.ziplama))&&c.ziplama!==undefined?Math.max(0,Number(c.ziplama)):8.5,baseHp:Number.isFinite(Number(c.can))&&c.can!==undefined?Math.max(1,Number(c.can)):20};
}
function playerMaxHp(){const m=playerModifiers();return Math.max(1,m.baseHp*(1+m.hpPct/100))}
let lastAudioHeld=-1,audioMobTick=0;function fireBow(){
  if(!bowCharging||held()!==247)return;
  const ammo=slots.findIndex(s=>s&&s.id===246);
  if(!creative&&ammo<0){toast('Okun yok!');return}
  const charge=Math.min(1,bowCharge),power=Math.max(.18,(charge*charge+2*charge)/3);
  const cp=Math.cos(P.pitch),dir=new THREE.Vector3(-Math.sin(P.yaw)*cp,Math.sin(P.pitch),-Math.cos(P.yaw)*cp).normalize();
  const x=P.x+dir.x*.55,y=P.y+eyeHeight()+dir.y*.25,z=P.z+dir.z*.55;
  const velocity=dir.clone().multiplyScalar(8+power*34),mesh=new THREE.Mesh(new THREE.BoxGeometry(.045,.045,.72),new THREE.MeshBasicMaterial({color:0x9c754c}));
  mesh.position.set(x,y,z);mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),velocity.clone().normalize());scene.add(mesh);
  ARROWS.set(arrowSeq++,{x,y,z,vx:velocity.x,vy:velocity.y,vz:velocity.z,age:0,mesh});
  if(!creative){const st=slots[ammo];if(!--st.n)slots[ammo]=null;drawHot()}startSwing();
}
function tickArrows(dt){
  for(const[id,a]of ARROWS){
    a.age+=dt;if(a.age>12){scene.remove(a.mesh);ARROWS.delete(id);continue}
    const steps=Math.max(1,Math.ceil(dt*60)),h=dt/steps;let hit=false;
    for(let q=0;q<steps;q++){
      const ox=a.x,oy=a.y,oz=a.z;a.vy-=18*h;a.x+=a.vx*h;a.y+=a.vy*h;a.z+=a.vz*h;
      const bx=Math.floor(a.x),by=Math.floor(a.y),bz=Math.floor(a.z),block=world.get(bx,by,bz);
      if(block&&block!==18){dropItem(246,1,0,ox,oy,oz,0,0,0,.1);hit=true;break}
      for(const e of mobList()){
        const[,t,mx,my,mz]=e;if(Math.hypot(a.x-mx,a.y-(my+.8),a.z-mz)<(t==='chicken'?.42:.55)){
          const damage=Math.max(1,Math.round(Math.hypot(a.vx,a.vy,a.vz)*.18));
          if(Net.on)Net.actions.push({type:'mobhit',id:e[0],damage});
          else{const m=sim.mobs.find(v=>v.id===e[0]);if(m){const drops=sim.hit(m,damage,P.x,P.z,false);if(drops)drops.forEach(([i,n,dur=0])=>dropItem(i,n,dur,m.x,m.y+.4,m.z,rnd(-1,1),2,rnd(-1,1),.3))}}
          hit=true;break;
        }
      }
      if(hit)break;
    }
    if(hit||a.y<-20){scene.remove(a.mesh);ARROWS.delete(id);continue}
    a.mesh.position.set(a.x,a.y,a.z);a.mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),new THREE.Vector3(a.vx,a.vy,a.vz).normalize());
  }
}
function update(dt){
  if(sleeping){P.vx=P.vy=P.vz=0;cam.position.set(P.x,P.y+eyeHeight(),P.z);cam.rotation.set(P.pitch,P.yaw,0);return}
  if(bowCharging&&mouseR&&held()===247)bowCharge=Math.min(1,bowCharge+dt);tickArrows(dt);
  if(window.BeleSes){BeleSes.setListener(P.x,P.y+1.0,P.z);if(held()!==lastAudioHeld){lastAudioHeld=held();BeleSes.event('item',{item:lastAudioHeld})}audioMobTick+=dt;if(audioMobTick>=1){audioMobTick=0;for(const m of mobList())BeleSes.event('canli',{mob:m[1],action:'sureli',x:m[2],y:m[3],z:m[4]})}}
  if(!creative)P.fly=false;const pm=playerModifiers();const maxHp=playerMaxHp();if(!Net.on){const sig=pm.hpPct+'|'+pm.baseHp;if(sig!==_playerEffectState){const old=Number(_playerEffectState.split('|')[1])||pm.baseHp;hp=Math.min(maxHp,hp/Math.max(1,old)*maxHp);_playerEffectState=sig}}
  const feetBlock=world.get(Math.floor(P.x),Math.floor(P.y+.5),Math.floor(P.z)),inW0=(()=>{for(let yy=Math.floor(P.y);yy<=Math.floor(P.y+playerHeight()-.09);yy++){const id=world.get(Math.floor(P.x),yy,Math.floor(P.z));if(liquidExtinguishesId(id))return true}return false})(),inAnyLiquid=(()=>{for(let yy=Math.floor(P.y);yy<=Math.floor(P.y+playerHeight()-.09);yy++)if(isLiquidId(world.get(Math.floor(P.x),yy,Math.floor(P.z))))return true;return false})(),inL=lavaAt(P.x,P.y+.3,P.z)||lavaAt(P.x,P.y+1,P.z),inW=inAnyLiquid||inL;
  // Yaprak bloğunun içinden geçen oyuncunun (tek oyunculu veya çok oyunculu istemci)
  // yatay hızı ve zıplama gücü yarıya iner. Oyuncu gövdesindeki tüm bloklar taranır.
  let inLeaves=false;for(let lx=Math.floor(P.x-.3);lx<=Math.floor(P.x+.3)&&!inLeaves;lx++)for(let ly=Math.floor(P.y);ly<=Math.floor(P.y+playerHeight()-.01)&&!inLeaves;ly++)for(let lz=Math.floor(P.z-.3);lz<=Math.floor(P.z+.3);lz++)if(world.get(lx,ly,lz)===6){inLeaves=true;break}
  const leafMoveScale=inLeaves ? .5 : 1;
  const f=(dn('forward')?1:0)-(dn('back')?1:0)-joy.y,s=(dn('right')?1:0)-(dn('left')?1:0)+joy.x;if(V.lock&&!f&&!s)V.lock=false;if(sprintToggled){if(f||s)sprintHasMoved=true;else if(sprintHasMoved){sprintToggled=false;sprintHasMoved=false}}const crouch=sneakHeld(),spr=dn('sprint')&&!crouch;let sp=P.fly?12:spr&&(food>6||creative)?6:pm.baseSpeed;sp*=Math.max(0.01,1+pm.speed/100);sp*=leafMoveScale;if(crouch)sp*=.5;if(inW&&!P.fly)sp*=.605;
  const mx=-Math.sin(P.yaw)*f+Math.cos(P.yaw)*s,mz=-Math.cos(P.yaw)*f-Math.sin(P.yaw)*s,l=Math.hypot(mx,mz)||1;
  P.vx=mx/l*sp*(f||s?1:0);P.vz=mz/l*sp*(f||s?1:0);
  if(P.kx||P.kz){P.vx+=P.kx;P.vz+=P.kz;const k=Math.max(0,1-dt*6);P.kx*=k;P.kz*=k;if(Math.abs(P.kx)+Math.abs(P.kz)<.3)P.kx=P.kz=0} // geri tepme
  if(P.fly)P.vy=((dn('jump')?1:0)-(sneakHeld()?1:0))*sp;
  else if(inW){P.vy=Math.max(P.vy-6*dt,-2);if(dn('jump'))P.vy=4.8*Math.max(0.01,1+pm.jump/100)*leafMoveScale}
  else{P.vy-=28*dt;const jv=pm.baseJump*Math.max(0.01,1+pm.jump/100)*leafMoveScale;if(P.ground&&(dn('jump')||((f||s)&&needJump(jv)))){P.vy=jv;if(!creative)exh+=spr?.2:.05}}
  const wasGround=P.ground;P.ground=false;
  // Eğilirken (zıplamadan / geri tepmesiz) kenardan düşmeyi engelle — Minecraft sneak edge cling
  const cling=crouch&&wasGround&&!P.fly&&!(P.kx||P.kz)&&P.vy<=0;
  const nx=P.x+P.vx*dt,nz=P.z+P.vz*dt;
  if(!hit(nx,P.y,P.z)&&!(cling&&!hasGroundSupport(nx,P.y,P.z)))P.x=nx;
  if(!hit(P.x,P.y,nz)&&!(cling&&!hasGroundSupport(P.x,P.y,nz)))P.z=nz;
  if(!hit(P.x,P.y+P.vy*dt,P.z))P.y+=P.vy*dt;else{if(P.vy<0)P.ground=true;P.vy=0}
  if(P.y<=-64)voidKill(); // dünyanın dibinden 64 blok aşağı: her modda anında ölüm
  cam.position.set(P.x,P.y+eyeHeight(),P.z);cam.rotation.set(P.pitch,P.yaw,0);camFx(dt);tpCamera();
  $('wet').style.display=world.get(Math.floor(P.x),Math.floor(P.y+eyeHeight()),Math.floor(P.z))==18?'block':'none';$('lavafx').style.display=world.get(Math.floor(P.x),Math.floor(P.y+eyeHeight()),Math.floor(P.z))==25?'block':'none';
  target=ray();box.visible=!!target;if(target)box.position.set(target.hit[0]+.5,target.hit[1]+.5,target.hit[2]+.5);
  let bt=0;const mt=mouseL?mobTarget():null,bdist=target?Math.hypot(target.hit[0]+.5-P.x,target.hit[1]+.5-(P.y+eyeHeight()),target.hit[2]+.5-P.z)-.6:99,pt=mouseL?playerTarget():null,mobHit=!!(mt&&mt.d<=bdist&&(!pt||mt.d<=pt.d)),pl=!!(pt&&!mobHit&&pt.d<=bdist),click=mouseL&&!prevL;prevL=mouseL;
  if(held()!==atkHeld){atkHeld=held();atkT=0}atkT+=dt;if(mouseL)startSwing();
  if(click){if(mobHit)attackMob(mt.e);else if(pl)attackPlayer(pt.id);else if(!target)atkT=0}if(mouseL&&target&&!noBreak()&&!mobHit&&!pl){const[x,y,z]=target.hit,k=x+','+y+','+z,b=world.get(x,y,z);if(brk.k!=k){brk.k=k;brk.p=0;if(window.BeleSes)BeleSes.event('block',{block:b,action:'kirmaya_baslayinca'})}
    bt=breakTime(b);brk.p+=dt;if(brk.p>=bt){harvest(x,y,z,b);brk.p=0;brk.k=''}}else brk.p=0;
  atkBar();critTick(dt);
  crack.visible=bt>0&&bt<1e9&&brk.p>0&&!!target;if(crack.visible){crack.position.copy(box.position);crack.material.opacity=Math.min(.85,brk.p/bt)}
  survival(dt,inW);blockContactTick(dt);fireTick(dt);lavaTick(dt,inW0,inL);tickItems(dt);animHand(dt);updateMe(dt);$('info').textContent=`XYZ: ${P.x.toFixed(1)} ${P.y.toFixed(1)} ${P.z.toFixed(1)}`;nameTick(dt)}
let last=performance.now(),ang=0,fpsFrames=0,fpsStamp=performance.now();
function frame(now){requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;if(!Net.on)dayNightTick(dt);if(state==='play'&&!dead&&!sleeping)portalTick(dt);if(sleeping&&!Net.on){sleepTimer+=dt;if(sleepTimer>=5)wakeMorning()}fpsFrames++;if(now-fpsStamp>=250){const el=$('fps');if(el)el.textContent='FPS: '+Math.round(fpsFrames*1000/(now-fpsStamp));fpsFrames=0;fpsStamp=now;}
  if(clouds.visible!==false)clouds.position.set(P.x,0,P.z);
  sunLight.target.position.set(P.x,P.y,P.z);
  if(typeof splash!='undefined'&&splash.on)splashTick(dt);else stream();if(!meshes.has(world.k(Math.floor(P.x/16),Math.floor(P.z/16)))){draw();return}
  document.body.classList.toggle('playing',state=='play'&&!menuOpen()&&!invOpen&&!chatOpen&&!editing&&$('death').style.display!='flex');
  if(state=='menu'){ang+=dt*.1;cam.position.set(P.x,P.y+6,P.z);cam.rotation.set(-.2,ang,0);me.visible=false;hand.visible=false}
  else if(state=='dead'){if(persp>0&&me.visible){localDeathT+=dt;me.rotation.z=-Math.min(Math.PI/2,localDeathT/.08*Math.PI/2);if(localDeathFx){localDeathFx.t+=dt;for(const q of localDeathFx.group.children){q.position.addScaledVector(q.userData.v,dt);q.material.opacity=Math.max(0,.75-localDeathFx.t*2.5)}if(localDeathFx.t>=.25){scene.remove(localDeathFx.group);localDeathFx=null}}if(localDeathT>=.25)me.visible=false}}
  else if(document.pointerLockElement||mobileEnabled)update(dt);
  fxTick(dt);Net.render();MobView.update(mobList(),dt);if(!document.pointerLockElement&&!mobileEnabled)$('hurtfx').style.opacity=0;draw()}
requestAnimationFrame(frame);

function resetWorld(s){for(const k of[...ITEMS.keys()])killItem(k);goneItems.clear();setSeed(s);worldEdits.clear();
  dimEdits[0].clear();dimEdits[1].clear();DIM=0;if(typeof setWorldDim==='function')setWorldDim(0);
  world.c.clear();for(const[,ms]of meshes)ms.forEach(rm);meshes.clear();sim.mobs=[];sim.done.clear();
  storage={};for(const k in furnaces)delete furnaces[k];SP=findSpawn();P.x=SP.x;P.y=SP.y;P.z=SP.z;P.vy=0;lx=P.x;lz=P.z;stream(40)}
let nameT=0,nameKey='';
function nameTick(dt){const s=slots[sel],key=sel+':'+(s?s.id:0);if(key!=nameKey){nameKey=key;nameT=s?2.6:0}if(nameT>0)nameT-=dt;
  const e=$('itemname');if(nameT>0&&s){e.textContent=NAMES[s.id]||'';e.classList.add('on')}else e.classList.remove('on')}

// ===================== Yere düşen eşyalar =====================
// Kırılan bloklar, öldürülen moblar ve Q ile atılan eşyalar yere düşer; üstlerine yürüyerek alınır.
const ITEMS=new Map(),goneItems=new Set(),rnd=(a,b)=>a+Math.random()*(b-a);let lidN=1;
const igBox=new THREE.BoxGeometry(.26,.26,.26),igPlane=new THREE.PlaneGeometry(.42,.42);
function putItem(eid,id,n,d,x,y,z,vx,vy,vz,delay,age){const m=new THREE.Mesh(id>=100?igPlane:igBox,heldMat(id));scene.add(m);
  const it={eid,id,n,d:d||0,x,y,z,vx,vy,vz,delay:delay||0,age:age||0,m,ph:Math.random()*6.28};ITEMS.set(eid,it);
  if(it.age>.3){const k=Math.min(180,Math.round(it.age*30));for(let i=0;i<k;i++)if(!stepItem(it,1/30))break}return it}
function killItem(eid){const it=ITEMS.get(eid);if(it){scene.remove(it.m);ITEMS.delete(eid)}}
function stepItem(it,dt){const fx=Math.floor(it.x),fz=Math.floor(it.z),c=world.get(fx,Math.floor(it.y+.1),fz);if(c==25)return false;
  const w=c==18;it.vy=w?(it.vy+5*dt)*(1-2.5*dt):it.vy-22*dt;if(w){it.vx*=1-3*dt;it.vz*=1-3*dt}
  let nx=it.x+it.vx*dt;if(sol(Math.floor(nx),Math.floor(it.y+.15),fz)){it.vx*=-.3;nx=it.x}it.x=nx;
  let nz=it.z+it.vz*dt;if(sol(Math.floor(it.x),Math.floor(it.y+.15),Math.floor(nz))){it.vz*=-.3;nz=it.z}it.z=nz;
  let ny=it.y+it.vy*dt,g=false;
  if(it.vy<=0&&sol(Math.floor(it.x),Math.floor(ny),Math.floor(it.z))){ny=Math.floor(ny)+1;it.vy=0;g=true}
  else if(it.vy>0&&sol(Math.floor(it.x),Math.floor(ny+.3),Math.floor(it.z))){it.vy=0;ny=it.y}
  it.y=ny;if(sol(Math.floor(it.x),Math.floor(it.y+.05),Math.floor(it.z)))it.y=Math.floor(it.y+.05)+1; // bloğun içinde kalırsa yukarı çık
  if(g){const f=Math.max(0,1-14*dt);it.vx*=f;it.vz*=f;if(Math.abs(it.vx)+Math.abs(it.vz)<.05)it.vx=it.vz=0}
  return it.y>-30}
function dropItem(id,n,d,x,y,z,vx,vy,vz,delay){
  if(Net.on){Net.actions.push({type:'drop',id,n,d:d||0,x,y,z,vx,vy,vz,dl:delay||0});return}
  if(!isTool(id)&&!d)for(const it of ITEMS.values())if(it.id==id&&!it.d&&it.n+n<=64&&Math.hypot(it.x-x,it.z-z)<.9&&Math.abs(it.y-y)<1.5&&it.age<120){it.n+=n;return}
  putItem('L'+lidN++,id,n,d,x,y,z,vx,vy,vz,delay,0)}
function tickItems(dt){const t=performance.now()/1000;
  for(const[eid,it]of ITEMS){it.age+=dt;if(it.age>300){killItem(eid);continue}
    const dx=it.x-P.x,dz=it.z-P.z;if(dx*dx+dz*dz>6400){it.m.visible=false;continue}it.m.visible=true;
    if(!stepItem(it,dt)){emitFire(it.x,it.y,it.z,8,.4,.2);if(Net.on){goneItems.add(eid);Net.actions.push({type:'burn',eid})}killItem(eid);continue} // lavda yanar
    it.m.position.set(it.x,it.y+.17+Math.sin(t*2+it.ph)*.05,it.z);it.m.rotation.y=t*1.2+it.ph;
    if(state!='play'||dead||it.age<it.delay||dx*dx+dz*dz>1.7||it.y<P.y-.9||it.y>P.y+1.9)continue;
    if(Net.on){if(canFit(it.id,it.n)&&it.age-(it.rq??-9)>1){it.rq=it.age;Net.actions.push({type:'pickup',eid})}}
    else{const left=addItem(it.id,it.n,it.d);if(left<it.n){if(window.BeleSes)BeleSes.event('pickup',{});it.n=left;if(!left)killItem(eid)}}}}
function syncItems(list){const seen=new Set();
  for(const[eid,id,n,d,x,y,z,vx,vy,vz,age,dl]of list){seen.add(eid);if(goneItems.has(eid))continue;const it=ITEMS.get(eid);if(it){it.n=n;continue}putItem(eid,id,n,d,x,y,z,vx,vy,vz,dl,age)}
  for(const eid of[...ITEMS.keys()])if(typeof eid=='number'&&!seen.has(eid))killItem(eid)}
// Q: elde tutulan eşyayı at (1 tane; koşu/çömel tuşu basılıyken tüm yığın)
function dropHeld(){const s=slots[sel];if(!s)return;const k=(sneakHeld()||isTool(s.id))?s.n:1,cp=Math.cos(P.pitch),dx=-Math.sin(P.yaw)*cp,dy=Math.sin(P.pitch),dz=-Math.cos(P.yaw)*cp;
  dropItem(s.id,k,s.d||0,P.x+dx*.4,P.y+1.45+dy*.2,P.z+dz*.4,dx*5,dy*5+1.8,dz*5,2);s.n-=k;if(s.n<=0)slots[sel]=null;startSwing();drawHot()}

// ===================== Ateş efekti, lav, çakmak =====================
const FXN=260,fxPos=new Float32Array(FXN*3),fxCol=new Float32Array(FXN*3),fxVel=new Float32Array(FXN*3),fxLife=new Float32Array(FXN),fxMax=new Float32Array(FXN);let fxI=0,fxAcc=0;
for(let i=0;i<FXN;i++)fxPos[i*3+1]=-999;
const fxGeo=new THREE.BufferGeometry();fxGeo.setAttribute('position',new THREE.BufferAttribute(fxPos,3));fxGeo.setAttribute('color',new THREE.BufferAttribute(fxCol,3));
const fxPts=new THREE.Points(fxGeo,new THREE.PointsMaterial({size:.2,vertexColors:true,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));fxPts.frustumCulled=false;scene.add(fxPts);
function emitFire(x,y,z,n,h=1.7,sp=.35){for(let k=0;k<n;k++){const i=fxI;fxI=(fxI+1)%FXN;
  fxPos[i*3]=x+rnd(-sp,sp);fxPos[i*3+1]=y+rnd(0,h);fxPos[i*3+2]=z+rnd(-sp,sp);fxVel[i*3]=rnd(-.3,.3);fxVel[i*3+1]=rnd(.8,2.2);fxVel[i*3+2]=rnd(-.3,.3);fxLife[i]=fxMax[i]=rnd(.4,.9)}}
function fxTick(dt){for(let i=0;i<FXN;i++){if(fxLife[i]<=0){fxPos[i*3+1]=-999;continue}fxLife[i]-=dt;const q=Math.max(0,fxLife[i]/fxMax[i]);
    fxPos[i*3]+=fxVel[i*3]*dt;fxPos[i*3+1]+=fxVel[i*3+1]*dt;fxPos[i*3+2]+=fxVel[i*3+2]*dt;fxCol[i*3]=q;fxCol[i*3+1]=q*q*.7;fxCol[i*3+2]=q*q*q*.15}
  for(const[k,f]of fireB){if(world.get(f.x,f.y,f.z)!=26){fireB.delete(k);continue} // başkası söndürdü/kırdı
    // Su veya 'alevi söndürür' olarak işaretlenmiş blok ateşe komşuysa ateşi söndürür.
    const around=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
    const quenched=around.some(([dx,dy,dz])=>{const id=world.get(f.x+dx,f.y+dy,f.z+dz);return id===18||!!(id&&blockCfg(id).ates_sondurur)});
    if(quenched){fireB.delete(k);if(f.own)edit(f.x,f.y,f.z,0);else{world.set(f.x,f.y,f.z,0);remesh(f.x,f.y,f.z)}continue}
    f.t-=dt;if(f.t<=0){fireB.delete(k);if(f.own)edit(f.x,f.y,f.z,0);else{world.set(f.x,f.y,f.z,0);remesh(f.x,f.y,f.z)}continue} // 10 sn sonra gider
    if(Math.hypot(f.x+.5-P.x,f.z+.5-P.z)>48)continue;f.a=(f.a||0)+dt*30;const n=Math.floor(f.a);f.a-=n;emitFire(f.x+.5,f.y+.05,f.z+.5,n,.9,.3)}
  fxGeo.attributes.position.needsUpdate=true;fxGeo.attributes.color.needsUpdate=true}
const fireB=new Map(),FIRE_LIFE=10,FIRE_DMG=1,FIRE_EVERY=.5;let fireHurtT=0;
function fireSet(x,y,z){const k=x+','+y+','+z;if(!fireB.has(k))fireB.set(k,{x,y,z,t:FIRE_LIFE,own:false})}
// Ateş bloğuna değen oyuncu (yalnızca hayatta kalma): her 0.5 sn'de 1 can (yarım kalp) gider ve yanmaya başlar (su söndürür)
function blockContactTick(dt){
  if(creative||dead){blockHurtT=0;return}
  const r=.3,x0=Math.floor(P.x-r),x1=Math.floor(P.x+r),z0=Math.floor(P.z-r),z1=Math.floor(P.z+r),y0=Math.floor(P.y),y1=Math.floor(P.y+playerHeight()-.01);
  let damage=0,ignites=false;
  for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++){
    const id=world.get(x,y,z);if(!id)continue;const c=blockCfg(id);
    if(c.hasar)damage=Math.max(damage,Math.max(0,+c.hasar_miktari||0));
    if(c.yakar)ignites=true;
  }
  if(ignites)burnT=Math.max(burnT,3);
  if(damage>0){blockHurtT+=dt;if(blockHurtT>=.5){blockHurtT-=.5;hurt(damage)}}else blockHurtT=0;
}
function fireTick(dt){if(creative||dead||!fireB.size){fireHurtT=0;return}
  let touch=false;const r=.3,x0=Math.floor(P.x-r),x1=Math.floor(P.x+r),z0=Math.floor(P.z-r),z1=Math.floor(P.z+r),y0=Math.floor(P.y),y1=Math.floor(P.y+playerHeight()-.01);
  for(let x=x0;x<=x1&&!touch;x++)for(let y=y0;y<=y1&&!touch;y++)for(let z=z0;z<=z1;z++)if(world.get(x,y,z)==26){touch=true;break}
  if(!touch){fireHurtT=0;return}
  burnT=Math.max(burnT,3);fireHurtT+=dt;if(fireHurtT>=FIRE_EVERY){fireHurtT-=FIRE_EVERY;hurt(FIRE_DMG)}}
const lavaAt=(x,y,z)=>world.get(Math.floor(x),Math.floor(y),Math.floor(z))==25;
// Lav (yalnızca hayatta kalma): içindeyken her 0.5 sn'de 3 kalp (6 can); çıkınca 5 sn yanmaya devam eder ve toplam 1 kalp götürür. Suya girince söner.
function lavaTick(dt,inWater,inL){const fire=$('fire');
  if(creative||dead){burnT=0;lavaT=.5;fire.style.display='none';return}
  if(inWater&&!inL)burnT=0;
  if(inL){burnT=5;lavaT+=dt;if(lavaT>=.5){lavaT-=.5;hurt(6)}}
  else{lavaT=.5;if(burnT>0){const b=burnT;burnT=Math.max(0,burnT-dt);if((b>2.5&&burnT<=2.5)||(b>0&&burnT<=0))hurt(1)}}
  const on=inL||burnT>0;if(on){fxAcc+=dt*90;const n=Math.floor(fxAcc);fxAcc-=n;emitFire(P.x,P.y,P.z,n)}
  fire.style.display=on&&persp==0?'block':'none'}
function useLighter(){if(!target)return;{const[a,b,c]=target.hit;if(world.get(a,b,c)==39){startSwing();if(Net.on)Net.actions.push({type:'ignite',x:a,y:b,z:c});else{sim.ignite(a,b,c);remesh(a,b,c)}wear('kullanim',a,b,c);return}}
  const hit=target.hit,prev=target.prev;
  if(hit){const hx=hit[0],hy=hit[1],hz=hit[2];if(world.get(hx,hy,hz)===OBS_ID){
    startSwing();
    let fx=hx,fy=hy,fz=hz;
    if(prev){fx=prev[0];fy=prev[1];fz=prev[2]} else {fy=hy+1}
    if(world.get(fx,fy,fz)===0||world.get(fx,fy,fz)===FIRE_ID){
      if(world.get(fx,fy,fz)!==FIRE_ID)edit(fx,fy,fz,FIRE_ID);
      const f=fireB.get(fx+','+fy+','+fz);if(f){f.own=true;f.t=FIRE_LIFE}
    }
    if(Net.on)Net.actions.push({type:'portal_light',x:fx,y:fy,z:fz,ox:hx,oy:hy,oz:hz});
    else{if(!tryFormPortal(fx,fy,fz))tryFormPortal(hx,hy,hz)}
    wear('kullanim',hx,hy,hz);return}}
  if(!target.prev)return;const x=target.prev[0],y=target.prev[1],z=target.prev[2];if(world.get(x,y,z)!=0)return;
  startSwing();edit(x,y,z,26);const f=fireB.get(x+','+y+','+z);if(f){f.own=true;f.t=FIRE_LIFE}
  if(Net.on)Net.actions.push({type:'portal_light',x:x,y:y,z:z});
  else{
    tryFormPortal(x,y,z);
    const dirs=[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,1,0],[0,-1,0]];
    for(const d of dirs)tryFormPortal(x+d[0],y+d[1],z+d[2]);
  }
  wear('kullanim',x,y,z)}

// ===================== Ölüm ekranı =====================
function die(){if(dead)return;dead=true;state='dead';if(persp>0){me.visible=true;localDeathT=0;localDeathFx=typeof deathDust==='function'?deathDust(P.x,P.y,P.z):null;}mouseL=mouseR=false;brk.p=0;brk.k='';crack.visible=false;V.jump=false;V.hold=false;V.lock=false;joy.x=joy.y=0;
  if(invOpen)closeInv(true);if(chatOpen)closeChat(true);document.exitPointerLock();$('fire').style.display='none';$('lavafx').style.display='none';$('death').style.display='flex'}
function voidKill(){if(dead)return;if(Net.on)Net.actions.push({type:'kill'});else hp=0;die()}


// Editör tarafından doğrulanmış giriş dışında URL parametreleri özel moda geçiş sağlayamaz.
(function(){try{const q=new URLSearchParams(location.search);
  if(q.has('edit')&&window.BJ_EDITOR_LAUNCH)setTimeout(()=>{if(typeof startEditMode==='function')startEditMode()},50);
}catch(e){}})();
