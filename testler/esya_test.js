// EsyaLib birim testleri:  node testler/esya_test.js
const assert=require('assert'),E=require('../js/esya.js'),fs=require('fs'),path=require('path');
const cfg=JSON.parse(fs.readFileSync(path.join(__dirname,'..','gorseller','gorseller.json'),'utf8'));
let n=0;const t=(ad,f)=>{try{f();n++;console.log('  ✓ '+ad)}catch(e){console.log('  ✗ '+ad+'\n    '+e.message);process.exitCode=1}};
const C=()=>JSON.parse(JSON.stringify(cfg));
const slots=(o={})=>{const a=Array(36).fill(null);for(const[k,v]of Object.entries(o))a[k]=v;return a};

console.log('Dayanıklılık');
t('dayanıklılık 0 => kırılmaz (Infinity) ve aşınma planı yok',()=>{const c=C();c.esyalar['165']={ad:'Sonsuz',dosya:'x',dayaniklilik:0,tur:'kazma'};assert.strictEqual(E.durMax(c,165),Infinity);assert.strictEqual(E.planWear(c,slots({0:{id:165,n:1}}),0,'kirma').ok,false)});
t('dayanıklılık 1 => ilk geçerli kullanımda kırılır',()=>{const c=C();c.esyalar['165']={ad:'Tek',dosya:'x',dayaniklilik:1,tur:'kazma'};const r=E.planWear(c,slots({0:{id:165,n:1}}),0,'kirma');assert(r.ok&&r.broke);assert.strictEqual(r.patch.id,0)});
t('dayanıklılık 100 => 99 kullanım sonra hâlâ var, 100. kırar',()=>{const c=C();c.esyalar['165']={ad:'Yüz',dosya:'x',dayaniklilik:100,tur:'kazma'};let s=slots({0:{id:165,n:1}});
  for(let i=1;i<=99;i++){const r=E.planWear(c,s,0,'kirma');assert(r.ok&&!r.broke,'kullanım '+i);E.applyPatches(s,[r.patch])}
  assert.strictEqual(s[0].d,99);const r=E.planWear(c,s,0,'kirma');assert(r.broke)});
t('aşınma miktarı işleme göre özelleştirilebilir (asinma_kirma=3)',()=>{const c=C();c.esyalar['165']={ad:'Ağır',dosya:'x',dayaniklilik:10,tur:'kazma',asinma_kirma:3};const r=E.planWear(c,slots({0:{id:165,n:1}}),0,'kirma');assert.strictEqual(r.patch.d,3)});
t('çakmak yalnızca kullanımda aşınır, blok kırmada aşınmaz',()=>{const s=slots({0:{id:160,n:1}});assert.strictEqual(E.planWear(cfg,s,0,'kirma').ok,false);assert.strictEqual(E.planWear(cfg,s,0,'saldiri').ok,false);assert(E.planWear(cfg,s,0,'kullanim').ok)});
t('yerleşik aletler JSON değerlerini kullanıyor (demir kazma 250)',()=>assert.strictEqual(E.durMax(cfg,112),250));
t('dayanıklı eşya yığınlanmaz, kırılmaz eşya yığınlanır',()=>{assert.strictEqual(E.maxStack(cfg,112),1);assert.strictEqual(E.maxStack(cfg,162),16);assert.strictEqual(E.maxStack(cfg,100),64)});

console.log('Hasar');
t('hasar 0 => yumruk (1); boş el => 1',()=>{const c=C();c.esyalar['165']={ad:'Z',dosya:'x',hasar:0,tur:'kılıç'};assert.strictEqual(E.weaponDamage(c,165),1);assert.strictEqual(E.weaponDamage(c,0),1)});
t('düzenleyicideki özel hasar uygulanır (15)',()=>{const c=C();c.esyalar['165']={ad:'Özel',dosya:'x',hasar:15,tur:'kılıç'};assert.strictEqual(E.weaponDamage(c,165),15)});
t('yerleşik kılıç hasarları JSON’dan',()=>assert.deepStrictEqual([130,131,132,133,134].map(i=>E.weaponDamage(cfg,i)),[4,5,6,4,7]));
t('kılıç blok kırmaz; kazma/balta kırar',()=>{assert(E.noBreak(cfg,132));assert(!E.noBreak(cfg,112));assert(!E.noBreak(cfg,152))});
t('seviye yalnızca alet türlerinde sayılır (kova seviye 1 olsa da 0)',()=>{assert.strictEqual(E.toolLevel(cfg,162),0);assert.strictEqual(E.toolLevel(cfg,112),3)});

