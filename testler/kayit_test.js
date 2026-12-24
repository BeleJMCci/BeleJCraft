// Kaydet -> oyunu yeniden aç dönüşümü:  NODE_PATH=<playwright> node testler/kayit_test.js
// Düzenleyicinin ürettiği (cfgUret) gorseller.json, projenin geçici kopyasına yazılır; oyun o kopyadan açılıp değerler okunur.
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),os=require('os'),path=require('path'),assert=require('assert');
const src=path.join(__dirname,'..'),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'kayit-'));fs.cpSync(src,tmp,{recursive:true,filter:p=>!/testler/.test(p)});
const MIME={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png','.css':'text/css'};
const serve=root=>new Promise(r=>{const s=http.createServer((q,res)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){res.statusCode=404;res.end();return}res.setHeader('Content-Type',MIME[path.extname(f)]||'');res.end(d)})});s.listen(0,()=>r(s))});
(async()=>{
  const exe=require('child_process').execSync("ls /opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell").toString().trim().split('\n')[0];
  const br=await chromium.launch({executablePath:exe,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  const s1=await serve(src),pg=await br.newPage({viewport:{width:1200,height:800}});
  await pg.goto('http://127.0.0.1:'+s1.address().port+'/araclar/gorsel_duzenleyici.html');await pg.waitForFunction(()=>typeof S!=='undefined'&&S.items.length>30);
  await pg.click('#editorNav [data-cat=esyalar]');await pg.click('.kayitListe button[data-id="112"]');
  for(const[f,v]of[['dayaniklilik','777'],['hasar','9'],['seviye','4']]){await pg.fill(`[data-field=${f}]`,v);await pg.evaluate(f=>document.querySelector(`[data-field=${f}]`).dispatchEvent(new Event('change')),f)}
  await pg.fill('[data-field=ad]','Süper Kazma');await pg.evaluate(()=>document.querySelector('[data-field=ad]').dispatchEvent(new Event('change')));
  await pg.screenshot({path:'/tmp/editor_esya.png'});
  const cfg=await pg.evaluate(()=>cfgUret());assert.strictEqual(cfg.esyalar['112'].ad,'Süper Kazma');
  fs.writeFileSync(path.join(tmp,'gorseller','gorseller.json'),JSON.stringify(cfg,null,1));
  // gorseller.js paketini de yeniden üret (editörün kaydetme akışındaki gibi) — oyun HTTP'de json'u okur
  const s2=await serve(tmp),g=await br.newPage();await g.goto('http://127.0.0.1:'+s2.address().port+'/index.html');
  await g.waitForFunction(()=>typeof meshes!=='undefined'&&typeof EsyaLib!=='undefined'&&meshes.size>0,null,{timeout:60000});
  const r=await g.evaluate(()=>({ad:NAMES[112],dur:durMax(112),dmg:weaponDmg(112),lvl:EsyaLib.toolLevel(GORSEL.cfg,112),kova:EsyaLib.filledInfo(GORSEL.cfg,163)}));
  console.log(JSON.stringify(r));assert.deepStrictEqual([r.ad,r.dur,r.dmg,r.lvl],['Süper Kazma',777,9,4]);assert.deepStrictEqual(r.kova,{liquid:18,empty:162});
  console.log('✓ Kaydedilen eşya ayarları oyun yeniden açıldığında korunuyor (ad, dayanıklılık, hasar, seviye, sıvı eşleşmesi)');
  await br.close();s1.close();s2.close();fs.rmSync(tmp,{recursive:true,force:true});
})().catch(e=>{console.log('✗',e.message);process.exit(1)});
