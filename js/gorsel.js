// BeleJCraft görsel yükleyici: gorseller/gorseller.json ve içindeki PNG dosyalarını okur,
// blok atlasını bunlardan kurar, sonra oyunun diğer dosyalarını sırayla yükler.
// Dokusu/dosyası olmayan her şey mor-siyah "eksik doku" olarak görünür.
let TS=16,TILES=1;
const GORSEL={cfg:{},img:{},tileIdx:{},cache:{},hata:null,t:'v1',atlasCanvas:null};
// Yarı saydam blok kümesi: dokusunda 0<alfa<255 piksel olan bloklar (ör. Nether Geçidi). Dünya çizimi bunları alfa karıştırarak çizer.
const BLOCK_SEMI={};
const BLOCK_TILES=new Proxy({},{get:(o,k)=>(k in o)?o[k]:(typeof k=='string'&&/^\d+$/.test(k)?[0,0,0]:undefined)});
const gp=v=>!v?null:typeof v=='string'?v:v.dosya;
GORSEL.eksik=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),a=Math.max(1,w>>1),b=Math.max(1,h>>1);
  g.fillStyle='#000';g.fillRect(0,0,w,h);g.fillStyle='#f0f';g.fillRect(a,0,w-a,b);g.fillRect(0,b,a,h-b);return c};
// Görsellerin tek kaynağı gorseller/gorseller.json ve bu dosyanın işaret ettiği gerçek PNG dosyalarıdır.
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
GORSEL.yukle=p=>new Promise(r=>{if(!p)return r(null);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);
  i.src='gorseller/'+p+(location.protocol==='file:'?'':'?t='+GORSEL.t)});
// file:// modunda fetch() çoğu tarayıcıda CORS nedeniyle engellendiği için
// aynı yerel JSON dosyasını XMLHttpRequest ile okumayı dener. HTTP/WebView sunucusunda fetch kullanılır.
GORSEL.jsonOku=()=>new Promise((resolve,reject)=>{
  const url='gorseller/gorseller.json'+(location.protocol==='file:'?'':'?t='+GORSEL.t);
  if(location.protocol==='file:'){
    const x=new XMLHttpRequest();x.open('GET',url,true);x.onload=()=>{try{if(x.status!==0&&x.status!==200)throw Error('gorseller.json HTTP '+x.status);resolve(JSON.parse(x.responseText))}catch(e){reject(e)}};x.onerror=()=>reject(Error('Yerel gorseller.json okunamadı; WebView dosya erişim iznini kontrol edin.'));x.send();
  }else fetch(url,{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('gorseller.json HTTP '+r.status);return r.json()}).then(resolve,reject);
});
GORSEL.init=async()=>{let cfg={};
  try{cfg=await GORSEL.jsonOku()}
  catch(e){GORSEL.hata="Görseller okunamadı: "+e.message+". index.html yerel açılışında tarayıcı dosya erişimini engelliyorsa baslat.bat ile sunucu modunu kullanın. Görseller yalnızca gorseller.json içindeki gerçek dosya yollarından yüklenir; Base64 yedeği kullanılmaz."}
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
  const c=document.createElement('canvas');c.width=L.W;c.height=L.H;const g=c.getContext('2d');g.imageSmoothingEnabled=false;
  g.drawImage(GORSEL.eksik(L.r[0].w,L.r[0].h),L.r[0].x,L.r[0].y);
  names.forEach((n,i)=>{const r=L.r[i+1];GORSEL.tileIdx[n]=i+1;const im=GORSEL.img[gp(cfg.dokular[n])];g.drawImage(im||GORSEL.eksik(r.w,r.h),0,0,im?im.width:r.w,im?im.height:r.h,r.x,r.y,r.w,r.h)});
  GORSEL.atlasCanvas=c;
  const ix=n=>n==null?null:(GORSEL.tileIdx[n]??0);
  // Doku başına: yarı saydam piksel var mı? (tek seferlik tarama)
  const cx2=c.getContext('2d',{willReadFrequently:true}),semiTile=new Set();
  names.forEach((n,i)=>{const r=L.r[i+1],d=cx2.getImageData(r.x,r.y,r.w,r.h).data;for(let k=3;k<d.length;k+=4){const al=d[k];if(al>0&&al<255){semiTile.add(i+1);break}}});
  for(const id in cfg.bloklar||{}){const b=cfg.bloklar[id],yan=ix(b.yan),a=[yan??0,ix(b.ust)??yan??0,ix(b.alt)??yan??0];if(b.on!=null)a.push(ix(b.on));BLOCK_TILES[id]=a;BLOCK_SEMI[id]=a.some(t=>semiTile.has(t))}};
// eşya ikonu (16x16 ya da kendi boyutu); dosya yoksa eksik doku
GORSEL.sprite=id=>{if(GORSEL.cache['s'+id])return GORSEL.cache['s'+id];const im=GORSEL.img[gp((GORSEL.cfg.esyalar||{})[id])];
  let c;if(im){c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0)}else c=GORSEL.eksik(16,16);
  return GORSEL.cache['s'+id]=c};
// grup/anahtar ile görsel (mob, efekt, arayüz, oyuncu)
GORSEL.canvas=(grp,key,size)=>{const k=grp+'.'+key;if(GORSEL.cache[k])return GORSEL.cache[k];const im=GORSEL.img[gp(((GORSEL.cfg[grp])||{})[key])];
  let c;if(im){c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0)}else c=GORSEL.eksik(size,size);
  return GORSEL.cache[k]=c};
function makeAtlas(){return GORSEL.atlasCanvas}
const SCRIPTS=['js/esya.js','js/world.js','js/mobs.js','js/net.js','js/icons.js','js/mobview.js','js/audio.js','js/main.js','js/ui.js'];
(async()=>{if(window.BELEJCRAFT_UPDATE_READY)await window.BELEJCRAFT_UPDATE_READY;await GORSEL.init();
  if(GORSEL.hata){const d=document.createElement('div');d.style.cssText='position:fixed;left:0;right:0;top:0;z-index:99999;background:#a00;color:#fff;padding:8px;font:14px monospace;text-align:center';d.textContent='⚠ '+GORSEL.hata;document.body.appendChild(d)}
  for(const s of SCRIPTS)await new Promise(res=>{const e=document.createElement('script');e.src=s;e.onload=res;e.onerror=()=>{console.error('Yüklenemedi: '+s);res()};document.body.appendChild(e)})})();
