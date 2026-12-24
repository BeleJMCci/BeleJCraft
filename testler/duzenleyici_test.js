// Düzenleyici (Eşyalar) arayüz testi:  NODE_PATH=<playwright> node testler/duzenleyici_test.js
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert');
const root=path.join(__dirname,'..'),MIME={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png','.css':'text/css'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.statusCode=404;r.end();return}r.setHeader('Content-Type',MIME[path.extname(f)]||'application/octet-stream');r.end(d)})});
let n=0,bad=0;const t=async(ad,f)=>{try{await f();n++;console.log('  ✓ '+ad)}catch(e){bad++;console.log('  ✗ '+ad+'\n    '+e.message.split('\n')[0])}};
(async()=>{
  await new Promise(r=>srv.listen(0,r));
  const exe=require('child_process').execSync("ls /opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell").toString().trim().split('\n')[0];
  const br=await chromium.launch({executablePath:exe,args:['--no-sandbox']});const pg=await br.newPage({viewport:{width:1200,height:800}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
  let dialogs=[];pg.on('dialog',async d=>{dialogs.push(d.message());await d.accept()});
  await pg.goto('http://127.0.0.1:'+srv.address().port+'/araclar/gorsel_duzenleyici.html');
  await pg.waitForFunction(()=>typeof S!=='undefined'&&S.items&&S.items.length>30,null,{timeout:30000});
  await pg.click('#editorNav [data-cat=esyalar]');
  await t('eşya listesi görsel + isimle gösteriliyor (35 eşya)',async()=>{const r=await pg.evaluate(()=>({b:document.querySelectorAll('.kayitListe button[data-id]').length,i:document.querySelectorAll('.kayitListe img').length}));assert.strictEqual(r.b,35);assert.strictEqual(r.i,35)});
  await t('Boş Kova: sıvı alır işaretli, Su+Lav satırları ve dönüşüm eşyaları görünür',async()=>{await pg.click('.kayitListe button[data-id="162"]');
    const r=await pg.evaluate(()=>({rows:document.querySelectorAll('.sivilar .satir').length,sel:[...document.querySelectorAll('[data-liqmap]')].map(s=>s.value),chk:[...document.querySelectorAll('[data-liq]')].map(c=>c.checked)}));assert.strictEqual(r.rows,2);assert.deepStrictEqual(r.sel,['163','164']);assert.deepStrictEqual(r.chk,[true,true])});
  await t('yeni eşya oluşturulur; sıvı alır açılınca satırlar çıkar; dönüşüm seçilmeden kaydedilemez',async()=>{
    await pg.click('#yeniKayit');await pg.waitForSelector('[data-field=sivi_alir]');
    await pg.check('[data-field=sivi_alir]');await pg.check('[data-liq="18"]');dialogs=[];
    await pg.click('#bKaydet');await pg.waitForTimeout(400);assert(dialogs.some(m=>/dönüşecek eşya seçilmemiş/.test(m)),dialogs.join('|'));
    const id=await pg.evaluate(()=>yonSecim.esyalar);await pg.selectOption('[data-liqmap="18"]','163');
    const ok=await pg.evaluate(()=>EsyaLib.validate(cfgUret()).length);assert.strictEqual(ok,0)});
  await t('yeni sıvı blok oluşturulunca eşya düzenleyicide listelenir',async()=>{
    await pg.evaluate(()=>{S.cfg.bloklar['40']={ad:'Asit',yan:'su',ust:'su',alt:'su',sivi:true}});
    await pg.click('#editorNav [data-cat=bloklar]');await pg.click('#editorNav [data-cat=esyalar]');
    const lab=await pg.evaluate(()=>[...document.querySelectorAll('.sivilar label')].map(l=>l.textContent.trim()));assert(lab.some(x=>/Asit/.test(x)),lab.join(','))});
  await t('Su Kovası silinince Boş Kova’daki Su eşleşmesi otomatik temizlenir',async()=>{
    await pg.evaluate(()=>{yonSecim.esyalar='163';yonetimCiz('esyalar')});dialogs=[];await pg.click('#kayitSil');await pg.waitForTimeout(300);
    assert(dialogs.some(m=>/Boş Kova/.test(m)),dialogs.join('|'));
    const r=await pg.evaluate(()=>({e:S.cfg.esyalar['162'].sivi_eslesme,l:S.cfg.esyalar['162'].sivilari_alabilir,has:!!S.cfg.esyalar['163'],err:EsyaLib.validate(cfgUret())}));
    assert.strictEqual(r.has,false);assert(!('18' in r.e));assert(!r.l.includes('18'));assert(r.l.includes('25'))});
  await t('cfgUret: yeni eşya ve düzenlenen alanlar çıktıda; silinen yok',async()=>{
    const r=await pg.evaluate(()=>{const c=cfgUret();return{n:Object.keys(c.esyalar).length,has164:!!c.esyalar['164'],has163:!!c.esyalar['163'],yeni:Object.values(c.esyalar).some(e=>e.ad==='Yeni Eşya')}});
    assert(r.has164&&!r.has163&&r.yeni)});
  console.log('Sayfa hataları:',errs.length?errs.join(' | '):'yok');if(errs.length)bad++;
  console.log(`\n${n} test geçti${bad?`, ${bad} sorun`:''}`);await br.close();srv.close();process.exit(bad?1:0);
})().catch(e=>{console.log('Test hatası:',e.message);process.exit(1)});
