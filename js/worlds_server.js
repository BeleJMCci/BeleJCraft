// BeleJCraft — disk üzerinde worlds/ ve worlds/servers/ yönetimi (Node)
'use strict';
const fs=require('fs'),path=require('path'),crypto=require('crypto');

function createWorldsApi(rootDir){
  const WORLDS=path.join(rootDir,'worlds');
  const SERVERS=path.join(WORLDS,'servers');
  const ACCOUNTS=path.join(WORLDS,'accounts.json');
  function ensure(){
    try{fs.mkdirSync(WORLDS,{recursive:true})}catch{}
    try{fs.mkdirSync(SERVERS,{recursive:true})}catch{}
  }
  ensure();
  const safe=s=>String(s||'').trim().slice(0,64).replace(/[<>:"/\\|?*\x00-\x1f]/g,'').replace(/\.+$/,'');
  const worldPath=n=>path.join(WORLDS,safe(n)+'.json');
  const serverPath=n=>path.join(SERVERS,safe(n)+'.json');

  function listWorlds(){
    ensure();
    const out=[];
    for(const f of fs.readdirSync(WORLDS)){
      if(!f.endsWith('.json')||f==='accounts.json')continue;
      const full=path.join(WORLDS,f);
      try{
        const st=fs.statSync(full);
        if(!st.isFile())continue;
        let meta={};try{meta=JSON.parse(fs.readFileSync(full,'utf8'))}catch{}
        out.push({
          name:path.basename(f,'.json'),
          seed:meta.seed|0,
          savedAt:meta.savedAt||st.mtimeMs,
          size:st.size
        });
      }catch{}
    }
    out.sort((a,b)=>(b.savedAt||0)-(a.savedAt||0));
    return out;
  }

  function listServers(){
    ensure();
    const out=[];
    for(const f of fs.readdirSync(SERVERS)){
      if(!f.endsWith('.json'))continue;
      try{
        const meta=JSON.parse(fs.readFileSync(path.join(SERVERS,f),'utf8'));
        out.push({
          name:path.basename(f,'.json'),
          seed:meta.seed|0,
          requirePassword:!!meta.requirePassword,
          savedAt:meta.savedAt||0
        });
      }catch{}
    }
    return out;
  }

  function loadWorld(name){
    name=safe(name);if(!name)return null;
    const p=worldPath(name);
    if(!fs.existsSync(p))return null;
    return JSON.parse(fs.readFileSync(p,'utf8'));
  }

  function saveWorld(name,data){
    name=safe(name);if(!name)throw Error('İsim zorunlu');
    ensure();
    const payload=Object.assign({},data||{},{name,savedAt:Date.now(),version:1});
    fs.writeFileSync(worldPath(name),JSON.stringify(payload));
    return {ok:true,name};
  }

  function createWorld(name,seed){
    name=safe(name);if(!name)throw Error('Dünya ismi zorunlu');
    if(fs.existsSync(worldPath(name)))throw Error('Bu isimde dünya zaten var');
    const s=(seed==null||seed===''||!Number.isFinite(Number(seed)))
      ?Math.floor(Math.random()*1e9)
      :Math.floor(Number(seed));
    const data={
      version:1,name,seed:s,createdAt:Date.now(),savedAt:Date.now(),
      dayTick:1000,player:null,edits:[],storage:{},furnaces:{},mobs:[],accounts:{}
    };
    fs.writeFileSync(worldPath(name),JSON.stringify(data,null,2));
    return data;
  }

  function deleteWorld(name){
    name=safe(name);if(!name)throw Error('İsim zorunlu');
    const p=worldPath(name);
    if(!fs.existsSync(p))throw Error('Dünya bulunamadı');
    fs.unlinkSync(p);
    return {ok:true};
  }

  function renameWorld(oldName,newName){
    oldName=safe(oldName);newName=safe(newName);
    if(!oldName||!newName)throw Error('İsim zorunlu');
    if(oldName===newName)return {ok:true,name:newName};
    const a=worldPath(oldName),b=worldPath(newName);
    if(!fs.existsSync(a))throw Error('Dünya bulunamadı');
    if(fs.existsSync(b))throw Error('Hedef isim kullanımda');
    const data=JSON.parse(fs.readFileSync(a,'utf8'));
    data.name=newName;data.savedAt=Date.now();
    fs.writeFileSync(b,JSON.stringify(data,null,2));
    fs.unlinkSync(a);
    return {ok:true,name:newName};
  }

  function importWorld(data){
    if(!data||typeof data!=='object')throw Error('Geçersiz veri');
    let name=safe(data.name)||('Ice_dunya_'+Date.now());
    let n=name,i=1;
    while(fs.existsSync(worldPath(n))){n=name+'_'+i;i++}
    data.name=n;data.savedAt=Date.now();
    if(data.seed==null)data.seed=Math.floor(Math.random()*1e9);
    fs.writeFileSync(worldPath(n),JSON.stringify(data,null,2));
    return {ok:true,name:n};
  }

  function saveServer(name,data){
    name=safe(name);if(!name)throw Error('İsim zorunlu');
    ensure();
    const payload=Object.assign({},data||{},{name,savedAt:Date.now(),version:1});
    fs.writeFileSync(serverPath(name),JSON.stringify(payload,null,2));
    return {ok:true,name};
  }

  function loadServer(name){
    name=safe(name);if(!name)return null;
    const p=serverPath(name);
    if(!fs.existsSync(p))return null;
    return JSON.parse(fs.readFileSync(p,'utf8'));
  }

  function hashPass(pw,salt){
    return crypto.pbkdf2Sync(String(pw||''),salt,12000,32,'sha256').toString('hex');
  }

  function loadAccounts(){
    ensure();
    try{return JSON.parse(fs.readFileSync(ACCOUNTS,'utf8'))}catch{return {}}
  }
  function saveAccounts(obj){
    ensure();
    fs.writeFileSync(ACCOUNTS,JSON.stringify(obj,null,2));
  }

  // requirePassword: true ise isim+şifre; false ise sadece isim
  function authPlayer(name,password,requirePassword){
    name=String(name||'').trim().slice(0,24);
    if(!name)return {ok:false,msg:'İsim zorunlu'};
    const acc=loadAccounts();
    const key=name.toLocaleLowerCase('tr');
    const rec=acc[key];
    if(!requirePassword){
      if(!rec){
        acc[key]={name,salt:null,hash:null,data:null,createdAt:Date.now()};
        saveAccounts(acc);
      }
      return {ok:true,name:acc[key].name,data:acc[key].data||null};
    }
    if(!password)return {ok:false,msg:'Şifre gerekli'};
    if(!rec){
      const salt=crypto.randomBytes(16).toString('hex');
      acc[key]={name,salt,hash:hashPass(password,salt),data:null,createdAt:Date.now()};
      saveAccounts(acc);
      return {ok:true,name,data:null,registered:true};
    }
    if(!rec.hash||!rec.salt)return {ok:false,msg:'Bu hesap şifresiz kayıtlı; şifre zorunlu sunucuda kullanılamaz'};
    const h=hashPass(password,rec.salt);
    if(h!==rec.hash)return {ok:false,msg:'İsim veya şifre yanlış'};
    return {ok:true,name:rec.name,data:rec.data||null};
  }

  function savePlayerData(name,data){
    name=String(name||'').trim().slice(0,24);
    if(!name)return;
    const acc=loadAccounts();
    const key=name.toLocaleLowerCase('tr');
    if(!acc[key])acc[key]={name,salt:null,hash:null,data:null,createdAt:Date.now()};
    acc[key].data=data;
    acc[key].updatedAt=Date.now();
    saveAccounts(acc);
  }

  function readBody(req,limit){
    return new Promise((resolve,reject)=>{
      let body='';
      req.on('data',d=>{body+=d;if(body.length>(limit||2e7)){req.destroy();reject(Error('too large'))}});
      req.on('end',()=>{try{resolve(body?JSON.parse(body):{})}catch(e){reject(e)}});
      req.on('error',reject);
    });
  }

  async function handle(req,res,urlPath){
    const send=(code,obj)=>{res.statusCode=code;res.setHeader('Content-Type','application/json; charset=utf-8');res.end(JSON.stringify(obj))};
    try{
      if(urlPath==='/api/worlds/list'&&req.method==='GET'){return send(200,{ok:true,worlds:listWorlds(),servers:listServers()})}
      if(urlPath==='/api/worlds/load'&&req.method==='GET'){
        const u=new URL(req.url,'http://x');const name=u.searchParams.get('name');
        const data=loadWorld(name);if(!data)return send(404,{ok:false,msg:'Dünya bulunamadı'});
        return send(200,{ok:true,data});
      }
      if(urlPath==='/api/worlds/create'&&req.method==='POST'){
        const b=await readBody(req);const data=createWorld(b.name,b.seed);
        return send(200,{ok:true,data});
      }
      if(urlPath==='/api/worlds/save'&&req.method==='POST'){
        const b=await readBody(req);return send(200,saveWorld(b.name,b.data));
      }
      if(urlPath==='/api/worlds/delete'&&req.method==='POST'){
        const b=await readBody(req);return send(200,deleteWorld(b.name));
      }
      if(urlPath==='/api/worlds/rename'&&req.method==='POST'){
        const b=await readBody(req);return send(200,renameWorld(b.oldName,b.newName));
      }
      if(urlPath==='/api/worlds/import'&&req.method==='POST'){
        const b=await readBody(req);return send(200,importWorld(b.data));
      }
      if(urlPath==='/api/worlds/server/save'&&req.method==='POST'){
        const b=await readBody(req);return send(200,saveServer(b.name,b.data));
      }
      if(urlPath==='/api/worlds/server/load'&&req.method==='GET'){
        const u=new URL(req.url,'http://x');const data=loadServer(u.searchParams.get('name'));
        if(!data)return send(404,{ok:false,msg:'Sunucu dünyası yok'});
        return send(200,{ok:true,data});
      }
      if(urlPath==='/api/worlds/auth'&&req.method==='POST'){
        const b=await readBody(req);
        const r=authPlayer(b.name,b.password,!!b.requirePassword);
        return send(r.ok?200:401,r);
      }
      if(urlPath==='/api/worlds/player/save'&&req.method==='POST'){
        const b=await readBody(req);savePlayerData(b.name,b.data);return send(200,{ok:true});
      }
      return send(404,{ok:false,msg:'Bilinmeyen API'});
    }catch(e){
      return send(400,{ok:false,msg:String(e.message||e)});
    }
  }

  return {
    handle,listWorlds,listServers,loadWorld,saveWorld,createWorld,deleteWorld,renameWorld,
    importWorld,saveServer,loadServer,authPlayer,savePlayerData,safe,WORLDS,SERVERS
  };
}

module.exports={createWorldsApi};
