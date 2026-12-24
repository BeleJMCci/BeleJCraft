/* BeleJCraft tam dosya güncelleyici.
 * Android: BeleJCraftNativeUpdater.startUpdate(...) yerel oyun klasörünü aşamalı güncelleyip değiştirmelidir.
 * Masaüstü Chrome/Edge: kullanıcı klasör izni verirse GitHub deposundaki tüm dosyalar tek tek indirilir.
 */
(function () {
  'use strict';
  const DEFAULT_VERSION_URL='https://raw.githubusercontent.com/BeleJMCci/BeleJCraft/main/version.json';
  const DEFAULT_TREE_URL='https://api.github.com/repos/BeleJMCci/BeleJCraft/git/trees/main?recursive=1';
  const DEFAULT_RAW='https://raw.githubusercontent.com/BeleJMCci/BeleJCraft/main/';
  const statusEl=document.getElementById('update-status'),pctEl=document.getElementById('spct'),barEl=document.getElementById('sbarf');
  let settled=false,resolveReady,localVersion='0.0.0',remoteManifest=null;
  window.BELEJCRAFT_UPDATE_READY=new Promise(resolve=>{resolveReady=resolve});
  function status(msg,pct){if(statusEl)statusEl.textContent=msg||'';if(pctEl&&msg)pctEl.textContent=msg;if(barEl&&Number.isFinite(Number(pct)))barEl.style.width=Math.max(0,Math.min(100,+pct))+'%'}
  function finish(msg){if(settled)return;settled=true;if(msg)status(msg,100);resolveReady()}
  function readLocalJson(path){return new Promise((resolve,reject)=>{
    const url=path+(location.protocol==='file:'?'':'?t='+Date.now());
    if(location.protocol==='file:'){const x=new XMLHttpRequest();x.open('GET',url,true);x.onload=()=>{try{if(x.status!==0&&x.status!==200)throw Error('HTTP '+x.status);resolve(JSON.parse(x.responseText))}catch(e){reject(e)}};x.onerror=()=>reject(Error('Yerel '+path+' okunamadı'));x.send()}
    else fetch(url,{cache:'no-store'}).then(r=>{if(!r.ok)throw Error(path+' HTTP '+r.status);return r.json()}).then(resolve,reject);
  })}
  async function fetchJson(url){const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status+' ('+url+')');return r.json()}
  function safePath(path){return typeof path==='string'&&path&&!path.startsWith('/')&&!path.includes('\\')&&!path.split('/').some(x=>!x||x==='.'||x==='..')}
  async function gitBlobSha(bytes){const head=new TextEncoder().encode('blob '+bytes.length+'\0'),all=new Uint8Array(head.length+bytes.length);all.set(head);all.set(bytes,head.length);const hash=await crypto.subtle.digest('SHA-1',all);return [...new Uint8Array(hash)].map(x=>x.toString(16).padStart(2,'0')).join('')}
  async function syncToFolder(){
    if(!window.showDirectoryPicker)throw Error('Bu tarayıcı klasör güncellemesini desteklemiyor. Güncel Chrome veya Edge kullanın.');
    const root=await window.showDirectoryPicker({id:'belejcraft-game-folder',mode:'readwrite'});
    if(root.requestPermission){const perm=await root.requestPermission({mode:'readwrite'});if(perm!=='granted')throw Error('Klasöre yazma izni verilmedi.')}
    const treeUrl=remoteManifest.tree_api_url||DEFAULT_TREE_URL,rawBase=remoteManifest.raw_base_url||DEFAULT_RAW;
    status('GitHub dosya listesi alınıyor...',8);
    const tree=await fetchJson(treeUrl);if(tree.truncated)throw Error('GitHub dosya listesi kesilmiş; güvenli güncelleme durduruldu.');
    const files=(tree.tree||[]).filter(x=>x.type==='blob'&&safePath(x.path)&&!x.path.startsWith('.git/'));
    if(!files.length)throw Error('GitHub deposunda indirilecek dosya bulunamadı.');
    let done=0;const concurrency=4;let cursor=0,firstError=null;
    async function worker(){while(true){const i=cursor++;if(i>=files.length||firstError)return;const f=files[i];try{
      const r=await fetch(rawBase+f.path,{cache:'no-store'});if(!r.ok)throw Error(f.path+' indirilemedi (HTTP '+r.status+')');const bytes=new Uint8Array(await r.arrayBuffer());
      if(f.sha){const sha=await gitBlobSha(bytes);if(sha!==f.sha)throw Error(f.path+' doğrulaması başarısız (Git SHA uyuşmuyor).')}
      const parts=f.path.split('/');let dir=root;for(const part of parts.slice(0,-1))dir=await dir.getDirectoryHandle(part,{create:true});
      const fh=await dir.getFileHandle(parts[parts.length-1],{create:true}),w=await fh.createWritable();await w.write(bytes);await w.close();done++;
      status('Dosyalar indiriliyor ve doğrulanıyor: '+done+'/'+files.length,10+Math.floor(done/files.length*85));
    }catch(e){firstError=e}}
    }
    await Promise.all(Array.from({length:concurrency},worker));if(firstError)throw firstError;
    // version.json dosyası ağaçta olduğu için tüm dosyalardan sonra yazılmış olur.
    status('Güncelleme tamamlandı. Oyun yeniden yükleniyor...',100);location.reload();
  }
  window.BeleJCraftUpdate={
    onStatus:(m,p)=>status(m,p),
    onComplete:m=>finish(m||'Güncelleme tamamlandı. Oyun başlatılıyor...'),
    onSkipped:m=>finish(m||'Güncelleme gerekmiyor. Oyun başlatılıyor...'),
    onError:m=>finish((m||'Güncelleme yapılamadı.')+' Mevcut dosyalarla oyun açılıyor...')
  };
  function addBrowserButtons(){
    if(!statusEl)return;
    let wrap=document.getElementById('update-actions');if(!wrap){wrap=document.createElement('div');wrap.id='update-actions';wrap.style.cssText='display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:10px';statusEl.parentNode.appendChild(wrap)}
    const update=document.createElement('button');update.textContent='GitHub dosyalarını indir ve güncelle';update.style.cssText='padding:9px 12px;border:0;border-radius:7px;background:#2e8b57;color:white;font-weight:bold';
    update.onclick=async()=>{update.disabled=true;try{await syncToFolder()}catch(e){console.error(e);status('Güncelleme yapılamadı: '+e.message,100);update.disabled=false;skip.style.display='inline-block'}};
    const skip=document.createElement('button');skip.textContent='Şimdilik oyunu aç';skip.style.cssText='padding:9px 12px;border:0;border-radius:7px;background:#444;color:white';skip.onclick=()=>finish('Güncelleme atlandı. Oyun açılıyor...');
    wrap.append(update,skip);
  }
  async function start(){
    if(navigator.onLine===false){finish('İnternet yok. Güncelleme atlandı, yerel oyun açılıyor...');return}
    status('Yerel sürüm okunuyor...',2);
    try{const local=await readLocalJson('version.json');localVersion=String(local.version||'0.0.0')}catch(e){console.warn(e);localVersion='0.0.0'}
    status('GitHub sürümü kontrol ediliyor...',4);
    try{
      remoteManifest=await fetchJson(DEFAULT_VERSION_URL);const remoteVersion=String(remoteManifest.version||'0.0.0');
      if(remoteVersion===localVersion){finish('Oyun güncel ('+localVersion+'). Başlatılıyor...');return}
      status('Yeni sürüm bulundu: '+localVersion+' → '+remoteVersion,6);
      const bridge=window.BeleJCraftNativeUpdater;
      if(bridge&&typeof bridge.startUpdate==='function'){
        status('GitHub deposundaki tüm dosyalar indiriliyor...',8);
        // Native tarafın görevi: recursive tree'deki TÜM blob dosyalarını indirmek,
        // Git blob SHA-1 ile doğrulamak, geçici klasöre yazmak ve atomik olarak değiştirmek.
        bridge.startUpdate(localVersion,DEFAULT_VERSION_URL,remoteManifest.tree_api_url||DEFAULT_TREE_URL,remoteManifest.raw_base_url||DEFAULT_RAW,'full_replace');
        setTimeout(()=>{if(!settled)finish('Güncelleme yanıtı alınamadı. Yerel sürüm açılıyor...')},120000);
        return;
      }
      // Masaüstü tarayıcıda dosya sistemine yazma ancak kullanıcının klasör izniyle mümkündür.
      addBrowserButtons();status('Yeni sürüm var ('+remoteVersion+'). Oyun klasörünü seçerek tüm GitHub dosyalarını güncelleyebilirsiniz.',8);
      // Oyun güncelleme kararı verilene kadar splash üzerinde bekler.
      return;
    }catch(e){console.warn('Güncelleme kontrolü:',e);finish('GitHub kontrolü yapılamadı: '+e.message+'. Yerel oyun açılıyor...')}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
