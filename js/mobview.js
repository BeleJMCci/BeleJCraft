const SHEEPC=[0xffffff,0x3a3a3a,0x7a7a7a,0xb4b4b4,0x7a5530,0xf4a8c4],MVT={},HURTC=new THREE.Color(1,.4,.4);
function mvTex(k){if(MVT[k])return MVT[k];const t=new THREE.CanvasTexture(GORSEL.canvas('moblar',k,16));t.magFilter=t.minFilter=THREE.NearestFilter;return MVT[k]=t}
function faceMaterials(cfg,fallback){const g=cfg?.gorunum||{},keys=[g.sag||fallback,g.sol||fallback,g.ust||fallback,g.alt||fallback,g.on||fallback,g.arka||fallback];return keys.map(k=>new THREE.MeshBasicMaterial({map:mvTex(k)}))}
function buildMob(type,v){
  const custom=typeof type==='string'&&GORSEL.cfg.canlilar?.[type]&&type!=='chicken',g=new THREE.Group(),legs=[],mats=[],wings=[],cow=type===0;
  const M=(k,col)=>{const m=new THREE.MeshBasicMaterial({map:mvTex(k),color:col||0xffffff});mats.push(m);return m};
  const box=(w,h,d,mat,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);(par||g).add(m);return m};
  if(type==='arrow'){const wood=M('skeleton_bow'),tip=M('skeleton_shadow');box(.045,.045,.72,wood,0,0,0);box(.12,.12,.12,tip,0,0,-.38);for(const side of[-1,1])box(.035,.16,.12,tip,side*.045,0,.32);
  }else if(type==='zombie'){
    const C=c=>{const m=new THREE.MeshBasicMaterial({color:c});mats.push(m);return m},skin=C(0x5a9a4a),shirt=C(0x2a8f8f),pants=C(0x3b3f8f),eye=C(0x111111);
    box(.5,.7,.28,shirt,0,1.07,0);box(.5,.5,.5,skin,0,1.68,0);for(const s of[-1,1]){box(.1,.07,.02,eye,s*.12,1.72,-.26);box(.2,.2,.72,skin,s*.36,1.3,-.32);
      const p=new THREE.Group();p.position.set(s*.13,.72,0);box(.24,.72,.26,pants,0,-.36,0,p);g.add(p);legs.push(p)}
  }else if(type==='skeleton'){
    const bone=M('skeleton_bone'),dark=M('skeleton_shadow'),wood=M('skeleton_bow');
    box(.48,.72,.28,bone,0,1.08,0);box(.48,.48,.48,bone,0,1.68,0);for(const x of[-.12,.12])box(.07,.07,.025,dark,x,1.72,-.25);
    for(const x of[-.34,.34]){const a=new THREE.Group();a.position.set(x,1.35,0);box(.1,.62,.1,bone,0,-.25,0,a);g.add(a);legs.push(a)}
    for(const x of[-.13,.13]){const a=new THREE.Group();a.position.set(x,.72,0);box(.12,.7,.12,bone,0,-.32,0,a);g.add(a);legs.push(a)}
    // İskeletin elinde görünen kavisli yay ve kirişi.
    const bow=new THREE.Group();bow.position.set(-.43,1.25,-.12);bow.rotation.y=-.12;box(.07,.62,.07,wood,0,0,0,bow);box(.045,.46,.045,wood,.025,0,0,bow);const string=new THREE.Mesh(new THREE.BoxGeometry(.018,.58,.018),dark);bow.add(string);g.add(bow);
  }else if(type==='creeper'){const green=M('creeper_skin'),face=M('skeleton_shadow');box(.58,.95,.34,green,0,1.05,0);box(.58,.58,.58,green,0,1.78,0);box(.36,.22,.025,face,0,1.78,-.3);for(const x of[-.16,.16]){const a=new THREE.Group();a.position.set(x,.58,0);box(.18,.58,.18,green,0,-.29,0,a);g.add(a);legs.push(a)}
  }else if(type==='spider'){const black=M('spider_skin'),eye=new THREE.MeshBasicMaterial({color:0xd51e18});mats.push(eye);box(.9,.34,1.05,black,0,.58,0);box(.48,.34,.48,black,0,.72,-.62);for(const x of[-.18,.18])box(.1,.08,.03,eye,x,.78,-.87);for(let i=0;i<8;i++){const side=i<4?-1:1,j=i%4,a=new THREE.Group();a.position.set(side*.32,.55,(j-1.5)*.28);a.rotation.z=side*(.5+j*.12);box(.09,.65,.09,black,side*.24,-.24,0,a);g.add(a);legs.push(a)}
  }else if(type==='chicken'){
    const body=M('tavuk_govde'),face=M('tavuk_yuz'),wing=M('tavuk_kanat'),beak=new THREE.MeshBasicMaterial({color:0xe5a52e}),legMat=new THREE.MeshBasicMaterial({color:0xd85a3f});
    mats.push(beak,legMat);
    box(.48,.48,.62,body,0,.72,0);
    box(.34,.34,.34,[face,face,face,face,face,face],0,1.08,-.25);
    box(.16,.08,.14,beak,0,.98,-.46);box(.10,.13,.07,legMat,0,.78,-.47);
    for(const x of[-.13,.13]){box(.055,.2,.055,legMat,x,.24,0);box(.16,.045,.12,legMat,x,.14,-.04)}
    for(const side of[-1,1]){const p=new THREE.Group();p.position.set(side*.23,.77,0);box(.08,.28,.36,wing,side*.04,0,0,p);g.add(p);wings.push({p,side})}
    box(.12,.12,.16,body,0,.91,.34);
  }else if(custom){
    const cfg=custom,gm=faceMaterials(cfg,GORSEL.cfg.varsayilan_entity||'cowBody');mats.push(...gm);
    const bodyH=cfg.model?.govdeYukseklik||.9,bodyW=cfg.model?.govdeGenislik||.72,bodyD=cfg.model?.govdeDerinlik||1.05;
    box(bodyW,bodyH,bodyD,gm,0,.92,0);
    box(bodyW*.62,bodyH*.68,bodyD*.48,gm,0,1.42,-bodyD*.52);
    const legMat=gm;
    [[-.23,-.34],[.23,-.34],[-.23,.34],[.23,.34]].forEach(([x,z])=>{const p=new THREE.Group();p.position.set(x,.55,z);box(.18,.55,.18,legMat,0,-.275,0,p);g.add(p);legs.push(p)});
  }else{
    const cowLegacy=cowTex=>cowTex;
    const cowTex=GORSEL.cfg.varsayilan_entity||'cowBody';
    const body=M(cow?cowTex:'wool',cow?0xffffff:SHEEPC[v]),skin=M(cow?cowTex:'sheepSkin'),face=M(cow?(cowTex?'cowFace':'cowFace'):'sheepFace'),lm=M(cow?cowTex:'sheepSkin');
    const leg=(x,z,h)=>{const p=new THREE.Group();p.position.set(x,h,z);box(.22,h,.22,lm,0,-h/2,0,p);g.add(p);legs.push(p)};
    if(cow){box(.74,.66,1.14,body,0,.95,0);box(.52,.5,.46,[skin,skin,skin,skin,skin,face],0,1.25,-.78);box(.08,.2,.08,M('skin',0xe8e0c8),-.24,1.6,-.7);box(.08,.2,.08,M('skin',0xe8e0c8),.24,1.6,-.7);[[-.24,-.42],[.24,-.42],[-.24,.42],[.24,.42]].forEach(([x,z])=>leg(x,z,.62))}
    else{box(.84,.74,1.04,body,0,.98,0);box(.44,.44,.44,[skin,skin,skin,skin,skin,face],0,1.28,-.7);[[-.24,-.34],[.24,-.34],[-.24,.34],[.24,.34]].forEach(([x,z])=>leg(x,z,.58))}
  }
  g.userData={legs,mats,wings,base:mats.map(m=>m.color.clone())};return g
}
function deathDust(x,y,z){
  const group=new THREE.Group();group.position.set(x,y+.45,z);scene.add(group);
  const mat=new THREE.MeshBasicMaterial({color:0xb8b8b8,transparent:true,opacity:.75,depthWrite:false});
  for(let i=0;i<9;i++){const q=new THREE.Mesh(new THREE.BoxGeometry(.12,.12,.12),mat.clone());const a=i/9*Math.PI*2,r=.12+Math.random()*.18;q.position.set(Math.cos(a)*r,Math.random()*.35,Math.sin(a)*r);q.userData.v=new THREE.Vector3(Math.cos(a)*(.35+Math.random()*.5),.5+Math.random()*.6,Math.sin(a)*(.35+Math.random()*.5));group.add(q)}
  return {group,t:0};
}
const MobView={m:new Map(),dead:[],update(list,dt){const seen=new Set();
  for(const[id,t,x,y,z,yaw,hp,v,hurt,mv,burn,falling,white]of list){seen.add(id);let o=this.m.get(id);
    if(!o){const g=buildMob(t,v);g.position.set(x,y,z);g.rotation.y=yaw;scene.add(g);o={g,ph:Math.random()*6,type:t};this.m.set(id,o)}
    const g=o.g,k=Math.min(1,dt*12);g.position.x+=(x-g.position.x)*k;g.position.y+=(y-g.position.y)*k;g.position.z+=(z-g.position.z)*k;
    let d=yaw-g.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));g.rotation.y+=d*k;
    if(mv)o.ph+=dt*(hurt?14:9);else o.ph+=dt*(t==='chicken'&&falling?18:3);const a=mv?Math.sin(o.ph)*.7:0,L=g.userData.legs;L.forEach((l,i)=>l.rotation.x=Math.sin(o.ph+(i%2)*Math.PI)*.7);if(t==='chicken')g.userData.wings.forEach(w=>w.p.rotation.z=(falling?1.0:.18)*Math.sin(o.ph*1.5)*w.side);
    g.userData.mats.forEach((m,i)=>{m.color.copy(g.userData.base[i]);if(hurt||burn)m.color.multiply(HURTC);if(white)m.color.setRGB(1,1,1)});g.rotation.z=0;g.visible=Math.hypot(x-P.x,z-P.z)<Math.min(R*16+8,72)}
  for(const[id,o]of this.m)if(!seen.has(id)){if(o.type!=='arrow')this.dead.push({o,fx:deathDust(o.g.position.x,o.g.position.y,o.g.position.z),t:0});scene.remove(o.g);this.m.delete(id)}
  for(let i=this.dead.length-1;i>=0;i--){const d=this.dead[i];d.t+=dt;d.o.g.rotation.z=-Math.min(Math.PI/2,Math.max(0,(d.t-.0)/.08)*Math.PI/2);d.o.g.visible=true;d.fx.t+=dt;for(const q of d.fx.group.children){q.position.addScaledVector(q.userData.v,dt);q.material.opacity=Math.max(0,.75-d.fx.t*2.5)}if(d.t>=.25){scene.remove(d.o.g);scene.remove(d.fx.group);this.dead.splice(i,1)}}}};
