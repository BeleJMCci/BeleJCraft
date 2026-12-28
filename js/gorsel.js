// BeleJCraft görsel yükleyici: gorseller/gorseller.json ve içindeki PNG dosyalarını okur,
// blok atlasını bunlardan kurar, sonra oyunun diğer dosyalarını sırayla yükler.
// Dokusu/dosyası olmayan her şey mor-siyah "eksik doku" olarak görünür.
let TS=16,TILES=1;
const GORSEL={cfg:{},img:{},tileIdx:{},tileImage:[],textureCache:{},cache:{},hata:null,t:Date.now().toString(36),atlasCanvas:null};
GORSEL.texture=t=>{
  t=Number(t)||0;
  if(GORSEL.textureCache[t])return GORSEL.textureCache[t];
  const image=GORSEL.tileImage[t]||GORSEL.eksik(16,16);
  const tex=new THREE.Texture(image);
  tex.magFilter=tex.minFilter=THREE.NearestFilter;
  if(THREE.SRGBColorSpace)tex.colorSpace=THREE.SRGBColorSpace;
  tex.needsUpdate=true;
  return GORSEL.textureCache[t]=tex;
};
// Yarı saydam blok kümesi: dokusunda 0<alfa<255 piksel olan bloklar (ör. Nether Geçidi). Dünya çizimi bunları alfa karıştırarak çizer.
const BLOCK_SEMI={};
const BLOCK_TILES=new Proxy({},{get:(o,k)=>(k in o)?o[k]:(typeof k=='string'&&/^\d+$/.test(k)?[0,0,0]:undefined)});
const gp=v=>!v?null:typeof v=='string'?v:v.dosya;
GORSEL.eksik=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),a=Math.max(1,w>>1),b=Math.max(1,h>>1);
  g.fillStyle='#000';g.fillRect(0,0,w,h);g.fillStyle='#f0f';g.fillRect(a,0,w-a,b);g.fillRect(0,b,a,h-b);return c};
// Görseller Base64 paketiyle değil, gorseller.json içindeki dosya yollarından doğrudan yüklenir.
// file:// açılışında gorseller.local.js (gorseller.json'dan üretilen veri dosyası) kullanılır; görseller yine gerçek PNG/JPG dosyalarından okunur.
// Doku piksel boyutu: dokular[ad] = {dosya, piksel}. piksel 16'dan büyükse (en çok 1024) o boyutta kullanılır; yoksa ya da 16 ve altıysa eski davranış (doku_boyutu hücresi).
GORSEL.dokuPx=(v,base)=>{const n=v&&typeof v=='object'?Math.round(+v.piksel):0;return n>16?Math.min(1024,n):base};
GORSEL.maxTex=()=>{let m=4096;try{const c=document.createElement('canvas'),g=c.getContext('webgl2')||c.getContext('webgl');if(g){m=g.getParameter(g.MAX_TEXTURE_SIZE)||m;const x=g.getExtension('WEBGL_lose_context');if(x)x.loseContext()}}catch(e){}return Math.max(1024,Math.min(8192,m))};
// Atlas yerleşimi: hepsi aynı boyutsa eskisi gibi tek satır; karışıksa büyükten küçüğe raf düzeni. Sığmazsa (GPU/bellek sınırı) 16'dan büyük dokular yarıya indirilir.
GORSEL.yerlestir=(px,maxT)=>{const AREA=1<<25;
  for(let k=1;k<=64;k*=2){const sz=px.map(p=>p>16?Math.max(16,Math.floor(p/k)):p),n=sz.length;
    if(sz.every(s=>s===sz[0])&&n*sz[0]<=maxT&&n*sz[0]*sz[0]<=AREA){if(k>1)console.warn('Büyük dokular atlas sınırı için küçültüldü (1/'+k+')');return{W:n*sz[0],H:sz[0],r:sz.map((s,i)=>({x:i*s,y:0,w:s,h:s}))}}
    const ord=sz.map((s,i)=>i).sort((a,b)=>sz[b]-sz[a]||a-b),area=sz.reduce((a,s)=>a+s*s,0),mx=Math.max(...sz);
    let W=1;while(W<Math.max(mx,Math.ceil(Math.sqrt(area))))W*=2;
    for(;W<=maxT;W*=2){const r=[];let x=0,y=0,sh=0;
      for(const i of ord){const s=sz[i];if(x+s>W){y+=sh;x=0;sh=0}r[i]={x,y,w:s,h:s};x+=s;if(s>sh)sh=s}
      const H=y+sh;if(H<=maxT&&W*H<=AREA){if(k>1)console.warn('Büyük dokular atlas sınırı için küçültüldü (1/'+k+')');return{W,H,r}}}}
  return{W:px.length*16,H:16,r:px.map((s,i)=>({x:i*16,y:0,w:16,h:16}))}};
