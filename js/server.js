const http=require('http'),fs=require('fs'),path=require('path'),os=require('os'),{exec,execFileSync}=require('child_process');
// 5. aşama: eşya kuralları (dayanıklılık, hasar, sıvı) istemciyle AYNI kod olan js/esya.js'den gelir.
const EsyaLib=require('./js/esya.js'),H=96;
const CFG_PATH=path.join(__dirname,'gorseller','gorseller.json');let CFG={},cfgM=0,cfgChk=0;
// gorseller.json düzenleyiciden kaydedilince sunucu yeniden başlatılmadan okunur (en çok 2 sn'de bir dosya zamanına bakılır)
function cfgNow(){const t=Date.now();if(t-cfgChk<2000&&cfgM)return CFG;cfgChk=t;try{const m=fs.statSync(CFG_PATH).mtimeMs;if(m!==cfgM){CFG=JSON.parse(fs.readFileSync(CFG_PATH,'utf8'));cfgM=m;const e=EsyaLib.validate(CFG);if(e.length)log('[UYARI] gorseller.json eşya doğrulaması: '+e.slice(0,5).join(' | '))}}catch(e){}return CFG}
const itemName=(cfg,id)=>(EsyaLib.rec(cfg,id)||{}).ad||('Eşya '+id);
const notes={},note=(id,t)=>{(notes[id]??=[]).push(t)},takeNotes=id=>{const g=notes[id]||[];delete notes[id];return g};
const heldId=p=>p.inv?(p.inv[p.sel]?.id||0):(p.held||0);
// Envanter yansıması: istemci anlık görüntü gönderir; sunucu biçimi doğrular. Bekleyen sunucu yamaları (aşınma/sıvı) varken gelen eski görüntü yok sayılır.
// SINIR: envanter içeriği hâlâ istemciden bildirilir (üretim, sandık, yere atma istemcidedir); sunucu EYLEMLERİ ve aşınma sayımını doğrular, tam sunucu envanteri değildir.
function acceptInv(p,arr,cfg){const nw=[];
  for(let i=0;i<36;i++){const a=arr[i];if(!a){nw.push(null);continue}
    const id=Math.floor(+a[0]),n=Math.floor(+a[1]),d=Math.max(0,Math.floor(+a[2]||0));
    if(!(id>0&&id<256)||!(n>=1&&n<=64)){nw.push(null);continue}
    nw.push({id,n,d})}
  p.inv=nw}
function commit(id,p,patches){for(const pt of patches){p.inv[pt.s]=pt.id?{id:pt.id,n:pt.n,d:pt.d||0}:null;p.pend.push({v:++p.wv,s:pt.s,id:pt.id,n:pt.n,d:pt.d||0})}p.held=heldId(p)}
function applyWear(id,p,op){if(p.cr||!p.inv)return;const cfg=cfgNow(),r=EsyaLib.planWear(cfg,p.inv,p.sel,op);if(!r.ok)return;
  commit(id,p,[r.patch]);if(r.broke){note(id,itemName(cfg,r.id)+' kırıldı!');log(`[OYUNCU] ${p.name} | ${itemName(cfg,r.id)} kırıldı`)}}
