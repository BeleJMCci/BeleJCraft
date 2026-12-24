// Blok ışığı testi (isik: 0–15):  NODE_PATH=<playwright> node testler/isik_test.js
// 1) world.js ışık haritası (sunucuyla aynı vm bağlamı)  2) gerçek oyunda varsayılanlar, ayar ve komşu chunk yenileme
const vm=require('vm'),fs=require('fs'),path=require('path'),http=require('http'),assert=require('assert');
const root=path.join(__dirname,'..');let n=0,bad=0;
const t=async(ad,f)=>{try{await f();n++;console.log('  ✓ '+ad)}catch(e){bad++;console.log('  ✗ '+ad+'\n    '+e.message.split('\n')[0])}};
function isikOlc(bloklar,id){return JSON.parse(JSON.stringify(isikOlc0(bloklar,id)))}
function isikOlc0(bloklar,id){const ctx=vm.createContext({Math,console,THREE:{},TILES:1,GORSEL:{cfg:{bloklar}}});
  vm.runInContext(fs.readFileSync(path.join(root,'js/world.js'),'utf8'),ctx);
  return vm.runInContext(`(()=>{setSeed(7);const w=new World();let bx=0,bz=0;outer:for(let x=-300;x<300;x+=8)for(let z=-300;z<300;z+=8){if(height(x,z)>=50){bx=x;bz=z;break outer}}
    const cx=bx>>4,cz=bz>>4,ox=cx*16,oz=cz*16;
    for(let x=ox+3;x<=ox+12;x++)for(let y=5;y<=14;y++)for(let z=oz+3;z<=oz+12;z++)w.set(x,y,z,0);
    w.set(ox+4,10,oz+8,${id});const L=buildLight(w,cx,cz),S=18,idx=(x,y,z)=>((x+1)*96+y)*S+(z+1);
    return[0,1,2,5,8].map(d=>L[idx(4+d,10,8)])})()`,ctx).slice()}
(async()=>{
  console.log('Işık haritası (world.js)');
  await t('varsayılanlar korunur: lav 15, meşale/ateş 14 (JSON’da isik yazmasa bile)',async()=>{
    assert.deepStrictEqual([...isikOlc({},25)],[15,14,13,10,7]);assert.deepStrictEqual(isikOlc({},27),[14,13,12,9,6]);assert.strictEqual(isikOlc({},26)[0],14)});
  await t('ayarsız blok ışık vermez',async()=>assert.deepStrictEqual(isikOlc({30:{ad:'x'}},30),[0,0,0,0,0]));
  await t('isik 10 → merkez 10, her blokta 1 azalır',async()=>assert.deepStrictEqual(isikOlc({30:{isik:10}},30),[10,9,8,5,2]));
  await t('isik 15 lavla aynı yayılır; 99 → 15’e, geçersiz → 0',async()=>{assert.deepStrictEqual(isikOlc({30:{isik:15}},30),[15,14,13,10,7]);assert.strictEqual(isikOlc({30:{isik:99}},30)[0],15);assert.strictEqual(isikOlc({30:{isik:'abc'}},30)[0],0)});
  await t('lavın isik değeri 0 yapılırsa lav ışık vermez (ayar eski sabitin önüne geçer)',async()=>assert.strictEqual(isikOlc({25:{isik:0}},25)[0],0));
  await t('gerçek gorseller.json: lav 15, ateş 14, meşale 14, diğer bloklar tanımsız/0',async()=>{
    const j=JSON.parse(fs.readFileSync(path.join(root,'gorseller/gorseller.json'),'utf8')).bloklar;
    assert.deepStrictEqual([j[25].isik,j[26].isik,j[27].isik],[15,14,14]);assert(Object.entries(j).every(([k,b])=>['25','26','27'].includes(k)||!b.isik))});

  console.log('Gerçek oyun (tarayıcı)');
  const {chromium}=require('playwright'),MIME={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png','.css':'text/css'};
  const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(fs.existsSync(f)&&fs.statSync(f).isDirectory()?path.join(f,'index.html'):f,(e,d)=>{if(e){r.statusCode=404;r.end();return}r.setHeader('Content-Type',MIME[path.extname(f)]||'application/octet-stream');r.end(d)})});
  await new Promise(r=>srv.listen(0,r));
  const exe=process.env.CHROME||require('child_process').execSync("ls /opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell").toString().trim().split('\n')[0];
  const br=await chromium.launch({executablePath:exe,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox']});
  const pg=await br.newPage({viewport:{width:900,height:600}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await pg.goto('http://127.0.0.1:'+srv.address().port+'/index.html');
  await pg.waitForFunction(()=>typeof meshes!=='undefined'&&typeof blockLight==='function'&&meshes.size>0,null,{timeout:60000});
  const E=(f,...a)=>pg.evaluate(f,...a);
  await t('oyunda blockLight: lav 15, meşale 14, çimen 0',async()=>assert.deepStrictEqual(await E(()=>[blockLight(25),blockLight(27),blockLight(1)]),[15,14,0]));
  await t('düzenleyicideki isik değeri oyuna yansır (blok 30 → 12; 40 → 99 yazılırsa 15)',async()=>{
    const r=await E(()=>{GORSEL.cfg.bloklar['30']={ad:'Parlak',yan:'tas',ust:'tas',alt:'tas',isik:12};GORSEL.cfg.bloklar['40']={ad:'Çok',yan:'tas',ust:'tas',alt:'tas',isik:99};_LV=null;return[blockLight(30),blockLight(40),blockLight(25)]});
    assert.deepStrictEqual(r,[12,15,15])});
  await t('ışıklı blok koyulunca/kaldırılınca komşu chunk da yenilenir; sıradan blok yenilemez',async()=>{
    const r=await E(()=>{const cx=Math.floor(P.x)>>4,cz=Math.floor(P.z)>>4,x=cx*16+3,z=cz*16+8,y=60,orig=loadChunk,calls=[];loadChunk=(a,b)=>{calls.push(a+','+b);return orig(a,b)};
      edit(x,y,z,30);const ışıklı=calls.slice();calls.length=0;edit(x,y,z,0);const kaldirma=calls.slice();calls.length=0;edit(x,y,z,3);const sade=calls.slice();loadChunk=orig;edit(x,y,z,0);return{cx,cz,ışıklı,kaldirma,sade}});
    assert(r.ışıklı.includes(`${r.cx},${r.cz}`)&&r.ışıklı.includes(`${r.cx-1},${r.cz}`),r.ışıklı.join(' '));
    assert(r.kaldirma.includes(`${r.cx-1},${r.cz}`),'ışık kaynağı kaldırılınca komşu chunk yenilenmedi: '+r.kaldirma.join(' '));
    assert(r.sade.includes(`${r.cx},${r.cz}`)&&!r.sade.includes(`${r.cx-1},${r.cz}`),r.sade.join(' '))});
  console.log('Hata günlüğü:',errs.length?errs.join(' | '):'temiz');if(errs.length)bad++;
  console.log(`\n${n} test geçti${bad?`, ${bad} sorun`:''}`);await br.close();srv.close();process.exit(bad?1:0);
})().catch(e=>{console.log('Test hatası:',e.message);process.exit(1)});
