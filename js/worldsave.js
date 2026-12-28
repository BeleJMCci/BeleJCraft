// BeleJCraft — tek kişilik dünya kaydı: tarayıcı IndexedDB (önbellek)
// Sunucu dünyaları ayrıca /api/worlds ile diskte kalır; bu modül SP için localdir.
(function(global){
'use strict';
const DB_NAME='BeleJCraftWorlds', DB_VER=1, STORE='worlds';
function safeName(s){return String(s||'').trim().slice(0,64).replace(/[<>:"/\\|?*\x00-\x1f]/g,'').replace(/\.+$/,'')||'';}
function openDb(){
  return new Promise((resolve,reject)=>{
    if(!global.indexedDB){reject(Error('Bu tarayıcı IndexedDB desteklemiyor'));return}
    const req=indexedDB.open(DB_NAME,DB_VER);
    req.onupgradeneeded=()=>{const db=req.result;if(!db.objectStoreNames.contains(STORE))db.createObjectStore(STORE,{keyPath:'name'})};
    req.onsuccess=()=>resolve(req.result);
    req.onerror=()=>reject(req.error||Error('DB açılamadı'));
  });
}
function idbReq(req){return new Promise((resolve,reject)=>{req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
function withStore(mode,fn){
  return openDb().then(db=>new Promise((resolve,reject)=>{
    const tx=db.transaction(STORE,mode),st=tx.objectStore(STORE);
    let done=false;
    const finish=v=>{if(!done){done=true;try{db.close()}catch(e){}resolve(v)}};
    const fail=e=>{if(!done){done=true;try{db.close()}catch(x){}reject(e)}};
    tx.oncomplete=()=>{};
    tx.onerror=()=>fail(tx.error||Error('tx'));
    tx.onabort=()=>fail(tx.error||Error('abort'));
    Promise.resolve(fn(st)).then(finish,fail);
  }));
}

const WorldSave={
  safeName,
  async list(){
    try{
      const all=await withStore('readonly',st=>idbReq(st.getAll()));
      const worlds=(all||[]).map(w=>({
        name:w.name,
        seed:w.seed|0,
        savedAt:w.savedAt||w.createdAt||0,
        creative:!!(w.player&&w.player.creative),
        mode:w.player&&w.player.creative?'Yaratıcı':'Hayatta Kalma'
      })).sort((a,b)=>(b.savedAt||0)-(a.savedAt||0));
      return {ok:true,worlds};
    }catch(e){return {ok:false,msg:String(e.message||e)}}
  },
  async create(name,seed){
    name=safeName(name);if(!name)throw Error('Dünya ismi zorunlu');
    const exists=await this.load(name);
    if(exists.ok&&exists.data)throw Error('Bu isimde dünya zaten var');
    const s=(seed===''||seed==null||!Number.isFinite(Number(seed)))
      ?Math.floor(Math.random()*1e9)
      :Math.floor(Number(seed));
    const data={
      version:1,name,seed:s,createdAt:Date.now(),savedAt:Date.now(),
      dayTick:1000,player:null,edits:[],storage:{},furnaces:{},mobs:[]
    };
    await this.save(name,data);
    return {ok:true,data};
  },
  async remove(name){
    name=safeName(name);if(!name)throw Error('İsim zorunlu');
    await withStore('readwrite',st=>idbReq(st.delete(name)));
    return {ok:true};
  },
  async rename(oldName,newName){
    oldName=safeName(oldName);newName=safeName(newName);
    if(!oldName||!newName)throw Error('İsim zorunlu');
    if(oldName===newName)return {ok:true,name:newName};
    const cur=await this.load(oldName);
    if(!cur.ok||!cur.data)throw Error('Dünya bulunamadı');
    const clash=await this.load(newName);
    if(clash.ok&&clash.data)throw Error('Hedef isim kullanımda');
    const data=Object.assign({},cur.data,{name:newName,savedAt:Date.now()});
    await this.save(newName,data);
    await this.remove(oldName);
    return {ok:true,name:newName};
  },
  async load(name){
    name=safeName(name);if(!name)return {ok:false,msg:'İsim yok'};
    try{
      const data=await withStore('readonly',st=>idbReq(st.get(name)));
      if(!data)return {ok:false,msg:'Dünya bulunamadı'};
      return {ok:true,data};
    }catch(e){return {ok:false,msg:String(e.message||e)}}
  },
  async save(name,data){
    name=safeName(name);if(!name)throw Error('İsim zorunlu');
    // Aynı isme put = üzerine yaz (yeni dünya oluşturmaz)
    const payload=Object.assign({},data||{},{name,savedAt:Date.now(),version:1});
    await withStore('readwrite',st=>idbReq(st.put(payload)));
    return {ok:true,name};
  },
  async importFile(file){
    const text=await file.text();let data;try{data=JSON.parse(text)}catch{throw Error('Geçersiz JSON')}
    if(!data||typeof data!=='object')throw Error('Geçersiz veri');
    let name=safeName(data.name)||('Ice_dunya_'+Date.now());
    let n=name,i=1;
    while(true){const ex=await this.load(n);if(!ex.ok||!ex.data)break;n=name+'_'+(i++)}
    data.name=n;data.savedAt=Date.now();
    if(data.seed==null)data.seed=Math.floor(Math.random()*1e9);
    await this.save(n,data);
    return {ok:true,name:n};
  },
  async exportBlob(name){
    const j=await this.load(name);if(!j.ok)throw Error(j.msg||'Yok');
    return new Blob([JSON.stringify(j.data,null,2)],{type:'application/json'});
  },
  collect(state){
    const edits=[];
    if(state.worldEdits)for(const[k,id]of state.worldEdits){const p=k.split(',');edits.push([+p[0],+p[1],+p[2],id])}
    return{
      version:1,
      name:state.worldName||'Dünya',
      seed:state.seed|0,
      savedAt:Date.now(),
      dayTick:state.dayTick|0,
      player:{
        x:state.x,y:state.y,z:state.z,yaw:state.yaw,pitch:state.pitch,
        hp:state.hp,food:state.food,creative:!!state.creative,
        slots:state.slots,armor:state.armor,sel:state.sel|0
      },
      edits,
      storage:state.storage||{},
      furnaces:state.furnaces||{},
      mobs:state.mobs||[]
    };
  }
};
global.WorldSave=WorldSave;
})(typeof window!=='undefined'?window:globalThis);
