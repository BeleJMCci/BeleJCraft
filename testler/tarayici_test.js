// Tarayıcıda (headless Chromium) tek oyunculu oyun testi:  NODE_PATH=<playwright> node testler/tarayici_test.js
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert');
const root=path.join(__dirname,'..'),MIME={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png','.css':'text/css'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(fs.existsSync(f)&&fs.statSync(f).isDirectory()?path.join(f,'index.html'):f,(e,d)=>{if(e){r.statusCode=404;r.end();return}r.setHeader('Content-Type',MIME[path.extname(f)]||'application/octet-stream');r.end(d)})});
let n=0,bad=0;const t=async(ad,f)=>{try{await f();n++;console.log('  ✓ '+ad)}catch(e){bad++;console.log('  ✗ '+ad+'\n    '+e.message.split('\n')[0])}};
(async()=>{
  await new Promise(r=>srv.listen(0,r));const url='http://127.0.0.1:'+srv.address().port+'/index.html';
  const exe=process.env.CHROME||require('child_process').execSync("ls /opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell").toString().trim().split('\n')[0];
  const br=await chromium.launch({executablePath:exe,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox']});
  const pg=await br.newPage({viewport:{width:900,height:600}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await pg.goto(url);await pg.waitForFunction(()=>typeof meshes!=='undefined'&&typeof EsyaLib!=='undefined'&&meshes.size>0,null,{timeout:60000});
  const E=(f,...a)=>pg.evaluate(f,...a);
  console.log('Oyun yüklendi, hata yok:',errs.length===0?'evet':errs.join(' | '));
  await E(()=>{creative=false;state='play'; // sahne hazırlığı: yüzey bul, oyuncuyu koy
    P.x=Math.floor(P.x)+.5;P.z=Math.floor(P.z)+.5;P.yaw=0;P.pitch=0;window.__bx=Math.floor(P.x);window.__bz=Math.floor(P.z)-2;window.__by=Math.floor(P.y+1.62);
    for(let y=__by-3;y<=__by+3;y++)for(let x=__bx-2;x<=__bx+2;x++)for(let z=__bz-2;z<=__bz+3;z++)world.set(x,y,z,0);
    for(let x=__bx-2;x<=__bx+2;x++)for(let z=__bz-2;z<=__bz+3;z++)world.set(x,__by-2,z,3); // taş zemin
    slots.fill(null)});
  const set=(id,n,d)=>E(([id,n,d])=>{slots.fill(null);slots[0]=d?{id,n,d}:{id,n};sel=0;drawHot()},[id,n,d]);
  console.log('Sıvı (tek oyunculu, gerçek oyun kodu)');
  await t('boş kova suya bakınca suyu alır, blok kalkar, kova Su Kovası olur',async()=>{
    await set(162,1);await E(()=>{world.set(__bx,__by,__bz,18);doUse()});
    const r=await E(()=>({b:world.get(__bx,__by,__bz),s:slots[0]}));assert.strictEqual(r.b,0);assert.strictEqual(r.s.id,163)});
  await t('boş kova lavı alır',async()=>{await set(162,1);const r=await E(()=>{world.set(__bx,__by,__bz,25);doUse();return{b:world.get(__bx,__by,__bz),s:slots[0]}});assert.strictEqual(r.b,0);assert.strictEqual(r.s.id,164)});
  await t('3 boş kovadan yalnızca biri dönüşür',async()=>{await set(162,3);const r=await E(()=>{world.set(__bx,__by,__bz,18);doUse();return slots.filter(Boolean).map(s=>[s.id,s.n])});
    assert.deepStrictEqual(r.sort(),[[162,2],[163,1]])});
  await t('izin verilmeyen sıvı: yalnız-su kabı lavı alamaz, lav yerinde kalır',async()=>{
    await E(()=>{GORSEL.cfg.esyalar[200]={ad:'Su Kabı',dosya:'esyalar/bos_kova.png',tur:'serbest',dayaniklilik:0,yigin:1,sivi_alir:true,sivilari_alabilir:['18'],sivi_eslesme:{18:'163'}};NAMES[200]='Su Kabı'});
    await set(200,1);const r=await E(()=>{world.set(__bx,__by,__bz,25);doUse();return{b:world.get(__bx,__by,__bz),id:slots[0].id}});assert.strictEqual(r.b,25);assert.strictEqual(r.id,200)});
  await t('envanter doluyken çoklu kovada iptal: sıvı kaybolmaz',async()=>{
    const r=await E(()=>{slots.fill({id:3,n:64});slots[0]={id:162,n:2};sel=0;world.set(__bx,__by,__bz,18);doUse();return{b:world.get(__bx,__by,__bz),s:slots[0]}});assert.strictEqual(r.b,18);assert.strictEqual(r.s.n,2)});
  await t('dolu kova sıvıyı bırakır, boş kaba döner (hedef: taşın üstü)',async()=>{
    await set(163,1);const r=await E(()=>{world.set(__bx,__by,__bz,0);world.set(__bx,__by-1,__bz,3);target={hit:[__bx,__by-1,__bz],prev:[__bx,__by,__bz]};doUse();return{b:world.get(__bx,__by,__bz),s:slots[0]}});
    assert.strictEqual(r.b,18);assert.strictEqual(r.s.id,162)});
  await t('lav kovası lavı bırakır',async()=>{await set(164,1);const r=await E(()=>{world.set(__bx,__by,__bz,0);target={hit:[__bx,__by-1,__bz],prev:[__bx,__by,__bz]};doUse();return world.get(__bx,__by,__bz)});assert.strictEqual(r,25)});
  console.log('Dayanıklılık (tek oyunculu)');
  const tool=(id,max,d)=>E(([id,max,d])=>{GORSEL.cfg.esyalar[id]={ad:'T'+id,dosya:'esyalar/demir_kazma.png',tur:'kazma',dayaniklilik:max,seviye:3,hasar:0};NAMES[id]='T'+id;slots.fill(null);slots[0]={id,n:1,d:d||0};sel=0;drawHot()},[id,max,d]);
  const mine=()=>E(()=>{world.set(__bx,__by-1,__bz,3);harvest(__bx,__by-1,__bz,3);return slots[0]});
  await t('dayanıklılık 1: ilk blok kırışta kırılır, el boşalır',async()=>{await tool(201,1);const s=await mine();assert.strictEqual(s,null)});
  await t('dayanıklılık 100: 99 kırışta hâlâ var (d=99), 100.de kırılır',async()=>{await tool(202,100);let s;for(let i=0;i<99;i++)s=await mine();assert(s&&s.d===99,JSON.stringify(s));assert.strictEqual(await mine(),null)});
  await t('dayanıklılık 0: 200 kırışta aşınmaz',async()=>{await tool(203,0);let s;for(let i=0;i<200;i++)s=await mine();assert(s&&!s.d)});
  await t('başarısız/yarım kırma aşınma yapmaz (harvest çağrılmadan)',async()=>{await tool(204,10);const s=await E(()=>{brk.p=.2;return slots[0]});assert(!s.d)});
  await t('çakmak yalnızca kullanımda aşınır',async()=>{await E(()=>{slots.fill(null);slots[0]={id:160,n:1};sel=0;world.set(__bx,__by-1,__bz,3);harvest(__bx,__by-1,__bz,3)});assert(!(await E(()=>slots[0].d)))});
  await t('kılıç türü blok kırma ve hasar: noBreak/weaponDmg',async()=>{const r=await E(()=>{slots.fill(null);slots[0]={id:134,n:1};sel=0;return[noBreak(),weaponDmg(134),weaponDmg(0),weaponDmg(112)]});assert.deepStrictEqual(r,[true,8,1,2])});
  await t('özel hasar düzenleyici değerinden (15) ve 0 => yumruk',async()=>{const r=await E(()=>{GORSEL.cfg.esyalar[205]={ad:'Ö',tur:'kılıç',hasar:15,dayaniklilik:0};GORSEL.cfg.esyalar[206]={ad:'Z',tur:'kılıç',hasar:0};return[weaponDmg(205),weaponDmg(206)]});assert.deepStrictEqual(r,[15,1])});
  console.log('Arayüz');
  await t('dayanıklılık çubuğu: yeşil/sarı/kırmızı, kırılmazda yok, tooltip sayısal',async()=>{
    const r=await E(()=>{const out={};for(const[k,d]of[['g',0],['y',140],['r',240]]){const dv=document.createElement('div');fill(dv,{id:112,n:1,d});out[k]=[dv.querySelector('.dur i')?.style.background,dv.title]}
      const dv=document.createElement('div');fill(dv,{id:100,n:1});out.n=dv.querySelector('.dur');const d2=document.createElement('div');fill(d2,{id:172,n:1});return out});
    assert(/62|3ec43e/i.test(r.g[0])||r.g[0].includes('rgb(62'),r.g[0]);assert(r.y[0].includes('rgb(240')||/f0c020/i.test(r.y[0]),r.y[0]);assert(r.r[0].includes('rgb(224')||/e03030/i.test(r.r[0]),r.r[0]);
    assert.strictEqual(r.n,null);assert(/\(250\/250\)/.test(r.g[1])&&/\(110\/250\)/.test(r.y[1])&&/\(10\/250\)/.test(r.r[1]),JSON.stringify([r.g[1],r.y[1],r.r[1]]))});
  await t('dayanıklı eşya yığınlanmaz; kova yığınlanır (16), dolu kova 1',async()=>{const r=await E(()=>[maxStack(112),maxStack(162),maxStack(163),maxStack(100)]);assert.deepStrictEqual(r,[1,16,1,64])});
  await t('ikonlar yüklü (kova görselleri eksik doku değil)',async()=>{const r=await E(()=>[162,163,164].map(i=>{const c=getIcon(i),px=c.getContext('2d').getImageData(16,16,1,1).data;return px[3]}));assert(r.every(a=>a>0),JSON.stringify(r))});
  await t('isim/ID: yeni eşyalar listede ve adlarıyla (NAMES)',async()=>{assert.deepStrictEqual(await E(()=>[NAMES[162],NAMES[163],NAMES[164],ALL.includes(162)]),['Boş Kova','Su Kovası','Lav Kovası',true])});
  console.log('Hata günlüğü:',errs.length?errs.join(' | '):'temiz');if(errs.length)bad++;
  console.log(`\n${n} test geçti${bad?`, ${bad} sorun`:''}`);await br.close();srv.close();process.exit(bad?1:0);
})().catch(e=>{console.log('Test hatası:',e.message);process.exit(1)});
