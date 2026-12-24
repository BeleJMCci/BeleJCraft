// Çevrimiçi (sunucu doğrulamalı) testler:  node testler/online_test.js
// Projeyi geçici klasöre kopyalar, gerçek server.js'i başlatır ve iki sahte oyuncuyla /sync üzerinden konuşur.
const {spawn}=require('child_process'),fs=require('fs'),path=require('path'),os=require('os'),assert=require('assert');
const src=path.join(__dirname,'..'),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'belej-'));
fs.cpSync(src,tmp,{recursive:true,filter:p=>!/testler/.test(p)});
// Test yapılandırması: özel eşyalar + özel sıvı (düzenleyicide oluşturulmuş gibi)
const cfgP=path.join(tmp,'gorseller','gorseller.json'),cfg=JSON.parse(fs.readFileSync(cfgP,'utf8'));
cfg.bloklar['28']={ad:'Asit',yan:'su',ust:'su',alt:'su',sivi:true};
cfg.esyalar['165']={ad:'Sadece Su Kabı',dosya:'esyalar/bos_kova.png',tur:'serbest',dayaniklilik:0,hasar:0,seviye:1,yigin:1,sivi_alir:true,sivilari_alabilir:['18'],sivi_eslesme:{'18':'163'}};
cfg.esyalar['166']={ad:'Asit Kabı Boş',dosya:'esyalar/bos_kova.png',tur:'serbest',dayaniklilik:0,hasar:0,seviye:1,yigin:1,sivi_alir:true,sivilari_alabilir:['28'],sivi_eslesme:{'28':'167'}};
cfg.esyalar['167']={ad:'Asit Kabı',dosya:'esyalar/su_kovasi.png',tur:'serbest',dayaniklilik:0,hasar:0,seviye:1,yigin:1,sivi_alir:false};
cfg.esyalar['168']={ad:'Tek Kullanımlık Kazma',dosya:'esyalar/demir_kazma.png',tur:'kazma',dayaniklilik:1,hasar:0,seviye:1};
cfg.esyalar['169']={ad:'Yüzlük Kazma',dosya:'esyalar/demir_kazma.png',tur:'kazma',dayaniklilik:100,hasar:0,seviye:1};
cfg.esyalar['171']={ad:'Özel Kılıç',dosya:'esyalar/demir_kilic.png',tur:'kılıç',dayaniklilik:5,hasar:15,seviye:1};
cfg.esyalar['172']={ad:'Sonsuz Kazma',dosya:'esyalar/demir_kazma.png',tur:'kazma',dayaniklilik:0,hasar:0,seviye:1};
fs.writeFileSync(cfgP,JSON.stringify(cfg,null,1));
let n=0,failed=0;const t=async(ad,f)=>{try{await f();n++;console.log('  ✓ '+ad)}catch(e){failed++;console.log('  ✗ '+ad+'\n    '+(e.stack||e.message).split('\n').slice(0,3).join('\n    '))}};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let base;
const srv=spawn('node',['server.js'],{cwd:tmp,env:{...process.env,BELEJ_PUBLIC:''}});let out='';
srv.stdout.on('data',d=>out+=d);srv.stderr.on('data',d=>out+=d);
class Cl{constructor(name,x=10.5,y=70,z=10.5,yaw=0){this.id='t'+Math.random().toString(36).slice(2,8);this.name=name;this.x=x;this.y=y;this.z=z;this.yaw=yaw;this.sel=0;this.inv=Array(36).fill(null);this.wv=0;this.since=0;this.cr=false;this.slots=this.inv.map(()=>null);this.notes=[];this.edits=[];this.health=20;this.mobs=[]}
  put(i,id,n=1,d=0){this.slots[i]={id,n,d}}
  async sync(extra={}){const inv=this.slots.map(s=>s?[s.id,s.n,s.d||0]:0);
    const body={id:this.id,name:this.name,x:this.x,y:this.y,z:this.z,yaw:this.yaw,pitch:0,swg:0,held:this.slots[this.sel]?.id||0,say:[],actions:[],edits:[],since:this.since,chests:{},ack:0,sel:this.sel,cr:this.cr,wv:this.wv,inv,...extra};
    const r=await (await fetch(base+'/sync',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})).json();
    // istemci gibi yamaları uygula
    if(r.wv<this.wv)this.wv=r.wv;for(const p of r.inv||[])if(p.v>this.wv)this.slots[p.s]=p.id?{id:p.id,n:p.n,d:p.d||0}:null;if(r.wv>this.wv)this.wv=r.wv;
    this.notes.push(...(r.notes||[]));this.since=r.n;this.edits.push(...(r.edits||[]));this.health=r.health;this.mobs=r.mobs||[];this.last=r;return r}
  act(a,extra={}){return this.sync({actions:[a],...extra})}
}
(async()=>{
  for(let i=0;i<100&&!/Adres: http:\/\/[^:]+:(\d+)/.test(out);i++)await sleep(100);
  const m=out.match(/Adres: http:\/\/[^:]+:(\d+)/);if(!m){console.log('Sunucu başlamadı:\n'+out);process.exit(1)}
  base='http://127.0.0.1:'+m[1];console.log('Sunucu: '+base);
  const A=new Cl('A'),B=new Cl('B',10.5,70,10.5);
  const WX=13,WY=70,WZ=10;
  await A.sync();await B.sync();

  console.log('Sıvı (sunucu doğrulamalı)');
  await t('boş kova suyu alır; dünya bloğu kalkar; kova Su Kovası olur',async()=>{
    A.slots=Array(36).fill(null);A.put(0,162,3);A.sel=0;
    await A.sync({edits:[[WX,WY,WZ,18]]}); // su bloğu koy (dünya düzenlemesi)
    await A.act({type:'use_liquid',mode:'take',x:WX,y:WY,z:WZ,itemId:162});
    assert(A.edits.some(e=>e[0]===WX&&e[1]===WY&&e[2]===WZ&&e[3]===0),'blok kalkmalı');
    assert.strictEqual(A.slots[0].id,162);assert.strictEqual(A.slots[0].n,2,'yalnızca bir kova dönüşmeli');
    assert(A.slots.some(s=>s&&s.id===163&&s.n===1),'su kovası olmalı')});
  await t('diğer oyuncu da su bloğunun kaybolduğunu görür (edits)',async()=>{await B.sync();assert(B.edits.some(e=>e[0]===WX&&e[1]===WY&&e[2]===WZ&&e[3]===0))});
  await t('iki oyuncu AYNI sıvıyı iki kez alamaz (yarış)',async()=>{
    B.slots=Array(36).fill(null);B.put(0,162,1);B.sel=0;A.x=10.5;A.y=70;A.z=10.5;
    await A.sync({edits:[[WX,WY+1,WZ,18]]});
    const baseA=A.slots.filter(s=>s&&s.id===163).reduce((a,s)=>a+s.n,0);
    const ra=A.act({type:'use_liquid',mode:'take',x:WX,y:WY+1,z:WZ,itemId:162}),rb=B.act({type:'use_liquid',mode:'take',x:WX,y:WY+1,z:WZ,itemId:162});
    await Promise.all([ra,rb]);await A.sync();await B.sync();
    const gotA=A.slots.filter(s=>s&&s.id===163).reduce((a,s)=>a+s.n,0)-baseA,gotB=B.slots.filter(s=>s&&s.id===163).length;
    assert.strictEqual(gotA+gotB,1,`toplam 1 olmalı (A:${gotA}, B:${gotB})`);
    assert(A.notes.concat(B.notes).some(x=>/Burada sıvı yok/.test(x)),'kaybeden oyuncuya bildirim')});
  await t('boş kova lavı alır => Lav Kovası',async()=>{
    A.slots=Array(36).fill(null);A.put(0,162,1);A.sel=0;await A.sync({edits:[[WX,WY+2,WZ,25]]});
    await A.act({type:'use_liquid',mode:'take',x:WX,y:WY+2,z:WZ,itemId:162});assert.strictEqual(A.slots[0].id,164)});
  await t('izin verilmeyen sıvı kaba alınamaz (Sadece Su Kabı lavı alamaz); sıvı kaybolmaz',async()=>{
    A.slots=Array(36).fill(null);A.put(0,165,1);A.sel=0;await A.sync({edits:[[WX,WY+3,WZ,25]]});A.notes=[];
    await A.act({type:'use_liquid',mode:'take',x:WX,y:WY+3,z:WZ,itemId:165});
    assert.strictEqual(A.slots[0].id,165);assert(A.notes.length>0);
    const st=await A.sync();assert(!st.edits.some(e=>e[0]===WX&&e[1]===WY+3&&e[2]===WZ&&e[3]===0),'lav silinmemeli')});
  await t('yeni oluşturulan özel sıvı (Asit #28) kaba alınır ve bırakılır',async()=>{
    A.slots=Array(36).fill(null);A.put(0,166,1);A.sel=0;await A.sync({edits:[[WX,WY+4,WZ,28]]});
    await A.act({type:'use_liquid',mode:'take',x:WX,y:WY+4,z:WZ,itemId:166});assert.strictEqual(A.slots[0].id,167);
    await A.act({type:'use_liquid',mode:'place',x:WX+1,y:WY+4,z:WZ,itemId:167});
    assert(A.edits.some(e=>e[0]===WX+1&&e[1]===WY+4&&e[2]===WZ&&e[3]===28),'asit bırakılmalı');assert.strictEqual(A.slots[0].id,166)});
  await t('dolu kova sıvıyı bırakır; kova boş kaba döner; başkası da yeni bloğu görür',async()=>{
    A.slots=Array(36).fill(null);A.put(0,163,1);A.sel=0;await A.sync();
    await A.act({type:'use_liquid',mode:'place',x:WX+2,y:WY,z:WZ,itemId:163});
    assert.strictEqual(A.slots[0].id,162);await B.sync();assert(B.edits.some(e=>e[0]===WX+2&&e[1]===WY&&e[2]===WZ&&e[3]===18))});
  await t('dolu bir hücreye sıvı bırakılamaz; kova korunur',async()=>{
    A.slots=Array(36).fill(null);A.put(0,164,1);A.sel=0;await A.sync({edits:[[WX+3,WY,WZ,3]]});
    await A.act({type:'use_liquid',mode:'place',x:WX+3,y:WY,z:WZ,itemId:164});assert.strictEqual(A.slots[0].id,164)});
  await t('istemcinin yalan söylediği itemId reddedilir',async()=>{
    A.slots=Array(36).fill(null);A.put(0,100,1);A.sel=0;await A.sync({edits:[[WX,WY+5,WZ,18]]});A.notes=[];
    await A.act({type:'use_liquid',mode:'take',x:WX,y:WY+5,z:WZ,itemId:162});
    assert.strictEqual(A.slots[0].id,100);assert(!A.slots.some(s=>s&&s.id===163))});
  await t('uzaktaki sıvı alınamaz (menzil)',async()=>{
    A.slots=Array(36).fill(null);A.put(0,162,1);A.sel=0;await A.sync({edits:[[WX+40,WY,WZ,18]]});
    await A.act({type:'use_liquid',mode:'take',x:WX+40,y:WY,z:WZ,itemId:162});assert.strictEqual(A.slots[0].id,162)});
  await t('envanter doluyken çoklu kovada işlem iptal edilir, sıvı kalır',async()=>{
    A.slots=Array(36).fill(null).map(()=>({id:3,n:64,d:0}));A.slots[0]={id:162,n:2,d:0};await A.sync({edits:[[WX,WY+6,WZ,18]]});
    const r=await A.act({type:'use_liquid',mode:'take',x:WX,y:WY+6,z:WZ,itemId:162});
    assert.strictEqual(A.slots[0].id,162);assert.strictEqual(A.slots[0].n,2);assert(!r.edits.some(e=>e[2]===WZ&&e[1]===WY+6&&e[3]===0))});

  console.log('Dayanıklılık (sunucu)');
  const brk=async(c,x,y,z,place=true)=>{c.x=x+.5;c.y=y;c.z=z+2.5;if(place)await c.sync({edits:[[x,y,z,3]]});return c.sync({edits:[[x,y,z,0]],actions:[{type:'wear',op:'kirma',x,y,z}]})};
  await t('gerçek blok kırma dayanıklılığı sunucuda 1 azaltır',async()=>{
    A.slots=Array(36).fill(null);A.put(0,169,1);A.sel=0;await A.sync();await brk(A,20,60,20);assert.strictEqual(A.slots[0].d,1);
    await brk(A,21,60,20);assert.strictEqual(A.slots[0].d,2)});
  await t('başarısız/sahte kırma (blok yok) dayanıklılığı azaltmaz',async()=>{
    const d0=A.slots[0].d;A.x=30.5;A.y=60;A.z=22.5;await A.act({type:'wear',op:'kirma',x:30,y:60,z:20});assert.strictEqual(A.slots[0].d,d0)});
  await t('aynı kırma kaydı tekrar oynatılırsa (replay) ikinci kez sayılmaz',async()=>{
    const d0=A.slots[0].d;A.x=22.5;A.y=60;A.z=22.5;await A.sync({edits:[[22,60,20,3]]});await A.sync({edits:[[22,60,20,0]],actions:[{type:'wear',op:'kirma',x:22,y:60,z:20},{type:'wear',op:'kirma',x:22,y:60,z:20}]});assert.strictEqual(A.slots[0].d,d0+1)});
  await t('hava bloğunu "kırmak" sayılmaz (önceki blok 0)',async()=>{const d0=A.slots[0].d;A.x=23.5;A.y=60;A.z=22.5;await A.sync({edits:[[23,60,20,0]],actions:[{type:'wear',op:'kirma',x:23,y:60,z:20}]});assert.strictEqual(A.slots[0].d,d0)});
  await t('100 dayanıklılıkta 99 kullanım sonra hâlâ var, 100.de kırılır',async()=>{
    A.slots=Array(36).fill(null);A.put(0,169,1);A.sel=0;await A.sync();
    for(let i=0;i<99;i++)await brk(A,40+i%50,61+Math.floor(i/50),20);
    assert(A.slots[0]&&A.slots[0].id===169,'99 sonra var '+JSON.stringify(A.slots[0])+' '+JSON.stringify(A.notes.slice(-2)));assert.strictEqual(A.slots[0].d,99);
    A.notes=[];await brk(A,45,70,25);assert.strictEqual(A.slots[0],null);assert(A.notes.some(x=>/kırıldı/.test(x)))});
  await t('dayanıklılık 1: ilk geçerli kullanımda kırılır ve kırılan eşya başkalarında da kaybolur',async()=>{
    A.slots=Array(36).fill(null);A.put(0,168,1);A.sel=0;await A.sync();await brk(A,50,60,30);assert.strictEqual(A.slots[0],null);
    const o=await B.sync();assert.strictEqual(o.players[A.id].held,0,'başkaları elde eşya görmemeli')});
  await t('dayanıklılık 0 (kırılmaz) hiç aşınmaz',async()=>{
    A.slots=Array(36).fill(null);A.put(0,172,1);A.sel=0;await A.sync();for(let i=0;i<30;i++)await brk(A,60+i,60,30);
    assert.strictEqual(A.slots[0].id,172);assert(!A.slots[0].d)});
  await t('eski (bayat) envanter görüntüsü sunucudaki aşınmayı geri almaz',async()=>{
    A.slots=Array(36).fill(null);A.put(0,169,1);A.sel=0;await A.sync();await brk(A,70,60,30);await brk(A,71,60,30);assert.strictEqual(A.slots[0].d,2);
    const stale=Array(36).fill(0);stale[0]=[169,1,0];const wvOld=A.wv-1;
    await A.sync({inv:stale,wv:wvOld});assert.strictEqual(A.slots[0].d,2,'sunucu d=2 korumalı (bayat görüntü yok sayılır)')});
  await t('çok oyunculuda istemci kendi başına yaratıcı mod açamaz',async()=>{
    A.cr=true;A.slots=Array(36).fill(null);A.put(0,169,1);A.sel=0;await A.sync();await brk(A,80,60,30);assert.strictEqual(A.slots[0].d,1,'istemcinin gönderdiği cr=true sunucu tarafından yetkisiz kabul edilmemeli');A.cr=false});
  await t('çakmak yalnızca yakınca aşınır (blok kırmada değil)',async()=>{
    A.slots=Array(36).fill(null);A.put(0,160,1);A.sel=0;await A.sync();await brk(A,90,60,30);assert(!A.slots[0].d,'kırmada aşınmamalı');
    A.x=91.5;A.y=60;A.z=32.5;await A.sync({edits:[[91,60,30,26]],actions:[{type:'wear',op:'kullanim',x:91,y:60,z:30}]});assert.strictEqual(A.slots[0].d,1)});

  console.log('Hasar (sunucu)');
  await t('özel kılıç hasarı (15) düzenleyici değeriyle uygulanır; istemcinin damage değeri yok sayılır',async()=>{
    A.slots=Array(36).fill(null);A.put(0,171,1);A.sel=0;A.x=10.5;A.y=70;A.z=10.5;A.yaw=0;await A.sync();
    const V=new Cl('V',10.5,70,8.5);await V.sync();await sleep(450);
    await A.act({type:'hit',target:V.id,damage:9999});const r=await V.sync();assert.strictEqual(r.health,5,'20-15=5, istemci 9999 dese de');
    assert.strictEqual(A.slots[0].d,1,'saldırı da 1 aşındırır')});
  await t('yerleşik demir kılıç 6 hasar verir (JSON)',async()=>{
    A.x=10.5;A.y=70;A.z=10.5;const V=new Cl('V2',10.5,70,8.5);await V.sync();A.slots=Array(36).fill(null);A.put(0,132,1);A.sel=0;await A.sync();await sleep(450);
    await A.act({type:'hit',target:V.id,damage:1});assert.strictEqual((await V.sync()).health,14)});
  await t('silah olmayan eşyayla (kazma) da oyuncuya vurulur',async()=>{
    A.x=10.5;A.y=70;A.z=10.5;const V=new Cl('V3',10.5,70,8.5);await V.sync();A.slots=Array(36).fill(null);A.put(0,172,1);A.sel=0;await A.sync();await sleep(450);
    await A.act({type:'hit',target:V.id,damage:50});assert.ok((await V.sync()).health<20)});
  // Yumurta kaldırıldı: canlı artık yumurtayla değil, doğal doğuşla çıkar. Doğan ilk canlıya vurulur.
  await t('canlıya vuruş: sunucu hasarı/aşınmayı hesaplar (doğal doğan canlı)',async()=>{
    A.slots=Array(36).fill(null);A.put(0,171,1);A.sel=0;A.x=10.5;A.y=70;A.z=10.5;let r=await A.sync();
    let mob=null;for(let k=0;k<40&&!mob;k++){await sleep(500);r=await A.sync();mob=(r.mobs||[])[0]||null}
    if(!mob)throw new Error('20 sn içinde doğal canlı doğmadı');
    let mm=mob;for(let k=0;k<4;k++){A.x=mm[2];A.y=mm[3];A.z=mm[4]+1;const rs=await A.sync();mm=(rs.mobs||[]).find(e=>e[0]===mob[0])||mm;await sleep(150)}
    A.x=mm[2];A.y=mm[3];A.z=mm[4]+1;await A.sync();await A.act({type:'mobhit',id:mob[0],damage:1});assert.strictEqual(A.slots[0].d,1,'canlıya saldırı 1 aşındırır '+JSON.stringify(A.slots[0])+' mob='+JSON.stringify(mob))});

  console.log(`\n${n} test geçti${failed?`, ${failed} BAŞARISIZ`:''}`);
  srv.kill();fs.rmSync(tmp,{recursive:true,force:true});process.exit(failed?1:0);
})().catch(e=>{console.log('Test hatası',e);srv.kill();process.exit(1)});
