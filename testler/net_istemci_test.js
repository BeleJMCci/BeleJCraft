// Gerçek js/net.js'yi Node içinde çalıştırır (tarayıcı nesneleri taklit edilir):  node testler/net_istemci_test.js
// WebSocket ile bağlanma, kopunca HTTP'ye düşme, 8 sn sonra WebSocket'e geri dönme ve takılan isteğin oyunu kilitlememesi.
const {spawn}=require('child_process'),fs=require('fs'),path=require('path'),os=require('os'),vm=require('vm'),assert=require('assert');
const src=path.join(__dirname,'..'),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'belej-nc-'));
fs.cpSync(src,tmp,{recursive:true,filter:p=>!/testler/.test(p)});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));let n=0,bad=0;
const t=async(a,f)=>{try{await f();n++;console.log('  ✓ '+a)}catch(e){bad++;console.log('  ✗ '+a+'\n    '+(e.stack||e.message).split('\n').slice(0,3).join('\n    '))}};
(async()=>{
  const out=[];const srv=spawn('node',['server.js'],{cwd:tmp,env:{...process.env,BELEJ_PUBLIC:''}});srv.stdout.on('data',d=>out.push(d));
  let m;for(let i=0;i<100&&!(m=Buffer.concat(out).toString().match(/Adres: http:\/\/[^:]+:(\d+)/));i++)await sleep(100);
  const base='http://127.0.0.1:'+m[1];
  const el=()=>({style:{},appendChild:x=>x,remove(){},dataset:{},textContent:''});
  const box={console,setTimeout,clearTimeout,setInterval,clearInterval,fetch,WebSocket,AbortController,URL,Promise,JSON,Math,Date,Error,Set,performance,
    location:{href:base+'/'},history:{replaceState(){}},document:{getElementById:()=>el(),exitPointerLock(){},createElement:()=>el()},
    slots:Array(36).fill(null),P:{x:1,y:70,z:1,yaw:0,pitch:0},swingSeq:0,held:()=>0,storage:{},sel:0,creative:false,SEED:0,
    resetWorld(){},world:{set(){},k:()=>'k'},meshes:new Map(),loadChunk(){},addItem(){},syncItems(){},onRespawn(){},modeTxt(){},apply(){},drawHot(){},hud(){},toast(){},addChat(m){box.chatGot.push(m)},hash:()=>0.5,
    THREE:{},rspPend:false,invOpen:false,renderInv(){},chatGot:[]};
  vm.createContext(box);vm.runInContext(fs.readFileSync(path.join(src,'js','net.js'),'utf8')+';this.Net=Net',box);
  const Net=box.Net;
  console.log('İstemci aktarımı (gerçek net.js)');
  await t('katılınca WebSocket açılır ve oyuncu sunucuda görünür',async()=>{await Net.join(base,'Deneme');assert(Net.ws&&Net.ws.readyState===1,'ws açık olmalı');assert(Net.on);await sleep(400);const j=await (await fetch(base+'/sync',{method:'POST',body:JSON.stringify({id:'g',name:'Gozcu',x:0,y:70,z:0,say:[],actions:[],edits:[],since:0,sel:0,wv:0})})).json();assert(Object.values(j.players).some(p=>p.name==='Deneme'))});
  await t('sohbet WS üzerinden gider ve geri gelir',async()=>{Net.msgs.push('merhaba dunya');await sleep(500);assert(box.chatGot.some(c=>c.text==='merhaba dunya'))});
  await t('WS kopunca HTTP yedeğiyle oyun devam eder (tick hata vermez)',async()=>{Net.ws.close();await sleep(300);assert(!Net.ws);const before=Net.since;Net.out.push([5,70,5,3]);await sleep(500);const j=await (await fetch(base+'/sync',{method:'POST',body:JSON.stringify({id:'g',name:'Gozcu',x:0,y:70,z:0,say:[],actions:[],edits:[],since:0,sel:0,wv:0})})).json();assert(j.edits.some(e=>e[0]===5&&e[3]===3),'düzenleme HTTP ile sunucuya ulaşmalı')});
  await t('8 sn sonra WebSocket kendiliğinden geri açılır',async()=>{await sleep(8500);assert(Net.ws&&Net.ws.readyState===1,'ws yeniden açılmalı')});
  await t('sunucu yanıt vermezse (takılma) istek zaman aşımına uğrar, kuyruk korunur',async()=>{
    const old=Net.ws;old.send=()=>{}; // sunucu cevabı hiç gelmiyor gibi
    Net.msgs.push('kaybolmamali');const t0=Date.now();await sleep(7000);
    assert(Date.now()-t0>=6000);assert(old.readyState!==1,'takılan ws kapatılmalı');assert(Net.msgs.includes('kaybolmamali')||box.chatGot.some(c=>c.text==='kaybolmamali'),'mesaj kaybolmamalı');assert.strictEqual(Net.busy,0,'busy takılı kalmamalı')});
  Net.on=false;clearInterval(Net.iv);srv.kill();console.log(`\n${n} test geçti${bad?', '+bad+' BAŞARISIZ':''}`);process.exit(bad?1:0)})();