const REASON={envanter_dolu:'Envanter dolu: sıvı alınamadı',sivi_izinli_degil:'Bu eşya bu sıvıyı alamaz',donusum_yok:'Bu sıvı için dönüşüm tanımlı değil',sivi_alamaz:'Bu eşya sıvı alamaz',sivi_degil:'Burada sıvı yok',dolu_kap_degil:'Bu eşya sıvı bırakamaz'};
const players={},chat=[],chests={},edits=[],lastInfo={},MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.png':'image/png','.json':'application/json'};let port=0,closing=false;const tps={};let tpN=0;
// Işınlanma yalnızca sunucu komutu/ölme ile olur; istemci onaylayana (ack) kadar tekrar gönderilir.
function teleport(id,x,y,z){const pl=players[id];if(!pl)return;pl.x=x;pl.y=y;pl.z=z;tps[id]={x,y,z,n:++tpN}}
function respawnP(id,msg){const v=players[id];if(!v||v.dead)return;say('Sunucu',msg);v.health=0;v.dead=true} // ölü: istemci ölüm ekranını gösterir, 'respawn' eylemini bekler
function reviveP(id){const v=players[id];if(!v||!v.dead)return;v.dead=false;v.health=20;v.deaths=(v.deaths||0)+1;teleport(id,SPAWN.x,SPAWN.y,SPAWN.z)}
const ips=()=>{const a=[];for(const l of Object.values(os.networkInterfaces()))for(const i of l)if(i.family==='IPv4'&&!i.internal)a.push(i.address);return a.length?a:['localhost']};
function log(s){console.log(new Date().toLocaleTimeString('tr-TR'),s)}
function say(from,text){chat.push({from,text,t:Date.now()});log(`[SOHBET] ${from}: ${text}`);if(chat.length>500)chat.shift()}
function isBannedName(name){
 const plain=String(name||'').trim().toLowerCase()
  .replace(/\u0131/g,'i').replace(/\u0130/g,'i').replace(/ı/g,'i').replace(/İ/g,'i')
  .replace(/ş/g,'s').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ö/g,'o').replace(/ç/g,'c')
  .replace(/[^a-z0-9]/g,'');
 return plain==='belej'||plain==='belejcraft'||plain==='belejmcci';
}
function resolve(sel,from){const live=Object.entries(players);if(sel==='@s')return [from];if(sel==='@a')return live.map(([id])=>id);if(sel==='@r')return live.length?[live[Math.floor(Math.random()*live.length)][0]]:[];const id=live.find(([id,p])=>p.name.toLowerCase()===sel.toLowerCase())?.[0];return id?[id]:[]}
// Admin yetkisi: sunucunun oluşturduğu tek kullanımlık localhost bağlantı anahtarıyla verilir.
let adminId=null,adminClaimed=false;
const DEFAULT_COMMANDS={
 tp:{ad:'Işınlan',satir:'/tp',admin_olmayan:true,kod:`const [a,b]=api.args;\nif(!a){api.say('Kullanım: /tp [oyuncu|@a|@s|@r] [hedef|@s|@r]');}else if(b==='@a'){api.say('İkinci parametrede @a kullanılamaz.');}else{const src=api.resolve(a);if(!src.length)api.say('Oyuncu bulunamadı.');else if(!b){if(a==='@a')api.say('/tp @a için ikinci hedef gereklidir.');else{const d=api.players[src[0]];api.teleport(api.playerId,d.x,d.y,d.z);api.say(api.player.name+', '+d.name+' yanına ışınlandı.');}}else{const ds=api.resolve(b);if(!ds.length)api.say('Hedef oyuncu bulunamadı.');else{const d=api.players[ds[0]];for(const sid of src)api.teleport(sid,d.x,d.y,d.z);api.say(src.map(x=>api.players[x]?.name).filter(Boolean).join(', ')+' ışınlandı.');}}}`},
 gamemode:{ad:'Oyun Modu',satir:'/gamemode',admin_olmayan:false,kod:`const m=(api.args[0]||'').toLowerCase();\nif(['creative','c','yaratici','yaratıcı'].includes(m)){api.setGamemode(true);api.say(api.player.name+' oyun modunu Yaratıcı yaptı.');}else if(['survival','s','hayatta'].includes(m)){api.setGamemode(false);api.say(api.player.name+' oyun modunu Hayatta Kalma yaptı.');}else api.say('Kullanım: /gamemode creative | survival');`},
 gm:{ad:'Oyun Modu (kısa)',satir:'/gm',admin_olmayan:false,kod:`const m=(api.args[0]||'').toLowerCase();\nif(['creative','c','yaratici','yaratıcı'].includes(m)){api.setGamemode(true);api.say(api.player.name+' oyun modunu Yaratıcı yaptı.');}else if(['survival','s','hayatta'].includes(m)){api.setGamemode(false);api.say(api.player.name+' oyun modunu Hayatta Kalma yaptı.');}else api.say('Kullanım: /gm c | /gm s');`},
 give:{ad:'Eşya Ver',satir:'/give',admin_olmayan:false,kod:`const [sel,isimHam,miktarHam,ozelHam]=api.args;\nif(!sel||!isimHam){api.say('Kullanım: /give <@a|@s|@r|oyuncu> <eşya_adı|id> <miktar> [free,eat:doyurma:can,damage:hasar,health:can]');return;}\nconst miktar=Math.max(1,Math.floor(Number(miktarHam)||1));\nconst hedefler=api.resolve(sel);\nif(!hedefler.length){api.say('Oyuncu bulunamadı: '+sel);return;}\nconst itemId=api.findItem(isimHam);\nif(!itemId){api.say('Eşya bulunamadı: '+isimHam);return;}\nconst flags={free:false,eat:null,damage:null,health:null};\nconst ozelStr=(ozelHam||'').trim();\nif(ozelStr){ozelStr.split(',').map(s=>s.trim()).filter(Boolean).forEach(part=>{const low=part.toLowerCase();\nif(low==='free')flags.free=true;\nelse if(low.startsWith('eat:')){const bits=part.split(':');flags.eat={aclik:Number(bits[1])||0,can:Number(bits[2])||0};}\nelse if(low.startsWith('damage:'))flags.damage=Number(part.split(':')[1])||0;\nelse if(low.startsWith('health:')){const h=Number(part.split(':')[1]);flags.health=Number.isFinite(h)?h:null;}})}\nlet ok=0;\nfor(const tid of hedefler){const r=api.giveItem(tid,itemId,miktar,flags);if(r&&r.ok)ok++;else if(r&&r.reason)api.say(((api.players[tid]&&api.players[tid].name)||tid)+': '+r.reason);if(flags.health!==null)api.setHealth(tid,flags.health===0?1e9:flags.health);}\napi.say(ok+' oyuncuya verildi: #'+itemId+' x'+miktar+(ozelStr?' ['+ozelStr+']':''));`},
 konum:{ad:'Konum',satir:'/konum',admin_olmayan:true,kod:`const sel=api.args[0]||'@s';const ids=api.resolve(sel);if(!ids.length){api.say('Oyuncu bulunamadı.');return;}for(const tid of ids){const p=api.players[tid];if(p)api.say(p.name+': X='+p.x.toFixed(1)+' Y='+p.y.toFixed(1)+' Z='+p.z.toFixed(1));}`},
 op:{ad:'Admin Ver',satir:'/op',admin_olmayan:false,kod:`const sel=api.args[0];if(!sel){api.say('Kullanım: /op <@a|@r|oyuncu>');return;}const ids=api.resolve(sel);if(!ids.length){api.say('Oyuncu bulunamadı.');return;}for(const tid of ids){api.setAdmin(tid,true);api.say((api.players[tid]&&api.players[tid].name||tid)+' artık admin.');}`},
 deop:{ad:'Admin Al',satir:'/deop',admin_olmayan:false,kod:`const sel=api.args[0];if(!sel){api.say('Kullanım: /deop <@a|@r|oyuncu>');return;}const ids=api.resolve(sel);if(!ids.length){api.say('Oyuncu bulunamadı.');return;}for(const tid of ids){api.setAdmin(tid,false);api.say((api.players[tid]&&api.players[tid].name||tid)+' artık admin değil.');}`}
};
function command(id,text){
 const p=players[id];if(!p)return;
 const parts=String(text||'').trim().split(/\s+/),line=(parts.shift()||'').toLowerCase();
 const raw=cfgNow().komutlar,defs=raw&&typeof raw==='object'?raw:DEFAULT_COMMANDS;
 const entry=Object.values(defs).find(v=>String(v?.satir||v?.cagirma_satiri||'').trim().split(/\s+/)[0].toLowerCase()===line);
 if(!entry){say('Sunucu',`Bilinmeyen komut: ${line}`);return}
 if(!p.admin&&!entry.admin_olmayan){say('Sunucu','Bu komutu kullanmak için admin olmalısın.');return}
 const safePlayers={};for(const[k,v]of Object.entries(players))safePlayers[k]={name:v.name,x:v.x,y:v.y,z:v.z};
 const normName=s=>String(s||'').toLowerCase().replace(/\s+/g,'_')
  .replace(/ı/g,'i').replace(/İ/g,'i').replace(/ş/g,'s').replace(/Ş/g,'s').replace(/ğ/g,'g').replace(/Ğ/g,'g')
  .replace(/ü/g,'u').replace(/Ü/g,'u').replace(/ö/g,'o').replace(/Ö/g,'o').replace(/ç/g,'c').replace(/Ç/g,'c');
 const api={playerId:id,player:{name:p.name,x:p.x,y:p.y,z:p.z,creative:!!p.cr},args:parts,players:safePlayers,
  say:m=>say('Sunucu',String(m??'').slice(0,500)),
  resolve:sel=>resolve(String(sel||''),id),
  teleport:(who,x,y,z)=>{if(players[who]&&[x,y,z].every(v=>Number.isFinite(Number(v))))teleport(who,Number(x),Number(y),Number(z))},
  setGamemode:value=>{p.cr=!!value},
  findItem:name=>{
    const cfg=cfgNow(),n=normName(name);
    if(/^\d+$/.test(n))return +n;
    for(const[i,it]of Object.entries(cfg.esyalar||{})){if(normName(it.ad)===n)return +i}
    for(const[i,b]of Object.entries(cfg.bloklar||{})){if(normName(b.ad)===n)return +i}
    const alias={elmas:14,demir:142,altin:143,komur:11,cubuk:100,elma:144,
      elmas_kilic:134,demir_kilic:132,tas_kilic:131,tahta_kilic:130,altin_kilic:133,
      elmas_kazma:114,demir_kazma:112,tas_kazma:111,tahta_kazma:110,altin_kazma:113,
      elmas_kurek:124,demir_kurek:122,elmas_balta:154,demir_balta:152,
      belej:240,belej_gogusluk:240,deri_kask:200,deri_gogusluk:201,deri_pantolon:202,deri_bot:203,
      demir_kask:210,demir_gogusluk:211,demir_pantolon:212,demir_bot:213,
      altin_kask:220,altin_gogusluk:221,altin_pantolon:222,altin_bot:223,
      elmas_kask:230,elmas_gogusluk:231,elmas_pantolon:232,elmas_bot:233};
    return alias[n]||null;
  },
  giveItem:(playerId,itemId,amount,flags)=>{
    const pl=players[playerId];if(!pl)return{ok:false,reason:'oyuncu yok'};
    flags=flags||{};itemId=+itemId;let left=Math.max(1,Math.floor(+amount)||1);
    if(!(itemId>0))return{ok:false,reason:'gecersiz esya'};
    const cfg=cfgNow();
    let ms=64;try{ms=EsyaLib.maxStack(cfg,itemId)}catch(e){}
    if(flags.free){ms=Math.max(ms,left);(give[playerId]??=[]).push([itemId,left,0,1]);left=0}
    else{while(left>0){const n=Math.min(ms,left);(give[playerId]??=[]).push([itemId,n,0,0]);left-=n}}
    if(flags.eat||flags.damage!=null||flags.free){
      pl.itemMeta=pl.itemMeta||{};
      pl.itemMeta[itemId]={...(pl.itemMeta[itemId]||{}),free:!!flags.free,
        yenilebilir:!!flags.eat,aclik:flags.eat?flags.eat.aclik:undefined,yeme_can:flags.eat?flags.eat.can:undefined,
        hasar:flags.damage!=null?flags.damage:undefined};
    }
    return{ok:true};
  },
  setHealth:(playerId,hp)=>{const pl=players[playerId];if(!pl||pl.dead)return;pl.health=Math.max(0,Number(hp)||0)},
  setAdmin:(playerId,on)=>{const pl=players[playerId];if(!pl)return false;pl.admin=!!on;if(on)adminId=playerId;return true},
  isAdmin:playerId=>!!(players[playerId]&&players[playerId].admin)
 };
 try{const source=String(entry.kod||'').slice(0,30000);if(!source.trim())throw Error('Komut kodu boş.');
  require('vm').runInNewContext(`(function(api){\n${source}\n})(api)`,{api},{timeout:1000,codeGeneration:{strings:false,wasm:false}});
 }catch(e){say('Sunucu',`Komut çalıştırılamadı: ${String(e.message||e).slice(0,180)}`);log(`[KOMUT] ${line} hata: ${e.message}`)}
}
// ================= İNTERNET (ŞİFRELİ) MOD =================
// `node server.js --public` (veya BELEJ_PUBLIC=1) ile açılır. Bu modda 127.0.0.1'den GELMEYEN herkes
// (yerel ağ, internet, tünel) önce sunucu açılırken ekrana yazılan 20 karakterlik şifreyi girmek zorundadır.
// PUBLIC modda ayrıca sadece oyun istemcisinin ihtiyaç duyduğu dosyalar sunulur (server.js, testler/,
// araclar/, tools/, .bat vb. ASLA servis edilmez). Böylece kaynak kodun tamamı kolayca indirilemez.
const PUBLIC=process.argv.includes('--public')||process.env.BELEJ_PUBLIC==='1',crypto=require('crypto'),{spawn}=require('child_process');
// Yalnızca sunucunun kendisinin açtığı localhost sekmesine verilen tek kullanımlık sahip anahtarı.
const OWNER_TOKEN=crypto.randomBytes(32).toString('hex');
const genPw=()=>{const A='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';let s;do{s=Array.from({length:20},()=>A[crypto.randomInt(A.length)]).join('')}while(!/\d/.test(s)||!/[A-Z]/.test(s));return s};
const PW=PUBLIC?genPw():'',tokens=new Set(),fails={};let tunnelProc=null;
const norm=x=>String(x??'').replace(/[\s-]/g,'').toUpperCase(),sha=x=>crypto.createHash('sha256').update(x).digest();
const pwOk=x=>crypto.timingSafeEqual(sha(norm(x)),sha(PW));
const viaProxy=req=>!!(req.headers['cf-connecting-ip']||req.headers['x-forwarded-for']||req.headers['forwarded']);
const clientIp=req=>String(req.headers['cf-connecting-ip']||req.headers['x-forwarded-for']||req.socket.remoteAddress||'?').split(',')[0].trim();
const isLocal=req=>!viaProxy(req)&&['127.0.0.1','::1','::ffff:127.0.0.1'].includes(req.socket.remoteAddress);
const getCookie=(req,n)=>((req.headers.cookie||'').split(/;\s*/).find(c=>c.startsWith(n+'='))||'').slice(n.length+1);
const authed=req=>{if(!PUBLIC||isLocal(req))return true;const t=req.headers['x-auth']||getCookie(req,'bj');return !!t&&tokens.has(t)};
const LOGIN=`<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>BeleJCraft - Giriş</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#1b1b1b;color:#eee;font:16px system-ui,sans-serif}main{width:min(92vw,420px);text-align:center}h1{letter-spacing:2px}input,button{width:100%;box-sizing:border-box;padding:14px;margin:6px 0;font:inherit;border:2px solid #555;background:#333;color:#fff;border-radius:4px}input{text-align:center;letter-spacing:2px;text-transform:uppercase}button{background:#4a8a3a;cursor:pointer}small{color:#f88;min-height:1.4em;display:block}</style></head><body><main><h1>BeleJCraft</h1><p>Sunucu şifresini gir (20 karakter)</p><input id="pw" maxlength="30" autocomplete="off" autofocus placeholder="XXXXXXXXXXXXXXXXXXXX"><button id="go">Giriş</button><small id="e"></small></main><script>const $=i=>document.getElementById(i);async function go(){$('e').textContent='';try{const r=await fetch('/__auth',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({pw:$('pw').value})}),j=await r.json();if(j.ok)location.reload();else $('e').textContent=j.msg||'Şifre yanlış'}catch(x){$('e').textContent='Bağlantı hatası'}}$('go').onclick=go;$('pw').onkeydown=e=>{if(e.key==='Enter')go()}</script></body></html>`;
function authRoute(req,res){let body='';req.on('data',d=>{body+=d;if(body.length>2048)req.destroy()});req.on('end',()=>{
  const ip=clientIp(req),f=fails[ip]||(fails[ip]={n:0,until:0}),now=Date.now();let q={};try{q=JSON.parse(body)}catch{}
  res.setHeader('Content-Type','application/json');
  if(f.until>now){res.statusCode=429;res.end(JSON.stringify({ok:false,msg:`Çok fazla yanlış deneme. ${Math.ceil((f.until-now)/1000)} sn bekle.`}));return}
  if(pwOk(q.pw)){f.n=0;const t=crypto.randomBytes(24).toString('hex');tokens.add(t);log(`[GİRİŞ] ${ip} doğru şifre ile bağlandı`);
    res.setHeader('Set-Cookie',`bj=${t}; Path=/; HttpOnly; SameSite=Lax; Max-Age=2592000${req.headers['x-forwarded-proto']==='https'?'; Secure':''}`);res.end(JSON.stringify({ok:true,token:t}));return}
  if(++f.n>=5){f.n=0;f.until=now+600000;log(`[GÜVENLİK] ${ip} 5 yanlış şifre: 10 dk engellendi`)}else log(`[GÜVENLİK] ${ip} yanlış şifre denedi`);
  res.statusCode=401;res.end(JSON.stringify({ok:false,msg:'Şifre yanlış'}))})}