// Bir doku hücresinin UV aralığı: [u0,u1,vAlt,vÜst] (kenardan 0.25 piksel içeride)
GORSEL.uvOf=r=>{const e=.25,W=GORSEL.W,H=GORSEL.H;return[(r.x+e)/W,(r.x+r.w-e)/W,1-(r.y+r.h-e)/H,1-(r.y+e)/H]};
GORSEL.yukle=p=>new Promise(r=>{
  if(!p)return r(null);
  const i=new Image();let objectUrl=null;
  i.onload=()=>{if(objectUrl)URL.revokeObjectURL(objectUrl);r(i)};
  i.onerror=()=>{if(objectUrl)URL.revokeObjectURL(objectUrl);r(null)};
  // file:// sayfalarında yerel PNG dosyaları WebGL/canvas güvenlik sınırlarına takılabilir.
  // Editörün her kayıtta güncellediği paketi aynı-origin Blob URL'ye çevirerek yükle.
  // HTTP(S) açılışında gerçek PNG/JPG dosyası doğrudan kaynaktan yüklenir.
  const rel=String(p).replace(/^\/+/, '');
  const packed=location.protocol==='file:'&&window.BJ_GORSEL_DATA&&window.BJ_GORSEL_DATA[rel];
  if(packed){
    try{const comma=packed.indexOf(','),mime=packed.slice(5,comma).split(';')[0],raw=atob(packed.slice(comma+1)),bytes=new Uint8Array(raw.length);
      for(let n=0;n<raw.length;n++)bytes[n]=raw.charCodeAt(n);
      objectUrl=URL.createObjectURL(new Blob([bytes],{type:mime||'application/octet-stream'}));i.src=objectUrl;
    }catch(e){console.warn('Paketli görsel açılamadı:',rel,e);r(null)}
  }else i.src='gorseller/'+rel.split('/').map(encodeURIComponent).join('/')+'?v='+GORSEL.t;
});
GORSEL.init=async()=>{let cfg={};
  try{
    if(location.protocol==='file:'){
      // Tarayıcı file:// sayfasından fetch(JSON) çağrısını CORS nedeniyle engeller.
      // Bu nedenle editörün gorseller.json ile birlikte güncellediği JS veri kopyası kullanılır.
      if(!window.BJ_GORSEL_CFG)throw Error('gorseller.local.js bulunamadı veya okunamadı.');
      cfg=window.BJ_GORSEL_CFG;
    }else{
      const r=await fetch('gorseller/gorseller.json?v='+GORSEL.t,{cache:'no-store'});
      if(!r.ok)throw Error('gorseller.json HTTP '+r.status);
      cfg=await r.json();
    }
  }catch(e){GORSEL.hata='Görsel ayarları okunamadı. '+e.message;}
  GORSEL.cfg=cfg;TS=cfg.doku_boyutu||16;
  const paths=new Set(Object.values(cfg.dokular||{}).map(gp));
  for(const g of['esyalar','moblar','arayuz','efektler','oyuncu'])for(const v of Object.values(cfg[g]||{}))paths.add(gp(v));
  for(const d of Object.values(cfg.canlilar||{}))for(const k of Object.values(d.gorunum||{}))if(k)paths.add(gp((cfg.moblar||{})[k])||k);
  for(const e of (cfg.oyuncu||{}).etkiler||[])if(e.gorsel)paths.add(gp(e.gorsel));
  await Promise.all([...paths].filter(Boolean).map(async p=>{GORSEL.img[p]=await GORSEL.yukle(p)}));
  const miss=[...paths].filter(p=>p&&!GORSEL.img[p]);if(miss.length)console.warn('Eksik görsel dosyaları:',miss);
  const names=Object.keys(cfg.dokular||{});TILES=names.length+1;
  // Her doku kendi piksel boyutunda atlasa yerleşir: gorseller.json'da "piksel" (>16) yazan dokular o çözünürlükte, diğerleri (16x16 ve altı) eskisi gibi 16'lık hücrede.
  const px=[TS].concat(names.map(n=>GORSEL.dokuPx(cfg.dokular[n],TS))),L=GORSEL.yerlestir(px,GORSEL.maxTex());
  GORSEL.tile=L.r;GORSEL.W=L.W;GORSEL.H=L.H;GORSEL.UV=L.r.map(GORSEL.uvOf);
  GORSEL.tileImage[0]=GORSEL.eksik(16,16);
  const c=document.createElement('canvas');c.width=L.W;c.height=L.H;const g=c.getContext('2d');g.imageSmoothingEnabled=false;
  g.drawImage(GORSEL.eksik(L.r[0].w,L.r[0].h),L.r[0].x,L.r[0].y);
  names.forEach((n,i)=>{const r=L.r[i+1];GORSEL.tileIdx[n]=i+1;const im=GORSEL.img[gp(cfg.dokular[n])];GORSEL.tileImage[i+1]=im||GORSEL.eksik(r.w,r.h);g.drawImage(GORSEL.tileImage[i+1],0,0,GORSEL.tileImage[i+1].width,GORSEL.tileImage[i+1].height,r.x,r.y,r.w,r.h)});
  GORSEL.atlasCanvas=c;
  const ix=n=>n==null?null:(GORSEL.tileIdx[n]??0);
  // Gerçek yarı saydamlık yalnızca yarı_seffaf / yarıSaydam / seffaflik ayarlarıyla açılır.
  // "seffaf" tek başına PNG alfa kesimini ifade eder; blend açılmaz, derinlik yazımı korunur.
  // Blok dokuları WebGL'e ayrı ayrı aktarılır; atlas yalnızca eski 2D ikon çizimleri içindir.
  for(const id in cfg.bloklar||{}){const b=cfg.bloklar[id],yan=ix(b.yan),a=[yan??0,ix(b.ust)??yan??0,ix(b.alt)??yan??0];if(b.on!=null)a.push(ix(b.on));BLOCK_TILES[id]=a;BLOCK_SEMI[id]=!!(b.yari_seffaf||b.yariSaydam||b.seffaflik===true)}};
