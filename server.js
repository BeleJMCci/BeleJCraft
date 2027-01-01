const http=require('http'),fs=require('fs'),path=require('path'),os=require('os'),{exec,execFileSync}=require('child_process');
// 5. aşama: eşya kuralları (dayanıklılık, hasar, sıvı) istemciyle AYNI kod olan js/esya.js'den gelir.
const EsyaLib=require('./js/esya.js'),H=96;
const WorldsApi=require('./js/worlds_server.js').createWorldsApi(__dirname);
let activeWorldName='',requirePassword=false,worldReady=false;
// Kurulum sayfası (CMD açılınca tarayıcıda dünya seç / oluştur)
const SETUP_HTML=`<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>BeleJCraft - Sunucu Kurulumu</title>
<style>body{margin:0;min-height:100vh;background:#1a1a1a;color:#eee;font:15px system-ui,sans-serif;display:grid;place-items:center}
main{width:min(94vw,520px);background:#222;border:2px solid #444;border-radius:8px;padding:20px 22px;box-shadow:0 8px 40px #0008}
h1{margin:0 0 6px;letter-spacing:1px}h2{margin:18px 0 8px;font-size:15px;color:#9c9}
p,small{color:#aaa}label{display:block;margin:10px 0 4px;color:#ccc}
input,select,button{width:100%;box-sizing:border-box;padding:11px 12px;margin:4px 0;font:inherit;border:2px solid #555;background:#333;color:#fff;border-radius:4px}
button{background:#3d7a32;cursor:pointer;font-weight:600}button.sec{background:#444}button.dang{background:#7a3232}
.row{display:flex;gap:8px}.row>*{flex:1}#list{max-height:180px;overflow:auto;border:1px solid #444;border-radius:4px;margin:8px 0}
#list div{padding:8px 10px;border-bottom:1px solid #333;cursor:pointer}#list div:hover,#list div.on{background:#2a3a2a}
#msg{min-height:1.3em;color:#f88;margin-top:8px}#ok{color:#8f8}</style></head><body><main>
<h1>BeleJCraft Sunucu</h1><p>Dünya seç veya yeni oluştur; sonra yönetici bağlantısı açılır.</p>
<h2>Kayıtlı dünyalar</h2><div id="list"></div>
<div class="row"><button class="sec" id="b-ref">Yenile</button><button class="dang" id="b-del">Seçileni Sil</button></div>
<h2>Yeni / seçilen dünya</h2>
<label>Dünya ismi (zorunlu)</label><input id="name" placeholder="Örn: Ev Sunucusu" maxlength="64">
<label>Seed (boş = rastgele)</label><input id="seed" placeholder="Sayı" inputmode="numeric">
<label><input type="checkbox" id="pw" style="width:auto;margin-right:8px">Şifre isteme (oyuncular isim + şifre ile girer)</label>
<button id="go">Dünyayı Aç / Oluştur</button>
<div id="msg"></div></main>
<script>
const $=i=>document.getElementById(i);let selected='';
async function refresh(){const r=await fetch('/api/worlds/list');const j=await r.json();const box=$('list');box.innerHTML='';
(j.worlds||[]).forEach(w=>{const d=document.createElement('div');d.textContent=w.name+'  ·  seed '+w.seed;d.onclick=()=>{selected=w.name;$('name').value=w.name;[...box.children].forEach(x=>x.classList.remove('on'));d.classList.add('on')};box.appendChild(d)});
if(!(j.worlds||[]).length)box.innerHTML='<div style="color:#888;cursor:default">Henüz dünya yok</div>';}
$('b-ref').onclick=refresh;refresh();
$('b-del').onclick=async()=>{if(!selected){ $('msg').textContent='Önce listeden seç';return}
if(!confirm('Silinsin mi: '+selected+'?'))return;const r=await fetch('/api/worlds/delete',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:selected})});const j=await r.json();$('msg').textContent=j.ok?'Silindi':(j.msg||'Hata');selected='';refresh()};
$('go').onclick=async()=>{
$('msg').textContent='';const name=$('name').value.trim();if(!name){$('msg').textContent='İsim zorunlu';return}
const seed=$('seed').value.trim();
const r=await fetch('/api/setup',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,seed:seed===''?null:Number(seed),requirePassword:$('pw').checked})});
const j=await r.json();if(!j.ok){$('msg').textContent=j.msg||'Hata';return}
$('msg').innerHTML='<span id="ok">Hazır. Yönetici sekmesi açılıyor…</span>';
location.href=j.ownerUrl};
</script></body></html>`;
function applyWorldData(data){
  if(!data)return;
  activeWorldName=data.name||activeWorldName;
  if(Number.isFinite(+data.seed))SEED=+data.seed;
  if(Number.isFinite(+data.dayTick))dayTick=+data.dayTick;
  if(Array.isArray(data.edits)){edits.length=0;editsN.length=0;for(const e of data.edits)if(Array.isArray(e)&&e.length>=4)edits.push([+e[0],+e[1],+e[2],+e[3],0]);if(Array.isArray(data.netherEdits))for(const e of data.netherEdits)if(Array.isArray(e)&&e.length>=4)editsN.push([+e[0],+e[1],+e[2],+e[3],1])}
  try{reinitSim(SEED)}catch(e){log('SIM yenileme: '+e.message)}
  try{if(SIM&&typeof SIM.restore==='function'&&Array.isArray(data.mobs))SIM.restore(data.mobs)}catch(e){log('Mob yükleme: '+e.message)}
}
function persistActiveWorld(){
  if(!activeWorldName)return;
  try{
    const prev=WorldsApi.loadWorld(activeWorldName)||{name:activeWorldName,seed:SEED};
    let mobs=[];
    try{if(SIM&&typeof SIM.serialize==='function')mobs=SIM.serialize();else if(SIM&&Array.isArray(SIM.mobs))mobs=SIM.mobs.map(m=>({id:m.id,t:m.t,x:m.x,y:m.y,z:m.z,yaw:m.yaw,hp:m.hp,v:m.v||0}))}catch(e){}
    WorldsApi.saveWorld(activeWorldName,Object.assign({},prev,{
      seed:SEED,dayTick,edits:edits.slice(),netherEdits:editsN.slice(),mobs,savedAt:Date.now()
    }));
    WorldsApi.saveServer(activeWorldName,{name:activeWorldName,seed:SEED,requirePassword,edits:edits.slice(),dayTick,mobs,savedAt:Date.now()});
  }catch(e){log('Kayıt hatası: '+e.message)}
}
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
const configuredStartTick=Number(cfgNow().dunya_ayarlari?.gun_dongusu?.baslangic);
let dayTick=Number.isFinite(configuredStartTick)?configuredStartTick:1000,lastDayAt=Date.now(),sleepDoneAt=0,sleepSerial=0;
const daySettings=()=>{const d=cfgNow().dunya_ayarlari?.gun_dongusu||{};return {tps:Math.max(1,Math.min(200,Number(d.tick_saniye)||20)),len:Math.max(1200,Math.min(240000,Number(d.gun_tick)||24000))}};
const players={},chat=[],chests={},edits=[],editsN=[],lastInfo={},netSnapshotCache=new Map(),MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.gif':'image/gif','.svg':'image/svg+xml','.mp3':'audio/mpeg','.ogg':'audio/ogg','.wav':'audio/wav','.json':'application/json; charset=utf-8'};let port=0,closing=false;const tps={};let tpN=0;
// Işınlanma yalnızca sunucu komutu/ölme ile olur; istemci onaylayana (ack) kadar tekrar gönderilir.
function teleport(id,x,y,z){const pl=players[id];if(!pl)return;pl.x=x;pl.y=y;pl.z=z;tps[id]={x,y,z,n:++tpN}}
function respawnP(id,msg){const v=players[id];if(!v||v.dead)return;delete v.sleep;sleepDoneAt=0;say('Sunucu',msg);v.health=0;v.dead=true} // ölü: istemci ölüm ekranını gösterir, 'respawn' eylemini bekler
function reviveP(id){const v=players[id];if(!v||!v.dead)return;v.dead=false;v.health=20;v.deaths=(v.deaths||0)+1;teleport(id,SPAWN.x,SPAWN.y,SPAWN.z)}
const ips=()=>{const a=[];for(const l of Object.values(os.networkInterfaces()))for(const i of l)if(i.family==='IPv4'&&!i.internal)a.push(i.address);return a.length?a:['localhost']};
function log(s){console.log(new Date().toLocaleTimeString('tr-TR'),s)}
function say(from,text){chatTotal++;chat.push({from,text,t:Date.now()});log(`[SOHBET] ${from}: ${text}`);if(chat.length>500)chat.shift()}
function resolve(sel,from){const live=Object.entries(players);if(sel==='@s')return [from];if(sel==='@a')return live.map(([id])=>id);if(sel==='@r')return live.length?[live[Math.floor(Math.random()*live.length)][0]]:[];const id=live.find(([id,p])=>p.name.toLowerCase()===sel.toLowerCase())?.[0];return id?[id]:[]}
// Admin yetkisi: sunucunun oluşturduğu tek kullanımlık localhost bağlantı anahtarıyla verilir.
let adminId=null;
const DEFAULT_COMMANDS={
 tp:{ad:'Işınlan',satir:'/tp',admin_olmayan:true,kod:`const [a,b]=api.args;\nif(!a){api.say('Kullanım: /tp [oyuncu|@a|@s|@r] [hedef|@s|@r]');}else if(b==='@a'){api.say('İkinci parametrede @a kullanılamaz.');}else{const src=api.resolve(a);if(!src.length)api.say('Oyuncu bulunamadı.');else if(!b){if(a==='@a')api.say('/tp @a için ikinci hedef gereklidir.');else{const d=api.players[src[0]];api.teleport(api.playerId,d.x,d.y,d.z);api.say(api.player.name+', '+d.name+' yanına ışınlandı.');}}else{const ds=api.resolve(b);if(!ds.length)api.say('Hedef oyuncu bulunamadı.');else{const d=api.players[ds[0]];for(const sid of src)api.teleport(sid,d.x,d.y,d.z);api.say(src.map(x=>api.players[x]?.name).filter(Boolean).join(', ')+' ışınlandı.');}}}`},
 gamemode:{ad:'Oyun Modu',satir:'/gamemode',admin_olmayan:false,kod:`const m=(api.args[0]||'').toLowerCase();\nif(['creative','c','yaratici','yaratıcı'].includes(m)){api.setGamemode(true);api.say(api.player.name+' oyun modunu Yaratıcı yaptı.');}else if(['survival','s','hayatta'].includes(m)){api.setGamemode(false);api.say(api.player.name+' oyun modunu Hayatta Kalma yaptı.');}else api.say('Kullanım: /gamemode creative | survival');`},
 gm:{ad:'Oyun Modu (kısa)',satir:'/gm',admin_olmayan:false,kod:`const m=(api.args[0]||'').toLowerCase();\nif(['creative','c','yaratici','yaratıcı'].includes(m)){api.setGamemode(true);api.say(api.player.name+' oyun modunu Yaratıcı yaptı.');}else if(['survival','s','hayatta'].includes(m)){api.setGamemode(false);api.say(api.player.name+' oyun modunu Hayatta Kalma yaptı.');}else api.say('Kullanım: /gm c | /gm s');`}
};
// ================= YÖNETİM KOMUTLARI (/list /op /deop /kick /ban /pardon) =================
const MOD_CMDS=['/op','/deop','/kick','/ban','/pardon'],ops=new Set(),kicked={};
let bans=[]; // yalnızca bellekte tutulur, sunucu kapanınca silinir
const low=x=>String(x||'').toLocaleLowerCase('tr'),opKey=p=>(p.dev||'')+'|'+low(p.name);
const tell=(to,text)=>{chatTotal++;chat.push({from:'Sunucu',text:String(text).slice(0,4500),t:Date.now(),to})};
const devOf=(req,q)=>String(getCookie(req,'bj_dev')||q?.dev||'').slice(0,64);
function findBan(ip,local,dev,name){return bans.find(b=>(b.dev&&b.dev===dev)||(b.ip&&!local&&b.ip===ip)||(name&&low(b.name)===low(name)))}
const banReply=(b,req)=>({kick:true,ban:{reason:b.reason,server:String(req.headers.host||'')}});
function listCmd(id,arg){
  const cfg=cfgNow(),kind=low(arg).replace(/ı/g,'i');
  const rows=o=>Object.entries(o||{}).map(([n,v])=>`${v.ad||v.anahtar||'?'}:${n}`);
  const mobs=()=>{const d=cfg.canlilar||{};return [...new Set(['cow','sheep',...Object.keys(d)])].map(k=>`${String(d[k]?.ad||(k==='cow'?'İnek':k==='sheep'?'Koyun':k)).replace(' (yerleşik)','')}:${k}`)};
  const groups={items:['EŞYALAR',()=>rows(cfg.esyalar)],blocks:['BLOKLAR',()=>rows(cfg.bloklar)],mobs:['MOBLAR',mobs],players:['OYUNCULAR',()=>Object.entries(players).map(([k,v])=>`${v.name}:${k}`)]};
  const keys=kind==='all'?Object.keys(groups):groups[kind]?[kind]:null;
  if(!keys){tell(id,'Kullanım: /list <items|blocks|mobs|players|all>');return}
  tell(id,keys.map(k=>`--- ${groups[k][0]} ---\n${groups[k][1]().join('\n')||'Liste boş.'}`).join('\n'));
}
// Hedefi ayırır: @a/@s/@r ya da (boşluklu olabilen) oyuncu adı; kalan metin uyarı/sebep olur
function pickTarget(rest,names){
  const sel=rest.split(/\s+/)[0].toLowerCase();
  if(['@a','@s','@r'].includes(sel))return{sel,extra:rest.slice(sel.length).trim()};
  const name=[...names].sort((a,b)=>b.length-a.length).find(n=>low(rest)===low(n)||low(rest).startsWith(low(n)+' '));
  return name?{name,extra:rest.slice(name.length).trim()}:{extra:''};
}
function modCommand(id,line,rest){
  if(!rest){tell(id,`Kullanım: ${line} <@a|@s|@r|isim>${line==='/kick'?' [uyarı]':line==='/ban'?' [sebep]':''}`);return}
  const rnd=a=>a.length?[a[Math.floor(Math.random()*a.length)]]:[];
  if(line==='/pardon'){
    const t=pickTarget(rest,bans.map(b=>b.name));
    const gone=t.sel==='@a'?[...bans]:t.sel==='@r'?rnd(bans):t.name?bans.filter(b=>low(b.name)===low(t.name)):[];
    if(!gone.length)return;
    bans=bans.filter(b=>!gone.includes(b));
    say('Sunucu',`${gone.map(b=>b.name).join(', ')} adlı oyuncunun banı açıldı.`);return;
  }
  const t=pickTarget(rest,Object.values(players).map(p=>p.name)),all=Object.keys(players);
  const safe=all.filter(k=>k!==adminId&&(line==='/op'||k!==id)); // sunucu sahibine dokunulamaz
  let ids=t.sel==='@a'?safe:t.sel==='@r'?rnd(safe):t.sel==='@s'?[id]:t.name?all.filter(k=>low(players[k].name)===low(t.name)):[];
  if(!ids.length){tell(id,'Oyuncu bulunamadı.');return}
  if(ids.includes(adminId)){if(line!=='/op')tell(id,'Sunucu sahibine bu komut uygulanamaz.');ids=ids.filter(k=>k!==adminId)}
  for(const k of ids){const v=players[k];
    if(line==='/op'){ops.add(opKey(v));v.admin=true;say('Sunucu',`${v.name} artık admin.`)}
    else if(line==='/deop'){ops.delete(opKey(v));v.admin=false;say('Sunucu',`${v.name} artık admin değil.`)}
    else{
      if(line==='/ban'){const b={name:v.name,reason:t.extra||'Belirtilmedi',dev:v.dev===players[adminId]?.dev?'':v.dev,ip:v.local?'':v.ip};
        bans=bans.filter(x=>low(x.name)!==low(v.name));bans.push(b);kicked[k]={kick:true,ban:{reason:b.reason,server:v.host}};say('Sunucu',`${v.name} banlandı. Sebep: ${b.reason}`)}
      else{kicked[k]={kick:true,warn:t.extra||'Sunucudan atıldın.'};say('Sunucu',`${v.name} sunucudan atıldı.`)}
      delete players[k];delete tps[k];netSnapshotCache.delete(k);
    }
  }
}
const esc=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const banPage=(reason,server)=>`<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>BeleJCraft</title></head><body style="background:#1b1b1b;color:#eee;font:18px system-ui;white-space:pre-wrap;padding:24px">BeleJCraft Sunucudan Atılma Nedeni:
Sebep: ${esc(reason)}
Sunucu Bilgileri: ${esc(server)}<script>let n=0;setInterval(()=>fetch('/info').then(()=>n=0).catch(()=>{if(++n>1)document.body.textContent=''}),2000)</script></body></html>`;

