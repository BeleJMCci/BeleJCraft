// BeleJCraft ses koşulları: gorseller.json içindeki sesler kayıtlarını oyun olaylarına bağlar.
(function(){
 let _mv=1;try{const v=localStorage.bj_musicVol;if(v!=null&&v!=='')_mv=Math.max(0,Math.min(1,Number(v)/100))}catch(e){}
 const A={cfg:{},enabled:false,mode:'menu',playing:false,timers:new Map(),last:new Map(),active:new Map(),unlocked:false,musicVol:_mv,musicIds:new Set(),
   // Oyuncu dinleyici konumu (mob mesafe zayıflaması için)
   lx:0,ly:0,lz:0};
 const clamp=n=>Math.max(0,Math.min(100,Number(n)||0))/100;
 const entries=()=>Object.entries((typeof GORSEL!=='undefined'&&GORSEL.cfg&&GORSEL.cfg.sesler)||{});
 const file=s=>{let p=String(s.dosya||'').replace(/^\/+/, '');return p?('gorseller/'+p.split('/').map(encodeURIComponent).join('/')):''};

 // Mesafe → hacim: 0 blok = %100, 8 blok = %50, 16+ blok = %0 (lineer)
 const MOB_MAX_DIST=16;
 function distVol(x,y,z){
   if(x==null||y==null||z==null||!Number.isFinite(+x))return 1;
   const d=Math.hypot(+x-A.lx,+y-A.ly,+z-A.lz);
   if(d>=MOB_MAX_DIST)return 0;
   return Math.max(0,1-d/MOB_MAX_DIST);
 }

 function stop(id){const a=A.active.get(id);if(a){try{a.pause();a.currentTime=0}catch(e){}A.active.delete(id);A.musicIds.delete(id)}}
 function stopAll(){for(const id of [...A.active.keys()])stop(id)}

 // isMusic=true → yalnızca arka plan müziği; item/blok/canlı SFX etkilenmez
 // restart=false (varsayılan SFX): aynı id zaten çalıyorsa dokunma (yeme sesi baştan başlamasın)
 function play(s,id,loop=false,isMusic=false,volMul=1,restart=false){
   const src=file(s);if(!src||!A.unlocked||clamp(s.ses_seviyesi)===0)return;
   if(volMul<=0)return;
   try{
     if(!restart&&!isMusic&&A.active.has(id)){
       // Hâlâ çalıyor; yeme/içme gibi sürekli tetiklenen seslerde başa sarma
       const cur=A.active.get(id);
       if(cur&&!cur.ended&&!cur.paused)return;
     }
     const old=A.active.get(id);if(old){try{old.pause();old.currentTime=0}catch(e){}}
     const a=new Audio(src);
     const base=clamp(s.ses_seviyesi??100)*Math.max(0,Math.min(1,volMul));
     a.volume=isMusic?base*A.musicVol:base;a.loop=!!loop;a.preload='auto';
     a._baseVol=clamp(s.ses_seviyesi??100);a._volMul=volMul;a._isMusic=!!isMusic;
     A.active.set(id,a);if(isMusic)A.musicIds.add(id);else A.musicIds.delete(id);
     a.addEventListener('ended',()=>{if(A.active.get(id)===a){A.active.delete(id);A.musicIds.delete(id)}});
     const p=a.play();if(p&&p.catch)p.catch(()=>{if(A.active.get(id)===a){A.active.delete(id);A.musicIds.delete(id)}});
   }catch(e){console.warn('Ses çalınamadı:',s.ad,e)}
 }

 function applyMusicVol(){for(const id of A.musicIds){const a=A.active.get(id);if(a&&a._isMusic)try{a.volume=(a._baseVol||1)*A.musicVol}catch(e){}}}
 function setMusicVol(pct){A.musicVol=Math.max(0,Math.min(1,(Number(pct)||0)/100));try{localStorage.bj_musicVol=String(Math.round(A.musicVol*100))}catch(e){}applyMusicVol()}
 function stopCondition(id){stop(id);const t=A.timers.get(id);if(t){clearInterval(t);A.timers.delete(id)}}
 function schedule(id,s,immediate=true){stopCondition(id);const ms=Math.max(0.25,Number(s.aralik)||5)*1000,mode=A.mode;
   if(immediate)play(s,id,false,true);const t=setInterval(()=>{if(A.enabled&&A.mode===mode&&!A.active.has(id))play(s,id,false,true)},ms);A.timers.set(id,t)}
 function refresh(){
   for(const [id,t] of A.timers){clearInterval(t)}A.timers.clear();stopAll();
   if(!A.enabled)return;
   for(const [id,s] of entries()){
     const c=s.kosul||'dunya';
     if(c==='ana_menu'&&A.mode==='menu')schedule(id,s,true);
     else if(c==='dunya'&&(A.mode==='single'||A.mode==='multi'))schedule(id,s,true);
     else if(c==='tek_oyunculu'&&A.mode==='single')schedule(id,s,true);
     else if(c==='cok_oyunculu'&&A.mode==='multi')schedule(id,s,true);
   }
 }
 function unlock(){if(A.unlocked)return;A.unlocked=true;A.enabled=true;refresh()}
 document.addEventListener('pointerdown',unlock,{once:true,capture:true});
 document.addEventListener('keydown',unlock,{once:true,capture:true});

 function event(kind,detail={}){
   if(!A.enabled)return;
   for(const [id,s] of entries()){
     const c=s.kosul||'dunya';
     if(c==='item'&&kind==='item'){
       const held=String(detail.item??''),targets=(s.etkilesim_esyalari||[]).map(String),stops=(s.durduran_esyalar||[]).map(String);
       if(stops.includes(held))stop(id);
       else if(targets.length&&targets.includes(held)){
         // Yeme/içme: ses bitmeden yeniden başlatma. Bittiyse (active yok) hemen tekrar çal.
         if(A.active.has(id)){
           const cur=A.active.get(id);
           if(cur&&!cur.ended&&!cur.paused)continue;
         }
         const now=performance.now(),gap=Math.max(0.05,Number(s.aralik)||0)*1000;
         // gap sadece "yeni başlatma" için minimum bekleme; çalan sesi kesmez
         if(now-(A.last.get(id)||0)>=gap){A.last.set(id,now);play(s,id,false,false,1,false)}
       }
     }
     if(c==='blok'&&kind==='block'&&(s.bloklar||[]).map(String).includes(String(detail.block))&&(s.blok_eylem||'kirma')===detail.action)
       play(s,id,false,false,1,true);
     if(c==='canli'&&(s.canlilar||[]).map(String).includes(String(detail.mob))){
       if((s.canli_eylem||'hasar')===detail.action){
         const vol=distVol(detail.x,detail.y,detail.z);
         if(vol<=0)continue;
         const now=performance.now(),gap=Math.max(.1,Number(s.canli_aralik)||5)*1000;
         if(detail.action!=='sureli'||now-(A.last.get(id)||0)>=gap){
           A.last.set(id,now);
           // sureli ambient: restart etme (üst üste binmesin); hasar/ölüm: yeniden başlatılabilir
           play(s,id,false,false,vol,detail.action!=='sureli');
         }
       }
     }
     if((c==='pickup'&&kind==='pickup')||(c==='player'&&kind==='player')){
       const now=performance.now(),gap=Math.max(0.05,Number(s.aralik)||0.15)*1000;
       if(now-(A.last.get(id)||0)>=gap){A.last.set(id,now);play(s,id,false,false,1,true)}
     }
   }
 }

 window.BeleSes={
   menu(){A.mode='menu';A.playing=false;A.enabled=A.unlocked;refresh()},
   // Oyuna dönüşte (Devam Et, ölümden dönüş, yaratıcı/hayatta modu değişimi) aynı oyun müziği baştan başlamaz.
   game(multi){const m=multi?'multi':'single';if(A.playing&&A.mode===m)return;A.mode=m;A.playing=true;A.enabled=A.unlocked;refresh()},
   event,
   unlock,
   setMusicVol,
   getMusicVol:()=>Math.round(A.musicVol*100),
   /** Oyuncu konumunu güncelle — mob ses mesafe zayıflaması için her kare çağrılmalı */
   setListener(x,y,z){A.lx=+x||0;A.ly=+y||0;A.lz=+z||0}
 };
})();