function banner(url){const line='='.repeat(60);console.log(`\n${line}\n  İNTERNET MODU AÇIK  -  Katılmak için ŞİFRE gerekir\n${line}\n  ŞİFRE : ${PW}\n${url?`  ADRES : ${url}\n`:''}${line}\n  Arkadaşların bu adresi tarayıcıda açıp şifreyi girer\n  (veya oyunda Online > adres kutusuna yazıp Katıl der).\n  Bu pencere kapanınca şifre geçersiz olur; her açılışta yeni şifre üretilir.\n${line}\n`)}
function noTunnel(why){banner('');console.log(`  Otomatik tünel başlatılamadı (${why}).\n  Alternatif: modemde ${port} numaralı TCP portunu bu bilgisayara yönlendir (port forwarding)\n  ve arkadaşlarına  http://GENEL_IP:${port}  adresini ver.`);
  try{require('https').get('https://api.ipify.org',r=>{let d='';r.on('data',c=>d+=c);r.on('end',()=>console.log(`  Genel IP adresin: http://${d.trim()}:${port}\n`))}).on('error',()=>{})}catch{}}
function startTunnel(){const local=path.join(__dirname,'tools',process.platform==='win32'?'cloudflared.exe':'cloudflared');let found=false,failed=false;
  const bad=m=>{if(!found&&!failed){failed=true;noTunnel(m)}};
  try{tunnelProc=spawn(fs.existsSync(local)?local:'cloudflared',['tunnel','--no-autoupdate','--url',`http://127.0.0.1:${port}`],{windowsHide:true})}catch(e){bad(e.message);return}
  tunnelProc.on('error',e=>bad(e.code==='ENOENT'?'cloudflared bulunamadı':e.message));
  const scan=d=>{const m=String(d).match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/);if(m&&!found){found=true;banner(m[0])}};
  tunnelProc.stdout.on('data',scan);tunnelProc.stderr.on('data',scan);
  tunnelProc.on('exit',c=>{if(!closing){bad('tünel kapandı, kod '+c);if(found)log('Tünel kapandı (kod '+c+'). Sunucuyu yeniden başlat.')}});
  setTimeout(()=>bad('tünel 45 sn içinde açılmadı'),45000)}
