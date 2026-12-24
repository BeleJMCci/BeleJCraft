// BeleJCraft 5. aşama — ortak eşya kuralları (istemci, sunucu ve düzenleyici AYNI kodu kullanır).
// Tüm işlevler yalnızca gorseller.json içeriğini (cfg) ve envanter dizisini (slots) okur; DOM/THREE gerektirmez.
// Envanter yuvası: {id, n, d}  (d = bugüne kadar kullanım sayısı; 'dayanıklılık' için mevcut alan, yeni paralel sistem YOK)
const EsyaLib=(()=>{
  const PUNCH=1;                                   // yumruk hasarı
  const TURLER=['kılıç','kazma','balta','kürek','serbest'];
  const TUR_AD={kilic:'kılıç',kurek:'kürek'};
  const num=(v,def)=>{const n=Number(v);return Number.isFinite(n)?n:def};
  // ---- eski (gorseller.json'da alan yoksa) varsayılanlar; yeni JSON'da değerler dosyadan okunur
  const LEG_TOOLK=[11,12,13,15],LEG_MAX=[59,131,250,32,1561],LEG_TIER={110:1,111:2,112:3,113:1,114:4},
    LEG_DMG={110:2,111:3,112:4,113:2,114:5,120:2.5,121:3.5,122:4.5,123:2.5,124:5.5,130:4,131:5,132:6,133:4,134:7,150:7,151:9,152:9,153:7,154:9};
  // Minecraft Java saldırı bekleme süreleri (saniye)
  const LEG_CD={110:.833,111:.833,112:.833,113:.833,114:.833,120:1,121:1,122:1,123:1,124:1,130:.625,131:.625,132:.625,133:.625,134:.625,150:1.25,151:1.25,152:1.111,153:1,154:1},
    KIND_CD={'kılıç':.625,'kazma':.833,'balta':1,'kürek':1,'serbest':.25};
  const legacyTool=id=>id==160||(id>=110&&id<160&&id%10<5&&LEG_TOOLK.includes(Math.floor(id/10)));
  const rec=(cfg,id)=>{const e=cfg&&cfg.esyalar;return(e&&e[id])||null};
  const blk=(cfg,id)=>{const b=cfg&&cfg.bloklar;return(b&&b[id])||null};

  // eşya türü: 'kılıç'|'kazma'|'balta'|'kürek'|'serbest'
  function kind(cfg,id){const r=rec(cfg,id);let t=r&&r.tur!==undefined?String(r.tur).toLowerCase():'';t=TUR_AD[t]||t;
    if(TURLER.includes(t))return t;
    if(id>=110&&id<=114)return'kazma';if(id>=120&&id<=124)return'kürek';if(id>=130&&id<=134)return'kılıç';if(id>=150&&id<=154)return'balta';return'serbest'}
  // en çok kaç kullanım (0 = kırılmaz => Infinity)
  function durMax(cfg,id){const r=rec(cfg,id);
    if(r&&r.dayaniklilik!==undefined){const n=Math.floor(num(r.dayaniklilik,0));return n>0?n:Infinity}
    if(legacyTool(id))return id==160?65:(LEG_MAX[id%10]||1);return Infinity}
  const durable=(cfg,id)=>id>0&&durMax(cfg,id)!==Infinity;
  // kalan kullanım
  const remaining=(cfg,id,d)=>{const m=durMax(cfg,id);return m===Infinity?Infinity:Math.max(0,m-Math.max(0,num(d,0)))};
  // hasar: editördeki değer; 0 (veya eşya yok) = yumruk hasarı
  function weaponDamage(cfg,id){if(!id)return PUNCH;const r=rec(cfg,id);
    const h=r&&r.hasar!==undefined?num(r.hasar,0):(LEG_DMG[id]||0);return h>0?h:PUNCH}
  // bekleme süresi: editördeki bekleme_suresi; 0/yoksa MC varsayılanı; boş el ve blok 0.25 sn
  function cooldown(cfg,id){const r=rec(cfg,id),n=num(r&&r.bekleme_suresi,0);return n>0?n:(LEG_CD[id]||(id&&r?KIND_CD[kind(cfg,id)]:.25))}
  // MC formülü: dolmadan vurulursa hasar × (0.2 + dolum² × 0.8); kritik vuruş × 1.5
  function attackDamage(cfg,id,charge,crit){const c=Math.max(0,Math.min(1,num(charge,1)));
    return Math.round(weaponDamage(cfg,id)*(.2+c*c*.8)*(crit&&c>.9?1.5:1)*100)/100}
  // oyuncuya/mobsuz PvP vurabilen 'silah' mı? (yoksa blok kırma/inşa sırasında yanındaki oyuncuya yanlışlıkla vurulmaz)
  function isWeapon(cfg,id){if(!id)return false;const k=kind(cfg,id);if(k==='kılıç'||k==='balta')return true;
    if(k==='serbest'){const r=rec(cfg,id);return!!(r&&num(r.hasar,0)>0)}return false}
  // blok kırarken kullanılamayan (yalnızca vuran) eşya türü
  const noBreak=(cfg,id)=>kind(cfg,id)==='kılıç';
  // eşya seviyesi: yalnızca alet türlerinde blok kırma gereksinimine sayılır
  function toolLevel(cfg,id){if(!id)return 0;if(kind(cfg,id)==='serbest')return 0;const r=rec(cfg,id);
    return Math.max(0,num(r&&r.seviye!==undefined?r.seviye:LEG_TIER[id],0))}
  // işlem başına aşınma: 'kirma' (blok), 'saldiri' (canlı/oyuncu), 'kullanim' (çakmak gibi). İleride eşya başına değiştirilebilir.
  const WEAR_DEF={kirma:1,saldiri:1,kullanim:0};
  function wearAmount(cfg,id,op){const r=rec(cfg,id);const k='asinma_'+op;
    if(r&&r[k]!==undefined)return Math.max(0,Math.floor(num(r[k],0)));return WEAR_DEF[op]||0}
  const maxStack=(cfg,id)=>durable(cfg,id)?1:Math.max(1,Math.min(64,Math.floor(num((rec(cfg,id)||{}).yigin,64))));

  // ---- yenilebilirlik (7. aşama): eşya kaydındaki 'yenilebilir', 'aclik' (doyurma, negatif olabilir), 'yeme_can' (yenince can değişimi: +/-/0)
  // 'tokluk' (gizli doygunluk) yazılmamışsa pozitif açlık değerinin 1.2 katıdır.
  const LEG_FOOD={144:[5,6],145:[3,1.8],146:[2,1.2],147:[8,12.8],148:[6,9.6]}; // JSON'da 'yenilebilir' yoksa eski sabit değerler
  const SAT_ORAN=1.2;
  // {aclik, can, tokluk} ya da yenilemezse null
  function foodInfo(cfg,id){if(!id)return null;const r=rec(cfg,id);
    if(r&&r.yenilebilir!==undefined){if(!r.yenilebilir)return null;
      const a=num(r.aclik,0),c=num(r.yeme_can,0);
      return{aclik:a,can:c,tokluk:r.tokluk!==undefined?Math.max(0,num(r.tokluk,0)):Math.max(0,a)*SAT_ORAN,tokken_yenebilir:!!r.tokken_yenebilir}}
    const l=LEG_FOOD[id];return l?{aclik:l[0],can:0,tokluk:l[1]}:null}
  const isFood=(cfg,id)=>!!foodInfo(cfg,id);

  // ---- sıvılar
  const isLiquid=(cfg,b)=>!!b&&(b===18||b===25||!!(blk(cfg,b)&&blk(cfg,b).sivi));
  function liquidList(cfg){const o=new Set([18,25]);for(const[k,v]of Object.entries((cfg&&cfg.bloklar)||{}))if(v&&v.sivi)o.add(+k);
    for(const k of [...o])if(!blk(cfg,k)&&k!==18&&k!==25)o.delete(k);return[...o].sort((a,b)=>a-b)}
  const targetOk=(cfg,t)=>{if(t===undefined||t===null||t==='')return false;const n=+t;if(!(n>0))return false;return!!rec(cfg,n)||(n<100&&!!blk(cfg,n))};
  const liqIds=r=>(Array.isArray(r&&r.sivilari_alabilir)?r.sivilari_alabilir:[]).map(String);
  // item+sıvı -> dönüşecek eşya kimliği (ya da null)
  function canTake(cfg,itemId,liquidBlock){const r=rec(cfg,itemId);if(!r||!r.sivi_alir)return null;
    if(!isLiquid(cfg,liquidBlock)||!liqIds(r).includes(String(liquidBlock)))return null;
    const t=(r.sivi_eslesme||{})[liquidBlock];return targetOk(cfg,t)?+t:null}
  // dolu kap -> {liquid, empty}; boş kap tanımındaki 'sivi_eslesme' tersine çevrilerek bulunur (ayrı veri tutulmaz)
  const _fc=new WeakMap();
  function filledInfo(cfg,itemId){if(!cfg||!itemId)return null;let m=_fc.get(cfg);
    if(!m){m=new Map();const ids=Object.keys(cfg.esyalar||{}).map(Number).filter(Number.isFinite).sort((a,b)=>a-b);
      for(const e of ids){const r=rec(cfg,e);if(!r||!r.sivi_alir)continue;
        for(const L of liqIds(r)){const t=(r.sivi_eslesme||{})[L];if(!targetOk(cfg,t)||!isLiquid(cfg,+L))continue;const k=+t;if(!m.has(k))m.set(k,{liquid:+L,empty:e})}}
      _fc.set(cfg,m)}return m.get(+itemId)||null}

  // ---- envanter dönüşümleri (saf: slots'u DEĞİŞTİRMEZ, yama listesi döndürür)
  // yama: {s: yuva, id, n, d}  (id=0 => yuva boşalır)
  const cp=s=>s?{id:s.id,n:s.n,d:s.d||0}:null;
  function giveTo(cfg,slots,exceptIdx,id,n,d,patches){ // yığınlara/boş yuvaya ekle; sığmazsa false
    const ms=maxStack(cfg,id);const work=slots.map(cp);patches.forEach(p=>{work[p.s]=p.id?{id:p.id,n:p.n,d:p.d||0}:null});
    const add=[];
    for(let i=0;i<work.length&&n>0;i++){if(i===exceptIdx)continue;const s=work[i];if(s&&s.id===id&&!(d>0)&&!(s.d>0)&&s.n<ms){const m=Math.min(ms-s.n,n);s.n+=m;n-=m;add.push(i)}}
    for(let i=0;i<work.length&&n>0;i++){if(i===exceptIdx)continue;if(!work[i]){const m=Math.min(ms,n);work[i]={id,n:m,d:d||0};n-=m;add.push(i)}}
    if(n>0)return false;
    for(const i of add){const idx=patches.findIndex(p=>p.s===i);const w=work[i],p={s:i,id:w.id,n:w.n,d:w.d||0};if(idx>=0)patches[idx]=p;else patches.push(p)}
    return true}
  function swapHeld(cfg,slots,sel,newId){ // eldeki yığından BİR tanesini newId'ye çevir
    const s=slots[sel];if(!s)return{ok:false,reason:'bos_el'};const patches=[];
    if(s.n<=1){patches.push({s:sel,id:newId,n:1,d:0});return{ok:true,patches}}
    patches.push({s:sel,id:s.id,n:s.n-1,d:s.d||0});
    if(!giveTo(cfg,slots,sel,newId,1,0,patches))return{ok:false,reason:'envanter_dolu'};
    return{ok:true,patches}}
  function planTake(cfg,slots,sel,liquidBlock){const s=slots[sel];if(!s)return{ok:false,reason:'bos_el'};
    const r=rec(cfg,s.id);if(!r||!r.sivi_alir)return{ok:false,reason:'sivi_alamaz'};
    if(!isLiquid(cfg,liquidBlock))return{ok:false,reason:'sivi_degil'};
    if(!liqIds(r).includes(String(liquidBlock)))return{ok:false,reason:'sivi_izinli_degil'};
    const to=canTake(cfg,s.id,liquidBlock);if(to===null)return{ok:false,reason:'donusum_yok'};
    const p=swapHeld(cfg,slots,sel,to);if(!p.ok)return p;return{ok:true,patches:p.patches,item:to,liquid:+liquidBlock}}
  function planPlace(cfg,slots,sel){const s=slots[sel];if(!s)return{ok:false,reason:'bos_el'};
    const fi=filledInfo(cfg,s.id);if(!fi)return{ok:false,reason:'dolu_kap_degil'};
    const p=swapHeld(cfg,slots,sel,fi.empty);if(!p.ok)return p;return{ok:true,patches:p.patches,item:fi.empty,liquid:fi.liquid}}
  function applyPatches(slots,patches){for(const p of patches)slots[p.s]=p.id?(p.d>0?{id:p.id,n:p.n,d:p.d}:{id:p.id,n:p.n}):null;return slots}

  // aşınma uygula (saf): {ok, broke, patch}
  function planWear(cfg,slots,sel,op){const s=slots[sel];if(!s)return{ok:false};const a=wearAmount(cfg,s.id,op),m=durMax(cfg,s.id);
    if(m===Infinity||a<=0)return{ok:false};const d=(s.d||0)+a;
    if(d>=m)return{ok:true,broke:true,id:s.id,patch:{s:sel,id:0,n:0,d:0}};return{ok:true,broke:false,id:s.id,patch:{s:sel,id:s.id,n:s.n,d}}}

  // ---- doğrulama / temizlik (düzenleyici kaydetmeden önce, sunucu yüklerken)
  function validate(cfg){const err=[],E=cfg&&cfg.esyalar||{};
    for(const[id,r]of Object.entries(E)){const nm=`${(r&&r.ad)||'?'} (#${id})`;if(!r||typeof r!=='object'){err.push(`${nm}: kayıt bozuk`);continue}
      if(!(+id>0))err.push(`${nm}: kimlik geçersiz`);
      if(num(r.dayaniklilik,0)<0)err.push(`${nm}: dayanıklılık negatif olamaz`);
      if(r.hasar!==undefined&&num(r.hasar,0)<0)err.push(`${nm}: hasar negatif olamaz`);
      if(r.bekleme_suresi!==undefined&&num(r.bekleme_suresi,0)<0)err.push(`${nm}: bekleme süresi negatif olamaz`);
      if(r.tur!==undefined&&!TURLER.includes(TUR_AD[String(r.tur).toLowerCase()]||String(r.tur).toLowerCase()))err.push(`${nm}: eşya türü geçersiz (${r.tur})`);
      if(!r.dosya)err.push(`${nm}: görsel seçilmemiş`);
      if(r.yenilebilir){if(r.aclik!==undefined&&!Number.isFinite(Number(r.aclik)))err.push(`${nm}: doyurma değeri sayı olmalı`);
        if(r.yeme_can!==undefined&&!Number.isFinite(Number(r.yeme_can)))err.push(`${nm}: can değişimi sayı olmalı`)}
      if(r.sivi_alir){const L=liqIds(r);if(!L.length)err.push(`${nm}: sıvı alabilir ama hiç sıvı seçilmemiş`);
        for(const l of L){if(!isLiquid(cfg,+l))err.push(`${nm}: #${l} sıvı olarak işaretli bir blok değil`);
          const t=(r.sivi_eslesme||{})[l];if(t===undefined||t==='')err.push(`${nm}: #${l} sıvısı için dönüşecek eşya seçilmemiş (zorunlu)`);
          else if(!targetOk(cfg,t))err.push(`${nm}: #${l} sıvısının dönüşeceği eşya/blok (#${t}) mevcut değil`)}
        for(const k of Object.keys(r.sivi_eslesme||{}))if(!L.includes(String(k)))err.push(`${nm}: eşleşmede seçili olmayan sıvı var (#${k})`)}}
    return err}
  // silinmiş/geçersiz referansları ayıklar; kaç düzeltme yapıldığını döndürür
  function clean(cfg){let n=0;const E=cfg&&cfg.esyalar||{};
    for(const r of Object.values(E)){if(!r||typeof r!=='object')continue;
      if(r.sivi_eslesme&&typeof r.sivi_eslesme==='object'){for(const k of Object.keys(r.sivi_eslesme)){const ok=isLiquid(cfg,+k)&&targetOk(cfg,r.sivi_eslesme[k]);if(!ok){delete r.sivi_eslesme[k];n++}}}
      if(Array.isArray(r.sivilari_alabilir)){const a=r.sivilari_alabilir.filter(l=>isLiquid(cfg,+l)&&targetOk(cfg,(r.sivi_eslesme||{})[l]));if(a.length!==r.sivilari_alabilir.length){n+=r.sivilari_alabilir.length-a.length;r.sivilari_alabilir=a}}}
    return n}
  // bir eşya silinirse ona bağlanan eşleşmeleri ayıkla; etkilenen eşyaların adlarını döndür
  function referanslar(cfg,id){const o=[];for(const[k,r]of Object.entries((cfg&&cfg.esyalar)||{})){if(k===String(id)||!r)continue;
    if(Object.values(r.sivi_eslesme||{}).some(v=>String(v)===String(id)))o.push(r.ad||k)}return o}
  return{PUNCH,TURLER,rec,kind,durMax,durable,remaining,weaponDamage,cooldown,attackDamage,isWeapon,noBreak,toolLevel,wearAmount,maxStack,
    foodInfo,isFood,isLiquid,liquidList,canTake,filledInfo,planTake,planPlace,planWear,applyPatches,validate,clean,referanslar,targetOk,WEAR_DEF}
})();
if(typeof module!=='undefined'&&module.exports)module.exports=EsyaLib;
