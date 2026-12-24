// Düzenleyici: ışık yayma, JSON'suz arayüzler (liste/yüz/animasyon/tarif) ve cihazdan ses ekleme testi
//   NODE_PATH=<playwright> node testler/duzenleyici_isik_ses_test.js
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert');
const root=path.join(__dirname,'..'),MIME={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png','.css':'text/css'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.statusCode=404;r.end();return}r.setHeader('Content-Type',MIME[path.extname(f)]||'application/octet-stream');r.end(d)})});
let n=0,bad=0;const t=async(ad,f)=>{try{await f();n++;console.log('  ✓ '+ad)}catch(e){bad++;console.log('  ✗ '+ad+'\n    '+e.message.split('\n')[0])}};
function wav(sn=.2){const sr=8000,N=Math.floor(sr*sn),b=Buffer.alloc(44+N*2);b.write('RIFF',0);b.writeUInt32LE(36+N*2,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(sr,24);b.writeUInt32LE(sr*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(N*2,40);for(let i=0;i<N;i++)b.writeInt16LE(Math.round(Math.sin(i/6)*8000),44+i*2);return b}
(async()=>{
  await new Promise(r=>srv.listen(0,r));
  const exe=require('child_process').execSync("ls /opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell").toString().trim().split('\n')[0];
  const br=await chromium.launch({executablePath:exe,args:['--no-sandbox']});const pg=await br.newPage({viewport:{width:1300,height:900}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
  let dialogs=[];pg.on('dialog',async d=>{dialogs.push(d.message());await d.accept()});
  await pg.goto('http://127.0.0.1:'+srv.address().port+'/araclar/gorsel_duzenleyici.html');
  await pg.waitForFunction(()=>typeof S!=='undefined'&&S.items&&S.items.length>30,null,{timeout:30000});
  const sec=async(cat,id)=>{await pg.click(`#editorNav [data-cat=${cat}]`);if(id)await pg.click(`.kayitListe button[data-id="${id}"]`)};

  // ---------------- IŞIK ----------------
  await t('Normal blok (Çimen): ışık alanı var, varsayılan 0',async()=>{await sec('bloklar','1');
    assert.strictEqual(await pg.inputValue('[data-field=isik]'),'0');assert.strictEqual(await pg.inputValue('#isikRange'),'0');
    assert((await pg.textContent('#isikMetin')).includes('yaymaz'))});
  await t('Lav 15, Ateş 14, Meşale 14 (eski sabit değerler JSON’da)',async()=>{
    for(const[id,v]of[['25','15'],['26','14'],['27','14']]){await pg.click(`.kayitListe button[data-id="${id}"]`);assert.strictEqual(await pg.inputValue('[data-field=isik]'),v,'blok '+id)}});
  await t('sayı kutusu: 20 yazılınca 15’e, -3 yazılınca 0’a, 7.6 yazılınca 8’e kenetlenir; kayda işlenir',async()=>{await pg.click('.kayitListe button[data-id="2"]');
    for(const[g,b]of[['20',15],['-3',0],['7.6',8]]){await pg.fill('[data-field=isik]',g);await pg.dispatchEvent('[data-field=isik]','change');
      const r=await pg.evaluate(()=>({c:S.cfg.bloklar['2'].isik,k:document.querySelector('[data-field=isik]').value,r:document.querySelector('#isikRange').value}));
      assert.strictEqual(r.c,b);assert.strictEqual(+r.k,b);assert.strictEqual(+r.r,b)}});
  await t('kaydırıcı: 11’e çekilince sayı kutusu ve kayıt 11 olur, açıklama güncellenir',async()=>{
    await pg.evaluate(()=>{const r=document.querySelector('#isikRange');r.value=11;r.dispatchEvent(new Event('input',{bubbles:true}))});
    const r=await pg.evaluate(()=>({c:S.cfg.bloklar['2'].isik,k:document.querySelector('[data-field=isik]').value,m:document.querySelector('#isikMetin').textContent}));
    assert.strictEqual(r.c,11);assert.strictEqual(r.k,'11');assert(r.m.includes('10 blok'),r.m)});
  await t('ışıklı blok listede 💡 ile işaretlenir; sayfa yenilenmeden kalıcı değişiklik kirli işaretlenir',async()=>{
    const r=await pg.evaluate(()=>({l:document.querySelector('.kayitListe button[data-id="2"]').textContent,kirli:S.kirli}));assert(r.l.includes('💡'),r.l);assert(r.kirli)});
  await t('Yeni Blok: ışık 0 ile oluşur',async()=>{await pg.click('#yeniKayit');const r=await pg.evaluate(()=>S.cfg.bloklar[yonSecim.bloklar].isik);assert.strictEqual(r,0)});
  await t('cfgUret çıktısında ışık değerleri var',async()=>{const r=await pg.evaluate(()=>{const c=cfgUret();return[c.bloklar['2'].isik,c.bloklar['25'].isik]});assert.deepStrictEqual(r,[11,15])});
  await t('Görseller sekmesi: Meşale dokusunda ışık 14 görünür; 9 yapıp uygulayınca blok kaydına işlenir',async()=>{
    await pg.click('#editorNav [data-cat=gorseller]');await pg.evaluate(()=>sec(S.items.find(i=>i.grp==='dokular'&&i.key==='mesale')));
    assert.strictEqual(await pg.inputValue('#ozIsik'),'14');assert.strictEqual(await pg.isDisabled('#ozIsik'),false);
    await pg.fill('#ozIsik','9');await pg.click('#bOzKaydet');assert.strictEqual(await pg.evaluate(()=>S.cfg.bloklar['27'].isik),9)});
  await t('Görseller sekmesi: eşya seçilince ışık kutusu kapalı',async()=>{await pg.evaluate(()=>sec(S.items.find(i=>i.grp==='esyalar')));assert.strictEqual(await pg.isDisabled('#ozIsik'),true)});
  await t('3B ön izleme ışıklı bloğu hatasız çizer',async()=>{await pg.click('#editorNav [data-cat=onizle]');await pg.selectOption('#previewPick','bloklar');await pg.waitForTimeout(300);
    const i=await pg.textContent('#previewInfo');assert(/Işık: \d+\/15/.test(i),i)});

  // ---------------- TARİF IZGARASI ----------------
  // Görselli eşya seçici: hücreye tıkla, açılan listede eşyayı (#id) ya da "— seç —" satırını seç
  const pick=async(r,c,id)=>{await pg.click(`#ozTarifGrid [data-r="${r}"][data-c="${c}"] .pkBtn`);
    await pg.locator('#pkPop .pkRow').filter({hasText:id?new RegExp('#'+id+'$'):/— seç —/}).first().click()};
  await t('Tarif: 3×3 seçim kutuları; seçince eski metin biçimi üretilir',async()=>{
    await pg.click('#editorNav [data-cat=gorseller]');await pg.evaluate(()=>sec(S.items.find(i=>i.grp==='dokular'&&i.key==='mesale')));
    assert.strictEqual(await pg.locator('#ozTarifGrid .pkBtn').count(),9);
    await pick(0,0,'11');await pick(1,0,'100');
    assert.strictEqual(await pg.inputValue('#ozRecipe'),'11,0,0/100,0,0/0,0,0');
    await pg.click('#bOzKaydet');assert.strictEqual(await pg.evaluate(()=>S.cfg.bloklar['27'].tarif),'11,0,0/100,0,0/0,0,0')});
  await t('Tarif: hepsi boşaltılınca tarif silinir',async()=>{
    await pick(0,0,0);await pick(1,0,0);
    await pg.click('#bOzKaydet');assert.strictEqual(await pg.evaluate(()=>S.cfg.bloklar['27'].tarif),undefined)});

  // ---------------- CANLI: JSON yerine arayüz ----------------
  await pg.click('#editorNav [data-cat=canlilar]');await pg.click('#yeniKayit');
  await t('Canlı formunda JSON yazılan metin kutusu kalmadı',async()=>{
    const r=await pg.evaluate(()=>['dusuruler','gorunum','animasyon','sivi_eslesme'].filter(f=>document.querySelector(`[data-field=${f}]`)));assert.deepStrictEqual(r,[])});
  await t('Düşenler: ekle → eşya seç → en az/en çok (en çok < en az olamaz) → sil',async()=>{
    await pg.click('[data-ekle]');assert.strictEqual(await pg.locator('.liste2 .satir[data-i]').count(),1);
    await pg.selectOption('.satir[data-i="0"] [data-k=id]','100');
    await pg.fill('.satir[data-i="0"] [data-k=min]','5');await pg.dispatchEvent('.satir[data-i="0"] [data-k=min]','change');
    let r=await pg.evaluate(()=>S.cfg.canlilar[yonSecim.canlilar].dusuruler);assert.deepStrictEqual(r,[{id:100,min:5,max:5}]);
    await pg.fill('.satir[data-i="0"] [data-k=max]','2');await pg.dispatchEvent('.satir[data-i="0"] [data-k=max]','change');
    r=await pg.evaluate(()=>S.cfg.canlilar[yonSecim.canlilar].dusuruler);assert.deepStrictEqual(r,[{id:100,min:2,max:2}]);
    await pg.click('[data-ekle]');assert.strictEqual(await pg.locator('.liste2 .satir[data-i]').count(),2);
    await pg.click('[data-sil="0"]');r=await pg.evaluate(()=>S.cfg.canlilar[yonSecim.canlilar].dusuruler.length);assert.strictEqual(r,1)});
  await t('Görünüm: altı yüz seçimi; “hepsine uygula” hepsini doldurur',async()=>{
    assert.strictEqual(await pg.locator('[data-yuz]').count(),6);
    await pg.selectOption('[data-yuz=on]','cowFace');assert.strictEqual(await pg.evaluate(()=>S.cfg.canlilar[yonSecim.canlilar].gorunum.on),'cowFace');
    await pg.selectOption('[data-yuz-hepsi]','wool');await pg.click('[data-yuz-uygula]');
    const g=await pg.evaluate(()=>S.cfg.canlilar[yonSecim.canlilar].gorunum);assert.deepStrictEqual(Object.keys(g).sort(),['alt','arka','on','sag','sol','ust']);assert(Object.values(g).every(v=>v==='wool'));
    await pg.selectOption('[data-yuz=alt]','');assert(!('alt' in await pg.evaluate(()=>S.cfg.canlilar[yonSecim.canlilar].gorunum)))});
  await t('Animasyon: sayı kutuları iç içe nesneyi yazar',async()=>{
    await pg.fill('[data-anim="yurume.genlik"]','0.7');await pg.dispatchEvent('[data-anim="yurume.genlik"]','change');
    await pg.fill('[data-anim="kafa.genlik"]','5');await pg.dispatchEvent('[data-anim="kafa.genlik"]','change');
    const a=await pg.evaluate(()=>S.cfg.canlilar[yonSecim.canlilar].animasyon);assert.strictEqual(a.yurume.genlik,.7);assert.strictEqual(a.kafa.genlik,1)});
  await t('Spawn blokları: kutucuklu liste; işaretleyince dizi güncellenir, arama süzer',async()=>{
    await pg.click('[data-coklu=spawn_bloklari] input[value="1"]');
    assert.deepStrictEqual(await pg.evaluate(()=>S.cfg.canlilar[yonSecim.canlilar].spawn_bloklari),['1']);
    await pg.fill('[data-coklu=spawn_bloklari] [data-ara]','lav');
    const g=await pg.evaluate(()=>[...document.querySelectorAll('[data-coklu=spawn_bloklari] .liste label')].filter(l=>!l.hidden).map(l=>l.textContent.trim()));assert(g.length===1&&/Lav/.test(g[0]),g.join('|'))});
  await t('Kaydet doğrulaması: boş düşen satırı kaydı engeller',async()=>{
    await pg.click('[data-ekle]');await pg.selectOption('.satir[data-i="1"] [data-k=id]','');dialogs=[];await pg.click('#bKaydet');await pg.waitForTimeout(400);
    assert(dialogs.some(m=>/eşya seçilmemiş/.test(m)),dialogs.join('|'));await pg.click('[data-sil="1"]')});

  // ---------------- SESLER ----------------
  await pg.click('#editorNav [data-cat=sesler]');
  await t('Sesler sekmesinde “＋ Ses ekle” düğmesi var',async()=>{assert.strictEqual((await pg.textContent('#yeniKayit')).trim(),'＋ Ses ekle')});
  await t('Ses ekle: cihazdan seçilen dosya kayıt olur (ad, yol, önizleme)',async()=>{
    const [fc]=await Promise.all([pg.waitForEvent('filechooser'),pg.click('#yeniKayit')]);
    await fc.setFiles({name:'Patlama Sesi.wav',mimeType:'audio/wav',buffer:wav()});
    await pg.waitForSelector('#sesDegis');
    const r=await pg.evaluate(()=>{const id=yonSecim.sesler,k=S.cfg.sesler[id];return{id,k,bekleyen:[...S.sesDosya.keys()],src:document.querySelector('audio').src}});
    assert.strictEqual(r.k.ad,'Patlama Sesi');assert.strictEqual(r.k.dosya,'sesler/patlama_sesi.wav');assert.deepStrictEqual(r.bekleyen,['sesler/patlama_sesi.wav']);assert(r.src.startsWith('blob:'),r.src);
    assert.strictEqual(await pg.evaluate(()=>S.cfg.sesler[yonSecim.sesler].kosul),'dunya')});
  await t('Birden çok dosya: ses olmayan atlanır, aynı ad çakışmazsa _2 eklenir',async()=>{
    const [fc]=await Promise.all([pg.waitForEvent('filechooser'),pg.click('#yeniKayit')]);
    await fc.setFiles([{name:'Patlama Sesi.wav',mimeType:'audio/wav',buffer:wav()},{name:'notlar.txt',mimeType:'text/plain',buffer:Buffer.from('merhaba')},{name:'sarki.ogg',mimeType:'audio/ogg',buffer:wav(.1)}]);
    await pg.waitForTimeout(300);
    const r=await pg.evaluate(()=>({d:Object.values(S.cfg.sesler).map(x=>x.dosya).sort(),durum:document.getElementById('durum').textContent}));
    assert.deepStrictEqual(r.d,['sesler/patlama_sesi.wav','sesler/patlama_sesi_2.wav','sesler/sarki.ogg']);assert(r.durum.includes('notlar.txt'),r.durum)});
  await t('Ses seviyesi ve çalma koşulu: koşula göre ilgili liste çıkar',async()=>{
    await pg.selectOption('[data-field=kosul]','blok');await pg.waitForSelector('[data-coklu=bloklar]');
    assert.strictEqual(await pg.locator('[data-coklu=canlilar]').count(),0);
    await pg.click('[data-coklu=bloklar] input[value="3"]');assert.deepStrictEqual(await pg.evaluate(()=>S.cfg.sesler[yonSecim.sesler].bloklar),['3']);
    await pg.fill('[data-field=ses_seviyesi]','150');await pg.dispatchEvent('[data-field=ses_seviyesi]','change');
    assert.strictEqual(await pg.evaluate(()=>S.cfg.sesler[yonSecim.sesler].ses_seviyesi),100)});
  await t('Ses değiştir: yeni dosya seçilince yol güncellenir, eskisi bırakılır',async()=>{
    const eski=await pg.evaluate(()=>S.cfg.sesler[yonSecim.sesler].dosya);
    const [fc]=await Promise.all([pg.waitForEvent('filechooser'),pg.click('#sesDegis')]);
    await fc.setFiles({name:'yeni.mp3',mimeType:'audio/mpeg',buffer:wav(.1)});await pg.waitForTimeout(200);
    const r=await pg.evaluate(()=>({d:S.cfg.sesler[yonSecim.sesler].dosya,var:[...S.sesDosya.keys()]}));
    assert.strictEqual(r.d,'sesler/sarki.mp3');assert(!r.var.includes(eski)&&r.var.includes('sesler/sarki.mp3'),r.var.join(','))});

  // ---------------- KAYDET (sahte klasör) ----------------
  await t('Kaydet: ses dosyaları gorseller/sesler/ altına yazılır, JSON’da ışık + sesler var; silinen ses diskten kalkar',async()=>{
    await pg.evaluate(()=>{
      const files=new Map();class W{constructor(p){this.p=p;this.c=[]}async write(v){this.c.push(v)}async close(){files.set(this.p,new Blob(this.c))}}
      class F{constructor(p){this.p=p;this.kind='file'}async createWritable(){return new W(this.p)}async getFile(){return files.get(this.p)}}
      class D{constructor(p,name){this.p=p;this.name=name;this.kind='directory'}
        async getDirectoryHandle(n,o){return new D(this.p+n+'/',n)}async getFileHandle(n,o){return new F(this.p+n)}
        async removeEntry(n){files.delete(this.p+n)}async queryPermission(){return'granted'}async requestPermission(){return'granted'}}
      window.__files=files;S.dir=new D('','gorseller');S.izin='granted'});
    // geçerli kayıt kalsın: boş düşen satırı olan canlıyı ve boş sesleri doğrulamadan geçir
    dialogs=[];await pg.click('#bKaydet');await pg.waitForFunction(()=>/Kaydedildi|Kaydedilmedi|Kaydedilemedi/.test(document.getElementById('durum').textContent),null,{timeout:20000});
    const d=await pg.textContent('#durum');assert(/Kaydedildi/.test(d),d+' | '+dialogs.join('|'));
    const r=await pg.evaluate(async()=>{const f=window.__files,ks=[...f.keys()].filter(k=>k.startsWith('sesler/')).sort();
      const j=JSON.parse(await f.get('gorseller.json').text());const wb=await f.get('sesler/patlama_sesi.wav').arrayBuffer();
      return{ks,isik:[j.bloklar['2'].isik,j.bloklar['25'].isik,j.bloklar['27'].isik],sesler:Object.values(j.sesler).map(s=>s.dosya).sort(),riff:String.fromCharCode(...new Uint8Array(wb).slice(0,4)),boyut:wb.byteLength}});
    assert.deepStrictEqual(r.ks,['sesler/patlama_sesi.wav','sesler/patlama_sesi_2.wav','sesler/sarki.mp3']);
    assert.deepStrictEqual(r.isik,[11,15,9]);assert.strictEqual(r.riff,'RIFF');assert(r.boyut>3000);
    assert.deepStrictEqual(r.sesler,['sesler/patlama_sesi.wav','sesler/patlama_sesi_2.wav','sesler/sarki.mp3'])});
  await t('Ses kaydını silince Kaydet dosyayı da diskten kaldırır',async()=>{
    await pg.click('#editorNav [data-cat=sesler]');await pg.click('.kayitListe button:has-text("patlama_sesi_2"), .kayitListe button:has-text("Patlama Sesi")');
    const hedef=await pg.evaluate(()=>S.cfg.sesler[yonSecim.sesler].dosya);await pg.click('#kayitSil');
    await pg.click('#bKaydet');await pg.waitForFunction(()=>/Kaydedildi/.test(document.getElementById('durum').textContent),null,{timeout:20000});
    const r=await pg.evaluate(h=>({var:window.__files.has('gorseller/'.slice(0,0)+h),cfg:Object.values(S.cfg.sesler).some(s=>s.dosya===h)}),hedef);
    assert.strictEqual(r.var,false);assert.strictEqual(r.cfg,false)});
  await t('Dosyası seçilmemiş ses kaydı kaydetmeyi engeller',async()=>{
    await pg.evaluate(()=>{S.cfg.sesler.bos={ad:'Boş ses',dosya:''};kirliYap()});dialogs=[];await pg.click('#bKaydet');await pg.waitForTimeout(500);
    assert(dialogs.some(m=>/ses dosyası seçilmemiş/.test(m)),dialogs.join('|'));await pg.evaluate(()=>{delete S.cfg.sesler.bos})});

  console.log('Sayfa hataları:',errs.length?errs.join(' | '):'yok');if(errs.length)bad++;
  console.log(`\n${n} test geçti${bad?`, ${bad} sorun`:''}`);await br.close();srv.close();process.exit(bad?1:0);
})().catch(e=>{console.log('Test hatası:',e.message);process.exit(1)});