// eşya ikonu (16x16 ya da kendi boyutu); dosya yoksa eksik doku
GORSEL.sprite=id=>{if(GORSEL.cache['s'+id])return GORSEL.cache['s'+id];const im=GORSEL.img[gp((GORSEL.cfg.esyalar||{})[id])];
  let c;if(im){c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0)}else c=GORSEL.eksik(16,16);
  return GORSEL.cache['s'+id]=c};
// grup/anahtar ile görsel (mob, efekt, arayüz, oyuncu)
GORSEL.canvas=(grp,key,size)=>{const k=grp+'.'+key;if(GORSEL.cache[k])return GORSEL.cache[k];const im=GORSEL.img[gp(((GORSEL.cfg[grp])||{})[key])];
  let c;if(im){c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0)}else c=GORSEL.eksik(size,size);
  return GORSEL.cache[k]=c};
function makeAtlas(){return GORSEL.atlasCanvas}
const SCRIPTS=['js/esya.js','js/world.js','js/mobs.js','js/net.js','js/icons.js','js/mobview.js','js/audio.js','js/worldsave.js','js/main.js','js/ui.js'];
(async()=>{if(window.BELEJCRAFT_UPDATE_READY)await window.BELEJCRAFT_UPDATE_READY;await GORSEL.init();
  if(GORSEL.hata){const d=document.createElement('div');d.style.cssText='position:fixed;left:0;right:0;top:0;z-index:99999;background:#a00;color:#fff;padding:12px;font:14px monospace;text-align:center;white-space:pre-wrap';d.textContent='⚠ '+GORSEL.hata;document.body.appendChild(d);return}
  for(const s of SCRIPTS)await new Promise(res=>{const e=document.createElement('script');e.src=s;e.onload=res;e.onerror=()=>{console.error('Yüklenemedi: '+s);res()};document.body.appendChild(e)})})();
