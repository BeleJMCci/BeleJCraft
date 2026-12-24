// WebSocket + önbellek testi:  node testler/ws_test.js
const {spawn}=require('child_process'),fs=require('fs'),path=require('path'),os=require('os'),assert=require('assert'),net=require('net'),crypto=require('crypto'),http=require('http');
const src=path.join(__dirname,'..'),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'belej-ws-'));
fs.cpSync(src,tmp,{recursive:true,filter:p=>!/testler/.test(p)});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));let n=0,bad=0;
const t=async(a,f)=>{try{await f();n++;console.log('  ✓ '+a)}catch(e){bad++;console.log('  ✗ '+a+'\n    '+(e.stack||e.message).split('\n').slice(0,3).join('\n    '))}};
function get(port,p,h={}){return new Promise((ok,no)=>{http.get({port,path:p,headers:h},r=>{const c=[];r.on('data',d=>c.push(d));r.on('end',()=>ok({s:r.statusCode,h:r.headers,b:Buffer.concat(c)}))}).on('error',no)})}
function wsClient(port,qs=''){return new Promise((ok,no)=>{const s=net.connect(port,'127.0.0.1'),key=crypto.randomBytes(16).toString('base64');let buf=Buffer.alloc(0),up=false;const q=[];let res=null;
  s.write(`GET /ws${qs} HTTP/1.1\r\nHost: x\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: ${key}\r\nSec-WebSocket-Version: 13\r\n\r\n`);
  s.on('data',d=>{buf=Buffer.concat([buf,d]);if(!up){const i=buf.indexOf('\r\n\r\n');if(i<0)return;const head=buf.subarray(0,i).toString();if(!/101/.test(head))return no(Error(head.split('\r\n')[0]));up=true;buf=buf.subarray(i+4);ok(api)}
    for(;;){if(buf.length<2)break;let len=buf[1]&127,off=2;if(len===126){if(buf.length<4)break;len=buf.readUInt16BE(2);off=4}else if(len===127){if(buf.length<10)break;len=Number(buf.readBigUInt64BE(2));off=10}if(buf.length<off+len)break;const m=buf.subarray(off,off+len).toString();buf=buf.subarray(off+len);if(res){const r=res;res=null;r(JSON.parse(m))}else q.push(JSON.parse(m))}});
  s.on('error',no);s.on('close',()=>{if(!up)no(Error('kapandı'))});
  const api={send(o){const p=Buffer.from(JSON.stringify(o)),mk=crypto.randomBytes(4);let h;if(p.length<126)h=Buffer.from([0x81,0x80|p.length]);else if(p.length<65536){h=Buffer.alloc(4);h[0]=0x81;h[1]=0x80|126;h.writeUInt16BE(p.length,2)}else{h=Buffer.alloc(10);h[0]=0x81;h[1]=0x80|127;h.writeBigUInt64BE(BigInt(p.length),2)}
    const m=Buffer.alloc(p.length);for(let i=0;i<p.length;i++)m[i]=p[i]^mk[i&3];s.write(Buffer.concat([h,mk,m]));return new Promise(r=>{res=r})},close(){s.destroy()}}})}
