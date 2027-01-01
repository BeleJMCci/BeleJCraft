// BeleJCraft — tek kişilik dünya kaydı: tarayıcı IndexedDB
// Görünüşte aynı olan adlar (Unicode/boşluk/görünmez karakter farkları) tek dünyada birleştirilir.
(function(global){
'use strict';
const DB_NAME='BeleJCraftWorlds', DB_VER=1, STORE='worlds';
const stripInvisible=s=>String(s||'').replace(/[\u200B-\u200D\u2060\uFEFF\u00AD]/g,'');
function safeName(s){return stripInvisible(String(s||'').normalize('NFC')).trim().replace(/\s+/g,' ').slice(0,64).replace(/[<>:"/\\|?*\x00-\x1f]/g,'').replace(/\.+$/,'')||'';}
function nameKey(s){return safeName(s).normalize('NFC').toLocaleLowerCase('tr-TR');}
function openDb(){
  return new Promise((resolve,reject)=>{
    if(!global.indexedDB){reject(Error('Bu tarayıcı IndexedDB desteklemiyor'));return}
    const req=global.indexedDB.open(DB_NAME,DB_VER);
    req.onupgradeneeded=()=>{const db=req.result;if(!db.objectStoreNames.contains(STORE))db.createObjectStore(STORE,{keyPath:'name'})};
    req.onsuccess=()=>resolve(req.result);
    req.onerror=()=>reject(req.error||Error('DB açılamadı'));
  });
}
function idbReq(req){return new Promise((resolve,reject)=>{req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
function withStore(mode,fn){
  return openDb().then(db=>new Promise((resolve,reject)=>{
    const tx=db.transaction(STORE,mode),st=tx.objectStore(STORE);let done=false;
    const finish=v=>{if(!done){done=true;try{db.close()}catch(e){}resolve(v)}};
    const fail=e=>{if(!done){done=true;try{db.close()}catch(x){}reject(e)}};
    tx.onerror=()=>fail(tx.error||Error('tx'));tx.onabort=()=>fail(tx.error||Error('abort'));
    Promise.resolve(fn(st)).then(finish,fail);
  }));
}
function newest(a,b){return (Number(b.savedAt)||Number(b.createdAt)||0)>(Number(a.savedAt)||Number(a.createdAt)||0)?b:a}
function groupWorlds(all){
  const groups=new Map();
  for(const raw of all||[]){if(!raw||!raw.name)continue;const name=safeName(raw.name),key=nameKey(name);if(!key)continue;
    const item=Object.assign({},raw,{name});const prev=groups.get(key);groups.set(key,prev?newest(prev,item):item);
  }
  return [...groups.values()].sort((a,b)=>(Number(b.savedAt)||Number(b.createdAt)||0)-(Number(a.savedAt)||Number(a.createdAt)||0));
}
// Eski kayıtlarda görünmez karakter/Unicode/boşluk farkıyla oluşmuş kopyaları
// tek transaction içinde temizler; en son kaydedilen dünya korunur.
async function cleanDuplicateWorlds(){
  return withStore('readwrite',st=>new Promise((resolve,reject)=>{
    const req=st.getAll();req.onerror=()=>reject(req.error||Error('Dünyalar okunamadı'));
    req.onsuccess=()=>{
      try{
        const all=req.result||[],groups=new Map();
        for(const raw of all){if(!raw||!raw.name)continue;const clean=safeName(raw.name),key=nameKey(clean);if(!key)continue;
          const item=Object.assign({},raw,{name:clean});const g=groups.get(key);
          if(!g)groups.set(key,{keep:item,keys:[raw.name]});else{g.keep=newest(g.keep,item);g.keys.push(raw.name)}
        }
        const result=[];
        for(const g of groups.values()){
          const keep=g.keep;result.push(keep);
          const canonical=keep.name;
          for(const oldKey of g.keys)if(oldKey!==canonical)st.delete(oldKey);
          // Kayıt adı normalize edilmiş değilse canonical anahtara taşı.
          if(!g.keys.includes(canonical)||g.keys.some(k=>k!==canonical))st.put(keep);
        }
        resolve(result.sort((a,b)=>(Number(b.savedAt)||Number(b.createdAt)||0)-(Number(a.savedAt)||Number(a.createdAt)||0)));
      }catch(e){reject(e)}
    };
  }));
}

const WorldSave={
  safeName,
  async list(){
    try{
      const worlds=await cleanDuplicateWorlds();
      return {ok:true,worlds:worlds.map(w=>({name:w.name,seed:w.seed|0,savedAt:w.savedAt||w.createdAt||0,creative:!!(w.player&&w.player.creative),mode:w.player&&w.player.creative?'Yaratıcı':'Hayatta Kalma'}))};
    }catch(e){return {ok:false,msg:String(e.message||e)}}
  },
  async create(name,seed){
    name=safeName(name);if(!name)throw Error('Dünya ismi zorunlu');
    await cleanDuplicateWorlds();
    const exists=await this.load(name);if(exists.ok&&exists.data)throw Error('Bu isimde dünya zaten var');
    const s=(seed===''||seed==null||!Number.isFinite(Number(seed)))?Math.floor(Math.random()*1e9):Math.floor(Number(seed));
    const data={version:1,name,seed:s,createdAt:Date.now(),savedAt:Date.now(),dayTick:1000,player:null,edits:[],storage:{},furnaces:{},mobs:[]};
    await this.save(name,data);return {ok:true,data};
  },
  async remove(name){
    const key=nameKey(name);if(!key)throw Error('İsim zorunlu');
    await withStore('readwrite',st=>new Promise((resolve,reject)=>{const req=st.getAll();req.onsuccess=()=>{for(const w of req.result||[])if(nameKey(w.name)===key)st.delete(w.name);resolve()};req.onerror=()=>reject(req.error)}));
    return {ok:true};
  },
  async rename(oldName,newName){
    oldName=safeName(oldName);newName=safeName(newName);if(!oldName||!newName)throw Error('İsim zorunlu');
    if(nameKey(oldName)===nameKey(newName))return {ok:true,name:oldName};
    await cleanDuplicateWorlds();const cur=await this.load(oldName);if(!cur.ok||!cur.data)throw Error('Dünya bulunamadı');
    const clash=await this.load(newName);if(clash.ok&&clash.data)throw Error('Hedef isim kullanımda');
    const data=Object.assign({},cur.data,{name:newName,savedAt:Date.now()});await this.save(newName,data);await this.remove(oldName);return {ok:true,name:newName};
  },
  async load(name){
    name=safeName(name);if(!name)return {ok:false,msg:'İsim yok'};
    try{
      const exact=await withStore('readonly',st=>idbReq(st.get(name)));if(exact)return {ok:true,data:exact};
      const all=await withStore('readonly',st=>idbReq(st.getAll()));const found=groupWorlds(all).find(w=>nameKey(w.name)===nameKey(name));
      return found?{ok:true,data:found}:{ok:false,msg:'Dünya bulunamadı'};
    }catch(e){return {ok:false,msg:String(e.message||e)}}
  },
  async save(name,data){
    name=safeName(name);if(!name)throw Error('İsim zorunlu');
    const payload=Object.assign({},data||{},{name,savedAt:Date.now(),version:1});
    await withStore('readwrite',st=>new Promise((resolve,reject)=>{
      const req=st.getAll();req.onerror=()=>reject(req.error||Error('Kayıtlar okunamadı'));
      req.onsuccess=()=>{try{for(const w of req.result||[])if(nameKey(w.name)===nameKey(name)&&w.name!==name)st.delete(w.name);st.put(payload);resolve()}catch(e){reject(e)}};
    }));
    return {ok:true,name};
  },
  async importFile(file){
    const text=await file.text();let data;try{data=JSON.parse(text)}catch{throw Error('Geçersiz JSON')}
    if(!data||typeof data!=='object')throw Error('Geçersiz veri');
    await cleanDuplicateWorlds();let name=safeName(data.name)||('Ice_dunya_'+Date.now()),n=name,i=1;
    while(true){const ex=await this.load(n);if(!ex.ok||!ex.data)break;n=safeName(name+'_'+(i++))}
    data.name=n;data.savedAt=Date.now();if(data.seed==null)data.seed=Math.floor(Math.random()*1e9);
    await this.save(n,data);return {ok:true,name:n};
  },
  async exportBlob(name){const j=await this.load(name);if(!j.ok)throw Error(j.msg||'Yok');return new Blob([JSON.stringify(j.data,null,2)],{type:'application/json'})},
  collect(state){
    const edits=[];if(state.worldEdits)for(const[k,id]of state.worldEdits){const p=k.split(',');edits.push([+p[0],+p[1],+p[2],id])}
    return {version:1,name:safeName(state.worldName)||'Dünya',seed:state.seed|0,savedAt:Date.now(),dayTick:state.dayTick|0,
      player:{x:state.x,y:state.y,z:state.z,yaw:state.yaw,pitch:state.pitch,hp:state.hp,food:state.food,creative:!!state.creative,slots:state.slots,armor:state.armor,sel:state.sel|0,dim:state.dim|0},
      edits,storage:state.storage||{},furnaces:state.furnaces||{},mobs:state.mobs||[]};
  }
};
global.WorldSave=WorldSave;
})(typeof window!=='undefined'?window:globalThis);
