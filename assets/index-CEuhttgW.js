var Tc=Object.defineProperty;var bc=(s,e,t)=>e in s?Tc(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var C=(s,e,t)=>bc(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const cr=["PZ","NZ","PX","NX","PY","NY"],Xn={PZ:{right:[1,0,0],up:[0,1,0],normal:[0,0,1]},NZ:{right:[-1,0,0],up:[0,1,0],normal:[0,0,-1]},PX:{right:[0,0,-1],up:[0,1,0],normal:[1,0,0]},NX:{right:[0,0,1],up:[0,1,0],normal:[-1,0,0]},PY:{right:[1,0,0],up:[0,0,-1],normal:[0,1,0]},NY:{right:[1,0,0],up:[0,0,1],normal:[0,-1,0]}};function Mr(s,e){return s[0]*e[0]+s[1]*e[1]+s[2]*e[2]}function Gi(s,e){return[s[0]*e,s[1]*e,s[2]*e]}function xr(s,e){return[s[0]+e[0],s[1]+e[1],s[2]+e[2]]}function Ec(s){for(const e of cr){const t=Xn[e].normal;if(t[0]===s[0]&&t[1]===s[1]&&t[2]===s[2])return e}throw new Error(`No face matching normal [${s.join(", ")}]`)}function ta(s){return`${s.face}:${s.row}:${s.col}`}function vn(s){const e=s.split(":");if(e.length!==3)throw new Error(`Invalid TileId: ${s}`);const t=e[0];if(!(t in Xn))throw new Error(`Invalid face in TileId: ${s}`);const n=Number(e[1]),i=Number(e[2]);if(!Number.isInteger(n)||!Number.isInteger(i))throw new Error(`Invalid coordinates in TileId: ${s}`);return{face:t,row:n,col:i}}function wc(s,e){try{const{row:t,col:n}=vn(e);return t>=0&&t<s&&n>=0&&n<s}catch{return!1}}function Ac(s){const e=[];for(const t of cr)for(let n=0;n<s;n++)for(let i=0;i<s;i++)e.push(ta({face:t,row:n,col:i}));return e}function Cc(s,e){const t=Xn[s];switch(e){case"UP":return t.up;case"DOWN":return Gi(t.up,-1);case"LEFT":return Gi(t.right,-1);case"RIGHT":return t.right}}function es(s,e,t){const{face:n,row:i,col:r}=vn(e),a=Cc(n,t);let o=i,l=r;if(t==="UP"&&(o-=1),t==="DOWN"&&(o+=1),t==="LEFT"&&(l-=1),t==="RIGHT"&&(l+=1),o>=0&&o<s&&l>=0&&l<s)return{tileId:ta({face:n,row:o,col:l}),crossesEdge:!1,edgeDirection:a};const c=Xn[n],h=Ec(a),u=Xn[h],d=(r+.5)/s*2-1,f=1-(i+.5)/s*2,g=xr(Gi(c.right,d),Gi(c.up,f)),_=xr(g,Gi(a,-Mr(g,a))),m=1-1/s,p=xr(_,Gi(c.normal,m)),b=Mr(p,u.right),T=Mr(p,u.up),y=Math.max(0,Math.min(s-1,Math.floor((b+1)/2*s))),L=Math.max(0,Math.min(s-1,Math.floor((1-T)/2*s)));return{tileId:ta({face:h,row:L,col:y}),crossesEdge:!0,edgeDirection:a}}function $a(s,e,t){const{face:n}=vn(e),i=[];let r=e;for(let a=0;a<s;a++){const o=es(s,r,t);if(o.crossesEdge||vn(o.tileId).face!==n)break;i.push(o.tileId),r=o.tileId}return i}function Ka(s,e,t){const n=$a(s,e,t),i=n.length>0?n[n.length-1]:e,r=es(s,i,t);return{edgeTileId:i,wrappedTileId:r.tileId}}function Il(s,e,t){return es(s,e,t).crossesEdge}function zi(s,e,t){var o,l;if(((o=e.energyLink)==null?void 0:o.role)==="lock"){for(const c of t.values())if(c.id!==e.id&&((l=c.energyLink)==null?void 0:l.role)==="key"&&c.energyLink.pairId===e.energyLink.pairId)return{blockerId:c.id,crossEdge:!1,reason:"energy-lock"}}const n=$a(s,e.id,e.dir);for(const c of n)if(t.has(c))return{blockerId:c,crossEdge:!1,reason:"ray"};const{edgeTileId:i,wrappedTileId:r}=Ka(s,e.id,e.dir),a=t.get(r);if(a!=null&&a.guardDir){const c=es(s,r,a.guardDir);if(c.crossesEdge&&c.tileId===i)return{blockerId:r,crossEdge:!0,reason:"edge-guard"}}return null}function Dl(s){const e=[];s.size!==2&&s.size!==3&&e.push(`Unsupported cube size: ${String(s.size)}`),s.plates.length===0&&e.push("Level must contain at least one plate.");const t=new Map,n=new Map,i=new Map;let r=0;for(const h of s.plates){if(!wc(s.size,h.id)){e.push(`Plate "${h.id}" is out of bounds for size ${s.size}.`);continue}if(t.has(h.id)){e.push(`Duplicate plate "${h.id}".`);continue}h.guardDir&&(Il(s.size,h.id,h.guardDir)||e.push(`Plate "${h.id}" guardDir "${h.guardDir}" is not on a cube boundary edge.`),h.guardDir===h.dir&&e.push(`Plate "${h.id}" guardDir cannot equal slide dir "${h.dir}".`)),h.energyLink&&(h.energyLink.role==="key"?n.set(h.energyLink.pairId,(n.get(h.energyLink.pairId)??0)+1):(i.set(h.energyLink.pairId,(i.get(h.energyLink.pairId)??0)+1),r+=1)),t.set(h.id,h)}for(const h of[1,2]){const u=n.get(h)??0,d=i.get(h)??0;u>1&&e.push(`Energy pair ${h} has ${u} keys (expected at most 1).`),(u>0&&d===0||d>0&&u===0)&&e.push(`Energy pair ${h} must have matching key and lock plates.`)}if(e.length>0)return{valid:!1,errors:e,initialFreeCount:0,maxChainDepth:0,crossEdgeGuardCount:0,energyLockCount:0};const a=new Set;for(const h of t.values()){const{edgeTileId:u,wrappedTileId:d}=Ka(s.size,h.id,h.dir),f=t.get(d);if(f!=null&&f.guardDir){const g=es(s.size,d,f.guardDir);g.crossesEdge&&g.tileId===u&&a.add(f.id)}}const o=new Map(t);let l=0,c=0;for(;o.size>0;){const h=[];for(const u of o.values())zi(s.size,u,o)===null&&h.push(u.id);if(h.length===0){e.push("Level contains a blocking deadlock/cycle and is unsolvable.");break}l+=1,l===1&&(c=h.length);for(const u of h)o.delete(u)}return{valid:e.length===0,errors:e,initialFreeCount:c,maxChainDepth:l,crossEdgeGuardCount:a.size,energyLockCount:r}}class Rc{constructor(){C(this,"level",null);C(this,"platesById",new Map);C(this,"attached",new Map);C(this,"states",new Map);C(this,"initialOutFaces",new Set);C(this,"completedFaces",new Set);C(this,"undoStack",[]);C(this,"moveCount",0)}loadLevel(e){const t=Dl(e);if(!t.valid)throw new Error(`Invalid level ${e.id} ("${e.name}"): ${t.errors.join("; ")}`);this.level=e,this.resetInternal()}resetInternal(){if(!this.level)throw new Error("No level loaded.");const{plates:e}=this.level;this.platesById.clear(),this.attached.clear(),this.states.clear(),this.initialOutFaces.clear(),this.completedFaces.clear(),this.undoStack=[],this.moveCount=0;for(const t of e)this.platesById.set(t.id,t),this.attached.set(t.id,t),this.states.set(t.id,"attached"),this.initialOutFaces.add(vn(t.id).face)}getBlocker(e){if(!this.level)return null;const t=this.attached.get(e);return t?zi(this.level.size,t,this.attached):null}isTileFree(e){if(!this.level)return!1;const t=this.attached.get(e);return t?zi(this.level.size,t,this.attached)===null:!1}pushTile(e){var h,u;if(!this.level||this.attached.size===0)return{status:"ignored",tileId:e};const t=this.attached.get(e);if(!t)return{status:"ignored",tileId:e};const n=zi(this.level.size,t,this.attached);if(n)return{status:"blocked",tileId:e,dir:t.dir,blockerId:n.blockerId,crossEdge:n.crossEdge,reason:n.reason};const i=[];for(const d of this.attached.values())d.id!==e&&zi(this.level.size,d,this.attached)!==null&&i.push(d.id);const r=[];if(((h=t.energyLink)==null?void 0:h.role)==="key"){const d=t.energyLink.pairId;for(const f of this.attached.values())f.id!==e&&((u=f.energyLink)==null?void 0:u.role)==="lock"&&f.energyLink.pairId===d&&r.push(f.id)}this.attached.delete(e),this.states.set(e,"removed"),this.undoStack.push(e),this.moveCount+=1;const a=vn(e).face;let o=null;this.initialOutFaces.has(a)&&this.isFaceEmpty(a)&&!this.completedFaces.has(a)&&(this.completedFaces.add(a),o=a);const l=this.attached.size===0,c=i.filter(d=>zi(this.level.size,this.attached.get(d),this.attached)===null);return{status:"pushed",tileId:e,dir:t.dir,faceCompleted:o,levelCompleted:l,newlyFreed:c,unlockedLockIds:r}}undo(){if(!this.level||this.undoStack.length===0||this.attached.size===0)return{undoneTileId:null,snapshot:this.getSnapshot()};const e=this.undoStack.pop(),t=this.platesById.get(e);return t&&(this.attached.set(e,t),this.states.set(e,"attached"),this.completedFaces.delete(vn(e).face)),this.moveCount=Math.max(0,this.moveCount-1),{undoneTileId:e,snapshot:this.getSnapshot()}}reset(){return this.resetInternal(),this.getSnapshot()}isFaceEmpty(e){for(const t of this.attached.values())if(vn(t.id).face===e)return!1;return!0}getSnapshot(){if(!this.level)throw new Error("No level loaded.");const e={};for(const[t,n]of this.states.entries())e[t]=n;return{levelId:this.level.id,levelName:this.level.name,size:this.level.size,plates:this.level.plates,states:e,remainingOut:this.attached.size,totalOut:this.level.plates.length,moveCount:this.moveCount,canUndo:this.undoStack.length>0&&this.attached.size>0,completed:this.attached.size===0,completedFaces:[...this.completedFaces]}}}function Pc(s){const e=Math.max(0,Math.ceil(s)),t=Math.floor(e/60),n=e%60;return`${t}:${String(n).padStart(2,"0")}`}class Lc{constructor(){C(this,"limitSec",null);C(this,"remainingSec",null);C(this,"state","idle")}configure(e){if(e===null||!Number.isFinite(e)||e<=0){this.limitSec=null,this.remainingSec=null,this.state="idle";return}this.limitSec=e,this.remainingSec=e,this.state="idle"}start(){this.limitSec===null||this.remainingSec===null||(this.state==="idle"||this.state==="paused")&&(this.state="running")}pause(){this.state==="running"&&(this.state="paused")}resume(){this.state==="paused"&&(this.state="running")}stop(){this.state="stopped"}tick(e){return this.state!=="running"||this.remainingSec===null||e<=0?!1:(this.remainingSec=Math.max(0,this.remainingSec-e),this.remainingSec<=0?(this.remainingSec=0,this.state="expired",!0):!1)}addTime(e){this.limitSec===null||e<=0||(this.remainingSec=(this.remainingSec??0)+e,this.state="running")}isTimed(){return this.limitSec!==null}isExpired(){return this.state==="expired"}getRemainingSec(){return this.remainingSec}getLimitSec(){return this.limitSec}getState(){return this.state}}function hs(s){const e=Math.max(0,Math.round(s)),t=Math.round(e/10),n=t%100,i=Math.floor(t/100),r=Math.floor(i/60),a=i%60,o=String(n).padStart(2,"0");return r===0?`${a}.${o}s`:`${r}:${String(a).padStart(2,"0")}.${o}`}class Ic{constructor(){C(this,"elapsedMs",0);C(this,"state","idle")}reset(){this.elapsedMs=0,this.state="idle"}start(){this.elapsedMs=0,this.state="running"}pause(){this.state==="running"&&(this.state="paused")}resume(){this.state==="paused"&&(this.state="running")}stop(){this.state="stopped"}tick(e){this.state!=="running"||!Number.isFinite(e)||e<=0||(this.elapsedMs+=e*1e3)}getElapsedMs(){return Math.round(this.elapsedMs)}isRunning(){return this.state==="running"}}const Ul=["UP","DOWN","LEFT","RIGHT"],_o=new Map;function Dc(s){const e=_o.get(s);if(e)return e;const t=Ac(s),n=new Map,i=new Map,r=new Map;for(const o of t){n.set(o,vn(o).face);const l={},c=[];for(const h of Ul){const u=$a(s,o,h),d=Ka(s,o,h);l[h]={ray:u,edgeTileId:d.edgeTileId,wrappedTileId:d.wrappedTileId},Il(s,o,h)&&c.push({dir:h,seamTarget:es(s,o,h).tileId})}i.set(o,l),r.set(o,c)}const a={allCells:t,faceOf:n,cellDirs:i,boundaryGuards:r};return _o.set(s,a),a}function Uc(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function vo(s,e){for(let t=s.length-1;t>0;t--){const n=Math.floor(e()*(t+1));[s[t],s[n]]=[s[n],s[t]]}return s}function na(s,e,t){const n=s.cellDirs.get(e.id)[e.dir];for(let r=0;r<n.ray.length;r++)if(t.has(n.ray[r]))return!0;const i=t.get(n.wrappedTileId);if(i!=null&&i.guardDir){const r=s.cellDirs.get(i.id)[i.guardDir];if(r.ray.length===0&&r.wrappedTileId===n.edgeTileId)return!0}return!1}function Za(s){const e=[...s.plates].sort((t,n)=>t.id.localeCompare(n.id)).map(t=>{const n=t.guardDir?`+${t.guardDir}`:"",i=t.energyLink?`+${t.energyLink.role[0].toUpperCase()}${t.energyLink.pairId}`:"";return`${t.id}:${t.dir}${n}${i}`}).join(",");return`${s.size}|${e}`}function Fc(s,e,t,n,i){const r=new Map(e),a=new Map;let o=0,l=0;for(;r.size>0;){o+=1;const u=[];for(const d of r.values())na(s,d,r)||u.push(d.id);if(u.length===0)break;o===1&&(l=u.length);for(const d of u)a.set(d,o),r.delete(d)}let c=l;const h=Math.min(2,t);for(let u=1;u<=h;u++){const d=u,f=[...e.values()].filter(I=>!I.energyLink);if(f.length<2)break;const g=f.filter(I=>(a.get(I.id)??99)===1),_=f.filter(I=>(a.get(I.id)??99)<=2),m=g.length>0?g:_;if(m.length===0)break;const p=m[Math.floor(i()*m.length)],b=a.get(p.id)??1,T=s.faceOf.get(p.id),y=f.filter(I=>{if(I.id===p.id)return!1;const S=a.get(I.id)??1;return b===1&&S===1&&c-1>=n.minFree?!0:S>b});if(y.length===0)break;const L=y.filter(I=>s.faceOf.get(I.id)!==T),R=L.length>0?L:y,w=R[Math.floor(i()*R.length)];(a.get(w.id)??1)===1&&(c-=1),e.set(p.id,{...p,energyLink:{role:"key",pairId:d}}),e.set(w.id,{...w,energyLink:{role:"lock",pairId:d}})}}function Nc(s){var n;const e=Dc(s.size),t=400;for(let i=0;i<t;i++){const r=Uc(s.seed*2654435761+i*1013904223>>>0),a=new Map,o=new Set(e.allCells);let l=new Set;const c=new Map;let h=0,u=!1;for(;a.size<s.plateCount;){const _=s.plateCount-a.size,m=vo([...o],r),p=s.size===3?22:m.length,b=m.slice(0,p),T=l.size>s.maxFree||_<=5&&l.size>s.maxFree,y=s.allowEdgeGuards&&h<s.minEdgeGuards,L=[...a.values()];let R=null,w=-1/0;const I=[];for(const V of b){const B=e.cellDirs.get(V),N=e.boundaryGuards.get(V);let O=0,G=0;for(let H=0;H<L.length;H++){const Q=L[H];e.cellDirs.get(Q.id)[Q.dir].ray.includes(V)&&(G+=1,l.has(Q.id)&&(O+=1))}const Y=vo([...Ul],r);for(const H of Y){const Q={id:V,dir:H};if(na(e,Q,a))continue;const te=B[H];let me=!1;for(let Ye=0;Ye<te.ray.length;Ye++)if(o.has(te.ray[Ye])){me=!0;break}!me&&s.allowEdgeGuards&&o.has(te.wrappedTileId)&&(me=!0);let Ue,Xe=0,$=0;if(s.allowEdgeGuards){let Ye=0;for(const ze of N){if(ze.dir===H)continue;let be=0,A=0;for(let et=0;et<L.length;et++){const Pe=L[et];e.cellDirs.get(Pe.id)[Pe.dir].edgeTileId===ze.seamTarget&&(A+=1,l.has(Pe.id)&&(be+=1))}if(A>0){const et=be*10+A*3;et>Ye&&(Ye=et,Ue=ze.dir,Xe=be,$=A)}}}const se=Ue!==void 0&&(y||r()<.35||Xe>0),ge=se?{id:V,dir:H,guardDir:Ue}:Q,ne=O+(se?Xe:0),Me=G+(se?$:0);let De=r()*2.2;De+=ne*(T?20:10),De+=Me*3,!me&&_>2?De-=l.size>=s.minFree?22:4:me&&(De+=6),se&&y&&(De+=14),a.size>=1&&Me===0&&l.size>=s.minFree&&(De-=10);const Ae=e.faceOf.get(V);l.size<s.maxFree&&a.size>=3&&(c.get(Ae)??0)===0&&(De+=1.5),(I.length<3||De>w-3)&&(I.push({plate:ge,score:De}),De>w&&(w=De,R=ge))}}if(!R){u=!0;break}I.sort((V,B)=>B.score-V.score);const S=I[Math.floor(r()*Math.min(2,I.length))].plate;a.set(S.id,S),o.delete(S.id);const M=e.faceOf.get(S.id);c.set(M,(c.get(M)??0)+1),S.guardDir&&(h+=1);const P=new Set;for(const V of a.values())na(e,V,a)||P.add(V.id);l=P}if(u||a.size<s.plateCount||l.size<s.minFree||l.size>s.maxFree)continue;s.allowEnergyLocks&&(s.minEnergyLocks??0)>0&&Fc(e,a,s.minEnergyLocks??1,{minFree:s.minFree,maxFree:s.maxFree},r);const d={id:s.id,key:s.key,name:s.name,size:s.size,timeLimitSec:s.timeLimitSec,plates:[...a.values()]},f=Dl(d);if(!f.valid||f.initialFreeCount<s.minFree||f.initialFreeCount>s.maxFree||f.maxChainDepth<s.minDepth||f.crossEdgeGuardCount<s.minEdgeGuards||f.energyLockCount<(s.minEnergyLocks??0))continue;const g=Za(d);if(!((n=s.excludeSignatures)!=null&&n.has(g)))return d}throw new Error(`Failed to generate V2 level ${s.id} ("${s.name}") within ${t} attempts.`)}const jn={extraTimeSec:20,warningThresholdSec:10},Fl=[{id:1,key:"lvl2-premier-glissement",name:"Premier Glissement",size:2,plates:[{id:"PZ:0:0",dir:"RIGHT"},{id:"PZ:0:1",dir:"RIGHT"},{id:"PZ:1:1",dir:"UP"}]},{id:2,key:"lvl2-double-voie",name:"Double Voie",size:2,plates:[{id:"PZ:0:0",dir:"RIGHT"},{id:"PZ:0:1",dir:"DOWN"},{id:"PZ:1:1",dir:"DOWN"},{id:"PX:0:0",dir:"DOWN"},{id:"PX:1:0",dir:"DOWN"}]},{id:3,key:"lvl2-tour-du-cube",name:"Tour du Cube",size:2,plates:[{id:"PZ:0:0",dir:"DOWN"},{id:"PZ:1:0",dir:"RIGHT"},{id:"PZ:1:1",dir:"RIGHT"},{id:"PX:0:1",dir:"LEFT"},{id:"PY:1:0",dir:"RIGHT"},{id:"NX:0:1",dir:"LEFT"}]},{id:4,key:"lvl2-premier-chrono",name:"Premier Chrono",size:2,timeLimitSec:42,plates:[{id:"PZ:0:0",dir:"RIGHT"},{id:"PZ:0:1",dir:"DOWN"},{id:"PZ:1:1",dir:"RIGHT"},{id:"PX:0:0",dir:"RIGHT"},{id:"PX:0:1",dir:"DOWN"},{id:"PX:1:1",dir:"LEFT"},{id:"PY:1:0",dir:"RIGHT"},{id:"PY:1:1",dir:"UP"}]},{id:5,key:"lvl2-cadence",name:"Cadence",size:2,timeLimitSec:45,plates:[{id:"PZ:0:0",dir:"DOWN"},{id:"PZ:1:0",dir:"RIGHT"},{id:"PZ:1:1",dir:"UP"},{id:"PZ:0:1",dir:"RIGHT"},{id:"PX:0:0",dir:"DOWN"},{id:"PX:1:0",dir:"RIGHT"},{id:"PY:0:1",dir:"DOWN"},{id:"PY:1:1",dir:"LEFT"},{id:"PY:1:0",dir:"UP"},{id:"NX:1:1",dir:"RIGHT"}]}],Oc=["Impulsion","Alignement","Prisme","Traction","Déclic","Horizon 3D","Matrice","Relais","Tension","Flux","Butée d'Arête","Verrou Croisé","Spirale","Noyau","Respiration","Résonance","Équilibre","Secteur","Vortex","Pause Azur","Catalyse","Mirage","Synapse","Polarité","Souffle Néon","Orbital","Torsion","Parallaxe","Cortex","Clairière","Distorsion","Magnétite","Astrolabe","Séquence","Accalmie","Nébuleuse","Photon","Néodyme","Éclipse","Oxygène","Pulsation","Surcharge","Hyperion","Quasar","Intervalle","Coupole","Périgée","Strate","Éther","Sérénité","Solstice","Aurore","Chronos","Oscillation","Palier","Alchimie","Symétrie","Liaison","Turbulence","Lueur Calme","Titan","Infinité","Méridien","Ascension","Souffle","Vecteur","Spectre","Transcendance","Éternité","Reflux","Nova","Apex","Convergence","Horizon Bleu","Pause Solaire","Cascade","Fusion","Zénith","Prélude","Calme","Supernova","Gravité","Sillage","Monolithe","Éclat","Dynamo","Fractale","Astre","Vitesse","Élan","Paradoxe","Système","Oméga","Avant-Dernier","Singularité"];function Bc(){const s=[];for(let e=6;e<=100;e++){const t=Oc[e-6]??`Noyau ${e}`,n=e>=20&&e<=95&&e%5===0;if(e<=10){const i=9+(e-6),r=4.4-(e-6)*.14;s.push({id:e,name:t,size:2,plateCount:i,allowEdgeGuards:!1,minEdgeGuards:0,minFree:2,maxFree:5,minDepth:2,allowEnergyLocks:!1,minEnergyLocks:0,timeLimitSec:Math.max(40,Math.round(i*r))})}else if(e<=15){const i=e-11,r=10+i*2,a=4.2-i*.16;s.push({id:e,name:t,size:3,plateCount:r,allowEdgeGuards:!1,minEdgeGuards:0,minFree:2,maxFree:6,minDepth:3,allowEnergyLocks:!1,minEnergyLocks:0,timeLimitSec:Math.max(44,Math.round(r*a))})}else{const i=(e-16)/84;let r;e===100?r=34:n?r=Math.round(13+i*9):r=Math.min(32,Math.round(12+i*20));const a=n?1:Math.min(7,Math.max(2,Math.round(2+i*5))),o=n?2.65-i*.45:3.85-i*2.09,l=Math.max(24,Math.round(r*o)),c=e>=31,h=c?e>=61&&!n?2:1:0;s.push({id:e,name:t,size:3,plateCount:r,allowEdgeGuards:!0,minEdgeGuards:a,minFree:n?2:1,maxFree:n?4:Math.max(3,Math.round(4-i)),minDepth:n?3:Math.min(7,4+Math.floor(i*3)),allowEnergyLocks:c,minEnergyLocks:h,timeLimitSec:l})}}return s}const kc=Bc(),Mo=new Set(Fl.map(Za)),zc=kc.map(s=>{const e=Nc({id:s.id,key:`lvl2-gen-${s.id}`,name:s.name,size:s.size,seed:22e3+s.id*179,plateCount:s.plateCount,allowEdgeGuards:s.allowEdgeGuards,minEdgeGuards:s.minEdgeGuards,minFree:s.minFree,maxFree:s.maxFree,minDepth:s.minDepth,allowEnergyLocks:s.allowEnergyLocks,minEnergyLocks:s.minEnergyLocks,timeLimitSec:s.timeLimitSec,excludeSignatures:Mo});return Mo.add(Za(e)),e}),Ht=[...Fl,...zc],As={id:"neo-pulse",name:"Cyan Glacé",backgroundTop:"#070A12",backgroundBottom:"#101626",chassisColor:"#121722",chassisRoughness:.22,chassisMetalness:.82,frameTrimColor:"#252F45",frameTrimEmissive:"#38F2FF",tileInTint:"#0D121D",facePalette:{PZ:"#38F2FF",PX:"#58D6FF",NX:"#9D7BFF",PY:"#5CFFE1",NY:"#6DA8FF",NZ:"#B388FF"},corePrimary:"#2EEBFF",coreSecondary:"#62B8FF",coreDeep:"#04243A",plateMetalColor:"#101622",tileRoughness:.12,tileClearcoat:1,tileClearcoatRoughness:.06,emissiveIntensityOut:.06,emissiveIntensityIn:.02,latchBodyColor:"#252F45",latchTipEmissive:1,faceGlowColor:"#38F2FF"},Gc={...As,id:"cyber-circuit",name:"Circuit Néon",facePalette:{PZ:"#24E8FF",PX:"#52FFD8",NX:"#38D6FF",PY:"#7CFFE8",NY:"#45B8FF",NZ:"#5EEBFF"},corePrimary:"#24E8FF",coreSecondary:"#52FFD8",coreDeep:"#052A36",plateMetalColor:"#161E2B",hasCircuitOverlay:!0,frameTrimEmissive:"#24E8FF",faceGlowColor:"#24E8FF"},Hc={...As,id:"solar-obsidian",name:"Or Obsidienne",facePalette:{PZ:"#FFB638",PX:"#FF9238",NX:"#FFD36B",PY:"#FFE08A",NY:"#FF7D2E",NZ:"#FFB054"},corePrimary:"#FFB638",coreSecondary:"#FF6E2E",coreDeep:"#331804",plateMetalColor:"#100E12",frameTrimEmissive:"#FFB638",faceGlowColor:"#FFB638"},Vc={...As,id:"astral-prism",name:"Prisme Violet",facePalette:{PZ:"#34F0FF",PX:"#C46BFF",NX:"#5CE8FF",PY:"#D48CFF",NY:"#8278FF",NZ:"#E3A4FF"},corePrimary:"#B85CFF",coreSecondary:"#2EEBFF",coreDeep:"#1A0B3B",plateMetalColor:"#11101C",frameTrimEmissive:"#B85CFF",faceGlowColor:"#B85CFF"},Wc=[As,Gc,Hc,Vc];function xo(s){return Wc.find(e=>e.id===s)??As}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ja="174",Xc=0,yo=1,qc=2,Nl=1,Yc=2,Rn=3,Yn=0,wt=1,nn=2,In=0,Vi=1,ot=2,So=3,To=4,$c=5,ci=100,Kc=101,Zc=102,jc=103,Jc=104,Qc=200,eh=201,th=202,nh=203,ia=204,sa=205,ih=206,sh=207,rh=208,ah=209,oh=210,lh=211,ch=212,hh=213,uh=214,ra=0,aa=1,oa=2,qi=3,la=4,ca=5,ha=6,ua=7,Ol=0,dh=1,fh=2,qn=0,Bl=1,kl=2,zl=3,Ja=4,Gl=5,Hl=6,Vl=7,Wl=300,Yi=301,$i=302,da=303,fa=304,mr=306,di=1e3,fi=1001,pa=1002,mn=1003,ph=1004,Ps=1005,Mn=1006,yr=1007,pi=1008,Fn=1009,Xl=1010,ql=1011,bs=1012,Qa=1013,mi=1014,Pn=1015,xn=1016,eo=1017,to=1018,Ki=1020,Yl=35902,$l=1021,Kl=1022,pn=1023,Zl=1024,jl=1025,Wi=1026,Zi=1027,Jl=1028,no=1029,Ql=1030,io=1031,so=1033,ir=33776,sr=33777,rr=33778,ar=33779,ma=35840,ga=35841,_a=35842,va=35843,Ma=36196,xa=37492,ya=37496,Sa=37808,Ta=37809,ba=37810,Ea=37811,wa=37812,Aa=37813,Ca=37814,Ra=37815,Pa=37816,La=37817,Ia=37818,Da=37819,Ua=37820,Fa=37821,or=36492,Na=36494,Oa=36495,ec=36283,Ba=36284,ka=36285,za=36286,mh=3200,gh=3201,tc=0,_h=1,Wn="",Et="srgb",ji="srgb-linear",hr="linear",st="srgb",xi=7680,bo=519,vh=512,Mh=513,xh=514,nc=515,yh=516,Sh=517,Th=518,bh=519,Ga=35044,Eo="300 es",Ln=2e3,ur=2001;class ts{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let wo=1234567;const ys=Math.PI/180,Es=180/Math.PI;function Dn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ct[s&255]+Ct[s>>8&255]+Ct[s>>16&255]+Ct[s>>24&255]+"-"+Ct[e&255]+Ct[e>>8&255]+"-"+Ct[e>>16&15|64]+Ct[e>>24&255]+"-"+Ct[t&63|128]+Ct[t>>8&255]+"-"+Ct[t>>16&255]+Ct[t>>24&255]+Ct[n&255]+Ct[n>>8&255]+Ct[n>>16&255]+Ct[n>>24&255]).toLowerCase()}function qe(s,e,t){return Math.max(e,Math.min(t,s))}function ro(s,e){return(s%e+e)%e}function Eh(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function wh(s,e,t){return s!==e?(t-s)/(e-s):0}function Ss(s,e,t){return(1-t)*s+t*e}function Ah(s,e,t,n){return Ss(s,e,1-Math.exp(-t*n))}function Ch(s,e=1){return e-Math.abs(ro(s,e*2)-e)}function Rh(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Ph(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Lh(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Ih(s,e){return s+Math.random()*(e-s)}function Dh(s){return s*(.5-Math.random())}function Uh(s){s!==void 0&&(wo=s);let e=wo+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Fh(s){return s*ys}function Nh(s){return s*Es}function Oh(s){return(s&s-1)===0&&s!==0}function Bh(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function kh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function zh(s,e,t,n,i){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function dn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function rt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const He={DEG2RAD:ys,RAD2DEG:Es,generateUUID:Dn,clamp:qe,euclideanModulo:ro,mapLinear:Eh,inverseLerp:wh,lerp:Ss,damp:Ah,pingpong:Ch,smoothstep:Rh,smootherstep:Ph,randInt:Lh,randFloat:Ih,randFloatSpread:Dh,seededRandom:Uh,degToRad:Fh,radToDeg:Nh,isPowerOfTwo:Oh,ceilPowerOfTwo:Bh,floorPowerOfTwo:kh,setQuaternionFromProperEuler:zh,normalize:rt,denormalize:dn};class Ce{constructor(e=0,t=0){Ce.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ve{constructor(e,t,n,i,r,a,o,l,c){Ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],b=i[1],T=i[4],y=i[7],L=i[2],R=i[5],w=i[8];return r[0]=a*_+o*b+l*L,r[3]=a*m+o*T+l*R,r[6]=a*p+o*y+l*w,r[1]=c*_+h*b+u*L,r[4]=c*m+h*T+u*R,r[7]=c*p+h*y+u*w,r[2]=d*_+f*b+g*L,r[5]=d*m+f*T+g*R,r[8]=d*p+f*y+g*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=d*_,e[4]=(h*t-i*l)*_,e[5]=(i*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Sr.makeScale(e,t)),this}rotate(e){return this.premultiply(Sr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Sr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Sr=new Ve;function ic(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function dr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Gh(){const s=dr("canvas");return s.style.display="block",s}const Ao={};function ri(s){s in Ao||(Ao[s]=!0,console.warn(s))}function Hh(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Vh(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Wh(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Co=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ro=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xh(){const s={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===st&&(i.r=Un(i.r),i.g=Un(i.g),i.b=Un(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===st&&(i.r=Xi(i.r),i.g=Xi(i.g),i.b=Xi(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Wn?hr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ji]:{primaries:e,whitePoint:n,transfer:hr,toXYZ:Co,fromXYZ:Ro,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:n,transfer:st,toXYZ:Co,fromXYZ:Ro,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),s}const je=Xh();function Un(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Xi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let yi;class qh{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{yi===void 0&&(yi=dr("canvas")),yi.width=e.width,yi.height=e.height;const n=yi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=yi}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=dr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Un(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Un(t[n]/255)*255):t[n]=Un(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Yh=0;class ao{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=Dn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Tr(i[a].image)):r.push(Tr(i[a]))}else r=Tr(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Tr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?qh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let $h=0;class Bt extends ts{constructor(e=Bt.DEFAULT_IMAGE,t=Bt.DEFAULT_MAPPING,n=fi,i=fi,r=Mn,a=pi,o=pn,l=Fn,c=Bt.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=Dn(),this.name="",this.source=new ao(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case di:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case di:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=Wl;Bt.DEFAULT_ANISOTROPY=1;class at{constructor(e=0,t=0,n=0,i=1){at.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,y=(f+1)/2,L=(p+1)/2,R=(h+d)/4,w=(u+_)/4,I=(g+m)/4;return T>y&&T>L?T<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(T),i=R/n,r=w/n):y>L?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=R/i,r=I/i):L<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(L),n=w/r,i=I/r),this.set(n,i,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kh extends ts{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Bt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new ao(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rn extends Kh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class sc extends Bt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=mn,this.minFilter=mn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zh extends Bt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=mn,this.minFilter=mn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*_,b=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){const L=Math.sqrt(T),R=Math.atan2(L,p*b);m=Math.sin(m*R)/L,o=Math.sin(o*R)/L}const y=o*b;if(l=l*m+d*y,c=c*m+f*y,h=h*m+g*y,u=u*m+_*y,m===1-o){const L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Po.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Po.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return br.copy(this).projectOnVector(e),this.sub(br)}reflect(e){return this.sub(br.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const br=new D,Po=new gi;class Cs{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ln):ln.fromBufferAttribute(r,a),ln.applyMatrix4(e.matrixWorld),this.expandByPoint(ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ls.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ls.copy(n.boundingBox)),Ls.applyMatrix4(e.matrixWorld),this.union(Ls)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ln),ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(us),Is.subVectors(this.max,us),Si.subVectors(e.a,us),Ti.subVectors(e.b,us),bi.subVectors(e.c,us),Nn.subVectors(Ti,Si),On.subVectors(bi,Ti),Jn.subVectors(Si,bi);let t=[0,-Nn.z,Nn.y,0,-On.z,On.y,0,-Jn.z,Jn.y,Nn.z,0,-Nn.x,On.z,0,-On.x,Jn.z,0,-Jn.x,-Nn.y,Nn.x,0,-On.y,On.x,0,-Jn.y,Jn.x,0];return!Er(t,Si,Ti,bi,Is)||(t=[1,0,0,0,1,0,0,0,1],!Er(t,Si,Ti,bi,Is))?!1:(Ds.crossVectors(Nn,On),t=[Ds.x,Ds.y,Ds.z],Er(t,Si,Ti,bi,Is))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Tn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Tn=[new D,new D,new D,new D,new D,new D,new D,new D],ln=new D,Ls=new Cs,Si=new D,Ti=new D,bi=new D,Nn=new D,On=new D,Jn=new D,us=new D,Is=new D,Ds=new D,Qn=new D;function Er(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Qn.fromArray(s,r);const o=i.x*Math.abs(Qn.x)+i.y*Math.abs(Qn.y)+i.z*Math.abs(Qn.z),l=e.dot(Qn),c=t.dot(Qn),h=n.dot(Qn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const jh=new Cs,ds=new D,wr=new D;class gr{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):jh.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ds.subVectors(e,this.center);const t=ds.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ds,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ds.copy(e.center).add(wr)),this.expandByPoint(ds.copy(e.center).sub(wr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const bn=new D,Ar=new D,Us=new D,Bn=new D,Cr=new D,Fs=new D,Rr=new D;class oo{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bn.copy(this.origin).addScaledVector(this.direction,t),bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ar.copy(e).add(t).multiplyScalar(.5),Us.copy(t).sub(e).normalize(),Bn.copy(this.origin).sub(Ar);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Us),o=Bn.dot(this.direction),l=-Bn.dot(Us),c=Bn.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ar).addScaledVector(Us,d),f}intersectSphere(e,t){bn.subVectors(e.center,this.origin);const n=bn.dot(this.direction),i=bn.dot(bn)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,bn)!==null}intersectTriangle(e,t,n,i,r){Cr.subVectors(t,e),Fs.subVectors(n,e),Rr.crossVectors(Cr,Fs);let a=this.direction.dot(Rr),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Bn.subVectors(this.origin,e);const l=o*this.direction.dot(Fs.crossVectors(Bn,Fs));if(l<0)return null;const c=o*this.direction.dot(Cr.cross(Bn));if(c<0||l+c>a)return null;const h=-o*Bn.dot(Rr);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class it{constructor(e,t,n,i,r,a,o,l,c,h,u,d,f,g,_,m){it.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,d,f,g,_,m)}set(e,t,n,i,r,a,o,l,c,h,u,d,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new it().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Ei.setFromMatrixColumn(e,0).length(),r=1/Ei.setFromMatrixColumn(e,1).length(),a=1/Ei.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,f=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){const d=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jh,e,Qh)}lookAt(e,t,n){const i=this.elements;return Xt.subVectors(e,t),Xt.lengthSq()===0&&(Xt.z=1),Xt.normalize(),kn.crossVectors(n,Xt),kn.lengthSq()===0&&(Math.abs(n.z)===1?Xt.x+=1e-4:Xt.z+=1e-4,Xt.normalize(),kn.crossVectors(n,Xt)),kn.normalize(),Ns.crossVectors(Xt,kn),i[0]=kn.x,i[4]=Ns.x,i[8]=Xt.x,i[1]=kn.y,i[5]=Ns.y,i[9]=Xt.y,i[2]=kn.z,i[6]=Ns.z,i[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],b=n[3],T=n[7],y=n[11],L=n[15],R=i[0],w=i[4],I=i[8],S=i[12],M=i[1],P=i[5],V=i[9],B=i[13],N=i[2],O=i[6],G=i[10],Y=i[14],H=i[3],Q=i[7],te=i[11],me=i[15];return r[0]=a*R+o*M+l*N+c*H,r[4]=a*w+o*P+l*O+c*Q,r[8]=a*I+o*V+l*G+c*te,r[12]=a*S+o*B+l*Y+c*me,r[1]=h*R+u*M+d*N+f*H,r[5]=h*w+u*P+d*O+f*Q,r[9]=h*I+u*V+d*G+f*te,r[13]=h*S+u*B+d*Y+f*me,r[2]=g*R+_*M+m*N+p*H,r[6]=g*w+_*P+m*O+p*Q,r[10]=g*I+_*V+m*G+p*te,r[14]=g*S+_*B+m*Y+p*me,r[3]=b*R+T*M+y*N+L*H,r[7]=b*w+T*P+y*O+L*Q,r[11]=b*I+T*V+y*G+L*te,r[15]=b*S+T*B+y*Y+L*me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*f-n*l*f)+_*(+t*l*f-t*c*d+r*a*d-i*a*f+i*c*h-r*l*h)+m*(+t*c*u-t*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],b=u*m*c-_*d*c+_*l*f-o*m*f-u*l*p+o*d*p,T=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,y=h*_*c-g*u*c+g*o*f-a*_*f-h*o*p+a*u*p,L=g*u*l-h*_*l-g*o*d+a*_*d+h*o*m-a*u*m,R=t*b+n*T+i*y+r*L;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/R;return e[0]=b*w,e[1]=(_*d*r-u*m*r-_*i*f+n*m*f+u*i*p-n*d*p)*w,e[2]=(o*m*r-_*l*r+_*i*c-n*m*c-o*i*p+n*l*p)*w,e[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*f-n*l*f)*w,e[4]=T*w,e[5]=(h*m*r-g*d*r+g*i*f-t*m*f-h*i*p+t*d*p)*w,e[6]=(g*l*r-a*m*r-g*i*c+t*m*c+a*i*p-t*l*p)*w,e[7]=(a*d*r-h*l*r+h*i*c-t*d*c-a*i*f+t*l*f)*w,e[8]=y*w,e[9]=(g*u*r-h*_*r-g*n*f+t*_*f+h*n*p-t*u*p)*w,e[10]=(a*_*r-g*o*r+g*n*c-t*_*c-a*n*p+t*o*p)*w,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*f-t*o*f)*w,e[12]=L*w,e[13]=(h*_*i-g*u*i+g*n*d-t*_*d-h*n*m+t*u*m)*w,e[14]=(g*o*i-a*_*i-g*n*l+t*_*l+a*n*m-t*o*m)*w,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*w,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,_=a*h,m=a*u,p=o*u,b=l*c,T=l*h,y=l*u,L=n.x,R=n.y,w=n.z;return i[0]=(1-(_+p))*L,i[1]=(f+y)*L,i[2]=(g-T)*L,i[3]=0,i[4]=(f-y)*R,i[5]=(1-(d+p))*R,i[6]=(m+b)*R,i[7]=0,i[8]=(g+T)*w,i[9]=(m-b)*w,i[10]=(1-(d+_))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Ei.set(i[0],i[1],i[2]).length();const a=Ei.set(i[4],i[5],i[6]).length(),o=Ei.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],cn.copy(this);const c=1/r,h=1/a,u=1/o;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,t.setFromRotationMatrix(cn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=Ln){const l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,g;if(o===Ln)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ur)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Ln){const l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(a-r),d=(t+e)*c,f=(n+i)*h;let g,_;if(o===Ln)g=(a+r)*u,_=-2*u;else if(o===ur)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ei=new D,cn=new it,Jh=new D(0,0,0),Qh=new D(1,1,1),kn=new D,Ns=new D,Xt=new D,Lo=new it,Io=new gi;class an{constructor(e=0,t=0,n=0,i=an.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Lo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Io.setFromEuler(this),this.setFromQuaternion(Io,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}an.DEFAULT_ORDER="XYZ";class lo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let eu=0;const Do=new D,wi=new gi,En=new it,Os=new D,fs=new D,tu=new D,nu=new gi,Uo=new D(1,0,0),Fo=new D(0,1,0),No=new D(0,0,1),Oo={type:"added"},iu={type:"removed"},Ai={type:"childadded",child:null},Pr={type:"childremoved",child:null};class vt extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vt.DEFAULT_UP.clone();const e=new D,t=new an,n=new gi,i=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new it},normalMatrix:{value:new Ve}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.multiply(wi),this}rotateOnWorldAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.premultiply(wi),this}rotateX(e){return this.rotateOnAxis(Uo,e)}rotateY(e){return this.rotateOnAxis(Fo,e)}rotateZ(e){return this.rotateOnAxis(No,e)}translateOnAxis(e,t){return Do.copy(e).applyQuaternion(this.quaternion),this.position.add(Do.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Uo,e)}translateY(e){return this.translateOnAxis(Fo,e)}translateZ(e){return this.translateOnAxis(No,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Os.copy(e):Os.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(fs,Os,this.up):En.lookAt(Os,fs,this.up),this.quaternion.setFromRotationMatrix(En),i&&(En.extractRotation(i.matrixWorld),wi.setFromRotationMatrix(En),this.quaternion.premultiply(wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Oo),Ai.child=e,this.dispatchEvent(Ai),Ai.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(iu),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),En.multiply(e.parent.matrixWorld)),e.applyMatrix4(En),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Oo),Ai.child=e,this.dispatchEvent(Ai),Ai.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,e,tu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,nu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}vt.DEFAULT_UP=new D(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hn=new D,wn=new D,Lr=new D,An=new D,Ci=new D,Ri=new D,Bo=new D,Ir=new D,Dr=new D,Ur=new D,Fr=new at,Nr=new at,Or=new at;class sn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),hn.subVectors(e,t),i.cross(hn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){hn.subVectors(i,t),wn.subVectors(n,t),Lr.subVectors(e,t);const a=hn.dot(hn),o=hn.dot(wn),l=hn.dot(Lr),c=wn.dot(wn),h=wn.dot(Lr),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,An.x),l.addScaledVector(a,An.y),l.addScaledVector(o,An.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Fr.setScalar(0),Nr.setScalar(0),Or.setScalar(0),Fr.fromBufferAttribute(e,t),Nr.fromBufferAttribute(e,n),Or.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Fr,r.x),a.addScaledVector(Nr,r.y),a.addScaledVector(Or,r.z),a}static isFrontFacing(e,t,n,i){return hn.subVectors(n,t),wn.subVectors(e,t),hn.cross(wn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hn.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),hn.cross(wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return sn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return sn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;Ci.subVectors(i,n),Ri.subVectors(r,n),Ir.subVectors(e,n);const l=Ci.dot(Ir),c=Ri.dot(Ir);if(l<=0&&c<=0)return t.copy(n);Dr.subVectors(e,i);const h=Ci.dot(Dr),u=Ri.dot(Dr);if(h>=0&&u<=h)return t.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Ci,a);Ur.subVectors(e,r);const f=Ci.dot(Ur),g=Ri.dot(Ur);if(g>=0&&f<=g)return t.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Ri,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Bo.subVectors(r,i),o=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(Bo,o);const p=1/(m+_+d);return a=_*p,o=d*p,t.copy(n).addScaledVector(Ci,a).addScaledVector(Ri,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const rc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function Br(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class oe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=je.workingColorSpace){if(e=ro(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Br(a,r,e+1/3),this.g=Br(a,r,e),this.b=Br(a,r,e-1/3)}return je.toWorkingColorSpace(this,i),this}setStyle(e,t=Et){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){const n=rc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Un(e.r),this.g=Un(e.g),this.b=Un(e.b),this}copyLinearToSRGB(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return je.fromWorkingColorSpace(Rt.copy(this),e),Math.round(qe(Rt.r*255,0,255))*65536+Math.round(qe(Rt.g*255,0,255))*256+Math.round(qe(Rt.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.fromWorkingColorSpace(Rt.copy(this),t);const n=Rt.r,i=Rt.g,r=Rt.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.fromWorkingColorSpace(Rt.copy(this),t),e.r=Rt.r,e.g=Rt.g,e.b=Rt.b,e}getStyle(e=Et){je.fromWorkingColorSpace(Rt.copy(this),e);const t=Rt.r,n=Rt.g,i=Rt.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(zn),this.setHSL(zn.h+e,zn.s+t,zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zn),e.getHSL(Bs);const n=Ss(zn.h,Bs.h,t),i=Ss(zn.s,Bs.s,t),r=Ss(zn.l,Bs.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rt=new oe;oe.NAMES=rc;let su=0;class _i extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:su++}),this.uuid=Dn(),this.name="",this.type="Material",this.blending=Vi,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ia,this.blendDst=sa,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xi,this.stencilZFail=xi,this.stencilZPass=xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(n.blending=this.blending),this.side!==Yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ia&&(n.blendSrc=this.blendSrc),this.blendDst!==sa&&(n.blendDst=this.blendDst),this.blendEquation!==ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class lt extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mt=new D,ks=new Ce;let ru=0;class $t{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ru++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ga,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ks.fromBufferAttribute(this,t),ks.applyMatrix3(e),this.setXY(t,ks.x,ks.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix3(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix4(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyNormalMatrix(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.transformDirection(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=dn(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=dn(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=dn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=dn(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ga&&(e.usage=this.usage),e}}class ac extends $t{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class oc extends $t{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class St extends $t{constructor(e,t,n){super(new Float32Array(e),t,n)}}let au=0;const en=new it,kr=new vt,Pi=new D,qt=new Cs,ps=new Cs,yt=new D;class Vt extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ic(e)?oc:ac)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return en.makeRotationFromQuaternion(e),this.applyMatrix4(en),this}rotateX(e){return en.makeRotationX(e),this.applyMatrix4(en),this}rotateY(e){return en.makeRotationY(e),this.applyMatrix4(en),this}rotateZ(e){return en.makeRotationZ(e),this.applyMatrix4(en),this}translate(e,t,n){return en.makeTranslation(e,t,n),this.applyMatrix4(en),this}scale(e,t,n){return en.makeScale(e,t,n),this.applyMatrix4(en),this}lookAt(e){return kr.lookAt(e),kr.updateMatrix(),this.applyMatrix4(kr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pi).negate(),this.translate(Pi.x,Pi.y,Pi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];qt.setFromBufferAttribute(r),this.morphTargetsRelative?(yt.addVectors(this.boundingBox.min,qt.min),this.boundingBox.expandByPoint(yt),yt.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(yt)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ps.setFromBufferAttribute(o),this.morphTargetsRelative?(yt.addVectors(qt.min,ps.min),qt.expandByPoint(yt),yt.addVectors(qt.max,ps.max),qt.expandByPoint(yt)):(qt.expandByPoint(ps.min),qt.expandByPoint(ps.max))}qt.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)yt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(yt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)yt.fromBufferAttribute(o,c),l&&(Pi.fromBufferAttribute(e,c),yt.add(Pi)),i=Math.max(i,n.distanceToSquared(yt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new D,l[I]=new D;const c=new D,h=new D,u=new D,d=new Ce,f=new Ce,g=new Ce,_=new D,m=new D;function p(I,S,M){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),o[I].add(_),o[S].add(_),o[M].add(_),l[I].add(m),l[S].add(m),l[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,S=b.length;I<S;++I){const M=b[I],P=M.start,V=M.count;for(let B=P,N=P+V;B<N;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const T=new D,y=new D,L=new D,R=new D;function w(I){L.fromBufferAttribute(i,I),R.copy(L);const S=o[I];T.copy(S),T.sub(L.multiplyScalar(L.dot(S))).normalize(),y.crossVectors(R,S);const P=y.dot(l[I])<0?-1:1;a.setXYZW(I,T.x,T.y,T.z,P)}for(let I=0,S=b.length;I<S;++I){const M=b[I],P=M.start,V=M.count;for(let B=P,N=P+V;B<N;B+=3)w(e.getX(B+0)),w(e.getX(B+1)),w(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yt.fromBufferAttribute(e,t),yt.normalize(),e.setXYZ(t,yt.x,yt.y,yt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new $t(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Vt,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ko=new it,ei=new oo,zs=new gr,zo=new D,Gs=new D,Hs=new D,Vs=new D,zr=new D,Ws=new D,Go=new D,Xs=new D;class Te extends vt{constructor(e=new Vt,t=new lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){Ws.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(zr.fromBufferAttribute(u,e),a?Ws.addScaledVector(zr,h):Ws.addScaledVector(zr.sub(t),h))}t.add(Ws)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zs.copy(n.boundingSphere),zs.applyMatrix4(r),ei.copy(e.ray).recast(e.near),!(zs.containsPoint(ei.origin)===!1&&(ei.intersectSphere(zs,zo)===null||ei.origin.distanceToSquared(zo)>(e.far-e.near)**2))&&(ko.copy(r).invert(),ei.copy(e.ray).applyMatrix4(ko),!(n.boundingBox!==null&&ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ei)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=b,L=T;y<L;y+=3){const R=o.getX(y),w=o.getX(y+1),I=o.getX(y+2);i=qs(this,p,e,n,c,h,u,R,w,I),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const b=o.getX(m),T=o.getX(m+1),y=o.getX(m+2);i=qs(this,a,e,n,c,h,u,b,T,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=b,L=T;y<L;y+=3){const R=y,w=y+1,I=y+2;i=qs(this,p,e,n,c,h,u,R,w,I),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const b=m,T=m+1,y=m+2;i=qs(this,a,e,n,c,h,u,b,T,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function ou(s,e,t,n,i,r,a,o){let l;if(e.side===wt?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Yn,o),l===null)return null;Xs.copy(o),Xs.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Xs);return c<t.near||c>t.far?null:{distance:c,point:Xs.clone(),object:s}}function qs(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,Gs),s.getVertexPosition(l,Hs),s.getVertexPosition(c,Vs);const h=ou(s,e,t,n,Gs,Hs,Vs,Go);if(h){const u=new D;sn.getBarycoord(Go,Gs,Hs,Vs,u),i&&(h.uv=sn.getInterpolatedAttribute(i,o,l,c,u,new Ce)),r&&(h.uv1=sn.getInterpolatedAttribute(r,o,l,c,u,new Ce)),a&&(h.normal=sn.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new D,materialIndex:0};sn.getNormal(Gs,Hs,Vs,d.normal),h.face=d,h.barycoord=u}return h}class ft extends Vt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(u,2));function g(_,m,p,b,T,y,L,R,w,I,S){const M=y/w,P=L/I,V=y/2,B=L/2,N=R/2,O=w+1,G=I+1;let Y=0,H=0;const Q=new D;for(let te=0;te<G;te++){const me=te*P-B;for(let Ue=0;Ue<O;Ue++){const Xe=Ue*M-V;Q[_]=Xe*b,Q[m]=me*T,Q[p]=N,c.push(Q.x,Q.y,Q.z),Q[_]=0,Q[m]=0,Q[p]=R>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Ue/w),u.push(1-te/I),Y+=1}}for(let te=0;te<I;te++)for(let me=0;me<w;me++){const Ue=d+me+O*te,Xe=d+me+O*(te+1),$=d+(me+1)+O*(te+1),se=d+(me+1)+O*te;l.push(Ue,Xe,se),l.push(Xe,$,se),H+=6}o.addGroup(f,H,S),f+=H,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ft(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ji(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ft(s){const e={};for(let t=0;t<s.length;t++){const n=Ji(s[t]);for(const i in n)e[i]=n[i]}return e}function lu(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function lc(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}const ws={clone:Ji,merge:Ft};var cu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ot extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cu,this.fragmentShader=hu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ji(e.uniforms),this.uniformsGroups=lu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class cc extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Ln}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gn=new D,Ho=new Ce,Vo=new Ce;class Yt extends cc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ys*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Es*2*Math.atan(Math.tan(ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z)}getViewSize(e,t){return this.getViewBounds(e,Ho,Vo),t.subVectors(Vo,Ho)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ys*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Li=-90,Ii=1;class uu extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Yt(Li,Ii,e,t);i.layers=this.layers,this.add(i);const r=new Yt(Li,Ii,e,t);r.layers=this.layers,this.add(r);const a=new Yt(Li,Ii,e,t);a.layers=this.layers,this.add(a);const o=new Yt(Li,Ii,e,t);o.layers=this.layers,this.add(o);const l=new Yt(Li,Ii,e,t);l.layers=this.layers,this.add(l);const c=new Yt(Li,Ii,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class hc extends Bt{constructor(e,t,n,i,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Yi,super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class du extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new hc(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new ft(5,5,5),r=new Ot({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wt,blending:In});r.uniforms.tEquirect.value=t;const a=new Te(i,r),o=t.minFilter;return t.minFilter===pi&&(t.minFilter=Mn),new uu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}class Nt extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fu={type:"move"};class Gr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fu)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Wo extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class pu{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ga,this.updateRanges=[],this.version=0,this.uuid=Dn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ut=new D;class fr{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=dn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=dn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=dn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=dn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new $t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new fr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ai extends _i{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Di;const ms=new D,Ui=new D,Fi=new D,Ni=new Ce,gs=new Ce,uc=new it,Ys=new D,_s=new D,$s=new D,Xo=new Ce,Hr=new Ce,qo=new Ce;class Oi extends vt{constructor(e=new ai){if(super(),this.isSprite=!0,this.type="Sprite",Di===void 0){Di=new Vt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new pu(t,5);Di.setIndex([0,1,2,0,2,3]),Di.setAttribute("position",new fr(n,3,0,!1)),Di.setAttribute("uv",new fr(n,2,3,!1))}this.geometry=Di,this.material=e,this.center=new Ce(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ui.setFromMatrixScale(this.matrixWorld),uc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Fi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ui.multiplyScalar(-Fi.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;Ks(Ys.set(-.5,-.5,0),Fi,a,Ui,i,r),Ks(_s.set(.5,-.5,0),Fi,a,Ui,i,r),Ks($s.set(.5,.5,0),Fi,a,Ui,i,r),Xo.set(0,0),Hr.set(1,0),qo.set(1,1);let o=e.ray.intersectTriangle(Ys,_s,$s,!1,ms);if(o===null&&(Ks(_s.set(-.5,.5,0),Fi,a,Ui,i,r),Hr.set(0,1),o=e.ray.intersectTriangle(Ys,$s,_s,!1,ms),o===null))return;const l=e.ray.origin.distanceTo(ms);l<e.near||l>e.far||t.push({distance:l,point:ms.clone(),uv:sn.getInterpolation(ms,Ys,_s,$s,Xo,Hr,qo,new Ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ks(s,e,t,n,i,r){Ni.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(gs.x=r*Ni.x-i*Ni.y,gs.y=i*Ni.x+r*Ni.y):gs.copy(Ni),s.copy(e),s.x+=gs.x,s.y+=gs.y,s.applyMatrix4(uc)}const Vr=new D,mu=new D,gu=new Ve;class oi{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Vr.subVectors(n,t).cross(mu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Vr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||gu.getNormalMatrix(e),i=this.coplanarPoint(Vr).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ti=new gr,Zs=new D;class co{constructor(e=new oi,t=new oi,n=new oi,i=new oi,r=new oi,a=new oi){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ln){const n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],b=i[13],T=i[14],y=i[15];if(n[0].setComponents(l-r,d-c,m-f,y-p).normalize(),n[1].setComponents(l+r,d+c,m+f,y+p).normalize(),n[2].setComponents(l+a,d+h,m+g,y+b).normalize(),n[3].setComponents(l-a,d-h,m-g,y-b).normalize(),n[4].setComponents(l-o,d-u,m-_,y-T).normalize(),t===Ln)n[5].setComponents(l+o,d+u,m+_,y+T).normalize();else if(t===ur)n[5].setComponents(o,u,_,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ti)}intersectsSprite(e){return ti.center.set(0,0,0),ti.radius=.7071067811865476,ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(ti)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Zs.x=i.normal.x>0?e.max.x:e.min.x,Zs.y=i.normal.y>0?e.max.y:e.min.y,Zs.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Zs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class dc extends _i{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Yo=new it,Ha=new oo,js=new gr,Js=new D;class _u extends vt{constructor(e=new Vt,t=new dc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere),js.applyMatrix4(i),js.radius+=r,e.ray.intersectsSphere(js)===!1)return;Yo.copy(i).invert(),Ha.copy(e.ray).applyMatrix4(Yo);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,_=f;g<_;g++){const m=c.getX(g);Js.fromBufferAttribute(u,m),$o(Js,m,l,i,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,_=f;g<_;g++)Js.fromBufferAttribute(u,g),$o(Js,g,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function $o(s,e,t,n,i,r,a){const o=Ha.distanceSqToPoint(s);if(o<t){const l=new D;Ha.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class It extends Bt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fc extends Bt{constructor(e,t,n,i,r,a,o,l,c,h=Wi){if(h!==Wi&&h!==Zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Wi&&(n=mi),n===void 0&&h===Zi&&(n=Ki),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:mn,this.minFilter=l!==void 0?l:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ao(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class ho extends Vt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new St(r,3)),this.setAttribute("normal",new St(r.slice(),3)),this.setAttribute("uv",new St(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const T=new D,y=new D,L=new D;for(let R=0;R<t.length;R+=3)f(t[R+0],T),f(t[R+1],y),f(t[R+2],L),l(T,y,L,b)}function l(b,T,y,L){const R=L+1,w=[];for(let I=0;I<=R;I++){w[I]=[];const S=b.clone().lerp(y,I/R),M=T.clone().lerp(y,I/R),P=R-I;for(let V=0;V<=P;V++)V===0&&I===R?w[I][V]=S:w[I][V]=S.clone().lerp(M,V/P)}for(let I=0;I<R;I++)for(let S=0;S<2*(R-I)-1;S++){const M=Math.floor(S/2);S%2===0?(d(w[I][M+1]),d(w[I+1][M]),d(w[I][M])):(d(w[I][M+1]),d(w[I+1][M+1]),d(w[I+1][M]))}}function c(b){const T=new D;for(let y=0;y<r.length;y+=3)T.x=r[y+0],T.y=r[y+1],T.z=r[y+2],T.normalize().multiplyScalar(b),r[y+0]=T.x,r[y+1]=T.y,r[y+2]=T.z}function h(){const b=new D;for(let T=0;T<r.length;T+=3){b.x=r[T+0],b.y=r[T+1],b.z=r[T+2];const y=m(b)/2/Math.PI+.5,L=p(b)/Math.PI+.5;a.push(y,1-L)}g(),u()}function u(){for(let b=0;b<a.length;b+=6){const T=a[b+0],y=a[b+2],L=a[b+4],R=Math.max(T,y,L),w=Math.min(T,y,L);R>.9&&w<.1&&(T<.2&&(a[b+0]+=1),y<.2&&(a[b+2]+=1),L<.2&&(a[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,T){const y=b*3;T.x=e[y+0],T.y=e[y+1],T.z=e[y+2]}function g(){const b=new D,T=new D,y=new D,L=new D,R=new Ce,w=new Ce,I=new Ce;for(let S=0,M=0;S<r.length;S+=9,M+=6){b.set(r[S+0],r[S+1],r[S+2]),T.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),R.set(a[M+0],a[M+1]),w.set(a[M+2],a[M+3]),I.set(a[M+4],a[M+5]),L.copy(b).add(T).add(y).divideScalar(3);const P=m(L);_(R,M+0,b,P),_(w,M+2,T,P),_(I,M+4,y,P)}}function _(b,T,y,L){L<0&&b.x===1&&(a[T]=b.x-1),y.x===0&&y.z===0&&(a[T]=L/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ho(e.vertices,e.indices,e.radius,e.details)}}class Ts extends ho{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ts(e.radius,e.detail)}}class fn extends Vt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const b=p*d-a;for(let T=0;T<c;T++){const y=T*u-r;g.push(y,-b,0),_.push(0,0,1),m.push(T/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){const T=b+c*p,y=b+c*(p+1),L=b+1+c*(p+1),R=b+1+c*p;f.push(T,y,R),f.push(y,L,R)}this.setIndex(f),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(_,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fn(e.width,e.height,e.widthSegments,e.heightSegments)}}class pr extends Vt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new D,d=new D,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const b=[],T=p/n;let y=0;p===0&&a===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let L=0;L<=t;L++){const R=L/t;u.x=-e*Math.cos(i+R*r)*Math.sin(a+T*o),u.y=e*Math.cos(a+T*o),u.z=e*Math.sin(i+R*r)*Math.sin(a+T*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(R+y,1-T),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){const T=h[p][b+1],y=h[p][b],L=h[p+1][b],R=h[p+1][b+1];(p!==0||a>0)&&f.push(T,y,R),(p!==n-1||l<Math.PI)&&f.push(y,L,R)}this.setIndex(f),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(_,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class hi extends Vt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new D,u=new D,d=new D;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,b=(i+1)*f+g;a.push(_,m,b),a.push(m,p,b)}this.setIndex(a),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class vu extends Ot{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Va extends _i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class gn extends Va{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Mu extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class xu extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class uo extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class yu extends uo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Wr=new it,Ko=new D,Zo=new D;class pc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new co,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Ko.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ko),Zo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zo),t.updateMatrixWorld(),Wr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const jo=new it,vs=new D,Xr=new D;class Su extends pc{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ce(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),vs.setFromMatrixPosition(e.matrixWorld),n.position.copy(vs),Xr.copy(n.position),Xr.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Xr),n.updateMatrixWorld(),i.makeTranslation(-vs.x,-vs.y,-vs.z),jo.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jo)}}class Wa extends uo{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Su}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class fo extends cc{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Tu extends pc{constructor(){super(new fo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jo extends uo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new Tu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class bu extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class Eu{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Qo(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Qo();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Qo(){return performance.now()}const el=new it;class wu{constructor(e,t,n=0,i=1/0){this.ray=new oo(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new lo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return el.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(el),this}intersectObject(e,t=!0,n=[]){return Xa(e,this,n,t),n.sort(tl),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Xa(e[i],this,n,t);return n.sort(tl),n}}function tl(s,e){return s.distance-e.distance}function Xa(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)Xa(r[a],e,t,!0)}}function nl(s,e,t,n){const i=Au(n);switch(t){case $l:return s*e;case Zl:return s*e;case jl:return s*e*2;case Jl:return s*e/i.components*i.byteLength;case no:return s*e/i.components*i.byteLength;case Ql:return s*e*2/i.components*i.byteLength;case io:return s*e*2/i.components*i.byteLength;case Kl:return s*e*3/i.components*i.byteLength;case pn:return s*e*4/i.components*i.byteLength;case so:return s*e*4/i.components*i.byteLength;case ir:case sr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case rr:case ar:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ga:case va:return Math.max(s,16)*Math.max(e,8)/4;case ma:case _a:return Math.max(s,8)*Math.max(e,8)/2;case Ma:case xa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ya:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Sa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ta:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ba:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ea:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case wa:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Aa:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ra:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Pa:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case La:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ia:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Da:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ua:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Fa:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case or:case Na:case Oa:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ec:case Ba:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ka:case za:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Au(s){switch(s){case Fn:case Xl:return{byteLength:1,components:1};case bs:case ql:case xn:return{byteLength:2,components:1};case eo:case to:return{byteLength:2,components:4};case mi:case Qa:case Pn:return{byteLength:4,components:1};case Yl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ja}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ja);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function mc(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Cu(s){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Ru=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Lu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Iu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Du=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Nu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ou=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Bu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ku=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Hu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Vu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Xu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$u=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ku=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ju=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ju=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Qu=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ed=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,td=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,id=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rd="gl_FragColor = linearToOutputTexel( gl_FragColor );",ad=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,od=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ld=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,hd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ud=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,dd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,md=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_d=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Md=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,yd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Sd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Td=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ed=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ad=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Cd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Rd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Pd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ld=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Id=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ud=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Od=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Bd=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wd=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Xd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Yd=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,$d=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jd=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Jd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ef=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,rf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,af=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,of=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,df=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ff=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,pf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,mf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,_f=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vf=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Mf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tf=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,bf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ef=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Af=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Cf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Rf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pf=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,If=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Df=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ff=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Nf=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Of=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Bf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gf=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Hf=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Wf=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xf=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yf=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,$f=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kf=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Zf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,jf=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qf=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ep=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,np=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ip=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,sp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ap=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,op=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,lp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,We={alphahash_fragment:Ru,alphahash_pars_fragment:Pu,alphamap_fragment:Lu,alphamap_pars_fragment:Iu,alphatest_fragment:Du,alphatest_pars_fragment:Uu,aomap_fragment:Fu,aomap_pars_fragment:Nu,batching_pars_vertex:Ou,batching_vertex:Bu,begin_vertex:ku,beginnormal_vertex:zu,bsdfs:Gu,iridescence_fragment:Hu,bumpmap_pars_fragment:Vu,clipping_planes_fragment:Wu,clipping_planes_pars_fragment:Xu,clipping_planes_pars_vertex:qu,clipping_planes_vertex:Yu,color_fragment:$u,color_pars_fragment:Ku,color_pars_vertex:Zu,color_vertex:ju,common:Ju,cube_uv_reflection_fragment:Qu,defaultnormal_vertex:ed,displacementmap_pars_vertex:td,displacementmap_vertex:nd,emissivemap_fragment:id,emissivemap_pars_fragment:sd,colorspace_fragment:rd,colorspace_pars_fragment:ad,envmap_fragment:od,envmap_common_pars_fragment:ld,envmap_pars_fragment:cd,envmap_pars_vertex:hd,envmap_physical_pars_fragment:yd,envmap_vertex:ud,fog_vertex:dd,fog_pars_vertex:fd,fog_fragment:pd,fog_pars_fragment:md,gradientmap_pars_fragment:gd,lightmap_pars_fragment:_d,lights_lambert_fragment:vd,lights_lambert_pars_fragment:Md,lights_pars_begin:xd,lights_toon_fragment:Sd,lights_toon_pars_fragment:Td,lights_phong_fragment:bd,lights_phong_pars_fragment:Ed,lights_physical_fragment:wd,lights_physical_pars_fragment:Ad,lights_fragment_begin:Cd,lights_fragment_maps:Rd,lights_fragment_end:Pd,logdepthbuf_fragment:Ld,logdepthbuf_pars_fragment:Id,logdepthbuf_pars_vertex:Dd,logdepthbuf_vertex:Ud,map_fragment:Fd,map_pars_fragment:Nd,map_particle_fragment:Od,map_particle_pars_fragment:Bd,metalnessmap_fragment:kd,metalnessmap_pars_fragment:zd,morphinstance_vertex:Gd,morphcolor_vertex:Hd,morphnormal_vertex:Vd,morphtarget_pars_vertex:Wd,morphtarget_vertex:Xd,normal_fragment_begin:qd,normal_fragment_maps:Yd,normal_pars_fragment:$d,normal_pars_vertex:Kd,normal_vertex:Zd,normalmap_pars_fragment:jd,clearcoat_normal_fragment_begin:Jd,clearcoat_normal_fragment_maps:Qd,clearcoat_pars_fragment:ef,iridescence_pars_fragment:tf,opaque_fragment:nf,packing:sf,premultiplied_alpha_fragment:rf,project_vertex:af,dithering_fragment:of,dithering_pars_fragment:lf,roughnessmap_fragment:cf,roughnessmap_pars_fragment:hf,shadowmap_pars_fragment:uf,shadowmap_pars_vertex:df,shadowmap_vertex:ff,shadowmask_pars_fragment:pf,skinbase_vertex:mf,skinning_pars_vertex:gf,skinning_vertex:_f,skinnormal_vertex:vf,specularmap_fragment:Mf,specularmap_pars_fragment:xf,tonemapping_fragment:yf,tonemapping_pars_fragment:Sf,transmission_fragment:Tf,transmission_pars_fragment:bf,uv_pars_fragment:Ef,uv_pars_vertex:wf,uv_vertex:Af,worldpos_vertex:Cf,background_vert:Rf,background_frag:Pf,backgroundCube_vert:Lf,backgroundCube_frag:If,cube_vert:Df,cube_frag:Uf,depth_vert:Ff,depth_frag:Nf,distanceRGBA_vert:Of,distanceRGBA_frag:Bf,equirect_vert:kf,equirect_frag:zf,linedashed_vert:Gf,linedashed_frag:Hf,meshbasic_vert:Vf,meshbasic_frag:Wf,meshlambert_vert:Xf,meshlambert_frag:qf,meshmatcap_vert:Yf,meshmatcap_frag:$f,meshnormal_vert:Kf,meshnormal_frag:Zf,meshphong_vert:jf,meshphong_frag:Jf,meshphysical_vert:Qf,meshphysical_frag:ep,meshtoon_vert:tp,meshtoon_frag:np,points_vert:ip,points_frag:sp,shadow_vert:rp,shadow_frag:ap,sprite_vert:op,sprite_frag:lp},ue={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},_n={basic:{uniforms:Ft([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Ft([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new oe(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Ft([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Ft([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Ft([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new oe(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Ft([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Ft([ue.points,ue.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Ft([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Ft([ue.common,ue.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Ft([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Ft([ue.sprite,ue.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Ft([ue.common,ue.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Ft([ue.lights,ue.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};_n.physical={uniforms:Ft([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const Qs={r:0,b:0,g:0},ni=new an,cp=new it;function hp(s,e,t,n,i,r,a){const o=new oe(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(T){let y=T.isScene===!0?T.background:null;return y&&y.isTexture&&(y=(T.backgroundBlurriness>0?t:e).get(y)),y}function _(T){let y=!1;const L=g(T);L===null?p(o,l):L&&L.isColor&&(p(L,1),y=!0);const R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(T,y){const L=g(y);L&&(L.isCubeTexture||L.mapping===mr)?(h===void 0&&(h=new Te(new ft(1,1,1),new Ot({name:"BackgroundCubeMaterial",uniforms:Ji(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:wt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,w,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ni.copy(y.backgroundRotation),ni.x*=-1,ni.y*=-1,ni.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(ni.y*=-1,ni.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(cp.makeRotationFromEuler(ni)),h.material.toneMapped=je.getTransfer(L.colorSpace)!==st,(u!==L||d!==L.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=L,d=L.version,f=s.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new Te(new fn(2,2),new Ot({name:"BackgroundMaterial",uniforms:Ji(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=je.getTransfer(L.colorSpace)!==st,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(u!==L||d!==L.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=L,d=L.version,f=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function p(T,y){T.getRGB(Qs,lc(s)),n.buffers.color.setClear(Qs.r,Qs.g,Qs.b,y,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,y=1){o.set(T),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,p(o,l)},render:_,addToRenderList:m,dispose:b}}function up(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,a=!1;function o(M,P,V,B,N){let O=!1;const G=u(B,V,P);r!==G&&(r=G,c(r.object)),O=f(M,B,V,N),O&&g(M,B,V,N),N!==null&&e.update(N,s.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,y(M,P,V,B),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,P,V){const B=V.wireframe===!0;let N=n[M.id];N===void 0&&(N={},n[M.id]=N);let O=N[P.id];O===void 0&&(O={},N[P.id]=O);let G=O[B];return G===void 0&&(G=d(l()),O[B]=G),G}function d(M){const P=[],V=[],B=[];for(let N=0;N<t;N++)P[N]=0,V[N]=0,B[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:V,attributeDivisors:B,object:M,attributes:{},index:null}}function f(M,P,V,B){const N=r.attributes,O=P.attributes;let G=0;const Y=V.getAttributes();for(const H in Y)if(Y[H].location>=0){const te=N[H];let me=O[H];if(me===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(me=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(me=M.instanceColor)),te===void 0||te.attribute!==me||me&&te.data!==me.data)return!0;G++}return r.attributesNum!==G||r.index!==B}function g(M,P,V,B){const N={},O=P.attributes;let G=0;const Y=V.getAttributes();for(const H in Y)if(Y[H].location>=0){let te=O[H];te===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(te=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(te=M.instanceColor));const me={};me.attribute=te,te&&te.data&&(me.data=te.data),N[H]=me,G++}r.attributes=N,r.attributesNum=G,r.index=B}function _(){const M=r.newAttributes;for(let P=0,V=M.length;P<V;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){const V=r.newAttributes,B=r.enabledAttributes,N=r.attributeDivisors;V[M]=1,B[M]===0&&(s.enableVertexAttribArray(M),B[M]=1),N[M]!==P&&(s.vertexAttribDivisor(M,P),N[M]=P)}function b(){const M=r.newAttributes,P=r.enabledAttributes;for(let V=0,B=P.length;V<B;V++)P[V]!==M[V]&&(s.disableVertexAttribArray(V),P[V]=0)}function T(M,P,V,B,N,O,G){G===!0?s.vertexAttribIPointer(M,P,V,N,O):s.vertexAttribPointer(M,P,V,B,N,O)}function y(M,P,V,B){_();const N=B.attributes,O=V.getAttributes(),G=P.defaultAttributeValues;for(const Y in O){const H=O[Y];if(H.location>=0){let Q=N[Y];if(Q===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),Q!==void 0){const te=Q.normalized,me=Q.itemSize,Ue=e.get(Q);if(Ue===void 0)continue;const Xe=Ue.buffer,$=Ue.type,se=Ue.bytesPerElement,ge=$===s.INT||$===s.UNSIGNED_INT||Q.gpuType===Qa;if(Q.isInterleavedBufferAttribute){const ne=Q.data,Me=ne.stride,De=Q.offset;if(ne.isInstancedInterleavedBuffer){for(let Ae=0;Ae<H.locationSize;Ae++)p(H.location+Ae,ne.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Ae=0;Ae<H.locationSize;Ae++)m(H.location+Ae);s.bindBuffer(s.ARRAY_BUFFER,Xe);for(let Ae=0;Ae<H.locationSize;Ae++)T(H.location+Ae,me/H.locationSize,$,te,Me*se,(De+me/H.locationSize*Ae)*se,ge)}else{if(Q.isInstancedBufferAttribute){for(let ne=0;ne<H.locationSize;ne++)p(H.location+ne,Q.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ne=0;ne<H.locationSize;ne++)m(H.location+ne);s.bindBuffer(s.ARRAY_BUFFER,Xe);for(let ne=0;ne<H.locationSize;ne++)T(H.location+ne,me/H.locationSize,$,te,me*se,me/H.locationSize*ne*se,ge)}}else if(G!==void 0){const te=G[Y];if(te!==void 0)switch(te.length){case 2:s.vertexAttrib2fv(H.location,te);break;case 3:s.vertexAttrib3fv(H.location,te);break;case 4:s.vertexAttrib4fv(H.location,te);break;default:s.vertexAttrib1fv(H.location,te)}}}}b()}function L(){I();for(const M in n){const P=n[M];for(const V in P){const B=P[V];for(const N in B)h(B[N].object),delete B[N];delete P[V]}delete n[M]}}function R(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const V in P){const B=P[V];for(const N in B)h(B[N].object),delete B[N];delete P[V]}delete n[M.id]}function w(M){for(const P in n){const V=n[P];if(V[M.id]===void 0)continue;const B=V[M.id];for(const N in B)h(B[N].object),delete B[N];delete V[M.id]}}function I(){S(),a=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:S,dispose:L,releaseStatesOfGeometry:R,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function dp(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function fp(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(w){return!(w!==pn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const I=w===xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Fn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Pn&&!I)}function l(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,R=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:y,vertexTextures:L,maxSamples:R}}function pp(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new oi,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const b=r?0:n,T=b*4;let y=p.clippingState||null;l.value=y,y=h(g,d,T,f);for(let L=0;L!==T;++L)y[L]=t[L];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,y=f;T!==_;++T,y+=4)a.copy(u[T]).applyMatrix4(b,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function mp(s){let e=new WeakMap;function t(a,o){return o===da?a.mapping=Yi:o===fa&&(a.mapping=$i),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===da||o===fa)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new du(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Hi=4,il=[.125,.215,.35,.446,.526,.582],ui=20,qr=new fo,sl=new oe;let Yr=null,$r=0,Kr=0,Zr=!1;const li=(1+Math.sqrt(5))/2,Bi=1/li,rl=[new D(-li,Bi,0),new D(li,Bi,0),new D(-Bi,0,li),new D(Bi,0,li),new D(0,li,-Bi),new D(0,li,Bi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],gp=new D;class qa{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){const{size:a=256,position:o=gp}=r;Yr=this._renderer.getRenderTarget(),$r=this._renderer.getActiveCubeFace(),Kr=this._renderer.getActiveMipmapLevel(),Zr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ll(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ol(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yr,$r,Kr),this._renderer.xr.enabled=Zr,e.scissorTest=!1,er(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Yi||e.mapping===$i?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yr=this._renderer.getRenderTarget(),$r=this._renderer.getActiveCubeFace(),Kr=this._renderer.getActiveMipmapLevel(),Zr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:xn,format:pn,colorSpace:ji,depthBuffer:!1},i=al(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=al(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_p(r)),this._blurMaterial=vp(r,e,t)}return i}_compileMaterial(e){const t=new Te(this._lodPlanes[0],e);this._renderer.compile(t,qr)}_sceneToCubeUV(e,t,n,i,r){const l=new Yt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(sl),u.toneMapping=qn,u.autoClear=!1;const g=new lt({name:"PMREM.Background",side:wt,depthWrite:!1,depthTest:!1}),_=new Te(new ft,g);let m=!1;const p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(sl),m=!0);for(let b=0;b<6;b++){const T=b%3;T===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):T===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));const y=this._cubeSize;er(i,T*y,b>2?y:0,y,y),u.setRenderTarget(i),m&&u.render(_,l),u.render(e,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Yi||e.mapping===$i;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ll()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ol());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new Te(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;er(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,qr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=rl[(i-r-1)%rl.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Te(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ui-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):ui;m>ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ui}`);const p=[];let b=0;for(let w=0;w<ui;++w){const I=w/_,S=Math.exp(-I*I/2);p.push(S),w===0?b+=S:w<m&&(b+=2*S)}for(let w=0;w<p.length;w++)p[w]=p[w]/b;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-n;const y=this._sizeLods[i],L=3*y*(i>T-Hi?i-T+Hi:0),R=4*(this._cubeSize-y);er(t,L,R,3*y,2*y),l.setRenderTarget(t),l.render(u,qr)}}function _p(s){const e=[],t=[],n=[];let i=s;const r=s-Hi+1+il.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);t.push(o);let l=1/o;a>s-Hi?l=il[a-s+Hi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*f),T=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let R=0;R<f;R++){const w=R%3*2/3-1,I=R>2?0:-1,S=[w,I,0,w+2/3,I,0,w+2/3,I+1,0,w,I,0,w+2/3,I+1,0,w,I+1,0];b.set(S,_*g*R),T.set(d,m*g*R);const M=[R,R,R,R,R,R];y.set(M,p*g*R)}const L=new Vt;L.setAttribute("position",new $t(b,_)),L.setAttribute("uv",new $t(T,m)),L.setAttribute("faceIndex",new $t(y,p)),e.push(L),i>Hi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function al(s,e,t){const n=new rn(s,e,t);return n.texture.mapping=mr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function er(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function vp(s,e,t){const n=new Float32Array(ui),i=new D(0,1,0);return new Ot({name:"SphericalGaussianBlur",defines:{n:ui,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:po(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function ol(){return new Ot({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:po(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function ll(){return new Ot({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:po(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function po(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Mp(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===da||l===fa,h=l===Yi||l===$i;if(c||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new qa(s)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new qa(s)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function xp(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&ri("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function yp(s,e,t,n){const i={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)e.update(d[f],s.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const b=f.array;_=f.version;for(let T=0,y=b.length;T<y;T+=3){const L=b[T+0],R=b[T+1],w=b[T+2];d.push(L,R,R,w,w,L)}}else if(g!==void 0){const b=g.array;_=g.version;for(let T=0,y=b.length/3-1;T<y;T+=3){const L=T+0,R=T+1,w=T+2;d.push(L,R,R,w,w,L)}}else return;const m=new(ic(d)?oc:ac)(d,1);m.version=_;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Sp(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*a,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*_[b];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Tp(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function bp(s,e,t){const n=new WeakMap,i=new at;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let M=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),_===!0&&(y=2),m===!0&&(y=3);let L=o.attributes.position.count*y,R=1;L>e.maxTextureSize&&(R=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const w=new Float32Array(L*R*4*u),I=new sc(w,L,R,u);I.type=Pn,I.needsUpdate=!0;const S=y*4;for(let P=0;P<u;P++){const V=p[P],B=b[P],N=T[P],O=L*R*4*P;for(let G=0;G<V.count;G++){const Y=G*S;g===!0&&(i.fromBufferAttribute(V,G),w[O+Y+0]=i.x,w[O+Y+1]=i.y,w[O+Y+2]=i.z,w[O+Y+3]=0),_===!0&&(i.fromBufferAttribute(B,G),w[O+Y+4]=i.x,w[O+Y+5]=i.y,w[O+Y+6]=i.z,w[O+Y+7]=0),m===!0&&(i.fromBufferAttribute(N,G),w[O+Y+8]=i.x,w[O+Y+9]=i.y,w[O+Y+10]=i.z,w[O+Y+11]=N.itemSize===4?i.w:1)}}d={count:u,texture:I,size:new Ce(L,R)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Ep(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const gc=new Bt,cl=new fc(1,1),_c=new sc,vc=new Zh,Mc=new hc,hl=[],ul=[],dl=new Float32Array(16),fl=new Float32Array(9),pl=new Float32Array(4);function ns(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=hl[i];if(r===void 0&&(r=new Float32Array(i),hl[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Mt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function xt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function _r(s,e){let t=ul[e];t===void 0&&(t=new Int32Array(e),ul[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function wp(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Ap(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;s.uniform2fv(this.addr,e),xt(t,e)}}function Cp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;s.uniform3fv(this.addr,e),xt(t,e)}}function Rp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;s.uniform4fv(this.addr,e),xt(t,e)}}function Pp(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),xt(t,e)}else{if(Mt(t,n))return;pl.set(n),s.uniformMatrix2fv(this.addr,!1,pl),xt(t,n)}}function Lp(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),xt(t,e)}else{if(Mt(t,n))return;fl.set(n),s.uniformMatrix3fv(this.addr,!1,fl),xt(t,n)}}function Ip(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),xt(t,e)}else{if(Mt(t,n))return;dl.set(n),s.uniformMatrix4fv(this.addr,!1,dl),xt(t,n)}}function Dp(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Up(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;s.uniform2iv(this.addr,e),xt(t,e)}}function Fp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;s.uniform3iv(this.addr,e),xt(t,e)}}function Np(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;s.uniform4iv(this.addr,e),xt(t,e)}}function Op(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Bp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;s.uniform2uiv(this.addr,e),xt(t,e)}}function kp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;s.uniform3uiv(this.addr,e),xt(t,e)}}function zp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;s.uniform4uiv(this.addr,e),xt(t,e)}}function Gp(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(cl.compareFunction=nc,r=cl):r=gc,t.setTexture2D(e||r,i)}function Hp(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||vc,i)}function Vp(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Mc,i)}function Wp(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||_c,i)}function Xp(s){switch(s){case 5126:return wp;case 35664:return Ap;case 35665:return Cp;case 35666:return Rp;case 35674:return Pp;case 35675:return Lp;case 35676:return Ip;case 5124:case 35670:return Dp;case 35667:case 35671:return Up;case 35668:case 35672:return Fp;case 35669:case 35673:return Np;case 5125:return Op;case 36294:return Bp;case 36295:return kp;case 36296:return zp;case 35678:case 36198:case 36298:case 36306:case 35682:return Gp;case 35679:case 36299:case 36307:return Hp;case 35680:case 36300:case 36308:case 36293:return Vp;case 36289:case 36303:case 36311:case 36292:return Wp}}function qp(s,e){s.uniform1fv(this.addr,e)}function Yp(s,e){const t=ns(e,this.size,2);s.uniform2fv(this.addr,t)}function $p(s,e){const t=ns(e,this.size,3);s.uniform3fv(this.addr,t)}function Kp(s,e){const t=ns(e,this.size,4);s.uniform4fv(this.addr,t)}function Zp(s,e){const t=ns(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function jp(s,e){const t=ns(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Jp(s,e){const t=ns(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Qp(s,e){s.uniform1iv(this.addr,e)}function em(s,e){s.uniform2iv(this.addr,e)}function tm(s,e){s.uniform3iv(this.addr,e)}function nm(s,e){s.uniform4iv(this.addr,e)}function im(s,e){s.uniform1uiv(this.addr,e)}function sm(s,e){s.uniform2uiv(this.addr,e)}function rm(s,e){s.uniform3uiv(this.addr,e)}function am(s,e){s.uniform4uiv(this.addr,e)}function om(s,e,t){const n=this.cache,i=e.length,r=_r(t,i);Mt(n,r)||(s.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||gc,r[a])}function lm(s,e,t){const n=this.cache,i=e.length,r=_r(t,i);Mt(n,r)||(s.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||vc,r[a])}function cm(s,e,t){const n=this.cache,i=e.length,r=_r(t,i);Mt(n,r)||(s.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Mc,r[a])}function hm(s,e,t){const n=this.cache,i=e.length,r=_r(t,i);Mt(n,r)||(s.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||_c,r[a])}function um(s){switch(s){case 5126:return qp;case 35664:return Yp;case 35665:return $p;case 35666:return Kp;case 35674:return Zp;case 35675:return jp;case 35676:return Jp;case 5124:case 35670:return Qp;case 35667:case 35671:return em;case 35668:case 35672:return tm;case 35669:case 35673:return nm;case 5125:return im;case 36294:return sm;case 36295:return rm;case 36296:return am;case 35678:case 36198:case 36298:case 36306:case 35682:return om;case 35679:case 36299:case 36307:return lm;case 35680:case 36300:case 36308:case 36293:return cm;case 36289:case 36303:case 36311:case 36292:return hm}}class dm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Xp(t.type)}}class fm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=um(t.type)}}class pm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const jr=/(\w+)(\])?(\[|\.)?/g;function ml(s,e){s.seq.push(e),s.map[e.id]=e}function mm(s,e,t){const n=s.name,i=n.length;for(jr.lastIndex=0;;){const r=jr.exec(n),a=jr.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){ml(t,c===void 0?new dm(o,s,e):new fm(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new pm(o),ml(t,u)),t=u}}}class lr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);mm(r,a,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function gl(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const gm=37297;let _m=0;function vm(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const _l=new Ve;function Mm(s){je._getMatrix(_l,je.workingColorSpace,s);const e=`mat3( ${_l.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(s)){case hr:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function vl(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+vm(s.getShaderSource(e),a)}else return i}function xm(s,e){const t=Mm(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ym(s,e){let t;switch(e){case Bl:t="Linear";break;case kl:t="Reinhard";break;case zl:t="Cineon";break;case Ja:t="ACESFilmic";break;case Hl:t="AgX";break;case Vl:t="Neutral";break;case Gl:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const tr=new D;function Sm(){je.getLuminanceCoefficients(tr);const s=tr.x.toFixed(4),e=tr.y.toFixed(4),t=tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xs).join(`
`)}function bm(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Em(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function xs(s){return s!==""}function Ml(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xl(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const wm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ya(s){return s.replace(wm,Cm)}const Am=new Map;function Cm(s,e){let t=We[e];if(t===void 0){const n=Am.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ya(t)}const Rm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yl(s){return s.replace(Rm,Pm)}function Pm(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Sl(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Lm(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Nl?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Yc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Rn&&(e="SHADOWMAP_TYPE_VSM"),e}function Im(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Yi:case $i:e="ENVMAP_TYPE_CUBE";break;case mr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Dm(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case $i:e="ENVMAP_MODE_REFRACTION";break}return e}function Um(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ol:e="ENVMAP_BLENDING_MULTIPLY";break;case dh:e="ENVMAP_BLENDING_MIX";break;case fh:e="ENVMAP_BLENDING_ADD";break}return e}function Fm(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Nm(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Lm(t),c=Im(t),h=Dm(t),u=Um(t),d=Fm(t),f=Tm(t),g=bm(r),_=i.createProgram();let m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xs).join(`
`),p.length>0&&(p+=`
`)):(m=[Sl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),p=[Sl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qn?"#define TONE_MAPPING":"",t.toneMapping!==qn?We.tonemapping_pars_fragment:"",t.toneMapping!==qn?ym("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,xm("linearToOutputTexel",t.outputColorSpace),Sm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xs).join(`
`)),a=Ya(a),a=Ml(a,t),a=xl(a,t),o=Ya(o),o=Ml(o,t),o=xl(o,t),a=yl(a),o=yl(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Eo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Eo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const T=b+m+a,y=b+p+o,L=gl(i,i.VERTEX_SHADER,T),R=gl(i,i.FRAGMENT_SHADER,y);i.attachShader(_,L),i.attachShader(_,R),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function w(P){if(s.debug.checkShaderErrors){const V=i.getProgramInfoLog(_).trim(),B=i.getShaderInfoLog(L).trim(),N=i.getShaderInfoLog(R).trim();let O=!0,G=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,L,R);else{const Y=vl(i,L,"vertex"),H=vl(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+Y+`
`+H)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(B===""||N==="")&&(G=!1);G&&(P.diagnostics={runnable:O,programLog:V,vertexShader:{log:B,prefix:m},fragmentShader:{log:N,prefix:p}})}i.deleteShader(L),i.deleteShader(R),I=new lr(i,_),S=Em(i,_)}let I;this.getUniforms=function(){return I===void 0&&w(this),I};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,gm)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_m++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=R,this}let Om=0;class Bm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new km(e),t.set(e,n)),n}}class km{constructor(e){this.id=Om++,this.code=e,this.usedTimes=0}}function zm(s,e,t,n,i,r,a){const o=new lo,l=new Bm,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,P,V,B){const N=V.fog,O=B.geometry,G=S.isMeshStandardMaterial?V.environment:null,Y=(S.isMeshStandardMaterial?t:e).get(S.envMap||G),H=Y&&Y.mapping===mr?Y.image.height:null,Q=g[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const te=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,me=te!==void 0?te.length:0;let Ue=0;O.morphAttributes.position!==void 0&&(Ue=1),O.morphAttributes.normal!==void 0&&(Ue=2),O.morphAttributes.color!==void 0&&(Ue=3);let Xe,$,se,ge;if(Q){const Ke=_n[Q];Xe=Ke.vertexShader,$=Ke.fragmentShader}else Xe=S.vertexShader,$=S.fragmentShader,l.update(S),se=l.getVertexShaderID(S),ge=l.getFragmentShaderID(S);const ne=s.getRenderTarget(),Me=s.state.buffers.depth.getReversed(),De=B.isInstancedMesh===!0,Ae=B.isBatchedMesh===!0,Ye=!!S.map,ze=!!S.matcap,be=!!Y,A=!!S.aoMap,et=!!S.lightMap,Pe=!!S.bumpMap,Fe=!!S.normalMap,xe=!!S.displacementMap,$e=!!S.emissiveMap,_e=!!S.metalnessMap,E=!!S.roughnessMap,v=S.anisotropy>0,z=S.clearcoat>0,Z=S.dispersion>0,J=S.iridescence>0,K=S.sheen>0,Se=S.transmission>0,ce=v&&!!S.anisotropyMap,re=z&&!!S.clearcoatMap,Le=z&&!!S.clearcoatNormalMap,ee=z&&!!S.clearcoatRoughnessMap,fe=J&&!!S.iridescenceMap,Ee=J&&!!S.iridescenceThicknessMap,we=K&&!!S.sheenColorMap,de=K&&!!S.sheenRoughnessMap,Ge=!!S.specularMap,Oe=!!S.specularColorMap,Je=!!S.specularIntensityMap,U=Se&&!!S.transmissionMap,ae=Se&&!!S.thicknessMap,q=!!S.gradientMap,j=!!S.alphaMap,he=S.alphaTest>0,le=!!S.alphaHash,Ne=!!S.extensions;let ct=qn;S.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(ct=s.toneMapping);const gt={shaderID:Q,shaderType:S.type,shaderName:S.name,vertexShader:Xe,fragmentShader:$,defines:S.defines,customVertexShaderID:se,customFragmentShaderID:ge,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Ae,batchingColor:Ae&&B._colorsTexture!==null,instancing:De,instancingColor:De&&B.instanceColor!==null,instancingMorph:De&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ne===null?s.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:ji,alphaToCoverage:!!S.alphaToCoverage,map:Ye,matcap:ze,envMap:be,envMapMode:be&&Y.mapping,envMapCubeUVHeight:H,aoMap:A,lightMap:et,bumpMap:Pe,normalMap:Fe,displacementMap:d&&xe,emissiveMap:$e,normalMapObjectSpace:Fe&&S.normalMapType===_h,normalMapTangentSpace:Fe&&S.normalMapType===tc,metalnessMap:_e,roughnessMap:E,anisotropy:v,anisotropyMap:ce,clearcoat:z,clearcoatMap:re,clearcoatNormalMap:Le,clearcoatRoughnessMap:ee,dispersion:Z,iridescence:J,iridescenceMap:fe,iridescenceThicknessMap:Ee,sheen:K,sheenColorMap:we,sheenRoughnessMap:de,specularMap:Ge,specularColorMap:Oe,specularIntensityMap:Je,transmission:Se,transmissionMap:U,thicknessMap:ae,gradientMap:q,opaque:S.transparent===!1&&S.blending===Vi&&S.alphaToCoverage===!1,alphaMap:j,alphaTest:he,alphaHash:le,combine:S.combine,mapUv:Ye&&_(S.map.channel),aoMapUv:A&&_(S.aoMap.channel),lightMapUv:et&&_(S.lightMap.channel),bumpMapUv:Pe&&_(S.bumpMap.channel),normalMapUv:Fe&&_(S.normalMap.channel),displacementMapUv:xe&&_(S.displacementMap.channel),emissiveMapUv:$e&&_(S.emissiveMap.channel),metalnessMapUv:_e&&_(S.metalnessMap.channel),roughnessMapUv:E&&_(S.roughnessMap.channel),anisotropyMapUv:ce&&_(S.anisotropyMap.channel),clearcoatMapUv:re&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Le&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:we&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:de&&_(S.sheenRoughnessMap.channel),specularMapUv:Ge&&_(S.specularMap.channel),specularColorMapUv:Oe&&_(S.specularColorMap.channel),specularIntensityMapUv:Je&&_(S.specularIntensityMap.channel),transmissionMapUv:U&&_(S.transmissionMap.channel),thicknessMapUv:ae&&_(S.thicknessMap.channel),alphaMapUv:j&&_(S.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Fe||v),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!O.attributes.uv&&(Ye||j),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Me,skinning:B.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Ue,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:ct,decodeVideoTexture:Ye&&S.map.isVideoTexture===!0&&je.getTransfer(S.map.colorSpace)===st,decodeVideoTextureEmissive:$e&&S.emissiveMap.isVideoTexture===!0&&je.getTransfer(S.emissiveMap.colorSpace)===st,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===nn,flipSided:S.side===wt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ne&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&S.extensions.multiDraw===!0||Ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(b(M,S),T(M,S),M.push(s.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function b(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function T(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){const M=g[S.type];let P;if(M){const V=_n[M];P=ws.clone(V.uniforms)}else P=S.uniforms;return P}function L(S,M){let P;for(let V=0,B=h.length;V<B;V++){const N=h[V];if(N.cacheKey===M){P=N,++P.usedTimes;break}}return P===void 0&&(P=new Nm(s,M,S,r),h.push(P)),P}function R(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function w(S){l.remove(S)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:L,releaseProgram:R,releaseShaderCache:w,programs:h,dispose:I}}function Gm(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Hm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Tl(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function bl(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,f,g,_,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function o(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Hm),n.length>1&&n.sort(d||Tl),i.length>1&&i.sort(d||Tl)}function h(){for(let u=e,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function Vm(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new bl,s.set(n,[a])):i>=r.length?(a=new bl,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Wm(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new oe};break;case"SpotLight":t={position:new D,direction:new D,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":t={color:new oe,position:new D,halfWidth:new D,halfHeight:new D};break}return s[e.id]=t,t}}}function Xm(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let qm=0;function Ym(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function $m(s){const e=new Wm,t=Xm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const i=new D,r=new it,a=new it;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,b=0,T=0,y=0,L=0,R=0,w=0;c.sort(Ym);for(let S=0,M=c.length;S<M;S++){const P=c[S],V=P.color,B=P.intensity,N=P.distance,O=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=V.r*B,u+=V.g*B,d+=V.b*B;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],B);w++}else if(P.isDirectionalLight){const G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Y=P.shadow,H=t.get(P);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=P.shadow.matrix,b++}n.directional[f]=G,f++}else if(P.isSpotLight){const G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(V).multiplyScalar(B),G.distance=N,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[_]=G;const Y=P.shadow;if(P.map&&(n.spotLightMap[L]=P.map,L++,Y.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[_]=Y.matrix,P.castShadow){const H=t.get(P);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=O,y++}_++}else if(P.isRectAreaLight){const G=e.get(P);G.color.copy(V).multiplyScalar(B),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=G,m++}else if(P.isPointLight){const G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){const Y=P.shadow,H=t.get(P);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,H.shadowCameraNear=Y.camera.near,H.shadowCameraFar=Y.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=P.shadow.matrix,T++}n.point[g]=G,g++}else if(P.isHemisphereLight){const G=e.get(P);G.skyColor.copy(P.color).multiplyScalar(B),G.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[p]=G,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==b||I.numPointShadows!==T||I.numSpotShadows!==y||I.numSpotMaps!==L||I.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=y+L-R,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=w,I.directionalLength=f,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=b,I.numPointShadows=T,I.numSpotShadows=y,I.numSpotMaps=L,I.numLightProbes=w,n.version=qm++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const T=c[p];if(T.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),u++}else if(T.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),f++}else if(T.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(T.width*.5,0,0),y.halfHeight.set(0,T.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(T.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(T.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function El(s){const e=new $m(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Km(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new El(s),e.set(i,[o])):r>=a.length?(o=new El(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Zm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Jm(s,e,t){let n=new co;const i=new Ce,r=new Ce,a=new at,o=new Mu({depthPacking:gh}),l=new xu,c={},h=t.maxTextureSize,u={[Yn]:wt,[wt]:Yn,[nn]:nn},d=new Ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:Zm,fragmentShader:jm}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Vt;g.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Te(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nl;let p=this.type;this.render=function(R,w,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const S=s.getRenderTarget(),M=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),V=s.state;V.setBlending(In),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const B=p!==Rn&&this.type===Rn,N=p===Rn&&this.type!==Rn;for(let O=0,G=R.length;O<G;O++){const Y=R[O],H=Y.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const Q=H.getFrameExtents();if(i.multiply(Q),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Q.x),i.x=r.x*Q.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Q.y),i.y=r.y*Q.y,H.mapSize.y=r.y)),H.map===null||B===!0||N===!0){const me=this.type!==Rn?{minFilter:mn,magFilter:mn}:{};H.map!==null&&H.map.dispose(),H.map=new rn(i.x,i.y,me),H.map.texture.name=Y.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const te=H.getViewportCount();for(let me=0;me<te;me++){const Ue=H.getViewport(me);a.set(r.x*Ue.x,r.y*Ue.y,r.x*Ue.z,r.y*Ue.w),V.viewport(a),H.updateMatrices(Y,me),n=H.getFrustum(),y(w,I,H.camera,Y,this.type)}H.isPointLightShadow!==!0&&this.type===Rn&&b(H,I),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,M,P)};function b(R,w){const I=e.update(_);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new rn(i.x,i.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(w,null,I,d,_,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(w,null,I,f,_,null)}function T(R,w,I,S){let M=null;const P=I.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)M=P;else if(M=I.isPointLight===!0?l:o,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const V=M.uuid,B=w.uuid;let N=c[V];N===void 0&&(N={},c[V]=N);let O=N[B];O===void 0&&(O=M.clone(),N[B]=O,w.addEventListener("dispose",L)),M=O}if(M.visible=w.visible,M.wireframe=w.wireframe,S===Rn?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:u[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const V=s.properties.get(M);V.light=I}return M}function y(R,w,I,S,M){if(R.visible===!1)return;if(R.layers.test(w.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===Rn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld);const B=e.update(R),N=R.material;if(Array.isArray(N)){const O=B.groups;for(let G=0,Y=O.length;G<Y;G++){const H=O[G],Q=N[H.materialIndex];if(Q&&Q.visible){const te=T(R,Q,S,M);R.onBeforeShadow(s,R,w,I,B,te,H),s.renderBufferDirect(I,null,B,te,R,H),R.onAfterShadow(s,R,w,I,B,te,H)}}}else if(N.visible){const O=T(R,N,S,M);R.onBeforeShadow(s,R,w,I,B,O,null),s.renderBufferDirect(I,null,B,O,R,null),R.onAfterShadow(s,R,w,I,B,O,null)}}const V=R.children;for(let B=0,N=V.length;B<N;B++)y(V[B],w,I,S,M)}function L(R){R.target.removeEventListener("dispose",L);for(const I in c){const S=c[I],M=R.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const Qm={[ra]:aa,[oa]:ha,[la]:ua,[qi]:ca,[aa]:ra,[ha]:oa,[ua]:la,[ca]:qi};function eg(s,e){function t(){let U=!1;const ae=new at;let q=null;const j=new at(0,0,0,0);return{setMask:function(he){q!==he&&!U&&(s.colorMask(he,he,he,he),q=he)},setLocked:function(he){U=he},setClear:function(he,le,Ne,ct,gt){gt===!0&&(he*=ct,le*=ct,Ne*=ct),ae.set(he,le,Ne,ct),j.equals(ae)===!1&&(s.clearColor(he,le,Ne,ct),j.copy(ae))},reset:function(){U=!1,q=null,j.set(-1,0,0,0)}}}function n(){let U=!1,ae=!1,q=null,j=null,he=null;return{setReversed:function(le){if(ae!==le){const Ne=e.get("EXT_clip_control");ae?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT);const ct=he;he=null,this.setClear(ct)}ae=le},getReversed:function(){return ae},setTest:function(le){le?ne(s.DEPTH_TEST):Me(s.DEPTH_TEST)},setMask:function(le){q!==le&&!U&&(s.depthMask(le),q=le)},setFunc:function(le){if(ae&&(le=Qm[le]),j!==le){switch(le){case ra:s.depthFunc(s.NEVER);break;case aa:s.depthFunc(s.ALWAYS);break;case oa:s.depthFunc(s.LESS);break;case qi:s.depthFunc(s.LEQUAL);break;case la:s.depthFunc(s.EQUAL);break;case ca:s.depthFunc(s.GEQUAL);break;case ha:s.depthFunc(s.GREATER);break;case ua:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}j=le}},setLocked:function(le){U=le},setClear:function(le){he!==le&&(ae&&(le=1-le),s.clearDepth(le),he=le)},reset:function(){U=!1,q=null,j=null,he=null,ae=!1}}}function i(){let U=!1,ae=null,q=null,j=null,he=null,le=null,Ne=null,ct=null,gt=null;return{setTest:function(Ke){U||(Ke?ne(s.STENCIL_TEST):Me(s.STENCIL_TEST))},setMask:function(Ke){ae!==Ke&&!U&&(s.stencilMask(Ke),ae=Ke)},setFunc:function(Ke,Tt,kt){(q!==Ke||j!==Tt||he!==kt)&&(s.stencilFunc(Ke,Tt,kt),q=Ke,j=Tt,he=kt)},setOp:function(Ke,Tt,kt){(le!==Ke||Ne!==Tt||ct!==kt)&&(s.stencilOp(Ke,Tt,kt),le=Ke,Ne=Tt,ct=kt)},setLocked:function(Ke){U=Ke},setClear:function(Ke){gt!==Ke&&(s.clearStencil(Ke),gt=Ke)},reset:function(){U=!1,ae=null,q=null,j=null,he=null,le=null,Ne=null,ct=null,gt=null}}}const r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,b=null,T=null,y=null,L=null,R=null,w=new oe(0,0,0),I=0,S=!1,M=null,P=null,V=null,B=null,N=null;const O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,Y=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=Y>=1):H.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=Y>=2);let Q=null,te={};const me=s.getParameter(s.SCISSOR_BOX),Ue=s.getParameter(s.VIEWPORT),Xe=new at().fromArray(me),$=new at().fromArray(Ue);function se(U,ae,q,j){const he=new Uint8Array(4),le=s.createTexture();s.bindTexture(U,le),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ne=0;Ne<q;Ne++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(ae,0,s.RGBA,1,1,j,0,s.RGBA,s.UNSIGNED_BYTE,he):s.texImage2D(ae+Ne,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,he);return le}const ge={};ge[s.TEXTURE_2D]=se(s.TEXTURE_2D,s.TEXTURE_2D,1),ge[s.TEXTURE_CUBE_MAP]=se(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[s.TEXTURE_2D_ARRAY]=se(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ge[s.TEXTURE_3D]=se(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(s.DEPTH_TEST),a.setFunc(qi),Pe(!1),Fe(yo),ne(s.CULL_FACE),A(In);function ne(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function Me(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function De(U,ae){return u[U]!==ae?(s.bindFramebuffer(U,ae),u[U]=ae,U===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ae),U===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ae),!0):!1}function Ae(U,ae){let q=f,j=!1;if(U){q=d.get(ae),q===void 0&&(q=[],d.set(ae,q));const he=U.textures;if(q.length!==he.length||q[0]!==s.COLOR_ATTACHMENT0){for(let le=0,Ne=he.length;le<Ne;le++)q[le]=s.COLOR_ATTACHMENT0+le;q.length=he.length,j=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,j=!0);j&&s.drawBuffers(q)}function Ye(U){return g!==U?(s.useProgram(U),g=U,!0):!1}const ze={[ci]:s.FUNC_ADD,[Kc]:s.FUNC_SUBTRACT,[Zc]:s.FUNC_REVERSE_SUBTRACT};ze[jc]=s.MIN,ze[Jc]=s.MAX;const be={[Qc]:s.ZERO,[eh]:s.ONE,[th]:s.SRC_COLOR,[ia]:s.SRC_ALPHA,[oh]:s.SRC_ALPHA_SATURATE,[rh]:s.DST_COLOR,[ih]:s.DST_ALPHA,[nh]:s.ONE_MINUS_SRC_COLOR,[sa]:s.ONE_MINUS_SRC_ALPHA,[ah]:s.ONE_MINUS_DST_COLOR,[sh]:s.ONE_MINUS_DST_ALPHA,[lh]:s.CONSTANT_COLOR,[ch]:s.ONE_MINUS_CONSTANT_COLOR,[hh]:s.CONSTANT_ALPHA,[uh]:s.ONE_MINUS_CONSTANT_ALPHA};function A(U,ae,q,j,he,le,Ne,ct,gt,Ke){if(U===In){_===!0&&(Me(s.BLEND),_=!1);return}if(_===!1&&(ne(s.BLEND),_=!0),U!==$c){if(U!==m||Ke!==S){if((p!==ci||y!==ci)&&(s.blendEquation(s.FUNC_ADD),p=ci,y=ci),Ke)switch(U){case Vi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ot:s.blendFunc(s.ONE,s.ONE);break;case So:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case To:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Vi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ot:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case So:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case To:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,T=null,L=null,R=null,w.set(0,0,0),I=0,m=U,S=Ke}return}he=he||ae,le=le||q,Ne=Ne||j,(ae!==p||he!==y)&&(s.blendEquationSeparate(ze[ae],ze[he]),p=ae,y=he),(q!==b||j!==T||le!==L||Ne!==R)&&(s.blendFuncSeparate(be[q],be[j],be[le],be[Ne]),b=q,T=j,L=le,R=Ne),(ct.equals(w)===!1||gt!==I)&&(s.blendColor(ct.r,ct.g,ct.b,gt),w.copy(ct),I=gt),m=U,S=!1}function et(U,ae){U.side===nn?Me(s.CULL_FACE):ne(s.CULL_FACE);let q=U.side===wt;ae&&(q=!q),Pe(q),U.blending===Vi&&U.transparent===!1?A(In):A(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const j=U.stencilWrite;o.setTest(j),j&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),$e(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ne(s.SAMPLE_ALPHA_TO_COVERAGE):Me(s.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(U){M!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),M=U)}function Fe(U){U!==Xc?(ne(s.CULL_FACE),U!==P&&(U===yo?s.cullFace(s.BACK):U===qc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Me(s.CULL_FACE),P=U}function xe(U){U!==V&&(G&&s.lineWidth(U),V=U)}function $e(U,ae,q){U?(ne(s.POLYGON_OFFSET_FILL),(B!==ae||N!==q)&&(s.polygonOffset(ae,q),B=ae,N=q)):Me(s.POLYGON_OFFSET_FILL)}function _e(U){U?ne(s.SCISSOR_TEST):Me(s.SCISSOR_TEST)}function E(U){U===void 0&&(U=s.TEXTURE0+O-1),Q!==U&&(s.activeTexture(U),Q=U)}function v(U,ae,q){q===void 0&&(Q===null?q=s.TEXTURE0+O-1:q=Q);let j=te[q];j===void 0&&(j={type:void 0,texture:void 0},te[q]=j),(j.type!==U||j.texture!==ae)&&(Q!==q&&(s.activeTexture(q),Q=q),s.bindTexture(U,ae||ge[U]),j.type=U,j.texture=ae)}function z(){const U=te[Q];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Z(){try{s.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{s.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{s.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Se(){try{s.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{s.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{s.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(){try{s.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{s.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function fe(){try{s.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{s.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(U){Xe.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Xe.copy(U))}function de(U){$.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),$.copy(U))}function Ge(U,ae){let q=c.get(ae);q===void 0&&(q=new WeakMap,c.set(ae,q));let j=q.get(U);j===void 0&&(j=s.getUniformBlockIndex(ae,U.name),q.set(U,j))}function Oe(U,ae){const j=c.get(ae).get(U);l.get(ae)!==j&&(s.uniformBlockBinding(ae,j,U.__bindingPointIndex),l.set(ae,j))}function Je(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},Q=null,te={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,b=null,T=null,y=null,L=null,R=null,w=new oe(0,0,0),I=0,S=!1,M=null,P=null,V=null,B=null,N=null,Xe.set(0,0,s.canvas.width,s.canvas.height),$.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ne,disable:Me,bindFramebuffer:De,drawBuffers:Ae,useProgram:Ye,setBlending:A,setMaterial:et,setFlipSided:Pe,setCullFace:Fe,setLineWidth:xe,setPolygonOffset:$e,setScissorTest:_e,activeTexture:E,bindTexture:v,unbindTexture:z,compressedTexImage2D:Z,compressedTexImage3D:J,texImage2D:fe,texImage3D:Ee,updateUBOMapping:Ge,uniformBlockBinding:Oe,texStorage2D:Le,texStorage3D:ee,texSubImage2D:K,texSubImage3D:Se,compressedTexSubImage2D:ce,compressedTexSubImage3D:re,scissor:we,viewport:de,reset:Je}}function tg(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return f?new OffscreenCanvas(E,v):dr("canvas")}function _(E,v,z){let Z=1;const J=_e(E);if((J.width>z||J.height>z)&&(Z=z/Math.max(J.width,J.height)),Z<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const K=Math.floor(Z*J.width),Se=Math.floor(Z*J.height);u===void 0&&(u=g(K,Se));const ce=v?g(K,Se):u;return ce.width=K,ce.height=Se,ce.getContext("2d").drawImage(E,0,0,K,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+K+"x"+Se+")."),ce}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){s.generateMipmap(E)}function b(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(E,v,z,Z,J=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let K=v;if(v===s.RED&&(z===s.FLOAT&&(K=s.R32F),z===s.HALF_FLOAT&&(K=s.R16F),z===s.UNSIGNED_BYTE&&(K=s.R8)),v===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(K=s.R8UI),z===s.UNSIGNED_SHORT&&(K=s.R16UI),z===s.UNSIGNED_INT&&(K=s.R32UI),z===s.BYTE&&(K=s.R8I),z===s.SHORT&&(K=s.R16I),z===s.INT&&(K=s.R32I)),v===s.RG&&(z===s.FLOAT&&(K=s.RG32F),z===s.HALF_FLOAT&&(K=s.RG16F),z===s.UNSIGNED_BYTE&&(K=s.RG8)),v===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(K=s.RG8UI),z===s.UNSIGNED_SHORT&&(K=s.RG16UI),z===s.UNSIGNED_INT&&(K=s.RG32UI),z===s.BYTE&&(K=s.RG8I),z===s.SHORT&&(K=s.RG16I),z===s.INT&&(K=s.RG32I)),v===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(K=s.RGB8UI),z===s.UNSIGNED_SHORT&&(K=s.RGB16UI),z===s.UNSIGNED_INT&&(K=s.RGB32UI),z===s.BYTE&&(K=s.RGB8I),z===s.SHORT&&(K=s.RGB16I),z===s.INT&&(K=s.RGB32I)),v===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),z===s.UNSIGNED_INT&&(K=s.RGBA32UI),z===s.BYTE&&(K=s.RGBA8I),z===s.SHORT&&(K=s.RGBA16I),z===s.INT&&(K=s.RGBA32I)),v===s.RGB&&z===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),v===s.RGBA){const Se=J?hr:je.getTransfer(Z);z===s.FLOAT&&(K=s.RGBA32F),z===s.HALF_FLOAT&&(K=s.RGBA16F),z===s.UNSIGNED_BYTE&&(K=Se===st?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function y(E,v){let z;return E?v===null||v===mi||v===Ki?z=s.DEPTH24_STENCIL8:v===Pn?z=s.DEPTH32F_STENCIL8:v===bs&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===mi||v===Ki?z=s.DEPTH_COMPONENT24:v===Pn?z=s.DEPTH_COMPONENT32F:v===bs&&(z=s.DEPTH_COMPONENT16),z}function L(E,v){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==mn&&E.minFilter!==Mn?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function R(E){const v=E.target;v.removeEventListener("dispose",R),I(v),v.isVideoTexture&&h.delete(v)}function w(E){const v=E.target;v.removeEventListener("dispose",w),M(v)}function I(E){const v=n.get(E);if(v.__webglInit===void 0)return;const z=E.source,Z=d.get(z);if(Z){const J=Z[v.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(E),Object.keys(Z).length===0&&d.delete(z)}n.remove(E)}function S(E){const v=n.get(E);s.deleteTexture(v.__webglTexture);const z=E.source,Z=d.get(z);delete Z[v.__cacheKey],a.memory.textures--}function M(E){const v=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(v.__webglFramebuffer[Z]))for(let J=0;J<v.__webglFramebuffer[Z].length;J++)s.deleteFramebuffer(v.__webglFramebuffer[Z][J]);else s.deleteFramebuffer(v.__webglFramebuffer[Z]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[Z])}else{if(Array.isArray(v.__webglFramebuffer))for(let Z=0;Z<v.__webglFramebuffer.length;Z++)s.deleteFramebuffer(v.__webglFramebuffer[Z]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Z=0;Z<v.__webglColorRenderbuffer.length;Z++)v.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[Z]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const z=E.textures;for(let Z=0,J=z.length;Z<J;Z++){const K=n.get(z[Z]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(z[Z])}n.remove(E)}let P=0;function V(){P=0}function B(){const E=P;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),P+=1,E}function N(E){const v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function O(E,v){const z=n.get(E);if(E.isVideoTexture&&xe(E),E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){const Z=E.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(z,E,v);return}}t.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+v)}function G(E,v){const z=n.get(E);if(E.version>0&&z.__version!==E.version){$(z,E,v);return}t.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+v)}function Y(E,v){const z=n.get(E);if(E.version>0&&z.__version!==E.version){$(z,E,v);return}t.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+v)}function H(E,v){const z=n.get(E);if(E.version>0&&z.__version!==E.version){se(z,E,v);return}t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+v)}const Q={[di]:s.REPEAT,[fi]:s.CLAMP_TO_EDGE,[pa]:s.MIRRORED_REPEAT},te={[mn]:s.NEAREST,[ph]:s.NEAREST_MIPMAP_NEAREST,[Ps]:s.NEAREST_MIPMAP_LINEAR,[Mn]:s.LINEAR,[yr]:s.LINEAR_MIPMAP_NEAREST,[pi]:s.LINEAR_MIPMAP_LINEAR},me={[vh]:s.NEVER,[bh]:s.ALWAYS,[Mh]:s.LESS,[nc]:s.LEQUAL,[xh]:s.EQUAL,[Th]:s.GEQUAL,[yh]:s.GREATER,[Sh]:s.NOTEQUAL};function Ue(E,v){if(v.type===Pn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Mn||v.magFilter===yr||v.magFilter===Ps||v.magFilter===pi||v.minFilter===Mn||v.minFilter===yr||v.minFilter===Ps||v.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,Q[v.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,Q[v.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,Q[v.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,te[v.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,te[v.minFilter]),v.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,me[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===mn||v.minFilter!==Ps&&v.minFilter!==pi||v.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Xe(E,v){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",R));const Z=v.source;let J=d.get(Z);J===void 0&&(J={},d.set(Z,J));const K=N(v);if(K!==E.__cacheKey){J[K]===void 0&&(J[K]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),J[K].usedTimes++;const Se=J[E.__cacheKey];Se!==void 0&&(J[E.__cacheKey].usedTimes--,Se.usedTimes===0&&S(v)),E.__cacheKey=K,E.__webglTexture=J[K].texture}return z}function $(E,v,z){let Z=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Z=s.TEXTURE_3D);const J=Xe(E,v),K=v.source;t.bindTexture(Z,E.__webglTexture,s.TEXTURE0+z);const Se=n.get(K);if(K.version!==Se.__version||J===!0){t.activeTexture(s.TEXTURE0+z);const ce=je.getPrimaries(je.workingColorSpace),re=v.colorSpace===Wn?null:je.getPrimaries(v.colorSpace),Le=v.colorSpace===Wn||ce===re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let ee=_(v.image,!1,i.maxTextureSize);ee=$e(v,ee);const fe=r.convert(v.format,v.colorSpace),Ee=r.convert(v.type);let we=T(v.internalFormat,fe,Ee,v.colorSpace,v.isVideoTexture);Ue(Z,v);let de;const Ge=v.mipmaps,Oe=v.isVideoTexture!==!0,Je=Se.__version===void 0||J===!0,U=K.dataReady,ae=L(v,ee);if(v.isDepthTexture)we=y(v.format===Zi,v.type),Je&&(Oe?t.texStorage2D(s.TEXTURE_2D,1,we,ee.width,ee.height):t.texImage2D(s.TEXTURE_2D,0,we,ee.width,ee.height,0,fe,Ee,null));else if(v.isDataTexture)if(Ge.length>0){Oe&&Je&&t.texStorage2D(s.TEXTURE_2D,ae,we,Ge[0].width,Ge[0].height);for(let q=0,j=Ge.length;q<j;q++)de=Ge[q],Oe?U&&t.texSubImage2D(s.TEXTURE_2D,q,0,0,de.width,de.height,fe,Ee,de.data):t.texImage2D(s.TEXTURE_2D,q,we,de.width,de.height,0,fe,Ee,de.data);v.generateMipmaps=!1}else Oe?(Je&&t.texStorage2D(s.TEXTURE_2D,ae,we,ee.width,ee.height),U&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ee.width,ee.height,fe,Ee,ee.data)):t.texImage2D(s.TEXTURE_2D,0,we,ee.width,ee.height,0,fe,Ee,ee.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Oe&&Je&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ae,we,Ge[0].width,Ge[0].height,ee.depth);for(let q=0,j=Ge.length;q<j;q++)if(de=Ge[q],v.format!==pn)if(fe!==null)if(Oe){if(U)if(v.layerUpdates.size>0){const he=nl(de.width,de.height,v.format,v.type);for(const le of v.layerUpdates){const Ne=de.data.subarray(le*he/de.data.BYTES_PER_ELEMENT,(le+1)*he/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,le,de.width,de.height,1,fe,Ne)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,de.width,de.height,ee.depth,fe,de.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,q,we,de.width,de.height,ee.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?U&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,de.width,de.height,ee.depth,fe,Ee,de.data):t.texImage3D(s.TEXTURE_2D_ARRAY,q,we,de.width,de.height,ee.depth,0,fe,Ee,de.data)}else{Oe&&Je&&t.texStorage2D(s.TEXTURE_2D,ae,we,Ge[0].width,Ge[0].height);for(let q=0,j=Ge.length;q<j;q++)de=Ge[q],v.format!==pn?fe!==null?Oe?U&&t.compressedTexSubImage2D(s.TEXTURE_2D,q,0,0,de.width,de.height,fe,de.data):t.compressedTexImage2D(s.TEXTURE_2D,q,we,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?U&&t.texSubImage2D(s.TEXTURE_2D,q,0,0,de.width,de.height,fe,Ee,de.data):t.texImage2D(s.TEXTURE_2D,q,we,de.width,de.height,0,fe,Ee,de.data)}else if(v.isDataArrayTexture)if(Oe){if(Je&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ae,we,ee.width,ee.height,ee.depth),U)if(v.layerUpdates.size>0){const q=nl(ee.width,ee.height,v.format,v.type);for(const j of v.layerUpdates){const he=ee.data.subarray(j*q/ee.data.BYTES_PER_ELEMENT,(j+1)*q/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,j,ee.width,ee.height,1,fe,Ee,he)}v.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,fe,Ee,ee.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,we,ee.width,ee.height,ee.depth,0,fe,Ee,ee.data);else if(v.isData3DTexture)Oe?(Je&&t.texStorage3D(s.TEXTURE_3D,ae,we,ee.width,ee.height,ee.depth),U&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,fe,Ee,ee.data)):t.texImage3D(s.TEXTURE_3D,0,we,ee.width,ee.height,ee.depth,0,fe,Ee,ee.data);else if(v.isFramebufferTexture){if(Je)if(Oe)t.texStorage2D(s.TEXTURE_2D,ae,we,ee.width,ee.height);else{let q=ee.width,j=ee.height;for(let he=0;he<ae;he++)t.texImage2D(s.TEXTURE_2D,he,we,q,j,0,fe,Ee,null),q>>=1,j>>=1}}else if(Ge.length>0){if(Oe&&Je){const q=_e(Ge[0]);t.texStorage2D(s.TEXTURE_2D,ae,we,q.width,q.height)}for(let q=0,j=Ge.length;q<j;q++)de=Ge[q],Oe?U&&t.texSubImage2D(s.TEXTURE_2D,q,0,0,fe,Ee,de):t.texImage2D(s.TEXTURE_2D,q,we,fe,Ee,de);v.generateMipmaps=!1}else if(Oe){if(Je){const q=_e(ee);t.texStorage2D(s.TEXTURE_2D,ae,we,q.width,q.height)}U&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,fe,Ee,ee)}else t.texImage2D(s.TEXTURE_2D,0,we,fe,Ee,ee);m(v)&&p(Z),Se.__version=K.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function se(E,v,z){if(v.image.length!==6)return;const Z=Xe(E,v),J=v.source;t.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+z);const K=n.get(J);if(J.version!==K.__version||Z===!0){t.activeTexture(s.TEXTURE0+z);const Se=je.getPrimaries(je.workingColorSpace),ce=v.colorSpace===Wn?null:je.getPrimaries(v.colorSpace),re=v.colorSpace===Wn||Se===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);const Le=v.isCompressedTexture||v.image[0].isCompressedTexture,ee=v.image[0]&&v.image[0].isDataTexture,fe=[];for(let j=0;j<6;j++)!Le&&!ee?fe[j]=_(v.image[j],!0,i.maxCubemapSize):fe[j]=ee?v.image[j].image:v.image[j],fe[j]=$e(v,fe[j]);const Ee=fe[0],we=r.convert(v.format,v.colorSpace),de=r.convert(v.type),Ge=T(v.internalFormat,we,de,v.colorSpace),Oe=v.isVideoTexture!==!0,Je=K.__version===void 0||Z===!0,U=J.dataReady;let ae=L(v,Ee);Ue(s.TEXTURE_CUBE_MAP,v);let q;if(Le){Oe&&Je&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ae,Ge,Ee.width,Ee.height);for(let j=0;j<6;j++){q=fe[j].mipmaps;for(let he=0;he<q.length;he++){const le=q[he];v.format!==pn?we!==null?Oe?U&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,he,0,0,le.width,le.height,we,le.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,he,Ge,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,he,0,0,le.width,le.height,we,de,le.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,he,Ge,le.width,le.height,0,we,de,le.data)}}}else{if(q=v.mipmaps,Oe&&Je){q.length>0&&ae++;const j=_e(fe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ae,Ge,j.width,j.height)}for(let j=0;j<6;j++)if(ee){Oe?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,fe[j].width,fe[j].height,we,de,fe[j].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ge,fe[j].width,fe[j].height,0,we,de,fe[j].data);for(let he=0;he<q.length;he++){const Ne=q[he].image[j].image;Oe?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,he+1,0,0,Ne.width,Ne.height,we,de,Ne.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,he+1,Ge,Ne.width,Ne.height,0,we,de,Ne.data)}}else{Oe?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,we,de,fe[j]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ge,we,de,fe[j]);for(let he=0;he<q.length;he++){const le=q[he];Oe?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,he+1,0,0,we,de,le.image[j]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,he+1,Ge,we,de,le.image[j])}}}m(v)&&p(s.TEXTURE_CUBE_MAP),K.__version=J.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function ge(E,v,z,Z,J,K){const Se=r.convert(z.format,z.colorSpace),ce=r.convert(z.type),re=T(z.internalFormat,Se,ce,z.colorSpace),Le=n.get(v),ee=n.get(z);if(ee.__renderTarget=v,!Le.__hasExternalTextures){const fe=Math.max(1,v.width>>K),Ee=Math.max(1,v.height>>K);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?t.texImage3D(J,K,re,fe,Ee,v.depth,0,Se,ce,null):t.texImage2D(J,K,re,fe,Ee,0,Se,ce,null)}t.bindFramebuffer(s.FRAMEBUFFER,E),Fe(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,J,ee.__webglTexture,0,Pe(v)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,J,ee.__webglTexture,K),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ne(E,v,z){if(s.bindRenderbuffer(s.RENDERBUFFER,E),v.depthBuffer){const Z=v.depthTexture,J=Z&&Z.isDepthTexture?Z.type:null,K=y(v.stencilBuffer,J),Se=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=Pe(v);Fe(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce,K,v.width,v.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,K,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,K,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Se,s.RENDERBUFFER,E)}else{const Z=v.textures;for(let J=0;J<Z.length;J++){const K=Z[J],Se=r.convert(K.format,K.colorSpace),ce=r.convert(K.type),re=T(K.internalFormat,Se,ce,K.colorSpace),Le=Pe(v);z&&Fe(v)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Le,re,v.width,v.height):Fe(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Le,re,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,re,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Me(E,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(v.depthTexture);Z.__renderTarget=v,(!Z.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),O(v.depthTexture,0);const J=Z.__webglTexture,K=Pe(v);if(v.depthTexture.format===Wi)Fe(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0);else if(v.depthTexture.format===Zi)Fe(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function De(E){const v=n.get(E),z=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){const Z=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Z){const J=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Z.removeEventListener("dispose",J)};Z.addEventListener("dispose",J),v.__depthDisposeCallback=J}v.__boundDepthTexture=Z}if(E.depthTexture&&!v.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Me(v.__webglFramebuffer,E)}else if(z){v.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[Z]),v.__webglDepthbuffer[Z]===void 0)v.__webglDepthbuffer[Z]=s.createRenderbuffer(),ne(v.__webglDepthbuffer[Z],E,!1);else{const J=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=v.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,K)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),ne(v.__webglDepthbuffer,E,!1);else{const Z=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,J)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ae(E,v,z){const Z=n.get(E);v!==void 0&&ge(Z.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&De(E)}function Ye(E){const v=E.texture,z=n.get(E),Z=n.get(v);E.addEventListener("dispose",w);const J=E.textures,K=E.isWebGLCubeRenderTarget===!0,Se=J.length>1;if(Se||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=v.version,a.memory.textures++),K){z.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer[ce]=[];for(let re=0;re<v.mipmaps.length;re++)z.__webglFramebuffer[ce][re]=s.createFramebuffer()}else z.__webglFramebuffer[ce]=s.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer=[];for(let ce=0;ce<v.mipmaps.length;ce++)z.__webglFramebuffer[ce]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(Se)for(let ce=0,re=J.length;ce<re;ce++){const Le=n.get(J[ce]);Le.__webglTexture===void 0&&(Le.__webglTexture=s.createTexture(),a.memory.textures++)}if(E.samples>0&&Fe(E)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ce=0;ce<J.length;ce++){const re=J[ce];z.__webglColorRenderbuffer[ce]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[ce]);const Le=r.convert(re.format,re.colorSpace),ee=r.convert(re.type),fe=T(re.internalFormat,Le,ee,re.colorSpace,E.isXRRenderTarget===!0),Ee=Pe(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ee,fe,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,z.__webglColorRenderbuffer[ce])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),ne(z.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),Ue(s.TEXTURE_CUBE_MAP,v);for(let ce=0;ce<6;ce++)if(v.mipmaps&&v.mipmaps.length>0)for(let re=0;re<v.mipmaps.length;re++)ge(z.__webglFramebuffer[ce][re],E,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,re);else ge(z.__webglFramebuffer[ce],E,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(v)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let ce=0,re=J.length;ce<re;ce++){const Le=J[ce],ee=n.get(Le);t.bindTexture(s.TEXTURE_2D,ee.__webglTexture),Ue(s.TEXTURE_2D,Le),ge(z.__webglFramebuffer,E,Le,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,0),m(Le)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let ce=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ce=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,Z.__webglTexture),Ue(ce,v),v.mipmaps&&v.mipmaps.length>0)for(let re=0;re<v.mipmaps.length;re++)ge(z.__webglFramebuffer[re],E,v,s.COLOR_ATTACHMENT0,ce,re);else ge(z.__webglFramebuffer,E,v,s.COLOR_ATTACHMENT0,ce,0);m(v)&&p(ce),t.unbindTexture()}E.depthBuffer&&De(E)}function ze(E){const v=E.textures;for(let z=0,Z=v.length;z<Z;z++){const J=v[z];if(m(J)){const K=b(E),Se=n.get(J).__webglTexture;t.bindTexture(K,Se),p(K),t.unbindTexture()}}}const be=[],A=[];function et(E){if(E.samples>0){if(Fe(E)===!1){const v=E.textures,z=E.width,Z=E.height;let J=s.COLOR_BUFFER_BIT;const K=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Se=n.get(E),ce=v.length>1;if(ce)for(let re=0;re<v.length;re++)t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let re=0;re<v.length;re++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),ce){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Se.__webglColorRenderbuffer[re]);const Le=n.get(v[re]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Le,0)}s.blitFramebuffer(0,0,z,Z,0,0,z,Z,J,s.NEAREST),l===!0&&(be.length=0,A.length=0,be.push(s.COLOR_ATTACHMENT0+re),E.depthBuffer&&E.resolveDepthBuffer===!1&&(be.push(K),A.push(K),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,A)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ce)for(let re=0;re<v.length;re++){t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.RENDERBUFFER,Se.__webglColorRenderbuffer[re]);const Le=n.get(v[re]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.TEXTURE_2D,Le,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const v=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function Pe(E){return Math.min(i.maxSamples,E.samples)}function Fe(E){const v=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function xe(E){const v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function $e(E,v){const z=E.colorSpace,Z=E.format,J=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==ji&&z!==Wn&&(je.getTransfer(z)===st?(Z!==pn||J!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),v}function _e(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=V,this.setTexture2D=O,this.setTexture2DArray=G,this.setTexture3D=Y,this.setTextureCube=H,this.rebindTextures=Ae,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=ze,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Fe}function ng(s,e){function t(n,i=Wn){let r;const a=je.getTransfer(i);if(n===Fn)return s.UNSIGNED_BYTE;if(n===eo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===to)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Yl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Xl)return s.BYTE;if(n===ql)return s.SHORT;if(n===bs)return s.UNSIGNED_SHORT;if(n===Qa)return s.INT;if(n===mi)return s.UNSIGNED_INT;if(n===Pn)return s.FLOAT;if(n===xn)return s.HALF_FLOAT;if(n===$l)return s.ALPHA;if(n===Kl)return s.RGB;if(n===pn)return s.RGBA;if(n===Zl)return s.LUMINANCE;if(n===jl)return s.LUMINANCE_ALPHA;if(n===Wi)return s.DEPTH_COMPONENT;if(n===Zi)return s.DEPTH_STENCIL;if(n===Jl)return s.RED;if(n===no)return s.RED_INTEGER;if(n===Ql)return s.RG;if(n===io)return s.RG_INTEGER;if(n===so)return s.RGBA_INTEGER;if(n===ir||n===sr||n===rr||n===ar)if(a===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ma||n===ga||n===_a||n===va)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ma||n===xa||n===ya)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ma||n===xa)return a===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ya)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sa||n===Ta||n===ba||n===Ea||n===wa||n===Aa||n===Ca||n===Ra||n===Pa||n===La||n===Ia||n===Da||n===Ua||n===Fa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ta)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ba)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ea)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Aa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ca)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ra)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===La)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ia)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Da)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ua)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===or||n===Na||n===Oa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===or)return a===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Na)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ec||n===Ba||n===ka||n===za)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===or)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ki?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const ig=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class rg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Bt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ot({vertexShader:ig,fragmentShader:sg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Te(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ag extends ts{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=new rg,m=t.getContextAttributes();let p=null,b=null;const T=[],y=[],L=new Ce;let R=null;const w=new Yt;w.viewport=new at;const I=new Yt;I.viewport=new at;const S=[w,I],M=new bu;let P=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let se=T[$];return se===void 0&&(se=new Gr,T[$]=se),se.getTargetRaySpace()},this.getControllerGrip=function($){let se=T[$];return se===void 0&&(se=new Gr,T[$]=se),se.getGripSpace()},this.getHand=function($){let se=T[$];return se===void 0&&(se=new Gr,T[$]=se),se.getHandSpace()};function B($){const se=y.indexOf($.inputSource);if(se===-1)return;const ge=T[se];ge!==void 0&&(ge.update($.inputSource,$.frame,c||a),ge.dispatchEvent({type:$.type,data:$.inputSource}))}function N(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",O);for(let $=0;$<T.length;$++){const se=y[$];se!==null&&(y[$]=null,T[$].disconnect(se))}P=null,V=null,_.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,b=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",N),i.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(L),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,ne=null,Me=null;m.depth&&(Me=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=m.stencil?Zi:Wi,ne=m.stencil?Ki:mi);const De={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(De),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new rn(d.textureWidth,d.textureHeight,{format:pn,type:Fn,depthTexture:new fc(d.textureWidth,d.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ge={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ge),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new rn(f.framebufferWidth,f.framebufferHeight,{format:pn,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Xe.setContext(i),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function O($){for(let se=0;se<$.removed.length;se++){const ge=$.removed[se],ne=y.indexOf(ge);ne>=0&&(y[ne]=null,T[ne].disconnect(ge))}for(let se=0;se<$.added.length;se++){const ge=$.added[se];let ne=y.indexOf(ge);if(ne===-1){for(let De=0;De<T.length;De++)if(De>=y.length){y.push(ge),ne=De;break}else if(y[De]===null){y[De]=ge,ne=De;break}if(ne===-1)break}const Me=T[ne];Me&&Me.connect(ge)}}const G=new D,Y=new D;function H($,se,ge){G.setFromMatrixPosition(se.matrixWorld),Y.setFromMatrixPosition(ge.matrixWorld);const ne=G.distanceTo(Y),Me=se.projectionMatrix.elements,De=ge.projectionMatrix.elements,Ae=Me[14]/(Me[10]-1),Ye=Me[14]/(Me[10]+1),ze=(Me[9]+1)/Me[5],be=(Me[9]-1)/Me[5],A=(Me[8]-1)/Me[0],et=(De[8]+1)/De[0],Pe=Ae*A,Fe=Ae*et,xe=ne/(-A+et),$e=xe*-A;if(se.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX($e),$.translateZ(xe),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Me[10]===-1)$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const _e=Ae+xe,E=Ye+xe,v=Pe-$e,z=Fe+(ne-$e),Z=ze*Ye/E*_e,J=be*Ye/E*_e;$.projectionMatrix.makePerspective(v,z,Z,J,_e,E),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Q($,se){se===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(se.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let se=$.near,ge=$.far;_.texture!==null&&(_.depthNear>0&&(se=_.depthNear),_.depthFar>0&&(ge=_.depthFar)),M.near=I.near=w.near=se,M.far=I.far=w.far=ge,(P!==M.near||V!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,V=M.far),w.layers.mask=$.layers.mask|2,I.layers.mask=$.layers.mask|4,M.layers.mask=w.layers.mask|I.layers.mask;const ne=$.parent,Me=M.cameras;Q(M,ne);for(let De=0;De<Me.length;De++)Q(Me[De],ne);Me.length===2?H(M,w,I):M.projectionMatrix.copy(w.projectionMatrix),te($,M,ne)};function te($,se,ge){ge===null?$.matrix.copy(se.matrixWorld):($.matrix.copy(ge.matrixWorld),$.matrix.invert(),$.matrix.multiply(se.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Es*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let me=null;function Ue($,se){if(h=se.getViewerPose(c||a),g=se,h!==null){const ge=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let ne=!1;ge.length!==M.cameras.length&&(M.cameras.length=0,ne=!0);for(let Ae=0;Ae<ge.length;Ae++){const Ye=ge[Ae];let ze=null;if(f!==null)ze=f.getViewport(Ye);else{const A=u.getViewSubImage(d,Ye);ze=A.viewport,Ae===0&&(e.setRenderTargetTextures(b,A.colorTexture,d.ignoreDepthValues?void 0:A.depthStencilTexture),e.setRenderTarget(b))}let be=S[Ae];be===void 0&&(be=new Yt,be.layers.enable(Ae),be.viewport=new at,S[Ae]=be),be.matrix.fromArray(Ye.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(Ye.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(ze.x,ze.y,ze.width,ze.height),Ae===0&&(M.matrix.copy(be.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ne===!0&&M.cameras.push(be)}const Me=i.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const Ae=u.getDepthInformation(ge[0]);Ae&&Ae.isValid&&Ae.texture&&_.init(e,Ae,i.renderState)}}for(let ge=0;ge<T.length;ge++){const ne=y[ge],Me=T[ge];ne!==null&&Me!==void 0&&Me.update(ne,se,c||a)}me&&me($,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),g=null}const Xe=new mc;Xe.setAnimationLoop(Ue),this.setAnimationLoop=function($){me=$},this.dispose=function(){}}}const ii=new an,og=new it;function lg(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,lc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,b,T,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===wt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===wt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=e.get(p),T=b.envMap,y=b.envMapRotation;T&&(m.envMap.value=T,ii.copy(y),ii.x*=-1,ii.y*=-1,ii.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),m.envMapRotation.value.setFromMatrix4(og.makeRotationFromEuler(ii)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=T*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===wt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function cg(s,e,t,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,T){const y=T.program;n.uniformBlockBinding(b,y)}function c(b,T){let y=i[b.id];y===void 0&&(g(b),y=h(b),i[b.id]=y,b.addEventListener("dispose",m));const L=T.program;n.updateUBOMapping(b,L);const R=e.render.frame;r[b.id]!==R&&(d(b),r[b.id]=R)}function h(b){const T=u();b.__bindingPointIndex=T;const y=s.createBuffer(),L=b.__size,R=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,L,R),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,T,y),y}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){const T=i[b.id],y=b.uniforms,L=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let R=0,w=y.length;R<w;R++){const I=Array.isArray(y[R])?y[R]:[y[R]];for(let S=0,M=I.length;S<M;S++){const P=I[S];if(f(P,R,S,L)===!0){const V=P.__offset,B=Array.isArray(P.value)?P.value:[P.value];let N=0;for(let O=0;O<B.length;O++){const G=B[O],Y=_(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,V+N,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,N),N+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,V,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(b,T,y,L){const R=b.value,w=T+"_"+y;if(L[w]===void 0)return typeof R=="number"||typeof R=="boolean"?L[w]=R:L[w]=R.clone(),!0;{const I=L[w];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return L[w]=R,!0}else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function g(b){const T=b.uniforms;let y=0;const L=16;for(let w=0,I=T.length;w<I;w++){const S=Array.isArray(T[w])?T[w]:[T[w]];for(let M=0,P=S.length;M<P;M++){const V=S[M],B=Array.isArray(V.value)?V.value:[V.value];for(let N=0,O=B.length;N<O;N++){const G=B[N],Y=_(G),H=y%L,Q=H%Y.boundary,te=H+Q;y+=Q,te!==0&&L-te<Y.storage&&(y+=L-te),V.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=y,y+=Y.storage}}}const R=y%L;return R>0&&(y+=L-R),b.__size=y,b.__cache={},this}function _(b){const T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=48,T.storage=48):b.isMatrix4?(T.boundary=64,T.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),T}function m(b){const T=b.target;T.removeEventListener("dispose",m);const y=a.indexOf(T.__bindingPointIndex);a.splice(y,1),s.deleteBuffer(i[T.id]),delete i[T.id],delete r[T.id]}function p(){for(const b in i)s.deleteBuffer(i[b]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}class hg{constructor(e={}){const{canvas:t=Gh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const b=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Et,this.toneMapping=qn,this.toneMappingExposure=1;const y=this;let L=!1,R=0,w=0,I=null,S=-1,M=null;const P=new at,V=new at;let B=null;const N=new oe(0);let O=0,G=t.width,Y=t.height,H=1,Q=null,te=null;const me=new at(0,0,G,Y),Ue=new at(0,0,G,Y);let Xe=!1;const $=new co;let se=!1,ge=!1;this.transmissionResolutionScale=1;const ne=new it,Me=new it,De=new D,Ae=new at,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ze=!1;function be(){return I===null?H:1}let A=n;function et(x,F){return t.getContext(x,F)}try{const x={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ja}`),t.addEventListener("webglcontextlost",j,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",le,!1),A===null){const F="webgl2";if(A=et(F,x),A===null)throw et(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let Pe,Fe,xe,$e,_e,E,v,z,Z,J,K,Se,ce,re,Le,ee,fe,Ee,we,de,Ge,Oe,Je,U;function ae(){Pe=new xp(A),Pe.init(),Oe=new ng(A,Pe),Fe=new fp(A,Pe,e,Oe),xe=new eg(A,Pe),Fe.reverseDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),$e=new Tp(A),_e=new Gm,E=new tg(A,Pe,xe,_e,Fe,Oe,$e),v=new mp(y),z=new Mp(y),Z=new Cu(A),Je=new up(A,Z),J=new yp(A,Z,$e,Je),K=new Ep(A,J,Z,$e),we=new bp(A,Fe,E),ee=new pp(_e),Se=new zm(y,v,z,Pe,Fe,Je,ee),ce=new lg(y,_e),re=new Vm,Le=new Km(Pe),Ee=new hp(y,v,z,xe,K,f,l),fe=new Jm(y,K,Fe),U=new cg(A,$e,Fe,xe),de=new dp(A,Pe,$e),Ge=new Sp(A,Pe,$e),$e.programs=Se.programs,y.capabilities=Fe,y.extensions=Pe,y.properties=_e,y.renderLists=re,y.shadowMap=fe,y.state=xe,y.info=$e}ae();const q=new ag(y,A);this.xr=q,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const x=Pe.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=Pe.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(x){x!==void 0&&(H=x,this.setSize(G,Y,!1))},this.getSize=function(x){return x.set(G,Y)},this.setSize=function(x,F,W=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=x,Y=F,t.width=Math.floor(x*H),t.height=Math.floor(F*H),W===!0&&(t.style.width=x+"px",t.style.height=F+"px"),this.setViewport(0,0,x,F)},this.getDrawingBufferSize=function(x){return x.set(G*H,Y*H).floor()},this.setDrawingBufferSize=function(x,F,W){G=x,Y=F,H=W,t.width=Math.floor(x*W),t.height=Math.floor(F*W),this.setViewport(0,0,x,F)},this.getCurrentViewport=function(x){return x.copy(P)},this.getViewport=function(x){return x.copy(me)},this.setViewport=function(x,F,W,X){x.isVector4?me.set(x.x,x.y,x.z,x.w):me.set(x,F,W,X),xe.viewport(P.copy(me).multiplyScalar(H).round())},this.getScissor=function(x){return x.copy(Ue)},this.setScissor=function(x,F,W,X){x.isVector4?Ue.set(x.x,x.y,x.z,x.w):Ue.set(x,F,W,X),xe.scissor(V.copy(Ue).multiplyScalar(H).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(x){xe.setScissorTest(Xe=x)},this.setOpaqueSort=function(x){Q=x},this.setTransparentSort=function(x){te=x},this.getClearColor=function(x){return x.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(x=!0,F=!0,W=!0){let X=0;if(x){let k=!1;if(I!==null){const ie=I.texture.format;k=ie===so||ie===io||ie===no}if(k){const ie=I.texture.type,pe=ie===Fn||ie===mi||ie===bs||ie===Ki||ie===eo||ie===to,ve=Ee.getClearColor(),ye=Ee.getClearAlpha(),Be=ve.r,ke=ve.g,Re=ve.b;pe?(g[0]=Be,g[1]=ke,g[2]=Re,g[3]=ye,A.clearBufferuiv(A.COLOR,0,g)):(_[0]=Be,_[1]=ke,_[2]=Re,_[3]=ye,A.clearBufferiv(A.COLOR,0,_))}else X|=A.COLOR_BUFFER_BIT}F&&(X|=A.DEPTH_BUFFER_BIT),W&&(X|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",j,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Ee.dispose(),re.dispose(),Le.dispose(),_e.dispose(),v.dispose(),z.dispose(),K.dispose(),Je.dispose(),U.dispose(),Se.dispose(),q.dispose(),q.removeEventListener("sessionstart",yn),q.removeEventListener("sessionend",Sn),zt.stop()};function j(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const x=$e.autoReset,F=fe.enabled,W=fe.autoUpdate,X=fe.needsUpdate,k=fe.type;ae(),$e.autoReset=x,fe.enabled=F,fe.autoUpdate=W,fe.needsUpdate=X,fe.type=k}function le(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Ne(x){const F=x.target;F.removeEventListener("dispose",Ne),ct(F)}function ct(x){gt(x),_e.remove(x)}function gt(x){const F=_e.get(x).programs;F!==void 0&&(F.forEach(function(W){Se.releaseProgram(W)}),x.isShaderMaterial&&Se.releaseShaderCache(x))}this.renderBufferDirect=function(x,F,W,X,k,ie){F===null&&(F=Ye);const pe=k.isMesh&&k.matrixWorld.determinant()<0,ve=ls(x,F,W,X,k);xe.setMaterial(X,pe);let ye=W.index,Be=1;if(X.wireframe===!0){if(ye=J.getWireframeAttribute(W),ye===void 0)return;Be=2}const ke=W.drawRange,Re=W.attributes.position;let Ze=ke.start*Be,tt=(ke.start+ke.count)*Be;ie!==null&&(Ze=Math.max(Ze,ie.start*Be),tt=Math.min(tt,(ie.start+ie.count)*Be)),ye!==null?(Ze=Math.max(Ze,0),tt=Math.min(tt,ye.count)):Re!=null&&(Ze=Math.max(Ze,0),tt=Math.min(tt,Re.count));const pt=tt-Ze;if(pt<0||pt===1/0)return;Je.setup(k,X,ve,W,ye);let dt,Qe=de;if(ye!==null&&(dt=Z.get(ye),Qe=Ge,Qe.setIndex(dt)),k.isMesh)X.wireframe===!0?(xe.setLineWidth(X.wireframeLinewidth*be()),Qe.setMode(A.LINES)):Qe.setMode(A.TRIANGLES);else if(k.isLine){let Ie=X.linewidth;Ie===void 0&&(Ie=1),xe.setLineWidth(Ie*be()),k.isLineSegments?Qe.setMode(A.LINES):k.isLineLoop?Qe.setMode(A.LINE_LOOP):Qe.setMode(A.LINE_STRIP)}else k.isPoints?Qe.setMode(A.POINTS):k.isSprite&&Qe.setMode(A.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ri("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Qe.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Pe.get("WEBGL_multi_draw"))Qe.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Ie=k._multiDrawStarts,bt=k._multiDrawCounts,nt=k._multiDrawCount,on=ye?Z.get(ye).bytesPerElement:1,Mi=_e.get(X).currentProgram.getUniforms();for(let Wt=0;Wt<nt;Wt++)Mi.setValue(A,"_gl_DrawID",Wt),Qe.render(Ie[Wt]/on,bt[Wt])}else if(k.isInstancedMesh)Qe.renderInstances(Ze,pt,k.count);else if(W.isInstancedBufferGeometry){const Ie=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,bt=Math.min(W.instanceCount,Ie);Qe.renderInstances(Ze,pt,bt)}else Qe.render(Ze,pt)};function Ke(x,F,W){x.transparent===!0&&x.side===nn&&x.forceSinglePass===!1?(x.side=wt,x.needsUpdate=!0,Kn(x,F,W),x.side=Yn,x.needsUpdate=!0,Kn(x,F,W),x.side=nn):Kn(x,F,W)}this.compile=function(x,F,W=null){W===null&&(W=x),p=Le.get(W),p.init(F),T.push(p),W.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),x!==W&&x.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const X=new Set;return x.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ie=k.material;if(ie)if(Array.isArray(ie))for(let pe=0;pe<ie.length;pe++){const ve=ie[pe];Ke(ve,W,k),X.add(ve)}else Ke(ie,W,k),X.add(ie)}),p=T.pop(),X},this.compileAsync=function(x,F,W=null){const X=this.compile(x,F,W);return new Promise(k=>{function ie(){if(X.forEach(function(pe){_e.get(pe).currentProgram.isReady()&&X.delete(pe)}),X.size===0){k(x);return}setTimeout(ie,10)}Pe.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let Tt=null;function kt(x){Tt&&Tt(x)}function yn(){zt.stop()}function Sn(){zt.start()}const zt=new mc;zt.setAnimationLoop(kt),typeof self<"u"&&zt.setContext(self),this.setAnimationLoop=function(x){Tt=x,q.setAnimationLoop(x),x===null?zt.stop():zt.start()},q.addEventListener("sessionstart",yn),q.addEventListener("sessionend",Sn),this.render=function(x,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(F),F=q.getCamera()),x.isScene===!0&&x.onBeforeRender(y,x,F,I),p=Le.get(x,T.length),p.init(F),T.push(p),Me.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),$.setFromProjectionMatrix(Me),ge=this.localClippingEnabled,se=ee.init(this.clippingPlanes,ge),m=re.get(x,b.length),m.init(),b.push(m),q.enabled===!0&&q.isPresenting===!0){const ie=y.xr.getDepthSensingMesh();ie!==null&&At(ie,F,-1/0,y.sortObjects)}At(x,F,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Q,te),ze=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,ze&&Ee.addToRenderList(m,x),this.info.render.frame++,se===!0&&ee.beginShadows();const W=p.state.shadowsArray;fe.render(W,x,F),se===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,k=m.transmissive;if(p.setupLights(),F.isArrayCamera){const ie=F.cameras;if(k.length>0)for(let pe=0,ve=ie.length;pe<ve;pe++){const ye=ie[pe];rs(X,k,x,ye)}ze&&Ee.render(x);for(let pe=0,ve=ie.length;pe<ve;pe++){const ye=ie[pe];ss(m,x,ye,ye.viewport)}}else k.length>0&&rs(X,k,x,F),ze&&Ee.render(x),ss(m,x,F);I!==null&&w===0&&(E.updateMultisampleRenderTarget(I),E.updateRenderTargetMipmap(I)),x.isScene===!0&&x.onAfterRender(y,x,F),Je.resetDefaultState(),S=-1,M=null,T.pop(),T.length>0?(p=T[T.length-1],se===!0&&ee.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function At(x,F,W,X){if(x.visible===!1)return;if(x.layers.test(F.layers)){if(x.isGroup)W=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(F);else if(x.isLight)p.pushLight(x),x.castShadow&&p.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||$.intersectsSprite(x)){X&&Ae.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Me);const pe=K.update(x),ve=x.material;ve.visible&&m.push(x,pe,ve,W,Ae.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||$.intersectsObject(x))){const pe=K.update(x),ve=x.material;if(X&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Ae.copy(x.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Ae.copy(pe.boundingSphere.center)),Ae.applyMatrix4(x.matrixWorld).applyMatrix4(Me)),Array.isArray(ve)){const ye=pe.groups;for(let Be=0,ke=ye.length;Be<ke;Be++){const Re=ye[Be],Ze=ve[Re.materialIndex];Ze&&Ze.visible&&m.push(x,pe,Ze,W,Ae.z,Re)}}else ve.visible&&m.push(x,pe,ve,W,Ae.z,null)}}const ie=x.children;for(let pe=0,ve=ie.length;pe<ve;pe++)At(ie[pe],F,W,X)}function ss(x,F,W,X){const k=x.opaque,ie=x.transmissive,pe=x.transparent;p.setupLightsView(W),se===!0&&ee.setGlobalState(y.clippingPlanes,W),X&&xe.viewport(P.copy(X)),k.length>0&&$n(k,F,W),ie.length>0&&$n(ie,F,W),pe.length>0&&$n(pe,F,W),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function rs(x,F,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new rn(1,1,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float")?xn:Fn,minFilter:pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));const ie=p.state.transmissionRenderTarget[X.id],pe=X.viewport||P;ie.setSize(pe.z*y.transmissionResolutionScale,pe.w*y.transmissionResolutionScale);const ve=y.getRenderTarget();y.setRenderTarget(ie),y.getClearColor(N),O=y.getClearAlpha(),O<1&&y.setClearColor(16777215,.5),y.clear(),ze&&Ee.render(W);const ye=y.toneMapping;y.toneMapping=qn;const Be=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),se===!0&&ee.setGlobalState(y.clippingPlanes,X),$n(x,W,X),E.updateMultisampleRenderTarget(ie),E.updateRenderTargetMipmap(ie),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Re=0,Ze=F.length;Re<Ze;Re++){const tt=F[Re],pt=tt.object,dt=tt.geometry,Qe=tt.material,Ie=tt.group;if(Qe.side===nn&&pt.layers.test(X.layers)){const bt=Qe.side;Qe.side=wt,Qe.needsUpdate=!0,as(pt,W,X,dt,Qe,Ie),Qe.side=bt,Qe.needsUpdate=!0,ke=!0}}ke===!0&&(E.updateMultisampleRenderTarget(ie),E.updateRenderTargetMipmap(ie))}y.setRenderTarget(ve),y.setClearColor(N,O),Be!==void 0&&(X.viewport=Be),y.toneMapping=ye}function $n(x,F,W){const X=F.isScene===!0?F.overrideMaterial:null;for(let k=0,ie=x.length;k<ie;k++){const pe=x[k],ve=pe.object,ye=pe.geometry,Be=X===null?pe.material:X,ke=pe.group;ve.layers.test(W.layers)&&as(ve,F,W,ye,Be,ke)}}function as(x,F,W,X,k,ie){x.onBeforeRender(y,F,W,X,k,ie),x.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),k.onBeforeRender(y,F,W,X,x,ie),k.transparent===!0&&k.side===nn&&k.forceSinglePass===!1?(k.side=wt,k.needsUpdate=!0,y.renderBufferDirect(W,F,X,k,x,ie),k.side=Yn,k.needsUpdate=!0,y.renderBufferDirect(W,F,X,k,x,ie),k.side=nn):y.renderBufferDirect(W,F,X,k,x,ie),x.onAfterRender(y,F,W,X,k,ie)}function Kn(x,F,W){F.isScene!==!0&&(F=Ye);const X=_e.get(x),k=p.state.lights,ie=p.state.shadowsArray,pe=k.state.version,ve=Se.getParameters(x,k.state,ie,F,W),ye=Se.getProgramCacheKey(ve);let Be=X.programs;X.environment=x.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(x.isMeshStandardMaterial?z:v).get(x.envMap||X.environment),X.envMapRotation=X.environment!==null&&x.envMap===null?F.environmentRotation:x.envMapRotation,Be===void 0&&(x.addEventListener("dispose",Ne),Be=new Map,X.programs=Be);let ke=Be.get(ye);if(ke!==void 0){if(X.currentProgram===ke&&X.lightsStateVersion===pe)return vi(x,ve),ke}else ve.uniforms=Se.getUniforms(x),x.onBeforeCompile(ve,y),ke=Se.acquireProgram(ve,ye),Be.set(ye,ke),X.uniforms=ve.uniforms;const Re=X.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Re.clippingPlanes=ee.uniform),vi(x,ve),X.needsLights=_t(x),X.lightsStateVersion=pe,X.needsLights&&(Re.ambientLightColor.value=k.state.ambient,Re.lightProbe.value=k.state.probe,Re.directionalLights.value=k.state.directional,Re.directionalLightShadows.value=k.state.directionalShadow,Re.spotLights.value=k.state.spot,Re.spotLightShadows.value=k.state.spotShadow,Re.rectAreaLights.value=k.state.rectArea,Re.ltc_1.value=k.state.rectAreaLTC1,Re.ltc_2.value=k.state.rectAreaLTC2,Re.pointLights.value=k.state.point,Re.pointLightShadows.value=k.state.pointShadow,Re.hemisphereLights.value=k.state.hemi,Re.directionalShadowMap.value=k.state.directionalShadowMap,Re.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Re.spotShadowMap.value=k.state.spotShadowMap,Re.spotLightMatrix.value=k.state.spotLightMatrix,Re.spotLightMap.value=k.state.spotLightMap,Re.pointShadowMap.value=k.state.pointShadowMap,Re.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=ke,X.uniformsList=null,ke}function os(x){if(x.uniformsList===null){const F=x.currentProgram.getUniforms();x.uniformsList=lr.seqWithValue(F.seq,x.uniforms)}return x.uniformsList}function vi(x,F){const W=_e.get(x);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function ls(x,F,W,X,k){F.isScene!==!0&&(F=Ye),E.resetTextureUnits();const ie=F.fog,pe=X.isMeshStandardMaterial?F.environment:null,ve=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ji,ye=(X.isMeshStandardMaterial?z:v).get(X.envMap||pe),Be=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ke=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Re=!!W.morphAttributes.position,Ze=!!W.morphAttributes.normal,tt=!!W.morphAttributes.color;let pt=qn;X.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(pt=y.toneMapping);const dt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Qe=dt!==void 0?dt.length:0,Ie=_e.get(X),bt=p.state.lights;if(se===!0&&(ge===!0||x!==M)){const Dt=x===M&&X.id===S;ee.setState(X,x,Dt)}let nt=!1;X.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==bt.state.version||Ie.outputColorSpace!==ve||k.isBatchedMesh&&Ie.batching===!1||!k.isBatchedMesh&&Ie.batching===!0||k.isBatchedMesh&&Ie.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ie.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ie.instancing===!1||!k.isInstancedMesh&&Ie.instancing===!0||k.isSkinnedMesh&&Ie.skinning===!1||!k.isSkinnedMesh&&Ie.skinning===!0||k.isInstancedMesh&&Ie.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ie.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ie.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ie.instancingMorph===!1&&k.morphTexture!==null||Ie.envMap!==ye||X.fog===!0&&Ie.fog!==ie||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ee.numPlanes||Ie.numIntersection!==ee.numIntersection)||Ie.vertexAlphas!==Be||Ie.vertexTangents!==ke||Ie.morphTargets!==Re||Ie.morphNormals!==Ze||Ie.morphColors!==tt||Ie.toneMapping!==pt||Ie.morphTargetsCount!==Qe)&&(nt=!0):(nt=!0,Ie.__version=X.version);let on=Ie.currentProgram;nt===!0&&(on=Kn(X,F,k));let Mi=!1,Wt=!1,cs=!1;const ht=on.getUniforms(),Jt=Ie.uniforms;if(xe.useProgram(on.program)&&(Mi=!0,Wt=!0,cs=!0),X.id!==S&&(S=X.id,Wt=!0),Mi||M!==x){xe.buffers.depth.getReversed()?(ne.copy(x.projectionMatrix),Vh(ne),Wh(ne),ht.setValue(A,"projectionMatrix",ne)):ht.setValue(A,"projectionMatrix",x.projectionMatrix),ht.setValue(A,"viewMatrix",x.matrixWorldInverse);const Gt=ht.map.cameraPosition;Gt!==void 0&&Gt.setValue(A,De.setFromMatrixPosition(x.matrixWorld)),Fe.logarithmicDepthBuffer&&ht.setValue(A,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ht.setValue(A,"isOrthographic",x.isOrthographicCamera===!0),M!==x&&(M=x,Wt=!0,cs=!0)}if(k.isSkinnedMesh){ht.setOptional(A,k,"bindMatrix"),ht.setOptional(A,k,"bindMatrixInverse");const Dt=k.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),ht.setValue(A,"boneTexture",Dt.boneTexture,E))}k.isBatchedMesh&&(ht.setOptional(A,k,"batchingTexture"),ht.setValue(A,"batchingTexture",k._matricesTexture,E),ht.setOptional(A,k,"batchingIdTexture"),ht.setValue(A,"batchingIdTexture",k._indirectTexture,E),ht.setOptional(A,k,"batchingColorTexture"),k._colorsTexture!==null&&ht.setValue(A,"batchingColorTexture",k._colorsTexture,E));const Qt=W.morphAttributes;if((Qt.position!==void 0||Qt.normal!==void 0||Qt.color!==void 0)&&we.update(k,W,on),(Wt||Ie.receiveShadow!==k.receiveShadow)&&(Ie.receiveShadow=k.receiveShadow,ht.setValue(A,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Jt.envMap.value=ye,Jt.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(Jt.envMapIntensity.value=F.environmentIntensity),Wt&&(ht.setValue(A,"toneMappingExposure",y.toneMappingExposure),Ie.needsLights&&Rs(Jt,cs),ie&&X.fog===!0&&ce.refreshFogUniforms(Jt,ie),ce.refreshMaterialUniforms(Jt,X,H,Y,p.state.transmissionRenderTarget[x.id]),lr.upload(A,os(Ie),Jt,E)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(lr.upload(A,os(Ie),Jt,E),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ht.setValue(A,"center",k.center),ht.setValue(A,"modelViewMatrix",k.modelViewMatrix),ht.setValue(A,"normalMatrix",k.normalMatrix),ht.setValue(A,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Dt=X.uniformsGroups;for(let Gt=0,vr=Dt.length;Gt<vr;Gt++){const Zn=Dt[Gt];U.update(Zn,on),U.bind(Zn,on)}}return on}function Rs(x,F){x.ambientLightColor.needsUpdate=F,x.lightProbe.needsUpdate=F,x.directionalLights.needsUpdate=F,x.directionalLightShadows.needsUpdate=F,x.pointLights.needsUpdate=F,x.pointLightShadows.needsUpdate=F,x.spotLights.needsUpdate=F,x.spotLightShadows.needsUpdate=F,x.rectAreaLights.needsUpdate=F,x.hemisphereLights.needsUpdate=F}function _t(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(x,F,W){_e.get(x.texture).__webglTexture=F,_e.get(x.depthTexture).__webglTexture=W;const X=_e.get(x);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||Pe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(x,F){const W=_e.get(x);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0};const Kt=A.createFramebuffer();this.setRenderTarget=function(x,F=0,W=0){I=x,R=F,w=W;let X=!0,k=null,ie=!1,pe=!1;if(x){const ye=_e.get(x);if(ye.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(A.FRAMEBUFFER,null),X=!1;else if(ye.__webglFramebuffer===void 0)E.setupRenderTarget(x);else if(ye.__hasExternalTextures)E.rebindTextures(x,_e.get(x.texture).__webglTexture,_e.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const Re=x.depthTexture;if(ye.__boundDepthTexture!==Re){if(Re!==null&&_e.has(Re)&&(x.width!==Re.image.width||x.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(x)}}const Be=x.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(pe=!0);const ke=_e.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(ke[F])?k=ke[F][W]:k=ke[F],ie=!0):x.samples>0&&E.useMultisampledRTT(x)===!1?k=_e.get(x).__webglMultisampledFramebuffer:Array.isArray(ke)?k=ke[W]:k=ke,P.copy(x.viewport),V.copy(x.scissor),B=x.scissorTest}else P.copy(me).multiplyScalar(H).floor(),V.copy(Ue).multiplyScalar(H).floor(),B=Xe;if(W!==0&&(k=Kt),xe.bindFramebuffer(A.FRAMEBUFFER,k)&&X&&xe.drawBuffers(x,k),xe.viewport(P),xe.scissor(V),xe.setScissorTest(B),ie){const ye=_e.get(x.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+F,ye.__webglTexture,W)}else if(pe){const ye=_e.get(x.texture),Be=F;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,ye.__webglTexture,W,Be)}else if(x!==null&&W!==0){const ye=_e.get(x.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,ye.__webglTexture,W)}S=-1},this.readRenderTargetPixels=function(x,F,W,X,k,ie,pe){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=_e.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&pe!==void 0&&(ve=ve[pe]),ve){xe.bindFramebuffer(A.FRAMEBUFFER,ve);try{const ye=x.texture,Be=ye.format,ke=ye.type;if(!Fe.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Fe.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=x.width-X&&W>=0&&W<=x.height-k&&A.readPixels(F,W,X,k,Oe.convert(Be),Oe.convert(ke),ie)}finally{const ye=I!==null?_e.get(I).__webglFramebuffer:null;xe.bindFramebuffer(A.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(x,F,W,X,k,ie,pe){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=_e.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&pe!==void 0&&(ve=ve[pe]),ve){const ye=x.texture,Be=ye.format,ke=ye.type;if(!Fe.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Fe.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=x.width-X&&W>=0&&W<=x.height-k){xe.bindFramebuffer(A.FRAMEBUFFER,ve);const Re=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Re),A.bufferData(A.PIXEL_PACK_BUFFER,ie.byteLength,A.STREAM_READ),A.readPixels(F,W,X,k,Oe.convert(Be),Oe.convert(ke),0);const Ze=I!==null?_e.get(I).__webglFramebuffer:null;xe.bindFramebuffer(A.FRAMEBUFFER,Ze);const tt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Hh(A,tt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Re),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ie),A.deleteBuffer(Re),A.deleteSync(tt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(x,F=null,W=0){x.isTexture!==!0&&(ri("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,x=arguments[1]);const X=Math.pow(2,-W),k=Math.floor(x.image.width*X),ie=Math.floor(x.image.height*X),pe=F!==null?F.x:0,ve=F!==null?F.y:0;E.setTexture2D(x,0),A.copyTexSubImage2D(A.TEXTURE_2D,W,0,0,pe,ve,k,ie),xe.unbindTexture()};const Zt=A.createFramebuffer(),jt=A.createFramebuffer();this.copyTextureToTexture=function(x,F,W=null,X=null,k=0,ie=null){x.isTexture!==!0&&(ri("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,x=arguments[1],F=arguments[2],ie=arguments[3]||0,W=null),ie===null&&(k!==0?(ri("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=k,k=0):ie=0);let pe,ve,ye,Be,ke,Re,Ze,tt,pt;const dt=x.isCompressedTexture?x.mipmaps[ie]:x.image;if(W!==null)pe=W.max.x-W.min.x,ve=W.max.y-W.min.y,ye=W.isBox3?W.max.z-W.min.z:1,Be=W.min.x,ke=W.min.y,Re=W.isBox3?W.min.z:0;else{const Qt=Math.pow(2,-k);pe=Math.floor(dt.width*Qt),ve=Math.floor(dt.height*Qt),x.isDataArrayTexture?ye=dt.depth:x.isData3DTexture?ye=Math.floor(dt.depth*Qt):ye=1,Be=0,ke=0,Re=0}X!==null?(Ze=X.x,tt=X.y,pt=X.z):(Ze=0,tt=0,pt=0);const Qe=Oe.convert(F.format),Ie=Oe.convert(F.type);let bt;F.isData3DTexture?(E.setTexture3D(F,0),bt=A.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(E.setTexture2DArray(F,0),bt=A.TEXTURE_2D_ARRAY):(E.setTexture2D(F,0),bt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,F.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,F.unpackAlignment);const nt=A.getParameter(A.UNPACK_ROW_LENGTH),on=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Mi=A.getParameter(A.UNPACK_SKIP_PIXELS),Wt=A.getParameter(A.UNPACK_SKIP_ROWS),cs=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,dt.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,dt.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Be),A.pixelStorei(A.UNPACK_SKIP_ROWS,ke),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Re);const ht=x.isDataArrayTexture||x.isData3DTexture,Jt=F.isDataArrayTexture||F.isData3DTexture;if(x.isDepthTexture){const Qt=_e.get(x),Dt=_e.get(F),Gt=_e.get(Qt.__renderTarget),vr=_e.get(Dt.__renderTarget);xe.bindFramebuffer(A.READ_FRAMEBUFFER,Gt.__webglFramebuffer),xe.bindFramebuffer(A.DRAW_FRAMEBUFFER,vr.__webglFramebuffer);for(let Zn=0;Zn<ye;Zn++)ht&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,_e.get(x).__webglTexture,k,Re+Zn),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,_e.get(F).__webglTexture,ie,pt+Zn)),A.blitFramebuffer(Be,ke,pe,ve,Ze,tt,pe,ve,A.DEPTH_BUFFER_BIT,A.NEAREST);xe.bindFramebuffer(A.READ_FRAMEBUFFER,null),xe.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(k!==0||x.isRenderTargetTexture||_e.has(x)){const Qt=_e.get(x),Dt=_e.get(F);xe.bindFramebuffer(A.READ_FRAMEBUFFER,Zt),xe.bindFramebuffer(A.DRAW_FRAMEBUFFER,jt);for(let Gt=0;Gt<ye;Gt++)ht?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Qt.__webglTexture,k,Re+Gt):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Qt.__webglTexture,k),Jt?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Dt.__webglTexture,ie,pt+Gt):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Dt.__webglTexture,ie),k!==0?A.blitFramebuffer(Be,ke,pe,ve,Ze,tt,pe,ve,A.COLOR_BUFFER_BIT,A.NEAREST):Jt?A.copyTexSubImage3D(bt,ie,Ze,tt,pt+Gt,Be,ke,pe,ve):A.copyTexSubImage2D(bt,ie,Ze,tt,Be,ke,pe,ve);xe.bindFramebuffer(A.READ_FRAMEBUFFER,null),xe.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Jt?x.isDataTexture||x.isData3DTexture?A.texSubImage3D(bt,ie,Ze,tt,pt,pe,ve,ye,Qe,Ie,dt.data):F.isCompressedArrayTexture?A.compressedTexSubImage3D(bt,ie,Ze,tt,pt,pe,ve,ye,Qe,dt.data):A.texSubImage3D(bt,ie,Ze,tt,pt,pe,ve,ye,Qe,Ie,dt):x.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,ie,Ze,tt,pe,ve,Qe,Ie,dt.data):x.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,ie,Ze,tt,dt.width,dt.height,Qe,dt.data):A.texSubImage2D(A.TEXTURE_2D,ie,Ze,tt,pe,ve,Qe,Ie,dt);A.pixelStorei(A.UNPACK_ROW_LENGTH,nt),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,on),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Mi),A.pixelStorei(A.UNPACK_SKIP_ROWS,Wt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,cs),ie===0&&F.generateMipmaps&&A.generateMipmap(bt),xe.unbindTexture()},this.copyTextureToTexture3D=function(x,F,W=null,X=null,k=0){return x.isTexture!==!0&&(ri("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,x=arguments[2],F=arguments[3],k=arguments[4]||0),ri('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(x,F,W,X,k)},this.initRenderTarget=function(x){_e.get(x).__webglFramebuffer===void 0&&E.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?E.setTextureCube(x,0):x.isData3DTexture?E.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?E.setTexture2DArray(x,0):E.setTexture2D(x,0),xe.unbindTexture()},this.resetState=function(){R=0,w=0,I=null,xe.reset(),Je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}}const xc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class is{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ug=new fo(-1,1,1,-1,0,1);class dg extends Vt{constructor(){super(),this.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new St([0,2,0,0,2,0],2))}}const fg=new dg;class mo{constructor(e){this._mesh=new Te(fg,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ug)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class pg extends is{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Ot?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ws.clone(e.uniforms),this.material=new Ot({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new mo(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class wl extends is{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class mg extends is{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class gg{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Ce);this._width=n.width,this._height=n.height,t=new rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new pg(xc),this.copyPass.material.blending=In,this.clock=new Eu}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}wl!==void 0&&(a instanceof wl?n=!0:a instanceof mg&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class _g extends is{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new oe}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}}const vg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new oe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Qi extends is{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Ce(e.x,e.y):new Ce(256,256),this.clearColor=new oe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new rn(r,a,{type:xn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new rn(r,a,{type:xn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new rn(r,a,{type:xn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=vg;this.highPassUniforms=ws.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ot({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ce(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=xc;this.copyUniforms=ws.clone(h.uniforms),this.blendMaterial=new Ot({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ot,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new oe,this.oldClearAlpha=1,this.basic=new lt,this.fsQuad=new mo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Ce(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Qi.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Qi.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Ot({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ce(.5,.5)},direction:{value:new Ce(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Ot({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Qi.BlurDirectionX=new Ce(1,0);Qi.BlurDirectionY=new Ce(0,1);const Mg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class xg extends is{constructor(){super();const e=Mg;this.uniforms=ws.clone(e.uniforms),this.material=new vu({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new mo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},je.getTransfer(this._outputColorSpace)===st&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Bl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===kl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===zl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ja?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Hl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Vl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Gl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Ms=new D;function tn(s,e,t,n,i,r){const a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;Ms.copy(e),Ms[n]=0,Ms.normalize();const c=.5*a/(a+o),h=1-Ms.angleTo(s)/l;return Math.sign(Ms[t])===1?h*c:o/(a+o)+c+c*(1-h)}class un extends ft{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new D,l=new D,c=new D(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,g=new D,_=.5/i;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*r,h[m+1]=c.y*Math.sign(o.y)+l.y*r,h[m+2]=c.z*Math.sign(o.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),d[p+0]=tn(g,l,"z","y",r,n),d[p+1]=1-tn(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),d[p+0]=1-tn(g,l,"z","y",r,n),d[p+1]=1-tn(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),d[p+0]=1-tn(g,l,"x","z",r,e),d[p+1]=tn(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),d[p+0]=1-tn(g,l,"x","z",r,e),d[p+1]=1-tn(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),d[p+0]=1-tn(g,l,"x","y",r,e),d[p+1]=1-tn(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),d[p+0]=tn(g,l,"x","y",r,e),d[p+1]=1-tn(g,l,"y","x",r,t);break}}}const Hn=.96,Vn=1.8,si=.36,Jr=new oe("#FF3B6B"),ut=new oe("#FFFFFF"),yg=new oe("#8CEFFF"),Al=new oe("#131A28"),Sg=new oe("#101622"),Tg=new oe("#05111D"),bg=new oe("#2EEBFF"),Cl={1:"#FFB838",2:"#34FFA8"};function Qr(s){switch(s){case"RIGHT":return 0;case"UP":return Math.PI/2;case"LEFT":return Math.PI;case"DOWN":return-Math.PI/2}}function Eg(s){switch(s){case"RIGHT":return[1,0];case"LEFT":return[-1,0];case"UP":return[0,1];case"DOWN":return[0,-1]}}function nr(s){return 1+2.45*Math.pow(s-1,3)+1.45*Math.pow(s-1,2)}function Pt(s){return 1-Math.pow(1-s,3)}function ki(s){return s*s}function Cn(s,e,t,n,i,r){s.beginPath(),s.moveTo(e+r,t),s.lineTo(e+n-r,t),s.quadraticCurveTo(e+n,t,e+n,t+r),s.lineTo(e+n,t+i-r),s.quadraticCurveTo(e+n,t+i,e+n-r,t+i),s.lineTo(e+r,t+i),s.quadraticCurveTo(e,t+i,e,t+i-r),s.lineTo(e,t+r),s.quadraticCurveTo(e,t,e+r,t),s.closePath()}class wg{constructor(){C(this,"root",new Nt);C(this,"cubeGroup",new Nt);C(this,"burstGroup",new Nt);C(this,"plates",new Map);C(this,"attachedDefs",new Map);C(this,"faceBorders",new Map);C(this,"occluders",[]);C(this,"chevronTexture",null);C(this,"plateRimTexture",null);C(this,"trailTexture",null);C(this,"coreHaloTexture",null);C(this,"corePlasmaTexture",null);C(this,"tesseractCrystalTexture",null);C(this,"tesseractPlasmaTexture",null);C(this,"tesseractFlareTexture",null);C(this,"sparkleDotTexture",null);C(this,"circuitOverlayTexture",null);C(this,"metalBumpTexture",null);C(this,"metalRoughnessTexture",null);C(this,"keyBadgeTextures",new Map);C(this,"lockOverlayTextures",new Map);C(this,"disposableGeometries",[]);C(this,"disposableMaterials",[]);C(this,"maxAnisotropy",1);C(this,"luminousCubeMesh",null);C(this,"luminousCubeMat",null);C(this,"luminousGlowShell",null);C(this,"luminousGlowMat",null);C(this,"luminousEdgeMat",null);C(this,"tesseractCoreGroup",null);C(this,"tesseractInnerCube",null);C(this,"tesseractInnerMat",null);C(this,"tesseractStardust",null);C(this,"tesseractStardustMat",null);C(this,"tesseractFlareSprite",null);C(this,"tesseractFlareMat",null);C(this,"tesseractOuterHaloSprite",null);C(this,"tesseractOuterHaloMat",null);C(this,"coreGroup",new Nt);C(this,"coreDiamondMesh",null);C(this,"coreDiamondMat",null);C(this,"coreHotSphere",null);C(this,"coreHotMat",null);C(this,"corePlasmaShell",null);C(this,"corePlasmaMat",null);C(this,"coreInnerHaloSprite",null);C(this,"coreInnerHaloMat",null);C(this,"coreOuterHaloSprite",null);C(this,"coreOuterHaloMat",null);C(this,"coreRings",[]);C(this,"coreRingMat",null);C(this,"coreLight",null);C(this,"burstSpawned",!1);C(this,"plasmaWaveSprite",null);C(this,"plasmaWaveMat",null);C(this,"plasmaWaveLife",-1);C(this,"burstShockRing",null);C(this,"burstShockMat",null);C(this,"burstShockLife",-1);C(this,"plasmaMotes",[]);C(this,"theme",null);C(this,"appearance","luminous");C(this,"totalPlates",1);C(this,"coreWakeTarget",0);C(this,"coreWakeCurrent",0);C(this,"idleHintTileId",null);C(this,"victoryTime",-1);C(this,"idleTime",0);C(this,"tmpNormal",new D);C(this,"edgeImpactMesh",null);C(this,"edgeImpactMat",null);C(this,"edgeImpactTime",-1);C(this,"morphPhase","none");C(this,"morphTime",0);C(this,"morphOutDuration",.21);C(this,"morphInDuration",.32);C(this,"onMorphMidpoint",null);this.root.add(this.cubeGroup),this.root.add(this.burstGroup)}get rotationTarget(){return this.cubeGroup}setMaxAnisotropy(e){this.maxAnisotropy=Math.max(1,Math.min(8,Math.floor(e)))}applyTexSharpness(e,t=!0){return t&&(e.colorSpace=Et),e.anisotropy=this.maxAnisotropy,e.needsUpdate=!0,e}createBrushedMetalMaps(){if(typeof document>"u")return null;const e=512,t=document.createElement("canvas");t.width=e,t.height=e;const n=t.getContext("2d"),i=document.createElement("canvas");i.width=e,i.height=e;const r=i.getContext("2d");if(!n||!r)return null;n.fillStyle="#808080",n.fillRect(0,0,e,e),r.fillStyle="#3a3a3a",r.fillRect(0,0,e,e);let a=1337;const o=()=>(a=a*16807%2147483647,(a-1)/2147483646);for(let h=0;h<640;h++){const u=Math.floor(o()*e),d=Math.floor(o()*e*.6),f=60+Math.floor(o()*240),g=(o()-.5)*16,_=Math.max(108,Math.min(148,Math.round(128+g)));n.fillStyle=`rgba(${_}, ${_}, ${_}, 0.45)`,n.fillRect(d,u,f,1);const m=Math.max(42,Math.min(78,Math.round(58-g*.7)));r.fillStyle=`rgba(${m}, ${m}, ${m}, 0.42)`,r.fillRect(d,u,f,1)}r.save(),r.strokeStyle="#1b1b1b",r.lineWidth=24,Cn(r,12,12,488,488,68),r.stroke(),r.restore(),n.save(),n.strokeStyle="#404040",n.lineWidth=7,Cn(n,28,28,456,456,54),n.stroke(),n.strokeStyle="#b4b4b4",n.lineWidth=2.5,Cn(n,33,33,446,446,50),n.stroke(),n.restore(),r.save(),r.strokeStyle="#686868",r.lineWidth=7,Cn(r,28,28,456,456,54),r.stroke(),r.restore(),n.save(),n.strokeStyle="#626262",n.lineWidth=3,n.beginPath(),n.arc(256,256,108,0,Math.PI*2),n.stroke(),n.fillStyle="#4a4a4a";for(const[h,u]of[[56,56],[456,56],[56,456],[456,456]])n.beginPath(),n.arc(h,u,4.5,0,Math.PI*2),n.fill();n.restore();const l=this.applyTexSharpness(new It(t),!1),c=this.applyTexSharpness(new It(i),!1);return{bumpMap:l,roughnessMap:c}}createChevronTexture(){if(typeof document>"u")return null;const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d");if(!t)return null;t.clearRect(0,0,512,512),t.scale(2,2);const n=()=>{t.beginPath(),t.moveTo(54,128),t.lineTo(188,128),t.moveTo(136,74),t.lineTo(196,128),t.lineTo(136,182)};return t.save(),t.lineCap="round",t.lineJoin="round",t.shadowColor="rgba(46, 235, 255, 0.95)",t.shadowBlur=26,t.lineWidth=22,t.strokeStyle="rgba(46, 235, 255, 0.78)",n(),t.stroke(),t.restore(),t.save(),t.lineCap="round",t.lineJoin="round",t.lineWidth=15,t.strokeStyle="#FFFFFF",n(),t.stroke(),t.restore(),this.applyTexSharpness(new It(e),!0)}createPlateRimTexture(){if(typeof document>"u")return null;const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d");if(!t)return null;t.clearRect(0,0,512,512),t.scale(2,2),t.save(),t.shadowColor="rgba(255, 255, 255, 0.85)",t.shadowBlur=14,t.lineWidth=5,t.strokeStyle="rgba(255, 255, 255, 0.76)",Cn(t,10,10,236,236,36),t.stroke(),t.restore(),t.save(),t.lineWidth=2.1,t.strokeStyle="rgba(248, 253, 255, 0.98)",Cn(t,11,11,234,234,35),t.stroke(),t.restore(),t.save(),t.lineCap="round",t.lineWidth=1.6,t.strokeStyle="rgba(235, 250, 255, 0.56)";const n=20,i=21,r=256-i;return t.beginPath(),t.moveTo(i,i+n),t.lineTo(i,i),t.lineTo(i+n,i),t.moveTo(r-n,i),t.lineTo(r,i),t.lineTo(r,i+n),t.moveTo(r,r-n),t.lineTo(r,r),t.lineTo(r-n,r),t.moveTo(i+n,r),t.lineTo(i,r),t.lineTo(i,r-n),t.moveTo(120,18),t.lineTo(136,18),t.moveTo(120,238),t.lineTo(136,238),t.stroke(),t.restore(),this.applyTexSharpness(new It(e),!0)}createTrailTexture(){if(typeof document>"u")return null;const e=document.createElement("canvas");e.width=256,e.height=128;const t=e.getContext("2d");if(!t)return null;const n=t.createLinearGradient(0,0,256,0);n.addColorStop(0,"rgba(46, 235, 255, 0)"),n.addColorStop(.55,"rgba(46, 235, 255, 0.42)"),n.addColorStop(.92,"rgba(180, 248, 255, 0.82)"),n.addColorStop(1,"rgba(255, 255, 255, 0)"),t.fillStyle=n,t.fillRect(0,18,256,92),t.globalCompositeOperation="destination-in";const i=t.createLinearGradient(0,0,0,128);i.addColorStop(0,"rgba(0, 0, 0, 0)"),i.addColorStop(.25,"rgba(0, 0, 0, 1)"),i.addColorStop(.75,"rgba(0, 0, 0, 1)"),i.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=i,t.fillRect(0,0,256,128);const r=new It(e);return r.colorSpace=Et,r}createCoreHaloTexture(){if(typeof document>"u")return null;const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");if(!t)return null;const n=t.createRadialGradient(128,128,2,128,128,126);n.addColorStop(0,"rgba(120, 248, 255, 0.58)"),n.addColorStop(.24,"rgba(42, 224, 255, 0.28)"),n.addColorStop(.58,"rgba(74, 136, 255, 0.08)"),n.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=n,t.fillRect(0,0,256,256);const i=new It(e);return i.colorSpace=Et,i}createCorePlasmaTexture(e){if(typeof document>"u")return null;const t=256,n=document.createElement("canvas");n.width=t,n.height=t;const i=n.getContext("2d");if(!i)return null;const r=new oe(e.corePrimary),a=new oe(e.coreSecondary),o=(f,g)=>`rgba(${Math.round(f.r*255)}, ${Math.round(f.g*255)}, ${Math.round(f.b*255)}, ${g})`,l=i.createLinearGradient(0,0,t,t);l.addColorStop(0,e.coreDeep),l.addColorStop(.5,o(r,.42)),l.addColorStop(1,e.coreDeep),i.fillStyle=l,i.fillRect(0,0,t,t);const c=[[48,56,56,"rgba(3, 12, 24, 0.56)"],[168,92,62,"rgba(4, 16, 32, 0.5)"],[112,198,58,"rgba(4, 14, 28, 0.52)"],[216,210,48,o(a,.24)]];for(const[f,g,_,m]of c)for(const p of[-t,0,t])for(const b of[-t,0,t]){const T=i.createRadialGradient(f+p,g+b,2,f+p,g+b,_);T.addColorStop(0,m),T.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=T,i.beginPath(),i.arc(f+p,g+b,_,0,Math.PI*2),i.fill()}const h=[{freqY:2,amp:24,phase:.2,yBase:48,width:16,col:o(r,.36)},{freqY:1,amp:32,phase:1.4,yBase:128,width:20,col:o(r,.42)},{freqY:2,amp:20,phase:3.1,yBase:206,width:14,col:o(a,.32)},{freqY:3,amp:14,phase:.9,yBase:76,width:5,col:o(r.clone().lerp(ut,.45),.72)},{freqY:2,amp:26,phase:2.3,yBase:168,width:4,col:o(a.clone().lerp(ut,.5),.78)},{freqY:1,amp:18,phase:4.1,yBase:232,width:3.5,col:o(r.clone().lerp(ut,.45),.65)}];i.lineCap="round",i.lineJoin="round";for(const f of h)for(const g of[-t,0,t]){i.save(),i.strokeStyle=f.col,i.lineWidth=f.width,i.shadowColor=o(r,.65),i.shadowBlur=f.width*.9,i.beginPath();for(let _=0;_<=t;_+=8){const m=_/t*Math.PI*2,p=f.yBase+g+Math.sin(m*f.freqY+f.phase)*f.amp+Math.cos(m*2-f.phase)*(f.amp*.35);_===0?i.moveTo(_,p):i.lineTo(_,p)}i.stroke(),i.restore()}const u=[[34,84,20],[142,44,18],[204,148,22],[88,178,16]];for(const[f,g,_]of u)for(const m of[-t,0,t])for(const p of[-t,0,t]){const b=i.createRadialGradient(f+m,g+p,1,f+m,g+p,_);b.addColorStop(0,"rgba(235, 255, 255, 0.85)"),b.addColorStop(.35,o(r,.42)),b.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=b,i.beginPath(),i.arc(f+m,g+p,_,0,Math.PI*2),i.fill()}const d=new It(n);return d.colorSpace=Et,d.wrapS=di,d.wrapT=di,d}createTesseractCrystalTexture(e){if(typeof document>"u")return null;const t=512,n=document.createElement("canvas");n.width=t,n.height=t;const i=n.getContext("2d");if(!i)return null;const r=new oe(e.corePrimary),a=new oe(e.coreSecondary),o=new oe(e.coreDeep),l=(h,u)=>`rgba(${Math.round(h.r*255)}, ${Math.round(h.g*255)}, ${Math.round(h.b*255)}, ${u})`,c=i.createRadialGradient(256,256,30,256,256,360);return c.addColorStop(0,l(o,.34)),c.addColorStop(.68,l(r,.22)),c.addColorStop(1,l(a,.44)),i.fillStyle=c,i.fillRect(0,0,t,t),i.save(),i.strokeStyle=l(r.clone().lerp(ut,.35),.72),i.lineWidth=10,i.shadowColor=l(r,.85),i.shadowBlur=18,i.strokeRect(8,8,t-16,t-16),i.restore(),i.save(),i.strokeStyle=l(r.clone().lerp(ut,.45),.18),i.lineWidth=1.6,i.beginPath(),i.moveTo(0,128),i.lineTo(148,0),i.moveTo(t,152),i.lineTo(352,0),i.moveTo(0,368),i.lineTo(164,t),i.moveTo(t,384),i.lineTo(368,t),i.moveTo(54,464),i.lineTo(464,54),i.stroke(),i.restore(),this.applyTexSharpness(new It(n),!0)}createTesseractPlasmaTexture(e){if(typeof document>"u")return null;const t=512,n=document.createElement("canvas");n.width=t,n.height=t;const i=n.getContext("2d");if(!i)return null;i.clearRect(0,0,t,t);const r=new oe(e.corePrimary),a=new oe(e.coreSecondary),o=r.clone().lerp(ut,.58),l=(f,g)=>`rgba(${Math.round(f.r*255)}, ${Math.round(f.g*255)}, ${Math.round(f.b*255)}, ${g})`,c=[[112,136,172,l(r,.34)],[372,148,168,l(a,.28)],[256,276,200,l(r,.42)],[104,408,160,l(a,.28)],[404,396,170,l(r,.32)],[244,48,132,l(o,.22)]];for(const[f,g,_,m]of c)for(const p of[-t,0,t])for(const b of[-t,0,t]){const T=i.createRadialGradient(f+p,g+b,6,f+p,g+b,_);T.addColorStop(0,m),T.addColorStop(.55,l(r,.1)),T.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=T,i.beginPath(),i.arc(f+p,g+b,_,0,Math.PI*2),i.fill()}let h=4242;const u=()=>(h=h*16807%2147483647,(h-1)/2147483646);i.save(),i.lineCap="round",i.lineJoin="round";for(let f=0;f<16;f++){let g=u()*t,_=u()*t;const m=6+Math.floor(u()*5),p=[[g,_]];let b=u()*Math.PI*2;for(let T=0;T<m;T++){b+=(u()-.5)*1.15;const y=22+u()*28;g+=Math.cos(b)*y,_+=Math.sin(b)*y,p.push([g,_])}for(const T of[-t,0,t])for(const y of[-t,0,t])i.strokeStyle=l(o,.55),i.lineWidth=1.8,i.shadowColor=l(r,.9),i.shadowBlur=10,i.beginPath(),p.forEach(([L,R],w)=>{w===0?i.moveTo(L+T,R+y):i.lineTo(L+T,R+y)}),i.stroke()}i.restore();for(let f=0;f<160;f++){const g=u()*t,_=u()*t,m=.8+u()*2;i.fillStyle=l(ut,.45+u()*.45),i.beginPath(),i.arc(g,_,m,0,Math.PI*2),i.fill()}const d=this.applyTexSharpness(new It(n),!0);return d.wrapS=di,d.wrapT=di,d}createTesseractFlareTexture(e){if(typeof document>"u")return null;const t=512,n=document.createElement("canvas");n.width=t,n.height=t;const i=n.getContext("2d");if(!i)return null;i.clearRect(0,0,t,t);const r=new oe(e.corePrimary),a=new oe(e.coreSecondary),o=(c,h)=>`rgba(${Math.round(c.r*255)}, ${Math.round(c.g*255)}, ${Math.round(c.b*255)}, ${h})`,l=i.createRadialGradient(256,256,2,256,256,246);l.addColorStop(0,"rgba(255, 255, 255, 1.0)"),l.addColorStop(.11,"rgba(230, 252, 255, 0.92)"),l.addColorStop(.26,o(r,.56)),l.addColorStop(.54,o(a,.18)),l.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=l,i.fillRect(0,0,t,t);for(const[c,h]of[[210,12],[14,200]]){i.save(),i.translate(256,256),i.scale(c/200,h/200);const u=i.createRadialGradient(0,0,0,0,0,200);u.addColorStop(0,"rgba(255, 255, 255, 0.72)"),u.addColorStop(.35,o(r,.3)),u.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=u,i.beginPath(),i.arc(0,0,200,0,Math.PI*2),i.fill(),i.restore()}return this.applyTexSharpness(new It(n),!0)}createSparkleDotTexture(){if(typeof document>"u")return null;const e=64,t=document.createElement("canvas");t.width=e,t.height=e;const n=t.getContext("2d");if(!n)return null;const i=n.createRadialGradient(32,32,0,32,32,30);return i.addColorStop(0,"rgba(255, 255, 255, 1)"),i.addColorStop(.28,"rgba(220, 250, 255, 0.78)"),i.addColorStop(.65,"rgba(80, 225, 255, 0.22)"),i.addColorStop(1,"rgba(0, 0, 0, 0)"),n.fillStyle=i,n.fillRect(0,0,e,e),this.applyTexSharpness(new It(t),!0)}createCircuitOverlayTexture(e){if(typeof document>"u")return null;const t=document.createElement("canvas");t.width=512,t.height=512;const n=t.getContext("2d");if(!n)return null;n.clearRect(0,0,512,512),n.scale(2,2);const i=new oe(e),r=`rgba(${Math.round(i.r*255)}, ${Math.round(i.g*255)}, ${Math.round(i.b*255)}, 0.78)`;n.strokeStyle=r,n.fillStyle=r,n.lineWidth=2.2,n.lineCap="round",n.lineJoin="round",n.shadowColor=r,n.shadowBlur=6;const a=[[[[24,62],[24,28],[64,28]],[64,28]],[[[192,28],[228,28],[228,70]],[228,70]],[[[28,186],[28,228],[76,228]],[76,228]],[[[184,228],[228,228],[228,180]],[228,180]],[[[44,48],[74,48],[90,32]],[90,32]],[[[168,208],[206,208],[206,166]],[206,166]]];for(const[o,l]of a)n.beginPath(),o.forEach(([c,h],u)=>{u===0?n.moveTo(c,h):n.lineTo(c,h)}),n.stroke(),n.beginPath(),n.arc(l[0],l[1],3.4,0,Math.PI*2),n.fill();return this.applyTexSharpness(new It(t),!0)}createEnergyKeyTexture(e){if(typeof document>"u")return null;const t=document.createElement("canvas");t.width=512,t.height=512;const n=t.getContext("2d");if(!n)return null;const i=Cl[e];n.clearRect(0,0,512,512),n.scale(2,2),n.save(),n.strokeStyle=i,n.lineWidth=5,n.shadowColor=i,n.shadowBlur=12,Cn(n,14,14,228,228,34),n.stroke(),n.restore();const r=198,a=58;return n.save(),n.fillStyle="rgba(10, 14, 24, 0.88)",n.strokeStyle=i,n.lineWidth=4,n.shadowColor=i,n.shadowBlur=14,n.beginPath(),n.arc(r,a,32,0,Math.PI*2),n.fill(),n.stroke(),n.restore(),n.save(),n.strokeStyle="#FFFFFF",n.lineWidth=4.5,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(r-8,a,9,0,Math.PI*2),n.moveTo(r+1,a),n.lineTo(r+18,a),n.moveTo(r+12,a),n.lineTo(r+12,a+7),n.moveTo(r+18,a),n.lineTo(r+18,a+6),n.stroke(),n.restore(),this.applyTexSharpness(new It(t),!0)}createEnergyLockTexture(e){if(typeof document>"u")return null;const t=document.createElement("canvas");t.width=512,t.height=512;const n=t.getContext("2d");if(!n)return null;const i=Cl[e],r=new oe(i),a=`rgba(${Math.round(r.r*255)}, ${Math.round(r.g*255)}, ${Math.round(r.b*255)}, 0.14)`;n.clearRect(0,0,512,512),n.scale(2,2),n.save(),n.fillStyle=a,Cn(n,16,16,224,224,34),n.fill(),n.strokeStyle=i,n.lineWidth=6,n.shadowColor=i,n.shadowBlur=16,n.stroke(),n.restore(),n.save(),n.strokeStyle=`rgba(${Math.round(r.r*255)}, ${Math.round(r.g*255)}, ${Math.round(r.b*255)}, 0.22)`,n.lineWidth=3,n.beginPath(),n.moveTo(32,32),n.lineTo(74,74),n.moveTo(32,224),n.lineTo(74,182),n.moveTo(224,224),n.lineTo(182,182),n.stroke(),n.restore();const o=198,l=58;return n.save(),n.fillStyle="rgba(12, 16, 26, 0.92)",n.strokeStyle=i,n.lineWidth=4,n.shadowColor=i,n.shadowBlur=14,n.beginPath(),n.arc(o,l,32,0,Math.PI*2),n.fill(),n.stroke(),n.restore(),n.save(),n.strokeStyle="#FFFFFF",n.fillStyle=i,n.lineWidth=4.2,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(o,l-5,8.5,Math.PI,0),n.stroke(),Cn(n,o-12,l-3,24,18,4),n.fill(),n.stroke(),n.restore(),this.applyTexSharpness(new It(t),!0)}buildLevel(e,t,n,i){var I,S;const r=(i==null?void 0:i.animateReveal)??!1,a=i!=null&&i.preserveQuaternion?this.cubeGroup.quaternion.clone():null;i!=null&&i.appearance&&(this.appearance=i.appearance),this.clear(),this.theme=n,this.totalPlates=Math.max(1,e.plates.length),this.idleHintTileId=null,this.victoryTime=-1,this.burstSpawned=!1,this.plasmaWaveLife=-1,this.burstShockLife=-1,this.edgeImpactTime=-1,this.buildSlenderChassisAndOrbitalCore(e.size,n),this.buildFaceBorders(n);const o=e.size,l=this.appearance==="luminous",c=Vn/o,h=c*(l?.89:.92),u=c*(l?.24:.28),d=h*(l?.13:.15),f=u*(l?.44:.28),g=new un(h,h,u,5,d),_=new fn(h*.98,h*.98),m=new fn(h*.62,h*.62),p=new fn(h*1.45,h*.88),b=new fn(h*.94,h*.94);this.disposableGeometries.push(g,_,m,p,b),this.chevronTexture=this.createChevronTexture(),this.plateRimTexture=this.createPlateRimTexture(),this.trailTexture=this.createTrailTexture();const T=l?this.createBrushedMetalMaps():null;T&&(this.metalBumpTexture=T.bumpMap,this.metalRoughnessTexture=T.roughnessMap),n.hasCircuitOverlay&&(this.circuitOverlayTexture=this.createCircuitOverlayTexture(n.corePrimary));const y=new oe(n.corePrimary),L=new oe(n.plateMetalColor),R=new oe(n.coreDeep).multiplyScalar(.35);let w=0;for(const M of e.plates){const P=M.id,V=t.states[P]??"attached";V==="attached"&&this.attachedDefs.set(P,M);const{face:B,row:N,col:O}=vn(P),G=Xn[B],Y=((O+.5)/o-.5)*Vn,H=(.5-(N+.5)/o)*Vn,Q=new D(...G.right),te=new D(...G.up),me=new D(...G.normal),Ue=me.clone().multiplyScalar(Hn).addScaledVector(Q,Y).addScaledVector(te,H),[Xe,$]=Eg(M.dir),se=Q.clone().multiplyScalar(Xe).addScaledVector(te,$).normalize(),ge=new it().makeBasis(Q,te,me),ne=new Nt;ne.quaternion.setFromRotationMatrix(ge);const Me=new oe(n.facePalette[B]),De=l?L.clone():Al.clone().lerp(Me,.08),Ae=l?new gn({color:De,emissive:R.clone(),emissiveIntensity:.04,bumpMap:this.metalBumpTexture,bumpScale:.016,roughnessMap:this.metalRoughnessTexture,roughness:.96,metalness:.84,clearcoat:.28,clearcoatRoughness:.28,envMapIntensity:.68,reflectivity:.9,sheen:.22,sheenColor:y.clone(),sheenRoughness:.34,transparent:!1,opacity:1}):new gn({color:De,emissive:Me.clone().multiplyScalar(.28),emissiveIntensity:n.emissiveIntensityOut,roughness:.09,metalness:.52,clearcoat:1,clearcoatRoughness:.04,reflectivity:1,sheen:.72,sheenColor:Me.clone(),sheenRoughness:.22,transparent:!0,opacity:V==="attached"?.92:0}),Ye=l?new gn({color:y.clone(),emissive:y.clone(),emissiveIntensity:1.15,roughness:.06,metalness:.02,clearcoat:.8,transparent:!0,opacity:V==="attached"?.24:0,blending:ot,depthWrite:!1}):new gn({color:Me.clone(),emissive:Me.clone(),emissiveIntensity:.18,roughness:.05,metalness:.1,clearcoat:1,transparent:!0,opacity:V==="attached"?.14:0,blending:ot,depthWrite:!1}),ze=new lt({map:this.plateRimTexture,color:Me.clone().multiplyScalar(l?1.3:1.18),toneMapped:!1,transparent:!0,opacity:l?.92:.65,blending:ot,depthWrite:!1}),be=new lt({map:this.chevronTexture,color:ut.clone().multiplyScalar(1.16),toneMapped:!1,transparent:!0,opacity:l?1:.98,depthWrite:!1}),A=new lt({map:this.trailTexture,color:y.clone(),transparent:!0,opacity:0,blending:ot,depthWrite:!1});this.disposableMaterials.push(Ae,Ye,ze,be,A);const et=new Te(g,Ae);et.position.z=f,ne.add(et);const Pe=new Te(g,Ye);l?(Pe.position.z=f-u*.22,Pe.scale.set(1.032,1.032,.72)):(Pe.position.z=f,Pe.scale.set(1.022,1.022,1.04)),ne.add(Pe);let Fe=null;if(this.circuitOverlayTexture){Fe=new lt({map:this.circuitOverlayTexture,color:ut.clone().multiplyScalar(1.18),toneMapped:!1,transparent:!0,opacity:l?.85:.45,blending:ot,depthWrite:!1}),this.disposableMaterials.push(Fe);const re=new Te(b,Fe);re.position.z=f+u/2+.005,ne.add(re)}const xe=new Te(_,ze);xe.position.z=f+u/2+.004,ne.add(xe);const $e=new Te(m,be);$e.position.z=f+u/2+.009,$e.rotation.z=Qr(M.dir),ne.add($e);let _e=null,E=null,v=null;if(((I=M.energyLink)==null?void 0:I.role)==="key"){const re=M.energyLink.pairId;let Le=this.keyBadgeTextures.get(re)??null;Le||(Le=this.createEnergyKeyTexture(re),Le&&this.keyBadgeTextures.set(re,Le)),_e=new lt({map:Le,transparent:!0,opacity:.98,depthWrite:!1}),this.disposableMaterials.push(_e);const ee=new Te(b,_e);ee.position.z=f+u/2+.011,ne.add(ee)}else if(((S=M.energyLink)==null?void 0:S.role)==="lock"){const re=M.energyLink.pairId;let Le=this.lockOverlayTextures.get(re)??null;Le||(Le=this.createEnergyLockTexture(re),Le&&this.lockOverlayTextures.set(re,Le)),E=new lt({map:Le,transparent:!0,opacity:.96,depthWrite:!1}),this.disposableMaterials.push(E),v=new Te(b,E),v.position.z=f+u/2+.012,ne.add(v)}const z=new Nt;z.rotation.z=Qr(M.dir);const Z=new Te(p,A);Z.position.set(-h*.78,0,f+.002),z.add(Z),ne.add(z);let J=null;if(M.guardDir){const re=Vn/2-c/2,ee=Hn-re+.022,fe=f+u*.24,Ee=h*.34,we=ee-Ee+.018,de=u*1.3,Ge=new gn({color:"#172032",roughness:.18,metalness:.88,clearcoat:.85,transparent:!0,opacity:1});J=new Va({color:"#D28CFF",emissive:"#D28CFF",emissiveIntensity:1.75,roughness:.14,transparent:!0,opacity:1}),this.disposableMaterials.push(Ge,J);const Oe=new un(we,h*.25,.034,2,.01),Je=new un(.038,h*.27,de,2,.01),U=new un(.02,h*.18,de*.78,2,.006),ae=new un(we*.72,h*.16,.016,2,.005);this.disposableGeometries.push(Oe,Je,U,ae);const q=new Nt;q.rotation.z=Qr(M.guardDir);const j=new Te(Oe,Ge);j.position.set(Ee+we/2-.008,0,fe);const he=new Te(ae,J);he.position.set(Ee+we/2-.004,0,fe+.016);const le=new Te(Je,Ge);le.position.set(ee,0,fe-de/2+.016);const Ne=new Te(U,J);Ne.position.set(ee+.015,0,fe-de/2+.016),q.add(j,he,le,Ne),ne.add(q)}const K=V==="attached";ne.visible=K;const Se=K&&r?Math.min(.24,w++*.018):0,ce=K&&r?.01:1;ne.scale.setScalar(ce),ne.position.copy(Ue),this.cubeGroup.add(ne),this.plates.set(P,{def:M,id:P,face:B,localNormal:G.normal,basePos:Ue,rightVec:Q,upVec:te,normalVec:me,dirVec:se,cellStep:c,baseZOffset:f,group:ne,tileMesh:et,tileMat:Ae,outerGlassMat:Ye,rimMat:ze,arrowMat:be,trailMat:A,circuitMat:Fe,keyBadgeMat:_e,lockOverlayMat:E,lockOverlayMesh:v,bumperMat:J,rimBaseColor:Me,state:V,ejectTime:-1,ejectDuration:.34,ejectVel:new D,ejectSpinAxis:new D,revealTime:K&&r?0:-1,revealDuration:.24,revealDelay:Se,undoTime:-1,undoDuration:.22,blockedTime:-1,highlightTime:-1,unlockTime:-1,energyUnlockTime:-1})}this.refreshCoreTarget(),this.refreshEnergyLockStates(),this.coreWakeCurrent=this.coreWakeTarget,a?this.cubeGroup.quaternion.copy(a):e.id<=2?this.cubeGroup.quaternion.setFromEuler(new an(.24,-.34,.02,"YXZ")):this.cubeGroup.quaternion.setFromEuler(new an(.42,-.58,.06,"YXZ"))}buildSlenderChassisAndOrbitalCore(e,t){const n=this.appearance==="luminous",i=new oe(t.corePrimary),r=new oe(t.coreSecondary),a=new oe(t.coreDeep).lerp(i,.35);if(n){this.coreHaloTexture=this.createCoreHaloTexture(),this.tesseractCrystalTexture=this.createTesseractCrystalTexture(t),this.tesseractPlasmaTexture=this.createTesseractPlasmaTexture(t),this.tesseractFlareTexture=this.createTesseractFlareTexture(t),this.sparkleDotTexture=this.createSparkleDotTexture();const ze=new ft(1.82,1.82,1.82),be=new lt({colorWrite:!1,depthWrite:!1}),A=new ft(1.85,1.85,1.85),et=new lt({color:new oe(t.coreDeep).lerp(new oe("#020B22"),.42),side:wt,transparent:!0,opacity:.92,depthWrite:!1});this.disposableGeometries.push(ze,A),this.disposableMaterials.push(be,et);const Pe=new Te(ze,be);this.cubeGroup.add(Pe),this.occluders.push(Pe);const Fe=new Te(A,et);Fe.renderOrder=0,this.cubeGroup.add(Fe);const xe=new Nt,$e=new Ts(.24,2),_e=new lt({map:this.tesseractPlasmaTexture,color:i.clone().lerp(ut,.72).multiplyScalar(1.45),toneMapped:!1,transparent:!0,opacity:.88,blending:ot,depthWrite:!1}),E=new pr(.52,24,24),v=new lt({map:this.tesseractPlasmaTexture,color:i.clone().lerp(ut,.25),transparent:!0,opacity:.34,blending:ot,depthWrite:!1}),z=new ai({map:this.tesseractFlareTexture,color:i.clone().lerp(ut,.82).multiplyScalar(1.22),toneMapped:!1,transparent:!0,opacity:.92,blending:ot,depthWrite:!1}),Z=new Oi(z);Z.scale.set(1.32,1.32,1);const J=new ai({map:this.coreHaloTexture,color:r.clone().lerp(i,.55),transparent:!0,opacity:.44,blending:ot,depthWrite:!1}),K=new Oi(J);K.scale.set(2.05,2.05,1),this.disposableGeometries.push($e,E),this.disposableMaterials.push(_e,v,z,J);const Se=new Te($e,_e),ce=new Te(E,v);xe.add(K,ce,Se,Z),this.cubeGroup.add(xe);const re=280,Le=new Float32Array(re*3),ee=new Float32Array(re*3);let fe=7919;const Ee=()=>(fe=fe*16807%2147483647,(fe-1)/2147483646),we=new oe;for(let _t=0;_t<re;_t++){const Kt=(Ee()+Ee()-1)*.8,Zt=(Ee()*2-1)*.8,jt=(Ee()+Ee()-1)*.8;Le[_t*3]=Kt,Le[_t*3+1]=Zt,Le[_t*3+2]=jt;const x=Ee();x<.35?we.copy(ut):x<.72?we.copy(i):we.copy(r),ee[_t*3]=we.r,ee[_t*3+1]=we.g,ee[_t*3+2]=we.b}const de=new Vt;de.setAttribute("position",new $t(Le,3)),de.setAttribute("color",new $t(ee,3));const Ge=new dc({map:this.sparkleDotTexture,size:.054,vertexColors:!0,transparent:!0,opacity:.92,blending:ot,depthWrite:!1,toneMapped:!1});this.disposableGeometries.push(de),this.disposableMaterials.push(Ge);const Oe=new _u(de,Ge);this.cubeGroup.add(Oe);const Je=new ft(1.44,1.44,1.44),U=new lt({map:this.tesseractPlasmaTexture,color:i.clone().lerp(ut,.2),transparent:!0,opacity:.34,blending:ot,depthWrite:!1,side:nn}),ae=new fn(1.56,1.56),q=new lt({map:this.tesseractPlasmaTexture,color:r.clone().lerp(i,.55),transparent:!0,opacity:.24,blending:ot,depthWrite:!1,side:nn});this.disposableGeometries.push(Je,ae),this.disposableMaterials.push(U,q);const j=new Te(Je,U),he=new Te(ae,q);he.rotation.y=Math.PI/4;const le=new Te(ae,q);le.rotation.y=-Math.PI/4,this.cubeGroup.add(j,he,le);const Ne=new un(1.88,1.88,1.88,2,.022),ct=new gn({color:a.clone(),map:this.tesseractCrystalTexture,emissive:i.clone().lerp(r,.25),emissiveMap:this.tesseractCrystalTexture,emissiveIntensity:.62,roughness:.22,metalness:.04,clearcoat:.18,clearcoatRoughness:.22,envMapIntensity:.24,transparent:!0,opacity:.42,depthWrite:!1}),gt=new un(1.9,1.9,1.9,2,.024),Ke=new lt({color:i.clone(),transparent:!0,opacity:.12,blending:ot,depthWrite:!1}),Tt=new lt({color:i.clone().lerp(ut,.58).multiplyScalar(1.52),toneMapped:!1,transparent:!0,opacity:.92,blending:ot,depthWrite:!1}),kt=new lt({color:i.clone(),transparent:!0,opacity:.22,blending:ot,depthWrite:!1}),yn=.013,Sn=.028,zt=1.88,At=.938,ss=new ft(zt,yn,yn),rs=new ft(yn,zt,yn),$n=new ft(yn,yn,zt),as=new ft(zt,Sn,Sn),Kn=new ft(Sn,zt,Sn),os=new ft(Sn,Sn,zt);this.disposableGeometries.push(Ne,gt,ss,rs,$n,as,Kn,os),this.disposableMaterials.push(ct,Ke,Tt,kt);const vi=new Te(Ne,ct);vi.renderOrder=2,this.cubeGroup.add(vi);const ls=new Te(gt,Ke);ls.renderOrder=3,this.cubeGroup.add(ls);for(const _t of[-1,1])for(const Kt of[-1,1]){const Zt=new Te(as,kt);Zt.position.set(0,_t*At,Kt*At);const jt=new Te(ss,Tt);jt.position.set(0,_t*At,Kt*At),this.cubeGroup.add(Zt,jt)}for(const _t of[-1,1])for(const Kt of[-1,1]){const Zt=new Te(Kn,kt);Zt.position.set(_t*At,0,Kt*At);const jt=new Te(rs,Tt);jt.position.set(_t*At,0,Kt*At),this.cubeGroup.add(Zt,jt)}for(const _t of[-1,1])for(const Kt of[-1,1]){const Zt=new Te(os,kt);Zt.position.set(_t*At,Kt*At,0);const jt=new Te($n,Tt);jt.position.set(_t*At,Kt*At,0),this.cubeGroup.add(Zt,jt)}const Rs=new Wa(i.clone(),2.1,5.6);this.cubeGroup.add(Rs),this.luminousCubeMesh=vi,this.luminousCubeMat=ct,this.luminousGlowShell=ls,this.luminousGlowMat=Ke,this.luminousEdgeMat=Tt,this.tesseractCoreGroup=xe,this.tesseractInnerCube=j,this.tesseractInnerMat=U,this.tesseractStardust=Oe,this.tesseractStardustMat=Ge,this.tesseractFlareSprite=Z,this.tesseractFlareMat=z,this.tesseractOuterHaloSprite=K,this.tesseractOuterHaloMat=J,this.coreLight=Rs;return}const o=new gn({color:"#192233",emissive:"#1D4D6B",emissiveIntensity:.35,roughness:.14,metalness:.9,clearcoat:1,clearcoatRoughness:.08}),l=new lt({color:"#5B8FB8",transparent:!0,opacity:.24,depthWrite:!1});this.disposableMaterials.push(o,l);const c=.036,h=Hn*2,u=Hn-c/2-.002,d=new un(h,c,c,2,.012),f=new un(c,h,c,2,.012),g=new un(c,c,h,2,.012);this.disposableGeometries.push(d,f,g);for(const ze of[-1,1])for(const be of[-1,1]){const A=new Te(d,o);A.position.set(0,ze*u,be*u),this.cubeGroup.add(A),this.occluders.push(A)}for(const ze of[-1,1])for(const be of[-1,1]){const A=new Te(f,o);A.position.set(ze*u,0,be*u),this.cubeGroup.add(A),this.occluders.push(A)}for(const ze of[-1,1])for(const be of[-1,1]){const A=new Te(g,o);A.position.set(ze*u,be*u,0),this.cubeGroup.add(A),this.occluders.push(A)}const _=.011,m=.012,p=new ft(Vn+.04,_,m),b=new ft(_,Vn+.04,m);this.disposableGeometries.push(p,b);for(const ze of cr){const be=Xn[ze],A=new it().makeBasis(new D(...be.right),new D(...be.up),new D(...be.normal)),et=new Nt;et.quaternion.setFromRotationMatrix(A);const Pe=Hn-.016;et.position.set(be.normal[0]*Pe,be.normal[1]*Pe,be.normal[2]*Pe);for(let Fe=1;Fe<e;Fe++){const xe=(Fe/e-.5)*Vn,$e=new Te(p,l);$e.position.y=xe;const _e=new Te(b,l);_e.position.x=xe,et.add($e,_e)}this.cubeGroup.add(et)}const T=new ft(1.74,1.74,1.74),y=new lt({color:"#060A14",transparent:!0,opacity:.54,side:wt,depthWrite:!1});this.disposableGeometries.push(T),this.disposableMaterials.push(y);const L=new Te(T,y);L.renderOrder=-1,this.cubeGroup.add(L);const R=new ft(1.78,1.78,1.78),w=new lt({colorWrite:!1,depthWrite:!1});this.disposableGeometries.push(R),this.disposableMaterials.push(w);const I=new Te(R,w);this.cubeGroup.add(I),this.occluders.push(I),this.coreGroup=new Nt,this.coreHaloTexture=this.createCoreHaloTexture(),this.corePlasmaTexture=this.createCorePlasmaTexture(t);const S=new Ts(.145,0),M=new gn({color:i.clone().lerp(ut,.65),emissive:i.clone(),emissiveIntensity:1.9,roughness:.06,metalness:.1,clearcoat:1,flatShading:!0,transparent:!0,opacity:.96}),P=new pr(.285,32,32),V=new gn({color:a.clone(),map:this.corePlasmaTexture,emissive:i.clone(),emissiveMap:this.corePlasmaTexture,emissiveIntensity:1.38,roughness:.08,metalness:.14,clearcoat:1,clearcoatRoughness:.04,sheen:.9,sheenColor:r.clone().lerp(ut,.45),sheenRoughness:.18,transparent:!0,opacity:.88}),B=new Ts(.34,1),N=new gn({color:r.clone().lerp(ut,.35),emissive:i.clone(),emissiveIntensity:.42,roughness:.05,metalness:.08,clearcoat:1,flatShading:!0,transparent:!0,opacity:.22,blending:ot,depthWrite:!1}),O=new ai({map:this.coreHaloTexture,color:i.clone().lerp(ut,.25),transparent:!0,opacity:.34,blending:ot,depthWrite:!1}),G=new ai({map:this.coreHaloTexture,color:r.clone(),transparent:!0,opacity:.32,blending:ot,depthWrite:!1}),Y=new lt({color:i.clone().lerp(ut,.2),transparent:!0,opacity:.62,blending:ot,depthWrite:!1}),H=new hi(.42,.009,10,48),Q=new hi(.47,.01,12,48),te=new hi(.52,.011,12,52),me=new hi(.57,.012,12,52);this.disposableGeometries.push(S,P,B,H,Q,te,me),this.disposableMaterials.push(M,V,N,O,G,Y);const Ue=new Te(S,M),Xe=new Te(P,V),$=new Te(B,N),se=new Oi(O);se.scale.set(.9,.9,1);const ge=new Oi(G);ge.scale.set(1.8,1.8,1);const ne=new Te(H,Y);ne.rotation.set(.35,.25,.15);const Me=new Te(Q,Y);Me.rotation.set(-.7,.85,-.35);const De=new Te(te,Y);De.rotation.set(1.12,-.45,.65);const Ae=new Te(me,Y);Ae.rotation.set(.18,-1.05,-.82);const Ye=new Wa(i.clone(),2.2,5.8);this.coreGroup.add(Ue,Xe,$,se,ge,ne,Me,De,Ae,Ye),this.cubeGroup.add(this.coreGroup),this.coreDiamondMesh=Ue,this.coreDiamondMat=M,this.coreHotSphere=Xe,this.coreHotMat=V,this.corePlasmaShell=$,this.corePlasmaMat=N,this.coreInnerHaloSprite=se,this.coreInnerHaloMat=O,this.coreOuterHaloSprite=ge,this.coreOuterHaloMat=G,this.coreRings=[ne,Me,De,Ae],this.coreRingMat=Y,this.coreLight=Ye}buildFaceBorders(e){const t=Vn+.05,n=.016,i=.012,r=new ft(t,n,i),a=new ft(n,t,i);this.disposableGeometries.push(r,a);for(const o of cr){const l=Xn[o],c=new Va({color:e.facePalette[o],emissive:e.facePalette[o],emissiveIntensity:0,transparent:!0,opacity:0,roughness:.16});this.disposableMaterials.push(c);const h=new Nt,u=new it().makeBasis(new D(...l.right),new D(...l.up),new D(...l.normal));h.quaternion.setFromRotationMatrix(u),h.position.set(l.normal[0]*(Hn+.002),l.normal[1]*(Hn+.002),l.normal[2]*(Hn+.002));const d=t/2,f=new Te(r,c);f.position.y=d;const g=new Te(r,c);g.position.y=-d;const _=new Te(a,c);_.position.x=-d;const m=new Te(a,c);m.position.x=d,h.add(f,g,_,m),this.cubeGroup.add(h),this.faceBorders.set(o,{group:h,mat:c,pulseTime:-1,completed:!1})}}refreshCoreTarget(){const e=this.attachedDefs.size;this.coreWakeTarget=1-e/this.totalPlates}refreshEnergyLockStates(){var t,n;const e=new Set;for(const i of this.attachedDefs.values())((t=i.energyLink)==null?void 0:t.role)==="key"&&e.add(i.energyLink.pairId);for(const i of this.plates.values()){if(!i.lockOverlayMat||!i.lockOverlayMesh)continue;if(i.state==="removed"){i.lockOverlayMesh.visible=!1;continue}const r=(n=i.def.energyLink)==null?void 0:n.pairId;r!==void 0&&e.has(r)?(i.energyUnlockTime=-1,i.lockOverlayMesh.visible=!0,i.lockOverlayMesh.scale.setScalar(1),i.lockOverlayMat.opacity=.96):i.energyUnlockTime<0&&(i.lockOverlayMesh.visible=!1,i.lockOverlayMat.opacity=0)}}spawnCoreBurst(){if(this.burstSpawned)return;this.burstSpawned=!0;const e=this.theme?this.theme.corePrimary:"#52F6FF",t=this.theme?this.theme.coreSecondary:"#9D7BFF",n=new ai({map:this.coreHaloTexture,color:e,transparent:!0,opacity:.84,blending:ot,depthWrite:!1});this.disposableMaterials.push(n);const i=new Oi(n);i.scale.setScalar(.95),this.burstGroup.add(i),this.plasmaWaveSprite=i,this.plasmaWaveMat=n,this.plasmaWaveLife=0;const r=new hi(.36,.018,12,64),a=new lt({color:new oe(e).lerp(ut,.55),transparent:!0,opacity:.92,blending:ot,depthWrite:!1});this.disposableGeometries.push(r),this.disposableMaterials.push(a);const o=new Te(r,a);o.rotation.set(.45,-.35,.18),this.burstGroup.add(o),this.burstShockRing=o,this.burstShockMat=a,this.burstShockLife=0;const l=[e,"#FFFFFF",t,e];for(let c=0;c<28;c++){const h=l[c%l.length],u=new ai({map:this.coreHaloTexture,color:h,transparent:!0,opacity:.92,blending:ot,depthWrite:!1});this.disposableMaterials.push(u);const d=new Oi(u),f=new D(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize(),g=new D(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize(),_=.14+Math.random()*.16;d.scale.set(_,_,1),d.position.copy(f).multiplyScalar(.18+Math.random()*.22),this.burstGroup.add(d),this.plasmaMotes.push({sprite:d,mat:u,vel:f.multiplyScalar(1.4+Math.random()*1.5),swirlAxis:g,baseScale:_,life:0,maxLife:.72+Math.random()*.3})}}animatePush(e){const t=this.plates.get(e);if(!t)return;this.attachedDefs.delete(e),t.state="removed",t.revealTime=-1,t.undoTime=-1,t.blockedTime=-1,t.highlightTime=-1,t.ejectTime=0,t.tileMat.transparent||(t.tileMat.transparent=!0,t.tileMat.needsUpdate=!0);const n=4.5+t.cellStep*1.35;t.ejectVel.copy(t.dirVec).multiplyScalar(n).addScaledVector(t.normalVec,.72),t.ejectSpinAxis.copy(t.normalVec).cross(t.dirVec).normalize(),this.refreshCoreTarget(),this.refreshEnergyLockStates()}animateUndo(e){const t=this.plates.get(e);if(!t)return;const n=this.appearance==="luminous";this.attachedDefs.set(e,t.def),t.state="attached",t.ejectTime=-1,t.revealTime=-1,t.undoTime=0,t.energyUnlockTime=-1,t.group.visible=!0,t.group.scale.setScalar(1),t.tileMat.transparent=!n,t.tileMat.opacity=n?1:.92,t.tileMat.needsUpdate=!0,t.outerGlassMat.opacity=n?.28:.14,t.rimMat.opacity=n?.9:.62,t.arrowMat.opacity=n?1:.98,t.trailMat.opacity=0,t.circuitMat&&(t.circuitMat.opacity=n?.82:.45),t.keyBadgeMat&&(t.keyBadgeMat.opacity=.98),t.bumperMat&&(t.bumperMat.opacity=1),this.refreshCoreTarget(),this.refreshEnergyLockStates()}spawnEdgeImpact(e){this.edgeImpactMesh&&(this.cubeGroup.remove(this.edgeImpactMesh),this.edgeImpactMesh=null,this.edgeImpactMat=null);const t=e.normalVec.clone().cross(e.dirVec).normalize(),n=new it().makeBasis(e.dirVec,t,e.normalVec),i=new un(.048,e.cellStep*.88,.048,2,.015),r=new lt({color:"#FF4D94",transparent:!0,opacity:.95,blending:ot,depthWrite:!1});this.disposableGeometries.push(i),this.disposableMaterials.push(r);const a=new Te(i,r);a.quaternion.setFromRotationMatrix(n),a.position.copy(e.basePos).addScaledVector(e.dirVec,e.cellStep*.5+.014).addScaledVector(e.normalVec,e.baseZOffset+e.cellStep*.04),this.cubeGroup.add(a),this.edgeImpactMesh=a,this.edgeImpactMat=r,this.edgeImpactTime=0}animateBlocked(e,t,n,i){const r=this.plates.get(e);r&&(r.blockedTime=0,n&&this.spawnEdgeImpact(r));const a=this.plates.get(t);a&&(a.highlightTime=0)}getTileCameraHint(e){const t=this.plates.get(e);if(!t)return{facingCamera:!0,side:"droite"};const n=t.normalVec.clone().applyQuaternion(this.cubeGroup.quaternion).normalize(),i=n.z>=.25;if(Math.abs(n.x)<.18&&Math.abs(n.y)<.18&&n.z<0)return{facingCamera:i,side:"arriere"};const r=Math.abs(n.x)>=Math.abs(n.y)?n.x>=0?"droite":"gauche":n.y>=0?"haut":"bas";return{facingCamera:i,side:r}}startMorphTransition(e){this.morphPhase="out",this.morphTime=0,this.onMorphMidpoint=e}startRevealScale(){this.morphPhase="in",this.morphTime=0,this.cubeGroup.scale.setScalar(.86)}animateUnlock(e){for(const t of e){const n=this.plates.get(t);n&&(n.unlockTime=0)}}animateEnergyUnlock(e){for(const t of e){const n=this.plates.get(t);n&&n.lockOverlayMesh&&n.lockOverlayMat&&(n.energyUnlockTime=0,n.lockOverlayMesh.visible=!0,n.lockOverlayMat.opacity=1)}}animateFaceComplete(e){const t=this.faceBorders.get(e);t&&(t.completed=!0,t.pulseTime=0)}setIdleHintTile(e){this.idleHintTileId=e}animateVictory(){this.victoryTime=0,this.burstSpawned=!1,this.idleHintTileId=null,this.coreWakeTarget=1}getRaycastTargets(){const e=[];for(const t of this.plates.values())t.state==="attached"&&e.push({mesh:t.tileMesh,tileId:t.id,localNormal:t.localNormal});return e}getRaycastOccluders(){return this.occluders}update(e){const t=Math.min(.05,e);if(this.idleTime+=t,this.morphPhase==="out"){this.morphTime+=t;const a=Math.min(1,this.morphTime/this.morphOutDuration);if(this.cubeGroup.scale.setScalar(He.lerp(1,.86,Pt(a))),this.cubeGroup.rotateY(t*4.4),a>=1){this.morphPhase="none";const o=this.onMorphMidpoint;this.onMorphMidpoint=null,o==null||o()}}else if(this.morphPhase==="in"){this.morphTime+=t;const a=Math.min(1,this.morphTime/this.morphInDuration);this.cubeGroup.scale.setScalar(He.lerp(.86,1,nr(a))),a>=1&&(this.cubeGroup.scale.setScalar(1),this.morphPhase="none")}this.coreWakeCurrent=He.lerp(this.coreWakeCurrent,this.coreWakeTarget,1-Math.exp(-6.5*t));const n=this.victoryTime>=0,i=n&&this.victoryTime<si,r=n?Math.max(0,this.victoryTime-si):0;if(this.corePlasmaTexture){const a=i?4.5:n?1.8:1;this.corePlasmaTexture.offset.x=(this.corePlasmaTexture.offset.x+t*.08*a)%1,this.corePlasmaTexture.offset.y=(this.corePlasmaTexture.offset.y+t*.035*a)%1}if(this.tesseractPlasmaTexture){const a=i?4.5:n?1.8:.85;this.tesseractPlasmaTexture.offset.x=(this.tesseractPlasmaTexture.offset.x+t*.055*a)%1,this.tesseractPlasmaTexture.offset.y=(this.tesseractPlasmaTexture.offset.y+t*.032*a)%1}if(this.tesseractCoreGroup){const a=i?4.8:n?2.2:1;this.tesseractCoreGroup.rotation.y+=t*.35*a,this.tesseractCoreGroup.rotation.x+=t*.18*a}if(this.tesseractStardust){const a=i?3.5:n?2:1;this.tesseractStardust.rotation.y+=t*.14*a}if(this.luminousCubeMat&&this.luminousCubeMesh&&this.luminousGlowMat&&this.luminousGlowShell&&this.luminousEdgeMat){let a=1,o=1,l=1.32,c=2.05;if(i){const h=this.victoryTime/si;a=He.lerp(1,.94,ki(h)),o=He.lerp(1,.96,ki(h)),l=He.lerp(1.38,1.85,h),c=He.lerp(2.15,2.55,h),this.luminousCubeMat.emissiveIntensity=He.lerp(.82,1.65,h),this.luminousGlowMat.opacity=He.lerp(.18,.38,h),this.luminousEdgeMat.opacity=1,this.tesseractFlareMat&&(this.tesseractFlareMat.opacity=1),this.tesseractOuterHaloMat&&(this.tesseractOuterHaloMat.opacity=He.lerp(.54,.8,h)),this.tesseractInnerMat&&(this.tesseractInnerMat.opacity=He.lerp(.42,.72,h)),this.tesseractStardustMat&&(this.tesseractStardustMat.opacity=1),this.coreLight&&(this.coreLight.intensity=He.lerp(3.6,6.4,h))}else if(n){const h=Math.min(1,r/.88),u=h<.25?nr(h/.25):1;a=h<.25?He.lerp(.94,1.06,u):He.lerp(1.06,1,Pt((h-.25)/.75)),o=a*(1+Math.sin(h*Math.PI)*.04),l=He.lerp(1.85,1.35,Pt(h)),c=He.lerp(2.55,2,Pt(h)),this.luminousCubeMat.emissiveIntensity=He.lerp(1.65,.78,Pt(h)),this.luminousGlowMat.opacity=He.lerp(.38,.14,Pt(h)),this.luminousEdgeMat.opacity=He.lerp(1,.85,Pt(h)),this.tesseractFlareMat&&(this.tesseractFlareMat.opacity=He.lerp(1,.82,Pt(h))),this.tesseractOuterHaloMat&&(this.tesseractOuterHaloMat.opacity=He.lerp(.8,.42,Pt(h))),this.tesseractInnerMat&&(this.tesseractInnerMat.opacity=He.lerp(.72,.36,Pt(h))),this.coreLight&&(this.coreLight.intensity=Math.max(2,6.4*(1-h*.65)))}else{const h=Math.sin(this.idleTime*2.8)*.04;l=1.24+this.coreWakeCurrent*.34+h*.6,c=1.9+this.coreWakeCurrent*.45+h*.8,this.luminousCubeMat.emissiveIntensity=.56+this.coreWakeCurrent*.34+h,this.luminousGlowMat.opacity=.1+this.coreWakeCurrent*.12,this.luminousEdgeMat.opacity=.82+this.coreWakeCurrent*.16,this.tesseractFlareMat&&(this.tesseractFlareMat.opacity=.82+this.coreWakeCurrent*.18),this.tesseractOuterHaloMat&&(this.tesseractOuterHaloMat.opacity=.36+this.coreWakeCurrent*.24),this.tesseractInnerMat&&(this.tesseractInnerMat.opacity=.28+this.coreWakeCurrent*.18),this.tesseractStardustMat&&(this.tesseractStardustMat.opacity=.82+this.coreWakeCurrent*.16),this.coreLight&&(this.coreLight.intensity=1.8+this.coreWakeCurrent*2)}this.luminousCubeMesh.scale.setScalar(a),this.luminousGlowShell.scale.setScalar(o),this.tesseractFlareSprite&&this.tesseractFlareSprite.scale.set(l,l,1),this.tesseractOuterHaloSprite&&this.tesseractOuterHaloSprite.scale.set(c,c,1),this.tesseractInnerCube&&this.tesseractInnerCube.scale.setScalar(a)}if(this.coreHotMat&&this.coreDiamondMat&&this.corePlasmaMat&&this.coreInnerHaloMat&&this.coreOuterHaloMat&&this.coreRingMat){let a=.78+this.coreWakeCurrent*1.65,o=.94+this.coreWakeCurrent*.1,l=1,c=.56+this.coreWakeCurrent*.22,h=.9+this.coreWakeCurrent*.22,u=1.8+this.coreWakeCurrent*.42,d=1.8+this.coreWakeCurrent*2.2;const f=[1,1,1,1];if(i){const _=this.victoryTime/si;a=2.8+_*11.2,o=He.lerp(1,.84,ki(_));const m=He.lerp(1,.88,ki(_));f.fill(m),c=.9,h=.92*(1-.16*_),u=2.1+_*.35,d=3.8+_*2.8,this.coreHotMat.emissiveIntensity=He.lerp(1.45,2.75,_),this.coreDiamondMat.emissiveIntensity=He.lerp(2,3.2,_),this.corePlasmaMat.opacity=.24+_*.22}else if(n){const _=Math.min(1,r/.85),m=Pt(_);a=12.5*Math.exp(-2.8*r),c=Math.max(.05,.92*(1-_*.94)),o=He.lerp(.84,1.24,m),l=He.lerp(1,2.65,m);for(let b=0;b<4;b++){const T=Math.min(1,Math.max(0,(r-b*.035)/.78));f[b]=He.lerp(.88,2.75+b*.28,Pt(T))}const p=Math.max(.22,1-r/1);h=1.12+m*.58,u=2.3+m*1.15,this.coreInnerHaloMat.opacity=.52*p,this.coreOuterHaloMat.opacity=.48*p,this.coreHotMat.opacity=Math.max(.58,.92-_*.34),this.coreHotMat.emissiveIntensity=1.65+(1-_)*1.1,this.coreDiamondMat.emissiveIntensity=2.1+(1-_)*1,this.corePlasmaMat.opacity=Math.max(0,.44*(1-Pt(Math.min(1,r/.55)))),d=Math.max(1.6,6.4*(1-_*.72))}else{const _=1+Math.sin(this.idleTime*3.1)*.025;o*=_,this.coreInnerHaloMat.opacity=.3+this.coreWakeCurrent*.14,this.coreOuterHaloMat.opacity=.28+this.coreWakeCurrent*.16,this.coreHotMat.opacity=.88,this.coreHotMat.emissiveIntensity=1.38+this.coreWakeCurrent*.55,this.coreDiamondMat.emissiveIntensity=1.9+this.coreWakeCurrent*.75,this.corePlasmaMat.opacity=.22+this.coreWakeCurrent*.12}this.coreRings[0]&&(this.coreRings[0].rotation.y+=t*a,this.coreRings[0].rotation.x+=t*a*.42,this.coreRings[0].scale.setScalar(f[0])),this.coreRings[1]&&(this.coreRings[1].rotation.z-=t*a*1.15,this.coreRings[1].rotation.x+=t*a*.52,this.coreRings[1].scale.setScalar(f[1])),this.coreRings[2]&&(this.coreRings[2].rotation.x-=t*a*.92,this.coreRings[2].rotation.y-=t*a*.64,this.coreRings[2].scale.setScalar(f[2])),this.coreRings[3]&&(this.coreRings[3].rotation.z+=t*a*.78,this.coreRings[3].rotation.y-=t*a*.96,this.coreRings[3].scale.setScalar(f[3])),this.coreGroup.scale.setScalar(o);const g=i?3.8:1;this.coreDiamondMesh&&(this.coreDiamondMesh.rotation.y+=t*.9*g,this.coreDiamondMesh.rotation.x+=t*.5*g),this.coreHotSphere&&(this.coreHotSphere.rotation.y-=t*.42*g,this.coreHotSphere.rotation.z+=t*.18*g),this.corePlasmaShell&&(this.corePlasmaShell.rotation.y+=t*.34*g,this.corePlasmaShell.rotation.x-=t*.24*g,this.corePlasmaShell.scale.setScalar(l)),this.coreInnerHaloSprite&&this.coreInnerHaloSprite.scale.set(h,h,1),this.coreOuterHaloSprite&&this.coreOuterHaloSprite.scale.set(u,u,1),this.coreRingMat.opacity=c,this.coreLight&&(this.coreLight.intensity=d)}for(const a of this.plates.values()){if(!a.group.visible)continue;if(a.ejectTime>=0){a.ejectTime+=t;const B=Math.min(1,a.ejectTime/a.ejectDuration),N=ki(B)*.95+B*.65;a.group.position.copy(a.basePos).addScaledVector(a.ejectVel,N*.36),a.group.rotateOnWorldAxis(a.ejectSpinAxis,t*4.2);const O=Math.max(0,1-Math.pow(B,1.35));a.group.scale.setScalar(Math.max(.05,1-B*.35)),a.tileMat.opacity=(this.appearance==="luminous"?1:.92)*O,a.outerGlassMat.opacity=(this.appearance==="luminous"?.28:.14)*O,a.rimMat.opacity=.75*O,a.arrowMat.opacity=O,a.trailMat.opacity=Math.sin(Math.min(1,B*1.4)*Math.PI)*.82*(1-B*.6),a.circuitMat&&(a.circuitMat.opacity=.75*O),a.keyBadgeMat&&(a.keyBadgeMat.opacity=O),a.lockOverlayMat&&(a.lockOverlayMat.opacity=0),a.bumperMat&&(a.bumperMat.opacity=O),B>=1&&(a.ejectTime=-1,a.trailMat.opacity=0,a.group.visible=!1);continue}if(a.revealTime>=0){if(a.revealDelay>0){a.revealDelay=Math.max(0,a.revealDelay-t),a.group.scale.setScalar(.01);continue}a.revealTime+=t;const B=Math.min(1,a.revealTime/a.revealDuration);a.group.scale.setScalar(Math.max(.01,nr(B))),B>=1&&(a.group.scale.setScalar(1),a.revealTime=-1)}let o=0;if(a.undoTime>=0){a.undoTime+=t;const B=Math.min(1,a.undoTime/a.undoDuration);o=1-nr(B),B>=1&&(a.undoTime=-1,o=0)}let l=0,c=0;if(a.blockedTime>=0){a.blockedTime+=t;const B=.25;if(a.blockedTime>=B)a.blockedTime=-1;else{const N=a.blockedTime/B,O=N<.35?Math.sin(N/.35*(Math.PI/2)):Math.cos((N-.35)/.65*(Math.PI/2));l=Math.max(0,O)*a.cellStep*.24,c=Math.sin(N*Math.PI)}}let h=0,u=0,d=0;if(a.highlightTime>=0){a.highlightTime+=t;const B=.62;if(a.highlightTime>=B)a.highlightTime=-1;else{const N=a.highlightTime/B,O=Math.pow(Math.abs(Math.sin(N*Math.PI*2)),.8)*(1-N*.25);u=O*.72,d=O*.65,h=O*.08}}let f=0,g=0;if(a.unlockTime>=0){a.unlockTime+=t;const B=.34;if(a.unlockTime>=B)a.unlockTime=-1;else{const N=a.unlockTime/B,O=Math.sin(N*Math.PI);g=O*.65,f=O*.04}}const _=this.idleHintTileId===a.id,m=_?.5+.5*Math.sin(this.idleTime*5.2):0,p=_?a.cellStep*.095*m:0,b=_?.038*m:0,T=l+p+o*a.cellStep*.7,y=h+f+b+o*.14;if(a.group.position.copy(a.basePos).addScaledVector(a.dirVec,T).addScaledVector(a.normalVec,y),a.energyUnlockTime>=0&&a.lockOverlayMesh&&a.lockOverlayMat){a.energyUnlockTime+=t;const B=.42;if(a.energyUnlockTime>=B)a.energyUnlockTime=-1,a.lockOverlayMat.opacity=0,a.lockOverlayMesh.scale.setScalar(1),a.lockOverlayMesh.visible=!1;else{const N=a.energyUnlockTime/B;a.lockOverlayMesh.scale.setScalar(He.lerp(1,1.24,Pt(N))),a.lockOverlayMat.opacity=Math.max(0,1-ki(N))}}const L=this.appearance==="luminous",R=this.tmpNormal.copy(a.normalVec).applyQuaternion(this.cubeGroup.quaternion).z,w=L?1:He.smoothstep(R,-.25,.12),I=this.theme?new oe(this.theme.corePrimary):bg,S=this.theme?new oe(this.theme.plateMetalColor):Sg,M=this.theme?new oe(this.theme.coreDeep).multiplyScalar(.35):Tg,P=L?S.clone():Al.clone().lerp(a.rimBaseColor,.08);if(a.tileMat.color.copy(P),d>0?a.tileMat.color.lerp(I,d*.35):c>0?a.tileMat.color.lerp(Jr,c*.42):m>0&&a.tileMat.color.lerp(yg,m*.28),L?a.tileMat.emissive.copy(M):a.tileMat.emissive.copy(a.rimBaseColor).multiplyScalar(.28),c>0?a.tileMat.emissive.lerp(Jr,c*.75):d>0?a.tileMat.emissive.lerp(I,d*.45):m>0&&a.tileMat.emissive.lerp(I,m*.65),this.theme){const B=Math.sin(this.idleTime*2.4+a.basePos.x*2)*(L?.01:.02),N=L?.06:this.theme.emissiveIntensityOut;a.tileMat.emissiveIntensity=(N+B+u+g+m*.55+c*.75)*He.lerp(.35,1,w)}L?(a.tileMat.opacity=1,a.outerGlassMat.opacity=Math.min(.9,.28+c*.4+d*.35),a.arrowMat.opacity=1):(a.tileMat.opacity=He.lerp(.4,.92,w),a.outerGlassMat.opacity=He.lerp(.04,.14,w),a.arrowMat.opacity=He.lerp(.24,.98,w)),a.rimMat.color.copy(a.rimBaseColor),c>0?a.rimMat.color.lerp(Jr,c*.95):d>0?a.rimMat.color.lerp(ut,d*.85):m>0&&a.rimMat.color.lerp(ut,m*.55);const V=L?Math.min(1,.9+d*.1+m*.1+c*.1):Math.min(1,.62+d*.38+m*.3+c*.35);a.rimMat.opacity=L?V:He.lerp(.2,V,w),a.bumperMat&&(a.bumperMat.emissiveIntensity=(1.75+u*2)*(L?1:He.lerp(.4,1,w)),a.bumperMat.opacity=L?1:He.lerp(.32,1,w))}if(this.edgeImpactMesh&&this.edgeImpactMat&&this.edgeImpactTime>=0){this.edgeImpactTime+=t;const a=.85;if(this.edgeImpactTime>=a)this.cubeGroup.remove(this.edgeImpactMesh),this.edgeImpactMesh=null,this.edgeImpactMat=null,this.edgeImpactTime=-1;else{const o=this.edgeImpactTime/a,l=Math.pow(Math.abs(Math.sin(o*Math.PI*3)),.7)*(1-o*.25);this.edgeImpactMat.opacity=.95*(1-o*.75)*(.45+l*.55),this.edgeImpactMesh.scale.setScalar(1+l*.14)}}for(const a of this.faceBorders.values())if(a.pulseTime>=0){a.pulseTime+=t;const o=.56;if(a.pulseTime<o){const l=a.pulseTime/o,c=Math.sin(l*Math.PI);a.mat.opacity=.24+c*.76,a.mat.emissiveIntensity=.55+c*1.9}else a.pulseTime=-1,a.mat.opacity=a.completed?.24:0,a.mat.emissiveIntensity=a.completed?.55:0}if(this.victoryTime>=0)if(this.victoryTime+=t,this.victoryTime<si){const a=this.victoryTime/si,o=.018*a;this.cubeGroup.position.set(Math.sin(this.victoryTime*110)*o,Math.cos(this.victoryTime*96)*o,0),this.cubeGroup.rotateY(t*(.65+a*2.4))}else{if(!this.burstSpawned){this.spawnCoreBurst();for(const h of this.faceBorders.values())h.completed=!0,h.pulseTime=0}const a=this.victoryTime-si,o=.36;if(a<o){const u=.072*(1-a/o);this.cubeGroup.position.set(Math.sin(a*78)*u,Math.cos(a*66)*u*.85,Math.sin(a*54)*u*.55)}else this.cubeGroup.position.set(0,0,0);if(this.morphPhase==="none")if(a<.42){const u=a/.42;this.cubeGroup.scale.setScalar(1+Math.sin(u*Math.PI)*.09)}else this.cubeGroup.scale.setScalar(1);const c=.65+3.2*Math.exp(-3.4*a);this.cubeGroup.rotateY(t*c)}if(this.plasmaWaveSprite&&this.plasmaWaveMat&&this.plasmaWaveLife>=0){this.plasmaWaveLife+=t;const a=.72;if(this.plasmaWaveLife>=a)this.burstGroup.remove(this.plasmaWaveSprite),this.plasmaWaveSprite=null,this.plasmaWaveMat=null,this.plasmaWaveLife=-1;else{const o=this.plasmaWaveLife/a,l=Pt(o),c=He.lerp(.95,4.6,l);this.plasmaWaveSprite.scale.set(c,c,1),this.plasmaWaveMat.opacity=.84*(1-o)}}if(this.burstShockRing&&this.burstShockMat&&this.burstShockLife>=0){this.burstShockLife+=t;const a=.62;if(this.burstShockLife>=a)this.burstGroup.remove(this.burstShockRing),this.burstShockRing=null,this.burstShockMat=null,this.burstShockLife=-1;else{const o=this.burstShockLife/a,l=Pt(o);this.burstShockRing.scale.setScalar(He.lerp(1,5.2,l)),this.burstShockRing.rotation.z+=t*1.8,this.burstShockMat.opacity=.92*Math.pow(1-o,1.35)}}for(let a=this.plasmaMotes.length-1;a>=0;a--){const o=this.plasmaMotes[a];if(o.life+=t,o.life>=o.maxLife)this.burstGroup.remove(o.sprite),this.plasmaMotes.splice(a,1);else{const l=o.life/o.maxLife,c=o.sprite.position.clone().cross(o.swirlAxis);o.sprite.position.addScaledVector(o.vel,t),o.sprite.position.addScaledVector(c,t*1.45*(1-l)),o.vel.multiplyScalar(Math.pow(.95,t*60));const h=o.baseScale*(1-l*.55);o.sprite.scale.set(h,h,1),o.mat.opacity=.92*Math.sin((1-l)*(Math.PI/2))}}}clear(){var e,t,n,i,r,a,o,l,c,h,u,d;for(this.cubeGroup.position.set(0,0,0),this.cubeGroup.scale.setScalar(1);this.cubeGroup.children.length>0;)this.cubeGroup.remove(this.cubeGroup.children[0]);for(;this.burstGroup.children.length>0;)this.burstGroup.remove(this.burstGroup.children[0]);for(const f of this.disposableGeometries)f.dispose();for(const f of this.disposableMaterials)f.dispose();(e=this.chevronTexture)==null||e.dispose(),(t=this.plateRimTexture)==null||t.dispose(),(n=this.trailTexture)==null||n.dispose(),(i=this.coreHaloTexture)==null||i.dispose(),(r=this.corePlasmaTexture)==null||r.dispose(),(a=this.tesseractCrystalTexture)==null||a.dispose(),(o=this.tesseractPlasmaTexture)==null||o.dispose(),(l=this.tesseractFlareTexture)==null||l.dispose(),(c=this.sparkleDotTexture)==null||c.dispose(),(h=this.circuitOverlayTexture)==null||h.dispose(),(u=this.metalBumpTexture)==null||u.dispose(),(d=this.metalRoughnessTexture)==null||d.dispose();for(const f of this.keyBadgeTextures.values())f.dispose();for(const f of this.lockOverlayTextures.values())f.dispose();this.keyBadgeTextures.clear(),this.lockOverlayTextures.clear(),this.chevronTexture=null,this.plateRimTexture=null,this.trailTexture=null,this.coreHaloTexture=null,this.corePlasmaTexture=null,this.tesseractCrystalTexture=null,this.tesseractPlasmaTexture=null,this.tesseractFlareTexture=null,this.sparkleDotTexture=null,this.circuitOverlayTexture=null,this.metalBumpTexture=null,this.metalRoughnessTexture=null,this.disposableGeometries=[],this.disposableMaterials=[],this.plates.clear(),this.attachedDefs.clear(),this.faceBorders.clear(),this.occluders=[],this.luminousCubeMesh=null,this.luminousCubeMat=null,this.luminousGlowShell=null,this.luminousGlowMat=null,this.luminousEdgeMat=null,this.tesseractCoreGroup=null,this.tesseractInnerCube=null,this.tesseractInnerMat=null,this.tesseractStardust=null,this.tesseractStardustMat=null,this.tesseractFlareSprite=null,this.tesseractFlareMat=null,this.tesseractOuterHaloSprite=null,this.tesseractOuterHaloMat=null,this.coreDiamondMesh=null,this.coreDiamondMat=null,this.coreHotSphere=null,this.coreHotMat=null,this.corePlasmaShell=null,this.corePlasmaMat=null,this.coreInnerHaloSprite=null,this.coreInnerHaloMat=null,this.coreOuterHaloSprite=null,this.coreOuterHaloMat=null,this.coreRings=[],this.coreRingMat=null,this.coreLight=null,this.plasmaWaveSprite=null,this.plasmaWaveMat=null,this.plasmaWaveLife=-1,this.burstShockRing=null,this.burstShockMat=null,this.burstShockLife=-1,this.edgeImpactMesh=null,this.edgeImpactMat=null,this.edgeImpactTime=-1,this.plasmaMotes=[],this.idleHintTileId=null}dispose(){this.clear()}}const yc=10,Ag=300,Cg=.15;function Rg(s,e){return s<=yc&&e<Ag?"tap":"drag"}function Pg(s,e){const t=Math.hypot(s[0],s[1],s[2]),n=Math.hypot(e[0],e[1],e[2]);return t===0||n===0?!1:(s[0]*e[0]+s[1]*e[1]+s[2]*e[2])/(t*n)>Cg}function Lg(s,e){if(s.length===0)return null;const t=s[0],n=e.find(i=>i.mesh===t.object);return n?{target:n,hitIndex:0}:null}class Ig{constructor(e){C(this,"element");C(this,"camera");C(this,"target");C(this,"getTargets");C(this,"getOccluders");C(this,"onTileTap");C(this,"onFirstGesture");C(this,"onDragStart");C(this,"raycaster",new wu);C(this,"ndc",new Ce);C(this,"axisY",new D(0,1,0));C(this,"axisX",new D(1,0,0));C(this,"deltaQuat",new gi);C(this,"tmpWorldQuat",new gi);C(this,"tmpNormal",new D);C(this,"tmpCamDir",new D);C(this,"activePointerId",null);C(this,"startX",0);C(this,"startY",0);C(this,"lastX",0);C(this,"lastY",0);C(this,"lastMoveTime",0);C(this,"startTime",0);C(this,"maxDriftPx",0);C(this,"cumulativeMovePx",0);C(this,"isDragging",!1);C(this,"velX",0);C(this,"velY",0);C(this,"gestureUnlocked",!1);C(this,"baseSensitivity",.0068);C(this,"rotateSensitivity",.0068);C(this,"handlePointerDown",e=>{var t,n,i;if(!(e.pointerType==="mouse"&&e.button!==0)&&(this.gestureUnlocked||(this.gestureUnlocked=!0,(t=this.onFirstGesture)==null||t.call(this)),this.activePointerId===null)){this.activePointerId=e.pointerId;try{(i=(n=this.element).setPointerCapture)==null||i.call(n,e.pointerId)}catch{}this.startX=e.clientX,this.startY=e.clientY,this.lastX=e.clientX,this.lastY=e.clientY,this.startTime=performance.now(),this.lastMoveTime=this.startTime,this.maxDriftPx=0,this.cumulativeMovePx=0,this.isDragging=!1,this.velX=0,this.velY=0}});C(this,"handlePointerMove",e=>{var l;if(this.activePointerId!==e.pointerId)return;if(e.pointerType==="mouse"&&e.buttons===0){this.resetPointerState(e.pointerId);return}const t=performance.now(),n=Math.max(.004,Math.min(.05,(t-this.lastMoveTime)/1e3));this.lastMoveTime=t;const i=e.clientX-this.lastX,r=e.clientY-this.lastY;this.lastX=e.clientX,this.lastY=e.clientY;const a=Math.hypot(i,r);this.cumulativeMovePx+=a;const o=Math.hypot(e.clientX-this.startX,e.clientY-this.startY);if(this.maxDriftPx=Math.max(this.maxDriftPx,o,this.cumulativeMovePx),!this.isDragging&&this.maxDriftPx>yc&&(this.isDragging=!0,(l=this.onDragStart)==null||l.call(this)),this.isDragging&&a>0){this.applyScreenRotation(i,r);const c=Math.max(-14,Math.min(14,i*this.rotateSensitivity/n)),h=Math.max(-14,Math.min(14,r*this.rotateSensitivity/n));this.velX=this.velX*.45+c*.55,this.velY=this.velY*.45+h*.55}});C(this,"handlePointerUp",e=>{if(this.activePointerId!==e.pointerId)return;const t=performance.now(),n=t-this.startTime,i=t-this.lastMoveTime,r=Rg(this.maxDriftPx,n);this.resetPointerState(e.pointerId),r==="tap"?(this.velX=0,this.velY=0,this.tryRaycastTap(e.clientX,e.clientY)):i>65&&(this.velX=0,this.velY=0)});C(this,"handlePointerCancel",e=>{this.activePointerId===e.pointerId&&this.resetPointerState(e.pointerId)});C(this,"handleWindowBlur",()=>{this.resetPointerState(this.activePointerId??void 0)});this.element=e.element,this.camera=e.camera,this.target=e.target,this.getTargets=e.getTargets,this.getOccluders=e.getOccluders,this.onTileTap=e.onTileTap,this.onFirstGesture=e.onFirstGesture,this.onDragStart=e.onDragStart,this.element.addEventListener("pointerdown",this.handlePointerDown),window.addEventListener("pointermove",this.handlePointerMove),window.addEventListener("pointerup",this.handlePointerUp),window.addEventListener("pointercancel",this.handlePointerCancel),window.addEventListener("blur",this.handleWindowBlur)}setSensitivityMultiplier(e){const t=Math.max(.5,Math.min(2,e));this.rotateSensitivity=this.baseSensitivity*t}resetPointerState(e){var t,n;if(e!==void 0)try{(n=(t=this.element).releasePointerCapture)==null||n.call(t,e)}catch{}this.activePointerId=null,this.isDragging=!1}applyScreenRotation(e,t){const n=e*this.rotateSensitivity,i=t*this.rotateSensitivity;Math.abs(n)>1e-6&&(this.deltaQuat.setFromAxisAngle(this.axisY,n),this.target.quaternion.premultiply(this.deltaQuat)),Math.abs(i)>1e-6&&(this.deltaQuat.setFromAxisAngle(this.axisX,i),this.target.quaternion.premultiply(this.deltaQuat)),this.target.quaternion.normalize()}tryRaycastTap(e,t){var d;const n=this.element.getBoundingClientRect();if(n.width===0||n.height===0)return;this.ndc.x=(e-n.left)/n.width*2-1,this.ndc.y=-((t-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.ndc,this.camera);const i=this.getTargets();if(i.length===0)return;const r=i.map(f=>f.mesh),a=((d=this.getOccluders)==null?void 0:d.call(this))??[];for(const f of a)r.push(f);const o=this.raycaster.intersectObjects(r,!1),l=Lg(o,i);if(!l)return;const c=o[l.hitIndex],h=l.target;this.target.getWorldQuaternion(this.tmpWorldQuat),this.tmpNormal.set(h.localNormal[0],h.localNormal[1],h.localNormal[2]).applyQuaternion(this.tmpWorldQuat).normalize(),this.tmpCamDir.copy(this.camera.position).sub(c.point).normalize(),Pg([this.tmpNormal.x,this.tmpNormal.y,this.tmpNormal.z],[this.tmpCamDir.x,this.tmpCamDir.y,this.tmpCamDir.z])&&this.onTileTap(h.tileId)}update(e){if(this.activePointerId!==null)return;if(Math.abs(this.velX)<.01&&Math.abs(this.velY)<.01){this.velX=0,this.velY=0;return}const t=Math.min(.05,e);Math.abs(this.velX)>1e-4&&(this.deltaQuat.setFromAxisAngle(this.axisY,this.velX*t),this.target.quaternion.premultiply(this.deltaQuat)),Math.abs(this.velY)>1e-4&&(this.deltaQuat.setFromAxisAngle(this.axisX,this.velY*t),this.target.quaternion.premultiply(this.deltaQuat)),this.target.quaternion.normalize();const n=Math.exp(-10.5*t);this.velX*=n,this.velY*=n}dispose(){this.element.removeEventListener("pointerdown",this.handlePointerDown),window.removeEventListener("pointermove",this.handlePointerMove),window.removeEventListener("pointerup",this.handlePointerUp),window.removeEventListener("pointercancel",this.handlePointerCancel),window.removeEventListener("blur",this.handleWindowBlur)}}class Dg{constructor(e,t="luminous"){C(this,"scene",new Wo);C(this,"camera",new Yt(36,1,.1,50));C(this,"renderer");C(this,"cubeMesh",new wg);C(this,"envRT");C(this,"rimLight");C(this,"fillLight");C(this,"backdropTex",null);C(this,"composer",null);C(this,"bloomPass",null);C(this,"renderTarget",null);C(this,"floorAuraMesh",null);C(this,"floorAuraTex",null);C(this,"input",null);C(this,"container",null);C(this,"theme");C(this,"appearance");C(this,"currentLevel",null);C(this,"onTileTapCb",()=>{});C(this,"onFirstGestureCb");C(this,"rafId",0);C(this,"lastTime",0);C(this,"elapsedSec",0);C(this,"baseCameraDist",6.6);C(this,"rotationSensitivityMult",1);C(this,"shakeTime",-1);C(this,"shakeDelay",0);C(this,"handleResize",()=>{var u,d,f;if(!this.container)return;const e=Math.max(1,this.container.clientWidth),t=Math.max(1,this.container.clientHeight),n=e/t;this.camera.aspect=n,this.camera.updateProjectionMatrix();const i=Math.min(window.devicePixelRatio||1,2);this.renderer.setPixelRatio(i),this.renderer.setSize(e,t,!1),(u=this.composer)==null||u.setPixelRatio(i),(d=this.composer)==null||d.setSize(e,t),(f=this.bloomPass)==null||f.setSize(e,t);const r=He.degToRad(this.camera.fov),a=Math.tan(r/2),o=2.08,l=o/a,c=o/(a*Math.max(.35,n)),h=Math.max(6.4,Math.min(16.5,Math.max(l,c)));this.baseCameraDist=h,this.camera.position.set(0,0,h),this.camera.lookAt(0,0,0)});C(this,"loop",e=>{var n;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.05,(e-this.lastTime)/1e3);if(this.lastTime=e,this.elapsedSec+=t,this.cubeMesh.root.position.y=Math.sin(this.elapsedSec*1.4)*.032,this.shakeTime>=0)if(this.shakeDelay>0)this.shakeDelay=Math.max(0,this.shakeDelay-t);else{this.shakeTime+=t;const i=.38;if(this.shakeTime>=i)this.shakeTime=-1,this.camera.position.set(0,0,this.baseCameraDist);else{const a=.11*(1-this.shakeTime/i);this.camera.position.set(Math.sin(this.shakeTime*70)*a,Math.cos(this.shakeTime*56)*a*.8,this.baseCameraDist)}}(n=this.input)==null||n.update(t),this.cubeMesh.update(t),this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)});this.theme=e,this.appearance=t,this.renderer=new hg({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.toneMapping=Ja,this.renderer.toneMappingExposure=1.04,this.cubeMesh.setMaxAnisotropy(this.renderer.capabilities.getMaxAnisotropy());const n=new qa(this.renderer),{envScene:i,disposeEnvScene:r}=this.createDarkStudioEnvScene();this.envRT=n.fromScene(i,.06),this.scene.environment=this.envRT.texture,this.scene.environmentIntensity=.44,r(),n.dispose(),this.setupStudioBackdrop(),this.setupLights(),this.setupFloorAura(),this.scene.add(this.cubeMesh.root)}createDarkStudioEnvScene(){const e=new Wo,t=[],n=[],i=new ft(14,14,14),r=new lt({color:"#060A13",side:wt});t.push(i),n.push(r),e.add(new Te(i,r));const a=new fn(1.15,7.5);t.push(a);const o=[{pos:[-5.8,.4,2.2],rotY:Math.PI/2.2,color:"#6FE6FF"},{pos:[5.8,.8,2.8],rotY:-Math.PI/2.2,color:"#94B4E8"},{pos:[0,-2.4,-5.8],rotY:0,color:"#4AD6FF"}];for(const l of o){const c=new lt({color:l.color,side:nn});n.push(c);const h=new Te(a,c);h.position.set(...l.pos),h.rotation.y=l.rotY,e.add(h)}return{envScene:e,disposeEnvScene:()=>{for(const l of t)l.dispose();for(const l of n)l.dispose()}}}setupStudioBackdrop(){var o;if(typeof document>"u")return;(o=this.backdropTex)==null||o.dispose(),this.backdropTex=null;const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d");if(!t)return;const n=new oe("#151F36").lerp(new oe(this.theme.coreDeep),.12),i=l=>`rgb(${Math.round(l.r*255)}, ${Math.round(l.g*255)}, ${Math.round(l.b*255)})`,r=t.createRadialGradient(256,215,20,256,256,360);r.addColorStop(0,i(n)),r.addColorStop(.54,"#0A0E19"),r.addColorStop(1,"#05070D"),t.fillStyle=r,t.fillRect(0,0,512,512);const a=new It(e);a.colorSpace=Et,this.backdropTex=a,this.scene.background=a}setupLights(){const e=new yu("#B8D6F8","#080D1A",.62);this.scene.add(e);const t=new Jo("#DCEBFF",.92);t.position.set(5.6,3.2,6.8),this.scene.add(t),this.rimLight=new Jo("#38F2FF",1.35),this.rimLight.position.set(-5.5,-2.2,-4.2),this.scene.add(this.rimLight),this.fillLight=new Wa("#9E6BFF",.95,18),this.fillLight.position.set(3.2,-3.4,2.4),this.scene.add(this.fillLight),this.syncThemeLights()}syncThemeLights(){!this.rimLight||!this.fillLight||(this.rimLight.color.set(this.theme.corePrimary),this.fillLight.color.set(this.theme.coreSecondary))}setupPostProcessing(e,t){var n,i,r;(n=this.composer)==null||n.dispose(),(i=this.bloomPass)==null||i.dispose(),(r=this.renderTarget)==null||r.dispose(),this.composer=null,this.bloomPass=null,this.renderTarget=null;try{const a=this.renderer.getPixelRatio(),o=new rn(Math.max(1,Math.floor(e*a)),Math.max(1,Math.floor(t*a)),{type:xn,samples:this.renderer.capabilities.isWebGL2?4:0}),l=new gg(this.renderer,o);l.setPixelRatio(a),l.setSize(e,t);const c=new _g(this.scene,this.camera),h=new Qi(new Ce(e,t),.42,.46,.84),u=new xg;l.addPass(c),l.addPass(h),l.addPass(u),this.renderTarget=o,this.bloomPass=h,this.composer=l}catch{this.composer=null,this.bloomPass=null,this.renderTarget=null}}setupFloorAura(){var u;if(typeof document>"u")return;this.floorAuraMesh&&(this.scene.remove(this.floorAuraMesh),this.floorAuraMesh.geometry.dispose(),this.floorAuraMesh.material.dispose(),this.floorAuraMesh=null),(u=this.floorAuraTex)==null||u.dispose(),this.floorAuraTex=null;const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");if(!t)return;const n=new oe(this.theme.corePrimary),i=new oe(this.theme.coreSecondary),r=(d,f)=>`rgba(${Math.round(d.r*255)}, ${Math.round(d.g*255)}, ${Math.round(d.b*255)}, ${f})`,a=t.createRadialGradient(128,128,6,128,128,124);a.addColorStop(0,r(n,.4)),a.addColorStop(.38,r(n,.16)),a.addColorStop(.66,r(i,.12)),a.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=a,t.fillRect(0,0,256,256);const o=new It(e),l=new fn(3.8,3.8),c=new lt({map:o,transparent:!0,depthWrite:!1,blending:ot}),h=new Te(l,c);h.rotation.x=-Math.PI/2,h.position.set(0,-1.78,0),this.scene.add(h),this.floorAuraTex=o,this.floorAuraMesh=h}mount(e,t){this.container=e,this.onFirstGestureCb=t,this.renderer.domElement.style.display="block",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",e.appendChild(this.renderer.domElement),this.input=new Ig({element:this.renderer.domElement,camera:this.camera,target:this.cubeMesh.rotationTarget,getTargets:()=>this.cubeMesh.getRaycastTargets(),getOccluders:()=>this.cubeMesh.getRaycastOccluders(),onTileTap:r=>this.onTileTapCb(r),onFirstGesture:()=>{var r;return(r=this.onFirstGestureCb)==null?void 0:r.call(this)}}),this.input.setSensitivityMultiplier(this.rotationSensitivityMult);const n=Math.max(1,e.clientWidth),i=Math.max(1,e.clientHeight);this.setupPostProcessing(n,i),this.handleResize(),window.addEventListener("resize",this.handleResize),this.lastTime=performance.now(),this.loop(this.lastTime)}setOnTileTap(e){this.onTileTapCb=e}setIdleHintTile(e){this.cubeMesh.setIdleHintTile(e)}setTheme(e,t){this.theme=e,this.setupStudioBackdrop(),this.syncThemeLights(),this.setupFloorAura(),this.currentLevel&&t&&this.cubeMesh.buildLevel(this.currentLevel,t,e,{appearance:this.appearance,preserveQuaternion:!0})}setRotationSensitivity(e){var t;this.rotationSensitivityMult=e,(t=this.input)==null||t.setSensitivityMultiplier(e)}setAppearance(e,t){this.appearance=e,this.currentLevel&&t&&this.cubeMesh.buildLevel(this.currentLevel,t,this.theme,{animateReveal:!1,appearance:e,preserveQuaternion:!0})}getTileCameraHint(e){return this.cubeMesh.getTileCameraHint(e)}loadLevel(e,t,n=!1){this.currentLevel=e,this.shakeTime=-1,this.shakeDelay=0,this.cubeMesh.buildLevel(e,t,this.theme,{animateReveal:n,appearance:this.appearance}),n&&this.cubeMesh.startRevealScale()}transitionToLevel(e,t,n){this.shakeTime=-1,this.shakeDelay=0,this.cubeMesh.startMorphTransition(()=>{this.loadLevel(e,t,!0),n==null||n()})}applyPush(e){e.status==="pushed"?(this.cubeMesh.animatePush(e.tileId),e.unlockedLockIds.length>0&&this.cubeMesh.animateEnergyUnlock(e.unlockedLockIds),e.newlyFreed.length>0&&this.cubeMesh.animateUnlock(e.newlyFreed),e.faceCompleted&&this.cubeMesh.animateFaceComplete(e.faceCompleted),e.levelCompleted&&(this.shakeDelay=.36,this.shakeTime=0,this.cubeMesh.animateVictory())):e.status==="blocked"&&this.cubeMesh.animateBlocked(e.tileId,e.blockerId,e.crossEdge,this.camera.position)}applyUndo(e){this.cubeMesh.animateUndo(e)}dispose(){var e,t,n,i,r,a;cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),(e=this.input)==null||e.dispose(),this.cubeMesh.dispose(),(t=this.composer)==null||t.dispose(),(n=this.bloomPass)==null||n.dispose(),(i=this.renderTarget)==null||i.dispose(),(r=this.backdropTex)==null||r.dispose(),this.envRT.dispose(),this.floorAuraMesh&&(this.floorAuraMesh.geometry.dispose(),this.floorAuraMesh.material.dispose()),(a=this.floorAuraTex)==null||a.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}}const Rl=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51],Ug={click:"./sfx/plate-click.mp3",whoosh:"./sfx/plate-whoosh.mp3",blocked:"./sfx/plate-blocked.mp3"};function Fg(){if(typeof window>"u")return null;const s=window.AudioContext??window.webkitAudioContext;if(!s)return null;try{return new s}catch{return null}}function Ng(s){try{const e=s.getChannelData(0),t=4;for(let n=0;n<e.length;n+=t)if(Math.abs(e[n])>=.015)return Math.max(0,n/s.sampleRate-.004)}catch{}return 0}class Og{constructor(e=Fg){C(this,"ctx",null);C(this,"masterGain",null);C(this,"masterDest",null);C(this,"muted",!1);C(this,"samplesStarted",!1);C(this,"samples",new Map);C(this,"factory");this.factory=e}ensureContext(){if(!this.ctx&&(this.ctx=this.factory(),this.ctx)){let e=this.ctx.destination;if(typeof this.ctx.createDynamicsCompressor=="function")try{const t=this.ctx.createDynamicsCompressor();t.threshold.value=-16,t.knee.value=20,t.ratio.value=5,t.attack.value=.004,t.release.value=.16,t.connect(this.ctx.destination),e=t}catch{e=this.ctx.destination}try{const t=this.ctx.createGain();t.gain&&typeof t.gain.value=="number"?t.gain.value=this.muted?0:1:t.gain&&typeof t.gain.setValueAtTime=="function"&&t.gain.setValueAtTime(this.muted?0:1,this.ctx.currentTime),t.connect(e),this.masterGain=t,this.masterDest=t}catch{this.masterDest=e}}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx&&!this.samplesStarted&&this.preloadSamples(this.ctx),this.ctx}preloadSamples(e){this.samplesStarted=!0,!(typeof window>"u"||typeof fetch!="function"||typeof e.decodeAudioData!="function")&&Object.entries(Ug).forEach(([t,n])=>{const i=new URL(n,window.location.href).href;fetch(i).then(r=>r.ok?r.arrayBuffer():Promise.reject(new Error("HTTP"))).then(r=>e.decodeAudioData(r)).then(r=>{this.samples.set(t,{buffer:r,onsetSec:Ng(r)})}).catch(()=>{})})}unlock(){this.ensureContext()}setMuted(e){var t;if(this.muted=e,(t=this.masterGain)!=null&&t.gain){const n=e?0:1;if(typeof this.masterGain.gain.setValueAtTime=="function"&&this.ctx&&this.masterGain.gain.setValueAtTime(n,this.ctx.currentTime),"value"in this.masterGain.gain)try{this.masterGain.gain.value=n}catch{}}}isMuted(){return this.muted}playSample(e,t){if(this.muted)return!1;const n=this.ensureContext(),i=this.samples.get(e);if(!n||!this.masterDest||!i||typeof n.createBufferSource!="function")return!1;const r=i.onsetSec+(t.offsetSec??0),a=Math.max(.02,i.buffer.duration-r),o=Math.min(a,t.durationSec??a),l=t.playbackRate??1,c=n.currentTime+(t.delaySec??0),h=n.createBufferSource();h.buffer=i.buffer,h.playbackRate&&typeof h.playbackRate.setValueAtTime=="function"&&h.playbackRate.setValueAtTime(l,c);const u=n.createGain(),d=c+o/Math.max(.25,l),f=Math.max(c+.015,d-Math.min(.06,o*.35));u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(Math.max(.001,t.gain),c+.005),u.gain.setValueAtTime(Math.max(.001,t.gain),f),u.gain.exponentialRampToValueAtTime(1e-4,d);let g=h;if(typeof n.createBiquadFilter=="function"){if(t.highpassHz){const _=n.createBiquadFilter();_.type="highpass",_.frequency.setValueAtTime(t.highpassHz,c),g.connect(_),g=_}if(t.lowpassHz){const _=n.createBiquadFilter();_.type="lowpass",_.frequency.setValueAtTime(t.lowpassHz,c),g.connect(_),g=_}}return g.connect(u),u.connect(this.masterDest),h.start(c,r,o+.02),!0}playTone(e,t,n,i,r="sine",a=0,o=.008){if(this.muted)return;const l=this.ensureContext();if(!l||!this.masterDest)return;const c=l.currentTime+a,h=l.createOscillator(),u=l.createGain();h.type=r,h.frequency.setValueAtTime(e,c),h.frequency.exponentialRampToValueAtTime(Math.max(20,t),c+n),u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(i,c+Math.max(.003,o)),u.gain.exponentialRampToValueAtTime(1e-4,c+n),h.connect(u),u.connect(this.masterDest),h.start(c),h.stop(c+n+.015)}playFilteredVoice(e){if(this.muted)return;const t=this.ensureContext();if(!t||!this.masterDest)return;if(typeof t.createBiquadFilter!="function"){this.playTone(e.freqStart,e.freqEnd,e.durationSec,e.gainPeak,e.type??"sine",e.delaySec??0,e.attackSec??.012);return}const n=t.currentTime+(e.delaySec??0),i=t.createOscillator(),r=t.createBiquadFilter(),a=t.createGain();i.type=e.type??"triangle",i.frequency.setValueAtTime(e.freqStart,n),i.frequency.exponentialRampToValueAtTime(Math.max(20,e.freqEnd),n+e.durationSec),r.type="lowpass",r.Q.value=1.2,r.frequency.setValueAtTime(e.filterFreqStart??3400,n),r.frequency.exponentialRampToValueAtTime(Math.max(120,e.filterFreqEnd??1200),n+e.durationSec),a.gain.setValueAtTime(1e-4,n),a.gain.exponentialRampToValueAtTime(e.gainPeak,n+Math.max(.004,e.attackSec??.012)),a.gain.exponentialRampToValueAtTime(1e-4,n+e.durationSec),i.connect(r),r.connect(a),a.connect(this.masterDest),i.start(n),i.stop(n+e.durationSec+.02)}playFilteredNoise(e,t,n,i,r,a=0,o=.02){if(this.muted)return;const l=this.ensureContext();if(!l||!this.masterDest||typeof l.createBuffer!="function"||typeof l.createBufferSource!="function"||typeof l.createBiquadFilter!="function")return;const c=l.sampleRate||44100,h=Math.max(128,Math.floor(c*(e+.04))),u=l.createBuffer(1,h,c),d=u.getChannelData(0);for(let p=0;p<h;p++)d[p]=Math.random()*2-1;const f=l.currentTime+a,g=l.createBufferSource();g.buffer=u;const _=l.createBiquadFilter();_.type=n,_.Q.value=n==="bandpass"?2.2:.9,_.frequency.setValueAtTime(i,f),_.frequency.exponentialRampToValueAtTime(Math.max(60,r),f+e);const m=l.createGain();m.gain.setValueAtTime(1e-4,f),m.gain.exponentialRampToValueAtTime(t,f+Math.max(.005,o)),m.gain.exponentialRampToValueAtTime(1e-4,f+e),g.connect(_),_.connect(m),m.connect(this.masterDest),g.start(f),g.stop(f+e+.02)}playClick(e=0){const t=Math.max(0,Math.min(Rl.length-1,e)),n=Rl[t],i=Math.min(1.36,1+t*.045),r=this.playSample("click",{gain:.25,playbackRate:i,durationSec:.11,highpassHz:180,lowpassHz:6200});this.playSample("whoosh",{gain:.13,playbackRate:1.12,delaySec:.01,durationSec:.16,highpassHz:650,lowpassHz:4200})||this.playFilteredNoise(.065,.032,"bandpass",900,2600,0,.01),r?this.playTone(n,n*1.005,.11,.048,"sine",.006,.006):(this.playFilteredVoice({freqStart:n*.72,freqEnd:n*1.06,durationSec:.072,gainPeak:.075,type:"triangle",attackSec:.005,filterFreqStart:3e3,filterFreqEnd:1500}),this.playTone(n,n*1.008,.14,.095,"sine",.008,.006))}playBlocked(){this.playSample("blocked",{gain:.28,playbackRate:.88,durationSec:.13,lowpassHz:1950,highpassHz:90})?this.playTone(155,72,.068,.08,"triangle",0,.004):(this.playTone(168,76,.075,.145,"triangle",0,.005),this.playTone(108,56,.088,.105,"sine",.028,.006))}playKeyUnlock(){this.playTone(783.99,783.99,.18,.085,"sine",0,.008),this.playTone(1174.66,1179,.28,.09,"sine",.065,.01),this.playTone(1567.98,1567.98,.22,.04,"sine",.085,.012)}playFaceComplete(){this.playTone(659.25,659.25,.28,.08,"sine",0,.012),this.playTone(987.77,987.77,.36,.08,"sine",.065,.014)}playVictory(){this.playFilteredNoise(.34,.048,"bandpass",220,1650,0,.08),this.playTone(130.81,261.63,.35,.095,"sine",0,.05),this.playTone(196,392,.34,.042,"sine",.02,.06),this.playTone(118,46,.38,.18,"sine",.36,.012),this.playSample("whoosh",{gain:.22,playbackRate:.74,delaySec:.35,durationSec:.38,lowpassHz:2600})||this.playFilteredNoise(.3,.072,"lowpass",780,180,.36,.012),this.playSample("click",{gain:.18,playbackRate:1.24,delaySec:.36,durationSec:.14,highpassHz:400}),[523.25,783.99,1174.66,1318.51,1975.53].forEach((n,i)=>{const r=.37+i*.028,a=.065-i*.007;this.playFilteredVoice({freqStart:n*.998,freqEnd:n*.9985,durationSec:.94,gainPeak:a,type:"triangle",delaySec:r,attackSec:.022,filterFreqStart:3600,filterFreqEnd:1250}),this.playTone(n*1.002,n*1.001,.98,a*.88,"sine",r,.02),this.playTone(n,n*1.001,.74,a*.28,"sine",r+.19,.04)})}playUndo(){this.playTone(340,520,.09,.085,"sine",0)}playLevelReveal(){this.playSample("whoosh",{gain:.1,playbackRate:1.28,durationSec:.18,highpassHz:800,lowpassHz:4200})||this.playFilteredNoise(.16,.024,"bandpass",600,1800,0,.03),this.playTone(392,587.33,.16,.072,"sine",0,.015),this.playTone(587.33,880,.22,.062,"sine",.06,.018)}playTimeout(){this.playTone(440,349.23,.16,.1,"sine",0,.012),this.playTone(349.23,261.63,.24,.1,"sine",.12,.015)}playExtraTime(){this.playTone(523.25,659.25,.14,.09,"sine",0,.012),this.playTone(659.25,987.77,.2,.09,"sine",.08,.014)}}function Bg(){return typeof navigator>"u"||typeof navigator.vibrate!="function"?null:s=>navigator.vibrate(s)}class kg{constructor(e=Bg()){C(this,"vibrateFn");this.vibrateFn=e}trigger(e){if(this.vibrateFn)try{this.vibrateFn(e)}catch{}}light(){this.trigger(12)}blocked(){this.trigger([15,35,15])}faceComplete(){this.trigger([18,40,28])}keyUnlock(){this.trigger([14,28,22])}victory(){this.trigger([25,30,30,30,40,35,85])}}const Lt={completedKeys:"cublyno_completed_keys_v3",lastLevelKey:"cublyno_last_level_key_v3",muted:"cublyno_muted_v1",appearance:"cublyno_appearance_v1",themeId:"cublyno_theme_v1",rotationSpeed:"cublyno_rot_speed_v1",playerProfile:"cublyno_player_profile_v1",localScores:"cublyno_local_scores_v1"},zg=/^[\p{L}\p{N}_\- ]{3,16}$/u;function go(s){const e=s.trim().replace(/\s+/g," ");return e.length<3?{valid:!1,error:"Entre au moins 3 caractères"}:e.length>16?{valid:!1,error:"Maximum 16 caractères"}:zg.test(e)?{valid:!0,cleaned:e}:{valid:!1,error:"Lettres, chiffres, espaces, _ ou - uniquement"}}function ea(){if(typeof crypto<"u"&&typeof crypto.randomUUID=="function")return crypto.randomUUID();const s=()=>Math.floor((1+Math.random())*268435456).toString(16).slice(1);return`plr-${s()}-${s()}-${s()}`}function Gg(){if(typeof window>"u")return null;try{return window.localStorage}catch{return null}}class Hg{constructor(e=Gg()){C(this,"store");this.store=e}safeGet(e){if(!this.store)return null;try{return this.store.getItem(e)}catch{return null}}safeSet(e,t){if(this.store)try{this.store.setItem(e,t)}catch{}}getCompletedLevelKeys(){const e=this.safeGet(Lt.completedKeys);if(!e)return[];try{const t=JSON.parse(e);return Array.isArray(t)?t.filter(n=>typeof n=="string"&&n.length>0):[]}catch{return[]}}markLevelCompleted(e){if(!e)return;const t=new Set(this.getCompletedLevelKeys());t.add(e),this.safeSet(Lt.completedKeys,JSON.stringify([...t]))}getLastLevelKey(){const e=this.safeGet(Lt.lastLevelKey);return e&&e.length>0?e:null}setLastLevelKey(e){this.safeSet(Lt.lastLevelKey,e)}isMuted(){return this.safeGet(Lt.muted)==="1"}setMuted(e){this.safeSet(Lt.muted,e?"1":"0")}getAppearance(){return this.safeGet(Lt.appearance)==="transparent"?"transparent":"luminous"}setAppearance(e){this.safeSet(Lt.appearance,e)}getThemeId(){const e=this.safeGet(Lt.themeId);return e&&e.length>0?e:"neo-pulse"}setThemeId(e){this.safeSet(Lt.themeId,e)}getRotationSpeed(){const e=this.safeGet(Lt.rotationSpeed);return e==="soft"||e==="fast"?e:"normal"}setRotationSpeed(e){this.safeSet(Lt.rotationSpeed,e)}getPlayerProfile(){const e=this.safeGet(Lt.playerProfile);if(!e)return null;try{const t=JSON.parse(e);if(typeof t.id!="string"||t.id.length===0||typeof t.username!="string")return null;const n=go(t.username);return n.valid?{id:t.id,username:n.cleaned,createdAt:typeof t.createdAt=="string"?t.createdAt:new Date().toISOString()}:null}catch{return null}}setPlayerProfile(e){this.safeSet(Lt.playerProfile,JSON.stringify(e))}getLocalScores(){const e=this.safeGet(Lt.localScores);if(!e)return[];try{const t=JSON.parse(e);return Array.isArray(t)?t.filter(n=>typeof n=="object"&&n!==null&&typeof n.levelKey=="string"&&typeof n.levelId=="number"&&typeof n.playerId=="string"&&typeof n.username=="string"&&typeof n.bestTimeMs=="number"&&Number.isFinite(n.bestTimeMs)&&typeof n.moves=="number"):[]}catch{return[]}}setLocalScores(e){this.safeSet(Lt.localScores,JSON.stringify(e))}}const Vg=36e5;function Wg(s){return Math.max(400,Math.round(s)*110)}class Xg{constructor(e,t){C(this,"storage");C(this,"supabaseUrl");C(this,"supabaseAnonKey");C(this,"fetchFn");this.storage=e,this.supabaseUrl=((t==null?void 0:t.supabaseUrl)??"").trim().replace(/\/+$/,""),this.supabaseAnonKey=((t==null?void 0:t.supabaseAnonKey)??"").trim(),this.fetchFn=(t==null?void 0:t.fetchImpl)??(typeof fetch<"u"?fetch.bind(globalThis):null)}getMode(){return this.supabaseUrl.length>0&&this.supabaseAnonKey.length>0&&this.fetchFn!==null?"supabase":"local"}getHeaders(e){return{apikey:this.supabaseAnonKey,Authorization:`Bearer ${this.supabaseAnonKey}`,"Content-Type":"application/json",...e}}sortLevelEntries(e){return e.sort((t,n)=>t.bestTimeMs!==n.bestTimeMs?t.bestTimeMs-n.bestTimeMs:t.moves!==n.moves?t.moves-n.moves:t.updatedAt.localeCompare(n.updatedAt))}buildLocalGlobalEntries(e){const t=new Map;for(const i of e){const r=t.get(i.playerId);r?(r.levelsCompleted+=1,r.totalTimeMs+=i.bestTimeMs,i.updatedAt>r.latestAt&&(r.latestAt=i.updatedAt,r.username=i.username)):t.set(i.playerId,{username:i.username,latestAt:i.updatedAt,levelsCompleted:1,totalTimeMs:i.bestTimeMs})}return Array.from(t.entries()).sort((i,r)=>r[1].levelsCompleted!==i[1].levelsCompleted?r[1].levelsCompleted-i[1].levelsCompleted:i[1].totalTimeMs-r[1].totalTimeMs).map(([i,r],a)=>({playerId:i,username:r.username,levelsCompleted:r.levelsCompleted,totalTimeMs:r.totalTimeMs,rank:a+1}))}async submitScore(e){const t=Math.round(e.timeMs),n=Wg(e.plateCount);if(!Number.isFinite(e.timeMs)||t<n||t>Vg)return{accepted:!1,isNewPersonalBest:!1,previousBestMs:null,bestTimeMs:t,rank:null,mode:this.getMode(),reason:"invalid-time"};const i=new Date().toISOString(),r=this.storage.getLocalScores(),a=r.findIndex(f=>f.playerId===e.profile.id&&f.levelKey===e.levelKey),o=a>=0?r[a].bestTimeMs:null,l=o===null||t<o,c=o===null?t:Math.min(o,t);if(a>=0){const f=r[a];r[a]={...f,username:e.profile.username,bestTimeMs:c,moves:l?e.moves:f.moves,updatedAt:l?i:f.updatedAt}}else r.push({levelKey:e.levelKey,levelId:e.levelId,playerId:e.profile.id,username:e.profile.username,bestTimeMs:c,moves:e.moves,updatedAt:i});this.storage.setLocalScores(r);const u=this.sortLevelEntries(r.filter(f=>f.levelKey===e.levelKey)).findIndex(f=>f.playerId===e.profile.id),d=u>=0?u+1:null;if(this.getMode()==="supabase"&&this.fetchFn)try{const f=await this.fetchFn(`${this.supabaseUrl}/rest/v1/rpc/submit_cublyno_score`,{method:"POST",headers:this.getHeaders(),body:JSON.stringify({p_player_id:e.profile.id,p_username:e.profile.username,p_level_key:e.levelKey,p_level_id:e.levelId,p_plate_count:e.plateCount,p_time_ms:t,p_moves:e.moves})});if(f.ok){const g=await f.json();return{accepted:!0,isNewPersonalBest:l,previousBestMs:o,bestTimeMs:(g==null?void 0:g.best_time_ms)??c,rank:(g==null?void 0:g.rank)??d,mode:"supabase"}}}catch{}return{accepted:!0,isNewPersonalBest:l,previousBestMs:o,bestTimeMs:c,rank:d,mode:"local"}}async updateUsername(e){const t=this.storage.getLocalScores();let n=!1;const i=t.map(r=>r.playerId!==e.id?r:(n=!0,{...r,username:e.username}));if(n&&this.storage.setLocalScores(i),this.getMode()==="supabase"&&this.fetchFn)try{await this.fetchFn(`${this.supabaseUrl}/rest/v1/rpc/rename_cublyno_player`,{method:"POST",headers:this.getHeaders(),body:JSON.stringify({p_player_id:e.id,p_username:e.username})})}catch{}}async getLevelLeaderboard(e,t=10){if(this.getMode()==="supabase"&&this.fetchFn)try{const i=`${this.supabaseUrl}/rest/v1/cublyno_scores?level_key=eq.${encodeURIComponent(e)}&order=best_time_ms.asc,moves.asc,updated_at.asc&limit=${t}`,r=await this.fetchFn(i,{method:"GET",headers:this.getHeaders()});if(r.ok)return{entries:(await r.json()).map(o=>({levelKey:o.level_key,levelId:o.level_id,playerId:o.player_id,username:o.username,bestTimeMs:o.best_time_ms,moves:o.moves,updatedAt:o.updated_at})),mode:"supabase"}}catch{}return{entries:this.sortLevelEntries(this.storage.getLocalScores().filter(i=>i.levelKey===e)).slice(0,t),mode:"local"}}async getGlobalLeaderboard(e=20){if(this.getMode()==="supabase"&&this.fetchFn)try{const n=`${this.supabaseUrl}/rest/v1/cublyno_global_leaderboard?limit=${e}`,i=await this.fetchFn(n,{method:"GET",headers:this.getHeaders()});if(i.ok)return{entries:(await i.json()).map(a=>({playerId:a.player_id,username:a.username,levelsCompleted:Number(a.levels_completed),totalTimeMs:Number(a.total_time_ms),rank:Number(a.rank)})),mode:"supabase"}}catch{}return{entries:this.buildLocalGlobalEntries(this.storage.getLocalScores()).slice(0,e),mode:"local"}}}class qg{constructor(e,t){C(this,"levels");C(this,"cb");C(this,"levelCodeEl");C(this,"levelNameEl");C(this,"remainingEl");C(this,"btnUndo");C(this,"btnHint");C(this,"btnReset");C(this,"btnLevels");C(this,"btnMute");C(this,"iconSoundOn");C(this,"iconSoundOff");C(this,"controlsBar");C(this,"victoryBannerEl");C(this,"victoryBannerTitleEl");C(this,"victoryBannerSubEl");C(this,"victoryOverlay");C(this,"victoryTitleEl");C(this,"victorySubEl");C(this,"timeoutOverlay");C(this,"timeoutSubEl");C(this,"btnContinueTime");C(this,"btnTimeoutRestart");C(this,"timerWrapEl");C(this,"timerTextEl");C(this,"timerFillEl");C(this,"comboPillEl");C(this,"hintToastEl");C(this,"btnNext");C(this,"btnReplay");C(this,"drawer");C(this,"btnDrawerClose");C(this,"drawerProgressEl");C(this,"levelListEl");C(this,"btnSettings");C(this,"settingsDrawer");C(this,"btnSettingsClose");C(this,"btnAppearanceLuminous");C(this,"btnAppearanceTransparent");C(this,"themePills");C(this,"speedPills");C(this,"btnSettingsSound");C(this,"btnLeaderboard");C(this,"leaderboardDrawer");C(this,"btnLeaderboardClose");C(this,"leaderboardModeBadgeEl");C(this,"btnLbTabLevel");C(this,"btnLbTabGlobal");C(this,"leaderboardListEl");C(this,"leaderboardSelfSummaryEl");C(this,"settingsUsernameInput");C(this,"btnSettingsSaveUsername");C(this,"settingsUsernameFeedbackEl");C(this,"activeLeaderboardTab","level");C(this,"victoryRevealTimer",null);C(this,"autoNextTimer",null);C(this,"hintHideTimer",null);C(this,"comboHideTimer",null);C(this,"lastTimerText","");this.levels=e,this.cb=t,this.levelCodeEl=document.getElementById("hud-level-code"),this.levelNameEl=document.getElementById("hud-level-name"),this.remainingEl=document.getElementById("hud-remaining"),this.btnUndo=document.getElementById("btn-undo"),this.btnHint=document.getElementById("btn-hint"),this.btnReset=document.getElementById("btn-reset"),this.btnLevels=document.getElementById("btn-levels"),this.btnMute=document.getElementById("btn-mute"),this.iconSoundOn=document.getElementById("icon-sound-on"),this.iconSoundOff=document.getElementById("icon-sound-off"),this.controlsBar=document.getElementById("controls-bar"),this.victoryBannerEl=document.getElementById("victory-banner"),this.victoryBannerTitleEl=document.getElementById("victory-banner-title"),this.victoryBannerSubEl=document.getElementById("victory-banner-sub"),this.victoryOverlay=document.getElementById("victory-overlay"),this.victoryTitleEl=document.getElementById("victory-title"),this.victorySubEl=document.getElementById("victory-sub"),this.timeoutOverlay=document.getElementById("timeout-overlay"),this.timeoutSubEl=document.getElementById("timeout-sub"),this.btnContinueTime=document.getElementById("btn-continue-time"),this.btnTimeoutRestart=document.getElementById("btn-timeout-restart"),this.timerWrapEl=document.getElementById("hud-timer-wrap"),this.timerTextEl=document.getElementById("hud-timer"),this.timerFillEl=document.getElementById("hud-timer-fill"),this.comboPillEl=document.getElementById("combo-pill"),this.hintToastEl=document.getElementById("hint-toast"),this.btnNext=document.getElementById("btn-next"),this.btnReplay=document.getElementById("btn-replay"),this.drawer=document.getElementById("level-drawer"),this.btnDrawerClose=document.getElementById("btn-drawer-close"),this.drawerProgressEl=document.getElementById("drawer-progress"),this.levelListEl=document.getElementById("level-list"),this.btnSettings=document.getElementById("btn-settings"),this.settingsDrawer=document.getElementById("settings-drawer"),this.btnSettingsClose=document.getElementById("btn-settings-close"),this.btnAppearanceLuminous=document.getElementById("btn-appearance-luminous"),this.btnAppearanceTransparent=document.getElementById("btn-appearance-transparent"),this.themePills=Array.from(document.querySelectorAll("#theme-options [data-theme-id]")),this.speedPills=Array.from(document.querySelectorAll("#rotation-speed-options [data-rot-speed]")),this.btnSettingsSound=document.getElementById("btn-settings-sound"),this.btnLeaderboard=document.getElementById("btn-leaderboard"),this.leaderboardDrawer=document.getElementById("leaderboard-drawer"),this.btnLeaderboardClose=document.getElementById("btn-leaderboard-close"),this.leaderboardModeBadgeEl=document.getElementById("leaderboard-mode-badge"),this.btnLbTabLevel=document.getElementById("btn-lb-tab-level"),this.btnLbTabGlobal=document.getElementById("btn-lb-tab-global"),this.leaderboardListEl=document.getElementById("leaderboard-list"),this.leaderboardSelfSummaryEl=document.getElementById("leaderboard-self-summary"),this.settingsUsernameInput=document.getElementById("settings-username-input"),this.btnSettingsSaveUsername=document.getElementById("btn-settings-save-username"),this.settingsUsernameFeedbackEl=document.getElementById("settings-username-feedback"),this.bindEvents()}bindEvents(){this.btnUndo.addEventListener("click",()=>this.cb.onUndo()),this.btnHint.addEventListener("click",()=>this.cb.onRequestHint()),this.btnReset.addEventListener("click",()=>this.cb.onReset()),this.btnReplay.addEventListener("click",()=>this.cb.onReset()),this.btnNext.addEventListener("click",()=>this.cb.onNextLevel()),this.btnContinueTime.addEventListener("click",()=>this.cb.onContinueExtraTime()),this.btnTimeoutRestart.addEventListener("click",()=>this.cb.onReset()),this.btnMute.addEventListener("click",()=>this.cb.onToggleMute()),this.btnSettingsSound.addEventListener("click",()=>this.cb.onToggleMute()),this.btnLevels.addEventListener("click",()=>this.setDrawerOpen(!0)),this.btnDrawerClose.addEventListener("click",()=>this.setDrawerOpen(!1)),this.drawer.addEventListener("click",e=>{e.target===this.drawer&&this.setDrawerOpen(!1)}),this.btnSettings.addEventListener("click",()=>this.setSettingsOpen(!0)),this.btnSettingsClose.addEventListener("click",()=>this.setSettingsOpen(!1)),this.settingsDrawer.addEventListener("click",e=>{e.target===this.settingsDrawer&&this.setSettingsOpen(!1)}),this.btnAppearanceLuminous.addEventListener("click",()=>this.cb.onSelectAppearance("luminous")),this.btnAppearanceTransparent.addEventListener("click",()=>this.cb.onSelectAppearance("transparent"));for(const e of this.themePills)e.addEventListener("click",()=>{const t=e.dataset.themeId;t&&this.cb.onSelectTheme(t)});for(const e of this.speedPills)e.addEventListener("click",()=>{const t=e.dataset.rotSpeed;t&&this.cb.onSelectRotationSpeed(t)});this.btnLeaderboard.addEventListener("click",()=>this.openLeaderboard(this.activeLeaderboardTab)),this.btnLeaderboardClose.addEventListener("click",()=>this.setLeaderboardOpen(!1)),this.leaderboardDrawer.addEventListener("click",e=>{e.target===this.leaderboardDrawer&&this.setLeaderboardOpen(!1)}),this.btnLbTabLevel.addEventListener("click",()=>{this.activeLeaderboardTab="level",this.syncLeaderboardTabs(),this.cb.onOpenLeaderboard("level")}),this.btnLbTabGlobal.addEventListener("click",()=>{this.activeLeaderboardTab="global",this.syncLeaderboardTabs(),this.cb.onOpenLeaderboard("global")}),this.btnSettingsSaveUsername.addEventListener("click",()=>{this.cb.onRenamePlayer(this.settingsUsernameInput.value)}),this.settingsUsernameInput.addEventListener("keydown",e=>{e.key==="Enter"&&(e.preventDefault(),this.cb.onRenamePlayer(this.settingsUsernameInput.value))})}openLeaderboard(e){this.activeLeaderboardTab=e,this.syncLeaderboardTabs(),this.setLeaderboardOpen(!0),this.cb.onOpenLeaderboard(e)}syncLeaderboardTabs(){const e=this.activeLeaderboardTab==="level";this.btnLbTabLevel.classList.toggle("is-active",e),this.btnLbTabLevel.setAttribute("aria-selected",String(e)),this.btnLbTabGlobal.classList.toggle("is-active",!e),this.btnLbTabGlobal.setAttribute("aria-selected",String(!e))}cancelVictoryFlow(){this.victoryRevealTimer!==null&&(window.clearTimeout(this.victoryRevealTimer),this.victoryRevealTimer=null),this.autoNextTimer!==null&&(window.clearTimeout(this.autoNextTimer),this.autoNextTimer=null),this.victoryBannerEl.classList.add("hidden"),this.victoryOverlay.classList.add("hidden")}setDrawerOpen(e){var t,n;e&&(this.cancelVictoryFlow(),this.settingsDrawer.classList.add("hidden"),this.leaderboardDrawer.classList.add("hidden")),this.drawer.classList.toggle("hidden",!e),(n=(t=this.cb).onDrawerToggle)==null||n.call(t,e)}setSettingsOpen(e){var t,n;e?(this.cancelVictoryFlow(),this.drawer.classList.add("hidden"),this.leaderboardDrawer.classList.add("hidden")):this.settingsUsernameFeedbackEl.classList.add("hidden"),this.settingsDrawer.classList.toggle("hidden",!e),(n=(t=this.cb).onDrawerToggle)==null||n.call(t,e)}setLeaderboardOpen(e){var t,n;e&&(this.cancelVictoryFlow(),this.drawer.classList.add("hidden"),this.settingsDrawer.classList.add("hidden")),this.leaderboardDrawer.classList.toggle("hidden",!e),(n=(t=this.cb).onDrawerToggle)==null||n.call(t,e)}setPlayerUsername(e){this.settingsUsernameInput.value=e}showUsernameFeedback(e,t){this.settingsUsernameFeedbackEl.textContent=e,this.settingsUsernameFeedbackEl.classList.toggle("is-error",t),this.settingsUsernameFeedbackEl.classList.remove("hidden")}setLeaderboardLoading(e,t){this.btnLbTabLevel.textContent=`Niveau ${String(e).padStart(2,"0")}`,this.activeLeaderboardTab=t,this.syncLeaderboardTabs(),this.leaderboardListEl.innerHTML='<div class="lb-empty">Chargement…</div>'}updateModeBadge(e){const t=e==="supabase";this.leaderboardModeBadgeEl.textContent=t?"En ligne":"Local · prêt cloud",this.leaderboardModeBadgeEl.classList.toggle("is-online",t)}renderLevelLeaderboard(e,t,n,i,r){if(this.btnLbTabLevel.textContent=`Niveau ${String(e).padStart(2,"0")}`,this.updateModeBadge(r),this.leaderboardListEl.innerHTML="",t.length===0){const o=document.createElement("div");o.className="lb-empty",o.textContent=`Aucun temps enregistré sur le niveau ${String(e).padStart(2,"0")} — sois le premier !`,this.leaderboardListEl.appendChild(o),this.leaderboardSelfSummaryEl.textContent=`Pseudo actif : ${i}`;return}let a=`Pseudo actif : ${i} · pas encore de temps sur ce niveau`;t.forEach((o,l)=>{const c=l+1,h=o.playerId===n;h&&(a=`Ton record : ${hs(o.bestTimeMs)} · #${c}`);const u=document.createElement("div");u.className=`lb-row${h?" is-me":""}`;const d=document.createElement("span");d.className=`lb-rank mono${c<=3?` rank-${c}`:""}`,d.textContent=`#${c}`;const f=document.createElement("div");f.className="lb-player";const g=document.createElement("span");g.className="lb-name",g.textContent=h?`${o.username} (toi)`:o.username;const _=document.createElement("span");_.className="lb-meta mono",_.textContent=`${o.moves} coup${o.moves>1?"s":""}`,f.append(g,_);const m=document.createElement("span");m.className="lb-score mono",m.textContent=hs(o.bestTimeMs),u.append(d,f,m),this.leaderboardListEl.appendChild(u)}),this.leaderboardSelfSummaryEl.textContent=a}renderGlobalLeaderboard(e,t,n,i){if(this.updateModeBadge(i),this.leaderboardListEl.innerHTML="",e.length===0){const a=document.createElement("div");a.className="lb-empty",a.textContent="Complète un premier niveau pour entrer dans le classement général !",this.leaderboardListEl.appendChild(a),this.leaderboardSelfSummaryEl.textContent=`Pseudo actif : ${n}`;return}let r=`Pseudo actif : ${n}`;for(const a of e){const o=a.playerId===t;o&&(r=`#${a.rank} · ${a.levelsCompleted} niv. · ${hs(a.totalTimeMs)}`);const l=document.createElement("div");l.className=`lb-row${o?" is-me":""}`;const c=document.createElement("span");c.className=`lb-rank mono${a.rank<=3?` rank-${a.rank}`:""}`,c.textContent=`#${a.rank}`;const h=document.createElement("div");h.className="lb-player";const u=document.createElement("span");u.className="lb-name",u.textContent=o?`${a.username} (toi)`:a.username;const d=document.createElement("span");d.className="lb-meta mono",d.textContent=`${a.levelsCompleted} niveau${a.levelsCompleted>1?"x":""}`,h.append(u,d);const f=document.createElement("span");f.className="lb-score mono",f.textContent=hs(a.totalTimeMs),l.append(c,h,f),this.leaderboardListEl.appendChild(l)}this.leaderboardSelfSummaryEl.textContent=r}applyVictoryRecord(e,t,n){var a,o;const i=hs(e),r=((o=(a=this.levelCodeEl.textContent)==null?void 0:a.split("/")[0])==null?void 0:o.trim())??"01";n!=null&&n.accepted&&n.isNewPersonalBest?(this.victoryBannerSubEl.textContent=`Niveau ${r} · ${i} · ★ Nouveau record !`,this.victorySubEl.textContent=`${i} · ${t} coup${t>1?"s":""} · ★ Record !`):n!=null&&n.accepted&&n.rank?(this.victoryBannerSubEl.textContent=`Niveau ${r} · ${i} · #${n.rank}`,this.victorySubEl.textContent=`${i} · ${t} coup${t>1?"s":""} · #${n.rank}`):(this.victoryBannerSubEl.textContent=`Niveau ${r} · ${i} · ${t} coup${t>1?"s":""}`,this.victorySubEl.textContent=`${i} · ${t} coup${t>1?"s":""}`)}setAppearance(e){const t=e==="luminous";this.btnAppearanceLuminous.classList.toggle("is-active",t),this.btnAppearanceLuminous.setAttribute("aria-pressed",String(t)),this.btnAppearanceTransparent.classList.toggle("is-active",!t),this.btnAppearanceTransparent.setAttribute("aria-pressed",String(!t)),this.victoryBannerTitleEl.textContent=t?"Cube libéré !":"Noyau libéré !"}setTheme(e){for(const t of this.themePills){const n=t.dataset.themeId===e;t.classList.toggle("is-active",n),t.setAttribute("aria-pressed",String(n))}}setRotationSpeed(e){for(const t of this.speedPills){const n=t.dataset.rotSpeed===e;t.classList.toggle("is-active",n),t.setAttribute("aria-pressed",String(n))}}updateTimer(e,t,n){if(e===null||t===null){this.timerWrapEl.classList.add("hidden"),this.timerWrapEl.classList.remove("is-warning"),this.lastTimerText="";return}this.timerWrapEl.classList.remove("hidden");const i=Pc(e);i!==this.lastTimerText&&(this.timerTextEl.textContent=i,this.lastTimerText=i);const r=Math.max(0,Math.min(100,e/Math.max(1,t)*100));this.timerFillEl.style.width=`${r.toFixed(1)}%`;const a=e>0&&e<=n;this.timerWrapEl.classList.toggle("is-warning",a)}showTimeout(e,t){this.hideHint(),this.hideCombo(),this.timeoutSubEl.textContent=`Il restait ${e} plaque${e>1?"s":""}`,this.btnContinueTime.textContent=`Continuer (+${t}s)`,this.timeoutOverlay.classList.remove("hidden")}showCombo(e){e<3||(this.comboPillEl.textContent=`×${e} COMBO`,this.comboPillEl.classList.remove("hidden"),this.comboHideTimer!==null&&window.clearTimeout(this.comboHideTimer),this.comboHideTimer=window.setTimeout(()=>{this.comboPillEl.classList.add("hidden"),this.comboHideTimer=null},1150))}hideCombo(){this.comboHideTimer!==null&&(window.clearTimeout(this.comboHideTimer),this.comboHideTimer=null),this.comboPillEl.classList.add("hidden")}hideTimeout(){this.timeoutOverlay.classList.add("hidden")}setMuted(e){this.iconSoundOn.classList.toggle("hidden",e),this.iconSoundOff.classList.toggle("hidden",!e),this.btnSettingsSound.textContent=e?"Muet":"Activés",this.btnSettingsSound.classList.toggle("is-muted",e),this.btnSettingsSound.setAttribute("aria-pressed",String(e))}showHint(e,t){this.hintToastEl.textContent=e,this.hintToastEl.classList.remove("hidden"),this.hintHideTimer!==null&&(window.clearTimeout(this.hintHideTimer),this.hintHideTimer=null),t!==void 0&&(this.hintHideTimer=window.setTimeout(()=>{this.hintToastEl.classList.add("hidden"),this.hintHideTimer=null},t))}hideHint(){this.hintHideTimer!==null&&(window.clearTimeout(this.hintHideTimer),this.hintHideTimer=null),this.hintToastEl.classList.add("hidden")}update(e,t,n){const i=String(t+1).padStart(2,"0"),r=String(this.levels.length).padStart(2,"0");if(this.levelCodeEl.textContent=`${i} / ${r}`,this.levelNameEl.textContent=e.levelName,this.remainingEl.textContent=`${e.remainingOut} restant${e.remainingOut>1?"s":""}`,this.btnUndo.disabled=!e.canUndo,this.controlsBar.classList.toggle("hidden",e.completed),this.cancelVictoryFlow(),e.completed){this.hideHint(),this.hideCombo();const a=t>=this.levels.length-1,o=`Niveau ${i} · ${e.moveCount} coup${e.moveCount>1?"s":""}`;a?(this.victoryTitleEl.textContent="Noyau suprême libéré !",this.victorySubEl.textContent=o,this.btnNext.textContent="Revenir au niveau 01",this.victoryRevealTimer=window.setTimeout(()=>{this.victoryOverlay.classList.remove("hidden"),this.victoryRevealTimer=null},1120)):(this.victoryBannerSubEl.textContent=o,this.victoryRevealTimer=window.setTimeout(()=>{this.victoryBannerEl.classList.remove("hidden"),this.victoryRevealTimer=null},360),this.autoNextTimer=window.setTimeout(()=>{this.autoNextTimer=null,this.victoryBannerEl.classList.add("hidden"),this.cb.onNextLevel()},1260))}this.renderLevelList(t,new Set(n))}renderLevelList(e,t){this.drawerProgressEl.textContent=`${t.size} / ${this.levels.length} résolus`,this.levelListEl.innerHTML="",this.levels.forEach((n,i)=>{const r=document.createElement("button");r.type="button",r.className=`level-card${i===e?" is-active":""}`;const a=document.createElement("div");a.className="level-card-top";const o=document.createElement("span");if(o.className="mono",o.textContent=`${String(i+1).padStart(2,"0")} · ${n.size}×${n.size}`,a.appendChild(o),t.has(n.key)){const c=document.createElement("span");c.className="done-dot",c.title="Résolu",a.appendChild(c)}const l=document.createElement("span");l.className="level-card-title",l.textContent=n.name,r.append(a,l),r.addEventListener("click",()=>{this.setDrawerOpen(!1),this.cb.onSelectLevel(i)}),this.levelListEl.appendChild(r)})}}const Sc="cublyno_gate_unlocked_v1",Pl=4,Yg="d5842c2d";function $g(s){const e=`cublyno::${s}`;let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return(t>>>0).toString(16).padStart(8,"0")}function Kg(){if(new URLSearchParams(window.location.search).get("lock")==="1")return!1;const e=window.location.hostname;if(e==="localhost"||e==="127.0.0.1")return!0;try{return window.localStorage.getItem(Sc)==="1"}catch{return!1}}function Zg(){try{window.localStorage.setItem(Sc,"1")}catch{}}function jg(s){const e=document.getElementById("app"),t=document.getElementById("access-gate");if(!e||!t){s();return}if(Kg()){t.classList.add("hidden"),e.classList.remove("hidden"),s();return}e.classList.add("hidden"),t.classList.remove("hidden");const n=Array.from(t.querySelectorAll(".gate-dot")),i=t.querySelector(".gate-dots"),r=t.querySelector(".gate-keypad");let a="",o=!1;const l=()=>{for(let g=0;g<n.length;g++)n[g].classList.toggle("filled",g<a.length)},c=()=>{o=!0,Zg(),window.removeEventListener("keydown",f),t.classList.add("is-unlocking"),window.setTimeout(()=>{t.classList.add("hidden"),t.classList.remove("is-unlocking"),e.classList.remove("hidden"),s()},200)},h=()=>{o=!0,i==null||i.classList.add("is-error");for(const g of n)g.classList.add("error");window.setTimeout(()=>{a="",l(),i==null||i.classList.remove("is-error");for(const g of n)g.classList.remove("error");o=!1},340)},u=g=>{o||a.length>=Pl||(a+=g,l(),a.length===Pl&&($g(a)===Yg?c():h()))},d=()=>{o||a.length===0||(a=a.slice(0,-1),l())};r==null||r.addEventListener("click",g=>{var p;const _=(p=g.target)==null?void 0:p.closest("[data-pin-key]");if(!_)return;const m=_.dataset.pinKey;m&&(m==="back"?d():/^\d$/.test(m)&&u(m))});const f=g=>{/^\d$/.test(g.key)?u(g.key):g.key==="Backspace"&&d()};window.addEventListener("keydown",f)}function Jg(s,e){const t=s.getPlayerProfile(),n=document.getElementById("app"),i=document.getElementById("profile-gate");if(t){i==null||i.classList.add("hidden"),n==null||n.classList.remove("hidden"),e(t);return}if(!n||!i){const c={id:ea(),username:"Joueur",createdAt:new Date().toISOString()};s.setPlayerProfile(c),e(c);return}const r=document.getElementById("profile-form"),a=document.getElementById("profile-username-input"),o=document.getElementById("profile-error");if(n.classList.add("hidden"),i.classList.remove("hidden"),!r||!a){const c={id:ea(),username:"Joueur",createdAt:new Date().toISOString()};s.setPlayerProfile(c),i.classList.add("hidden"),n.classList.remove("hidden"),e(c);return}let l=!1;window.setTimeout(()=>{a.focus()},60),a.addEventListener("input",()=>{o&&(o.textContent="",o.classList.add("hidden")),a.classList.remove("is-invalid")}),r.addEventListener("submit",c=>{if(c.preventDefault(),l)return;const h=go(a.value);if(!h.valid){o&&(o.textContent=h.error,o.classList.remove("hidden")),a.classList.add("is-invalid"),a.focus();return}l=!0;const u={id:ea(),username:h.cleaned,createdAt:new Date().toISOString()};s.setPlayerProfile(u),i.classList.add("is-unlocking"),window.setTimeout(()=>{i.classList.add("hidden"),i.classList.remove("is-unlocking"),n.classList.remove("hidden"),e(u)},200)})}const Qg={},e0=1200,Ll={soft:.72,normal:1,fast:1.32};function t0(s){return s<=3?9e3:s<=15?13e3:16e3}function n0(s,e){const t=document.getElementById("canvas-host");if(!t)throw new Error("Missing #canvas-host element");const n=new Rc,i=new Lc,r=new Ic,a=Qg??{},o=new Xg(e,{supabaseUrl:a.VITE_SUPABASE_URL,supabaseAnonKey:a.VITE_SUPABASE_ANON_KEY});let l=s;const c=new Og,h=new kg;let u=e.getAppearance(),d=xo(e.getThemeId()),f=e.getRotationSpeed();const g=new Dg(d,u);g.setRotationSensitivity(Ll[f]),c.setMuted(e.isMuted());const _=e.getLastLevelKey();let m=Math.max(0,_?Ht.findIndex(O=>O.key===_):0),p=0,b=0,T=!1,y=!1,L=0,R=performance.now(),w=performance.now(),I=performance.now(),S=!1;const M=()=>{I=performance.now(),L=0,S&&(S=!1,g.setIdleHintTile(null))},P=()=>{N.update(n.getSnapshot(),m,e.getCompletedLevelKeys()),N.updateTimer(i.getRemainingSec(),i.getLimitSec(),jn.warningThresholdSec)},V=(O,G)=>{i.configure(O??null),N.hideTimeout(),i.start(),N.updateTimer(i.getRemainingSec(),i.getLimitSec(),jn.warningThresholdSec)},B=(O,G=!1)=>{m=(O+Ht.length)%Ht.length;const Y=Ht[m];e.setLastLevelKey(Y.key),p=0,b=0,M(),n.loadLevel(Y);const H=n.getSnapshot();G?(T=!0,i.configure(null),r.reset(),N.updateTimer(null,null,jn.warningThresholdSec),N.hideHint(),N.hideCombo(),g.transitionToLevel(Y,H,()=>{T=!1,V(Y.timeLimitSec),r.start(),w=performance.now(),P(),R=performance.now(),I=performance.now(),c.playLevelReveal(),h.light(),m===0?N.showHint(u==="luminous"?"Touche une plaque pour libérer le cube":"Touche une plaque pour libérer le noyau"):Y.id===16?N.showHint("Les butées néon bloquent la face voisine",6500):Y.id===31&&N.showHint("Clé d’énergie : retire la plaque clé pour déverrouiller le cadenas",6500)})):(T=!1,V(Y.timeLimitSec),r.start(),w=performance.now(),R=performance.now(),g.loadLevel(Y,H,!1),P(),m===0?N.showHint(u==="luminous"?"Touche une plaque pour libérer le cube":"Touche une plaque pour libérer le noyau"):Y.id===16?N.showHint("Les butées néon bloquent la face voisine",6500):Y.id===31?N.showHint("Clé d’énergie : retire la plaque clé pour déverrouiller le cadenas",6500):N.hideHint())},N=new qg(Ht,{onUndo:()=>{if(T||i.isExpired())return;c.unlock(),M();const{undoneTileId:O}=n.undo();O&&(p=0,g.applyUndo(O),c.playUndo(),h.light(),P())},onReset:()=>{if(T)return;c.unlock(),N.cancelVictoryFlow(),p=0,b=0,N.hideCombo(),M();const O=Ht[m],G=n.reset();V(O.timeLimitSec),r.start(),w=performance.now(),R=performance.now(),g.loadLevel(O,G,!0),c.playUndo(),h.light(),P()},onRequestHint:()=>{if(T||i.isExpired()||n.getSnapshot().completed)return;c.unlock(),I=performance.now();const G=Ht[m].plates.filter(Q=>n.isTileFree(Q.id));if(G.length===0)return;const Y=G.find(Q=>g.getTileCameraHint(Q.id).facingCamera),H=Y??G[0];if(g.setIdleHintTile(H.id),S=!0,c.playClick(0),h.light(),!Y){const Q=g.getTileCameraHint(H.id),te={droite:"Indice : tourne pour voir la face droite",gauche:"Indice : tourne pour voir la face gauche",haut:"Indice : tourne pour voir le dessus",bas:"Indice : tourne pour voir le dessous",arriere:"Indice : fais tourner le cube"};N.showHint(te[Q.side],3e3)}},onNextLevel:()=>{T||(c.unlock(),B(m+1,!0))},onSelectLevel:O=>{T||(c.unlock(),B(O,!0))},onSelectAppearance:O=>{O!==u&&(u=O,e.setAppearance(O),N.setAppearance(O),T||g.setAppearance(O,n.getSnapshot()),c.unlock(),c.playClick(0),h.light())},onSelectTheme:O=>{O!==d.id&&(d=xo(O),e.setThemeId(d.id),N.setTheme(d.id),T||g.setTheme(d,n.getSnapshot()),c.unlock(),c.playClick(0),h.light())},onSelectRotationSpeed:O=>{O!==f&&(f=O,e.setRotationSpeed(O),N.setRotationSpeed(O),g.setRotationSensitivity(Ll[O]),c.unlock(),c.playClick(0),h.light())},onContinueExtraTime:()=>{c.unlock(),i.addTime(jn.extraTimeSec),R=performance.now(),M(),N.hideTimeout(),N.updateTimer(i.getRemainingSec(),i.getLimitSec(),jn.warningThresholdSec),c.playExtraTime(),h.light()},onOpenLeaderboard:O=>{const G=Ht[m];N.setLeaderboardLoading(G.id,O),O==="level"?o.getLevelLeaderboard(G.key,10).then(({entries:Y,mode:H})=>{N.renderLevelLeaderboard(G.id,Y,l.id,l.username,H)}):o.getGlobalLeaderboard(20).then(({entries:Y,mode:H})=>{N.renderGlobalLeaderboard(Y,l.id,l.username,H)})},onRenamePlayer:O=>{const G=go(O);if(!G.valid){N.showUsernameFeedback(G.error,!0);return}if(G.cleaned===l.username){N.showUsernameFeedback("Pseudo déjà actif",!1);return}l={...l,username:G.cleaned},e.setPlayerProfile(l),N.setPlayerUsername(l.username),N.showUsernameFeedback("Pseudo mis à jour !",!1),o.updateUsername(l)},onDrawerToggle:O=>{y=O,O?(r.tick((performance.now()-w)/1e3),w=performance.now(),i.pause(),r.pause()):(I=performance.now(),!T&&!n.getSnapshot().completed&&(R=performance.now(),w=performance.now(),i.resume(),r.resume()))},onToggleMute:()=>{const O=!c.isMuted();c.setMuted(O),e.setMuted(O),N.setMuted(O),O||(c.unlock(),c.playClick(0))}});N.setMuted(c.isMuted()),N.setAppearance(u),N.setTheme(d.id),N.setRotationSpeed(f),N.setPlayerUsername(l.username),g.setOnTileTap(O=>{if(T||i.isExpired())return;c.unlock();const G=n.pushTile(O);if(G.status==="ignored")return;let Y=0;if(G.status==="pushed"&&G.levelCompleted&&(r.tick((performance.now()-w)/1e3),w=performance.now(),i.stop(),r.stop(),Y=r.getElapsedMs()),g.applyPush(G),G.status==="blocked"){if(p=0,L+=1,c.playBlocked(),h.blocked(),G.reason==="energy-lock"){const Q=g.getTileCameraHint(G.blockerId);if(Q.facingCamera)N.showHint("Verrou d'énergie — retire d'abord la plaque clé correspondante",3e3);else{const te={droite:"Verrou d'énergie — retire d'abord la clé sur la face droite",gauche:"Verrou d'énergie — retire d'abord la clé sur la face gauche",haut:"Verrou d'énergie — retire d'abord la clé sur le dessus",bas:"Verrou d'énergie — retire d'abord la clé sur le dessous",arriere:"Verrou d'énergie — tourne le cube pour trouver la clé"};N.showHint(te[Q.side],3200)}}else if(G.crossEdge){const Q=g.getTileCameraHint(G.blockerId);if(Q.facingCamera)Ht[m].id===16&&N.showHint("Bloquée par une butée néon sur la face voisine",2800);else{const te={droite:"Bloquée sur le bord — tourne pour voir la face droite",gauche:"Bloquée sur le bord — tourne pour voir la face gauche",haut:"Bloquée sur le bord — tourne pour voir le dessus",bas:"Bloquée sur le bord — tourne pour voir le dessous",arriere:"Bloquée derrière ce bord — fais tourner le cube"};N.showHint(te[Q.side],3200)}}else m<=2&&N.showHint("Bloquée — enlève d'abord l'obstacle devant",2800);N.hideCombo();return}M(),N.hideHint();const H=performance.now();if(p=H-b<e0?Math.min(7,p+1):0,b=H,p>=2&&N.showCombo(p+1),G.levelCompleted){const Q=Ht[m],te=n.getSnapshot();e.markLevelCompleted(Q.key),c.playVictory(),h.victory(),P(),N.applyVictoryRecord(Y,te.moveCount),o.submitScore({profile:l,levelKey:Q.key,levelId:Q.id,plateCount:Q.plates.length,timeMs:Y,moves:te.moveCount}).then(me=>{N.applyVictoryRecord(Y,te.moveCount,me)});return}else G.unlockedLockIds.length>0?(c.playClick(p),c.playKeyUnlock(),h.keyUnlock(),G.faceCompleted&&Ht[m].id===3&&n.getSnapshot().remainingOut===1&&N.showHint("Fais glisser pour tourner le cube")):G.faceCompleted?(c.playClick(p),c.playFaceComplete(),h.faceComplete(),Ht[m].id===3&&n.getSnapshot().remainingOut===1&&N.showHint("Fais glisser pour tourner le cube")):(c.playClick(p),h.light());P()}),document.addEventListener("visibilitychange",()=>{document.hidden?(r.tick((performance.now()-w)/1e3),w=performance.now(),i.pause(),r.pause()):(I=performance.now(),!T&&!n.getSnapshot().completed&&(R=performance.now(),w=performance.now(),i.resume(),r.resume()))}),window.setInterval(()=>{var Q;const O=performance.now(),G=Math.min(.25,(O-R)/1e3),Y=Math.max(0,(O-w)/1e3);if(R=O,w=O,T)return;r.tick(Y);const H=i.tick(G);if(i.isTimed()&&N.updateTimer(i.getRemainingSec(),i.getLimitSec(),jn.warningThresholdSec),H){const te=n.getSnapshot();te.completed||(c.playTimeout(),h.blocked(),N.showTimeout(te.remainingOut,jn.extraTimeSec))}else if(!y&&!i.isExpired()&&!document.hidden&&!S){const te=t0(Ht[m].id),me=L>=3?Math.min(te,6e3):te;if(O-I>=me&&!n.getSnapshot().completed){const Xe=((Q=Ht[m].plates.find($=>n.isTileFree($.id)))==null?void 0:Q.id)??null;Xe&&(g.setIdleHintTile(Xe),S=!0)}}},100),g.mount(t,()=>c.unlock()),B(m)}const i0=!0;i0&&"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});jg(()=>{const s=new Hg;Jg(s,e=>n0(e,s))});