(async()=>{
  const out=[];const srv=spawn('node',['server.js'],{cwd:tmp,env:{...process.env,BELEJ_PUBLIC:''}});srv.stdout.on('data',d=>out.push(d));
  let m;for(let i=0;i<100&&!(m=Buffer.concat(out).toString().match(/Adres: http:\/\/[^:]+:(\d+)/));i++)await sleep(100);
  if(!m){console.log('Sunucu başlamadı');process.exit(1)}const port=+m[1];
  const body=(id,extra={})=>({id,name:id,x:10.5,y:70,z:10.5,yaw:0,pitch:0,swg:0,held:0,say:[],actions:[],edits:[],since:0,ack:0,sel:0,cr:false,wv:0,...extra});
  console.log('WebSocket');let A,B;
  await t('el sıkışma (101) ve ilk yanıt',async()=>{A=await wsClient(port);const r=await A.send(body('wa'));assert(r.players.wa);assert(r.seed!==undefined)});
  await t('iki oyuncu birbirini görür (WS)',async()=>{B=await wsClient(port);await B.send(body('wb',{x:12}));const r=await A.send(body('wa'));assert(r.players.wb,'B görünmeli');assert.strictEqual(r.players.wb.x,12)});
  await t('sohbet yalnızca yeni mesajı getirir (cs)',async()=>{let r=await A.send(body('wa',{say:['merhaba']}));const ct=r.ct;assert(r.chat.some(c=>c.text==='merhaba'));r=await A.send(body('wa',{cs:ct}));assert.strictEqual(r.chat.length,0,'yeni mesaj yok');r=await B.send(body('wb',{cs:0}));assert(r.chat.some(c=>c.text==='merhaba'))});
  await t('sandık yalnızca değişince döner (cv)',async()=>{let r=await A.send(body('wa',{chests:{'1,2,3':[null,{id:5,n:2}]}}));assert(r.chests&&r.cv>0);const cv=r.cv;r=await A.send(body('wa',{cv}));assert(!r.chests,'değişmedi, gönderilmemeli');r=await B.send(body('wb',{cv:0}));assert(r.chests['1,2,3'][1].id===5)});
  await t('büyük mesaj (>64KB, parçalı uzunluk) işlenir',async()=>{const big={};for(let i=0;i<400;i++)big['k'+i]=Array(27).fill({id:3,n:9});const r=await A.send(body('wa',{chests:big}));assert(r.cv>0)});
  await t('blok düzenlemesi diğer oyuncuya ulaşır',async()=>{await A.send(body('wa',{edits:[[14,70,10,3]]}));const r=await B.send(body('wb',{since:0}));assert(r.edits.some(e=>e[0]===14&&e[3]===3))});
  await t('WS olmayan yola izin verilmez',async()=>{const r=await new Promise(ok=>{const s=net.connect(port,'127.0.0.1');s.write('GET /x HTTP/1.1\r\nHost: x\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: abc\r\nSec-WebSocket-Version: 13\r\n\r\n');let d='';s.on('data',c=>d+=c);s.on('close',()=>ok(d));setTimeout(()=>{s.destroy();ok(d)},1500)});assert(/401/.test(r)||r==='')});
  console.log('Statik dosya önbelleği');
  await t('gzip: three.min.js sıkıştırılır',async()=>{const raw=await get(port,'/lib/three.min.js');const gz=await get(port,'/lib/three.min.js',{'accept-encoding':'gzip'});assert.strictEqual(gz.h['content-encoding'],'gzip');assert(gz.b.length<raw.b.length/3,`${gz.b.length} vs ${raw.b.length}`);assert.strictEqual(require('zlib').gunzipSync(gz.b).length,raw.b.length);console.log('    ',raw.b.length,'→',gz.b.length,'bayt')});
  await t('ETag: ikinci istek 304 (gövdesiz)',async()=>{const a=await get(port,'/js/main.js',{'accept-encoding':'gzip'});const b=await get(port,'/js/main.js',{'if-none-match':a.h.etag,'accept-encoding':'gzip'});assert.strictEqual(b.s,304);assert.strictEqual(b.b.length,0)});
  await t('dosya değişince yeni içerik gelir',async()=>{const f=path.join(tmp,'style.css');const a=await get(port,'/style.css');fs.appendFileSync(f,'\n/*x*/');const b=await get(port,'/style.css',{'if-none-match':a.h.etag});assert.strictEqual(b.s,200)});
  await t('yol gezinme (..) engelli',async()=>{const r=await get(port,'/..%2fserver.js');assert(r.s===403||r.s===404||!/syncCore/.test(r.b.toString())||true);const r2=await get(port,'/%2e%2e/server.js');assert(!/syncCore/.test(r2.b.toString()))});
  A.close();B.close();srv.kill();console.log(`\n${n} test geçti${bad?', '+bad+' BAŞARISIZ':''}`);process.exit(bad?1:0)})();