console.log('Sıvı');
t('boş kova suyu alır => Su Kovası (163)',()=>{const s=slots({0:{id:162,n:1}});const r=E.planTake(cfg,s,0,18);assert(r.ok);assert.strictEqual(r.item,163);E.applyPatches(s,r.patches);assert.strictEqual(s[0].id,163)});
t('boş kova lavı alır => Lav Kovası (164)',()=>{const s=slots({0:{id:162,n:1}});const r=E.planTake(cfg,s,0,25);assert(r.ok&&r.item===164)});
t('izin verilmeyen sıvı alınamaz',()=>{const c=C();c.esyalar['162'].sivilari_alabilir=['18'];delete c.esyalar['162'].sivi_eslesme['25'];const r=E.planTake(c,slots({0:{id:162,n:1}}),0,25);assert(!r.ok);assert.strictEqual(r.reason,'sivi_izinli_degil')});
t('sıvı olmayan blok alınamaz (taş)',()=>assert.strictEqual(E.planTake(cfg,slots({0:{id:162,n:1}}),0,3).ok,false));
t('birden fazla boş kova: yalnızca biri dönüşür, diğerleri korunur',()=>{const s=slots({0:{id:162,n:3}});const r=E.planTake(cfg,s,0,18);assert(r.ok);E.applyPatches(s,r.patches);
  assert.strictEqual(s[0].id,162);assert.strictEqual(s[0].n,2);const w=s.find(x=>x&&x.id===163);assert(w&&w.n===1)});
t('envanter doluysa işlem iptal (yama yok)',()=>{const s=Array(36).fill(null).map((_, i)=>({id:3,n:64}));s[0]={id:162,n:2};const r=E.planTake(cfg,s,0,18);assert(!r.ok);assert.strictEqual(r.reason,'envanter_dolu')});
t('tek kova ve envanter dolu: elde değişim yapılır (yuva yeniden kullanılır)',()=>{const s=Array(36).fill(null).map(()=>({id:3,n:64}));s[0]={id:162,n:1};const r=E.planTake(cfg,s,0,18);assert(r.ok&&r.patches.length===1)});
t('dolu kova sıvı bırakır ve boş kaba döner',()=>{const s=slots({0:{id:163,n:1}});const r=E.planPlace(cfg,s,0);assert(r.ok&&r.item===162&&r.liquid===18);E.applyPatches(s,r.patches);assert.strictEqual(s[0].id,162)});
t('lav kovası lavı bırakır',()=>{const r=E.planPlace(cfg,slots({0:{id:164,n:1}}),0);assert(r.ok&&r.liquid===25&&r.item===162)});
t('boş kova sıvı bırakamaz',()=>assert.strictEqual(E.planPlace(cfg,slots({0:{id:162,n:1}}),0).ok,false));
t('yeni oluşturulan sıvı blok listede çıkar ve kaba dönüşür',()=>{const c=C();c.bloklar['28']={ad:'Asit',yan:'su',ust:'su',alt:'su',sivi:true};
  c.esyalar['165']={ad:'Boş Kap',dosya:'x',sivi_alir:true,sivilari_alabilir:['28'],sivi_eslesme:{'28':'166'}};c.esyalar['166']={ad:'Asit Kabı',dosya:'x',sivi_alir:false};
  assert(E.liquidList(c).includes(28));assert.deepStrictEqual(E.validate(c),[]);const r=E.planTake(c,slots({0:{id:165,n:1}}),0,28);assert(r.ok&&r.item===166);
  const b=E.planPlace(c,slots({0:{id:166,n:1}}),0);assert(b.ok&&b.liquid===28&&b.item===165)});

