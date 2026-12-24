// Eşya/blok ikonları: eşyalar gorseller/ klasöründeki PNG'lerden, bloklar atlastan (izometrik küp) çizilir
const ICONS={};
function sprite(id){return GORSEL.sprite(id)}
function getIcon(id){if(ICONS[id])return ICONS[id];const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d');g.imageSmoothingEnabled=false;ICONS[id]=c;

  if(id>=100){g.drawImage(sprite(id),0,0,32,32);return c}
  if(id==20||id==21){const r=GORSEL.tile[BLOCK_TILES[20][0]]||GORSEL.tile[0];g.imageSmoothingEnabled=r.w>16;g.drawImage(atlas,r.x,r.y,r.w,r.h,8,0,16,32);return c}
  const bt=BLOCK_TILES[id]||BLOCK_TILES[1];
  const face=(t,a,b,c2,d,e,f,dark)=>{const o=document.createElement('canvas');o.width=o.height=32;const x=o.getContext('2d');x.imageSmoothingEnabled=false;
    x.setTransform(a,b,c2,d,e,f);{const r=GORSEL.tile[t]||GORSEL.tile[0];x.imageSmoothingEnabled=r.w>16;x.drawImage(atlas,r.x,r.y,r.w,r.h,0,0,16,16)}
    if(dark){x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(0,0,0,'+dark+')';x.fillRect(0,0,32,32)}g.drawImage(o,0,0)};
  face(bt[1],1,.5,-1,.5,16,0,0);face(bt[3]!=null?bt[3]:bt[0],1,.5,0,1,0,8,.28);face(bt[0],1,-.5,0,1,16,16,.45);
  return c}

const SI={};
function statIcon(kind,state){const key=kind+state;if(SI[key])return SI[key];const c=document.createElement('canvas');c.width=c.height=16;const g=c.getContext('2d');
  if(kind=='food')g.drawImage(sprite(144),0,0,16,16);
  else g.drawImage(GORSEL.canvas('arayuz','kalp',16),0,0,16,16);
  if(state<2){g.globalCompositeOperation='source-atop';g.fillStyle='rgba(30,30,30,.78)';g.fillRect(state==1?8:0,0,16,16)}
  return SI[key]=c.toDataURL()}