// /locate: sunucu tarafında oyuncu konumları ve deterministik dünya yapıları aranır.
function locatePlayer(target, fromId){
 const t=String(target||'').trim();
 if(!t)return 'Kullanım: /locate player <@s|@r|oyuncu adı>';
 let id=null;
 if(t.toLowerCase()==='@s')id=fromId;
 else if(t.toLowerCase()==='@r'){const a=Object.keys(players);if(a.length)id=a[Math.floor(Math.random()*a.length)]}
 else id=Object.keys(players).find(k=>low(players[k].name)===low(t));
 const p=id&&players[id];
 return p?`${p.name} konumu: X ${r2(p.x)}, Y ${r2(p.y)}, Z ${r2(p.z)}`:`Oyuncu bulunamadı: ${t}`;
}
function locateStructure(target, fromId){
 const cfg=cfgNow(),defs=cfg.yapilar&&typeof cfg.yapilar==='object'?cfg.yapilar:{};
 const entries=Object.entries(defs);
 if(!entries.length)return 'Bu dünyada tanımlı yapı bulunmuyor.';
 if(!target)return 'Yapılar: '+entries.map(([k,v])=>`${v.ad||k} (${k})`).join(', ')+' | Kullanım: /locate structure <yapı adı>';
 const q=low(target),found=entries.find(([k,v])=>low(k)===q||low(v.ad||'')===q)||entries.find(([k,v])=>low(k).includes(q)||low(v.ad||'').includes(q));
 if(!found)return `Yapı bulunamadı: ${target}. Yapıları görmek için /locate structure yaz.`;
 if(!SIM||!simCtx||typeof simCtx.locHash!=='function'||typeof simCtx.locHeight!=='function')return 'Dünya simülasyonu henüz hazır değil.';
 const [key,st]=found,origin=fromId&&players[fromId]||Object.values(players).sort((a,b)=>a.x*a.x+a.z*a.z-(b.x*b.x+b.z*b.z))[0];
 if(!origin)return 'Yapı aramak için en az bir oyuncu çevrimiçi olmalı.';
 const pcx=Math.floor(origin.x/16),pcz=Math.floor(origin.z/16),candidates=[];
 for(let ring=0;ring<=96;ring++)for(let dx=-ring;dx<=ring;dx++)for(let dz=-ring;dz<=ring;dz++){
  if(Math.max(Math.abs(dx),Math.abs(dz))!==ring)continue;
  const cx=pcx+dx,cz=pcz+dz;
  const chosen=entries[Math.floor(simCtx.locHash(cx*17.3,cz*29.1)*entries.length)];
  if(!chosen||chosen[0]!==key)continue;
  const chance=Math.max(0,Math.min(100,+st.siklik||0));
  if(simCtx.locHash(cx*91.7+SEED,cz*37.1-SEED)*100>=chance)continue;
  const bx=4+Math.floor(simCtx.locHash(cx+7,cz+3)*7),bz=4+Math.floor(simCtx.locHash(cx+2,cz+9)*7);
  const wx=cx*16+bx,wz=cz*16+bz,baseY=simCtx.locHeight(wx,wz);
  const izin=Array.isArray(st.spawn_bloklari)?st.spawn_bloklari.map(String):[];
  SIM.w.chunk(cx,cz);
  if(izin.length&&!izin.includes(String(SIM.w.get(wx,baseY,wz))))continue;
  const blocks=Array.isArray(st.bloklar)?st.bloklar:null;let matches=true;
  if(blocks&&blocks.length){
   for(const row of blocks){const x=wx+(+row[0]|0),y=baseY+1+(+row[1]|0),z=wz+(+row[2]|0),bid=Math.max(1,Math.min(255,+row[3]|0));if(SIM.w.get(x,y,z)!==bid){matches=false;break}}
  }else{const bid=Math.max(1,Math.min(255,+st.blok||3));for(let x=-1;x<=1&&matches;x++)for(let z=-1;z<=1;z++)if(SIM.w.get(wx+x,baseY+1,wz+z)!==bid){matches=false;break}}
  if(matches)candidates.push({x:wx,y:baseY+1,z:wz,d:Math.hypot(wx+.5-origin.x,wz+.5-origin.z)});
 }
 candidates.sort((a,b)=>a.d-b.d);const hit=candidates[0];
 return hit?`${st.ad||key} bulundu: X ${hit.x}, Y ${hit.y}, Z ${hit.z} (uzaklık: ${Math.round(hit.d)} blok)`:`${st.ad||key} arama alanında bulunamadı. Daha geniş bir alanda aramak için oyuncu konumuna yaklaş.`;
}
function locateCommand(fromId,args,consoleMode=false){
 const type=String(args.shift()||'').toLowerCase();let msg='';
 if(type==='player')msg=locatePlayer(args.join(' '),fromId);
 else if(type==='structure')msg=locateStructure(args.join(' ').replace(/^['"]|['"]$/g,''),fromId);
 else msg='Kullanım: /locate <player|structure> [oyuncu adı / yapı adı]';
 if(consoleMode)log(`[LOCATE] ${msg}`);else tell(fromId,msg);
}

function command(id,text){
 const p=players[id];if(!p)return;
 const parts=String(text||'').trim().split(/\s+/),line=(parts.shift()||'').toLowerCase();
 if(line==='/list'){listCmd(id,parts[0]);return}
 if(line==='/locate'){locateCommand(id,parts,false);return}
 const owner=adminId&&players[adminId]&&Date.now()-(players[adminId].t||0)<4000;
 if(!owner){say('Sunucu','Bu sunucuda admin bulunmadığı için komutlar kullanılamaz.');return}
 if(line==='/time'){if(!p.admin){tell(id,'Bu komutu kullanmak için admin olmalısın.');return}const a=parts.map(x=>String(x).toLowerCase()),times={day:1000,moon:6000,night:13000,midnight:18000},labels={day:'Sabah',moon:'Öğlen',night:'Gece',midnight:'Gece yarısı'};if(a[0]!=='set'||!Object.prototype.hasOwnProperty.call(times,a[1])){tell(id,'Kullanım: /time set day | moon | night | midnight');return}dayTick=times[a[1]]%daySettings().len;say('Sunucu',`${p.name} oyun zamanını ${labels[a[1]]} olarak ayarladı.`);return}
 if(MOD_CMDS.includes(line)){if(!p.admin){tell(id,'Bu komutu kullanmak için admin olmalısın.');return}modCommand(id,line,String(text).trim().slice(line.length).trim());return}
 const raw=cfgNow().komutlar,defs=raw&&typeof raw==='object'?raw:DEFAULT_COMMANDS;
 const entry=Object.values(defs).find(v=>String(v?.satir||v?.cagirma_satiri||'').trim().split(/\s+/)[0].toLowerCase()===line);
 if(!entry){say('Sunucu',`Bilinmeyen komut: ${line}`);return}
 if(!p.admin&&!entry.admin_olmayan){say('Sunucu','Bu komutu kullanmak için admin olmalısın.');return}
 const safePlayers={};for(const[k,v]of Object.entries(players))safePlayers[k]={name:v.name,x:v.x,y:v.y,z:v.z};
 const api={playerId:id,player:{name:p.name,x:p.x,y:p.y,z:p.z,creative:!!p.cr},args:parts,players:safePlayers,
  say:m=>say('Sunucu',String(m??'').slice(0,500)),
  resolve:sel=>resolve(String(sel||''),id),
  teleport:(who,x,y,z)=>{if(players[who]&&[x,y,z].every(v=>Number.isFinite(Number(v))))teleport(who,Number(x),Number(y),Number(z))},
  setGamemode:value=>{p.cr=!!value}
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
const CLOUD=process.env.BELEJ_CLOUD==='1',PUBLIC=CLOUD||process.argv.includes('--public')||process.env.BELEJ_PUBLIC==='1',crypto=require('crypto'),{spawn}=require('child_process');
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
  try{tunnelProc=spawn(fs.existsSync(local)?local:'cloudflared',['tunnel','--no-autoupdate','--protocol','http2','--url',`http://127.0.0.1:${port}`],{windowsHide:true})}catch(e){bad(e.message);return}
  tunnelProc.on('error',e=>bad(e.code==='ENOENT'?'cloudflared bulunamadı':e.message));
  const scan=d=>{const m=String(d).match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/);if(m&&!found){found=true;banner(m[0])}};
  tunnelProc.stdout.on('data',scan);tunnelProc.stderr.on('data',scan);
  tunnelProc.on('exit',c=>{if(!closing){bad('tünel kapandı, kod '+c);if(found)log('Tünel kapandı (kod '+c+'). Sunucuyu yeniden başlat.')}});
  setTimeout(()=>bad('tünel 45 sn içinde açılmadı'),45000)}

// Sunucu konsolundan sohbet mesajı ve oyun komutları.
function serverConsoleLine(raw){
 const line=String(raw||'').trim();if(!line)return;
 if(line.startsWith('/')){
  const parts=line.split(/\s+/),cmd=(parts.shift()||'').toLowerCase();
  if(cmd==='/locate'){locateCommand(null,parts,true);return}
  if(cmd==='/list'){
   const kind=parts[0]||'all',cfg=cfgNow(),groups={
    items:Object.entries(cfg.esyalar||{}).map(([k,v])=>`${v.ad||'?'}:${k}`),
    blocks:Object.entries(cfg.bloklar||{}).map(([k,v])=>`${v.ad||'?'}:${k}`),
    mobs:Object.entries(cfg.canlilar||{}).map(([k,v])=>`${v.ad||k}:${k}`),
    players:Object.values(players).map(v=>`${v.name}: ${r2(v.x)}, ${r2(v.y)}, ${r2(v.z)}`)
   };
   const keys=kind==='all'?Object.keys(groups):[kind];
   if(keys.some(k=>!groups[k])){log('Kullanım: /list <items|blocks|mobs|players|all>');return}
   for(const k of keys)log(`[${k.toUpperCase()}]\n${groups[k].join('\n')||'Liste boş.'}`);return;
  }
  log(`Konsol komutu tanınmadı: ${cmd}`);return;
 }
 say('Sunucu',line.slice(0,200));
}
try{const readline=require('readline');const rl=readline.createInterface({input:process.stdin,output:process.stdout,terminal:!!process.stdin.isTTY});
 rl.on('line',serverConsoleLine);if(process.stdin.isTTY){rl.setPrompt('> ');rl.prompt();rl.on('line',()=>rl.prompt())}}
catch(e){log('Konsol giriş sistemi başlatılamadı: '+e.message)}

process.on('uncaughtException',e=>console.log('Hata:',e.message));


// ================= SENKRON ÇEKİRDEĞİ (HTTP /sync ve WebSocket ortak kullanır) =================
let chatTotal=0,chestVer=1,chestsJson='{}';
function chatFor(cs,id){const have=Number(cs);const n=Number.isFinite(have)&&have>=0?Math.min(40,Math.max(0,chatTotal-have)):40;return n?chat.slice(Math.max(0,chat.length-n)).filter(m=>!m.to||m.to===id):[]}
const r2=v=>Math.round(v*100)/100;
function syncCore(q,local,req){
const now=Date.now();
 if(closing)return {kick:true};
 const owns=local&&q.ownerKey===OWNER_TOKEN,dev=devOf(req,q),ip=clientIp(req);
 if(q.id){if(kicked[q.id])return kicked[q.id];const b=!owns&&findBan(ip,local,dev,String(q.name||'').trim().slice(0,16));if(b){delete players[q.id];return banReply(b,req)}}
 if(q.id){const id=String(q.id),old=players[id];if(old&&now-old.t>4000)delete old.sleep;const name=String(q.name||'Oyuncu').trim().slice(0,16)||'Oyuncu';
 // Hesap doğrulama (şifre isteniyorsa isim+şifre, değilse isim)
 if(!old){
   const auth=WorldsApi.authPlayer(name,q.password||'',requirePassword);
   if(!auth.ok)return {kick:true,reason:auth.msg||'Giriş reddedildi'};
   q._restored=auth.data||null;
 }
 if(tps[id]&&Number(q.ack)>=tps[id].n)delete tps[id];const tp=tps[id];
 const rest=q._restored;
 players[id]={...(old||{}),name,x:tp?tp.x:(old?.sleep?old.x:(rest?rest.x:Number(q.x)||0)),y:tp?tp.y:(old?.sleep?old.y:(rest?rest.y:Number(q.y)||0)),z:tp?tp.z:(old?.sleep?old.z:(rest?rest.z:Number(q.z)||0)),yaw:Number(q.yaw)||(rest?rest.yaw:0)||0,pitch:Number(q.pitch)||(rest?rest.pitch:0)||0,sneak:!!q.sneak,swg:Number(q.swg)||0,health:old?.health??(rest&&rest.health!=null?rest.health:20),t:now,held:q.held||0};const PL=players[id];Object.assign(PL,{dev,ip,local,host:String(req.headers.host||'')});PL.sel=Math.max(0,Math.min(8,(+q.sel)|0));if(q.dim!==undefined)PL.dim=(+q.dim)|0;else if(PL.dim===undefined)PL.dim=0;
 if(!old){PL.cr=!!(rest&&rest.cr);if(rest&&Array.isArray(rest.inv))PL.inv=rest.inv;if(rest&&Array.isArray(rest.arm))PL.arm=rest.arm;PL._spawnRestored=!!rest}
 // oyun modu yalnızca sunucunun admin komutuyla değiştirilir (ilk girişte kayıtlı creative hariç)
 const cur=players[adminId];
 if(local&&q.ownerKey===OWNER_TOKEN&&(adminId===id||!cur||now-cur.t>4000)){if(adminId!==id)log(`[ADMIN] ${name} sunucu sahibi olarak doğrulandı`);adminId=id}
 PL.admin=adminId===id||ops.has(opKey(PL));
 if(Array.isArray(q.arm))PL.arm=q.arm.slice(0,4).map(a=>Array.isArray(a)&&+a[0]>0?[Math.floor(+a[0]),1,Math.max(0,Math.floor(+a[2]||0))]:0);
 PL.recent=PL.recent||[];PL.pend=PL.pend||[];PL.wv=PL.wv||0;
 {const ack=Number(q.wv)||0;PL.pend=PL.pend.filter(p=>p.v>ack); // istemcinin onayladığı yamalar düşer
  if(Array.isArray(q.inv)&&q.inv.length===36&&(ack>=PL.wv||!PL.inv))acceptInv(PL,q.inv,cfgNow()); // eski görüntü, bekleyen sunucu yamalarını ezmesin
  if(PL.inv)PL.held=heldId(PL)}
 if(!old){
   // Yalnızca sunucunun otomatik açtığı localhost sekmesinden gelen ilk katılımcı
   // tek kullanımlık anahtarla admin olabilir. IP/link ile katılanlar olamaz.
   say('Sunucu',`${name} Oyuna Katıldı`);
 }
 if(q.chests&&typeof q.chests==='object'){const cj=JSON.stringify(q.chests);if(cj!=='{}'){Object.assign(chests,q.chests);const nj=JSON.stringify(chests);if(nj!==chestsJson){chestsJson=nj;chestVer++}}}for(const e of q.edits||[])if(Array.isArray(e)&&e.length>=4&&e.length<=5&&e.slice(0,4).every(Number.isFinite)){const ed=e.length>4?(+e[4]|0):((players[id]&&players[id].dim)|0);const prev=(ed===0&&SIM)?SIM.w.get(e[0],e[1],e[2]):0;const row=[+e[0],+e[1],+e[2],+e[3],ed];(ed===1?editsN:edits).push(row);if(ed===0&&SIM)SIM.w.set(e[0],e[1],e[2],e[3]);if((prev===37||prev===38)&&e[3]===0){for(const sp of Object.values(players)){if(!sp.sleep)continue;const dx=Math.abs(sp.sleep.x-e[0]),dy=Math.abs(sp.sleep.y-e[1]),dz=Math.abs(sp.sleep.z-e[2]);if(dy===0&&dx+dz<=1){delete sp.sleep;sleepDoneAt=0;note(Object.keys(players).find(k=>players[k]===sp),'Yatak kırıldı; uyandırıldın.')}}}PL.recent.push({x:e[0],y:e[1],z:e[2],prev,now:e[3],t:now})} // önceki blok kaydedilir: aşınma yalnızca gerçekten kırılmış bloklar için
 if(PL.recent.length>64)PL.recent.splice(0,PL.recent.length-64);
 if(!lastInfo[id]||now-lastInfo[id]>1000){lastInfo[id]=now;log(`[OYUNCU] ${name} | XYZ ${players[id].x.toFixed(1)}, ${players[id].y.toFixed(1)}, ${players[id].z.toFixed(1)} | Yön: ${players[id].yaw.toFixed(2)} | Elde: ${players[id].held} | Can: ${players[id].health}`)}
 for(const m of q.say||[]){const t=String(m).slice(0,200);if(!t)continue;if(t.startsWith('/'))command(id,t);else say(name,t)}
 if(kicked[id])return kicked[id]; // kendini atan/banlayan
 for(const a of q.actions||[]){const cfgH=cfgNow(),me=players[id];if(a.type==='sleep'){const ds=daySettings(),phase=dayTick/ds.len;const bx=Math.floor(a.x),by=Math.floor(a.y),bz=Math.floor(a.z),bed=SIM?.w?.get(bx,by,bz),dirs=[[1,0],[-1,0],[0,1],[0,-1]],paired=!!SIM&&dirs.some(([dx,dz])=>SIM.w.get(bx+dx,by,bz+dz)===(bed===37?38:37));if(dayTick>=12542&&dayTick<23460&&(bed===37||bed===38)&&paired&&!me.dead){me.sleep={x:bx,y:by,z:bz,at:now};}}else if(a.type==='wake'){delete me.sleep;sleepDoneAt=0;}else if(a.type==='hit'&&players[a.target]&&a.target!==id&&EsyaLib.isWeapon(cfgH,heldId(me))&&!players[a.target].dead&&!me.dead&&now-(me.lastHit||0)>=400){const v=players[a.target],dx=v.x-me.x,dz=v.z-me.z,dist=Math.hypot(dx,v.y-me.y,dz),aim=-Math.sin(me.yaw)*dx-Math.cos(me.yaw)*dz;if(dist<=3.2&&aim>0){me.lastHit=now;const dmg=armorCut(v,EsyaLib.weaponDamage(cfgH,heldId(me))); // hasar istemciden DEĞİL, sunucudaki eşya kaydından gelir
  applyWear(id,me,'saldiri');v.health=Math.max(0,(v.health??20)-dmg);log(`[OYUNCU] ${name} -> ${v.name} | Hasar: ${dmg} | Can: ${v.health}`);knock(v,-Math.sin(me.yaw),-Math.cos(me.yaw));if(v.health<=0)respawnP(a.target,`${v.name}, ${name} tarafından öldürüldü.`)}}}
 }
 for(const a of q.actions||[])if(q.id&&players[String(q.id)])mobAct(String(q.id),a,players[String(q.id)]);
 for(const[id,p]of Object.entries(players))if(now-p.t>12000){say('Sunucu',`${p.name} Oyundan Ayrıldı`);delete players[id];delete tps[id];netSnapshotCache.delete(id)}
 const active=Object.values(players).filter(p=>now-p.t<4000&&!p.dead),allSleeping=active.length>0&&active.every(p=>p.sleep);if(allSleeping){if(!sleepDoneAt)sleepDoneAt=now;if(now-sleepDoneAt>=5000){const ds=daySettings();dayTick=1000;for(const p of active)delete p.sleep;sleepDoneAt=0;sleepSerial++;}}else sleepDoneAt=0;
 const since=Math.max(0,Number(q.since)||0),result={kb:takeKb(q.id),seed:SEED,dayTick,sleepSerial,sleeping:!!players[q.id]?.sleep,mobs:syncSnapshots(q.id,players[q.id],now).mobs,give:take(q.id),deaths:players[q.id]?.deaths||0,players:pubPlayers(),inv:players[q.id]?.pend||[],wv:players[q.id]?.wv||0,notes:takeNotes(q.id),chat:chatFor(q.cs,q.id),ct:chatTotal,health:players[q.id]?.health??20,dead:!!players[q.id]?.dead,admin:!!players[q.id]?.admin,commandReady:!!(adminId&&players[adminId]&&now-(players[adminId].t||0)<4000),cr:!!players[q.id]?.cr,items:syncSnapshots(q.id,players[q.id],now).items,...(Number(q.cv)===chestVer?{}:{chests}),cv:chestVer,edits:(()=>{const d=(players[q.id]&&players[q.id].dim)|0;const src=d===1?editsN:edits;return src.slice(since)})(),n:(()=>{const d=(players[q.id]&&players[q.id].dim)|0;return (d===1?editsN:edits).length})(),tp:tps[q.id]||null};return result
}

function handler(req,res){
res.setHeader('Access-Control-Allow-Origin','*');
res.setHeader('Access-Control-Allow-Headers','Content-Type, X-Auth');
res.setHeader('Access-Control-Allow-Methods','GET,POST,OPTIONS');
res.setHeader('X-Content-Type-Options','nosniff');
res.setHeader('X-Frame-Options','DENY');
res.setHeader('Referrer-Policy','no-referrer');
res.setHeader('Permissions-Policy','camera=(), microphone=(), geolocation=()');
if(req.method==='OPTIONS'){res.end();return}
 {const b=findBan(clientIp(req),isLocal(req),devOf(req));
  if(b){res.statusCode=403;res.setHeader('Cache-Control','no-store');const api=req.url==='/info'||req.url==='/sync';
   res.setHeader('Content-Type',api?'application/json':'text/html; charset=utf-8');res.end(api?JSON.stringify(banReply(b,req)):banPage(b.reason,req.headers.host||''));return}}
 if(PUBLIC&&req.method==='POST'&&req.url==='/__auth'){authRoute(req,res);return}
 if(!authed(req)){res.statusCode=401;if(req.url==='/info'||req.url==='/sync'){res.setHeader('Content-Type','application/json');res.end(JSON.stringify({auth:true}))}else{res.setHeader('Content-Type','text/html; charset=utf-8');res.setHeader('Cache-Control','no-store');res.end(LOGIN)}return}
 if(req.url==='/info'){res.end(JSON.stringify({seed:SEED,urls:ips().map(i=>`http://${i}:${port}`),world:activeWorldName||null,requirePassword:!!requirePassword,ready:!!worldReady}));return}
 if(req.method==='POST'&&req.url==='/sync'){let body='';req.on('data',d=>{body+=d;if(body.length>5e6)req.destroy()});req.on('end',()=>{let q={};try{q=JSON.parse(body)}catch{}const out=syncCore(q,isLocal(req),req);res.setHeader('Content-Type','application/json');res.end(JSON.stringify(out))});return}
 // --- Dünya / sunucu kayıt API ---
 let urlPath;try{urlPath=decodeURIComponent((req.url||'/').split('?')[0])}catch{res.statusCode=400;res.end();return}
 if(urlPath.startsWith('/api/worlds')){
   // Kurulum (setup) ve yerel: herkese; PUBLIC'te sadece yerel veya kimliği doğrulanmış
   if(PUBLIC&&!isLocal(req)&&!authed(req)){res.statusCode=401;res.end(JSON.stringify({ok:false,msg:'Yetkisiz'}));return}
   WorldsApi.handle(req,res,urlPath);return}
 if(urlPath==='/api/setup'&&req.method==='POST'&&isLocal(req)){
   let body='';req.on('data',d=>{body+=d});req.on('end',()=>{
     let q={};try{q=JSON.parse(body)}catch{res.statusCode=400;res.end(JSON.stringify({ok:false,msg:'JSON'}));return}
     try{
       const name=WorldsApi.safe(q.name);if(!name){res.statusCode=400;res.end(JSON.stringify({ok:false,msg:'Dünya ismi zorunlu'}));return}
       requirePassword=!!q.requirePassword;
       let data=WorldsApi.loadWorld(name);
       if(!data){
         data=WorldsApi.createWorld(name,q.seed);
       }
       applyWorldData(data);
       WorldsApi.saveServer(name,{name,seed:SEED,requirePassword,edits:edits.slice(),dayTick,savedAt:Date.now()});
       worldReady=true;activeWorldName=name;
       const ownerUrl=`http://localhost:${port}/?__owner=${OWNER_TOKEN}`;
       res.setHeader('Content-Type','application/json');
       res.end(JSON.stringify({ok:true,ownerUrl,seed:SEED,name,requirePassword}));
       log(`[DÜNYA] "${name}" yüklendi (seed=${SEED}, şifre=${requirePassword?'açık':'kapalı'})`);
     }catch(e){res.statusCode=400;res.end(JSON.stringify({ok:false,msg:String(e.message||e)}))}
   });return}
 if(urlPath==='/setup'||urlPath==='/setup.html'){
   res.setHeader('Content-Type','text/html; charset=utf-8');res.end(SETUP_HTML);return}
 // --- Statik dosya sunumu (PUBLIC modda sıkı beyaz liste: sadece oyun istemcisinin ihtiyaç duyduğu dosyalar) ---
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
    /^js\/(intro|gorsel|esya|world|mobs|net|icons|mobview|audio|main|ui|worldsave|updater)\.js$/.test(rel) ||
    rel==='gorseller/gorseller.json' ||
    /^gorseller\/.+\.(?:png|jpe?g|webp|gif|mp3|ogg|wav|m4a|aac)$/i.test(rel);
  if(!allow){res.statusCode=404;res.end('404');return}
}
if(fs.existsSync(file)&&fs.statSync(file).isDirectory()){
  file=path.join(file,'index.html');
  // PUBLIC'te dizin -> index.html zaten allow listesinde
}
serveFile(req,res,file)}
// Statik dosyalar: bellekte tutulur, ETag ile 304 döner (tarayıcı her yenilemede yeniden indirmez), metin dosyaları gzip'lenir.
const FCACHE=new Map(),zlib=require('zlib'),ZIP_EXT=new Set(['.html','.js','.css','.json','.svg']);
function serveFile(req,res,file){let st;try{st=fs.statSync(file)}catch{res.statusCode=404;res.end('404');return}
  let c=FCACHE.get(file);
  if(!c||c.m!==st.mtimeMs||c.size!==st.size){let d;try{d=fs.readFileSync(file)}catch{res.statusCode=404;res.end('404');return}
    const ext=path.extname(file).toLowerCase();
    c={m:st.mtimeMs,size:st.size,d,gz:ZIP_EXT.has(ext)&&d.length>512?zlib.gzipSync(d,{level:9}):null,etag:'"'+crypto.createHash('md5').update(d).digest('hex').slice(0,16)+'"',type:MIME[ext]||'application/octet-stream'};
    if(FCACHE.size>400)FCACHE.clear();FCACHE.set(file,c)}
  res.setHeader('ETag',c.etag);res.setHeader('Cache-Control','no-cache'); // her seferinde doğrula, değişmediyse 304 (gövde yok)
  res.setHeader('Content-Type',c.type);res.setHeader('Vary','Accept-Encoding');
  if(req.headers['if-none-match']===c.etag){res.statusCode=304;res.end();return}
  if(c.gz&&/\bgzip\b/.test(req.headers['accept-encoding']||'')){res.setHeader('Content-Encoding','gzip');res.setHeader('Content-Length',c.gz.length);res.end(c.gz)}
  else{res.setHeader('Content-Length',c.d.length);res.end(c.d)}}
const srv=http.createServer(handler);let firstTry=true;
srv.on('error',e=>{if(e.code==='EADDRINUSE')start();else log(e.message)});
srv.on('listening',()=>{
  const setupUrl=`http://localhost:${port}/setup`;
  const ownerUrl=`http://localhost:${port}/?__owner=${OWNER_TOKEN}`;
  console.log('\n=== BELEJCRAFT SUNUCUSU ===');
  console.log(`Kurulum: ${setupUrl}`);
  console.log(`Yönetici (kurulumdan sonra): ${ownerUrl}`);
  ips().forEach(i=>console.log(`Adres: http://${i}:${port}`));
  console.log('Sunucu konsolu: sohbet, oyuncu hareketleri ve savaş olayları burada görünür. Ctrl+C: kapat.\n');
  if(CLOUD){banner('(barındırıcının verdiği adres)');return}
  if(PUBLIC)startTunnel();
  exec((process.platform==='win32'?'start "" ':process.platform==='darwin'?'open ':'xdg-open ')+`\"${setupUrl}\"`);
});

// ================= WEBSOCKET (bağımlılıksız) =================
// HTTP yoklaması (saniyede 10 istek, her biri ayrı tünel gidiş-dönüşü) yerine tek kalıcı bağlantı. Aynı syncCore kullanılır.
const WS_GUID='258EAFA5-E914-47DA-95CA-C5AB0DC85B11';
function wsSend(sock,str){if(sock.destroyed)return;const p=Buffer.from(str,'utf8'),n=p.length;let h;
  if(n<126)h=Buffer.from([0x81,n]);else if(n<65536){h=Buffer.alloc(4);h[0]=0x81;h[1]=126;h.writeUInt16BE(n,2)}else{h=Buffer.alloc(10);h[0]=0x81;h[1]=127;h.writeBigUInt64BE(BigInt(n),2)}
  sock.write(Buffer.concat([h,p]))}
srv.on('upgrade',(req,sock)=>{
  const u=new URL(req.url,'http://x');
  const tok=u.searchParams.get('t')||req.headers['x-auth']||getCookie(req,'bj');
  const ok=u.pathname==='/ws'&&req.headers.upgrade&&/websocket/i.test(req.headers.upgrade)&&req.headers['sec-websocket-key']&&(!PUBLIC||isLocal(req)||(tok&&tokens.has(tok)));
  if(!ok){sock.end('HTTP/1.1 401 Unauthorized\r\nConnection: close\r\n\r\n');return}
  const acc=crypto.createHash('sha1').update(req.headers['sec-websocket-key']+WS_GUID).digest('base64');
  sock.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: '+acc+'\r\n\r\n');
  sock.setNoDelay(true);sock.setKeepAlive(true,15000);
  const local=isLocal(req);let buf=Buffer.alloc(0),frag=[],fragLen=0;
  const msg=text=>{let q;try{q=JSON.parse(text)}catch{return}const out=syncCore(q,local,req);wsSend(sock,JSON.stringify(out))};
  sock.on('data',d=>{buf=Buffer.concat([buf,d]);
    for(;;){if(buf.length<2)return;const b0=buf[0],b1=buf[1],op=b0&15,fin=b0&128,masked=b1&128;let len=b1&127,off=2;
      if(len===126){if(buf.length<4)return;len=buf.readUInt16BE(2);off=4}else if(len===127){if(buf.length<10)return;len=Number(buf.readBigUInt64BE(2));off=10}
      if(len>5e6){sock.destroy();return}
      if(buf.length<off+(masked?4:0)+len)return;
      let pl=buf.subarray(off+(masked?4:0),off+(masked?4:0)+len);
      if(masked){const k=buf.subarray(off,off+4),o=Buffer.alloc(len);for(let i=0;i<len;i++)o[i]=pl[i]^k[i&3];pl=o}
      buf=buf.subarray(off+(masked?4:0)+len);
      if(op===8){sock.end(Buffer.from([0x88,0]));return}
      if(op===9){sock.write(Buffer.concat([Buffer.from([0x8a,pl.length]),pl]));continue}
      if(op===1||op===0){frag.push(pl);fragLen+=pl.length;if(fragLen>5e6){sock.destroy();return}if(fin){const t=Buffer.concat(frag).toString('utf8');frag=[];fragLen=0;msg(t)}}}});
  sock.on('error',()=>{});
});
function start(){port=PUBLIC&&firstTry?(+process.env.PORT||25565):1024+Math.floor(Math.random()*8976);firstTry=false;srv.listen(port,'0.0.0.0')}
log('[ADMIN] İlk localhost bağlantısı tek kullanımlık bağlantı anahtarıyla admin olabilir.');
start();
function stop(){if(closing)return;closing=true;try{persistActiveWorld()}catch{}for(const p of Object.values(players)){try{WorldsApi.savePlayerData(p.name,{x:p.x,y:p.y,z:p.z,yaw:p.yaw,pitch:p.pitch,inv:p.inv,arm:p.arm,health:p.health,cr:!!p.cr,sel:p.sel})}catch{}say('Sunucu',`${p.name} Oyundan Ayrıldı`)}log('Sunucu kapatılıyor.');try{tunnelProc&&tunnelProc.kill()}catch{}srv.close(()=>process.exit(0));setTimeout(()=>process.exit(0),1500)}process.on('SIGINT',stop);process.on('SIGTERM',stop);
setInterval(()=>{if(!closing&&activeWorldName)try{persistActiveWorld()}catch{}},60000);

// ---- Moblar: js/world.js + js/mobs.js ortak kodu sunucuda çalışır (herkes aynı hayvanları görür)
const vm=require('vm'),give={};let SIM=null,evT=0,SEED=Math.floor(Math.random()*1e6),SPAWN={x:.5,y:40,z:.5},simCtx=null,simSrc='';
const take=id=>{const g=give[id]||[];delete give[id];return g};
function reinitSim(seed){
  SEED=Number.isFinite(+seed)?Math.floor(+seed):Math.floor(Math.random()*1e6);
  let gameCfg={};try{gameCfg=JSON.parse(fs.readFileSync(path.join(__dirname,'gorseller','gorseller.json'),'utf8'))}catch(e){}
  simCtx=vm.createContext({Math,console,THREE:{},TILES:1,GORSEL:{cfg:gameCfg}});
  if(!simSrc)simSrc=['world','mobs'].map(f=>fs.readFileSync(path.join(__dirname,'js',f+'.js'),'utf8')).join('\n');
  SIM=vm.runInContext(simSrc+';setSeed('+SEED+');new MobSim(new World())',simCtx);
  // Sunucuda mob doğma kontrolleri henüz yüklenmemiş chunk'ları üretmesin.
  SIM.noSpawnChunkGen=true;
  simCtx.locHash=vm.runInContext('(x,z)=>hash(x,z)',simCtx);simCtx.locHeight=vm.runInContext('(x,z)=>height(x,z)',simCtx);
  SPAWN=vm.runInContext('findSpawn()',simCtx);
  log('Dünya tohumu: '+SEED);
}
try{reinitSim(SEED)}catch(e){console.log('Mob sistemi başlamadı:',e.message)}
setInterval(()=>{if(closing)return;const now=Date.now(),dt=Math.min(.25,Math.max(0,(now-lastDayAt)/1000));lastDayAt=now;const ds=daySettings();dayTick=(dayTick+dt*ds.tps)%ds.len;},50);
setInterval(()=>{if(!SIM||closing)return;const now=Date.now(),ps=Object.entries(players).filter(([,p])=>now-p.t<4000).map(([id,p])=>({id,x:p.x,y:p.y,z:p.z,cr:!!p.cr}));if(++itT>200){itT=0;const t=Date.now();ITEMS_S=ITEMS_S.filter(it=>t-it.t0<300000)}
  if(ps.length){SIM.night=dayTick>=12542&&dayTick<23460;SIM.step(.05,ps);for(const b of SIM.booms)boomS(b);for(const a of SIM.attacks||[]){const v=players[a.playerId];if(!v||v.dead||v.cr)continue;const m=SIM.mobs.find(x=>x.id===a.mobId);if(m)knock(v,v.x-m.x,v.z-m.z);hurtP(a.playerId,armorCut(v,a.damage),'Bir canlı tarafından öldürüldün.')}if(++evT>100){evT=0;SIM.w.evict(ps.map(p=>[Math.floor(p.x/16),Math.floor(p.z/16)]),16)}}},50);
function pubPlayers(){const o={};for(const[k,v]of Object.entries(players))o[k]={name:v.name,x:r2(v.x),y:r2(v.y),z:r2(v.z),yaw:r2(v.yaw),pitch:r2(v.pitch),sneak:!!v.sneak,swg:v.swg,health:v.health,held:v.held,arm:v.arm,dead:v.dead,deaths:v.deaths,sleep:!!v.sleep,t:v.t};return o}
function armorCut(v,dmg){const c=cfgNow(),pts=(v.arm||[]).reduce((t,a)=>t+(a?Number(EsyaLib.rec(c,a[0])?.zirh_puan)||0:0),0);return Math.max(.5,dmg*(1-Math.min(.8,pts*.04)))}
// (dx,dz): vuruş yönü. İstemci bir sonraki yanıtta uygular.
function knock(v,dx,dz){const l=Math.hypot(dx,dz);if(v&&!v.dead&&l>.001)v.kb={x:dx/l*8,y:6,z:dz/l*8}}
function takeKb(id){const v=players[id],k=v?.kb;if(k)delete v.kb;return k}
function hurtP(id,dmg,msg){const v=players[id];if(v.dead||v.cr)return;v.health=Math.max(0,(v.health??20)-dmg);if(v.health<=0)respawnP(id,msg)}
function boomS(o){for(const e of o.changes){edits.push(e);const k=e[0]+','+e[1]+','+e[2];if(!e[3]&&chests[k]){for(const i of chests[k])if(i)spawnItem(i.id,i.n,i.d||0,e[0]+.5,e[1]+.5,e[2]+.5,0,2.5,0,.5);delete chests[k];chestsJson=JSON.stringify(chests);chestVer++}}
  for(const[i,n,d=0,x,y,z]of o.drops)spawnItem(i,n,d,x,y,z,(Math.random()-.5)*3,3,(Math.random()-.5)*3,.5);
  for(const r of o.players){const v=players[r.id];if(!v||v.dead||v.cr)continue;if(r.kx||r.kz)knock(v,r.kx,r.kz);hurtP(r.id,armorCut(v,r.damage),'TNT patlamasında öldün.')}}
function mobAct(id,a,p){
  if(a.type==='ignite'){const x=Math.floor(+a.x),y=Math.floor(+a.y),z=Math.floor(+a.z);if(SIM&&!p.dead&&heldId(p)===160&&Math.hypot(x-p.x,y-p.y,z-p.z)<8&&SIM.w.get(x,y,z)===39){SIM.ignite(x,y,z);edits.push([x,y,z,40,0])}return}
  if(a.type==='portal'){
    // Boyut geçişi: istemci hedefi gönderir, sunucu oyuncu dim bilgisini günceller
    if(p.dead)return;const to=(+a.to)|0;if(to!==0&&to!==1)return;
    p.dim=to;const tx=+a.tx||0,ty=+a.ty||32,tz=+a.tz||0;
    p.x=tx+.5;p.y=ty;p.z=tz+.5;
    note(id, to===1?'Nether boyutuna geçildi':'Dünya boyutuna geçildi');
    // portal yanıtı bir sonraki tick'te tp ile gider
    tps[id]={x:p.x,y:p.y,z:p.z,n:++tpN,portal:{dim:to,x:p.x,y:p.y,z:p.z}};
    log(`[PORTAL] ${p.name} -> dim ${to} @ ${tx},${ty},${tz}`);
    return}
  if(a.type==='portal_light'){
    // Ateşleme istemcide portal oluşturur; sunucu gelen blok editlerini dim ile kaydeder
    return}

  if(a.type==='mobhit'&&SIM){if(p.dead)return;const m=SIM.mobs.find(x=>x.id===a.id);if(!m)return;if(Math.hypot(m.x-p.x,m.y+.5-(p.y+1.2),m.z-p.z)>4.5)return;
    const now=Date.now();if(now-(p.lastMob||0)<350)return;p.lastMob=now;
    const dmg=EsyaLib.weaponDamage(cfgNow(),heldId(p));applyWear(id,p,'saldiri');const d=SIM.hit(m,dmg,p.x,p.z);if(d)d.forEach(([i,n,dur=0])=>spawnItem(i,n,dur,m.x,m.y+.4,m.z,(Math.random()-.5)*3,3,(Math.random()-.5)*3,.5))}
  else if(a.type==='wear')wearAct(id,a,p);
  else if(a.type==='use_liquid')liquidAct(id,a,p);
  else if(a.type==='hurt'){if(!p.cr)hurtP(id,Math.min(20,Math.max(0,+a.amount||0)),`${p.name} öldü.`);}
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
// Mob/eşya listeleri her 100 ms'lik oyuncu paketinde yeniden taranmasın.
// 180 ms önbellek hareketleri akıcı tutarken kalabalık dünyalarda sunucu CPU'sunu azaltır.
function syncSnapshots(id,p,now=Date.now()){if(!p)return{mobs:[],items:[]};let c=netSnapshotCache.get(id);if(!c||now-c.at>=180){c={at:now,mobs:SIM?SIM.list(p):[],items:itemsFor(p)};netSnapshotCache.set(id,c)}return c}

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
    // sivi_tuketmez (cam şişe): kaynak sıvı silinmez
    if(!r.sivi_tuketmez){SIM.w.set(x,y,z,0);edits.push([x,y,z,0])}
    commit(id,p,plan.patches);log(`[SIVI] ${p.name} ${x},${y},${z} sıvı #${b} aldı -> ${itemName(cfg,plan.item)}${r.sivi_tuketmez?' (kaynak kaldı)':''}`)}
  else if(a.mode==='place'){const fi=EsyaLib.filledInfo(cfg,s.id);if(!fi)return fail(REASON.dolu_kap_degil);
    if(SIM.w.get(x,y,z)!==0)return fail('Sıvı buraya bırakılamaz');
    const plan=EsyaLib.planPlace(cfg,p.inv,p.sel);if(!plan.ok)return fail(REASON[plan.reason]||'İşlem yapılamadı');
    SIM.w.set(x,y,z,fi.liquid);edits.push([x,y,z,fi.liquid]);commit(id,p,plan.patches);log(`[SIVI] ${p.name} ${x},${y},${z} sıvı #${fi.liquid} bıraktı -> ${itemName(cfg,plan.item)}`)}}
cfgNow();