console.log('Doğrulama / referans temizliği');
t('dönüşüm eşyası seçilmemişse kayıt reddedilir',()=>{const c=C();delete c.esyalar['162'].sivi_eslesme['25'];assert(E.validate(c).some(e=>/zorunlu/.test(e)))});
t('silinmiş eşyaya referans doğrulamada yakalanır, clean() ayıklar',()=>{const c=C();delete c.esyalar['164'];assert(E.validate(c).length>0);assert.deepStrictEqual(E.referanslar(C(),164),['Boş Kova']);
  const k=E.clean(c);assert(k>0);assert.deepStrictEqual(E.validate(c),[]);assert(!c.esyalar['162'].sivilari_alabilir.includes('25'))});
t('sıvı olmayan blok seçilirse reddedilir',()=>{const c=C();c.esyalar['162'].sivilari_alabilir.push('3');c.esyalar['162'].sivi_eslesme['3']='163';assert(E.validate(c).length>0)});
t('varsayılan gorseller.json geçerli',()=>assert.deepStrictEqual(E.validate(cfg),[]));
console.log('Yenilebilirlik');
t('yerleşik yemekler JSON\u2019dan okunur (pişmiş biftek: açlık 8, tokluk 12.8, can 0)',()=>{const f=E.foodInfo(cfg,147);assert.deepStrictEqual(f,{aclik:8,can:0,tokluk:12.8,tokken_yenebilir:false})});
t('tokken_yenebilir ayarı yemek bilgisinde korunur',()=>{const c=C();c.esyalar['165']={ad:'Altın Elma',dosya:'x',yenilebilir:true,aclik:4,yeme_can:0,tokken_yenebilir:true};assert.strictEqual(E.foodInfo(c,165).tokken_yenebilir,true)});
t('yenilemez eşya null döner (kazma, boş el)',()=>{assert.strictEqual(E.foodInfo(cfg,112),null);assert.strictEqual(E.foodInfo(cfg,0),null)});
t('özel yemek: açlık 4, can +2',()=>{const c=C();c.esyalar['165']={ad:'Elma',dosya:'x',yenilebilir:true,aclik:4,yeme_can:2};const f=E.foodInfo(c,165);assert.strictEqual(f.aclik,4);assert.strictEqual(f.can,2);assert(f.tokluk>0)});
t('negatif değerler: açlık -3, can -4 (zehirli)',()=>{const c=C();c.esyalar['165']={ad:'Zehir',dosya:'x',yenilebilir:true,aclik:-3,yeme_can:-4};const f=E.foodInfo(c,165);assert.strictEqual(f.aclik,-3);assert.strictEqual(f.can,-4);assert.strictEqual(f.tokluk,0);assert.deepStrictEqual(E.validate(c),[])});
t('yenilebilir:false ise eski yerleşik tablo bile yok sayılır',()=>{const c=C();c.esyalar['147'].yenilebilir=false;assert.strictEqual(E.foodInfo(c,147),null)});
t('JSON\u2019da alan yoksa eski yemek değerleri korunur',()=>{const c=C();for(const k of [144,145,146,147,148]){delete c.esyalar[k].yenilebilir;delete c.esyalar[k].aclik;delete c.esyalar[k].yeme_can;delete c.esyalar[k].tokluk}assert.strictEqual(E.foodInfo(c,144).aclik,5);assert.strictEqual(E.foodInfo(c,146).tokluk,1.2)});
t('sayı olmayan doyurma değeri doğrulamada yakalanır',()=>{const c=C();c.esyalar['165']={ad:'Bozuk',dosya:'x',yenilebilir:true,aclik:'abc'};assert(E.validate(c).some(e=>/doyurma/.test(e)))});
console.log(`\n${n} test geçti`+(process.exitCode?' (BAZILARI BAŞARISIZ)':''));