process.on('uncaughtException',e=>console.log('Hata:',e.message));

function handler(req,res){
res.setHeader('Access-Control-Allow-Origin','*');
res.setHeader('Access-Control-Allow-Headers','Content-Type, X-Auth');
res.setHeader('Access-Control-Allow-Methods','GET,POST,OPTIONS');
res.setHeader('X-Content-Type-Options','nosniff');
res.setHeader('X-Frame-Options','DENY');
res.setHeader('Referrer-Policy','no-referrer');
res.setHeader('Permissions-Policy','camera=(), microphone=(), geolocation=()');
if(req.method==='OPTIONS'){res.end();return}
 if(PUBLIC&&req.method==='POST'&&req.url==='/__auth'){authRoute(req,res);return}
 if(!authed(req)){res.statusCode=401;if(req.url==='/info'||req.url==='/sync'){res.setHeader('Content-Type','application/json');res.end(JSON.stringify({auth:true}))}else{res.setHeader('Content-Type','text/html; charset=utf-8');res.setHeader('Cache-Control','no-store');res.end(LOGIN)}return}
 if(req.url==='/info'){res.end(JSON.stringify({seed:SEED,urls:ips().map(i=>`http://${i}:${port}`)}));return}
 if(req.method==='POST'&&req.url==='/sync'){let body='';req.on('data',d=>{body+=d;if(body.length>5e6)req.destroy()});req.on('end',()=>{let q={};try{q=JSON.parse(body)}catch{}const now=Date.now();
 if(closing){res.end(JSON.stringify({kick:true}));return}
 if(q.id){const id=String(q.id),old=players[id];
 const _rn=String(q.name||'');
 if(_rn.length&&(_rn[0]===' '||_rn[_rn.length-1]===' ')){res.end(JSON.stringify({kick:true,reason:'İsim başında veya sonunda boşluk olamaz'}));return}
 const name=(_rn.trim().slice(0,16))||'Oyuncu';
 if(isBannedName(name)){res.end(JSON.stringify({kick:true,reason:'Bu isim kullanılamaz'}));return}
if(tps[id]&&Number(q.ack)>=tps[id].n)delete tps[id];const tp=tps[id];players[id]={...(old||{}),name,x:tp?tp.x:Number(q.x)||0,y:tp?tp.y:Number(q.y)||0,z:tp?tp.z:Number(q.z)||0,yaw:Number(q.yaw)||0,pitch:Number(q.pitch)||0,swg:Number(q.swg)||0,health:old?.health??20,t:now,held:q.held||0,arm:Array.isArray(q.arm)?q.arm:(old?.arm||[0,0,0,0])};const PL=players[id];PL.sel=Math.max(0,Math.min(8,(+q.sel)|0));
 if(!old)PL.cr=false; // oyun modu yalnızca sunucunun admin komutuyla değiştirilir
 PL.recent=PL.recent||[];PL.pend=PL.pend||[];PL.wv=PL.wv||0;
 {const ack=Number(q.wv)||0;PL.pend=PL.pend.filter(p=>p.v>ack); // istemcinin onayladığı yamalar düşer
  if(Array.isArray(q.inv)&&q.inv.length===36&&(ack>=PL.wv||!PL.inv))acceptInv(PL,q.inv,cfgNow()); // eski görüntü, bekleyen sunucu yamalarını ezmesin
  if(PL.inv)PL.held=heldId(PL)}
 if(!old){
   // İlk katılan oyuncu admin olur; sonrasında /op ve /deop ile yönetilir. Özel link yok.
   const anyAdmin=Object.values(players).some(x=>x&&x.admin&&x!==PL);
   if(!anyAdmin){PL.admin=true;adminId=id;log(`[ADMIN] ${name} ilk oyuncu olarak admin oldu`)}
   else PL.admin=!!PL.admin;
   say('Sunucu',`${name} Oyuna Katıldı`);
 }
 if(q.chests&&typeof q.chests==='object')Object.assign(chests,q.chests);for(const e of q.edits||[])if(Array.isArray(e)&&e.length===4&&e.every(Number.isFinite)){const prev=SIM?SIM.w.get(e[0],e[1],e[2]):0;edits.push(e);if(SIM)SIM.w.set(e[0],e[1],e[2],e[3]);PL.recent.push({x:e[0],y:e[1],z:e[2],prev,now:e[3],t:now})} // önceki blok kaydedilir: aşınma yalnızca gerçekten kırılmış bloklar için
 if(PL.recent.length>64)PL.recent.splice(0,PL.recent.length-64);

 for(const m of q.say||[]){const t=String(m).slice(0,200);if(!t)continue;if(t.startsWith('/'))command(id,t);else say(name,t)}
 for(const a of q.actions||[]){const cfgH=cfgNow(),me=players[id];if(a.type==='hit'&&players[a.target]&&a.target!==id&&!players[a.target].dead&&!me.dead){const v=players[a.target],dx=v.x-me.x,dz=v.z-me.z,dist=Math.hypot(dx,v.y-me.y,dz),aim=-Math.sin(me.yaw)*dx-Math.cos(me.yaw)*dz;if(dist<=4.5&&aim>0){const dmg=EsyaLib.attackDamage(cfgH,heldId(me),a.charge,!!a.crit); // hasar istemciden DEĞİL, sunucudaki eşya kaydından gelir
  const inv=now-(v.ih||0)<500,net=inv?dmg-(v.lastDmg||0):dmg;if(net<=0)continue; // MC: 0.5 sn dokunulmazlık, yalnızca fark işlenir
  v.lastDmg=dmg;if(!inv){v.ih=now;const l=Math.hypot(dx,dz)||1,g=a.sprint?1.8:1;v.kb={n:((v.kb&&v.kb.n)||0)+1,x:dx/l*9*g,z:dz/l*9*g,y:7}}
  applyWear(id,me,'saldiri');v.health=Math.max(0,(v.health??20)-net);log(`[OYUNCU] ${name} -> ${v.name} | Hasar: ${net} | Can: ${v.health}`);if(v.health<=0)respawnP(a.target,`${v.name}, ${name} tarafından öldürüldü.`)}}}
 }
 for(const a of q.actions||[])if(q.id&&players[String(q.id)])mobAct(String(q.id),a,players[String(q.id)]);
 for(const[id,p]of Object.entries(players))if(now-p.t>4000){say('Sunucu',`${p.name} Oyundan Ayrıldı`);delete players[id];delete tps[id]}
 const kb=players[q.id]?.kb||null;if(kb)delete players[q.id].kb;
 const since=Math.max(0,Number(q.since)||0),_pl=players[q.id],result={kb,seed:SEED,mobs:SIM?SIM.list(_pl):[],give:take(q.id),deaths:_pl?.deaths||0,players:pubPlayers(),inv:_pl?.pend||[],wv:_pl?.wv||0,notes:takeNotes(q.id),chat:chat.slice(Math.max(0,chat.length-40)),health:_pl?.health??20,dead:!!_pl?.dead,admin:!!_pl?.admin,cr:!!_pl?.cr,items:itemsFor(_pl),chests,edits:edits.slice(since),n:edits.length,tp:tps[q.id]||null,itemMeta:_pl?.itemMeta||null};res.end(JSON.stringify(result));return});return}
 // --- Statik dosya sunumu (PUBLIC modda sıkı beyaz liste: sadece oyun istemcisinin ihtiyaç duyduğu dosyalar) ---
let urlPath;try{urlPath=decodeURIComponent((req.url||'/').split('?')[0])}catch{res.statusCode=400;res.end();return}
if(urlPath.includes('..')||urlPath.includes('\\')||urlPath.includes('\0')){res.statusCode=403;res.end();return}
let file=path.normalize(path.join(__dirname,urlPath));
if(file!==__dirname&&!file.startsWith(__dirname+path.sep)){res.statusCode=403;res.end();return}
const rel=path.relative(__dirname,file).split(path.sep).join('/');
if(PUBLIC){
  // Sadece istemcinin gerçekten ihtiyaç duyduğu dosyalar. testler/, araclar/, tools/, server.js, .bat vb. asla servis edilmez.
  const allow =
    !rel || rel==='index.html' ||
    rel==='style.css' ||
    rel==='manifest.webmanifest' ||
    rel==='lib/three.min.js' ||
    /^js\/(intro|gorsel|esya|world|mobs|net|icons|mobview|audio|main|ui)\.js$/.test(rel) ||
    rel==='gorseller/gorseller.js' ||
    rel==='gorseller/gorseller.json' ||
    /^gorseller\/.+\.png$/i.test(rel);
  if(!allow){res.statusCode=404;res.end('404');return}
}
if(fs.existsSync(file)&&fs.statSync(file).isDirectory()){
  file=path.join(file,'index.html');
  // PUBLIC'te dizin -> index.html zaten allow listesinde
}
fs.readFile(file,(e,d)=>{if(e){res.statusCode=404;res.end('404');return}
  res.setHeader('Content-Type',MIME[path.extname(file)]||'application/octet-stream');
  if(PUBLIC){res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff')}
  res.end(d)})}
// file:// (çift tıkla açma) modu için gorseller/gorseller.js paketini PNG + JSON dosyalarından yeniden üretir
function paketYaz(){try{const d=path.join(__dirname,'gorseller'),j=JSON.parse(fs.readFileSync(path.join(d,'gorseller.json'),'utf8')),ps=new Set(Object.values(j.dokular||{}).map(v=>typeof v=='string'?v:v.dosya));
 for(const g of['esyalar','moblar','arayuz','efektler','oyuncu'])for(const v of Object.values(j[g]||{}))ps.add(typeof v=='string'?v:v.dosya);const png={};
 for(const p of [...ps].filter(Boolean).sort()){const f=path.join(d,p);if(fs.existsSync(f))png[p]='data:image/png;base64,'+fs.readFileSync(f).toString('base64')}
 fs.writeFileSync(path.join(d,'gorseller.js'),'// OTOMATİK ÜRETİLİR (araclar/gorsel_duzenleyici.html ya da server.js). Elle düzenleme; gorseller.json + PNG dosyaları asıl kaynaktır.\nwindow.GORSEL_PAKET='+JSON.stringify({json:j,png})+';\n')}catch(e){console.log('Görsel paketi yazılamadı:',e.message)}}
paketYaz();
const srv=http.createServer(handler);let firstTry=true;
srv.on('error',e=>{if(e.code==='EADDRINUSE')start();else log(e.message)});
srv.on('listening',()=>{const ownerUrl=`http://localhost:${port}/?__owner=${OWNER_TOKEN}`;console.log('\n=== BELEJCRAFT SUNUCUSU ===');console.log(`Yönetici (yalnızca bu localhost sekmesi): ${ownerUrl}`);ips().forEach(i=>console.log(`Adres: http://${i}:${port}`));console.log('Sunucu konsolu: sohbet, oyuncu hareketleri ve savaş olayları burada görünür. Ctrl+C: kapat.\n');if(PUBLIC)startTunnel();exec((process.platform==='win32'?'start ':process.platform==='darwin'?'open ':'xdg-open ')+`\"${ownerUrl}\"`)});
function start(){port=PUBLIC&&firstTry?(+process.env.PORT||25565):1024+Math.floor(Math.random()*8976);firstTry=false;srv.listen(port,'0.0.0.0')}
adminUsbValid=verifyAdminUsb();
log(adminUsbValid?'[ADMIN] USB doğrulaması başarılı; sunucu sahibi admin olabilir.':'[ADMIN] Uygun USB/çıktı bulunamadı; admin ataması kapalı.');
start();
function stop(){if(closing)return;closing=true;for(const p of Object.values(players))say('Sunucu',`${p.name} Oyundan Ayrıldı`);log('Sunucu kapatılıyor.');try{tunnelProc&&tunnelProc.kill()}catch{}srv.close(()=>process.exit(0));setTimeout(()=>process.exit(0),1500)}process.on('SIGINT',stop);process.on('SIGTERM',stop);

// ---- Moblar: js/world.js + js/mobs.js ortak kodu sunucuda çalışır (herkes aynı hayvanları görür)
const vm=require('vm'),give={};let SIM=null,evT=0,SEED=Math.floor(Math.random()*1e6),SPAWN={x:.5,y:40,z:.5};
const take=id=>{const g=give[id]||[];delete give[id];return g};
try{let gameCfg={};try{gameCfg=JSON.parse(fs.readFileSync(path.join(__dirname,'gorseller','gorseller.json'),'utf8'))}catch(e){}
  const ctx=vm.createContext({Math,console,THREE:{},TILES:1,GORSEL:{cfg:gameCfg}});
  const src=['world','mobs'].map(f=>fs.readFileSync(path.join(__dirname,'js',f+'.js'),'utf8')).join('\n');
  SIM=vm.runInContext(src+';setSeed('+SEED+');new MobSim(new World())',ctx);SPAWN=vm.runInContext('findSpawn()',ctx);console.log('Dünya tohumu (her açılışta rastgele): '+SEED)}catch(e){console.log('Mob sistemi başlamadı:',e.message)}
setInterval(()=>{if(!SIM||closing)return;const now=Date.now(),ps=Object.entries(players).filter(([,p])=>now-p.t<4000).map(([id,p])=>({id,x:p.x,y:p.y,z:p.z}));if(++itT>200){itT=0;const t=Date.now();ITEMS_S=ITEMS_S.filter(it=>t-it.t0<300000)}
  if(ps.length){SIM.step(.05,ps);for(const a of SIM.attacks||[])if(players[a.playerId]&&!players[a.playerId].dead)hurtP(a.playerId,a.damage,'Bir canlı tarafından öldürüldün.');if(++evT>100){evT=0;SIM.w.evict(ps.map(p=>[Math.floor(p.x/16),Math.floor(p.z/16)]),16)}}},50);
function pubPlayers(){const o={};for(const[k,v]of Object.entries(players))o[k]={name:v.name,x:v.x,y:v.y,z:v.z,yaw:v.yaw,pitch:v.pitch,swg:v.swg,health:v.health,held:v.held,arm:v.arm||[0,0,0,0],dead:v.dead,deaths:v.deaths,t:v.t,hurt:Date.now()-(v.ih||0)<400?1:0};return o}
function hurtP(id,dmg,msg){const v=players[id];if(v.dead)return;v.health=Math.max(0,(v.health??20)-dmg);if(v.health<=0)respawnP(id,msg)}
function mobAct(id,a,p){
  if(a.type==='mobhit'&&SIM){if(p.dead)return;const m=SIM.mobs.find(x=>x.id===a.id);if(!m)return;if(Math.hypot(m.x-p.x,m.y+.5-(p.y+1.2),m.z-p.z)>4.5)return;
    
    const dmg=EsyaLib.attackDamage(cfgNow(),heldId(p),a.charge,!!a.crit);applyWear(id,p,'saldiri');const d=SIM.hit(m,dmg,p.x,p.z,a.sprint);if(d)d.forEach(([i,n])=>spawnItem(i,n,0,m.x,m.y+.4,m.z,(Math.random()-.5)*3,3,(Math.random()-.5)*3,.5))}
  else if(a.type==='wear')wearAct(id,a,p);
  else if(a.type==='use_liquid')liquidAct(id,a,p);
  else if(a.type==='hurt')hurtP(id,Math.min(20,Math.max(0,+a.amount||0)),`${p.name} öldü.`);
  else if(a.type==='heal'){if(!p.dead)p.health=Math.min(20,(p.health??20)+Math.min(20,Math.max(0,+a.amount||0)))}
  else if(a.type==='respawn')reviveP(id);
  else if(a.type==='kill')respawnP(id,`${p.name} boşluğa düştü.`);
  else if(a.type==='drop'){if(p.dead)return;const f=v=>Number.isFinite(+v)?+v:0,c=(v,m)=>Math.max(-m,Math.min(m,f(v)));
    spawnItem(Math.floor(f(a.id)),Math.max(1,Math.min(64,Math.floor(f(a.n)))),f(a.d),f(a.x),f(a.y),f(a.z),c(a.vx,12),c(a.vy,12),c(a.vz,12),Math.max(0,Math.min(3,f(a.dl))))}
  else if(a.type==='pickup'){if(p.dead)return;const i=ITEMS_S.findIndex(x=>x.eid===a.eid);if(i<0)return;const it=ITEMS_S[i];
    if(Date.now()-it.t0<it.dl*1000-300||Math.hypot(it.x-p.x,it.z-p.z)>40)return;ITEMS_S.splice(i,1);(give[id]??=[]).push([it.id,it.n,it.d])}
  else if(a.type==='burn'){const i=ITEMS_S.findIndex(x=>x.eid===a.eid);if(i>=0)ITEMS_S.splice(i,1)}}
// Yere düşen eşyalar (sunucu yalnızca listeyi tutar; fiziği her istemci kendisi hesaplar)
let ITEMS_S=[],eidN=1,itT=0;
function spawnItem(id,n,d,x,y,z,vx,vy,vz,dl){if(!(id>0)||ITEMS_S.length>600)return;ITEMS_S.push({eid:eidN++,id,n,d,x,y,z,vx,vy,vz,dl,t0:Date.now()})}
function itemsFor(p){if(!p)return[];const now=Date.now();return ITEMS_S.filter(it=>Math.hypot(it.x-p.x,it.z-p.z)<110).map(it=>[it.eid,it.id,it.n,it.d,+it.x.toFixed(2),+it.y.toFixed(2),+it.z.toFixed(2),+it.vx.toFixed(2),+it.vy.toFixed(2),+it.vz.toFixed(2),+((now-it.t0)/1000).toFixed(2),it.dl])}

// ---- 5. aşama: sunucu doğrulamalı aşınma ve sıvı işlemleri ----
// Aşınma: yalnızca bu oyuncunun az önce GERÇEKTEN kırdığı (önceki blok≠0) ya da yaktığı bloğa karşılık gelir; her kayıt bir kez harcanır.
function wearAct(id,a,p){if(p.dead||p.cr||!p.inv||!p.recent)return;const op=a.op;if(op!=='kirma'&&op!=='kullanim')return;
  const x=Math.floor(+a.x),y=Math.floor(+a.y),z=Math.floor(+a.z);if(![x,y,z].every(Number.isFinite))return;const now=Date.now();
  const i=p.recent.findIndex(e=>!e.used&&e.x===x&&e.y===y&&e.z===z&&now-e.t<6000&&(op==='kirma'?(e.prev!==0&&e.prev!==26&&e.now===0):e.now===26));
  if(i<0||Math.hypot(x+.5-p.x,y+.5-(p.y+1.62),z+.5-p.z)>8)return;p.recent[i].used=true;applyWear(id,p,op)}
// Sıvı alma/bırakma: 1 konum, 2 eldeki eşya (sunucudaki envanter yansıması), 3 sıvı alma özelliği, 4 blok gerçekten orada mı,
// 5 izinli sıvı + dönüşüm, 6 envanter değişimi mümkün mü → ancak hepsi geçerse dünya ve envanter birlikte değişir.
function liquidAct(id,a,p){if(p.dead||!p.inv||!SIM)return;const cfg=cfgNow(),x=Math.floor(+a.x),y=Math.floor(+a.y),z=Math.floor(+a.z),fail=t=>note(id,t);
  if(![x,y,z].every(Number.isFinite)||y<0||y>=H)return;
  if(Math.hypot(x+.5-p.x,y+.5-(p.y+1.62),z+.5-p.z)>8)return fail('Hedef çok uzak');
  const s=p.inv[p.sel];if(!s||s.id!==Math.floor(+a.itemId))return fail('Elindeki eşya sunucuyla uyuşmuyor');
  if(a.mode==='take'){const r=EsyaLib.rec(cfg,s.id);if(!r||!r.sivi_alir)return fail(REASON.sivi_alamaz);
    const b=SIM.w.get(x,y,z);if(!EsyaLib.isLiquid(cfg,b))return fail(REASON.sivi_degil); // başkası az önce aldıysa blok artık yok → ikinci oyuncu alamaz
    const plan=EsyaLib.planTake(cfg,p.inv,p.sel,b);if(!plan.ok)return fail(REASON[plan.reason]||'İşlem yapılamadı');
    SIM.w.set(x,y,z,0);edits.push([x,y,z,0]);commit(id,p,plan.patches);log(`[SIVI] ${p.name} ${x},${y},${z} sıvı #${b} aldı -> ${itemName(cfg,plan.item)}`)}
  else if(a.mode==='place'){const fi=EsyaLib.filledInfo(cfg,s.id);if(!fi)return fail(REASON.dolu_kap_degil);
    if(SIM.w.get(x,y,z)!==0)return fail('Sıvı buraya bırakılamaz');
    const plan=EsyaLib.planPlace(cfg,p.inv,p.sel);if(!plan.ok)return fail(REASON[plan.reason]||'İşlem yapılamadı');
    SIM.w.set(x,y,z,fi.liquid);edits.push([x,y,z,fi.liquid]);commit(id,p,plan.patches);log(`[SIVI] ${p.name} ${x},${y},${z} sıvı #${fi.liquid} bıraktı -> ${itemName(cfg,plan.item)}`)}}
cfgNow();
