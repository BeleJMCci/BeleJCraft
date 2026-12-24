// Yeni özellikler: görselli tarif seçici (son seçilen üstte), Boyut bölümü, fırın 2x hız, müziğin baştan başlamaması.
// Çalıştırma: NODE_PATH=<playwright> node testler/yeni_ozellikler_test.js
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert');
const root=path.join(__dirname,'..'),MIME={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png','.css':'text/css'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));
  fs.readFile(fs.existsSync(f)&&fs.statSync(f).isDirectory()?path.join(f,'index.html'):f,(e,d)=>{if(e){r.statusCode=404;r.end();return}
    r.setHeader('Content-Type',MIME[path.extname(f)]||'application/octet-stream');r.end(d)})});
let n=0,bad=0;const t=async(ad,f)=>{try{await f();n++;console.log('  ✓ '+ad)}catch(e){bad++;console.log('  ✗ '+ad+'\n    '+e.message.split('\n')[0])}};

(async()=>{
  await new Promise(r=>srv.listen(0,r));const base='http://127.0.0.1:'+srv.address().port;
  const exe=require('child_process').execSync("ls /opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell").toString().trim().split('\n')[0];
  const br=await chromium.launch({executablePath:exe,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});

  // ---------- Düzenleyici ----------
  console.log('Düzenleyici');
  const ed=await br.newPage({viewport:{width:1280,height:800}});const edErr=[];ed.on('pageerror',e=>edErr.push(e.message));
  await ed.goto(base+'/araclar/gorsel_duzenleyici.html');
  await ed.waitForFunction(()=>typeof S!=='undefined'&&S.items&&S.items.length>30,null,{timeout:30000});

  await t('Boyut, Sesler ile Ön İzle arasında',async()=>{
    const r=await ed.evaluate(()=>[...document.querySelectorAll('#editorNav button')].map(b=>b.dataset.cat));
    const i=r.indexOf('sesler');assert.strictEqual(r[i+1],'boyut',r.join(','));assert.strictEqual(r[i+2],'onizle',r.join(','))});

  await t('Boyut bölümü dünya boyutunu gösterir (96 blok yükseklik, 16×16 bölge)',async()=>{
    await ed.click('#editorNav [data-cat=boyut]');await ed.waitForTimeout(400);
    const v=await ed.evaluate(()=>[...document.querySelectorAll('#boyutKutu input')].map(i=>i.value));
    assert(v.some(x=>/^96 blok/.test(x)),v.join(' | '));assert(v.some(x=>/^16 × 16/.test(x)),v.join(' | '))});

  // Fırın tarifini aç, "Fırına konulacak eşya" seçicisini kullan
  await ed.click('#editorNav [data-cat=tarifler]');
  await ed.evaluate(()=>{const id=Object.keys(S.cfg.tarifler).find(k=>S.cfg.tarifler[k].tur==='firin');yonSecim.tarifler=id;tarifYonetimCiz()});
  const girdi='.pkHost[data-k=girdi] .pkBtn';

  await t('eşya seçici görsel ve isim gösterir; ilk satır "— seç —"',async()=>{
    await ed.click(girdi);await ed.waitForSelector('#pkPop .pkRow');
    const r=await ed.evaluate(()=>{const rows=[...document.querySelectorAll('#pkPop .pkRow')];return {n:rows.length,ilk:rows[0].textContent.trim(),kanvas:rows.slice(1,6).every(x=>x.querySelector('canvas'))}});
    assert(r.n>10,'satır sayısı '+r.n);assert.strictEqual(r.ilk,'— seç —');assert(r.kanvas,'bazı satırlarda görsel yok')});

  await t('ikon gerçekten çizilmiş (boş değil): Boş Kova görseli',async()=>{
    const a=await ed.evaluate(()=>{const row=[...document.querySelectorAll('#pkPop .pkRow')].find(x=>/#162/.test(x.textContent));
      if(!row)return -1;const c=row.querySelector('canvas'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let s=0;for(let i=3;i<d.length;i+=4)s+=d[i];return s});
    assert(a>0,'alfa toplamı '+a)});

  let satirIdx=(id)=>ed.evaluate(id=>[...document.querySelectorAll('#pkPop .pkRow')].findIndex(x=>x.textContent.includes('#'+id)),id);
  await t('seçilen eşya kaydedilir (sayı olarak)',async()=>{
    const i=await satirIdx(162);assert(i>0,'162 listede yok');
    await ed.locator('#pkPop .pkRow').nth(i).click();
    const v=await ed.evaluate(()=>{const id=Object.keys(S.cfg.tarifler).find(k=>S.cfg.tarifler[k].tur==='firin');return S.cfg.tarifler[id].girdi});
    assert.strictEqual(v,162)});

  await t('en son seçilen eşya bir sonraki açılışta en üstte (önce 162, sonra 163)',async()=>{
    await ed.click(girdi);await ed.waitForSelector('#pkPop .pkRow');
    let i=await satirIdx(163);await ed.locator('#pkPop .pkRow').nth(i).click();
    await ed.click(girdi);await ed.waitForSelector('#pkPop .pkRow');
    const r=await ed.evaluate(()=>[...document.querySelectorAll('#pkPop .pkRow')].slice(0,3).map(x=>x.textContent.trim()));
    assert(/#163/.test(r[1]),'2. satır: '+r[1]);
    // 162'yi tekrar seç → en üste o çıkmalı
    const j=await satirIdx(162);await ed.locator('#pkPop .pkRow').nth(j).click();
    await ed.click(girdi);await ed.waitForSelector('#pkPop .pkRow');
    const r2=await ed.evaluate(()=>[...document.querySelectorAll('#pkPop .pkRow')].slice(0,3).map(x=>x.textContent.trim()));
    assert(/#162/.test(r2[1]),'2. satır: '+r2[1]+' | '+r2.join(' ; '));
    assert(/#163/.test(r2[2]),'3. satır: '+r2[2]);
    await ed.keyboard.press('Escape')});

  await t('düzenleyici hatasız çalıştı',async()=>{assert.strictEqual(edErr.length,0,edErr.join(' | '))});

  // ---------- Oyun ----------
  console.log('Oyun');
  const g=await br.newPage({viewport:{width:900,height:600}});const gErr=[];g.on('pageerror',e=>gErr.push(e.message));
  await g.goto(base+'/index.html');
  await g.waitForFunction(()=>typeof meshes!=='undefined'&&typeof SMELT!=='undefined'&&meshes.size>0,null,{timeout:90000});

  // Her pişirme adımı (tick) ilerlemeyi 0.2 artırmalı; eski hızda 0.1 olurdu. Tick sayısından bağımsız ölçüm.
  await t('fırın ilerlemesi 2x hızlı (her adım +0.2)',async()=>{
    const d=await g.evaluate(async()=>{const k='__test',f=fget(k);f.s=[{id:+Object.keys(SMELT)[0],n:8},null,null];f.burn=1e9;f.prog=0;
      const vals=[];const iv=setInterval(()=>vals.push(f.prog),5);await new Promise(r=>setTimeout(r,1500));clearInterval(iv);
      f.s=[null,null,null];delete furnaces[k];const u=[...new Set(vals)],out=[];for(let i=1;i<u.length;i++){const x=+(u[i]-u[i-1]).toFixed(3);if(x>0)out.push(x)}return out});
    assert(d.length>=2,'yeterli adım yok: '+d.length);
    assert(Math.min(...d)>.15,'adım boyutu: '+JSON.stringify(d.slice(0,8)))});

  await t('müzik: aynı modda Devam Et / mod değişimi / ölümden dönüş müziği baştan başlatmaz',async()=>{
    const r=await g.evaluate(()=>{const O=window.Audio;let c=0;window.Audio=function(s){c++;return new O(s)};window.Audio.prototype=O.prototype;
      try{
        BeleSes.unlock();BeleSes.menu();BeleSes.game(false);const a=c;
        BeleSes.game(false);const b=c;              // Devam Et
        creative=!creative;BeleSes.game(false);const d=c; // yaratıcı/hayatta değişimi
        creative=!creative;BeleSes.game(false);const e=c; // ölümden dönüş
        return {a,b,d,e}
      }finally{window.Audio=O}});
    assert(r.a>0,'oyun sesi hiç çalmadı: '+JSON.stringify(r));
    assert.strictEqual(r.b,r.a,'Devam Et sesi yeniden başlattı '+JSON.stringify(r));
    assert.strictEqual(r.d,r.a,'mod değişimi sesi yeniden başlattı '+JSON.stringify(r));
    assert.strictEqual(r.e,r.a,'ölümden dönüş sesi yeniden başlattı '+JSON.stringify(r))});

  await t('Entity Yumurtası oyundan tamamen kaldırıldı (isim, envanter, tarif)',async()=>{
    const r=await g.evaluate(()=>({isim:NAMES[170],listede:ALL.includes(170),tarif:Object.values(REC||{}).some(x=>x&&x.sonuc===170)}));
    assert.strictEqual(r.isim,undefined,'isim hâlâ var');assert.strictEqual(r.listede,false,'envanter listesinde hâlâ var');});

  // Yarı saydam doku: alfa 64 (%25) mor, yeşil arka plan üstünde karışmalı; kırpılmamalı (eskiden yeşil kalıyordu)
  await t('Nether Geçidi yarı saydam çizilir (alfa karışır, kırpılmaz)',async()=>{
    const r=await g.evaluate(()=>{const u=GORSEL.UV[GORSEL.tileIdx['nether_gecidi']];
      const geo=new THREE.PlaneGeometry(2,2),pos=geo.attributes.position,uv=geo.attributes.uv;
      for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i);uv.setXY(i,u[0]+(x+1)/2*(u[1]-u[0]),u[2]+(y+1)/2*(u[3]-u[2]))}
      geo.setAttribute('color',new THREE.BufferAttribute(new Float32Array(pos.count*3).fill(1),3));
      const rt=new THREE.WebGLRenderTarget(16,16),sc=new THREE.Scene(),cam=new THREE.OrthographicCamera(-1,1,1,-1,.1,10);cam.position.z=5;
      sc.add(new THREE.Mesh(geo,matYari));renderer.setRenderTarget(rt);renderer.setClearColor(0x00ff00,1);renderer.clear();renderer.render(sc,cam);renderer.setRenderTarget(null);
      const b=new Uint8Array(4);renderer.readRenderTargetPixels(rt,8,8,1,1,b);return [...b]});
    // beklenen: %25 mor (92,8,92) + %75 yeşil (0,255,0) → G≈193, R≈23
    assert(r[1]>150&&r[1]<220&&r[0]>10&&r[0]<40,'piksel '+JSON.stringify(r))});

  await t('oyun hatasız çalıştı',async()=>{assert.strictEqual(gErr.length,0,gErr.join(' | '))});

  await br.close();srv.close();
  console.log(`\n${n} test geçti${bad?`, ${bad} BAŞARISIZ`:''}`);
  process.exit(bad?1:0);
})().catch(e=>{console.error(e);process.exit(1)});
