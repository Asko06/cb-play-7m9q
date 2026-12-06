var Ac=Object.defineProperty;var Cc=(s,e,t)=>e in s?Ac(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var w=(s,e,t)=>Cc(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const ir=["PZ","NZ","PX","NX","PY","NY"],Vn={PZ:{right:[1,0,0],up:[0,1,0],normal:[0,0,1]},NZ:{right:[-1,0,0],up:[0,1,0],normal:[0,0,-1]},PX:{right:[0,0,-1],up:[0,1,0],normal:[1,0,0]},NX:{right:[0,0,1],up:[0,1,0],normal:[-1,0,0]},PY:{right:[1,0,0],up:[0,0,-1],normal:[0,1,0]},NY:{right:[1,0,0],up:[0,0,1],normal:[0,-1,0]}};function _r(s,e){return s[0]*e[0]+s[1]*e[1]+s[2]*e[2]}function Bi(s,e){return[s[0]*e,s[1]*e,s[2]*e]}function Mr(s,e){return[s[0]+e[0],s[1]+e[1],s[2]+e[2]]}function Rc(s){for(const e of ir){const t=Vn[e].normal;if(t[0]===s[0]&&t[1]===s[1]&&t[2]===s[2])return e}throw new Error(`No face matching normal [${s.join(", ")}]`)}function ea(s){return`${s.face}:${s.row}:${s.col}`}function gn(s){const e=s.split(":");if(e.length!==3)throw new Error(`Invalid TileId: ${s}`);const t=e[0];if(!(t in Vn))throw new Error(`Invalid face in TileId: ${s}`);const n=Number(e[1]),i=Number(e[2]);if(!Number.isInteger(n)||!Number.isInteger(i))throw new Error(`Invalid coordinates in TileId: ${s}`);return{face:t,row:n,col:i}}function Pc(s,e){try{const{row:t,col:n}=gn(e);return t>=0&&t<s&&n>=0&&n<s}catch{return!1}}function Lc(s){const e=[];for(const t of ir)for(let n=0;n<s;n++)for(let i=0;i<s;i++)e.push(ea({face:t,row:n,col:i}));return e}function Ic(s,e){const t=Vn[s];switch(e){case"UP":return t.up;case"DOWN":return Bi(t.up,-1);case"LEFT":return Bi(t.right,-1);case"RIGHT":return t.right}}function ji(s,e,t){const{face:n,row:i,col:r}=gn(e),a=Ic(n,t);let o=i,l=r;if(t==="UP"&&(o-=1),t==="DOWN"&&(o+=1),t==="LEFT"&&(l-=1),t==="RIGHT"&&(l+=1),o>=0&&o<s&&l>=0&&l<s)return{tileId:ea({face:n,row:o,col:l}),crossesEdge:!1,edgeDirection:a};const c=Vn[n],h=Rc(a),u=Vn[h],p=(r+.5)/s*2-1,d=1-(i+.5)/s*2,g=Mr(Bi(c.right,p),Bi(c.up,d)),v=Mr(g,Bi(a,-_r(g,a))),m=1-1/s,f=Mr(v,Bi(c.normal,m)),y=_r(f,u.right),T=_r(f,u.up),S=Math.max(0,Math.min(s-1,Math.floor((y+1)/2*s))),R=Math.max(0,Math.min(s-1,Math.floor((1-T)/2*s)));return{tileId:ea({face:h,row:R,col:S}),crossesEdge:!0,edgeDirection:a}}function qa(s,e,t){const{face:n}=gn(e),i=[];let r=e;for(let a=0;a<s;a++){const o=ji(s,r,t);if(o.crossesEdge||gn(o.tileId).face!==n)break;i.push(o.tileId),r=o.tileId}return i}function Ya(s,e,t){const n=qa(s,e,t),i=n.length>0?n[n.length-1]:e,r=ji(s,i,t);return{edgeTileId:i,wrappedTileId:r.tileId}}function Pl(s,e,t){return ji(s,e,t).crossesEdge}function ii(s,e,t){var o,l;if(((o=e.energyLink)==null?void 0:o.role)==="lock"){for(const c of t.values())if(c.id!==e.id&&((l=c.energyLink)==null?void 0:l.role)==="key"&&c.energyLink.pairId===e.energyLink.pairId)return{blockerId:c.id,crossEdge:!1,reason:"energy-lock"}}const n=qa(s,e.id,e.dir);for(const c of n)if(t.has(c))return{blockerId:c,crossEdge:!1,reason:"ray"};const{edgeTileId:i,wrappedTileId:r}=Ya(s,e.id,e.dir),a=t.get(r);if(a!=null&&a.guardDir){const c=ji(s,r,a.guardDir);if(c.crossesEdge&&c.tileId===i)return{blockerId:r,crossEdge:!0,reason:"edge-guard"}}return null}function Ll(s){const e=[];s.size!==2&&s.size!==3&&e.push(`Unsupported cube size: ${String(s.size)}`),s.plates.length===0&&e.push("Level must contain at least one plate.");const t=new Map,n=new Map,i=new Map,r=new Map;let a=0,o=0;for(const d of s.plates){if(!Pc(s.size,d.id)){e.push(`Plate "${d.id}" is out of bounds for size ${s.size}.`);continue}if(t.has(d.id)){e.push(`Duplicate plate "${d.id}".`);continue}d.guardDir&&(Pl(s.size,d.id,d.guardDir)||e.push(`Plate "${d.id}" guardDir "${d.guardDir}" is not on a cube boundary edge.`),d.guardDir===d.dir&&e.push(`Plate "${d.id}" guardDir cannot equal slide dir "${d.dir}".`)),d.energyLink&&(d.energyLink.role==="key"?n.set(d.energyLink.pairId,(n.get(d.energyLink.pairId)??0)+1):(i.set(d.energyLink.pairId,(i.get(d.energyLink.pairId)??0)+1),a+=1)),d.armor!==void 0&&(d.armor!==2?e.push(`Plate "${d.id}" has unsupported armor value "${String(d.armor)}".`):o+=1),d.twinPairId!==void 0&&(d.twinPairId!==1&&d.twinPairId!==2?e.push(`Plate "${d.id}" has unsupported twinPairId.`):r.set(d.twinPairId,(r.get(d.twinPairId)??0)+1),(d.energyLink||d.armor!==void 0)&&e.push(`Plate "${d.id}" cannot combine twinPairId with energyLink or armor.`)),t.set(d.id,d)}for(const d of[1,2]){const g=n.get(d)??0,v=i.get(d)??0;g>1&&e.push(`Energy pair ${d} has ${g} keys (expected at most 1).`),(g>0&&v===0||v>0&&g===0)&&e.push(`Energy pair ${d} must have matching key and lock plates.`);const m=r.get(d)??0;m!==0&&m!==2&&e.push(`Twin pair ${d} has ${m} plates (expected 0 or 2).`)}if(e.length>0)return{valid:!1,errors:e,initialFreeCount:0,maxChainDepth:0,crossEdgeGuardCount:0,energyLockCount:0,armoredCount:0,twinPairCount:0};const l=new Set;for(const d of t.values()){const{edgeTileId:g,wrappedTileId:v}=Ya(s.size,d.id,d.dir),m=t.get(v);if(m!=null&&m.guardDir){const f=ji(s.size,v,m.guardDir);f.crossesEdge&&f.tileId===g&&l.add(m.id)}}const c=new Map(t);let h=0,u=0;for(;c.size>0;){const d=[];for(const g of c.values())ii(s.size,g,c)===null&&d.push(g.id);if(d.length===0){e.push("Level contains a blocking deadlock/cycle and is unsolvable.");break}h+=1,h===1&&(u=d.length);for(const g of d)c.delete(g)}const p=((r.get(1)??0)===2?1:0)+((r.get(2)??0)===2?1:0);return{valid:e.length===0,errors:e,initialFreeCount:u,maxChainDepth:h,crossEdgeGuardCount:l.size,energyLockCount:a,armoredCount:o,twinPairCount:p}}class Dc{constructor(){w(this,"level",null);w(this,"platesById",new Map);w(this,"attached",new Map);w(this,"states",new Map);w(this,"armorRemaining",new Map);w(this,"initialOutFaces",new Set);w(this,"completedFaces",new Set);w(this,"undoStack",[]);w(this,"moveCount",0)}loadLevel(e){const t=Ll(e);if(!t.valid)throw new Error(`Invalid level ${e.id} ("${e.name}"): ${t.errors.join("; ")}`);this.level=e,this.resetInternal()}resetInternal(){if(!this.level)throw new Error("No level loaded.");const{plates:e}=this.level;this.platesById.clear(),this.attached.clear(),this.states.clear(),this.armorRemaining.clear(),this.initialOutFaces.clear(),this.completedFaces.clear(),this.undoStack=[],this.moveCount=0;for(const t of e)this.platesById.set(t.id,t),this.attached.set(t.id,t),this.states.set(t.id,"attached"),this.armorRemaining.set(t.id,t.armor??1),this.initialOutFaces.add(gn(t.id).face)}getBlocker(e){if(!this.level)return null;const t=this.attached.get(e);return t?ii(this.level.size,t,this.attached):null}isTileFree(e){if(!this.level)return!1;const t=this.attached.get(e);return t?ii(this.level.size,t,this.attached)===null:!1}pushTile(e){var v,m;if(!this.level||this.attached.size===0)return{status:"ignored",tileId:e};const t=this.attached.get(e);if(!t)return{status:"ignored",tileId:e};const n=ii(this.level.size,t,this.attached);if(n)return{status:"blocked",tileId:e,dir:t.dir,blockerId:n.blockerId,crossEdge:n.crossEdge,reason:n.reason};const i=this.armorRemaining.get(e)??1;if(i>1){const f=i-1;return this.armorRemaining.set(e,f),this.undoStack.push({kind:"crack",tileId:e}),this.moveCount+=1,{status:"cracked",tileId:e,dir:t.dir,remainingArmor:f}}const r=[];for(const f of this.attached.values())f.id!==e&&ii(this.level.size,f,this.attached)!==null&&r.push(f.id);const a=[{tileId:e,prevArmor:i}],o=[t],l=[];if(this.attached.delete(e),this.states.set(e,"removed"),t.twinPairId!==void 0){for(const f of this.attached.values())if(f.id!==e&&f.twinPairId===t.twinPairId&&(this.armorRemaining.get(f.id)??1)===1&&ii(this.level.size,f,this.attached)===null){this.attached.delete(f.id),this.states.set(f.id,"removed"),a.push({tileId:f.id,prevArmor:1}),o.push(f),l.push(f.id);break}}const c=new Set;for(const f of o)if(((v=f.energyLink)==null?void 0:v.role)==="key"){const y=f.energyLink.pairId;for(const T of this.attached.values())((m=T.energyLink)==null?void 0:m.role)==="lock"&&T.energyLink.pairId===y&&c.add(T.id)}const h=[...c];this.undoStack.push({kind:"push",removed:a}),this.moveCount+=1;let u=null;const p=[];for(const f of o){const y=gn(f.id).face;this.initialOutFaces.has(y)&&this.isFaceEmpty(y)&&!this.completedFaces.has(y)&&(this.completedFaces.add(y),u===null?u=y:p.push(y))}const d=this.attached.size===0,g=r.filter(f=>{const y=this.attached.get(f);return y?ii(this.level.size,y,this.attached)===null:!1});return{status:"pushed",tileId:e,dir:t.dir,faceCompleted:u,...p.length>0?{additionalCompletedFaces:p}:{},levelCompleted:d,newlyFreed:g,unlockedLockIds:h,...l.length>0?{linkedRemovedIds:l}:{}}}undo(){if(!this.level||this.undoStack.length===0||this.attached.size===0)return{undoneTileId:null,undoneTileIds:[],restoredCrackTileId:null,snapshot:this.getSnapshot()};const e=this.undoStack.pop();if(this.moveCount=Math.max(0,this.moveCount-1),e.kind==="crack")return this.armorRemaining.set(e.tileId,2),{undoneTileId:e.tileId,undoneTileIds:[],restoredCrackTileId:e.tileId,snapshot:this.getSnapshot()};const t=[];for(const n of e.removed){const i=this.platesById.get(n.tileId);i&&(this.attached.set(n.tileId,i),this.states.set(n.tileId,"attached"),this.armorRemaining.set(n.tileId,n.prevArmor),this.completedFaces.delete(gn(n.tileId).face),t.push(n.tileId))}return{undoneTileId:t[0]??null,undoneTileIds:t,restoredCrackTileId:null,snapshot:this.getSnapshot()}}reset(){return this.resetInternal(),this.getSnapshot()}isFaceEmpty(e){for(const t of this.attached.values())if(gn(t.id).face===e)return!1;return!0}getSnapshot(){if(!this.level)throw new Error("No level loaded.");const e={};for(const[n,i]of this.states.entries())e[n]=i;const t={};for(const[n,i]of this.armorRemaining.entries())t[n]=i;return{levelId:this.level.id,levelName:this.level.name,size:this.level.size,plates:this.level.plates,states:e,armorRemaining:t,remainingOut:this.attached.size,totalOut:this.level.plates.length,moveCount:this.moveCount,canUndo:this.undoStack.length>0&&this.attached.size>0,completed:this.attached.size===0,completedFaces:[...this.completedFaces]}}}function Fc(s){const e=s.plates.filter(i=>i.armor===2).length,t=s.plates.length+e,n=Math.max(2.6,t*(s.size===2?.85:.98));return{goldMs:Math.round(n*1e3),silverMs:Math.round(n*1480),bronzeMs:Math.round(n*2200)}}function Uc(s,e){const t=Fc(s);return e<=t.goldMs?"gold":e<=t.silverMs?"silver":"bronze"}function po(s){switch(s){case"gold":return 3;case"silver":return 2;case"bronze":return 1;default:return 0}}function Nc(s,e){return po(s)>=po(e)?s??null:e??null}function Il(s){const e=Math.max(0,Math.ceil(s)),t=Math.floor(e/60),n=e%60;return`${t}:${String(n).padStart(2,"0")}`}class Oc{constructor(){w(this,"limitSec",null);w(this,"remainingSec",null);w(this,"state","idle")}configure(e){if(e===null||!Number.isFinite(e)||e<=0){this.limitSec=null,this.remainingSec=null,this.state="idle";return}this.limitSec=e,this.remainingSec=e,this.state="idle"}start(){this.limitSec===null||this.remainingSec===null||(this.state==="idle"||this.state==="paused")&&(this.state="running")}pause(){this.state==="running"&&(this.state="paused")}resume(){this.state==="paused"&&(this.state="running")}stop(){this.state="stopped"}tick(e){return this.state!=="running"||this.remainingSec===null||e<=0?!1:(this.remainingSec=Math.max(0,this.remainingSec-e),this.remainingSec<=0?(this.remainingSec=0,this.state="expired",!0):!1)}addTime(e){this.limitSec===null||e<=0||(this.remainingSec=(this.remainingSec??0)+e,this.state="running")}isTimed(){return this.limitSec!==null}isExpired(){return this.state==="expired"}getRemainingSec(){return this.remainingSec}getLimitSec(){return this.limitSec}getState(){return this.state}}function mo(s){const e=Math.max(0,Math.round(s)),t=Math.round(e/10),n=t%100,i=Math.floor(t/100),r=Math.floor(i/60),a=i%60,o=String(n).padStart(2,"0");return r===0?`${a}.${o}s`:`${r}:${String(a).padStart(2,"0")}.${o}`}class Bc{constructor(){w(this,"elapsedMs",0);w(this,"state","idle")}reset(){this.elapsedMs=0,this.state="idle"}start(){this.elapsedMs=0,this.state="running"}pause(){this.state==="running"&&(this.state="paused")}resume(){this.state==="paused"&&(this.state="running")}stop(){this.state="stopped"}tick(e){this.state!=="running"||!Number.isFinite(e)||e<=0||(this.elapsedMs+=e*1e3)}getElapsedMs(){return Math.round(this.elapsedMs)}isRunning(){return this.state==="running"}}const Dl=["UP","DOWN","LEFT","RIGHT"],go=new Map;function kc(s){const e=go.get(s);if(e)return e;const t=Lc(s),n=new Map,i=new Map,r=new Map;for(const o of t){n.set(o,gn(o).face);const l={},c=[];for(const h of Dl){const u=qa(s,o,h),p=Ya(s,o,h);l[h]={ray:u,edgeTileId:p.edgeTileId,wrappedTileId:p.wrappedTileId},Pl(s,o,h)&&c.push({dir:h,seamTarget:ji(s,o,h).tileId})}i.set(o,l),r.set(o,c)}const a={allCells:t,faceOf:n,cellDirs:i,boundaryGuards:r};return go.set(s,a),a}function zc(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function sr(s,e){for(let t=s.length-1;t>0;t--){const n=Math.floor(e()*(t+1));[s[t],s[n]]=[s[n],s[t]]}return s}function rr(s,e,t){const n=s.cellDirs.get(e.id)[e.dir];for(let r=0;r<n.ray.length;r++)if(t.has(n.ray[r]))return!0;const i=t.get(n.wrappedTileId);if(i!=null&&i.guardDir){const r=s.cellDirs.get(i.id)[i.guardDir];if(r.ray.length===0&&r.wrappedTileId===n.edgeTileId)return!0}return!1}function dr(s){const e=[...s.plates].sort((t,n)=>t.id.localeCompare(n.id)).map(t=>{const n=t.guardDir?`+${t.guardDir}`:"",i=t.energyLink?`+${t.energyLink.role[0].toUpperCase()}${t.energyLink.pairId}`:"",r=t.armor?`+A${t.armor}`:"",a=t.twinPairId?`+T${t.twinPairId}`:"";return`${t.id}:${t.dir}${n}${i}${r}${a}`}).join(",");return`${s.size}|${e}`}function Gc(s,e){const t=new Map(e),n=new Map;let i=0;for(;t.size>0;){i+=1;const r=[];for(const a of t.values())rr(s,a,t)||r.push(a.id);if(r.length===0)break;for(const a of r)n.set(a,i),t.delete(a)}return n}function Hc(s,e,t,n,i){if(t<=0&&n<=0)return;const r=Gc(s,e),a=Math.min(2,Math.max(0,n));for(let o=1;o<=a;o++){const l=o,c=[...e.values()].filter(v=>!v.energyLink&&v.armor===void 0&&v.twinPairId===void 0);if(c.length<2)break;sr(c,i);const h=c[0],u=r.get(h.id)??1,p=s.faceOf.get(h.id),g=c.slice(1).sort((v,m)=>{const f=(s.faceOf.get(v.id)!==p?4:0)-Math.abs((r.get(v.id)??1)-u);return(s.faceOf.get(m.id)!==p?4:0)-Math.abs((r.get(m.id)??1)-u)-f})[0];if(!g)break;e.set(h.id,{...h,twinPairId:l}),e.set(g.id,{...g,twinPairId:l})}if(t>0){const o=[...e.values()].filter(c=>!c.energyLink&&c.twinPairId===void 0&&c.armor===void 0);sr(o,i),o.sort((c,h)=>(r.get(c.id)??9)-(r.get(h.id)??9));const l=o.slice(0,Math.min(t,o.length));for(const c of l)e.set(c.id,{...c,armor:2})}}function Vc(s,e,t,n,i){const r=new Map(e),a=new Map;let o=0,l=0;for(;r.size>0;){o+=1;const u=[];for(const p of r.values())rr(s,p,r)||u.push(p.id);if(u.length===0)break;o===1&&(l=u.length);for(const p of u)a.set(p,o),r.delete(p)}let c=l;const h=Math.min(2,t);for(let u=1;u<=h;u++){const p=u,d=[...e.values()].filter(P=>!P.energyLink);if(d.length<2)break;const g=d.filter(P=>(a.get(P.id)??99)===1),v=d.filter(P=>(a.get(P.id)??99)<=2),m=g.length>0?g:v;if(m.length===0)break;const f=m[Math.floor(i()*m.length)],y=a.get(f.id)??1,T=s.faceOf.get(f.id),S=d.filter(P=>{if(P.id===f.id)return!1;const b=a.get(P.id)??1;return y===1&&b===1&&c-1>=n.minFree?!0:b>y});if(S.length===0)break;const R=S.filter(P=>s.faceOf.get(P.id)!==T),L=R.length>0?R:S,A=L[Math.floor(i()*L.length)];(a.get(A.id)??1)===1&&(c-=1),e.set(f.id,{...f,energyLink:{role:"key",pairId:p}}),e.set(A.id,{...A,energyLink:{role:"lock",pairId:p}})}}function Fl(s){var n;const e=kc(s.size),t=400;for(let i=0;i<t;i++){const r=zc(s.seed*2654435761+i*1013904223>>>0),a=new Map,o=new Set(e.allCells);let l=new Set;const c=new Map;let h=0,u=!1;for(;a.size<s.plateCount;){const v=s.plateCount-a.size,m=sr([...o],r),f=s.size===3?22:m.length,y=m.slice(0,f),T=l.size>s.maxFree||v<=5&&l.size>s.maxFree,S=s.allowEdgeGuards&&h<s.minEdgeGuards,R=[...a.values()];let L=null,A=-1/0;const P=[];for(const H of y){const B=e.cellDirs.get(H),X=e.boundaryGuards.get(H);let U=0,$=0;for(let N=0;N<R.length;N++){const Z=R[N];e.cellDirs.get(Z.id)[Z.dir].ray.includes(H)&&($+=1,l.has(Z.id)&&(U+=1))}const z=sr([...Dl],r);for(const N of z){const Z={id:H,dir:N};if(rr(e,Z,a))continue;const te=B[N];let le=!1;for(let Ke=0;Ke<te.ray.length;Ke++)if(o.has(te.ray[Ke])){le=!0;break}!le&&s.allowEdgeGuards&&o.has(te.wrappedTileId)&&(le=!0);let Ee,Pe=0,Y=0;if(s.allowEdgeGuards){let Ke=0;for(const He of X){if(He.dir===N)continue;let we=0,C=0;for(let tt=0;tt<R.length;tt++){const Fe=R[tt];e.cellDirs.get(Fe.id)[Fe.dir].edgeTileId===He.seamTarget&&(C+=1,l.has(Fe.id)&&(we+=1))}if(C>0){const tt=we*10+C*3;tt>Ke&&(Ke=tt,Ee=He.dir,Pe=we,Y=C)}}}const ee=Ee!==void 0&&(S||r()<.35||Pe>0),ge=ee?{id:H,dir:N,guardDir:Ee}:Z,ne=U+(ee?Pe:0),Se=$+(ee?Y:0);let Ue=r()*2.2;Ue+=ne*(T?20:10),Ue+=Se*3,!le&&v>2?Ue-=l.size>=s.minFree?22:4:le&&(Ue+=6),ee&&S&&(Ue+=14),a.size>=1&&Se===0&&l.size>=s.minFree&&(Ue-=10);const Ce=e.faceOf.get(H);l.size<s.maxFree&&a.size>=3&&(c.get(Ce)??0)===0&&(Ue+=1.5),(P.length<3||Ue>A-3)&&(P.push({plate:ge,score:Ue}),Ue>A&&(A=Ue,L=ge))}}if(!L){u=!0;break}P.sort((H,B)=>B.score-H.score);const b=P[Math.floor(r()*Math.min(2,P.length))].plate;a.set(b.id,b),o.delete(b.id);const M=e.faceOf.get(b.id);c.set(M,(c.get(M)??0)+1),b.guardDir&&(h+=1);const I=new Set;for(const H of a.values())rr(e,H,a)||I.add(H.id);l=I}if(u||a.size<s.plateCount||l.size<s.minFree||l.size>s.maxFree)continue;s.allowEnergyLocks&&(s.minEnergyLocks??0)>0&&Vc(e,a,s.minEnergyLocks??1,{minFree:s.minFree,maxFree:s.maxFree},r),Hc(e,a,s.armorCount??0,s.twinPairCount??0,r);const p={id:s.id,key:s.key,name:s.name,size:s.size,timeLimitSec:s.timeLimitSec,...s.isBonus?{isBonus:!0}:{},...s.rushBonusSec?{rushBonusSec:s.rushBonusSec}:{},plates:[...a.values()]},d=Ll(p);if(!d.valid||d.initialFreeCount<s.minFree||d.initialFreeCount>s.maxFree||d.maxChainDepth<s.minDepth||d.crossEdgeGuardCount<s.minEdgeGuards||d.energyLockCount<(s.minEnergyLocks??0)||d.armoredCount<(s.armorCount??0)||d.twinPairCount<(s.twinPairCount??0))continue;const g=dr(p);if(!((n=s.excludeSignatures)!=null&&n.has(g)))return p}throw new Error(`Failed to generate V2 level ${s.id} ("${s.name}") within ${t} attempts.`)}const Yn={extraTimeSec:20,warningThresholdSec:10},Ul=[{id:1,key:"lvl2-premier-glissement",name:"Premier Glissement",size:2,plates:[{id:"PZ:0:0",dir:"RIGHT"},{id:"PZ:0:1",dir:"RIGHT"},{id:"PZ:1:1",dir:"UP"}]},{id:2,key:"lvl2-double-voie",name:"Double Voie",size:2,plates:[{id:"PZ:0:0",dir:"RIGHT"},{id:"PZ:0:1",dir:"DOWN"},{id:"PZ:1:1",dir:"DOWN"},{id:"PX:0:0",dir:"DOWN"},{id:"PX:1:0",dir:"DOWN"}]},{id:3,key:"lvl2-tour-du-cube",name:"Tour du Cube",size:2,plates:[{id:"PZ:0:0",dir:"DOWN"},{id:"PZ:1:0",dir:"RIGHT"},{id:"PZ:1:1",dir:"RIGHT"},{id:"PX:0:1",dir:"LEFT"},{id:"PY:1:0",dir:"RIGHT"},{id:"NX:0:1",dir:"LEFT"}]},{id:4,key:"lvl2-premier-chrono",name:"Premier Chrono",size:2,timeLimitSec:42,plates:[{id:"PZ:0:0",dir:"RIGHT"},{id:"PZ:0:1",dir:"DOWN"},{id:"PZ:1:1",dir:"RIGHT"},{id:"PX:0:0",dir:"RIGHT"},{id:"PX:0:1",dir:"DOWN"},{id:"PX:1:1",dir:"LEFT"},{id:"PY:1:0",dir:"RIGHT"},{id:"PY:1:1",dir:"UP"}]},{id:5,key:"lvl2-cadence",name:"Cadence",size:2,timeLimitSec:45,plates:[{id:"PZ:0:0",dir:"DOWN"},{id:"PZ:1:0",dir:"RIGHT"},{id:"PZ:1:1",dir:"UP"},{id:"PZ:0:1",dir:"RIGHT"},{id:"PX:0:0",dir:"DOWN"},{id:"PX:1:0",dir:"RIGHT"},{id:"PY:0:1",dir:"DOWN"},{id:"PY:1:1",dir:"LEFT"},{id:"PY:1:0",dir:"UP"},{id:"NX:1:1",dir:"RIGHT"}]}],Wc=["Impulsion","Alignement","Prisme","Traction","Déclic","Horizon 3D","Matrice","Relais","Tension","Flux","Butée d'Arête","Verrou Croisé","Spirale","Noyau","Respiration","Résonance","Équilibre","Secteur","Vortex","Pause Azur","Catalyse","Mirage","Synapse","Polarité","Souffle Néon","Orbital","Torsion","Parallaxe","Cortex","Clairière","Distorsion","Magnétite","Astrolabe","Séquence","Accalmie","Nébuleuse","Photon","Néodyme","Éclipse","Oxygène","Pulsation","Surcharge","Hyperion","Quasar","Intervalle","Coupole","Périgée","Strate","Éther","Sérénité","Solstice","Aurore","Chronos","Oscillation","Palier","Alchimie","Symétrie","Liaison","Turbulence","Lueur Calme","Titan","Infinité","Méridien","Ascension","Souffle","Vecteur","Spectre","Transcendance","Éternité","Reflux","Nova","Apex","Convergence","Horizon Bleu","Pause Solaire","Cascade","Fusion","Zénith","Prélude","Calme","Supernova","Gravité","Sillage","Monolithe","Éclat","Dynamo","Fractale","Astre","Vitesse","Élan","Paradoxe","Système","Oméga","Avant-Dernier","Singularité"];function Xc(){const s=[];for(let e=6;e<=100;e++){const t=Wc[e-6]??`Noyau ${e}`,n=e>=20&&e<=95&&e%5===0;if(e<=10){const i=9+(e-6),r=4.4-(e-6)*.14;s.push({id:e,name:t,size:2,plateCount:i,allowEdgeGuards:!1,minEdgeGuards:0,minFree:2,maxFree:5,minDepth:2,allowEnergyLocks:!1,minEnergyLocks:0,timeLimitSec:Math.max(40,Math.round(i*r))})}else if(e<=15){const i=e-11,r=10+i*2,a=4.2-i*.16;s.push({id:e,name:t,size:3,plateCount:r,allowEdgeGuards:!1,minEdgeGuards:0,minFree:2,maxFree:6,minDepth:3,allowEnergyLocks:!1,minEnergyLocks:0,timeLimitSec:Math.max(44,Math.round(r*a))})}else{const i=(e-16)/84;let r;e===100?r=34:n?r=Math.round(13+i*9):r=Math.min(32,Math.round(12+i*20));const a=n?1:Math.min(7,Math.max(2,Math.round(2+i*5))),o=n?2.65-i*.45:3.85-i*2.09,l=Math.max(24,Math.round(r*o)),c=e>=31,h=c?e>=61&&!n?2:1:0;s.push({id:e,name:t,size:3,plateCount:r,allowEdgeGuards:!0,minEdgeGuards:a,minFree:n?2:1,maxFree:n?4:Math.max(3,Math.round(4-i)),minDepth:n?3:Math.min(7,4+Math.floor(i*3)),allowEnergyLocks:c,minEnergyLocks:h,timeLimitSec:l})}}return s}const qc=Xc(),ar=new Set(Ul.map(dr)),Yc=100,$c=qc.map(s=>{const e=Fl({id:s.id,key:`lvl2-gen-${s.id}`,name:s.name,size:s.size,seed:22e3+s.id*179,plateCount:s.plateCount,allowEdgeGuards:s.allowEdgeGuards,minEdgeGuards:s.minEdgeGuards,minFree:s.minFree,maxFree:s.maxFree,minDepth:s.minDepth,allowEnergyLocks:s.allowEnergyLocks,minEnergyLocks:s.minEnergyLocks,timeLimitSec:s.timeLimitSec,excludeSignatures:ar});return ar.add(dr(e)),e}),Zc=["Secteur Alpha","Blindage","Bouclier Néon","Impact ×2","Brèche","Titane Pur","Réplique","Double Impact","Bastion","Onde de Choc","Verrou Titan","Surcharge ×2","Armure Azur","Tension Pure","Overclock","Synchro","Résonance ×2","Effet Domino","Jumelles","Harmonie","Miroir Néon","Lien Astral","Dualité","Transfert","Cascade Twin","Symbiose","Pulsar Dual","Phase II","Arc Jumeau","Connexion","Rush Init","Nitro","Accélération","Chrono+1.5","Turbo Flux","Survoltage","HyperVitesse","Éclair Noir","Cadence Max","Fulgurance","Nova Rush","Tempête","Apex Overdrive","Horizon Zéro","Sillage Or","Collision","Translucide","Étoile Noire","Ultima","Apothéose"];function Kc(){const s=[];for(let e=101;e<=150;e++){const t=e-101,n=Zc[t]??`Bonus ${e}`,i=t/49,r=e<=115,a=e>=116&&e<=130,o=e>=131,l=e===150?32:Math.min(31,Math.round(20+i*11)),c=r?Math.min(6,3+Math.floor(t/4)):a?Math.min(5,2+Math.floor((e-116)/5)):Math.min(6,3+Math.floor((e-131)/6)),h=r?0:a?e>=123?2:1:2,u=Math.min(6,3+Math.floor(i*3)),p=e>=140||a&&e>=126?2:1,d=o?1.5:void 0,g=o?Math.max(16,21-Math.floor((e-131)/4)):Math.max(30,Math.round((l+c)*(2.25-i*.45)));s.push({id:e,name:n,plateCount:l,minEdgeGuards:u,minEnergyLocks:p,armorCount:c,twinPairCount:h,rushBonusSec:d,timeLimitSec:g})}return s}const jc=Kc().map(s=>{const e=Fl({id:s.id,key:`lvl2-bonus-${s.id}`,name:s.name,size:3,seed:45e3+s.id*193,plateCount:s.plateCount,allowEdgeGuards:!0,minEdgeGuards:s.minEdgeGuards,minFree:2,maxFree:4,minDepth:4,allowEnergyLocks:!0,minEnergyLocks:s.minEnergyLocks,armorCount:s.armorCount,twinPairCount:s.twinPairCount,isBonus:!0,rushBonusSec:s.rushBonusSec,timeLimitSec:s.timeLimitSec,excludeSignatures:ar});return ar.add(dr(e)),e}),Lt=[...Ul,...$c,...jc],Ss={id:"neo-pulse",name:"Cyan Glacé",backgroundTop:"#070A12",backgroundBottom:"#101626",chassisColor:"#121722",chassisRoughness:.22,chassisMetalness:.82,frameTrimColor:"#252F45",frameTrimEmissive:"#38F2FF",tileInTint:"#0D121D",facePalette:{PZ:"#38F2FF",PX:"#58D6FF",NX:"#9D7BFF",PY:"#5CFFE1",NY:"#6DA8FF",NZ:"#B388FF"},corePrimary:"#2EEBFF",coreSecondary:"#62B8FF",coreDeep:"#04243A",plateMetalColor:"#0B101A",tileRoughness:.12,tileClearcoat:1,tileClearcoatRoughness:.06,emissiveIntensityOut:.06,emissiveIntensityIn:.02,latchBodyColor:"#252F45",latchTipEmissive:1,faceGlowColor:"#38F2FF"},Jc={...Ss,id:"cyber-circuit",name:"Circuit Néon",facePalette:{PZ:"#24E8FF",PX:"#52FFD8",NX:"#38D6FF",PY:"#7CFFE8",NY:"#45B8FF",NZ:"#5EEBFF"},corePrimary:"#24E8FF",coreSecondary:"#52FFD8",coreDeep:"#052A36",plateMetalColor:"#101622",hasCircuitOverlay:!0,frameTrimEmissive:"#24E8FF",faceGlowColor:"#24E8FF"},Qc={...Ss,id:"solar-obsidian",name:"Or Obsidienne",facePalette:{PZ:"#FFB638",PX:"#FF9238",NX:"#FFD36B",PY:"#FFE08A",NY:"#FF7D2E",NZ:"#FFB054"},corePrimary:"#FFB638",coreSecondary:"#FF6E2E",coreDeep:"#331804",plateMetalColor:"#100E12",frameTrimEmissive:"#FFB638",faceGlowColor:"#FFB638"},eh={...Ss,id:"astral-prism",name:"Prisme Violet",facePalette:{PZ:"#34F0FF",PX:"#C46BFF",NX:"#5CE8FF",PY:"#D48CFF",NY:"#8278FF",NZ:"#E3A4FF"},corePrimary:"#B85CFF",coreSecondary:"#2EEBFF",coreDeep:"#1A0B3B",plateMetalColor:"#11101C",frameTrimEmissive:"#B85CFF",faceGlowColor:"#B85CFF"},th=[Ss,Jc,Qc,eh];function vo(s){return th.find(e=>e.id===s)??Ss}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $a="174",nh=0,_o=1,ih=2,Nl=1,sh=2,wn=3,Xn=0,Rt=1,Qt=2,Rn=0,zi=1,ht=2,Mo=3,xo=4,rh=5,oi=100,ah=101,oh=102,lh=103,ch=104,hh=200,uh=201,dh=202,fh=203,ta=204,na=205,ph=206,mh=207,gh=208,vh=209,_h=210,Mh=211,xh=212,Sh=213,yh=214,ia=0,sa=1,ra=2,Vi=3,aa=4,oa=5,la=6,ca=7,Ol=0,Th=1,bh=2,Wn=0,Bl=1,kl=2,zl=3,Za=4,Gl=5,Hl=6,Vl=7,Wl=300,Wi=301,Xi=302,ha=303,ua=304,fr=306,hi=1e3,ui=1001,da=1002,dn=1003,Eh=1004,bs=1005,vn=1006,xr=1007,di=1008,In=1009,Xl=1010,ql=1011,_s=1012,Ka=1013,fi=1014,An=1015,_n=1016,ja=1017,Ja=1018,qi=1020,Yl=35902,$l=1021,Zl=1022,un=1023,Kl=1024,jl=1025,Gi=1026,Yi=1027,Jl=1028,Qa=1029,Ql=1030,eo=1031,to=1033,js=33776,Js=33777,Qs=33778,er=33779,fa=35840,pa=35841,ma=35842,ga=35843,va=36196,_a=37492,Ma=37496,xa=37808,Sa=37809,ya=37810,Ta=37811,ba=37812,Ea=37813,wa=37814,Aa=37815,Ca=37816,Ra=37817,Pa=37818,La=37819,Ia=37820,Da=37821,tr=36492,Fa=36494,Ua=36495,ec=36283,Na=36284,Oa=36285,Ba=36286,wh=3200,Ah=3201,tc=0,Ch=1,Hn="",Ct="srgb",$i="srgb-linear",or="linear",at="srgb",Mi=7680,So=519,Rh=512,Ph=513,Lh=514,nc=515,Ih=516,Dh=517,Fh=518,Uh=519,ka=35044,yo="300 es",Cn=2e3,lr=2001;class Ji{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let To=1234567;const ms=Math.PI/180,Ms=180/Math.PI;function Pn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(It[s&255]+It[s>>8&255]+It[s>>16&255]+It[s>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]).toLowerCase()}function qe(s,e,t){return Math.max(e,Math.min(t,s))}function no(s,e){return(s%e+e)%e}function Nh(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Oh(s,e,t){return s!==e?(t-s)/(e-s):0}function gs(s,e,t){return(1-t)*s+t*e}function Bh(s,e,t,n){return gs(s,e,1-Math.exp(-t*n))}function kh(s,e=1){return e-Math.abs(no(s,e*2)-e)}function zh(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Gh(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Hh(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Vh(s,e){return s+Math.random()*(e-s)}function Wh(s){return s*(.5-Math.random())}function Xh(s){s!==void 0&&(To=s);let e=To+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qh(s){return s*ms}function Yh(s){return s*Ms}function $h(s){return(s&s-1)===0&&s!==0}function Zh(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Kh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function jh(s,e,t,n,i){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),p=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*p,o*c);break;case"YZY":s.set(l*p,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*p,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function hn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ot(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ge={DEG2RAD:ms,RAD2DEG:Ms,generateUUID:Pn,clamp:qe,euclideanModulo:no,mapLinear:Nh,inverseLerp:Oh,lerp:gs,damp:Bh,pingpong:kh,smoothstep:zh,smootherstep:Gh,randInt:Hh,randFloat:Vh,randFloatSpread:Wh,seededRandom:Xh,degToRad:qh,radToDeg:Yh,isPowerOfTwo:$h,ceilPowerOfTwo:Zh,floorPowerOfTwo:Kh,setQuaternionFromProperEuler:jh,normalize:ot,denormalize:hn};class Re{constructor(e=0,t=0){Re.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ve{constructor(e,t,n,i,r,a,o,l,c){Ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],d=n[5],g=n[8],v=i[0],m=i[3],f=i[6],y=i[1],T=i[4],S=i[7],R=i[2],L=i[5],A=i[8];return r[0]=a*v+o*y+l*R,r[3]=a*m+o*T+l*L,r[6]=a*f+o*S+l*A,r[1]=c*v+h*y+u*R,r[4]=c*m+h*T+u*L,r[7]=c*f+h*S+u*A,r[2]=p*v+d*y+g*R,r[5]=p*m+d*T+g*L,r[8]=p*f+d*S+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,p=o*l-h*r,d=c*r-a*l,g=t*u+n*p+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(o*n-i*a)*v,e[3]=p*v,e[4]=(h*t-i*l)*v,e[5]=(i*r-o*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Sr.makeScale(e,t)),this}rotate(e){return this.premultiply(Sr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Sr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Sr=new Ve;function ic(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function cr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Jh(){const s=cr("canvas");return s.style.display="block",s}const bo={};function si(s){s in bo||(bo[s]=!0,console.warn(s))}function Qh(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function eu(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function tu(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Eo=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wo=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nu(){const s={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===at&&(i.r=Ln(i.r),i.g=Ln(i.g),i.b=Ln(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===at&&(i.r=Hi(i.r),i.g=Hi(i.g),i.b=Hi(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hn?or:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[$i]:{primaries:e,whitePoint:n,transfer:or,toXYZ:Eo,fromXYZ:wo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:at,toXYZ:Eo,fromXYZ:wo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),s}const Qe=nu();function Ln(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Hi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let xi;class iu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{xi===void 0&&(xi=cr("canvas")),xi.width=e.width,xi.height=e.height;const n=xi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=xi}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=cr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ln(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ln(t[n]/255)*255):t[n]=Ln(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let su=0;class io{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:su++}),this.uuid=Pn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(yr(i[a].image)):r.push(yr(i[a]))}else r=yr(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function yr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?iu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ru=0;class zt extends Ji{constructor(e=zt.DEFAULT_IMAGE,t=zt.DEFAULT_MAPPING,n=ui,i=ui,r=vn,a=di,o=un,l=In,c=zt.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=Pn(),this.name="",this.source=new io(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hi:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hi:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=Wl;zt.DEFAULT_ANISOTROPY=1;class lt{constructor(e=0,t=0,n=0,i=1){lt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],u=l[8],p=l[1],d=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,S=(d+1)/2,R=(f+1)/2,L=(h+p)/4,A=(u+v)/4,P=(g+m)/4;return T>S&&T>R?T<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(T),i=L/n,r=A/n):S>R?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=L/i,r=P/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=A/r,i=P/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-v)/y,this.z=(p-h)/y,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class au extends Ji{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new zt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new io(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class tn extends au{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class sc extends zt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=dn,this.minFilter=dn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ou extends zt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=dn,this.minFilter=dn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const p=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=p,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==p||c!==d||h!==g){let m=1-o;const f=l*p+c*d+h*g+u*v,y=f>=0?1:-1,T=1-f*f;if(T>Number.EPSILON){const R=Math.sqrt(T),L=Math.atan2(R,f*y);m=Math.sin(m*L)/R,o=Math.sin(o*L)/R}const S=o*y;if(l=l*m+p*S,c=c*m+d*S,h=h*m+g*S,u=u*m+v*S,m===1-o){const R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],p=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*d-c*p,e[t+1]=l*g+h*p+c*u-o*d,e[t+2]=c*g+h*d+o*p-l*u,e[t+3]=h*g-o*u-l*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),p=l(n/2),d=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=p*h*u+c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u-p*d*g;break;case"YXZ":this._x=p*h*u+c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u+p*d*g;break;case"ZXY":this._x=p*h*u-c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u-p*d*g;break;case"ZYX":this._x=p*h*u-c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u+p*d*g;break;case"YZX":this._x=p*h*u+c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u-p*d*g;break;case"XZY":this._x=p*h*u-c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u+p*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],p=n+o+u;if(p>0){const d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=a*u+this._w*p,this._x=n*u+this._x*p,this._y=i*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ao.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ao.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tr.copy(this).projectOnVector(e),this.sub(Tr)}reflect(e){return this.sub(Tr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Tr=new D,Ao=new pi;class ys{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,rn):rn.fromBufferAttribute(r,a),rn.applyMatrix4(e.matrixWorld),this.expandByPoint(rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Es.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Es.copy(n.boundingBox)),Es.applyMatrix4(e.matrixWorld),this.union(Es)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rn),rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rs),ws.subVectors(this.max,rs),Si.subVectors(e.a,rs),yi.subVectors(e.b,rs),Ti.subVectors(e.c,rs),Fn.subVectors(yi,Si),Un.subVectors(Ti,yi),$n.subVectors(Si,Ti);let t=[0,-Fn.z,Fn.y,0,-Un.z,Un.y,0,-$n.z,$n.y,Fn.z,0,-Fn.x,Un.z,0,-Un.x,$n.z,0,-$n.x,-Fn.y,Fn.x,0,-Un.y,Un.x,0,-$n.y,$n.x,0];return!br(t,Si,yi,Ti,ws)||(t=[1,0,0,0,1,0,0,0,1],!br(t,Si,yi,Ti,ws))?!1:(As.crossVectors(Fn,Un),t=[As.x,As.y,As.z],br(t,Si,yi,Ti,ws))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const xn=[new D,new D,new D,new D,new D,new D,new D,new D],rn=new D,Es=new ys,Si=new D,yi=new D,Ti=new D,Fn=new D,Un=new D,$n=new D,rs=new D,ws=new D,As=new D,Zn=new D;function br(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Zn.fromArray(s,r);const o=i.x*Math.abs(Zn.x)+i.y*Math.abs(Zn.y)+i.z*Math.abs(Zn.z),l=e.dot(Zn),c=t.dot(Zn),h=n.dot(Zn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const lu=new ys,as=new D,Er=new D;class pr{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):lu.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;as.subVectors(e,this.center);const t=as.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(as,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Er.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(as.copy(e.center).add(Er)),this.expandByPoint(as.copy(e.center).sub(Er))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Sn=new D,wr=new D,Cs=new D,Nn=new D,Ar=new D,Rs=new D,Cr=new D;class so{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Sn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sn.copy(this.origin).addScaledVector(this.direction,t),Sn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){wr.copy(e).add(t).multiplyScalar(.5),Cs.copy(t).sub(e).normalize(),Nn.copy(this.origin).sub(wr);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Cs),o=Nn.dot(this.direction),l=-Nn.dot(Cs),c=Nn.lengthSq(),h=Math.abs(1-a*a);let u,p,d,g;if(h>0)if(u=a*l-o,p=a*o-l,g=r*h,u>=0)if(p>=-g)if(p<=g){const v=1/h;u*=v,p*=v,d=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+c);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(wr).addScaledVector(Cs,p),d}intersectSphere(e,t){Sn.subVectors(e.center,this.origin);const n=Sn.dot(this.direction),i=Sn.dot(Sn)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,i=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,i=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(o=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Sn)!==null}intersectTriangle(e,t,n,i,r){Ar.subVectors(t,e),Rs.subVectors(n,e),Cr.crossVectors(Ar,Rs);let a=this.direction.dot(Cr),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Nn.subVectors(this.origin,e);const l=o*this.direction.dot(Rs.crossVectors(Nn,Rs));if(l<0)return null;const c=o*this.direction.dot(Ar.cross(Nn));if(c<0||l+c>a)return null;const h=-o*Nn.dot(Cr);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rt{constructor(e,t,n,i,r,a,o,l,c,h,u,p,d,g,v,m){rt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,p,d,g,v,m)}set(e,t,n,i,r,a,o,l,c,h,u,p,d,g,v,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=p,f[3]=d,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/bi.setFromMatrixColumn(e,0).length(),r=1/bi.setFromMatrixColumn(e,1).length(),a=1/bi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const p=a*h,d=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=p-v*c,t[9]=-o*l,t[2]=v-p*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){const p=l*h,d=l*u,g=c*h,v=c*u;t[0]=p+v*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=v+p*o,t[10]=a*l}else if(e.order==="ZXY"){const p=l*h,d=l*u,g=c*h,v=c*u;t[0]=p-v*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=v-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const p=a*h,d=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-d,t[8]=p*c+v,t[1]=l*u,t[5]=v*c+p,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const p=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-p*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+g,t[10]=p-v*u}else if(e.order==="XZY"){const p=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=p*u+v,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=v*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cu,e,hu)}lookAt(e,t,n){const i=this.elements;return Xt.subVectors(e,t),Xt.lengthSq()===0&&(Xt.z=1),Xt.normalize(),On.crossVectors(n,Xt),On.lengthSq()===0&&(Math.abs(n.z)===1?Xt.x+=1e-4:Xt.z+=1e-4,Xt.normalize(),On.crossVectors(n,Xt)),On.normalize(),Ps.crossVectors(Xt,On),i[0]=On.x,i[4]=Ps.x,i[8]=Xt.x,i[1]=On.y,i[5]=Ps.y,i[9]=Xt.y,i[2]=On.z,i[6]=Ps.z,i[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],d=n[13],g=n[2],v=n[6],m=n[10],f=n[14],y=n[3],T=n[7],S=n[11],R=n[15],L=i[0],A=i[4],P=i[8],b=i[12],M=i[1],I=i[5],H=i[9],B=i[13],X=i[2],U=i[6],$=i[10],z=i[14],N=i[3],Z=i[7],te=i[11],le=i[15];return r[0]=a*L+o*M+l*X+c*N,r[4]=a*A+o*I+l*U+c*Z,r[8]=a*P+o*H+l*$+c*te,r[12]=a*b+o*B+l*z+c*le,r[1]=h*L+u*M+p*X+d*N,r[5]=h*A+u*I+p*U+d*Z,r[9]=h*P+u*H+p*$+d*te,r[13]=h*b+u*B+p*z+d*le,r[2]=g*L+v*M+m*X+f*N,r[6]=g*A+v*I+m*U+f*Z,r[10]=g*P+v*H+m*$+f*te,r[14]=g*b+v*B+m*z+f*le,r[3]=y*L+T*M+S*X+R*N,r[7]=y*A+T*I+S*U+R*Z,r[11]=y*P+T*H+S*$+R*te,r[15]=y*b+T*B+S*z+R*le,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],p=e[10],d=e[14],g=e[3],v=e[7],m=e[11],f=e[15];return g*(+r*l*u-i*c*u-r*o*p+n*c*p+i*o*d-n*l*d)+v*(+t*l*d-t*c*p+r*a*p-i*a*d+i*c*h-r*l*h)+m*(+t*c*u-t*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+f*(-i*o*h-t*l*u+t*o*p+i*a*u-n*a*p+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],p=e[10],d=e[11],g=e[12],v=e[13],m=e[14],f=e[15],y=u*m*c-v*p*c+v*l*d-o*m*d-u*l*f+o*p*f,T=g*p*c-h*m*c-g*l*d+a*m*d+h*l*f-a*p*f,S=h*v*c-g*u*c+g*o*d-a*v*d-h*o*f+a*u*f,R=g*u*l-h*v*l-g*o*p+a*v*p+h*o*m-a*u*m,L=t*y+n*T+i*S+r*R;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/L;return e[0]=y*A,e[1]=(v*p*r-u*m*r-v*i*d+n*m*d+u*i*f-n*p*f)*A,e[2]=(o*m*r-v*l*r+v*i*c-n*m*c-o*i*f+n*l*f)*A,e[3]=(u*l*r-o*p*r-u*i*c+n*p*c+o*i*d-n*l*d)*A,e[4]=T*A,e[5]=(h*m*r-g*p*r+g*i*d-t*m*d-h*i*f+t*p*f)*A,e[6]=(g*l*r-a*m*r-g*i*c+t*m*c+a*i*f-t*l*f)*A,e[7]=(a*p*r-h*l*r+h*i*c-t*p*c-a*i*d+t*l*d)*A,e[8]=S*A,e[9]=(g*u*r-h*v*r-g*n*d+t*v*d+h*n*f-t*u*f)*A,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*f+t*o*f)*A,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*d-t*o*d)*A,e[12]=R*A,e[13]=(h*v*i-g*u*i+g*n*p-t*v*p-h*n*m+t*u*m)*A,e[14]=(g*o*i-a*v*i-g*n*l+t*v*l+a*n*m-t*o*m)*A,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*p+t*o*p)*A,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,p=r*c,d=r*h,g=r*u,v=a*h,m=a*u,f=o*u,y=l*c,T=l*h,S=l*u,R=n.x,L=n.y,A=n.z;return i[0]=(1-(v+f))*R,i[1]=(d+S)*R,i[2]=(g-T)*R,i[3]=0,i[4]=(d-S)*L,i[5]=(1-(p+f))*L,i[6]=(m+y)*L,i[7]=0,i[8]=(g+T)*A,i[9]=(m-y)*A,i[10]=(1-(p+v))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=bi.set(i[0],i[1],i[2]).length();const a=bi.set(i[4],i[5],i[6]).length(),o=bi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],an.copy(this);const c=1/r,h=1/a,u=1/o;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=h,an.elements[5]*=h,an.elements[6]*=h,an.elements[8]*=u,an.elements[9]*=u,an.elements[10]*=u,t.setFromRotationMatrix(an),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=Cn){const l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),p=(n+i)/(n-i);let d,g;if(o===Cn)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===lr)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Cn){const l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(a-r),p=(t+e)*c,d=(n+i)*h;let g,v;if(o===Cn)g=(a+r)*u,v=-2*u;else if(o===lr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const bi=new D,an=new rt,cu=new D(0,0,0),hu=new D(1,1,1),On=new D,Ps=new D,Xt=new D,Co=new rt,Ro=new pi;class nn{constructor(e=0,t=0,n=0,i=nn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],p=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Co.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Co,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ro.setFromEuler(this),this.setFromQuaternion(Ro,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}nn.DEFAULT_ORDER="XYZ";class ro{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let uu=0;const Po=new D,Ei=new pi,yn=new rt,Ls=new D,os=new D,du=new D,fu=new pi,Lo=new D(1,0,0),Io=new D(0,1,0),Do=new D(0,0,1),Fo={type:"added"},pu={type:"removed"},wi={type:"childadded",child:null},Rr={type:"childremoved",child:null};class Mt extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=Pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mt.DEFAULT_UP.clone();const e=new D,t=new nn,n=new pi,i=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new rt},normalMatrix:{value:new Ve}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=Mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.premultiply(Ei),this}rotateX(e){return this.rotateOnAxis(Lo,e)}rotateY(e){return this.rotateOnAxis(Io,e)}rotateZ(e){return this.rotateOnAxis(Do,e)}translateOnAxis(e,t){return Po.copy(e).applyQuaternion(this.quaternion),this.position.add(Po.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lo,e)}translateY(e){return this.translateOnAxis(Io,e)}translateZ(e){return this.translateOnAxis(Do,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ls.copy(e):Ls.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(os,Ls,this.up):yn.lookAt(Ls,os,this.up),this.quaternion.setFromRotationMatrix(yn),i&&(yn.extractRotation(i.matrixWorld),Ei.setFromRotationMatrix(yn),this.quaternion.premultiply(Ei.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fo),wi.child=e,this.dispatchEvent(wi),wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pu),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fo),wi.child=e,this.dispatchEvent(wi),wi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,e,du),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,fu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),p=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Mt.DEFAULT_UP=new D(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const on=new D,Tn=new D,Pr=new D,bn=new D,Ai=new D,Ci=new D,Uo=new D,Lr=new D,Ir=new D,Dr=new D,Fr=new lt,Ur=new lt,Nr=new lt;class en{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),on.subVectors(e,t),i.cross(on);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){on.subVectors(i,t),Tn.subVectors(n,t),Pr.subVectors(e,t);const a=on.dot(on),o=on.dot(Tn),l=on.dot(Pr),c=Tn.dot(Tn),h=Tn.dot(Pr),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const p=1/u,d=(c*l-o*h)*p,g=(a*h-o*l)*p;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,bn)===null?!1:bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bn.x),l.addScaledVector(a,bn.y),l.addScaledVector(o,bn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Fr.setScalar(0),Ur.setScalar(0),Nr.setScalar(0),Fr.fromBufferAttribute(e,t),Ur.fromBufferAttribute(e,n),Nr.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Fr,r.x),a.addScaledVector(Ur,r.y),a.addScaledVector(Nr,r.z),a}static isFrontFacing(e,t,n,i){return on.subVectors(n,t),Tn.subVectors(e,t),on.cross(Tn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return on.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),on.cross(Tn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return en.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return en.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return en.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return en.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return en.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;Ai.subVectors(i,n),Ci.subVectors(r,n),Lr.subVectors(e,n);const l=Ai.dot(Lr),c=Ci.dot(Lr);if(l<=0&&c<=0)return t.copy(n);Ir.subVectors(e,i);const h=Ai.dot(Ir),u=Ci.dot(Ir);if(h>=0&&u<=h)return t.copy(i);const p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Ai,a);Dr.subVectors(e,r);const d=Ai.dot(Dr),g=Ci.dot(Dr);if(g>=0&&d<=g)return t.copy(r);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Ci,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Uo.subVectors(r,i),o=(u-h)/(u-h+(d-g)),t.copy(i).addScaledVector(Uo,o);const f=1/(m+v+p);return a=v*f,o=p*f,t.copy(n).addScaledVector(Ai,a).addScaledVector(Ci,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const rc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},Is={h:0,s:0,l:0};function Or(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class ae{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Qe.workingColorSpace){if(e=no(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Or(a,r,e+1/3),this.g=Or(a,r,e),this.b=Or(a,r,e-1/3)}return Qe.toWorkingColorSpace(this,i),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){const n=rc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ln(e.r),this.g=Ln(e.g),this.b=Ln(e.b),this}copyLinearToSRGB(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return Qe.fromWorkingColorSpace(Dt.copy(this),e),Math.round(qe(Dt.r*255,0,255))*65536+Math.round(qe(Dt.g*255,0,255))*256+Math.round(qe(Dt.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.fromWorkingColorSpace(Dt.copy(this),t);const n=Dt.r,i=Dt.g,r=Dt.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.fromWorkingColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=Ct){Qe.fromWorkingColorSpace(Dt.copy(this),e);const t=Dt.r,n=Dt.g,i=Dt.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Bn),this.setHSL(Bn.h+e,Bn.s+t,Bn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bn),e.getHSL(Is);const n=gs(Bn.h,Is.h,t),i=gs(Bn.s,Is.s,t),r=gs(Bn.l,Is.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Dt=new ae;ae.NAMES=rc;let mu=0;class mi extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=Pn(),this.name="",this.type="Material",this.blending=zi,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ta,this.blendDst=na,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=So,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mi,this.stencilZFail=Mi,this.stencilZPass=Mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ta&&(n.blendSrc=this.blendSrc),this.blendDst!==na&&(n.blendDst=this.blendDst),this.blendEquation!==oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==So&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ct extends mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mt=new D,Ds=new Re;let gu=0;class $t{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ka,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ds.fromBufferAttribute(this,t),Ds.applyMatrix3(e),this.setXY(t,Ds.x,Ds.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix3(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix4(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyNormalMatrix(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.transformDirection(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),i=ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),i=ot(i,this.array),r=ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ka&&(e.usage=this.usage),e}}class ac extends $t{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class oc extends $t{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Et extends $t{constructor(e,t,n){super(new Float32Array(e),t,n)}}let vu=0;const jt=new rt,Br=new Mt,Ri=new D,qt=new ys,ls=new ys,yt=new D;class Vt extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=Pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ic(e)?oc:ac)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jt.makeRotationFromQuaternion(e),this.applyMatrix4(jt),this}rotateX(e){return jt.makeRotationX(e),this.applyMatrix4(jt),this}rotateY(e){return jt.makeRotationY(e),this.applyMatrix4(jt),this}rotateZ(e){return jt.makeRotationZ(e),this.applyMatrix4(jt),this}translate(e,t,n){return jt.makeTranslation(e,t,n),this.applyMatrix4(jt),this}scale(e,t,n){return jt.makeScale(e,t,n),this.applyMatrix4(jt),this}lookAt(e){return Br.lookAt(e),Br.updateMatrix(),this.applyMatrix4(Br.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Et(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ys);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];qt.setFromBufferAttribute(r),this.morphTargetsRelative?(yt.addVectors(this.boundingBox.min,qt.min),this.boundingBox.expandByPoint(yt),yt.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(yt)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ls.setFromBufferAttribute(o),this.morphTargetsRelative?(yt.addVectors(qt.min,ls.min),qt.expandByPoint(yt),yt.addVectors(qt.max,ls.max),qt.expandByPoint(yt)):(qt.expandByPoint(ls.min),qt.expandByPoint(ls.max))}qt.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)yt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(yt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)yt.fromBufferAttribute(o,c),l&&(Ri.fromBufferAttribute(e,c),yt.add(Ri)),i=Math.max(i,n.distanceToSquared(yt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new D,l[P]=new D;const c=new D,h=new D,u=new D,p=new Re,d=new Re,g=new Re,v=new D,m=new D;function f(P,b,M){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),p.fromBufferAttribute(r,P),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(p),g.sub(p);const I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(I),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(I),o[P].add(v),o[b].add(v),o[M].add(v),l[P].add(m),l[b].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,b=y.length;P<b;++P){const M=y[P],I=M.start,H=M.count;for(let B=I,X=I+H;B<X;B+=3)f(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const T=new D,S=new D,R=new D,L=new D;function A(P){R.fromBufferAttribute(i,P),L.copy(R);const b=o[P];T.copy(b),T.sub(R.multiplyScalar(R.dot(b))).normalize(),S.crossVectors(L,b);const I=S.dot(l[P])<0?-1:1;a.setXYZW(P,T.x,T.y,T.z,I)}for(let P=0,b=y.length;P<b;++P){const M=y[P],I=M.start,H=M.count;for(let B=I,X=I+H;B<X;B+=3)A(e.getX(B+0)),A(e.getX(B+1)),A(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);const i=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let p=0,d=e.count;p<d;p+=3){const g=e.getX(p+0),v=e.getX(p+1),m=e.getX(p+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,d=t.count;p<d;p+=3)i.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yt.fromBufferAttribute(e,t),yt.normalize(),e.setXYZ(t,yt.x,yt.y,yt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let f=0;f<h;f++)p[g++]=c[d++]}return new $t(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Vt,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const p=c[h],d=e(p,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){const d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const No=new rt,Kn=new so,Fs=new pr,Oo=new D,Us=new D,Ns=new D,Os=new D,kr=new D,Bs=new D,Bo=new D,ks=new D;class Ae extends Mt{constructor(e=new Vt,t=new ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){Bs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(kr.fromBufferAttribute(u,e),a?Bs.addScaledVector(kr,h):Bs.addScaledVector(kr.sub(t),h))}t.add(Bs)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fs.copy(n.boundingSphere),Fs.applyMatrix4(r),Kn.copy(e.ray).recast(e.near),!(Fs.containsPoint(Kn.origin)===!1&&(Kn.intersectSphere(Fs,Oo)===null||Kn.origin.distanceToSquared(Oo)>(e.far-e.near)**2))&&(No.copy(r).invert(),Kn.copy(e.ray).applyMatrix4(No),!(n.boundingBox!==null&&Kn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Kn)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){const m=p[g],f=a[m.materialIndex],y=Math.max(m.start,d.start),T=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let S=y,R=T;S<R;S+=3){const L=o.getX(S),A=o.getX(S+1),P=o.getX(S+2);i=zs(this,f,e,n,c,h,u,L,A,P),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,f=v;m<f;m+=3){const y=o.getX(m),T=o.getX(m+1),S=o.getX(m+2);i=zs(this,a,e,n,c,h,u,y,T,S),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){const m=p[g],f=a[m.materialIndex],y=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=y,R=T;S<R;S+=3){const L=S,A=S+1,P=S+2;i=zs(this,f,e,n,c,h,u,L,A,P),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,f=v;m<f;m+=3){const y=m,T=m+1,S=m+2;i=zs(this,a,e,n,c,h,u,y,T,S),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function _u(s,e,t,n,i,r,a,o){let l;if(e.side===Rt?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Xn,o),l===null)return null;ks.copy(o),ks.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(ks);return c<t.near||c>t.far?null:{distance:c,point:ks.clone(),object:s}}function zs(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,Us),s.getVertexPosition(l,Ns),s.getVertexPosition(c,Os);const h=_u(s,e,t,n,Us,Ns,Os,Bo);if(h){const u=new D;en.getBarycoord(Bo,Us,Ns,Os,u),i&&(h.uv=en.getInterpolatedAttribute(i,o,l,c,u,new Re)),r&&(h.uv1=en.getInterpolatedAttribute(r,o,l,c,u,new Re)),a&&(h.normal=en.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const p={a:o,b:l,c,normal:new D,materialIndex:0};en.getNormal(Us,Ns,Os,p.normal),h.face=p,h.barycoord=u}return h}class _t extends Vt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let p=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(u,2));function g(v,m,f,y,T,S,R,L,A,P,b){const M=S/A,I=R/P,H=S/2,B=R/2,X=L/2,U=A+1,$=P+1;let z=0,N=0;const Z=new D;for(let te=0;te<$;te++){const le=te*I-B;for(let Ee=0;Ee<U;Ee++){const Pe=Ee*M-H;Z[v]=Pe*y,Z[m]=le*T,Z[f]=X,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[m]=0,Z[f]=L>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(Ee/A),u.push(1-te/P),z+=1}}for(let te=0;te<P;te++)for(let le=0;le<A;le++){const Ee=p+le+U*te,Pe=p+le+U*(te+1),Y=p+(le+1)+U*(te+1),ee=p+(le+1)+U*te;l.push(Ee,Pe,ee),l.push(Pe,Y,ee),N+=6}o.addGroup(d,N,b),d+=N,p+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Zi(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ot(s){const e={};for(let t=0;t<s.length;t++){const n=Zi(s[t]);for(const i in n)e[i]=n[i]}return e}function Mu(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function lc(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const xs={clone:Zi,merge:Ot};var xu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Su=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kt extends mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xu,this.fragmentShader=Su,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=Mu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class cc extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Cn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const kn=new D,ko=new Re,zo=new Re;class Yt extends cc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ms*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(kn.x,kn.y).multiplyScalar(-e/kn.z),kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(kn.x,kn.y).multiplyScalar(-e/kn.z)}getViewSize(e,t){return this.getViewBounds(e,ko,zo),t.subVectors(zo,ko)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ms*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Pi=-90,Li=1;class yu extends Mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Yt(Pi,Li,e,t);i.layers=this.layers,this.add(i);const r=new Yt(Pi,Li,e,t);r.layers=this.layers,this.add(r);const a=new Yt(Pi,Li,e,t);a.layers=this.layers,this.add(a);const o=new Yt(Pi,Li,e,t);o.layers=this.layers,this.add(o);const l=new Yt(Pi,Li,e,t);l.layers=this.layers,this.add(l);const c=new Yt(Pi,Li,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,p,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class hc extends zt{constructor(e,t,n,i,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Wi,super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Tu extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new hc(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:vn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new _t(5,5,5),r=new kt({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rt,blending:Rn});r.uniforms.tEquirect.value=t;const a=new Ae(i,r),o=t.minFilter;return t.minFilter===di&&(t.minFilter=vn),new yu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}class Bt extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bu={type:"move"};class zr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&p>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bu)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Go extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Eu{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ka,this.updateRanges=[],this.version=0,this.uuid=Pn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Nt=new D;class hr{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ot(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=hn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=hn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=hn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=hn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),i=ot(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),i=ot(i,this.array),r=ot(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new $t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new hr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Gn extends mi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ii;const cs=new D,Di=new D,Fi=new D,Ui=new Re,hs=new Re,uc=new rt,Gs=new D,us=new D,Hs=new D,Ho=new Re,Gr=new Re,Vo=new Re;class jn extends Mt{constructor(e=new Gn){if(super(),this.isSprite=!0,this.type="Sprite",Ii===void 0){Ii=new Vt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Eu(t,5);Ii.setIndex([0,1,2,0,2,3]),Ii.setAttribute("position",new hr(n,3,0,!1)),Ii.setAttribute("uv",new hr(n,2,3,!1))}this.geometry=Ii,this.material=e,this.center=new Re(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Di.setFromMatrixScale(this.matrixWorld),uc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Fi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Di.multiplyScalar(-Fi.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;Vs(Gs.set(-.5,-.5,0),Fi,a,Di,i,r),Vs(us.set(.5,-.5,0),Fi,a,Di,i,r),Vs(Hs.set(.5,.5,0),Fi,a,Di,i,r),Ho.set(0,0),Gr.set(1,0),Vo.set(1,1);let o=e.ray.intersectTriangle(Gs,us,Hs,!1,cs);if(o===null&&(Vs(us.set(-.5,.5,0),Fi,a,Di,i,r),Gr.set(0,1),o=e.ray.intersectTriangle(Gs,Hs,us,!1,cs),o===null))return;const l=e.ray.origin.distanceTo(cs);l<e.near||l>e.far||t.push({distance:l,point:cs.clone(),uv:en.getInterpolation(cs,Gs,us,Hs,Ho,Gr,Vo,new Re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Vs(s,e,t,n,i,r){Ui.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(hs.x=r*Ui.x-i*Ui.y,hs.y=i*Ui.x+r*Ui.y):hs.copy(Ui),s.copy(e),s.x+=hs.x,s.y+=hs.y,s.applyMatrix4(uc)}const Hr=new D,wu=new D,Au=new Ve;class ri{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Hr.subVectors(n,t).cross(wu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Hr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Au.getNormalMatrix(e),i=this.coplanarPoint(Hr).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Jn=new pr,Ws=new D;class ao{constructor(e=new ri,t=new ri,n=new ri,i=new ri,r=new ri,a=new ri){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cn){const n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],p=i[7],d=i[8],g=i[9],v=i[10],m=i[11],f=i[12],y=i[13],T=i[14],S=i[15];if(n[0].setComponents(l-r,p-c,m-d,S-f).normalize(),n[1].setComponents(l+r,p+c,m+d,S+f).normalize(),n[2].setComponents(l+a,p+h,m+g,S+y).normalize(),n[3].setComponents(l-a,p-h,m-g,S-y).normalize(),n[4].setComponents(l-o,p-u,m-v,S-T).normalize(),t===Cn)n[5].setComponents(l+o,p+u,m+v,S+T).normalize();else if(t===lr)n[5].setComponents(o,u,v,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(e){return Jn.center.set(0,0,0),Jn.radius=.7071067811865476,Jn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Ws.x=i.normal.x>0?e.max.x:e.min.x,Ws.y=i.normal.y>0?e.max.y:e.min.y,Ws.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ws)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class dc extends mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Wo=new rt,za=new so,Xs=new pr,qs=new D;class Cu extends Mt{constructor(e=new Vt,t=new dc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xs.copy(n.boundingSphere),Xs.applyMatrix4(i),Xs.radius+=r,e.ray.intersectsSphere(Xs)===!1)return;Wo.copy(i).invert(),za.copy(e.ray).applyMatrix4(Wo);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const p=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=p,v=d;g<v;g++){const m=c.getX(g);qs.fromBufferAttribute(u,m),Xo(qs,m,l,i,e,t,this)}}else{const p=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=p,v=d;g<v;g++)qs.fromBufferAttribute(u,g),Xo(qs,g,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Xo(s,e,t,n,i,r,a){const o=za.distanceSqToPoint(s);if(o<t){const l=new D;za.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class At extends zt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fc extends zt{constructor(e,t,n,i,r,a,o,l,c,h=Gi){if(h!==Gi&&h!==Yi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Gi&&(n=fi),n===void 0&&h===Yi&&(n=qi),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:dn,this.minFilter=l!==void 0?l:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new io(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class oo extends Vt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Et(r,3)),this.setAttribute("normal",new Et(r.slice(),3)),this.setAttribute("uv",new Et(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const T=new D,S=new D,R=new D;for(let L=0;L<t.length;L+=3)d(t[L+0],T),d(t[L+1],S),d(t[L+2],R),l(T,S,R,y)}function l(y,T,S,R){const L=R+1,A=[];for(let P=0;P<=L;P++){A[P]=[];const b=y.clone().lerp(S,P/L),M=T.clone().lerp(S,P/L),I=L-P;for(let H=0;H<=I;H++)H===0&&P===L?A[P][H]=b:A[P][H]=b.clone().lerp(M,H/I)}for(let P=0;P<L;P++)for(let b=0;b<2*(L-P)-1;b++){const M=Math.floor(b/2);b%2===0?(p(A[P][M+1]),p(A[P+1][M]),p(A[P][M])):(p(A[P][M+1]),p(A[P+1][M+1]),p(A[P+1][M]))}}function c(y){const T=new D;for(let S=0;S<r.length;S+=3)T.x=r[S+0],T.y=r[S+1],T.z=r[S+2],T.normalize().multiplyScalar(y),r[S+0]=T.x,r[S+1]=T.y,r[S+2]=T.z}function h(){const y=new D;for(let T=0;T<r.length;T+=3){y.x=r[T+0],y.y=r[T+1],y.z=r[T+2];const S=m(y)/2/Math.PI+.5,R=f(y)/Math.PI+.5;a.push(S,1-R)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){const T=a[y+0],S=a[y+2],R=a[y+4],L=Math.max(T,S,R),A=Math.min(T,S,R);L>.9&&A<.1&&(T<.2&&(a[y+0]+=1),S<.2&&(a[y+2]+=1),R<.2&&(a[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function d(y,T){const S=y*3;T.x=e[S+0],T.y=e[S+1],T.z=e[S+2]}function g(){const y=new D,T=new D,S=new D,R=new D,L=new Re,A=new Re,P=new Re;for(let b=0,M=0;b<r.length;b+=9,M+=6){y.set(r[b+0],r[b+1],r[b+2]),T.set(r[b+3],r[b+4],r[b+5]),S.set(r[b+6],r[b+7],r[b+8]),L.set(a[M+0],a[M+1]),A.set(a[M+2],a[M+3]),P.set(a[M+4],a[M+5]),R.copy(y).add(T).add(S).divideScalar(3);const I=m(R);v(L,M+0,y,I),v(A,M+2,T,I),v(P,M+4,S,I)}}function v(y,T,S,R){R<0&&y.x===1&&(a[T]=y.x-1),S.x===0&&S.z===0&&(a[T]=R/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oo(e.vertices,e.indices,e.radius,e.details)}}class vs extends oo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new vs(e.radius,e.detail)}}class mn extends Vt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,p=t/l,d=[],g=[],v=[],m=[];for(let f=0;f<h;f++){const y=f*p-a;for(let T=0;T<c;T++){const S=T*u-r;g.push(S,-y,0),v.push(0,0,1),m.push(T/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){const T=y+c*f,S=y+c*(f+1),R=y+1+c*(f+1),L=y+1+c*f;d.push(T,S,L),d.push(S,R,L)}this.setIndex(d),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(v,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mn(e.width,e.height,e.widthSegments,e.heightSegments)}}class ur extends Vt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new D,p=new D,d=[],g=[],v=[],m=[];for(let f=0;f<=n;f++){const y=[],T=f/n;let S=0;f===0&&a===0?S=.5/t:f===n&&l===Math.PI&&(S=-.5/t);for(let R=0;R<=t;R++){const L=R/t;u.x=-e*Math.cos(i+L*r)*Math.sin(a+T*o),u.y=e*Math.cos(a+T*o),u.z=e*Math.sin(i+L*r)*Math.sin(a+T*o),g.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),m.push(L+S,1-T),y.push(c++)}h.push(y)}for(let f=0;f<n;f++)for(let y=0;y<t;y++){const T=h[f][y+1],S=h[f][y],R=h[f+1][y],L=h[f+1][y+1];(f!==0||a>0)&&d.push(T,S,L),(f!==n-1||l<Math.PI)&&d.push(S,R,L)}this.setIndex(d),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(v,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ur(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class li extends Vt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new D,u=new D,p=new D;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){const v=g/i*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(g/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){const v=(i+1)*d+g-1,m=(i+1)*(d-1)+g-1,f=(i+1)*(d-1)+g,y=(i+1)*d+g;a.push(v,m,y),a.push(m,f,y)}this.setIndex(a),this.setAttribute("position",new Et(o,3)),this.setAttribute("normal",new Et(l,3)),this.setAttribute("uv",new Et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ru extends kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ga extends mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ln extends Ga{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Pu extends mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Lu extends mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class lo extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Iu extends lo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Vr=new rt,qo=new D,Yo=new D;class pc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ao,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;qo.setFromMatrixPosition(e.matrixWorld),t.position.copy(qo),Yo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yo),t.updateMatrixWorld(),Vr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const $o=new rt,ds=new D,Wr=new D;class Du extends pc{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Re(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ds.setFromMatrixPosition(e.matrixWorld),n.position.copy(ds),Wr.copy(n.position),Wr.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Wr),n.updateMatrixWorld(),i.makeTranslation(-ds.x,-ds.y,-ds.z),$o.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($o)}}class Ha extends lo{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Du}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class co extends cc{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Fu extends pc{constructor(){super(new co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zo extends lo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new Fu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Uu extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class Nu{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ko(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Ko();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Ko(){return performance.now()}const jo=new rt;class Ou{constructor(e,t,n=0,i=1/0){this.ray=new so(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ro,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jo.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jo),this}intersectObject(e,t=!0,n=[]){return Va(e,this,n,t),n.sort(Jo),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Va(e[i],this,n,t);return n.sort(Jo),n}}function Jo(s,e){return s.distance-e.distance}function Va(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)Va(r[a],e,t,!0)}}function Qo(s,e,t,n){const i=Bu(n);switch(t){case $l:return s*e;case Kl:return s*e;case jl:return s*e*2;case Jl:return s*e/i.components*i.byteLength;case Qa:return s*e/i.components*i.byteLength;case Ql:return s*e*2/i.components*i.byteLength;case eo:return s*e*2/i.components*i.byteLength;case Zl:return s*e*3/i.components*i.byteLength;case un:return s*e*4/i.components*i.byteLength;case to:return s*e*4/i.components*i.byteLength;case js:case Js:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Qs:case er:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case pa:case ga:return Math.max(s,16)*Math.max(e,8)/4;case fa:case ma:return Math.max(s,8)*Math.max(e,8)/2;case va:case _a:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ma:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case xa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Sa:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ya:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ta:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ba:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ea:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case wa:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Aa:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ca:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ra:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Pa:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case La:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ia:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Da:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case tr:case Fa:case Ua:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ec:case Na:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Oa:case Ba:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bu(s){switch(s){case In:case Xl:return{byteLength:1,components:1};case _s:case ql:case _n:return{byteLength:2,components:1};case ja:case Ja:return{byteLength:2,components:4};case fi:case Ka:case An:return{byteLength:4,components:1};case Yl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$a}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$a);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function mc(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function ku(s){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,p=s.createBuffer();s.bindBuffer(l,p),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<u.length;d++){const g=u[p],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,u[p]=v)}u.length=p+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var zu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gu=`#ifdef USE_ALPHAHASH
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
#endif`,Hu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qu=`#ifdef USE_AOMAP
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
#endif`,Yu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$u=`#ifdef USE_BATCHING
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
#endif`,Zu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ku=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ju=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ju=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qu=`#ifdef USE_IRIDESCENCE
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
#endif`,ed=`#ifdef USE_BUMPMAP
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
#endif`,td=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ld=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cd=`#define PI 3.141592653589793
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
} // validated`,hd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ud=`vec3 transformedNormal = objectNormal;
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
#endif`,dd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,md=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gd="gl_FragColor = linearToOutputTexel( gl_FragColor );",vd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_d=`#ifdef USE_ENVMAP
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
#endif`,Md=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xd=`#ifdef USE_ENVMAP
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
#endif`,Sd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yd=`#ifdef USE_ENVMAP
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
#endif`,Td=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ed=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ad=`#ifdef USE_GRADIENTMAP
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
}`,Cd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ld=`uniform bool receiveShadow;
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
#endif`,Id=`#ifdef USE_ENVMAP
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
#endif`,Dd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ud=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Od=`PhysicalMaterial material;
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
#endif`,Bd=`struct PhysicalMaterial {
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
}`,kd=`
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
#endif`,zd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$d=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zd=`#if defined( USE_POINTS_UV )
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
#endif`,Kd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ef=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tf=`#ifdef USE_MORPHTARGETS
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
#endif`,nf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,af=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cf=`#ifdef USE_NORMALMAP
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
#endif`,hf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,df=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ff=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_f=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ef=`float getShadowMask() {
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
}`,wf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Af=`#ifdef USE_SKINNING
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
#endif`,Cf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rf=`#ifdef USE_SKINNING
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
#endif`,Pf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,If=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Df=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ff=`#ifdef USE_TRANSMISSION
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
#endif`,Uf=`#ifdef USE_TRANSMISSION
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
#endif`,Nf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gf=`uniform sampler2D t2D;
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
}`,Hf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qf=`#include <common>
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
}`,Yf=`#if DEPTH_PACKING == 3200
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
}`,$f=`#define DISTANCE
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
}`,Zf=`#define DISTANCE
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
}`,Kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jf=`uniform float scale;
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
}`,Qf=`uniform vec3 diffuse;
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
}`,ep=`#include <common>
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
}`,tp=`uniform vec3 diffuse;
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
}`,np=`#define LAMBERT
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
}`,ip=`#define LAMBERT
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
}`,sp=`#define MATCAP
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
}`,rp=`#define MATCAP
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
}`,ap=`#define NORMAL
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
}`,op=`#define NORMAL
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
}`,lp=`#define PHONG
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
}`,cp=`#define PHONG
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
}`,hp=`#define STANDARD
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
}`,up=`#define STANDARD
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
}`,dp=`#define TOON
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
}`,fp=`#define TOON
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
}`,pp=`uniform float size;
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
}`,mp=`uniform vec3 diffuse;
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
}`,gp=`#include <common>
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
}`,vp=`uniform vec3 color;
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
}`,_p=`uniform float rotation;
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
}`,Mp=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:zu,alphahash_pars_fragment:Gu,alphamap_fragment:Hu,alphamap_pars_fragment:Vu,alphatest_fragment:Wu,alphatest_pars_fragment:Xu,aomap_fragment:qu,aomap_pars_fragment:Yu,batching_pars_vertex:$u,batching_vertex:Zu,begin_vertex:Ku,beginnormal_vertex:ju,bsdfs:Ju,iridescence_fragment:Qu,bumpmap_pars_fragment:ed,clipping_planes_fragment:td,clipping_planes_pars_fragment:nd,clipping_planes_pars_vertex:id,clipping_planes_vertex:sd,color_fragment:rd,color_pars_fragment:ad,color_pars_vertex:od,color_vertex:ld,common:cd,cube_uv_reflection_fragment:hd,defaultnormal_vertex:ud,displacementmap_pars_vertex:dd,displacementmap_vertex:fd,emissivemap_fragment:pd,emissivemap_pars_fragment:md,colorspace_fragment:gd,colorspace_pars_fragment:vd,envmap_fragment:_d,envmap_common_pars_fragment:Md,envmap_pars_fragment:xd,envmap_pars_vertex:Sd,envmap_physical_pars_fragment:Id,envmap_vertex:yd,fog_vertex:Td,fog_pars_vertex:bd,fog_fragment:Ed,fog_pars_fragment:wd,gradientmap_pars_fragment:Ad,lightmap_pars_fragment:Cd,lights_lambert_fragment:Rd,lights_lambert_pars_fragment:Pd,lights_pars_begin:Ld,lights_toon_fragment:Dd,lights_toon_pars_fragment:Fd,lights_phong_fragment:Ud,lights_phong_pars_fragment:Nd,lights_physical_fragment:Od,lights_physical_pars_fragment:Bd,lights_fragment_begin:kd,lights_fragment_maps:zd,lights_fragment_end:Gd,logdepthbuf_fragment:Hd,logdepthbuf_pars_fragment:Vd,logdepthbuf_pars_vertex:Wd,logdepthbuf_vertex:Xd,map_fragment:qd,map_pars_fragment:Yd,map_particle_fragment:$d,map_particle_pars_fragment:Zd,metalnessmap_fragment:Kd,metalnessmap_pars_fragment:jd,morphinstance_vertex:Jd,morphcolor_vertex:Qd,morphnormal_vertex:ef,morphtarget_pars_vertex:tf,morphtarget_vertex:nf,normal_fragment_begin:sf,normal_fragment_maps:rf,normal_pars_fragment:af,normal_pars_vertex:of,normal_vertex:lf,normalmap_pars_fragment:cf,clearcoat_normal_fragment_begin:hf,clearcoat_normal_fragment_maps:uf,clearcoat_pars_fragment:df,iridescence_pars_fragment:ff,opaque_fragment:pf,packing:mf,premultiplied_alpha_fragment:gf,project_vertex:vf,dithering_fragment:_f,dithering_pars_fragment:Mf,roughnessmap_fragment:xf,roughnessmap_pars_fragment:Sf,shadowmap_pars_fragment:yf,shadowmap_pars_vertex:Tf,shadowmap_vertex:bf,shadowmask_pars_fragment:Ef,skinbase_vertex:wf,skinning_pars_vertex:Af,skinning_vertex:Cf,skinnormal_vertex:Rf,specularmap_fragment:Pf,specularmap_pars_fragment:Lf,tonemapping_fragment:If,tonemapping_pars_fragment:Df,transmission_fragment:Ff,transmission_pars_fragment:Uf,uv_pars_fragment:Nf,uv_pars_vertex:Of,uv_vertex:Bf,worldpos_vertex:kf,background_vert:zf,background_frag:Gf,backgroundCube_vert:Hf,backgroundCube_frag:Vf,cube_vert:Wf,cube_frag:Xf,depth_vert:qf,depth_frag:Yf,distanceRGBA_vert:$f,distanceRGBA_frag:Zf,equirect_vert:Kf,equirect_frag:jf,linedashed_vert:Jf,linedashed_frag:Qf,meshbasic_vert:ep,meshbasic_frag:tp,meshlambert_vert:np,meshlambert_frag:ip,meshmatcap_vert:sp,meshmatcap_frag:rp,meshnormal_vert:ap,meshnormal_frag:op,meshphong_vert:lp,meshphong_frag:cp,meshphysical_vert:hp,meshphysical_frag:up,meshtoon_vert:dp,meshtoon_frag:fp,points_vert:pp,points_frag:mp,shadow_vert:gp,shadow_frag:vp,sprite_vert:_p,sprite_frag:Mp},de={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},pn={basic:{uniforms:Ot([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Ot([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new ae(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Ot([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Ot([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Ot([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new ae(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Ot([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Ot([de.points,de.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Ot([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Ot([de.common,de.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Ot([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Ot([de.sprite,de.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:Ot([de.common,de.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:Ot([de.lights,de.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};pn.physical={uniforms:Ot([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const Ys={r:0,b:0,g:0},Qn=new nn,xp=new rt;function Sp(s,e,t,n,i,r,a){const o=new ae(0);let l=r===!0?0:1,c,h,u=null,p=0,d=null;function g(T){let S=T.isScene===!0?T.background:null;return S&&S.isTexture&&(S=(T.backgroundBlurriness>0?t:e).get(S)),S}function v(T){let S=!1;const R=g(T);R===null?f(o,l):R&&R.isColor&&(f(R,1),S=!0);const L=s.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(T,S){const R=g(S);R&&(R.isCubeTexture||R.mapping===fr)?(h===void 0&&(h=new Ae(new _t(1,1,1),new kt({name:"BackgroundCubeMaterial",uniforms:Zi(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:Rt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Qn.copy(S.backgroundRotation),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(xp.makeRotationFromEuler(Qn)),h.material.toneMapped=Qe.getTransfer(R.colorSpace)!==at,(u!==R||p!==R.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=R,p=R.version,d=s.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Ae(new mn(2,2),new kt({name:"BackgroundMaterial",uniforms:Zi(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(R.colorSpace)!==at,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||p!==R.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=R,p=R.version,d=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function f(T,S){T.getRGB(Ys,lc(s)),n.buffers.color.setClear(Ys.r,Ys.g,Ys.b,S,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),l=S,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,f(o,l)},render:v,addToRenderList:m,dispose:y}}function yp(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null);let r=i,a=!1;function o(M,I,H,B,X){let U=!1;const $=u(B,H,I);r!==$&&(r=$,c(r.object)),U=d(M,B,H,X),U&&g(M,B,H,X),X!==null&&e.update(X,s.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,S(M,I,H,B),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,I,H){const B=H.wireframe===!0;let X=n[M.id];X===void 0&&(X={},n[M.id]=X);let U=X[I.id];U===void 0&&(U={},X[I.id]=U);let $=U[B];return $===void 0&&($=p(l()),U[B]=$),$}function p(M){const I=[],H=[],B=[];for(let X=0;X<t;X++)I[X]=0,H[X]=0,B[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:H,attributeDivisors:B,object:M,attributes:{},index:null}}function d(M,I,H,B){const X=r.attributes,U=I.attributes;let $=0;const z=H.getAttributes();for(const N in z)if(z[N].location>=0){const te=X[N];let le=U[N];if(le===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(le=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(le=M.instanceColor)),te===void 0||te.attribute!==le||le&&te.data!==le.data)return!0;$++}return r.attributesNum!==$||r.index!==B}function g(M,I,H,B){const X={},U=I.attributes;let $=0;const z=H.getAttributes();for(const N in z)if(z[N].location>=0){let te=U[N];te===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(te=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(te=M.instanceColor));const le={};le.attribute=te,te&&te.data&&(le.data=te.data),X[N]=le,$++}r.attributes=X,r.attributesNum=$,r.index=B}function v(){const M=r.newAttributes;for(let I=0,H=M.length;I<H;I++)M[I]=0}function m(M){f(M,0)}function f(M,I){const H=r.newAttributes,B=r.enabledAttributes,X=r.attributeDivisors;H[M]=1,B[M]===0&&(s.enableVertexAttribArray(M),B[M]=1),X[M]!==I&&(s.vertexAttribDivisor(M,I),X[M]=I)}function y(){const M=r.newAttributes,I=r.enabledAttributes;for(let H=0,B=I.length;H<B;H++)I[H]!==M[H]&&(s.disableVertexAttribArray(H),I[H]=0)}function T(M,I,H,B,X,U,$){$===!0?s.vertexAttribIPointer(M,I,H,X,U):s.vertexAttribPointer(M,I,H,B,X,U)}function S(M,I,H,B){v();const X=B.attributes,U=H.getAttributes(),$=I.defaultAttributeValues;for(const z in U){const N=U[z];if(N.location>=0){let Z=X[z];if(Z===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor)),Z!==void 0){const te=Z.normalized,le=Z.itemSize,Ee=e.get(Z);if(Ee===void 0)continue;const Pe=Ee.buffer,Y=Ee.type,ee=Ee.bytesPerElement,ge=Y===s.INT||Y===s.UNSIGNED_INT||Z.gpuType===Ka;if(Z.isInterleavedBufferAttribute){const ne=Z.data,Se=ne.stride,Ue=Z.offset;if(ne.isInstancedInterleavedBuffer){for(let Ce=0;Ce<N.locationSize;Ce++)f(N.location+Ce,ne.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Ce=0;Ce<N.locationSize;Ce++)m(N.location+Ce);s.bindBuffer(s.ARRAY_BUFFER,Pe);for(let Ce=0;Ce<N.locationSize;Ce++)T(N.location+Ce,le/N.locationSize,Y,te,Se*ee,(Ue+le/N.locationSize*Ce)*ee,ge)}else{if(Z.isInstancedBufferAttribute){for(let ne=0;ne<N.locationSize;ne++)f(N.location+ne,Z.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ne=0;ne<N.locationSize;ne++)m(N.location+ne);s.bindBuffer(s.ARRAY_BUFFER,Pe);for(let ne=0;ne<N.locationSize;ne++)T(N.location+ne,le/N.locationSize,Y,te,le*ee,le/N.locationSize*ne*ee,ge)}}else if($!==void 0){const te=$[z];if(te!==void 0)switch(te.length){case 2:s.vertexAttrib2fv(N.location,te);break;case 3:s.vertexAttrib3fv(N.location,te);break;case 4:s.vertexAttrib4fv(N.location,te);break;default:s.vertexAttrib1fv(N.location,te)}}}}y()}function R(){P();for(const M in n){const I=n[M];for(const H in I){const B=I[H];for(const X in B)h(B[X].object),delete B[X];delete I[H]}delete n[M]}}function L(M){if(n[M.id]===void 0)return;const I=n[M.id];for(const H in I){const B=I[H];for(const X in B)h(B[X].object),delete B[X];delete I[H]}delete n[M.id]}function A(M){for(const I in n){const H=n[I];if(H[M.id]===void 0)continue;const B=H[M.id];for(const X in B)h(B[X].object),delete B[X];delete H[M.id]}}function P(){b(),a=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:L,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Tp(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,p){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],p[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*p[v];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function bp(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==un&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const P=A===_n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==In&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==An&&!P)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,L=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:S,vertexTextures:R,maxSamples:L}}function Ep(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new ri,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const d=u.length!==0||p||n!==0||i;return i=p,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const y=r?0:n,T=y*4;let S=f.clippingState||null;l.value=S,S=h(g,p,T,d);for(let R=0;R!==T;++R)S[R]=t[R];f.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,p,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const f=d+v*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let T=0,S=d;T!==v;++T,S+=4)a.copy(u[T]).applyMatrix4(y,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function wp(s){let e=new WeakMap;function t(a,o){return o===ha?a.mapping=Wi:o===ua&&(a.mapping=Xi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ha||o===ua)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Tu(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const ki=4,el=[.125,.215,.35,.446,.526,.582],ci=20,Xr=new co,tl=new ae;let qr=null,Yr=0,$r=0,Zr=!1;const ai=(1+Math.sqrt(5))/2,Ni=1/ai,nl=[new D(-ai,Ni,0),new D(ai,Ni,0),new D(-Ni,0,ai),new D(Ni,0,ai),new D(0,ai,-Ni),new D(0,ai,Ni),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Ap=new D;class Wa{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){const{size:a=256,position:o=Ap}=r;qr=this._renderer.getRenderTarget(),Yr=this._renderer.getActiveCubeFace(),$r=this._renderer.getActiveMipmapLevel(),Zr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qr,Yr,$r),this._renderer.xr.enabled=Zr,e.scissorTest=!1,$s(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Wi||e.mapping===Xi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qr=this._renderer.getRenderTarget(),Yr=this._renderer.getActiveCubeFace(),$r=this._renderer.getActiveMipmapLevel(),Zr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:_n,format:un,colorSpace:$i,depthBuffer:!1},i=il(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=il(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cp(r)),this._blurMaterial=Rp(r,e,t)}return i}_compileMaterial(e){const t=new Ae(this._lodPlanes[0],e);this._renderer.compile(t,Xr)}_sceneToCubeUV(e,t,n,i,r){const l=new Yt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,d=u.toneMapping;u.getClearColor(tl),u.toneMapping=Wn,u.autoClear=!1;const g=new ct({name:"PMREM.Background",side:Rt,depthWrite:!1,depthTest:!1}),v=new Ae(new _t,g);let m=!1;const f=e.background;f?f.isColor&&(g.color.copy(f),e.background=null,m=!0):(g.color.copy(tl),m=!0);for(let y=0;y<6;y++){const T=y%3;T===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):T===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));const S=this._cubeSize;$s(i,T*S,y>2?S:0,S,S),u.setRenderTarget(i),m&&u.render(v,l),u.render(e,l)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=d,u.autoClear=p,e.background=f}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Wi||e.mapping===Xi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=rl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sl());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new Ae(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;$s(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Xr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=nl[(i-r-1)%nl.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ae(this._lodPlanes[i],c),p=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ci-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):ci;m>ci&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ci}`);const f=[];let y=0;for(let A=0;A<ci;++A){const P=A/v,b=Math.exp(-P*P/2);f.push(b),A===0?y+=b:A<m&&(y+=2*b)}for(let A=0;A<f.length;A++)f[A]=f[A]/y;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:T}=this;p.dTheta.value=g,p.mipInt.value=T-n;const S=this._sizeLods[i],R=3*S*(i>T-ki?i-T+ki:0),L=4*(this._cubeSize-S);$s(t,R,L,3*S,2*S),l.setRenderTarget(t),l.render(u,Xr)}}function Cp(s){const e=[],t=[],n=[];let i=s;const r=s-ki+1+el.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);t.push(o);let l=1/o;a>s-ki?l=el[a-s+ki-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,f=1,y=new Float32Array(v*g*d),T=new Float32Array(m*g*d),S=new Float32Array(f*g*d);for(let L=0;L<d;L++){const A=L%3*2/3-1,P=L>2?0:-1,b=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];y.set(b,v*g*L),T.set(p,m*g*L);const M=[L,L,L,L,L,L];S.set(M,f*g*L)}const R=new Vt;R.setAttribute("position",new $t(y,v)),R.setAttribute("uv",new $t(T,m)),R.setAttribute("faceIndex",new $t(S,f)),e.push(R),i>ki&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function il(s,e,t){const n=new tn(s,e,t);return n.texture.mapping=fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $s(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Rp(s,e,t){const n=new Float32Array(ci),i=new D(0,1,0);return new kt({name:"SphericalGaussianBlur",defines:{n:ci,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ho(),fragmentShader:`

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
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function sl(){return new kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ho(),fragmentShader:`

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
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function rl(){return new kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ho(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function ho(){return`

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
	`}function Pp(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ha||l===ua,h=l===Wi||l===Xi;if(c||h){let u=e.get(o);const p=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new Wa(s)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new Wa(s)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Lp(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&si("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Ip(s,e,t,n){const i={},r=new WeakMap;function a(u){const p=u.target;p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete i[p.id];const d=r.get(p);d&&(e.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(u,p){return i[p.id]===!0||(p.addEventListener("dispose",a),i[p.id]=!0,t.memory.geometries++),p}function l(u){const p=u.attributes;for(const d in p)e.update(p[d],s.ARRAY_BUFFER)}function c(u){const p=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const y=d.array;v=d.version;for(let T=0,S=y.length;T<S;T+=3){const R=y[T+0],L=y[T+1],A=y[T+2];p.push(R,L,L,A,A,R)}}else if(g!==void 0){const y=g.array;v=g.version;for(let T=0,S=y.length/3-1;T<S;T+=3){const R=T+0,L=T+1,A=T+2;p.push(R,L,L,A,A,R)}}else return;const m=new(ic(p)?oc:ac)(p,1);m.version=v;const f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){const p=r.get(u);if(p){const d=u.index;d!==null&&p.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Dp(s,e,t){let n;function i(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){s.drawElements(n,d,r,p*a),t.update(d,n,1)}function c(p,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,p*a,g),t.update(d,n,g))}function h(p,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,g);let m=0;for(let f=0;f<g;f++)m+=d[f];t.update(m,n,1)}function u(p,d,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)c(p[f]/a,d[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,v,0,g);let f=0;for(let y=0;y<g;y++)f+=d[y]*v[y];t.update(f,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Fp(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Up(s,e,t){const n=new WeakMap,i=new lt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let p=n.get(o);if(p===void 0||p.count!==u){let M=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var d=M;p!==void 0&&p.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let S=0;g===!0&&(S=1),v===!0&&(S=2),m===!0&&(S=3);let R=o.attributes.position.count*S,L=1;R>e.maxTextureSize&&(L=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const A=new Float32Array(R*L*4*u),P=new sc(A,R,L,u);P.type=An,P.needsUpdate=!0;const b=S*4;for(let I=0;I<u;I++){const H=f[I],B=y[I],X=T[I],U=R*L*4*I;for(let $=0;$<H.count;$++){const z=$*b;g===!0&&(i.fromBufferAttribute(H,$),A[U+z+0]=i.x,A[U+z+1]=i.y,A[U+z+2]=i.z,A[U+z+3]=0),v===!0&&(i.fromBufferAttribute(B,$),A[U+z+4]=i.x,A[U+z+5]=i.y,A[U+z+6]=i.z,A[U+z+7]=0),m===!0&&(i.fromBufferAttribute(X,$),A[U+z+8]=i.x,A[U+z+9]=i.y,A[U+z+10]=i.z,A[U+z+11]=X.itemSize===4?i.w:1)}}p={count:u,texture:P,size:new Re(R,L)},n.set(o,p),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function Np(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;i.get(p)!==c&&(p.update(),i.set(p,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const gc=new zt,al=new fc(1,1),vc=new sc,_c=new ou,Mc=new hc,ol=[],ll=[],cl=new Float32Array(16),hl=new Float32Array(9),ul=new Float32Array(4);function Qi(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=ol[i];if(r===void 0&&(r=new Float32Array(i),ol[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function xt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function St(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function mr(s,e){let t=ll[e];t===void 0&&(t=new Int32Array(e),ll[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Op(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Bp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;s.uniform2fv(this.addr,e),St(t,e)}}function kp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;s.uniform3fv(this.addr,e),St(t,e)}}function zp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;s.uniform4fv(this.addr,e),St(t,e)}}function Gp(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),St(t,e)}else{if(xt(t,n))return;ul.set(n),s.uniformMatrix2fv(this.addr,!1,ul),St(t,n)}}function Hp(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),St(t,e)}else{if(xt(t,n))return;hl.set(n),s.uniformMatrix3fv(this.addr,!1,hl),St(t,n)}}function Vp(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),St(t,e)}else{if(xt(t,n))return;cl.set(n),s.uniformMatrix4fv(this.addr,!1,cl),St(t,n)}}function Wp(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Xp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;s.uniform2iv(this.addr,e),St(t,e)}}function qp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;s.uniform3iv(this.addr,e),St(t,e)}}function Yp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;s.uniform4iv(this.addr,e),St(t,e)}}function $p(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Zp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;s.uniform2uiv(this.addr,e),St(t,e)}}function Kp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;s.uniform3uiv(this.addr,e),St(t,e)}}function jp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;s.uniform4uiv(this.addr,e),St(t,e)}}function Jp(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(al.compareFunction=nc,r=al):r=gc,t.setTexture2D(e||r,i)}function Qp(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||_c,i)}function em(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Mc,i)}function tm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||vc,i)}function nm(s){switch(s){case 5126:return Op;case 35664:return Bp;case 35665:return kp;case 35666:return zp;case 35674:return Gp;case 35675:return Hp;case 35676:return Vp;case 5124:case 35670:return Wp;case 35667:case 35671:return Xp;case 35668:case 35672:return qp;case 35669:case 35673:return Yp;case 5125:return $p;case 36294:return Zp;case 36295:return Kp;case 36296:return jp;case 35678:case 36198:case 36298:case 36306:case 35682:return Jp;case 35679:case 36299:case 36307:return Qp;case 35680:case 36300:case 36308:case 36293:return em;case 36289:case 36303:case 36311:case 36292:return tm}}function im(s,e){s.uniform1fv(this.addr,e)}function sm(s,e){const t=Qi(e,this.size,2);s.uniform2fv(this.addr,t)}function rm(s,e){const t=Qi(e,this.size,3);s.uniform3fv(this.addr,t)}function am(s,e){const t=Qi(e,this.size,4);s.uniform4fv(this.addr,t)}function om(s,e){const t=Qi(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function lm(s,e){const t=Qi(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function cm(s,e){const t=Qi(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function hm(s,e){s.uniform1iv(this.addr,e)}function um(s,e){s.uniform2iv(this.addr,e)}function dm(s,e){s.uniform3iv(this.addr,e)}function fm(s,e){s.uniform4iv(this.addr,e)}function pm(s,e){s.uniform1uiv(this.addr,e)}function mm(s,e){s.uniform2uiv(this.addr,e)}function gm(s,e){s.uniform3uiv(this.addr,e)}function vm(s,e){s.uniform4uiv(this.addr,e)}function _m(s,e,t){const n=this.cache,i=e.length,r=mr(t,i);xt(n,r)||(s.uniform1iv(this.addr,r),St(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||gc,r[a])}function Mm(s,e,t){const n=this.cache,i=e.length,r=mr(t,i);xt(n,r)||(s.uniform1iv(this.addr,r),St(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||_c,r[a])}function xm(s,e,t){const n=this.cache,i=e.length,r=mr(t,i);xt(n,r)||(s.uniform1iv(this.addr,r),St(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Mc,r[a])}function Sm(s,e,t){const n=this.cache,i=e.length,r=mr(t,i);xt(n,r)||(s.uniform1iv(this.addr,r),St(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||vc,r[a])}function ym(s){switch(s){case 5126:return im;case 35664:return sm;case 35665:return rm;case 35666:return am;case 35674:return om;case 35675:return lm;case 35676:return cm;case 5124:case 35670:return hm;case 35667:case 35671:return um;case 35668:case 35672:return dm;case 35669:case 35673:return fm;case 5125:return pm;case 36294:return mm;case 36295:return gm;case 36296:return vm;case 35678:case 36198:case 36298:case 36306:case 35682:return _m;case 35679:case 36299:case 36307:return Mm;case 35680:case 36300:case 36308:case 36293:return xm;case 36289:case 36303:case 36311:case 36292:return Sm}}class Tm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=nm(t.type)}}class bm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ym(t.type)}}class Em{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const Kr=/(\w+)(\])?(\[|\.)?/g;function dl(s,e){s.seq.push(e),s.map[e.id]=e}function wm(s,e,t){const n=s.name,i=n.length;for(Kr.lastIndex=0;;){const r=Kr.exec(n),a=Kr.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){dl(t,c===void 0?new Tm(o,s,e):new bm(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Em(o),dl(t,u)),t=u}}}class nr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);wm(r,a,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function fl(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const Am=37297;let Cm=0;function Rm(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const pl=new Ve;function Pm(s){Qe._getMatrix(pl,Qe.workingColorSpace,s);const e=`mat3( ${pl.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(s)){case or:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function ml(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Rm(s.getShaderSource(e),a)}else return i}function Lm(s,e){const t=Pm(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Im(s,e){let t;switch(e){case Bl:t="Linear";break;case kl:t="Reinhard";break;case zl:t="Cineon";break;case Za:t="ACESFilmic";break;case Hl:t="AgX";break;case Vl:t="Neutral";break;case Gl:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Zs=new D;function Dm(){Qe.getLuminanceCoefficients(Zs);const s=Zs.x.toFixed(4),e=Zs.y.toFixed(4),t=Zs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ps).join(`
`)}function Um(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Nm(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function ps(s){return s!==""}function gl(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vl(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Om=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xa(s){return s.replace(Om,km)}const Bm=new Map;function km(s,e){let t=Xe[e];if(t===void 0){const n=Bm.get(e);if(n!==void 0)t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Xa(t)}const zm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _l(s){return s.replace(zm,Gm)}function Gm(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ml(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Hm(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Nl?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===sh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===wn&&(e="SHADOWMAP_TYPE_VSM"),e}function Vm(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Wi:case Xi:e="ENVMAP_TYPE_CUBE";break;case fr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Wm(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Xi:e="ENVMAP_MODE_REFRACTION";break}return e}function Xm(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ol:e="ENVMAP_BLENDING_MULTIPLY";break;case Th:e="ENVMAP_BLENDING_MIX";break;case bh:e="ENVMAP_BLENDING_ADD";break}return e}function qm(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ym(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Hm(t),c=Vm(t),h=Wm(t),u=Xm(t),p=qm(t),d=Fm(t),g=Um(r),v=i.createProgram();let m,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ps).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ps).join(`
`),f.length>0&&(f+=`
`)):(m=[Ml(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ps).join(`
`),f=[Ml(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wn?"#define TONE_MAPPING":"",t.toneMapping!==Wn?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Wn?Im("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Lm("linearToOutputTexel",t.outputColorSpace),Dm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ps).join(`
`)),a=Xa(a),a=gl(a,t),a=vl(a,t),o=Xa(o),o=gl(o,t),o=vl(o,t),a=_l(a),o=_l(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===yo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const T=y+m+a,S=y+f+o,R=fl(i,i.VERTEX_SHADER,T),L=fl(i,i.FRAGMENT_SHADER,S);i.attachShader(v,R),i.attachShader(v,L),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function A(I){if(s.debug.checkShaderErrors){const H=i.getProgramInfoLog(v).trim(),B=i.getShaderInfoLog(R).trim(),X=i.getShaderInfoLog(L).trim();let U=!0,$=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(U=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,R,L);else{const z=ml(i,R,"vertex"),N=ml(i,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+z+`
`+N)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(B===""||X==="")&&($=!1);$&&(I.diagnostics={runnable:U,programLog:H,vertexShader:{log:B,prefix:m},fragmentShader:{log:X,prefix:f}})}i.deleteShader(R),i.deleteShader(L),P=new nr(i,v),b=Nm(i,v)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,Am)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cm++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=L,this}let $m=0;class Zm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Km(e),t.set(e,n)),n}}class Km{constructor(e){this.id=$m++,this.code=e,this.usedTimes=0}}function jm(s,e,t,n,i,r,a){const o=new ro,l=new Zm,c=new Set,h=[],u=i.logarithmicDepthBuffer,p=i.vertexTextures;let d=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,I,H,B){const X=H.fog,U=B.geometry,$=b.isMeshStandardMaterial?H.environment:null,z=(b.isMeshStandardMaterial?t:e).get(b.envMap||$),N=z&&z.mapping===fr?z.image.height:null,Z=g[b.type];b.precision!==null&&(d=i.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const te=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,le=te!==void 0?te.length:0;let Ee=0;U.morphAttributes.position!==void 0&&(Ee=1),U.morphAttributes.normal!==void 0&&(Ee=2),U.morphAttributes.color!==void 0&&(Ee=3);let Pe,Y,ee,ge;if(Z){const Ze=pn[Z];Pe=Ze.vertexShader,Y=Ze.fragmentShader}else Pe=b.vertexShader,Y=b.fragmentShader,l.update(b),ee=l.getVertexShaderID(b),ge=l.getFragmentShaderID(b);const ne=s.getRenderTarget(),Se=s.state.buffers.depth.getReversed(),Ue=B.isInstancedMesh===!0,Ce=B.isBatchedMesh===!0,Ke=!!b.map,He=!!b.matcap,we=!!z,C=!!b.aoMap,tt=!!b.lightMap,Fe=!!b.bumpMap,Oe=!!b.normalMap,ye=!!b.displacementMap,Ye=!!b.emissiveMap,Me=!!b.metalnessMap,E=!!b.roughnessMap,_=b.anisotropy>0,G=b.clearcoat>0,j=b.dispersion>0,Q=b.iridescence>0,K=b.sheen>0,Te=b.transmission>0,ce=_&&!!b.anisotropyMap,fe=G&&!!b.clearcoatMap,We=G&&!!b.clearcoatNormalMap,se=G&&!!b.clearcoatRoughnessMap,_e=Q&&!!b.iridescenceMap,pe=Q&&!!b.iridescenceThicknessMap,ve=K&&!!b.sheenColorMap,oe=K&&!!b.sheenRoughnessMap,Be=!!b.specularMap,Ie=!!b.specularColorMap,$e=!!b.specularIntensityMap,F=Te&&!!b.transmissionMap,re=Te&&!!b.thicknessMap,q=!!b.gradientMap,J=!!b.alphaMap,ue=b.alphaTest>0,he=!!b.alphaHash,Ne=!!b.extensions;let nt=Wn;b.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(nt=s.toneMapping);const ut={shaderID:Z,shaderType:b.type,shaderName:b.name,vertexShader:Pe,fragmentShader:Y,defines:b.defines,customVertexShaderID:ee,customFragmentShaderID:ge,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Ce,batchingColor:Ce&&B._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&B.instanceColor!==null,instancingMorph:Ue&&B.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ne===null?s.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:$i,alphaToCoverage:!!b.alphaToCoverage,map:Ke,matcap:He,envMap:we,envMapMode:we&&z.mapping,envMapCubeUVHeight:N,aoMap:C,lightMap:tt,bumpMap:Fe,normalMap:Oe,displacementMap:p&&ye,emissiveMap:Ye,normalMapObjectSpace:Oe&&b.normalMapType===Ch,normalMapTangentSpace:Oe&&b.normalMapType===tc,metalnessMap:Me,roughnessMap:E,anisotropy:_,anisotropyMap:ce,clearcoat:G,clearcoatMap:fe,clearcoatNormalMap:We,clearcoatRoughnessMap:se,dispersion:j,iridescence:Q,iridescenceMap:_e,iridescenceThicknessMap:pe,sheen:K,sheenColorMap:ve,sheenRoughnessMap:oe,specularMap:Be,specularColorMap:Ie,specularIntensityMap:$e,transmission:Te,transmissionMap:F,thicknessMap:re,gradientMap:q,opaque:b.transparent===!1&&b.blending===zi&&b.alphaToCoverage===!1,alphaMap:J,alphaTest:ue,alphaHash:he,combine:b.combine,mapUv:Ke&&v(b.map.channel),aoMapUv:C&&v(b.aoMap.channel),lightMapUv:tt&&v(b.lightMap.channel),bumpMapUv:Fe&&v(b.bumpMap.channel),normalMapUv:Oe&&v(b.normalMap.channel),displacementMapUv:ye&&v(b.displacementMap.channel),emissiveMapUv:Ye&&v(b.emissiveMap.channel),metalnessMapUv:Me&&v(b.metalnessMap.channel),roughnessMapUv:E&&v(b.roughnessMap.channel),anisotropyMapUv:ce&&v(b.anisotropyMap.channel),clearcoatMapUv:fe&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:We&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:oe&&v(b.sheenRoughnessMap.channel),specularMapUv:Be&&v(b.specularMap.channel),specularColorMapUv:Ie&&v(b.specularColorMap.channel),specularIntensityMapUv:$e&&v(b.specularIntensityMap.channel),transmissionMapUv:F&&v(b.transmissionMap.channel),thicknessMapUv:re&&v(b.thicknessMap.channel),alphaMapUv:J&&v(b.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Oe||_),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!U.attributes.uv&&(Ke||J),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Se,skinning:B.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Ee,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:nt,decodeVideoTexture:Ke&&b.map.isVideoTexture===!0&&Qe.getTransfer(b.map.colorSpace)===at,decodeVideoTextureEmissive:Ye&&b.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(b.emissiveMap.colorSpace)===at,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Qt,flipSided:b.side===Rt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ne&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&b.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut}function f(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const I in b.defines)M.push(I),M.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(y(M,b),T(M,b),M.push(s.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function T(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function S(b){const M=g[b.type];let I;if(M){const H=pn[M];I=xs.clone(H.uniforms)}else I=b.uniforms;return I}function R(b,M){let I;for(let H=0,B=h.length;H<B;H++){const X=h[H];if(X.cacheKey===M){I=X,++I.usedTimes;break}}return I===void 0&&(I=new Ym(s,M,b,r),h.push(I)),I}function L(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:S,acquireProgram:R,releaseProgram:L,releaseShaderCache:A,programs:h,dispose:P}}function Jm(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Qm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function xl(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Sl(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,p,d,g,v,m){let f=s[e];return f===void 0?(f={id:u.id,object:u,geometry:p,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},s[e]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=d,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=m),e++,f}function o(u,p,d,g,v,m){const f=a(u,p,d,g,v,m);d.transmission>0?n.push(f):d.transparent===!0?i.push(f):t.push(f)}function l(u,p,d,g,v,m){const f=a(u,p,d,g,v,m);d.transmission>0?n.unshift(f):d.transparent===!0?i.unshift(f):t.unshift(f)}function c(u,p){t.length>1&&t.sort(u||Qm),n.length>1&&n.sort(p||xl),i.length>1&&i.sort(p||xl)}function h(){for(let u=e,p=s.length;u<p;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function eg(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new Sl,s.set(n,[a])):i>=r.length?(a=new Sl,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function tg(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new ae};break;case"SpotLight":t={position:new D,direction:new D,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":t={color:new ae,position:new D,halfWidth:new D,halfHeight:new D};break}return s[e.id]=t,t}}}function ng(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let ig=0;function sg(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function rg(s){const e=new tg,t=ng(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const i=new D,r=new rt,a=new rt;function o(c){let h=0,u=0,p=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,v=0,m=0,f=0,y=0,T=0,S=0,R=0,L=0,A=0;c.sort(sg);for(let b=0,M=c.length;b<M;b++){const I=c[b],H=I.color,B=I.intensity,X=I.distance,U=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=H.r*B,u+=H.g*B,p+=H.b*B;else if(I.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(I.sh.coefficients[$],B);A++}else if(I.isDirectionalLight){const $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const z=I.shadow,N=t.get(I);N.shadowIntensity=z.intensity,N.shadowBias=z.bias,N.shadowNormalBias=z.normalBias,N.shadowRadius=z.radius,N.shadowMapSize=z.mapSize,n.directionalShadow[d]=N,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=I.shadow.matrix,y++}n.directional[d]=$,d++}else if(I.isSpotLight){const $=e.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(H).multiplyScalar(B),$.distance=X,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,n.spot[v]=$;const z=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,z.updateMatrices(I),I.castShadow&&L++),n.spotLightMatrix[v]=z.matrix,I.castShadow){const N=t.get(I);N.shadowIntensity=z.intensity,N.shadowBias=z.bias,N.shadowNormalBias=z.normalBias,N.shadowRadius=z.radius,N.shadowMapSize=z.mapSize,n.spotShadow[v]=N,n.spotShadowMap[v]=U,S++}v++}else if(I.isRectAreaLight){const $=e.get(I);$.color.copy(H).multiplyScalar(B),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=$,m++}else if(I.isPointLight){const $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){const z=I.shadow,N=t.get(I);N.shadowIntensity=z.intensity,N.shadowBias=z.bias,N.shadowNormalBias=z.normalBias,N.shadowRadius=z.radius,N.shadowMapSize=z.mapSize,N.shadowCameraNear=z.camera.near,N.shadowCameraFar=z.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=I.shadow.matrix,T++}n.point[g]=$,g++}else if(I.isHemisphereLight){const $=e.get(I);$.skyColor.copy(I.color).multiplyScalar(B),$.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[f]=$,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;const P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==y||P.numPointShadows!==T||P.numSpotShadows!==S||P.numSpotMaps!==R||P.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=S+R-L,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=A,P.directionalLength=d,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=y,P.numPointShadows=T,P.numSpotShadows=S,P.numSpotMaps=R,P.numLightProbes=A,n.version=ig++)}function l(c,h){let u=0,p=0,d=0,g=0,v=0;const m=h.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){const T=c[f];if(T.isDirectionalLight){const S=n.directional[u];S.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),u++}else if(T.isSpotLight){const S=n.spot[d];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),d++}else if(T.isRectAreaLight){const S=n.rectArea[g];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(T.width*.5,0,0),S.halfHeight.set(0,T.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(T.isPointLight){const S=n.point[p];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(m),p++}else if(T.isHemisphereLight){const S=n.hemi[v];S.direction.setFromMatrixPosition(T.matrixWorld),S.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function yl(s){const e=new rg(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function ag(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new yl(s),e.set(i,[o])):r>=a.length?(o=new yl(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lg=`uniform sampler2D shadow_pass;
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
}`;function cg(s,e,t){let n=new ao;const i=new Re,r=new Re,a=new lt,o=new Pu({depthPacking:Ah}),l=new Lu,c={},h=t.maxTextureSize,u={[Xn]:Rt,[Rt]:Xn,[Qt]:Qt},p=new kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:og,fragmentShader:lg}),d=p.clone();d.defines.HORIZONTAL_PASS=1;const g=new Vt;g.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ae(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nl;let f=this.type;this.render=function(L,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||L.length===0)return;const b=s.getRenderTarget(),M=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),H=s.state;H.setBlending(Rn),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const B=f!==wn&&this.type===wn,X=f===wn&&this.type!==wn;for(let U=0,$=L.length;U<$;U++){const z=L[U],N=z.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;i.copy(N.mapSize);const Z=N.getFrameExtents();if(i.multiply(Z),r.copy(N.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Z.x),i.x=r.x*Z.x,N.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Z.y),i.y=r.y*Z.y,N.mapSize.y=r.y)),N.map===null||B===!0||X===!0){const le=this.type!==wn?{minFilter:dn,magFilter:dn}:{};N.map!==null&&N.map.dispose(),N.map=new tn(i.x,i.y,le),N.map.texture.name=z.name+".shadowMap",N.camera.updateProjectionMatrix()}s.setRenderTarget(N.map),s.clear();const te=N.getViewportCount();for(let le=0;le<te;le++){const Ee=N.getViewport(le);a.set(r.x*Ee.x,r.y*Ee.y,r.x*Ee.z,r.y*Ee.w),H.viewport(a),N.updateMatrices(z,le),n=N.getFrustum(),S(A,P,N.camera,z,this.type)}N.isPointLightShadow!==!0&&this.type===wn&&y(N,P),N.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(b,M,I)};function y(L,A){const P=e.update(v);p.defines.VSM_SAMPLES!==L.blurSamples&&(p.defines.VSM_SAMPLES=L.blurSamples,d.defines.VSM_SAMPLES=L.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new tn(i.x,i.y)),p.uniforms.shadow_pass.value=L.map.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,s.setRenderTarget(L.mapPass),s.clear(),s.renderBufferDirect(A,null,P,p,v,null),d.uniforms.shadow_pass.value=L.mapPass.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,s.setRenderTarget(L.map),s.clear(),s.renderBufferDirect(A,null,P,d,v,null)}function T(L,A,P,b){let M=null;const I=P.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(I!==void 0)M=I;else if(M=P.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const H=M.uuid,B=A.uuid;let X=c[H];X===void 0&&(X={},c[H]=X);let U=X[B];U===void 0&&(U=M.clone(),X[B]=U,A.addEventListener("dispose",R)),M=U}if(M.visible=A.visible,M.wireframe=A.wireframe,b===wn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const H=s.properties.get(M);H.light=P}return M}function S(L,A,P,b,M){if(L.visible===!1)return;if(L.layers.test(A.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&M===wn)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,L.matrixWorld);const B=e.update(L),X=L.material;if(Array.isArray(X)){const U=B.groups;for(let $=0,z=U.length;$<z;$++){const N=U[$],Z=X[N.materialIndex];if(Z&&Z.visible){const te=T(L,Z,b,M);L.onBeforeShadow(s,L,A,P,B,te,N),s.renderBufferDirect(P,null,B,te,L,N),L.onAfterShadow(s,L,A,P,B,te,N)}}}else if(X.visible){const U=T(L,X,b,M);L.onBeforeShadow(s,L,A,P,B,U,null),s.renderBufferDirect(P,null,B,U,L,null),L.onAfterShadow(s,L,A,P,B,U,null)}}const H=L.children;for(let B=0,X=H.length;B<X;B++)S(H[B],A,P,b,M)}function R(L){L.target.removeEventListener("dispose",R);for(const P in c){const b=c[P],M=L.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const hg={[ia]:sa,[ra]:la,[aa]:ca,[Vi]:oa,[sa]:ia,[la]:ra,[ca]:aa,[oa]:Vi};function ug(s,e){function t(){let F=!1;const re=new lt;let q=null;const J=new lt(0,0,0,0);return{setMask:function(ue){q!==ue&&!F&&(s.colorMask(ue,ue,ue,ue),q=ue)},setLocked:function(ue){F=ue},setClear:function(ue,he,Ne,nt,ut){ut===!0&&(ue*=nt,he*=nt,Ne*=nt),re.set(ue,he,Ne,nt),J.equals(re)===!1&&(s.clearColor(ue,he,Ne,nt),J.copy(re))},reset:function(){F=!1,q=null,J.set(-1,0,0,0)}}}function n(){let F=!1,re=!1,q=null,J=null,ue=null;return{setReversed:function(he){if(re!==he){const Ne=e.get("EXT_clip_control");re?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT);const nt=ue;ue=null,this.setClear(nt)}re=he},getReversed:function(){return re},setTest:function(he){he?ne(s.DEPTH_TEST):Se(s.DEPTH_TEST)},setMask:function(he){q!==he&&!F&&(s.depthMask(he),q=he)},setFunc:function(he){if(re&&(he=hg[he]),J!==he){switch(he){case ia:s.depthFunc(s.NEVER);break;case sa:s.depthFunc(s.ALWAYS);break;case ra:s.depthFunc(s.LESS);break;case Vi:s.depthFunc(s.LEQUAL);break;case aa:s.depthFunc(s.EQUAL);break;case oa:s.depthFunc(s.GEQUAL);break;case la:s.depthFunc(s.GREATER);break;case ca:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=he}},setLocked:function(he){F=he},setClear:function(he){ue!==he&&(re&&(he=1-he),s.clearDepth(he),ue=he)},reset:function(){F=!1,q=null,J=null,ue=null,re=!1}}}function i(){let F=!1,re=null,q=null,J=null,ue=null,he=null,Ne=null,nt=null,ut=null;return{setTest:function(Ze){F||(Ze?ne(s.STENCIL_TEST):Se(s.STENCIL_TEST))},setMask:function(Ze){re!==Ze&&!F&&(s.stencilMask(Ze),re=Ze)},setFunc:function(Ze,gt,Ft){(q!==Ze||J!==gt||ue!==Ft)&&(s.stencilFunc(Ze,gt,Ft),q=Ze,J=gt,ue=Ft)},setOp:function(Ze,gt,Ft){(he!==Ze||Ne!==gt||nt!==Ft)&&(s.stencilOp(Ze,gt,Ft),he=Ze,Ne=gt,nt=Ft)},setLocked:function(Ze){F=Ze},setClear:function(Ze){ut!==Ze&&(s.clearStencil(Ze),ut=Ze)},reset:function(){F=!1,re=null,q=null,J=null,ue=null,he=null,Ne=null,nt=null,ut=null}}}const r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},p=new WeakMap,d=[],g=null,v=!1,m=null,f=null,y=null,T=null,S=null,R=null,L=null,A=new ae(0,0,0),P=0,b=!1,M=null,I=null,H=null,B=null,X=null;const U=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,z=0;const N=s.getParameter(s.VERSION);N.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(N)[1]),$=z>=1):N.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),$=z>=2);let Z=null,te={};const le=s.getParameter(s.SCISSOR_BOX),Ee=s.getParameter(s.VIEWPORT),Pe=new lt().fromArray(le),Y=new lt().fromArray(Ee);function ee(F,re,q,J){const ue=new Uint8Array(4),he=s.createTexture();s.bindTexture(F,he),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ne=0;Ne<q;Ne++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(re,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,ue):s.texImage2D(re+Ne,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ue);return he}const ge={};ge[s.TEXTURE_2D]=ee(s.TEXTURE_2D,s.TEXTURE_2D,1),ge[s.TEXTURE_CUBE_MAP]=ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[s.TEXTURE_2D_ARRAY]=ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ge[s.TEXTURE_3D]=ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(s.DEPTH_TEST),a.setFunc(Vi),Fe(!1),Oe(_o),ne(s.CULL_FACE),C(Rn);function ne(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function Se(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function Ue(F,re){return u[F]!==re?(s.bindFramebuffer(F,re),u[F]=re,F===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=re),F===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=re),!0):!1}function Ce(F,re){let q=d,J=!1;if(F){q=p.get(re),q===void 0&&(q=[],p.set(re,q));const ue=F.textures;if(q.length!==ue.length||q[0]!==s.COLOR_ATTACHMENT0){for(let he=0,Ne=ue.length;he<Ne;he++)q[he]=s.COLOR_ATTACHMENT0+he;q.length=ue.length,J=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,J=!0);J&&s.drawBuffers(q)}function Ke(F){return g!==F?(s.useProgram(F),g=F,!0):!1}const He={[oi]:s.FUNC_ADD,[ah]:s.FUNC_SUBTRACT,[oh]:s.FUNC_REVERSE_SUBTRACT};He[lh]=s.MIN,He[ch]=s.MAX;const we={[hh]:s.ZERO,[uh]:s.ONE,[dh]:s.SRC_COLOR,[ta]:s.SRC_ALPHA,[_h]:s.SRC_ALPHA_SATURATE,[gh]:s.DST_COLOR,[ph]:s.DST_ALPHA,[fh]:s.ONE_MINUS_SRC_COLOR,[na]:s.ONE_MINUS_SRC_ALPHA,[vh]:s.ONE_MINUS_DST_COLOR,[mh]:s.ONE_MINUS_DST_ALPHA,[Mh]:s.CONSTANT_COLOR,[xh]:s.ONE_MINUS_CONSTANT_COLOR,[Sh]:s.CONSTANT_ALPHA,[yh]:s.ONE_MINUS_CONSTANT_ALPHA};function C(F,re,q,J,ue,he,Ne,nt,ut,Ze){if(F===Rn){v===!0&&(Se(s.BLEND),v=!1);return}if(v===!1&&(ne(s.BLEND),v=!0),F!==rh){if(F!==m||Ze!==b){if((f!==oi||S!==oi)&&(s.blendEquation(s.FUNC_ADD),f=oi,S=oi),Ze)switch(F){case zi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ht:s.blendFunc(s.ONE,s.ONE);break;case Mo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xo:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case zi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ht:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Mo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xo:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,T=null,R=null,L=null,A.set(0,0,0),P=0,m=F,b=Ze}return}ue=ue||re,he=he||q,Ne=Ne||J,(re!==f||ue!==S)&&(s.blendEquationSeparate(He[re],He[ue]),f=re,S=ue),(q!==y||J!==T||he!==R||Ne!==L)&&(s.blendFuncSeparate(we[q],we[J],we[he],we[Ne]),y=q,T=J,R=he,L=Ne),(nt.equals(A)===!1||ut!==P)&&(s.blendColor(nt.r,nt.g,nt.b,ut),A.copy(nt),P=ut),m=F,b=!1}function tt(F,re){F.side===Qt?Se(s.CULL_FACE):ne(s.CULL_FACE);let q=F.side===Rt;re&&(q=!q),Fe(q),F.blending===zi&&F.transparent===!1?C(Rn):C(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const J=F.stencilWrite;o.setTest(J),J&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ye(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ne(s.SAMPLE_ALPHA_TO_COVERAGE):Se(s.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(F){M!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),M=F)}function Oe(F){F!==nh?(ne(s.CULL_FACE),F!==I&&(F===_o?s.cullFace(s.BACK):F===ih?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Se(s.CULL_FACE),I=F}function ye(F){F!==H&&($&&s.lineWidth(F),H=F)}function Ye(F,re,q){F?(ne(s.POLYGON_OFFSET_FILL),(B!==re||X!==q)&&(s.polygonOffset(re,q),B=re,X=q)):Se(s.POLYGON_OFFSET_FILL)}function Me(F){F?ne(s.SCISSOR_TEST):Se(s.SCISSOR_TEST)}function E(F){F===void 0&&(F=s.TEXTURE0+U-1),Z!==F&&(s.activeTexture(F),Z=F)}function _(F,re,q){q===void 0&&(Z===null?q=s.TEXTURE0+U-1:q=Z);let J=te[q];J===void 0&&(J={type:void 0,texture:void 0},te[q]=J),(J.type!==F||J.texture!==re)&&(Z!==q&&(s.activeTexture(q),Z=q),s.bindTexture(F,re||ge[F]),J.type=F,J.texture=re)}function G(){const F=te[Z];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function j(){try{s.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{s.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{s.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Te(){try{s.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ce(){try{s.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function fe(){try{s.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function We(){try{s.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function se(){try{s.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _e(){try{s.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pe(){try{s.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ve(F){Pe.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),Pe.copy(F))}function oe(F){Y.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),Y.copy(F))}function Be(F,re){let q=c.get(re);q===void 0&&(q=new WeakMap,c.set(re,q));let J=q.get(F);J===void 0&&(J=s.getUniformBlockIndex(re,F.name),q.set(F,J))}function Ie(F,re){const J=c.get(re).get(F);l.get(re)!==J&&(s.uniformBlockBinding(re,J,F.__bindingPointIndex),l.set(re,J))}function $e(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},Z=null,te={},u={},p=new WeakMap,d=[],g=null,v=!1,m=null,f=null,y=null,T=null,S=null,R=null,L=null,A=new ae(0,0,0),P=0,b=!1,M=null,I=null,H=null,B=null,X=null,Pe.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ne,disable:Se,bindFramebuffer:Ue,drawBuffers:Ce,useProgram:Ke,setBlending:C,setMaterial:tt,setFlipSided:Fe,setCullFace:Oe,setLineWidth:ye,setPolygonOffset:Ye,setScissorTest:Me,activeTexture:E,bindTexture:_,unbindTexture:G,compressedTexImage2D:j,compressedTexImage3D:Q,texImage2D:_e,texImage3D:pe,updateUBOMapping:Be,uniformBlockBinding:Ie,texStorage2D:We,texStorage3D:se,texSubImage2D:K,texSubImage3D:Te,compressedTexSubImage2D:ce,compressedTexSubImage3D:fe,scissor:ve,viewport:oe,reset:$e}}function dg(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,h=new WeakMap;let u;const p=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,_){return d?new OffscreenCanvas(E,_):cr("canvas")}function v(E,_,G){let j=1;const Q=Me(E);if((Q.width>G||Q.height>G)&&(j=G/Math.max(Q.width,Q.height)),j<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const K=Math.floor(j*Q.width),Te=Math.floor(j*Q.height);u===void 0&&(u=g(K,Te));const ce=_?g(K,Te):u;return ce.width=K,ce.height=Te,ce.getContext("2d").drawImage(E,0,0,K,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+K+"x"+Te+")."),ce}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function m(E){return E.generateMipmaps}function f(E){s.generateMipmap(E)}function y(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(E,_,G,j,Q=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let K=_;if(_===s.RED&&(G===s.FLOAT&&(K=s.R32F),G===s.HALF_FLOAT&&(K=s.R16F),G===s.UNSIGNED_BYTE&&(K=s.R8)),_===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.R8UI),G===s.UNSIGNED_SHORT&&(K=s.R16UI),G===s.UNSIGNED_INT&&(K=s.R32UI),G===s.BYTE&&(K=s.R8I),G===s.SHORT&&(K=s.R16I),G===s.INT&&(K=s.R32I)),_===s.RG&&(G===s.FLOAT&&(K=s.RG32F),G===s.HALF_FLOAT&&(K=s.RG16F),G===s.UNSIGNED_BYTE&&(K=s.RG8)),_===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.RG8UI),G===s.UNSIGNED_SHORT&&(K=s.RG16UI),G===s.UNSIGNED_INT&&(K=s.RG32UI),G===s.BYTE&&(K=s.RG8I),G===s.SHORT&&(K=s.RG16I),G===s.INT&&(K=s.RG32I)),_===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.RGB8UI),G===s.UNSIGNED_SHORT&&(K=s.RGB16UI),G===s.UNSIGNED_INT&&(K=s.RGB32UI),G===s.BYTE&&(K=s.RGB8I),G===s.SHORT&&(K=s.RGB16I),G===s.INT&&(K=s.RGB32I)),_===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),G===s.UNSIGNED_INT&&(K=s.RGBA32UI),G===s.BYTE&&(K=s.RGBA8I),G===s.SHORT&&(K=s.RGBA16I),G===s.INT&&(K=s.RGBA32I)),_===s.RGB&&G===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),_===s.RGBA){const Te=Q?or:Qe.getTransfer(j);G===s.FLOAT&&(K=s.RGBA32F),G===s.HALF_FLOAT&&(K=s.RGBA16F),G===s.UNSIGNED_BYTE&&(K=Te===at?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function S(E,_){let G;return E?_===null||_===fi||_===qi?G=s.DEPTH24_STENCIL8:_===An?G=s.DEPTH32F_STENCIL8:_===_s&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===fi||_===qi?G=s.DEPTH_COMPONENT24:_===An?G=s.DEPTH_COMPONENT32F:_===_s&&(G=s.DEPTH_COMPONENT16),G}function R(E,_){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==dn&&E.minFilter!==vn?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function L(E){const _=E.target;_.removeEventListener("dispose",L),P(_),_.isVideoTexture&&h.delete(_)}function A(E){const _=E.target;_.removeEventListener("dispose",A),M(_)}function P(E){const _=n.get(E);if(_.__webglInit===void 0)return;const G=E.source,j=p.get(G);if(j){const Q=j[_.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&b(E),Object.keys(j).length===0&&p.delete(G)}n.remove(E)}function b(E){const _=n.get(E);s.deleteTexture(_.__webglTexture);const G=E.source,j=p.get(G);delete j[_.__cacheKey],a.memory.textures--}function M(E){const _=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(_.__webglFramebuffer[j]))for(let Q=0;Q<_.__webglFramebuffer[j].length;Q++)s.deleteFramebuffer(_.__webglFramebuffer[j][Q]);else s.deleteFramebuffer(_.__webglFramebuffer[j]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[j])}else{if(Array.isArray(_.__webglFramebuffer))for(let j=0;j<_.__webglFramebuffer.length;j++)s.deleteFramebuffer(_.__webglFramebuffer[j]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let j=0;j<_.__webglColorRenderbuffer.length;j++)_.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[j]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const G=E.textures;for(let j=0,Q=G.length;j<Q;j++){const K=n.get(G[j]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(G[j])}n.remove(E)}let I=0;function H(){I=0}function B(){const E=I;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),I+=1,E}function X(E){const _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function U(E,_){const G=n.get(E);if(E.isVideoTexture&&ye(E),E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){const j=E.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,E,_);return}}t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+_)}function $(E,_){const G=n.get(E);if(E.version>0&&G.__version!==E.version){Y(G,E,_);return}t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+_)}function z(E,_){const G=n.get(E);if(E.version>0&&G.__version!==E.version){Y(G,E,_);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+_)}function N(E,_){const G=n.get(E);if(E.version>0&&G.__version!==E.version){ee(G,E,_);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+_)}const Z={[hi]:s.REPEAT,[ui]:s.CLAMP_TO_EDGE,[da]:s.MIRRORED_REPEAT},te={[dn]:s.NEAREST,[Eh]:s.NEAREST_MIPMAP_NEAREST,[bs]:s.NEAREST_MIPMAP_LINEAR,[vn]:s.LINEAR,[xr]:s.LINEAR_MIPMAP_NEAREST,[di]:s.LINEAR_MIPMAP_LINEAR},le={[Rh]:s.NEVER,[Uh]:s.ALWAYS,[Ph]:s.LESS,[nc]:s.LEQUAL,[Lh]:s.EQUAL,[Fh]:s.GEQUAL,[Ih]:s.GREATER,[Dh]:s.NOTEQUAL};function Ee(E,_){if(_.type===An&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===vn||_.magFilter===xr||_.magFilter===bs||_.magFilter===di||_.minFilter===vn||_.minFilter===xr||_.minFilter===bs||_.minFilter===di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,Z[_.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,Z[_.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,Z[_.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,te[_.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,te[_.minFilter]),_.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,le[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===dn||_.minFilter!==bs&&_.minFilter!==di||_.type===An&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");s.texParameterf(E,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,i.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Pe(E,_){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",L));const j=_.source;let Q=p.get(j);Q===void 0&&(Q={},p.set(j,Q));const K=X(_);if(K!==E.__cacheKey){Q[K]===void 0&&(Q[K]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Q[K].usedTimes++;const Te=Q[E.__cacheKey];Te!==void 0&&(Q[E.__cacheKey].usedTimes--,Te.usedTimes===0&&b(_)),E.__cacheKey=K,E.__webglTexture=Q[K].texture}return G}function Y(E,_,G){let j=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&(j=s.TEXTURE_3D);const Q=Pe(E,_),K=_.source;t.bindTexture(j,E.__webglTexture,s.TEXTURE0+G);const Te=n.get(K);if(K.version!==Te.__version||Q===!0){t.activeTexture(s.TEXTURE0+G);const ce=Qe.getPrimaries(Qe.workingColorSpace),fe=_.colorSpace===Hn?null:Qe.getPrimaries(_.colorSpace),We=_.colorSpace===Hn||ce===fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let se=v(_.image,!1,i.maxTextureSize);se=Ye(_,se);const _e=r.convert(_.format,_.colorSpace),pe=r.convert(_.type);let ve=T(_.internalFormat,_e,pe,_.colorSpace,_.isVideoTexture);Ee(j,_);let oe;const Be=_.mipmaps,Ie=_.isVideoTexture!==!0,$e=Te.__version===void 0||Q===!0,F=K.dataReady,re=R(_,se);if(_.isDepthTexture)ve=S(_.format===Yi,_.type),$e&&(Ie?t.texStorage2D(s.TEXTURE_2D,1,ve,se.width,se.height):t.texImage2D(s.TEXTURE_2D,0,ve,se.width,se.height,0,_e,pe,null));else if(_.isDataTexture)if(Be.length>0){Ie&&$e&&t.texStorage2D(s.TEXTURE_2D,re,ve,Be[0].width,Be[0].height);for(let q=0,J=Be.length;q<J;q++)oe=Be[q],Ie?F&&t.texSubImage2D(s.TEXTURE_2D,q,0,0,oe.width,oe.height,_e,pe,oe.data):t.texImage2D(s.TEXTURE_2D,q,ve,oe.width,oe.height,0,_e,pe,oe.data);_.generateMipmaps=!1}else Ie?($e&&t.texStorage2D(s.TEXTURE_2D,re,ve,se.width,se.height),F&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,se.width,se.height,_e,pe,se.data)):t.texImage2D(s.TEXTURE_2D,0,ve,se.width,se.height,0,_e,pe,se.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ie&&$e&&t.texStorage3D(s.TEXTURE_2D_ARRAY,re,ve,Be[0].width,Be[0].height,se.depth);for(let q=0,J=Be.length;q<J;q++)if(oe=Be[q],_.format!==un)if(_e!==null)if(Ie){if(F)if(_.layerUpdates.size>0){const ue=Qo(oe.width,oe.height,_.format,_.type);for(const he of _.layerUpdates){const Ne=oe.data.subarray(he*ue/oe.data.BYTES_PER_ELEMENT,(he+1)*ue/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,he,oe.width,oe.height,1,_e,Ne)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,oe.width,oe.height,se.depth,_e,oe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,q,ve,oe.width,oe.height,se.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?F&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,oe.width,oe.height,se.depth,_e,pe,oe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,q,ve,oe.width,oe.height,se.depth,0,_e,pe,oe.data)}else{Ie&&$e&&t.texStorage2D(s.TEXTURE_2D,re,ve,Be[0].width,Be[0].height);for(let q=0,J=Be.length;q<J;q++)oe=Be[q],_.format!==un?_e!==null?Ie?F&&t.compressedTexSubImage2D(s.TEXTURE_2D,q,0,0,oe.width,oe.height,_e,oe.data):t.compressedTexImage2D(s.TEXTURE_2D,q,ve,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?F&&t.texSubImage2D(s.TEXTURE_2D,q,0,0,oe.width,oe.height,_e,pe,oe.data):t.texImage2D(s.TEXTURE_2D,q,ve,oe.width,oe.height,0,_e,pe,oe.data)}else if(_.isDataArrayTexture)if(Ie){if($e&&t.texStorage3D(s.TEXTURE_2D_ARRAY,re,ve,se.width,se.height,se.depth),F)if(_.layerUpdates.size>0){const q=Qo(se.width,se.height,_.format,_.type);for(const J of _.layerUpdates){const ue=se.data.subarray(J*q/se.data.BYTES_PER_ELEMENT,(J+1)*q/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,se.width,se.height,1,_e,pe,ue)}_.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,_e,pe,se.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ve,se.width,se.height,se.depth,0,_e,pe,se.data);else if(_.isData3DTexture)Ie?($e&&t.texStorage3D(s.TEXTURE_3D,re,ve,se.width,se.height,se.depth),F&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,_e,pe,se.data)):t.texImage3D(s.TEXTURE_3D,0,ve,se.width,se.height,se.depth,0,_e,pe,se.data);else if(_.isFramebufferTexture){if($e)if(Ie)t.texStorage2D(s.TEXTURE_2D,re,ve,se.width,se.height);else{let q=se.width,J=se.height;for(let ue=0;ue<re;ue++)t.texImage2D(s.TEXTURE_2D,ue,ve,q,J,0,_e,pe,null),q>>=1,J>>=1}}else if(Be.length>0){if(Ie&&$e){const q=Me(Be[0]);t.texStorage2D(s.TEXTURE_2D,re,ve,q.width,q.height)}for(let q=0,J=Be.length;q<J;q++)oe=Be[q],Ie?F&&t.texSubImage2D(s.TEXTURE_2D,q,0,0,_e,pe,oe):t.texImage2D(s.TEXTURE_2D,q,ve,_e,pe,oe);_.generateMipmaps=!1}else if(Ie){if($e){const q=Me(se);t.texStorage2D(s.TEXTURE_2D,re,ve,q.width,q.height)}F&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,_e,pe,se)}else t.texImage2D(s.TEXTURE_2D,0,ve,_e,pe,se);m(_)&&f(j),Te.__version=K.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function ee(E,_,G){if(_.image.length!==6)return;const j=Pe(E,_),Q=_.source;t.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+G);const K=n.get(Q);if(Q.version!==K.__version||j===!0){t.activeTexture(s.TEXTURE0+G);const Te=Qe.getPrimaries(Qe.workingColorSpace),ce=_.colorSpace===Hn?null:Qe.getPrimaries(_.colorSpace),fe=_.colorSpace===Hn||Te===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const We=_.isCompressedTexture||_.image[0].isCompressedTexture,se=_.image[0]&&_.image[0].isDataTexture,_e=[];for(let J=0;J<6;J++)!We&&!se?_e[J]=v(_.image[J],!0,i.maxCubemapSize):_e[J]=se?_.image[J].image:_.image[J],_e[J]=Ye(_,_e[J]);const pe=_e[0],ve=r.convert(_.format,_.colorSpace),oe=r.convert(_.type),Be=T(_.internalFormat,ve,oe,_.colorSpace),Ie=_.isVideoTexture!==!0,$e=K.__version===void 0||j===!0,F=Q.dataReady;let re=R(_,pe);Ee(s.TEXTURE_CUBE_MAP,_);let q;if(We){Ie&&$e&&t.texStorage2D(s.TEXTURE_CUBE_MAP,re,Be,pe.width,pe.height);for(let J=0;J<6;J++){q=_e[J].mipmaps;for(let ue=0;ue<q.length;ue++){const he=q[ue];_.format!==un?ve!==null?Ie?F&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue,0,0,he.width,he.height,ve,he.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue,Be,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue,0,0,he.width,he.height,ve,oe,he.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue,Be,he.width,he.height,0,ve,oe,he.data)}}}else{if(q=_.mipmaps,Ie&&$e){q.length>0&&re++;const J=Me(_e[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,re,Be,J.width,J.height)}for(let J=0;J<6;J++)if(se){Ie?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,_e[J].width,_e[J].height,ve,oe,_e[J].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Be,_e[J].width,_e[J].height,0,ve,oe,_e[J].data);for(let ue=0;ue<q.length;ue++){const Ne=q[ue].image[J].image;Ie?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue+1,0,0,Ne.width,Ne.height,ve,oe,Ne.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue+1,Be,Ne.width,Ne.height,0,ve,oe,Ne.data)}}else{Ie?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ve,oe,_e[J]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Be,ve,oe,_e[J]);for(let ue=0;ue<q.length;ue++){const he=q[ue];Ie?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue+1,0,0,ve,oe,he.image[J]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue+1,Be,ve,oe,he.image[J])}}}m(_)&&f(s.TEXTURE_CUBE_MAP),K.__version=Q.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function ge(E,_,G,j,Q,K){const Te=r.convert(G.format,G.colorSpace),ce=r.convert(G.type),fe=T(G.internalFormat,Te,ce,G.colorSpace),We=n.get(_),se=n.get(G);if(se.__renderTarget=_,!We.__hasExternalTextures){const _e=Math.max(1,_.width>>K),pe=Math.max(1,_.height>>K);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,K,fe,_e,pe,_.depth,0,Te,ce,null):t.texImage2D(Q,K,fe,_e,pe,0,Te,ce,null)}t.bindFramebuffer(s.FRAMEBUFFER,E),Oe(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,Q,se.__webglTexture,0,Fe(_)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,Q,se.__webglTexture,K),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ne(E,_,G){if(s.bindRenderbuffer(s.RENDERBUFFER,E),_.depthBuffer){const j=_.depthTexture,Q=j&&j.isDepthTexture?j.type:null,K=S(_.stencilBuffer,Q),Te=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=Fe(_);Oe(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce,K,_.width,_.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,K,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,K,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Te,s.RENDERBUFFER,E)}else{const j=_.textures;for(let Q=0;Q<j.length;Q++){const K=j[Q],Te=r.convert(K.format,K.colorSpace),ce=r.convert(K.type),fe=T(K.internalFormat,Te,ce,K.colorSpace),We=Fe(_);G&&Oe(_)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,We,fe,_.width,_.height):Oe(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,We,fe,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,fe,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Se(E,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(_.depthTexture);j.__renderTarget=_,(!j.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),U(_.depthTexture,0);const Q=j.__webglTexture,K=Fe(_);if(_.depthTexture.format===Gi)Oe(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(_.depthTexture.format===Yi)Oe(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ue(E){const _=n.get(E),G=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){const j=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),j){const Q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,j.removeEventListener("dispose",Q)};j.addEventListener("dispose",Q),_.__depthDisposeCallback=Q}_.__boundDepthTexture=j}if(E.depthTexture&&!_.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Se(_.__webglFramebuffer,E)}else if(G){_.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[j]),_.__webglDepthbuffer[j]===void 0)_.__webglDepthbuffer[j]=s.createRenderbuffer(),ne(_.__webglDepthbuffer[j],E,!1);else{const Q=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=_.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,K)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),ne(_.__webglDepthbuffer,E,!1);else{const j=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,Q)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ce(E,_,G){const j=n.get(E);_!==void 0&&ge(j.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Ue(E)}function Ke(E){const _=E.texture,G=n.get(E),j=n.get(_);E.addEventListener("dispose",A);const Q=E.textures,K=E.isWebGLCubeRenderTarget===!0,Te=Q.length>1;if(Te||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=_.version,a.memory.textures++),K){G.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(_.mipmaps&&_.mipmaps.length>0){G.__webglFramebuffer[ce]=[];for(let fe=0;fe<_.mipmaps.length;fe++)G.__webglFramebuffer[ce][fe]=s.createFramebuffer()}else G.__webglFramebuffer[ce]=s.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){G.__webglFramebuffer=[];for(let ce=0;ce<_.mipmaps.length;ce++)G.__webglFramebuffer[ce]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Te)for(let ce=0,fe=Q.length;ce<fe;ce++){const We=n.get(Q[ce]);We.__webglTexture===void 0&&(We.__webglTexture=s.createTexture(),a.memory.textures++)}if(E.samples>0&&Oe(E)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ce=0;ce<Q.length;ce++){const fe=Q[ce];G.__webglColorRenderbuffer[ce]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[ce]);const We=r.convert(fe.format,fe.colorSpace),se=r.convert(fe.type),_e=T(fe.internalFormat,We,se,fe.colorSpace,E.isXRRenderTarget===!0),pe=Fe(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,pe,_e,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,G.__webglColorRenderbuffer[ce])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),ne(G.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),Ee(s.TEXTURE_CUBE_MAP,_);for(let ce=0;ce<6;ce++)if(_.mipmaps&&_.mipmaps.length>0)for(let fe=0;fe<_.mipmaps.length;fe++)ge(G.__webglFramebuffer[ce][fe],E,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,fe);else ge(G.__webglFramebuffer[ce],E,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(_)&&f(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let ce=0,fe=Q.length;ce<fe;ce++){const We=Q[ce],se=n.get(We);t.bindTexture(s.TEXTURE_2D,se.__webglTexture),Ee(s.TEXTURE_2D,We),ge(G.__webglFramebuffer,E,We,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,0),m(We)&&f(s.TEXTURE_2D)}t.unbindTexture()}else{let ce=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ce=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,j.__webglTexture),Ee(ce,_),_.mipmaps&&_.mipmaps.length>0)for(let fe=0;fe<_.mipmaps.length;fe++)ge(G.__webglFramebuffer[fe],E,_,s.COLOR_ATTACHMENT0,ce,fe);else ge(G.__webglFramebuffer,E,_,s.COLOR_ATTACHMENT0,ce,0);m(_)&&f(ce),t.unbindTexture()}E.depthBuffer&&Ue(E)}function He(E){const _=E.textures;for(let G=0,j=_.length;G<j;G++){const Q=_[G];if(m(Q)){const K=y(E),Te=n.get(Q).__webglTexture;t.bindTexture(K,Te),f(K),t.unbindTexture()}}}const we=[],C=[];function tt(E){if(E.samples>0){if(Oe(E)===!1){const _=E.textures,G=E.width,j=E.height;let Q=s.COLOR_BUFFER_BIT;const K=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=n.get(E),ce=_.length>1;if(ce)for(let fe=0;fe<_.length;fe++)t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let fe=0;fe<_.length;fe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),ce){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Te.__webglColorRenderbuffer[fe]);const We=n.get(_[fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,We,0)}s.blitFramebuffer(0,0,G,j,0,0,G,j,Q,s.NEAREST),l===!0&&(we.length=0,C.length=0,we.push(s.COLOR_ATTACHMENT0+fe),E.depthBuffer&&E.resolveDepthBuffer===!1&&(we.push(K),C.push(K),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,C)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ce)for(let fe=0;fe<_.length;fe++){t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,Te.__webglColorRenderbuffer[fe]);const We=n.get(_[fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,We,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const _=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function Fe(E){return Math.min(i.maxSamples,E.samples)}function Oe(E){const _=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ye(E){const _=a.render.frame;h.get(E)!==_&&(h.set(E,_),E.update())}function Ye(E,_){const G=E.colorSpace,j=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||G!==$i&&G!==Hn&&(Qe.getTransfer(G)===at?(j!==un||Q!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),_}function Me(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=H,this.setTexture2D=U,this.setTexture2DArray=$,this.setTexture3D=z,this.setTextureCube=N,this.rebindTextures=Ce,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=He,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Oe}function fg(s,e){function t(n,i=Hn){let r;const a=Qe.getTransfer(i);if(n===In)return s.UNSIGNED_BYTE;if(n===ja)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ja)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Yl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Xl)return s.BYTE;if(n===ql)return s.SHORT;if(n===_s)return s.UNSIGNED_SHORT;if(n===Ka)return s.INT;if(n===fi)return s.UNSIGNED_INT;if(n===An)return s.FLOAT;if(n===_n)return s.HALF_FLOAT;if(n===$l)return s.ALPHA;if(n===Zl)return s.RGB;if(n===un)return s.RGBA;if(n===Kl)return s.LUMINANCE;if(n===jl)return s.LUMINANCE_ALPHA;if(n===Gi)return s.DEPTH_COMPONENT;if(n===Yi)return s.DEPTH_STENCIL;if(n===Jl)return s.RED;if(n===Qa)return s.RED_INTEGER;if(n===Ql)return s.RG;if(n===eo)return s.RG_INTEGER;if(n===to)return s.RGBA_INTEGER;if(n===js||n===Js||n===Qs||n===er)if(a===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===js)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===js)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Js)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fa||n===pa||n===ma||n===ga)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===va||n===_a||n===Ma)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===va||n===_a)return a===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ma)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xa||n===Sa||n===ya||n===Ta||n===ba||n===Ea||n===wa||n===Aa||n===Ca||n===Ra||n===Pa||n===La||n===Ia||n===Da)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xa)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sa)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ya)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ta)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ba)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ea)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wa)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Aa)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ca)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ra)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pa)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===La)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ia)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Da)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tr||n===Fa||n===Ua)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===tr)return a===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ua)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ec||n===Na||n===Oa||n===Ba)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===tr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Na)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ba)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mg=`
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

}`;class gg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new zt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new kt({vertexShader:pg,fragmentShader:mg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ae(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class vg extends Ji{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,d=null,g=null;const v=new gg,m=t.getContextAttributes();let f=null,y=null;const T=[],S=[],R=new Re;let L=null;const A=new Yt;A.viewport=new lt;const P=new Yt;P.viewport=new lt;const b=[A,P],M=new Uu;let I=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ee=T[Y];return ee===void 0&&(ee=new zr,T[Y]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Y){let ee=T[Y];return ee===void 0&&(ee=new zr,T[Y]=ee),ee.getGripSpace()},this.getHand=function(Y){let ee=T[Y];return ee===void 0&&(ee=new zr,T[Y]=ee),ee.getHandSpace()};function B(Y){const ee=S.indexOf(Y.inputSource);if(ee===-1)return;const ge=T[ee];ge!==void 0&&(ge.update(Y.inputSource,Y.frame,c||a),ge.dispatchEvent({type:Y.type,data:Y.inputSource}))}function X(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",U);for(let Y=0;Y<T.length;Y++){const ee=S[Y];ee!==null&&(S[Y]=null,T[Y].disconnect(ee))}I=null,H=null,v.reset(),e.setRenderTarget(f),d=null,p=null,u=null,i=null,y=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(f=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",X),i.addEventListener("inputsourceschange",U),m.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(R),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,ne=null,Se=null;m.depth&&(Se=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=m.stencil?Yi:Gi,ne=m.stencil?qi:fi);const Ue={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};u=new XRWebGLBinding(i,t),p=u.createProjectionLayer(Ue),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new tn(p.textureWidth,p.textureHeight,{format:un,type:In,depthTexture:new fc(p.textureWidth,p.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const ge={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,ge),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new tn(d.framebufferWidth,d.framebufferHeight,{format:un,type:In,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Pe.setContext(i),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function U(Y){for(let ee=0;ee<Y.removed.length;ee++){const ge=Y.removed[ee],ne=S.indexOf(ge);ne>=0&&(S[ne]=null,T[ne].disconnect(ge))}for(let ee=0;ee<Y.added.length;ee++){const ge=Y.added[ee];let ne=S.indexOf(ge);if(ne===-1){for(let Ue=0;Ue<T.length;Ue++)if(Ue>=S.length){S.push(ge),ne=Ue;break}else if(S[Ue]===null){S[Ue]=ge,ne=Ue;break}if(ne===-1)break}const Se=T[ne];Se&&Se.connect(ge)}}const $=new D,z=new D;function N(Y,ee,ge){$.setFromMatrixPosition(ee.matrixWorld),z.setFromMatrixPosition(ge.matrixWorld);const ne=$.distanceTo(z),Se=ee.projectionMatrix.elements,Ue=ge.projectionMatrix.elements,Ce=Se[14]/(Se[10]-1),Ke=Se[14]/(Se[10]+1),He=(Se[9]+1)/Se[5],we=(Se[9]-1)/Se[5],C=(Se[8]-1)/Se[0],tt=(Ue[8]+1)/Ue[0],Fe=Ce*C,Oe=Ce*tt,ye=ne/(-C+tt),Ye=ye*-C;if(ee.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ye),Y.translateZ(ye),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Se[10]===-1)Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const Me=Ce+ye,E=Ke+ye,_=Fe-Ye,G=Oe+(ne-Ye),j=He*Ke/E*Me,Q=we*Ke/E*Me;Y.projectionMatrix.makePerspective(_,G,j,Q,Me,E),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Z(Y,ee){ee===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ee.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let ee=Y.near,ge=Y.far;v.texture!==null&&(v.depthNear>0&&(ee=v.depthNear),v.depthFar>0&&(ge=v.depthFar)),M.near=P.near=A.near=ee,M.far=P.far=A.far=ge,(I!==M.near||H!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,H=M.far),A.layers.mask=Y.layers.mask|2,P.layers.mask=Y.layers.mask|4,M.layers.mask=A.layers.mask|P.layers.mask;const ne=Y.parent,Se=M.cameras;Z(M,ne);for(let Ue=0;Ue<Se.length;Ue++)Z(Se[Ue],ne);Se.length===2?N(M,A,P):M.projectionMatrix.copy(A.projectionMatrix),te(Y,M,ne)};function te(Y,ee,ge){ge===null?Y.matrix.copy(ee.matrixWorld):(Y.matrix.copy(ge.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ee.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ms*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(Y){l=Y,p!==null&&(p.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let le=null;function Ee(Y,ee){if(h=ee.getViewerPose(c||a),g=ee,h!==null){const ge=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ne=!1;ge.length!==M.cameras.length&&(M.cameras.length=0,ne=!0);for(let Ce=0;Ce<ge.length;Ce++){const Ke=ge[Ce];let He=null;if(d!==null)He=d.getViewport(Ke);else{const C=u.getViewSubImage(p,Ke);He=C.viewport,Ce===0&&(e.setRenderTargetTextures(y,C.colorTexture,p.ignoreDepthValues?void 0:C.depthStencilTexture),e.setRenderTarget(y))}let we=b[Ce];we===void 0&&(we=new Yt,we.layers.enable(Ce),we.viewport=new lt,b[Ce]=we),we.matrix.fromArray(Ke.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(Ke.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(He.x,He.y,He.width,He.height),Ce===0&&(M.matrix.copy(we.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ne===!0&&M.cameras.push(we)}const Se=i.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const Ce=u.getDepthInformation(ge[0]);Ce&&Ce.isValid&&Ce.texture&&v.init(e,Ce,i.renderState)}}for(let ge=0;ge<T.length;ge++){const ne=S[ge],Se=T[ge];ne!==null&&Se!==void 0&&Se.update(ne,ee,c||a)}le&&le(Y,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}const Pe=new mc;Pe.setAnimationLoop(Ee),this.setAnimationLoop=function(Y){le=Y},this.dispose=function(){}}}const ei=new nn,_g=new rt;function Mg(s,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,lc(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,y,T,S){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),p(m,f),f.isMeshPhysicalMaterial&&d(m,f,S)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,y,T):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Rt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Rt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const y=e.get(f),T=y.envMap,S=y.envMapRotation;T&&(m.envMap.value=T,ei.copy(S),ei.x*=-1,ei.y*=-1,ei.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),m.envMapRotation.value.setFromMatrix4(_g.makeRotationFromEuler(ei)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,T){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=T*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function d(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Rt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const y=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function xg(s,e,t,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,T){const S=T.program;n.uniformBlockBinding(y,S)}function c(y,T){let S=i[y.id];S===void 0&&(g(y),S=h(y),i[y.id]=S,y.addEventListener("dispose",m));const R=T.program;n.updateUBOMapping(y,R);const L=e.render.frame;r[y.id]!==L&&(p(y),r[y.id]=L)}function h(y){const T=u();y.__bindingPointIndex=T;const S=s.createBuffer(),R=y.__size,L=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,R,L),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,T,S),S}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){const T=i[y.id],S=y.uniforms,R=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let L=0,A=S.length;L<A;L++){const P=Array.isArray(S[L])?S[L]:[S[L]];for(let b=0,M=P.length;b<M;b++){const I=P[b];if(d(I,L,b,R)===!0){const H=I.__offset,B=Array.isArray(I.value)?I.value:[I.value];let X=0;for(let U=0;U<B.length;U++){const $=B[U],z=v($);typeof $=="number"||typeof $=="boolean"?(I.__data[0]=$,s.bufferSubData(s.UNIFORM_BUFFER,H+X,I.__data)):$.isMatrix3?(I.__data[0]=$.elements[0],I.__data[1]=$.elements[1],I.__data[2]=$.elements[2],I.__data[3]=0,I.__data[4]=$.elements[3],I.__data[5]=$.elements[4],I.__data[6]=$.elements[5],I.__data[7]=0,I.__data[8]=$.elements[6],I.__data[9]=$.elements[7],I.__data[10]=$.elements[8],I.__data[11]=0):($.toArray(I.__data,X),X+=z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,T,S,R){const L=y.value,A=T+"_"+S;if(R[A]===void 0)return typeof L=="number"||typeof L=="boolean"?R[A]=L:R[A]=L.clone(),!0;{const P=R[A];if(typeof L=="number"||typeof L=="boolean"){if(P!==L)return R[A]=L,!0}else if(P.equals(L)===!1)return P.copy(L),!0}return!1}function g(y){const T=y.uniforms;let S=0;const R=16;for(let A=0,P=T.length;A<P;A++){const b=Array.isArray(T[A])?T[A]:[T[A]];for(let M=0,I=b.length;M<I;M++){const H=b[M],B=Array.isArray(H.value)?H.value:[H.value];for(let X=0,U=B.length;X<U;X++){const $=B[X],z=v($),N=S%R,Z=N%z.boundary,te=N+Z;S+=Z,te!==0&&R-te<z.storage&&(S+=R-te),H.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=S,S+=z.storage}}}const L=S%R;return L>0&&(S+=R-L),y.__size=S,y.__cache={},this}function v(y){const T={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(T.boundary=4,T.storage=4):y.isVector2?(T.boundary=8,T.storage=8):y.isVector3||y.isColor?(T.boundary=16,T.storage=12):y.isVector4?(T.boundary=16,T.storage=16):y.isMatrix3?(T.boundary=48,T.storage=48):y.isMatrix4?(T.boundary=64,T.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),T}function m(y){const T=y.target;T.removeEventListener("dispose",m);const S=a.indexOf(T.__bindingPointIndex);a.splice(S,1),s.deleteBuffer(i[T.id]),delete i[T.id],delete r[T.id]}function f(){for(const y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:l,update:c,dispose:f}}class Sg{constructor(e={}){const{canvas:t=Jh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,f=null;const y=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ct,this.toneMapping=Wn,this.toneMappingExposure=1;const S=this;let R=!1,L=0,A=0,P=null,b=-1,M=null;const I=new lt,H=new lt;let B=null;const X=new ae(0);let U=0,$=t.width,z=t.height,N=1,Z=null,te=null;const le=new lt(0,0,$,z),Ee=new lt(0,0,$,z);let Pe=!1;const Y=new ao;let ee=!1,ge=!1;this.transmissionResolutionScale=1;const ne=new rt,Se=new rt,Ue=new D,Ce=new lt,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let He=!1;function we(){return P===null?N:1}let C=n;function tt(x,O){return t.getContext(x,O)}try{const x={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${$a}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",he,!1),C===null){const O="webgl2";if(C=tt(O,x),C===null)throw tt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let Fe,Oe,ye,Ye,Me,E,_,G,j,Q,K,Te,ce,fe,We,se,_e,pe,ve,oe,Be,Ie,$e,F;function re(){Fe=new Lp(C),Fe.init(),Ie=new fg(C,Fe),Oe=new bp(C,Fe,e,Ie),ye=new ug(C,Fe),Oe.reverseDepthBuffer&&p&&ye.buffers.depth.setReversed(!0),Ye=new Fp(C),Me=new Jm,E=new dg(C,Fe,ye,Me,Oe,Ie,Ye),_=new wp(S),G=new Pp(S),j=new ku(C),$e=new yp(C,j),Q=new Ip(C,j,Ye,$e),K=new Np(C,Q,j,Ye),ve=new Up(C,Oe,E),se=new Ep(Me),Te=new jm(S,_,G,Fe,Oe,$e,se),ce=new Mg(S,Me),fe=new eg,We=new ag(Fe),pe=new Sp(S,_,G,ye,K,d,l),_e=new cg(S,K,Oe),F=new xg(C,Ye,Oe,ye),oe=new Tp(C,Fe,Ye),Be=new Dp(C,Fe,Ye),Ye.programs=Te.programs,S.capabilities=Oe,S.extensions=Fe,S.properties=Me,S.renderLists=fe,S.shadowMap=_e,S.state=ye,S.info=Ye}re();const q=new vg(S,C);this.xr=q,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const x=Fe.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=Fe.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(x){x!==void 0&&(N=x,this.setSize($,z,!1))},this.getSize=function(x){return x.set($,z)},this.setSize=function(x,O,V=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=x,z=O,t.width=Math.floor(x*N),t.height=Math.floor(O*N),V===!0&&(t.style.width=x+"px",t.style.height=O+"px"),this.setViewport(0,0,x,O)},this.getDrawingBufferSize=function(x){return x.set($*N,z*N).floor()},this.setDrawingBufferSize=function(x,O,V){$=x,z=O,N=V,t.width=Math.floor(x*V),t.height=Math.floor(O*V),this.setViewport(0,0,x,O)},this.getCurrentViewport=function(x){return x.copy(I)},this.getViewport=function(x){return x.copy(le)},this.setViewport=function(x,O,V,W){x.isVector4?le.set(x.x,x.y,x.z,x.w):le.set(x,O,V,W),ye.viewport(I.copy(le).multiplyScalar(N).round())},this.getScissor=function(x){return x.copy(Ee)},this.setScissor=function(x,O,V,W){x.isVector4?Ee.set(x.x,x.y,x.z,x.w):Ee.set(x,O,V,W),ye.scissor(H.copy(Ee).multiplyScalar(N).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(x){ye.setScissorTest(Pe=x)},this.setOpaqueSort=function(x){Z=x},this.setTransparentSort=function(x){te=x},this.getClearColor=function(x){return x.copy(pe.getClearColor())},this.setClearColor=function(){pe.setClearColor(...arguments)},this.getClearAlpha=function(){return pe.getClearAlpha()},this.setClearAlpha=function(){pe.setClearAlpha(...arguments)},this.clear=function(x=!0,O=!0,V=!0){let W=0;if(x){let k=!1;if(P!==null){const ie=P.texture.format;k=ie===to||ie===eo||ie===Qa}if(k){const ie=P.texture.type,me=ie===In||ie===fi||ie===_s||ie===qi||ie===ja||ie===Ja,xe=pe.getClearColor(),be=pe.getClearAlpha(),ke=xe.r,ze=xe.g,Le=xe.b;me?(g[0]=ke,g[1]=ze,g[2]=Le,g[3]=be,C.clearBufferuiv(C.COLOR,0,g)):(v[0]=ke,v[1]=ze,v[2]=Le,v[3]=be,C.clearBufferiv(C.COLOR,0,v))}else W|=C.COLOR_BUFFER_BIT}O&&(W|=C.DEPTH_BUFFER_BIT),V&&(W|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",he,!1),pe.dispose(),fe.dispose(),We.dispose(),Me.dispose(),_.dispose(),G.dispose(),K.dispose(),$e.dispose(),F.dispose(),Te.dispose(),q.dispose(),q.removeEventListener("sessionstart",Mn),q.removeEventListener("sessionend",gi),Gt.stop()};function J(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const x=Ye.autoReset,O=_e.enabled,V=_e.autoUpdate,W=_e.needsUpdate,k=_e.type;re(),Ye.autoReset=x,_e.enabled=O,_e.autoUpdate=V,_e.needsUpdate=W,_e.type=k}function he(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Ne(x){const O=x.target;O.removeEventListener("dispose",Ne),nt(O)}function nt(x){ut(x),Me.remove(x)}function ut(x){const O=Me.get(x).programs;O!==void 0&&(O.forEach(function(V){Te.releaseProgram(V)}),x.isShaderMaterial&&Te.releaseShaderCache(x))}this.renderBufferDirect=function(x,O,V,W,k,ie){O===null&&(O=Ke);const me=k.isMesh&&k.matrixWorld.determinant()<0,xe=gr(x,O,V,W,k);ye.setMaterial(W,me);let be=V.index,ke=1;if(W.wireframe===!0){if(be=Q.getWireframeAttribute(V),be===void 0)return;ke=2}const ze=V.drawRange,Le=V.attributes.position;let Je=ze.start*ke,it=(ze.start+ze.count)*ke;ie!==null&&(Je=Math.max(Je,ie.start*ke),it=Math.min(it,(ie.start+ie.count)*ke)),be!==null?(Je=Math.max(Je,0),it=Math.min(it,be.count)):Le!=null&&(Je=Math.max(Je,0),it=Math.min(it,Le.count));const pt=it-Je;if(pt<0||pt===1/0)return;$e.setup(k,W,xe,V,be);let ft,et=oe;if(be!==null&&(ft=j.get(be),et=Be,et.setIndex(ft)),k.isMesh)W.wireframe===!0?(ye.setLineWidth(W.wireframeLinewidth*we()),et.setMode(C.LINES)):et.setMode(C.TRIANGLES);else if(k.isLine){let De=W.linewidth;De===void 0&&(De=1),ye.setLineWidth(De*we()),k.isLineSegments?et.setMode(C.LINES):k.isLineLoop?et.setMode(C.LINE_LOOP):et.setMode(C.LINE_STRIP)}else k.isPoints?et.setMode(C.POINTS):k.isSprite&&et.setMode(C.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)si("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),et.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))et.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const De=k._multiDrawStarts,wt=k._multiDrawCounts,st=k._multiDrawCount,sn=be?j.get(be).bytesPerElement:1,_i=Me.get(W).currentProgram.getUniforms();for(let Wt=0;Wt<st;Wt++)_i.setValue(C,"_gl_DrawID",Wt),et.render(De[Wt]/sn,wt[Wt])}else if(k.isInstancedMesh)et.renderInstances(Je,pt,k.count);else if(V.isInstancedBufferGeometry){const De=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,wt=Math.min(V.instanceCount,De);et.renderInstances(Je,pt,wt)}else et.render(Je,pt)};function Ze(x,O,V){x.transparent===!0&&x.side===Qt&&x.forceSinglePass===!1?(x.side=Rt,x.needsUpdate=!0,vt(x,O,V),x.side=Xn,x.needsUpdate=!0,vt(x,O,V),x.side=Qt):vt(x,O,V)}this.compile=function(x,O,V=null){V===null&&(V=x),f=We.get(V),f.init(O),T.push(f),V.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),x!==V&&x.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),f.setupLights();const W=new Set;return x.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ie=k.material;if(ie)if(Array.isArray(ie))for(let me=0;me<ie.length;me++){const xe=ie[me];Ze(xe,V,k),W.add(xe)}else Ze(ie,V,k),W.add(ie)}),f=T.pop(),W},this.compileAsync=function(x,O,V=null){const W=this.compile(x,O,V);return new Promise(k=>{function ie(){if(W.forEach(function(me){Me.get(me).currentProgram.isReady()&&W.delete(me)}),W.size===0){k(x);return}setTimeout(ie,10)}Fe.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let gt=null;function Ft(x){gt&&gt(x)}function Mn(){Gt.stop()}function gi(){Gt.start()}const Gt=new mc;Gt.setAnimationLoop(Ft),typeof self<"u"&&Gt.setContext(self),this.setAnimationLoop=function(x){gt=x,q.setAnimationLoop(x),x===null?Gt.stop():Gt.start()},q.addEventListener("sessionstart",Mn),q.addEventListener("sessionend",gi),this.render=function(x,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(O),O=q.getCamera()),x.isScene===!0&&x.onBeforeRender(S,x,O,P),f=We.get(x,T.length),f.init(O),T.push(f),Se.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Y.setFromProjectionMatrix(Se),ge=this.localClippingEnabled,ee=se.init(this.clippingPlanes,ge),m=fe.get(x,y.length),m.init(),y.push(m),q.enabled===!0&&q.isPresenting===!0){const ie=S.xr.getDepthSensingMesh();ie!==null&&vi(ie,O,-1/0,S.sortObjects)}vi(x,O,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(Z,te),He=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,He&&pe.addToRenderList(m,x),this.info.render.frame++,ee===!0&&se.beginShadows();const V=f.state.shadowsArray;_e.render(V,x,O),ee===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,k=m.transmissive;if(f.setupLights(),O.isArrayCamera){const ie=O.cameras;if(k.length>0)for(let me=0,xe=ie.length;me<xe;me++){const be=ie[me];ns(W,k,x,be)}He&&pe.render(x);for(let me=0,xe=ie.length;me<xe;me++){const be=ie[me];ts(m,x,be,be.viewport)}}else k.length>0&&ns(W,k,x,O),He&&pe.render(x),ts(m,x,O);P!==null&&A===0&&(E.updateMultisampleRenderTarget(P),E.updateRenderTargetMipmap(P)),x.isScene===!0&&x.onAfterRender(S,x,O),$e.resetDefaultState(),b=-1,M=null,T.pop(),T.length>0?(f=T[T.length-1],ee===!0&&se.setGlobalState(S.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function vi(x,O,V,W){if(x.visible===!1)return;if(x.layers.test(O.layers)){if(x.isGroup)V=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(O);else if(x.isLight)f.pushLight(x),x.castShadow&&f.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||Y.intersectsSprite(x)){W&&Ce.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Se);const me=K.update(x),xe=x.material;xe.visible&&m.push(x,me,xe,V,Ce.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||Y.intersectsObject(x))){const me=K.update(x),xe=x.material;if(W&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Ce.copy(x.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Ce.copy(me.boundingSphere.center)),Ce.applyMatrix4(x.matrixWorld).applyMatrix4(Se)),Array.isArray(xe)){const be=me.groups;for(let ke=0,ze=be.length;ke<ze;ke++){const Le=be[ke],Je=xe[Le.materialIndex];Je&&Je.visible&&m.push(x,me,Je,V,Ce.z,Le)}}else xe.visible&&m.push(x,me,xe,V,Ce.z,null)}}const ie=x.children;for(let me=0,xe=ie.length;me<xe;me++)vi(ie[me],O,V,W)}function ts(x,O,V,W){const k=x.opaque,ie=x.transmissive,me=x.transparent;f.setupLightsView(V),ee===!0&&se.setGlobalState(S.clippingPlanes,V),W&&ye.viewport(I.copy(W)),k.length>0&&Dn(k,O,V),ie.length>0&&Dn(ie,O,V),me.length>0&&Dn(me,O,V),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function ns(x,O,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[W.id]===void 0&&(f.state.transmissionRenderTarget[W.id]=new tn(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?_n:In,minFilter:di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));const ie=f.state.transmissionRenderTarget[W.id],me=W.viewport||I;ie.setSize(me.z*S.transmissionResolutionScale,me.w*S.transmissionResolutionScale);const xe=S.getRenderTarget();S.setRenderTarget(ie),S.getClearColor(X),U=S.getClearAlpha(),U<1&&S.setClearColor(16777215,.5),S.clear(),He&&pe.render(V);const be=S.toneMapping;S.toneMapping=Wn;const ke=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),f.setupLightsView(W),ee===!0&&se.setGlobalState(S.clippingPlanes,W),Dn(x,V,W),E.updateMultisampleRenderTarget(ie),E.updateRenderTargetMipmap(ie),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Le=0,Je=O.length;Le<Je;Le++){const it=O[Le],pt=it.object,ft=it.geometry,et=it.material,De=it.group;if(et.side===Qt&&pt.layers.test(W.layers)){const wt=et.side;et.side=Rt,et.needsUpdate=!0,is(pt,V,W,ft,et,De),et.side=wt,et.needsUpdate=!0,ze=!0}}ze===!0&&(E.updateMultisampleRenderTarget(ie),E.updateRenderTargetMipmap(ie))}S.setRenderTarget(xe),S.setClearColor(X,U),ke!==void 0&&(W.viewport=ke),S.toneMapping=be}function Dn(x,O,V){const W=O.isScene===!0?O.overrideMaterial:null;for(let k=0,ie=x.length;k<ie;k++){const me=x[k],xe=me.object,be=me.geometry,ke=W===null?me.material:W,ze=me.group;xe.layers.test(V.layers)&&is(xe,O,V,be,ke,ze)}}function is(x,O,V,W,k,ie){x.onBeforeRender(S,O,V,W,k,ie),x.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),k.onBeforeRender(S,O,V,W,x,ie),k.transparent===!0&&k.side===Qt&&k.forceSinglePass===!1?(k.side=Rt,k.needsUpdate=!0,S.renderBufferDirect(V,O,W,k,x,ie),k.side=Xn,k.needsUpdate=!0,S.renderBufferDirect(V,O,W,k,x,ie),k.side=Qt):S.renderBufferDirect(V,O,W,k,x,ie),x.onAfterRender(S,O,V,W,k,ie)}function vt(x,O,V){O.isScene!==!0&&(O=Ke);const W=Me.get(x),k=f.state.lights,ie=f.state.shadowsArray,me=k.state.version,xe=Te.getParameters(x,k.state,ie,O,V),be=Te.getProgramCacheKey(xe);let ke=W.programs;W.environment=x.isMeshStandardMaterial?O.environment:null,W.fog=O.fog,W.envMap=(x.isMeshStandardMaterial?G:_).get(x.envMap||W.environment),W.envMapRotation=W.environment!==null&&x.envMap===null?O.environmentRotation:x.envMapRotation,ke===void 0&&(x.addEventListener("dispose",Ne),ke=new Map,W.programs=ke);let ze=ke.get(be);if(ze!==void 0){if(W.currentProgram===ze&&W.lightsStateVersion===me)return Pt(x,xe),ze}else xe.uniforms=Te.getUniforms(x),x.onBeforeCompile(xe,S),ze=Te.acquireProgram(xe,be),ke.set(be,ze),W.uniforms=xe.uniforms;const Le=W.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Le.clippingPlanes=se.uniform),Pt(x,xe),W.needsLights=Tc(x),W.lightsStateVersion=me,W.needsLights&&(Le.ambientLightColor.value=k.state.ambient,Le.lightProbe.value=k.state.probe,Le.directionalLights.value=k.state.directional,Le.directionalLightShadows.value=k.state.directionalShadow,Le.spotLights.value=k.state.spot,Le.spotLightShadows.value=k.state.spotShadow,Le.rectAreaLights.value=k.state.rectArea,Le.ltc_1.value=k.state.rectAreaLTC1,Le.ltc_2.value=k.state.rectAreaLTC2,Le.pointLights.value=k.state.point,Le.pointLightShadows.value=k.state.pointShadow,Le.hemisphereLights.value=k.state.hemi,Le.directionalShadowMap.value=k.state.directionalShadowMap,Le.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Le.spotShadowMap.value=k.state.spotShadowMap,Le.spotLightMatrix.value=k.state.spotLightMatrix,Le.spotLightMap.value=k.state.spotLightMap,Le.pointShadowMap.value=k.state.pointShadowMap,Le.pointShadowMatrix.value=k.state.pointShadowMatrix),W.currentProgram=ze,W.uniformsList=null,ze}function fn(x){if(x.uniformsList===null){const O=x.currentProgram.getUniforms();x.uniformsList=nr.seqWithValue(O.seq,x.uniforms)}return x.uniformsList}function Pt(x,O){const V=Me.get(x);V.outputColorSpace=O.outputColorSpace,V.batching=O.batching,V.batchingColor=O.batchingColor,V.instancing=O.instancing,V.instancingColor=O.instancingColor,V.instancingMorph=O.instancingMorph,V.skinning=O.skinning,V.morphTargets=O.morphTargets,V.morphNormals=O.morphNormals,V.morphColors=O.morphColors,V.morphTargetsCount=O.morphTargetsCount,V.numClippingPlanes=O.numClippingPlanes,V.numIntersection=O.numClipIntersection,V.vertexAlphas=O.vertexAlphas,V.vertexTangents=O.vertexTangents,V.toneMapping=O.toneMapping}function gr(x,O,V,W,k){O.isScene!==!0&&(O=Ke),E.resetTextureUnits();const ie=O.fog,me=W.isMeshStandardMaterial?O.environment:null,xe=P===null?S.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:$i,be=(W.isMeshStandardMaterial?G:_).get(W.envMap||me),ke=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ze=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Le=!!V.morphAttributes.position,Je=!!V.morphAttributes.normal,it=!!V.morphAttributes.color;let pt=Wn;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(pt=S.toneMapping);const ft=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,et=ft!==void 0?ft.length:0,De=Me.get(W),wt=f.state.lights;if(ee===!0&&(ge===!0||x!==M)){const Ut=x===M&&W.id===b;se.setState(W,x,Ut)}let st=!1;W.version===De.__version?(De.needsLights&&De.lightsStateVersion!==wt.state.version||De.outputColorSpace!==xe||k.isBatchedMesh&&De.batching===!1||!k.isBatchedMesh&&De.batching===!0||k.isBatchedMesh&&De.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&De.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&De.instancing===!1||!k.isInstancedMesh&&De.instancing===!0||k.isSkinnedMesh&&De.skinning===!1||!k.isSkinnedMesh&&De.skinning===!0||k.isInstancedMesh&&De.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&De.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&De.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&De.instancingMorph===!1&&k.morphTexture!==null||De.envMap!==be||W.fog===!0&&De.fog!==ie||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==se.numPlanes||De.numIntersection!==se.numIntersection)||De.vertexAlphas!==ke||De.vertexTangents!==ze||De.morphTargets!==Le||De.morphNormals!==Je||De.morphColors!==it||De.toneMapping!==pt||De.morphTargetsCount!==et)&&(st=!0):(st=!0,De.__version=W.version);let sn=De.currentProgram;st===!0&&(sn=vt(W,O,k));let _i=!1,Wt=!1,ss=!1;const dt=sn.getUniforms(),Zt=De.uniforms;if(ye.useProgram(sn.program)&&(_i=!0,Wt=!0,ss=!0),W.id!==b&&(b=W.id,Wt=!0),_i||M!==x){ye.buffers.depth.getReversed()?(ne.copy(x.projectionMatrix),eu(ne),tu(ne),dt.setValue(C,"projectionMatrix",ne)):dt.setValue(C,"projectionMatrix",x.projectionMatrix),dt.setValue(C,"viewMatrix",x.matrixWorldInverse);const Ht=dt.map.cameraPosition;Ht!==void 0&&Ht.setValue(C,Ue.setFromMatrixPosition(x.matrixWorld)),Oe.logarithmicDepthBuffer&&dt.setValue(C,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&dt.setValue(C,"isOrthographic",x.isOrthographicCamera===!0),M!==x&&(M=x,Wt=!0,ss=!0)}if(k.isSkinnedMesh){dt.setOptional(C,k,"bindMatrix"),dt.setOptional(C,k,"bindMatrixInverse");const Ut=k.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),dt.setValue(C,"boneTexture",Ut.boneTexture,E))}k.isBatchedMesh&&(dt.setOptional(C,k,"batchingTexture"),dt.setValue(C,"batchingTexture",k._matricesTexture,E),dt.setOptional(C,k,"batchingIdTexture"),dt.setValue(C,"batchingIdTexture",k._indirectTexture,E),dt.setOptional(C,k,"batchingColorTexture"),k._colorsTexture!==null&&dt.setValue(C,"batchingColorTexture",k._colorsTexture,E));const Kt=V.morphAttributes;if((Kt.position!==void 0||Kt.normal!==void 0||Kt.color!==void 0)&&ve.update(k,V,sn),(Wt||De.receiveShadow!==k.receiveShadow)&&(De.receiveShadow=k.receiveShadow,dt.setValue(C,"receiveShadow",k.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Zt.envMap.value=be,Zt.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&O.environment!==null&&(Zt.envMapIntensity.value=O.environmentIntensity),Wt&&(dt.setValue(C,"toneMappingExposure",S.toneMappingExposure),De.needsLights&&Ts(Zt,ss),ie&&W.fog===!0&&ce.refreshFogUniforms(Zt,ie),ce.refreshMaterialUniforms(Zt,W,N,z,f.state.transmissionRenderTarget[x.id]),nr.upload(C,fn(De),Zt,E)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(nr.upload(C,fn(De),Zt,E),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&dt.setValue(C,"center",k.center),dt.setValue(C,"modelViewMatrix",k.modelViewMatrix),dt.setValue(C,"normalMatrix",k.normalMatrix),dt.setValue(C,"modelMatrix",k.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Ut=W.uniformsGroups;for(let Ht=0,vr=Ut.length;Ht<vr;Ht++){const qn=Ut[Ht];F.update(qn,sn),F.bind(qn,sn)}}return sn}function Ts(x,O){x.ambientLightColor.needsUpdate=O,x.lightProbe.needsUpdate=O,x.directionalLights.needsUpdate=O,x.directionalLightShadows.needsUpdate=O,x.pointLights.needsUpdate=O,x.pointLightShadows.needsUpdate=O,x.spotLights.needsUpdate=O,x.spotLightShadows.needsUpdate=O,x.rectAreaLights.needsUpdate=O,x.hemisphereLights.needsUpdate=O}function Tc(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(x,O,V){Me.get(x.texture).__webglTexture=O,Me.get(x.depthTexture).__webglTexture=V;const W=Me.get(x);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||Fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(x,O){const V=Me.get(x);V.__webglFramebuffer=O,V.__useDefaultFramebuffer=O===void 0};const bc=C.createFramebuffer();this.setRenderTarget=function(x,O=0,V=0){P=x,L=O,A=V;let W=!0,k=null,ie=!1,me=!1;if(x){const be=Me.get(x);if(be.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(C.FRAMEBUFFER,null),W=!1;else if(be.__webglFramebuffer===void 0)E.setupRenderTarget(x);else if(be.__hasExternalTextures)E.rebindTextures(x,Me.get(x.texture).__webglTexture,Me.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const Le=x.depthTexture;if(be.__boundDepthTexture!==Le){if(Le!==null&&Me.has(Le)&&(x.width!==Le.image.width||x.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(x)}}const ke=x.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(me=!0);const ze=Me.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(ze[O])?k=ze[O][V]:k=ze[O],ie=!0):x.samples>0&&E.useMultisampledRTT(x)===!1?k=Me.get(x).__webglMultisampledFramebuffer:Array.isArray(ze)?k=ze[V]:k=ze,I.copy(x.viewport),H.copy(x.scissor),B=x.scissorTest}else I.copy(le).multiplyScalar(N).floor(),H.copy(Ee).multiplyScalar(N).floor(),B=Pe;if(V!==0&&(k=bc),ye.bindFramebuffer(C.FRAMEBUFFER,k)&&W&&ye.drawBuffers(x,k),ye.viewport(I),ye.scissor(H),ye.setScissorTest(B),ie){const be=Me.get(x.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+O,be.__webglTexture,V)}else if(me){const be=Me.get(x.texture),ke=O;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,be.__webglTexture,V,ke)}else if(x!==null&&V!==0){const be=Me.get(x.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,be.__webglTexture,V)}b=-1},this.readRenderTargetPixels=function(x,O,V,W,k,ie,me){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Me.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&me!==void 0&&(xe=xe[me]),xe){ye.bindFramebuffer(C.FRAMEBUFFER,xe);try{const be=x.texture,ke=be.format,ze=be.type;if(!Oe.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Oe.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=x.width-W&&V>=0&&V<=x.height-k&&C.readPixels(O,V,W,k,Ie.convert(ke),Ie.convert(ze),ie)}finally{const be=P!==null?Me.get(P).__webglFramebuffer:null;ye.bindFramebuffer(C.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(x,O,V,W,k,ie,me){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Me.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&me!==void 0&&(xe=xe[me]),xe){const be=x.texture,ke=be.format,ze=be.type;if(!Oe.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Oe.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=x.width-W&&V>=0&&V<=x.height-k){ye.bindFramebuffer(C.FRAMEBUFFER,xe);const Le=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Le),C.bufferData(C.PIXEL_PACK_BUFFER,ie.byteLength,C.STREAM_READ),C.readPixels(O,V,W,k,Ie.convert(ke),Ie.convert(ze),0);const Je=P!==null?Me.get(P).__webglFramebuffer:null;ye.bindFramebuffer(C.FRAMEBUFFER,Je);const it=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Qh(C,it,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Le),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ie),C.deleteBuffer(Le),C.deleteSync(it),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(x,O=null,V=0){x.isTexture!==!0&&(si("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,x=arguments[1]);const W=Math.pow(2,-V),k=Math.floor(x.image.width*W),ie=Math.floor(x.image.height*W),me=O!==null?O.x:0,xe=O!==null?O.y:0;E.setTexture2D(x,0),C.copyTexSubImage2D(C.TEXTURE_2D,V,0,0,me,xe,k,ie),ye.unbindTexture()};const Ec=C.createFramebuffer(),wc=C.createFramebuffer();this.copyTextureToTexture=function(x,O,V=null,W=null,k=0,ie=null){x.isTexture!==!0&&(si("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,x=arguments[1],O=arguments[2],ie=arguments[3]||0,V=null),ie===null&&(k!==0?(si("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=k,k=0):ie=0);let me,xe,be,ke,ze,Le,Je,it,pt;const ft=x.isCompressedTexture?x.mipmaps[ie]:x.image;if(V!==null)me=V.max.x-V.min.x,xe=V.max.y-V.min.y,be=V.isBox3?V.max.z-V.min.z:1,ke=V.min.x,ze=V.min.y,Le=V.isBox3?V.min.z:0;else{const Kt=Math.pow(2,-k);me=Math.floor(ft.width*Kt),xe=Math.floor(ft.height*Kt),x.isDataArrayTexture?be=ft.depth:x.isData3DTexture?be=Math.floor(ft.depth*Kt):be=1,ke=0,ze=0,Le=0}W!==null?(Je=W.x,it=W.y,pt=W.z):(Je=0,it=0,pt=0);const et=Ie.convert(O.format),De=Ie.convert(O.type);let wt;O.isData3DTexture?(E.setTexture3D(O,0),wt=C.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(E.setTexture2DArray(O,0),wt=C.TEXTURE_2D_ARRAY):(E.setTexture2D(O,0),wt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,O.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,O.unpackAlignment);const st=C.getParameter(C.UNPACK_ROW_LENGTH),sn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),_i=C.getParameter(C.UNPACK_SKIP_PIXELS),Wt=C.getParameter(C.UNPACK_SKIP_ROWS),ss=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ft.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ft.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ke),C.pixelStorei(C.UNPACK_SKIP_ROWS,ze),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Le);const dt=x.isDataArrayTexture||x.isData3DTexture,Zt=O.isDataArrayTexture||O.isData3DTexture;if(x.isDepthTexture){const Kt=Me.get(x),Ut=Me.get(O),Ht=Me.get(Kt.__renderTarget),vr=Me.get(Ut.__renderTarget);ye.bindFramebuffer(C.READ_FRAMEBUFFER,Ht.__webglFramebuffer),ye.bindFramebuffer(C.DRAW_FRAMEBUFFER,vr.__webglFramebuffer);for(let qn=0;qn<be;qn++)dt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Me.get(x).__webglTexture,k,Le+qn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Me.get(O).__webglTexture,ie,pt+qn)),C.blitFramebuffer(ke,ze,me,xe,Je,it,me,xe,C.DEPTH_BUFFER_BIT,C.NEAREST);ye.bindFramebuffer(C.READ_FRAMEBUFFER,null),ye.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(k!==0||x.isRenderTargetTexture||Me.has(x)){const Kt=Me.get(x),Ut=Me.get(O);ye.bindFramebuffer(C.READ_FRAMEBUFFER,Ec),ye.bindFramebuffer(C.DRAW_FRAMEBUFFER,wc);for(let Ht=0;Ht<be;Ht++)dt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Kt.__webglTexture,k,Le+Ht):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Kt.__webglTexture,k),Zt?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ut.__webglTexture,ie,pt+Ht):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ut.__webglTexture,ie),k!==0?C.blitFramebuffer(ke,ze,me,xe,Je,it,me,xe,C.COLOR_BUFFER_BIT,C.NEAREST):Zt?C.copyTexSubImage3D(wt,ie,Je,it,pt+Ht,ke,ze,me,xe):C.copyTexSubImage2D(wt,ie,Je,it,ke,ze,me,xe);ye.bindFramebuffer(C.READ_FRAMEBUFFER,null),ye.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Zt?x.isDataTexture||x.isData3DTexture?C.texSubImage3D(wt,ie,Je,it,pt,me,xe,be,et,De,ft.data):O.isCompressedArrayTexture?C.compressedTexSubImage3D(wt,ie,Je,it,pt,me,xe,be,et,ft.data):C.texSubImage3D(wt,ie,Je,it,pt,me,xe,be,et,De,ft):x.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ie,Je,it,me,xe,et,De,ft.data):x.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ie,Je,it,ft.width,ft.height,et,ft.data):C.texSubImage2D(C.TEXTURE_2D,ie,Je,it,me,xe,et,De,ft);C.pixelStorei(C.UNPACK_ROW_LENGTH,st),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,sn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,_i),C.pixelStorei(C.UNPACK_SKIP_ROWS,Wt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ss),ie===0&&O.generateMipmaps&&C.generateMipmap(wt),ye.unbindTexture()},this.copyTextureToTexture3D=function(x,O,V=null,W=null,k=0){return x.isTexture!==!0&&(si("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,x=arguments[2],O=arguments[3],k=arguments[4]||0),si('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(x,O,V,W,k)},this.initRenderTarget=function(x){Me.get(x).__webglFramebuffer===void 0&&E.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?E.setTextureCube(x,0):x.isData3DTexture?E.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?E.setTexture2DArray(x,0):E.setTexture2D(x,0),ye.unbindTexture()},this.resetState=function(){L=0,A=0,P=null,ye.reset(),$e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}}const xc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class es{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const yg=new co(-1,1,1,-1,0,1);class Tg extends Vt{constructor(){super(),this.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Et([0,2,0,0,2,0],2))}}const bg=new Tg;class uo{constructor(e){this._mesh=new Ae(bg,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,yg)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Eg extends es{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof kt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=xs.clone(e.uniforms),this.material=new kt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new uo(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Tl extends es{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class wg extends es{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Ag{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Re);this._width=n.width,this._height=n.height,t=new tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_n}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Eg(xc),this.copyPass.material.blending=Rn,this.clock=new Nu}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Tl!==void 0&&(a instanceof Tl?n=!0:a instanceof wg&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Cg extends es{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ae}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}}const Rg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ae(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ki extends es{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Re(e.x,e.y):new Re(256,256),this.clearColor=new ae(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new tn(r,a,{type:_n}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const p=new tn(r,a,{type:_n});p.texture.name="UnrealBloomPass.h"+u,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);const d=new tn(r,a,{type:_n});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}const o=Rg;this.highPassUniforms=xs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new kt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Re(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=xc;this.copyUniforms=xs.clone(h.uniforms),this.blendMaterial=new kt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ht,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ae,this.oldClearAlpha=1,this.basic=new ct,this.fsQuad=new uo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Re(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ki.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ki.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new kt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Re(.5,.5)},direction:{value:new Re(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new kt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ki.BlurDirectionX=new Re(1,0);Ki.BlurDirectionY=new Re(0,1);const Pg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Lg extends es{constructor(){super();const e=Pg;this.uniforms=xs.clone(e.uniforms),this.material=new Ru({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new uo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Qe.getTransfer(this._outputColorSpace)===at&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Bl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===kl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===zl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Za?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Hl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Vl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Gl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const fs=new D;function Jt(s,e,t,n,i,r){const a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;fs.copy(e),fs[n]=0,fs.normalize();const c=.5*a/(a+o),h=1-fs.angleTo(s)/l;return Math.sign(fs[t])===1?h*c:o/(a+o)+c+c*(1-h)}class cn extends _t{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new D,l=new D,c=new D(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,d=h.length/6,g=new D,v=.5/i;for(let m=0,f=0;m<h.length;m+=3,f+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*r,h[m+1]=c.y*Math.sign(o.y)+l.y*r,h[m+2]=c.z*Math.sign(o.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/d)){case 0:g.set(1,0,0),p[f+0]=Jt(g,l,"z","y",r,n),p[f+1]=1-Jt(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),p[f+0]=1-Jt(g,l,"z","y",r,n),p[f+1]=1-Jt(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),p[f+0]=1-Jt(g,l,"x","z",r,e),p[f+1]=Jt(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),p[f+0]=1-Jt(g,l,"x","z",r,e),p[f+1]=1-Jt(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),p[f+0]=1-Jt(g,l,"x","y",r,e),p[f+1]=1-Jt(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),p[f+0]=Jt(g,l,"x","y",r,e),p[f+1]=1-Jt(g,l,"y","x",r,t);break}}}const Oi=.96,zn=1.8,ti=.36,jr=new ae("#FF3B6B"),je=new ae("#FFFFFF"),Ig=new ae("#8CEFFF"),bl=new ae("#131A28"),Dg=new ae("#101622"),Fg=new ae("#05111D"),Ug=new ae("#2EEBFF"),El={1:"#FFB838",2:"#34FFA8"},wl={1:"#FF4FD8",2:"#38FF8C"};function Jr(s){switch(s){case"RIGHT":return 0;case"UP":return Math.PI/2;case"LEFT":return Math.PI;case"DOWN":return-Math.PI/2}}function Ng(s){switch(s){case"RIGHT":return[1,0];case"LEFT":return[-1,0];case"UP":return[0,1];case"DOWN":return[0,-1]}}function Ks(s){return 1+2.45*Math.pow(s-1,3)+1.45*Math.pow(s-1,2)}function Tt(s){return 1-Math.pow(1-s,3)}function ni(s){return s*s}function En(s,e,t,n,i,r){s.beginPath(),s.moveTo(e+r,t),s.lineTo(e+n-r,t),s.quadraticCurveTo(e+n,t,e+n,t+r),s.lineTo(e+n,t+i-r),s.quadraticCurveTo(e+n,t+i,e+n-r,t+i),s.lineTo(e+r,t+i),s.quadraticCurveTo(e,t+i,e,t+i-r),s.lineTo(e,t+r),s.quadraticCurveTo(e,t,e+r,t),s.closePath()}class Og{constructor(){w(this,"root",new Bt);w(this,"cubeGroup",new Bt);w(this,"burstGroup",new Bt);w(this,"plates",new Map);w(this,"attachedDefs",new Map);w(this,"faceBorders",new Map);w(this,"occluders",[]);w(this,"chevronTexture",null);w(this,"plateRimTexture",null);w(this,"trailTexture",null);w(this,"coreHaloTexture",null);w(this,"corePlasmaTexture",null);w(this,"tesseractCrystalTexture",null);w(this,"tesseractPlasmaTexture",null);w(this,"tesseractFlareTexture",null);w(this,"sparkleDotTexture",null);w(this,"circuitOverlayTexture",null);w(this,"armorOverlayTexture",null);w(this,"twinOverlayTextures",new Map);w(this,"metalBumpTexture",null);w(this,"metalRoughnessTexture",null);w(this,"keyBadgeTextures",new Map);w(this,"lockOverlayTextures",new Map);w(this,"disposableGeometries",[]);w(this,"disposableMaterials",[]);w(this,"maxAnisotropy",1);w(this,"luminousCubeMesh",null);w(this,"luminousCubeMat",null);w(this,"luminousEdgeMat",null);w(this,"tesseractSolidCoreMesh",null);w(this,"tesseractSolidCoreMat",null);w(this,"tesseractCoreGroup",null);w(this,"tesseractInnerCube",null);w(this,"tesseractInnerMat",null);w(this,"tesseractStardust",null);w(this,"tesseractStardustMat",null);w(this,"tesseractFlareSprite",null);w(this,"tesseractFlareMat",null);w(this,"tesseractOuterHaloSprite",null);w(this,"tesseractOuterHaloMat",null);w(this,"ejectSparks",[]);w(this,"coreGroup",new Bt);w(this,"coreDiamondMesh",null);w(this,"coreDiamondMat",null);w(this,"coreHotSphere",null);w(this,"coreHotMat",null);w(this,"corePlasmaShell",null);w(this,"corePlasmaMat",null);w(this,"coreInnerHaloSprite",null);w(this,"coreInnerHaloMat",null);w(this,"coreOuterHaloSprite",null);w(this,"coreOuterHaloMat",null);w(this,"coreRings",[]);w(this,"coreRingMat",null);w(this,"coreLight",null);w(this,"burstSpawned",!1);w(this,"plasmaWaveSprite",null);w(this,"plasmaWaveMat",null);w(this,"plasmaWaveLife",-1);w(this,"burstShockRing",null);w(this,"burstShockMat",null);w(this,"burstShockLife",-1);w(this,"plasmaMotes",[]);w(this,"theme",null);w(this,"appearance","luminous");w(this,"totalPlates",1);w(this,"coreWakeTarget",0);w(this,"coreWakeCurrent",0);w(this,"overdriveTarget",0);w(this,"overdriveCurrent",0);w(this,"idleHintTileId",null);w(this,"victoryTime",-1);w(this,"idleTime",0);w(this,"tmpNormal",new D);w(this,"edgeImpactMesh",null);w(this,"edgeImpactMat",null);w(this,"edgeImpactTime",-1);w(this,"morphPhase","none");w(this,"morphTime",0);w(this,"morphOutDuration",.21);w(this,"morphInDuration",.32);w(this,"onMorphMidpoint",null);this.root.add(this.cubeGroup),this.root.add(this.burstGroup)}get rotationTarget(){return this.cubeGroup}setMaxAnisotropy(e){this.maxAnisotropy=Math.max(1,Math.min(8,Math.floor(e)))}applyTexSharpness(e,t=!0){return t&&(e.colorSpace=Ct),e.anisotropy=this.maxAnisotropy,e.needsUpdate=!0,e}createChevronTexture(e){if(typeof document>"u")return null;const t=document.createElement("canvas");t.width=512,t.height=512;const n=t.getContext("2d");if(!n)return null;n.clearRect(0,0,512,512),n.scale(2,2);const i=new ae(e.corePrimary),r=new ae(e.coreSecondary),a=(c,h)=>`rgba(${Math.round(c.r*255)}, ${Math.round(c.g*255)}, ${Math.round(c.b*255)}, ${h})`,o=(c=0,h=0)=>{const u=206-h*1.1,p=116+h*.6,d=134+h*.15,g=66+h*.9,v=156-h*.35,m=Math.max(5.5,13.5-h*.55),f=68+h*.8,y=80+h*.8;n.beginPath(),n.moveTo(u,128+c),n.lineTo(d,128+c-(128-g)),n.lineTo(p,128+c-(128-g)),n.lineTo(v,128+c-m),n.lineTo(f,128+c-m),n.lineTo(y,128+c),n.lineTo(f,128+c+m),n.lineTo(v,128+c+m),n.lineTo(p,128+c+(128-g)),n.lineTo(d,128+c+(128-g)),n.closePath()},l=(c=0,h=0)=>{const u=42+h*.6,p=54+h*.3,d=66-h*.3,g=Math.max(10,19-h);n.beginPath(),n.moveTo(p,128+c-g),n.lineTo(u,128+c-g),n.lineTo(u+11,128+c),n.lineTo(u,128+c+g),n.lineTo(p,128+c+g),n.lineTo(d,128+c),n.closePath()};return n.save(),n.fillStyle="rgba(2, 5, 12, 0.92)",o(2.6,-2.5),n.fill(),l(2.4,-1.8),n.fill(),n.restore(),n.save(),n.shadowColor=a(i,.95),n.shadowBlur=11,n.fillStyle=a(i.clone().lerp(je,.32),.96),o(0,0),n.fill(),l(0,.5),n.fill(),n.restore(),n.save(),n.lineJoin="miter",n.miterLimit=6,n.lineWidth=2,n.strokeStyle=a(r.clone().lerp(je,.4),.92),o(0,.5),n.stroke(),n.restore(),n.save(),n.fillStyle="#FFFFFF",o(0,5.2),n.fill(),l(0,3.2),n.fill(),n.restore(),this.applyTexSharpness(new At(t),!0)}createDoubleChevronTexture(e){if(typeof document>"u")return null;const t=document.createElement("canvas");t.width=512,t.height=512;const n=t.getContext("2d");if(!n)return null;n.clearRect(0,0,512,512),n.scale(2,2);const i=new ae(e.corePrimary),r=new ae(e.coreSecondary),a=(c,h)=>`rgba(${Math.round(c.r*255)}, ${Math.round(c.g*255)}, ${Math.round(c.b*255)}, ${h})`,o=()=>{n.beginPath(),n.moveTo(142,68),n.lineTo(202,128),n.lineTo(142,188)},l=()=>{n.beginPath(),n.moveTo(86,68),n.lineTo(146,128),n.lineTo(86,188)};return n.lineCap="square",n.lineJoin="miter",n.miterLimit=6,n.save(),n.shadowColor=a(i,.96),n.shadowBlur=10,n.lineWidth=9,n.strokeStyle=a(i,.85),l(),n.stroke(),n.shadowBlur=12,n.lineWidth=10,n.strokeStyle=a(i.clone().lerp(je,.35),.96),o(),n.stroke(),n.restore(),n.save(),n.lineWidth=5.5,n.strokeStyle=a(i.clone().lerp(r,.3),.94),l(),n.stroke(),n.lineWidth=6.5,n.strokeStyle=a(i.clone().lerp(je,.58),.98),o(),n.stroke(),n.restore(),n.save(),n.lineWidth=2.2,n.strokeStyle=a(i.clone().lerp(je,.72),.96),l(),n.stroke(),n.lineWidth=3.2,n.strokeStyle="#FFFFFF",o(),n.stroke(),n.restore(),this.applyTexSharpness(new At(t),!0)}createSmokedGlassRimTexture(){if(typeof document>"u")return null;const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d");return t?(t.clearRect(0,0,512,512),t.scale(2,2),t.save(),t.lineWidth=3.4,t.strokeStyle="rgba(210, 240, 255, 0.38)",En(t,11,11,234,234,22),t.stroke(),t.lineWidth=1.5,t.strokeStyle="rgba(245, 252, 255, 0.92)",En(t,11,11,234,234,22),t.stroke(),t.restore(),this.applyTexSharpness(new At(e),!0)):null}createPlateRimTexture(){if(typeof document>"u")return null;const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d");if(!t)return null;t.clearRect(0,0,512,512),t.scale(2,2),t.save(),t.shadowColor="rgba(255, 255, 255, 0.85)",t.shadowBlur=10,t.lineWidth=4.2,t.strokeStyle="rgba(255, 255, 255, 0.72)",En(t,10,10,236,236,24),t.stroke(),t.restore(),t.save(),t.lineWidth=2,t.strokeStyle="rgba(248, 253, 255, 0.98)",En(t,11,11,234,234,23),t.stroke(),t.restore(),t.save(),t.lineCap="butt",t.lineJoin="miter",t.lineWidth=1.8,t.strokeStyle="rgba(235, 250, 255, 0.62)";const n=22,i=20,r=256-i;return t.beginPath(),t.moveTo(i,i+n),t.lineTo(i,i),t.lineTo(i+n,i),t.moveTo(r-n,i),t.lineTo(r,i),t.lineTo(r,i+n),t.moveTo(r,r-n),t.lineTo(r,r),t.lineTo(r-n,r),t.moveTo(i+n,r),t.lineTo(i,r),t.lineTo(i,r-n),t.moveTo(118,17),t.lineTo(138,17),t.moveTo(118,239),t.lineTo(138,239),t.stroke(),t.restore(),this.applyTexSharpness(new At(e),!0)}createTrailTexture(){if(typeof document>"u")return null;const e=document.createElement("canvas");e.width=256,e.height=128;const t=e.getContext("2d");if(!t)return null;const n=t.createLinearGradient(0,0,256,0);n.addColorStop(0,"rgba(46, 235, 255, 0)"),n.addColorStop(.55,"rgba(46, 235, 255, 0.42)"),n.addColorStop(.92,"rgba(180, 248, 255, 0.82)"),n.addColorStop(1,"rgba(255, 255, 255, 0)"),t.fillStyle=n,t.fillRect(0,18,256,92),t.globalCompositeOperation="destination-in";const i=t.createLinearGradient(0,0,0,128);i.addColorStop(0,"rgba(0, 0, 0, 0)"),i.addColorStop(.25,"rgba(0, 0, 0, 1)"),i.addColorStop(.75,"rgba(0, 0, 0, 1)"),i.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=i,t.fillRect(0,0,256,128);const r=new At(e);return r.colorSpace=Ct,r}createCoreHaloTexture(){if(typeof document>"u")return null;const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");if(!t)return null;const n=t.createRadialGradient(128,128,2,128,128,126);n.addColorStop(0,"rgba(120, 248, 255, 0.58)"),n.addColorStop(.24,"rgba(42, 224, 255, 0.28)"),n.addColorStop(.58,"rgba(74, 136, 255, 0.08)"),n.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=n,t.fillRect(0,0,256,256);const i=new At(e);return i.colorSpace=Ct,i}createCorePlasmaTexture(e){if(typeof document>"u")return null;const t=256,n=document.createElement("canvas");n.width=t,n.height=t;const i=n.getContext("2d");if(!i)return null;const r=new ae(e.corePrimary),a=new ae(e.coreSecondary),o=(d,g)=>`rgba(${Math.round(d.r*255)}, ${Math.round(d.g*255)}, ${Math.round(d.b*255)}, ${g})`,l=i.createLinearGradient(0,0,t,t);l.addColorStop(0,e.coreDeep),l.addColorStop(.5,o(r,.42)),l.addColorStop(1,e.coreDeep),i.fillStyle=l,i.fillRect(0,0,t,t);const c=[[48,56,56,"rgba(3, 12, 24, 0.56)"],[168,92,62,"rgba(4, 16, 32, 0.5)"],[112,198,58,"rgba(4, 14, 28, 0.52)"],[216,210,48,o(a,.24)]];for(const[d,g,v,m]of c)for(const f of[-t,0,t])for(const y of[-t,0,t]){const T=i.createRadialGradient(d+f,g+y,2,d+f,g+y,v);T.addColorStop(0,m),T.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=T,i.beginPath(),i.arc(d+f,g+y,v,0,Math.PI*2),i.fill()}const h=[{freqY:2,amp:24,phase:.2,yBase:48,width:16,col:o(r,.36)},{freqY:1,amp:32,phase:1.4,yBase:128,width:20,col:o(r,.42)},{freqY:2,amp:20,phase:3.1,yBase:206,width:14,col:o(a,.32)},{freqY:3,amp:14,phase:.9,yBase:76,width:5,col:o(r.clone().lerp(je,.45),.72)},{freqY:2,amp:26,phase:2.3,yBase:168,width:4,col:o(a.clone().lerp(je,.5),.78)},{freqY:1,amp:18,phase:4.1,yBase:232,width:3.5,col:o(r.clone().lerp(je,.45),.65)}];i.lineCap="round",i.lineJoin="round";for(const d of h)for(const g of[-t,0,t]){i.save(),i.strokeStyle=d.col,i.lineWidth=d.width,i.shadowColor=o(r,.65),i.shadowBlur=d.width*.9,i.beginPath();for(let v=0;v<=t;v+=8){const m=v/t*Math.PI*2,f=d.yBase+g+Math.sin(m*d.freqY+d.phase)*d.amp+Math.cos(m*2-d.phase)*(d.amp*.35);v===0?i.moveTo(v,f):i.lineTo(v,f)}i.stroke(),i.restore()}const u=[[34,84,20],[142,44,18],[204,148,22],[88,178,16]];for(const[d,g,v]of u)for(const m of[-t,0,t])for(const f of[-t,0,t]){const y=i.createRadialGradient(d+m,g+f,1,d+m,g+f,v);y.addColorStop(0,"rgba(235, 255, 255, 0.85)"),y.addColorStop(.35,o(r,.42)),y.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=y,i.beginPath(),i.arc(d+m,g+f,v,0,Math.PI*2),i.fill()}const p=new At(n);return p.colorSpace=Ct,p.wrapS=hi,p.wrapT=hi,p}createTesseractCrystalTexture(e){if(typeof document>"u")return null;const t=512,n=document.createElement("canvas");n.width=t,n.height=t;const i=n.getContext("2d");if(!i)return null;const r=new ae(e.corePrimary),a=new ae(e.coreSecondary),o=new ae(e.coreDeep),l=(h,u)=>`rgba(${Math.round(h.r*255)}, ${Math.round(h.g*255)}, ${Math.round(h.b*255)}, ${u})`,c=i.createRadialGradient(256,256,30,256,256,360);return c.addColorStop(0,l(o,.34)),c.addColorStop(.68,l(r,.22)),c.addColorStop(1,l(a,.44)),i.fillStyle=c,i.fillRect(0,0,t,t),i.save(),i.strokeStyle=l(r.clone().lerp(je,.35),.72),i.lineWidth=10,i.shadowColor=l(r,.85),i.shadowBlur=18,i.strokeRect(8,8,t-16,t-16),i.restore(),i.save(),i.strokeStyle=l(r.clone().lerp(je,.45),.18),i.lineWidth=1.6,i.beginPath(),i.moveTo(0,128),i.lineTo(148,0),i.moveTo(t,152),i.lineTo(352,0),i.moveTo(0,368),i.lineTo(164,t),i.moveTo(t,384),i.lineTo(368,t),i.moveTo(54,464),i.lineTo(464,54),i.stroke(),i.restore(),this.applyTexSharpness(new At(n),!0)}createTesseractPlasmaTexture(e){if(typeof document>"u")return null;const t=512,n=document.createElement("canvas");n.width=t,n.height=t;const i=n.getContext("2d");if(!i)return null;i.clearRect(0,0,t,t);const r=new ae(e.corePrimary),a=new ae(e.coreSecondary),o=r.clone().lerp(je,.58),l=(d,g)=>`rgba(${Math.round(d.r*255)}, ${Math.round(d.g*255)}, ${Math.round(d.b*255)}, ${g})`,c=[[112,136,172,l(r,.34)],[372,148,168,l(a,.28)],[256,276,200,l(r,.42)],[104,408,160,l(a,.28)],[404,396,170,l(r,.32)],[244,48,132,l(o,.22)]];for(const[d,g,v,m]of c)for(const f of[-t,0,t])for(const y of[-t,0,t]){const T=i.createRadialGradient(d+f,g+y,6,d+f,g+y,v);T.addColorStop(0,m),T.addColorStop(.55,l(r,.1)),T.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=T,i.beginPath(),i.arc(d+f,g+y,v,0,Math.PI*2),i.fill()}let h=4242;const u=()=>(h=h*16807%2147483647,(h-1)/2147483646);i.save(),i.lineCap="round",i.lineJoin="round";for(let d=0;d<16;d++){let g=u()*t,v=u()*t;const m=6+Math.floor(u()*5),f=[[g,v]];let y=u()*Math.PI*2;for(let T=0;T<m;T++){y+=(u()-.5)*1.15;const S=22+u()*28;g+=Math.cos(y)*S,v+=Math.sin(y)*S,f.push([g,v])}for(const T of[-t,0,t])for(const S of[-t,0,t])i.strokeStyle=l(o,.55),i.lineWidth=1.8,i.shadowColor=l(r,.9),i.shadowBlur=10,i.beginPath(),f.forEach(([R,L],A)=>{A===0?i.moveTo(R+T,L+S):i.lineTo(R+T,L+S)}),i.stroke()}i.restore();for(let d=0;d<160;d++){const g=u()*t,v=u()*t,m=.8+u()*2;i.fillStyle=l(je,.45+u()*.45),i.beginPath(),i.arc(g,v,m,0,Math.PI*2),i.fill()}const p=this.applyTexSharpness(new At(n),!0);return p.wrapS=hi,p.wrapT=hi,p}createTesseractFlareTexture(e){if(typeof document>"u")return null;const t=512,n=document.createElement("canvas");n.width=t,n.height=t;const i=n.getContext("2d");if(!i)return null;i.clearRect(0,0,t,t);const r=new ae(e.corePrimary),a=new ae(e.coreSecondary),o=(c,h)=>`rgba(${Math.round(c.r*255)}, ${Math.round(c.g*255)}, ${Math.round(c.b*255)}, ${h})`,l=i.createRadialGradient(256,256,2,256,256,246);l.addColorStop(0,"rgba(255, 255, 255, 1.0)"),l.addColorStop(.11,"rgba(230, 252, 255, 0.92)"),l.addColorStop(.26,o(r,.56)),l.addColorStop(.54,o(a,.18)),l.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=l,i.fillRect(0,0,t,t);for(const[c,h]of[[210,12],[14,200]]){i.save(),i.translate(256,256),i.scale(c/200,h/200);const u=i.createRadialGradient(0,0,0,0,0,200);u.addColorStop(0,"rgba(255, 255, 255, 0.72)"),u.addColorStop(.35,o(r,.3)),u.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=u,i.beginPath(),i.arc(0,0,200,0,Math.PI*2),i.fill(),i.restore()}return this.applyTexSharpness(new At(n),!0)}createSparkleDotTexture(){if(typeof document>"u")return null;const e=64,t=document.createElement("canvas");t.width=e,t.height=e;const n=t.getContext("2d");if(!n)return null;const i=n.createRadialGradient(32,32,0,32,32,30);return i.addColorStop(0,"rgba(255, 255, 255, 1)"),i.addColorStop(.28,"rgba(220, 250, 255, 0.78)"),i.addColorStop(.65,"rgba(80, 225, 255, 0.22)"),i.addColorStop(1,"rgba(0, 0, 0, 0)"),n.fillStyle=i,n.fillRect(0,0,e,e),this.applyTexSharpness(new At(t),!0)}createCircuitOverlayTexture(e){if(typeof document>"u")return null;const t=document.createElement("canvas");t.width=512,t.height=512;const n=t.getContext("2d");if(!n)return null;n.clearRect(0,0,512,512),n.scale(2,2);const i=new ae(e),r=`rgba(${Math.round(i.r*255)}, ${Math.round(i.g*255)}, ${Math.round(i.b*255)}, 0.78)`;n.strokeStyle=r,n.fillStyle=r,n.lineWidth=2.2,n.lineCap="round",n.lineJoin="round",n.shadowColor=r,n.shadowBlur=6;const a=[[[[24,62],[24,28],[64,28]],[64,28]],[[[192,28],[228,28],[228,70]],[228,70]],[[[28,186],[28,228],[76,228]],[76,228]],[[[184,228],[228,228],[228,180]],[228,180]],[[[44,48],[74,48],[90,32]],[90,32]],[[[168,208],[206,208],[206,166]],[206,166]]];for(const[o,l]of a)n.beginPath(),o.forEach(([c,h],u)=>{u===0?n.moveTo(c,h):n.lineTo(c,h)}),n.stroke(),n.beginPath(),n.arc(l[0],l[1],3.4,0,Math.PI*2),n.fill();return this.applyTexSharpness(new At(t),!0)}createEnergyKeyTexture(e){if(typeof document>"u")return null;const t=document.createElement("canvas");t.width=512,t.height=512;const n=t.getContext("2d");if(!n)return null;const i=El[e];n.clearRect(0,0,512,512),n.scale(2,2),n.save(),n.strokeStyle=i,n.lineWidth=5,n.shadowColor=i,n.shadowBlur=12,En(n,14,14,228,228,34),n.stroke(),n.restore();const r=198,a=58;return n.save(),n.fillStyle="rgba(10, 14, 24, 0.88)",n.strokeStyle=i,n.lineWidth=4,n.shadowColor=i,n.shadowBlur=14,n.beginPath(),n.arc(r,a,32,0,Math.PI*2),n.fill(),n.stroke(),n.restore(),n.save(),n.strokeStyle="#FFFFFF",n.lineWidth=4.5,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(r-8,a,9,0,Math.PI*2),n.moveTo(r+1,a),n.lineTo(r+18,a),n.moveTo(r+12,a),n.lineTo(r+12,a+7),n.moveTo(r+18,a),n.lineTo(r+18,a+6),n.stroke(),n.restore(),this.applyTexSharpness(new At(t),!0)}createEnergyLockTexture(e){if(typeof document>"u")return null;const t=document.createElement("canvas");t.width=512,t.height=512;const n=t.getContext("2d");if(!n)return null;const i=El[e],r=new ae(i),a=`rgba(${Math.round(r.r*255)}, ${Math.round(r.g*255)}, ${Math.round(r.b*255)}, 0.14)`;n.clearRect(0,0,512,512),n.scale(2,2),n.save(),n.fillStyle=a,En(n,16,16,224,224,34),n.fill(),n.strokeStyle=i,n.lineWidth=6,n.shadowColor=i,n.shadowBlur=16,n.stroke(),n.restore(),n.save(),n.strokeStyle=`rgba(${Math.round(r.r*255)}, ${Math.round(r.g*255)}, ${Math.round(r.b*255)}, 0.22)`,n.lineWidth=3,n.beginPath(),n.moveTo(32,32),n.lineTo(74,74),n.moveTo(32,224),n.lineTo(74,182),n.moveTo(224,224),n.lineTo(182,182),n.stroke(),n.restore();const o=198,l=58;return n.save(),n.fillStyle="rgba(12, 16, 26, 0.92)",n.strokeStyle=i,n.lineWidth=4,n.shadowColor=i,n.shadowBlur=14,n.beginPath(),n.arc(o,l,32,0,Math.PI*2),n.fill(),n.stroke(),n.restore(),n.save(),n.strokeStyle="#FFFFFF",n.fillStyle=i,n.lineWidth=4.2,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(o,l-5,8.5,Math.PI,0),n.stroke(),En(n,o-12,l-3,24,18,4),n.fill(),n.stroke(),n.restore(),this.applyTexSharpness(new At(t),!0)}createArmorOverlayTexture(){if(typeof document>"u")return null;const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d");if(!t)return null;t.clearRect(0,0,512,512),t.scale(2,2),t.save(),t.strokeStyle="#7CE8FF",t.lineWidth=5.5,t.shadowColor="#7CE8FF",t.shadowBlur=14,En(t,18,18,220,220,32),t.stroke(),t.restore(),t.save(),t.fillStyle="rgba(124, 232, 255, 0.14)",t.beginPath(),t.moveTo(18,62),t.lineTo(62,18),t.lineTo(18,18),t.closePath(),t.fill(),t.beginPath(),t.moveTo(238,62),t.lineTo(194,18),t.lineTo(238,18),t.closePath(),t.fill(),t.beginPath(),t.moveTo(18,194),t.lineTo(62,238),t.lineTo(18,238),t.closePath(),t.fill(),t.restore();const n=196,i=198;return t.save(),t.fillStyle="rgba(8, 14, 26, 0.94)",t.strokeStyle="#7CE8FF",t.lineWidth=3.8,t.shadowColor="#2EEBFF",t.shadowBlur=14,En(t,n-28,i-20,56,40,14),t.fill(),t.stroke(),t.restore(),t.save(),t.fillStyle="#FFFFFF",t.font="700 22px -apple-system, BlinkMacSystemFont, Inter, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("×2",n,i+1),t.restore(),this.applyTexSharpness(new At(e),!0)}createTwinOverlayTexture(e){if(typeof document>"u")return null;const t=document.createElement("canvas");t.width=512,t.height=512;const n=t.getContext("2d");if(!n)return null;const i=wl[e];n.clearRect(0,0,512,512),n.scale(2,2),n.save(),n.strokeStyle=i,n.lineWidth=4.5,n.lineCap="round",n.shadowColor=i,n.shadowBlur=14,n.beginPath(),n.moveTo(22,68),n.lineTo(22,28),n.quadraticCurveTo(22,22,28,22),n.lineTo(68,22),n.moveTo(234,188),n.lineTo(234,228),n.quadraticCurveTo(234,234,228,234),n.lineTo(188,234),n.stroke(),n.restore();const r=56,a=198;return n.save(),n.fillStyle="rgba(10, 14, 26, 0.92)",n.strokeStyle=i,n.lineWidth=3.8,n.shadowColor=i,n.shadowBlur=14,n.beginPath(),n.arc(r,a,25,0,Math.PI*2),n.fill(),n.stroke(),n.restore(),n.save(),n.strokeStyle="#FFFFFF",n.lineWidth=3.6,n.beginPath(),n.arc(r-6.5,a,7,0,Math.PI*2),n.stroke(),n.strokeStyle=i,n.beginPath(),n.arc(r+6.5,a,7,0,Math.PI*2),n.stroke(),n.restore(),this.applyTexSharpness(new At(t),!0)}buildLevel(e,t,n,i){var P,b;const r=(i==null?void 0:i.animateReveal)??!1,a=i!=null&&i.preserveQuaternion?this.cubeGroup.quaternion.clone():null;i!=null&&i.appearance&&(this.appearance=i.appearance),this.clear(),this.theme=n,this.totalPlates=Math.max(1,e.plates.length),this.idleHintTileId=null,this.victoryTime=-1,this.burstSpawned=!1,this.plasmaWaveLife=-1,this.burstShockLife=-1,this.edgeImpactTime=-1,this.buildSlenderChassisAndOrbitalCore(e.size,n),this.buildFaceBorders(n);const o=e.size,l=this.appearance==="luminous",c=l?.895:Oi,h=zn/o,u=h*(l?.955:.92),p=h*(l?.14:.28),d=u*(l?.055:.14),g=p*(l?.5:.28),v=new cn(u,u,p,5,d),m=new mn(u*.98,u*.98),f=new mn(u*(l?.46:.62),u*(l?.46:.62)),y=new mn(u*1.45,u*.88),T=new mn(u*.94,u*.94);this.disposableGeometries.push(v,m,f,y,T),this.chevronTexture=l?this.createDoubleChevronTexture(n):this.createChevronTexture(n),this.plateRimTexture=l?this.createSmokedGlassRimTexture():this.createPlateRimTexture(),this.trailTexture=this.createTrailTexture(),n.hasCircuitOverlay&&(this.circuitOverlayTexture=this.createCircuitOverlayTexture(n.corePrimary));const S=new ae(n.corePrimary),R=new ae(n.plateMetalColor),L=new ae(n.coreDeep).multiplyScalar(.35);let A=0;for(const M of e.plates){const I=M.id,H=t.states[I]??"attached";H==="attached"&&this.attachedDefs.set(I,M);const{face:B,row:X,col:U}=gn(I),$=Vn[B],z=((U+.5)/o-.5)*zn,N=(.5-(X+.5)/o)*zn,Z=new D(...$.right),te=new D(...$.up),le=new D(...$.normal),Ee=le.clone().multiplyScalar(c).addScaledVector(Z,z).addScaledVector(te,N),[Pe,Y]=Ng(M.dir),ee=Z.clone().multiplyScalar(Pe).addScaledVector(te,Y).normalize(),ge=new rt().makeBasis(Z,te,le),ne=new Bt;ne.quaternion.setFromRotationMatrix(ge);const Se=new ae(n.facePalette[B]),Ue=R.clone().lerp(new ae("#0B0F17"),.42),Ce=l?Ue:bl.clone().lerp(Se,.08),Ke=l?new ln({color:Ce,emissive:L.clone(),emissiveIntensity:.02,roughness:.42,metalness:.24,clearcoat:.14,clearcoatRoughness:.38,envMapIntensity:.48,reflectivity:.65,sheen:.12,sheenColor:S.clone(),sheenRoughness:.55,transparent:!1,opacity:1,depthWrite:!0}):new ln({color:Ce,emissive:Se.clone().multiplyScalar(.28),emissiveIntensity:n.emissiveIntensityOut,roughness:.09,metalness:.52,clearcoat:1,clearcoatRoughness:.04,reflectivity:1,sheen:.72,sheenColor:Se.clone(),sheenRoughness:.22,transparent:!0,opacity:H==="attached"?.92:0}),He=l?new ln({color:S.clone(),emissive:S.clone(),emissiveIntensity:0,roughness:.06,metalness:.02,clearcoat:.8,transparent:!0,opacity:0,blending:ht,depthWrite:!1}):new ln({color:Se.clone(),emissive:Se.clone(),emissiveIntensity:.18,roughness:.05,metalness:.1,clearcoat:1,transparent:!0,opacity:H==="attached"?.14:0,blending:ht,depthWrite:!1}),we=new ct({map:this.plateRimTexture,color:l?Se.clone().lerp(je,.35):Se.clone().multiplyScalar(1.08),toneMapped:!1,transparent:!0,opacity:l?.06:.65,blending:ht,depthWrite:!1}),C=new ct({map:this.chevronTexture,color:je.clone().multiplyScalar(l?1.08:1.04),toneMapped:!1,transparent:!0,opacity:l?1:.98,depthWrite:!1}),tt=new ct({map:this.trailTexture,color:S.clone(),transparent:!0,opacity:0,blending:ht,depthWrite:!1});this.disposableMaterials.push(Ke,He,we,C,tt);const Fe=new Ae(v,Ke);Fe.position.z=g,Fe.renderOrder=4,ne.add(Fe);const Oe=new Ae(v,He);l?Oe.visible=!1:(Oe.position.z=g,Oe.scale.set(1.022,1.022,1.04)),ne.add(Oe);let ye=null;if(this.circuitOverlayTexture){ye=new ct({map:this.circuitOverlayTexture,color:je.clone().multiplyScalar(1.18),toneMapped:!1,transparent:!0,opacity:l?.62:.45,blending:ht,depthWrite:!1}),this.disposableMaterials.push(ye);const pe=new Ae(T,ye);pe.position.z=g+p/2+.005,pe.renderOrder=6,ne.add(pe)}const Ye=new Ae(m,we);Ye.position.z=g+p/2+.004,Ye.renderOrder=5,ne.add(Ye);const Me=new Ae(f,C);Me.position.z=g+p/2+.009,Me.rotation.z=Jr(M.dir),Me.renderOrder=5,ne.add(Me);let E=null,_=null,G=null,j=null,Q=null,K=null;if(((P=M.energyLink)==null?void 0:P.role)==="key"){const pe=M.energyLink.pairId;let ve=this.keyBadgeTextures.get(pe)??null;ve||(ve=this.createEnergyKeyTexture(pe),ve&&this.keyBadgeTextures.set(pe,ve)),E=new ct({map:ve,transparent:!0,opacity:.98,depthWrite:!1}),this.disposableMaterials.push(E);const oe=new Ae(T,E);oe.position.z=g+p/2+.011,oe.renderOrder=6,ne.add(oe)}else if(((b=M.energyLink)==null?void 0:b.role)==="lock"){const pe=M.energyLink.pairId;let ve=this.lockOverlayTextures.get(pe)??null;ve||(ve=this.createEnergyLockTexture(pe),ve&&this.lockOverlayTextures.set(pe,ve)),_=new ct({map:ve,transparent:!0,opacity:.96,depthWrite:!1}),this.disposableMaterials.push(_),G=new Ae(T,_),G.position.z=g+p/2+.012,G.renderOrder=6,ne.add(G)}if(M.armor===2){this.armorOverlayTexture||(this.armorOverlayTexture=this.createArmorOverlayTexture());const pe=t.armorRemaining[I]??2;j=new ct({map:this.armorOverlayTexture,color:je.clone().multiplyScalar(1.12),toneMapped:!1,transparent:!0,opacity:pe>1?.96:0,depthWrite:!1}),this.disposableMaterials.push(j),Q=new Ae(T,j),Q.position.z=g+p/2+.013,Q.visible=pe>1,Q.renderOrder=6,ne.add(Q)}if(M.twinPairId!==void 0){const pe=M.twinPairId;let ve=this.twinOverlayTextures.get(pe)??null;ve||(ve=this.createTwinOverlayTexture(pe),ve&&this.twinOverlayTextures.set(pe,ve)),K=new ct({map:ve,color:je.clone().multiplyScalar(1.14),toneMapped:!1,transparent:!0,opacity:.94,depthWrite:!1}),this.disposableMaterials.push(K);const oe=new Ae(T,K);oe.position.z=g+p/2+.0115,oe.renderOrder=6,ne.add(oe)}const Te=new Bt;Te.rotation.z=Jr(M.dir);const ce=new Ae(y,tt);ce.position.set(-u*.78,0,g+.002),Te.add(ce),ne.add(Te);let fe=null;if(M.guardDir){const pe=zn/2-h/2,ve=Oi-pe,oe=l?c+p-pe+.016:ve+.022,Be=g+p*.24,Ie=u*.34,$e=oe-Ie+.018,F=l?Math.max(.11,p*1.45):p*1.3,re=new ln({color:"#172032",roughness:.18,metalness:.88,clearcoat:.85,transparent:!0,opacity:1});fe=new Ga({color:"#D28CFF",emissive:"#D28CFF",emissiveIntensity:1.75,roughness:.14,transparent:!0,opacity:1}),this.disposableMaterials.push(re,fe);const q=new cn($e,u*.25,.034,2,.01),J=new cn(.038,u*.27,F,2,.01),ue=new cn(.02,u*.18,F*.78,2,.006),he=new cn($e*.72,u*.16,.016,2,.005);this.disposableGeometries.push(q,J,ue,he);const Ne=new Bt;Ne.rotation.z=Jr(M.guardDir);const nt=new Ae(q,re);nt.position.set(Ie+$e/2-.008,0,Be),nt.renderOrder=6;const ut=new Ae(he,fe);ut.position.set(Ie+$e/2-.004,0,Be+.016),ut.renderOrder=6;const Ze=new Ae(J,re);Ze.position.set(oe,0,Be-F/2+.016),Ze.renderOrder=6;const gt=new Ae(ue,fe);gt.position.set(oe+.015,0,Be-F/2+.016),gt.renderOrder=6,Ne.add(nt,ut,Ze,gt),ne.add(Ne)}const We=H==="attached";ne.visible=We;const se=We&&r?Math.min(.24,A++*.018):0,_e=We&&r?.01:1;ne.scale.setScalar(_e),ne.position.copy(Ee),this.cubeGroup.add(ne),this.plates.set(I,{def:M,id:I,face:B,localNormal:$.normal,basePos:Ee,rightVec:Z,upVec:te,normalVec:le,dirVec:ee,cellStep:h,baseZOffset:g,group:ne,tileMesh:Fe,tileMat:Ke,outerGlassMat:He,rimMat:we,arrowMat:C,trailMat:tt,circuitMat:ye,keyBadgeMat:E,lockOverlayMat:_,lockOverlayMesh:G,armorOverlayMat:j,armorOverlayMesh:Q,twinOverlayMat:K,bumperMat:fe,rimBaseColor:Se,state:H,ejectTime:-1,ejectDuration:.34,ejectVel:new D,ejectSpinAxis:new D,revealTime:We&&r?0:-1,revealDuration:.24,revealDelay:se,undoTime:-1,undoDuration:.22,blockedTime:-1,highlightTime:-1,unlockTime:-1,energyUnlockTime:-1,armorCrackTime:-1,twinPulseTime:-1})}this.refreshCoreTarget(),this.refreshEnergyLockStates(),this.coreWakeCurrent=this.coreWakeTarget,a?this.cubeGroup.quaternion.copy(a):e.id<=2?this.cubeGroup.quaternion.setFromEuler(new nn(.24,-.34,.02,"YXZ")):this.cubeGroup.quaternion.setFromEuler(new nn(.42,-.58,.06,"YXZ"))}buildSlenderChassisAndOrbitalCore(e,t){const n=this.appearance==="luminous",i=new ae(t.corePrimary),r=new ae(t.coreSecondary),a=new ae(t.coreDeep).lerp(i,.35);if(n){this.coreHaloTexture=this.createCoreHaloTexture(),this.tesseractCrystalTexture=this.createTesseractCrystalTexture(t),this.tesseractPlasmaTexture=this.createTesseractPlasmaTexture(t),this.tesseractFlareTexture=this.createTesseractFlareTexture(t),this.sparkleDotTexture=this.createSparkleDotTexture();const He=new _t(1.72,1.72,1.72),we=new ct({colorWrite:!1,depthWrite:!1}),C=new _t(1.74,1.74,1.74),tt=new ct({color:new ae(t.coreDeep).lerp(new ae("#020B22"),.42),side:Rt,transparent:!0,opacity:.96,depthWrite:!0});this.disposableGeometries.push(He,C),this.disposableMaterials.push(we,tt);const Fe=new Ae(He,we);this.cubeGroup.add(Fe),this.occluders.push(Fe);const Oe=new Ae(C,tt);Oe.renderOrder=0,this.cubeGroup.add(Oe);const ye=new cn(1.12,1.12,1.12,2,.045),Ye=new ln({color:i.clone().lerp(r,.3),map:this.tesseractCrystalTexture,emissive:i.clone().lerp(je,.28),emissiveMap:this.tesseractCrystalTexture,emissiveIntensity:.42,roughness:.14,metalness:.05,clearcoat:.85,clearcoatRoughness:.14,transparent:!0,opacity:.86,depthWrite:!1});this.disposableGeometries.push(ye),this.disposableMaterials.push(Ye);const Me=new Ae(ye,Ye);Me.renderOrder=1,this.cubeGroup.add(Me);const E=new Bt;E.renderOrder=2;const _=new vs(.24,2),G=new ct({map:this.tesseractPlasmaTexture,color:i.clone().lerp(je,.72).multiplyScalar(1.45),toneMapped:!1,transparent:!0,opacity:.88,blending:ht,depthWrite:!1}),j=new ur(.52,24,24),Q=new ct({map:this.tesseractPlasmaTexture,color:i.clone().lerp(je,.25),transparent:!0,opacity:.34,blending:ht,depthWrite:!1}),K=new Gn({map:this.tesseractFlareTexture,color:i.clone().lerp(je,.82).multiplyScalar(1.06),toneMapped:!1,transparent:!0,opacity:.9,blending:ht,depthWrite:!1}),Te=new jn(K);Te.scale.set(.92,.92,1);const ce=new Gn({map:this.coreHaloTexture,color:r.clone().lerp(i,.55),transparent:!0,opacity:.26,blending:ht,depthWrite:!1}),fe=new jn(ce);fe.scale.set(1.05,1.05,1),this.disposableGeometries.push(_,j),this.disposableMaterials.push(G,Q,K,ce);const We=new Ae(_,G),se=new Ae(j,Q);E.add(fe,se,We,Te),this.cubeGroup.add(E);const _e=280,pe=new Float32Array(_e*3),ve=new Float32Array(_e*3);let oe=7919;const Be=()=>(oe=oe*16807%2147483647,(oe-1)/2147483646),Ie=new ae;for(let vt=0;vt<_e;vt++){const fn=(Be()+Be()-1)*.8,Pt=(Be()*2-1)*.8,gr=(Be()+Be()-1)*.8;pe[vt*3]=fn,pe[vt*3+1]=Pt,pe[vt*3+2]=gr;const Ts=Be();Ts<.35?Ie.copy(je):Ts<.72?Ie.copy(i):Ie.copy(r),ve[vt*3]=Ie.r,ve[vt*3+1]=Ie.g,ve[vt*3+2]=Ie.b}const $e=new Vt;$e.setAttribute("position",new $t(pe,3)),$e.setAttribute("color",new $t(ve,3));const F=new dc({map:this.sparkleDotTexture,size:.054,vertexColors:!0,transparent:!0,opacity:.92,blending:ht,depthWrite:!1,toneMapped:!1});this.disposableGeometries.push($e),this.disposableMaterials.push(F);const re=new Cu($e,F);re.renderOrder=2,this.cubeGroup.add(re);const q=new _t(1.44,1.44,1.44),J=new ct({map:this.tesseractPlasmaTexture,color:i.clone().lerp(je,.2),transparent:!0,opacity:.34,blending:ht,depthWrite:!1,side:Qt}),ue=new mn(1.56,1.56),he=new ct({map:this.tesseractPlasmaTexture,color:r.clone().lerp(i,.55),transparent:!0,opacity:.24,blending:ht,depthWrite:!1,side:Qt});this.disposableGeometries.push(q,ue),this.disposableMaterials.push(J,he);const Ne=new Ae(q,J);Ne.renderOrder=2;const nt=new Ae(ue,he);nt.rotation.y=Math.PI/4,nt.renderOrder=2;const ut=new Ae(ue,he);ut.rotation.y=-Math.PI/4,ut.renderOrder=2,this.cubeGroup.add(Ne,nt,ut);const Ze=new cn(1.78,1.78,1.78,2,.024),gt=new ln({color:a.clone(),map:this.tesseractCrystalTexture,emissive:i.clone().lerp(r,.25),emissiveMap:this.tesseractCrystalTexture,emissiveIntensity:.62,roughness:.22,metalness:.04,clearcoat:.18,clearcoatRoughness:.22,envMapIntensity:.24,transparent:!0,opacity:.48,depthWrite:!1}),Ft=new ct({color:i.clone().lerp(je,.4).multiplyScalar(1.12),toneMapped:!1,transparent:!0,opacity:.85,blending:ht,depthWrite:!1}),Mn=.014,gi=1.78,Gt=.888,vi=new _t(gi,Mn,Mn),ts=new _t(Mn,gi,Mn),ns=new _t(Mn,Mn,gi);this.disposableGeometries.push(Ze,vi,ts,ns),this.disposableMaterials.push(gt,Ft);const Dn=new Ae(Ze,gt);Dn.renderOrder=3,this.cubeGroup.add(Dn);for(const vt of[-1,1])for(const fn of[-1,1]){const Pt=new Ae(vi,Ft);Pt.position.set(0,vt*Gt,fn*Gt),Pt.renderOrder=3,this.cubeGroup.add(Pt)}for(const vt of[-1,1])for(const fn of[-1,1]){const Pt=new Ae(ts,Ft);Pt.position.set(vt*Gt,0,fn*Gt),Pt.renderOrder=3,this.cubeGroup.add(Pt)}for(const vt of[-1,1])for(const fn of[-1,1]){const Pt=new Ae(ns,Ft);Pt.position.set(vt*Gt,fn*Gt,0),Pt.renderOrder=3,this.cubeGroup.add(Pt)}const is=new Ha(i.clone(),1.8,4.6);this.cubeGroup.add(is),this.luminousCubeMesh=Dn,this.luminousCubeMat=gt,this.luminousEdgeMat=Ft,this.tesseractSolidCoreMesh=Me,this.tesseractSolidCoreMat=Ye,this.tesseractCoreGroup=E,this.tesseractInnerCube=Ne,this.tesseractInnerMat=J,this.tesseractStardust=re,this.tesseractStardustMat=F,this.tesseractFlareSprite=Te,this.tesseractFlareMat=K,this.tesseractOuterHaloSprite=fe,this.tesseractOuterHaloMat=ce,this.coreLight=is;return}const o=new ln({color:"#192233",emissive:"#1D4D6B",emissiveIntensity:.35,roughness:.14,metalness:.9,clearcoat:1,clearcoatRoughness:.08}),l=new ct({color:"#5B8FB8",transparent:!0,opacity:.24,depthWrite:!1});this.disposableMaterials.push(o,l);const c=.036,h=Oi*2,u=Oi-c/2-.002,p=new cn(h,c,c,2,.012),d=new cn(c,h,c,2,.012),g=new cn(c,c,h,2,.012);this.disposableGeometries.push(p,d,g);for(const He of[-1,1])for(const we of[-1,1]){const C=new Ae(p,o);C.position.set(0,He*u,we*u),this.cubeGroup.add(C),this.occluders.push(C)}for(const He of[-1,1])for(const we of[-1,1]){const C=new Ae(d,o);C.position.set(He*u,0,we*u),this.cubeGroup.add(C),this.occluders.push(C)}for(const He of[-1,1])for(const we of[-1,1]){const C=new Ae(g,o);C.position.set(He*u,we*u,0),this.cubeGroup.add(C),this.occluders.push(C)}const v=.011,m=.012,f=new _t(zn+.04,v,m),y=new _t(v,zn+.04,m);this.disposableGeometries.push(f,y);for(const He of ir){const we=Vn[He],C=new rt().makeBasis(new D(...we.right),new D(...we.up),new D(...we.normal)),tt=new Bt;tt.quaternion.setFromRotationMatrix(C);const Fe=Oi-.016;tt.position.set(we.normal[0]*Fe,we.normal[1]*Fe,we.normal[2]*Fe);for(let Oe=1;Oe<e;Oe++){const ye=(Oe/e-.5)*zn,Ye=new Ae(f,l);Ye.position.y=ye;const Me=new Ae(y,l);Me.position.x=ye,tt.add(Ye,Me)}this.cubeGroup.add(tt)}const T=new _t(1.74,1.74,1.74),S=new ct({color:"#060A14",transparent:!0,opacity:.54,side:Rt,depthWrite:!1});this.disposableGeometries.push(T),this.disposableMaterials.push(S);const R=new Ae(T,S);R.renderOrder=-1,this.cubeGroup.add(R);const L=new _t(1.78,1.78,1.78),A=new ct({colorWrite:!1,depthWrite:!1});this.disposableGeometries.push(L),this.disposableMaterials.push(A);const P=new Ae(L,A);this.cubeGroup.add(P),this.occluders.push(P),this.coreGroup=new Bt,this.coreHaloTexture=this.createCoreHaloTexture(),this.corePlasmaTexture=this.createCorePlasmaTexture(t);const b=new vs(.145,0),M=new ln({color:i.clone().lerp(je,.65),emissive:i.clone(),emissiveIntensity:1.9,roughness:.06,metalness:.1,clearcoat:1,flatShading:!0,transparent:!0,opacity:.96}),I=new ur(.285,32,32),H=new ln({color:a.clone(),map:this.corePlasmaTexture,emissive:i.clone(),emissiveMap:this.corePlasmaTexture,emissiveIntensity:1.38,roughness:.08,metalness:.14,clearcoat:1,clearcoatRoughness:.04,sheen:.9,sheenColor:r.clone().lerp(je,.45),sheenRoughness:.18,transparent:!0,opacity:.88}),B=new vs(.34,1),X=new ln({color:r.clone().lerp(je,.35),emissive:i.clone(),emissiveIntensity:.42,roughness:.05,metalness:.08,clearcoat:1,flatShading:!0,transparent:!0,opacity:.22,blending:ht,depthWrite:!1}),U=new Gn({map:this.coreHaloTexture,color:i.clone().lerp(je,.25),transparent:!0,opacity:.34,blending:ht,depthWrite:!1}),$=new Gn({map:this.coreHaloTexture,color:r.clone(),transparent:!0,opacity:.32,blending:ht,depthWrite:!1}),z=new ct({color:i.clone().lerp(je,.2),transparent:!0,opacity:.62,blending:ht,depthWrite:!1}),N=new li(.42,.009,10,48),Z=new li(.47,.01,12,48),te=new li(.52,.011,12,52),le=new li(.57,.012,12,52);this.disposableGeometries.push(b,I,B,N,Z,te,le),this.disposableMaterials.push(M,H,X,U,$,z);const Ee=new Ae(b,M),Pe=new Ae(I,H),Y=new Ae(B,X),ee=new jn(U);ee.scale.set(.9,.9,1);const ge=new jn($);ge.scale.set(1.8,1.8,1);const ne=new Ae(N,z);ne.rotation.set(.35,.25,.15);const Se=new Ae(Z,z);Se.rotation.set(-.7,.85,-.35);const Ue=new Ae(te,z);Ue.rotation.set(1.12,-.45,.65);const Ce=new Ae(le,z);Ce.rotation.set(.18,-1.05,-.82);const Ke=new Ha(i.clone(),2.2,5.8);this.coreGroup.add(Ee,Pe,Y,ee,ge,ne,Se,Ue,Ce,Ke),this.cubeGroup.add(this.coreGroup),this.coreDiamondMesh=Ee,this.coreDiamondMat=M,this.coreHotSphere=Pe,this.coreHotMat=H,this.corePlasmaShell=Y,this.corePlasmaMat=X,this.coreInnerHaloSprite=ee,this.coreInnerHaloMat=U,this.coreOuterHaloSprite=ge,this.coreOuterHaloMat=$,this.coreRings=[ne,Se,Ue,Ce],this.coreRingMat=z,this.coreLight=Ke}buildFaceBorders(e){const t=zn+.05,n=.016,i=.012,r=new _t(t,n,i),a=new _t(n,t,i);this.disposableGeometries.push(r,a);for(const o of ir){const l=Vn[o],c=new Ga({color:e.facePalette[o],emissive:e.facePalette[o],emissiveIntensity:0,transparent:!0,opacity:0,roughness:.16});this.disposableMaterials.push(c);const h=new Bt,u=new rt().makeBasis(new D(...l.right),new D(...l.up),new D(...l.normal));h.quaternion.setFromRotationMatrix(u);const p=this.appearance==="luminous"?.99:Oi+.002;h.position.set(l.normal[0]*p,l.normal[1]*p,l.normal[2]*p);const d=t/2,g=new Ae(r,c);g.position.y=d;const v=new Ae(r,c);v.position.y=-d;const m=new Ae(a,c);m.position.x=-d;const f=new Ae(a,c);f.position.x=d,h.add(g,v,m,f),this.cubeGroup.add(h),this.faceBorders.set(o,{group:h,mat:c,pulseTime:-1,completed:!1})}}refreshCoreTarget(){const e=this.attachedDefs.size;this.coreWakeTarget=1-e/this.totalPlates}refreshEnergyLockStates(){var t,n;const e=new Set;for(const i of this.attachedDefs.values())((t=i.energyLink)==null?void 0:t.role)==="key"&&e.add(i.energyLink.pairId);for(const i of this.plates.values()){if(!i.lockOverlayMat||!i.lockOverlayMesh)continue;if(i.state==="removed"){i.lockOverlayMesh.visible=!1;continue}const r=(n=i.def.energyLink)==null?void 0:n.pairId;r!==void 0&&e.has(r)?(i.energyUnlockTime=-1,i.lockOverlayMesh.visible=!0,i.lockOverlayMesh.scale.setScalar(1),i.lockOverlayMat.opacity=.96):i.energyUnlockTime<0&&(i.lockOverlayMesh.visible=!1,i.lockOverlayMat.opacity=0)}}spawnCoreBurst(){if(this.burstSpawned)return;this.burstSpawned=!0;const e=this.theme?this.theme.corePrimary:"#52F6FF",t=this.theme?this.theme.coreSecondary:"#9D7BFF",n=new Gn({map:this.coreHaloTexture,color:e,transparent:!0,opacity:.84,blending:ht,depthWrite:!1});this.disposableMaterials.push(n);const i=new jn(n);i.scale.setScalar(.95),this.burstGroup.add(i),this.plasmaWaveSprite=i,this.plasmaWaveMat=n,this.plasmaWaveLife=0;const r=new li(.36,.018,12,64),a=new ct({color:new ae(e).lerp(je,.55),transparent:!0,opacity:.92,blending:ht,depthWrite:!1});this.disposableGeometries.push(r),this.disposableMaterials.push(a);const o=new Ae(r,a);o.rotation.set(.45,-.35,.18),this.burstGroup.add(o),this.burstShockRing=o,this.burstShockMat=a,this.burstShockLife=0;const l=[e,"#FFFFFF",t,e];for(let c=0;c<28;c++){const h=l[c%l.length],u=new Gn({map:this.coreHaloTexture,color:h,transparent:!0,opacity:.92,blending:ht,depthWrite:!1});this.disposableMaterials.push(u);const p=new jn(u),d=new D(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize(),g=new D(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize(),v=.14+Math.random()*.16;p.scale.set(v,v,1),p.position.copy(d).multiplyScalar(.18+Math.random()*.22),this.burstGroup.add(p),this.plasmaMotes.push({sprite:p,mat:u,vel:d.multiplyScalar(1.4+Math.random()*1.5),swirlAxis:g,baseScale:v,life:0,maxLife:.72+Math.random()*.3})}}setComboLevel(e){this.overdriveTarget=Math.min(1,Math.max(0,(e-2)/5))}spawnDirectionalSparks(e,t,n,i){if(!this.sparkleDotTexture&&typeof document<"u"&&(this.sparkleDotTexture=this.createSparkleDotTexture()),!this.sparkleDotTexture)return;for(;this.ejectSparks.length>=48;){const a=this.ejectSparks.shift();this.cubeGroup.remove(a.sprite)}const r=new ae(n);for(let a=0;a<t;a++){const o=new Gn({map:this.sparkleDotTexture,color:a%3===0?je.clone():r.clone().multiplyScalar(1.2),toneMapped:!1,transparent:!0,opacity:.95,blending:ht,depthWrite:!1});this.disposableMaterials.push(o);const l=new jn(o),c=(a/Math.max(1,t)-.5)*1.4,h=(a*7%5-2)*.25,u=e.basePos.clone().addScaledVector(e.normalVec,e.baseZOffset+.08).addScaledVector(e.rightVec,c*.14).addScaledVector(e.upVec,h*.14);l.position.copy(u);const p=.075+a%3*.028;l.scale.set(p,p,1),this.cubeGroup.add(l);const d=e.dirVec.clone().multiplyScalar((2.1+a%4*.45)*i).addScaledVector(e.normalVec,(.9+a%2*.4)*i).addScaledVector(e.rightVec,c*.95).addScaledVector(e.upVec,h*.85);this.ejectSparks.push({sprite:l,mat:o,vel:d,baseScale:p,life:0,maxLife:.34+a%3*.07})}}animateArmorCrack(e){const t=this.plates.get(e);t&&(t.armorCrackTime=0,t.unlockTime=0,this.spawnDirectionalSparks(t,10,"#7CE8FF",.88))}animateArmorRestore(e){const t=this.plates.get(e);!t||!t.armorOverlayMesh||!t.armorOverlayMat||(t.armorCrackTime=-1,t.armorOverlayMesh.visible=!0,t.armorOverlayMesh.scale.setScalar(1),t.armorOverlayMat.opacity=.96)}animatePush(e){var r;const t=this.plates.get(e);if(!t)return;this.attachedDefs.delete(e),t.state="removed",t.revealTime=-1,t.undoTime=-1,t.blockedTime=-1,t.highlightTime=-1,t.armorCrackTime=-1,t.ejectTime=0,t.tileMat.transparent||(t.tileMat.transparent=!0,t.tileMat.needsUpdate=!0);const n=4.5+t.cellStep*1.35+this.overdriveCurrent*.85;t.ejectVel.copy(t.dirVec).multiplyScalar(n).addScaledVector(t.normalVec,.72),t.ejectSpinAxis.copy(t.normalVec).cross(t.dirVec).normalize();const i=t.def.twinPairId?wl[t.def.twinPairId]:((r=this.theme)==null?void 0:r.corePrimary)??"#2EEBFF";this.spawnDirectionalSparks(t,7+Math.round(this.overdriveCurrent*5),i,1+this.overdriveCurrent*.25),this.refreshCoreTarget(),this.refreshEnergyLockStates()}animateUndo(e,t=1){const n=this.plates.get(e);if(!n)return;const i=this.appearance==="luminous";this.attachedDefs.set(e,n.def),n.state="attached",n.ejectTime=-1,n.revealTime=-1,n.undoTime=0,n.energyUnlockTime=-1,n.armorCrackTime=-1,n.group.visible=!0,n.group.scale.setScalar(1),n.tileMat.transparent=!i,n.tileMat.opacity=i?1:.92,n.tileMat.needsUpdate=!0,n.outerGlassMat.opacity=i?0:.14,n.rimMat.opacity=i?.06:.62,n.arrowMat.opacity=i?1:.98,n.trailMat.opacity=0,n.circuitMat&&(n.circuitMat.opacity=i?.62:.45),n.keyBadgeMat&&(n.keyBadgeMat.opacity=.98),n.twinOverlayMat&&(n.twinOverlayMat.opacity=.94),n.armorOverlayMesh&&n.armorOverlayMat&&(n.armorOverlayMesh.visible=t>1,n.armorOverlayMesh.scale.setScalar(1),n.armorOverlayMat.opacity=t>1?.96:0),n.bumperMat&&(n.bumperMat.opacity=1),this.refreshCoreTarget(),this.refreshEnergyLockStates()}spawnEdgeImpact(e){this.edgeImpactMesh&&(this.cubeGroup.remove(this.edgeImpactMesh),this.edgeImpactMesh=null,this.edgeImpactMat=null);const t=e.normalVec.clone().cross(e.dirVec).normalize(),n=new rt().makeBasis(e.dirVec,t,e.normalVec),i=new cn(.048,e.cellStep*.88,.048,2,.015),r=new ct({color:"#FF4D94",transparent:!0,opacity:.95,blending:ht,depthWrite:!1});this.disposableGeometries.push(i),this.disposableMaterials.push(r);const a=new Ae(i,r);a.quaternion.setFromRotationMatrix(n),a.position.copy(e.basePos).addScaledVector(e.dirVec,e.cellStep*.5+.014).addScaledVector(e.normalVec,e.baseZOffset+e.cellStep*.04),this.cubeGroup.add(a),this.edgeImpactMesh=a,this.edgeImpactMat=r,this.edgeImpactTime=0}animateBlocked(e,t,n,i){const r=this.plates.get(e);r&&(r.blockedTime=0,n&&this.spawnEdgeImpact(r));const a=this.plates.get(t);a&&(a.highlightTime=0)}getTileCameraHint(e){const t=this.plates.get(e);if(!t)return{facingCamera:!0,side:"droite"};const n=t.normalVec.clone().applyQuaternion(this.cubeGroup.quaternion).normalize(),i=n.z>=.25;if(Math.abs(n.x)<.18&&Math.abs(n.y)<.18&&n.z<0)return{facingCamera:i,side:"arriere"};const r=Math.abs(n.x)>=Math.abs(n.y)?n.x>=0?"droite":"gauche":n.y>=0?"haut":"bas";return{facingCamera:i,side:r}}startMorphTransition(e){this.morphPhase="out",this.morphTime=0,this.onMorphMidpoint=e}startRevealScale(){this.morphPhase="in",this.morphTime=0,this.cubeGroup.scale.setScalar(.86)}animateUnlock(e){for(const t of e){const n=this.plates.get(t);n&&(n.unlockTime=0)}}animateEnergyUnlock(e){for(const t of e){const n=this.plates.get(t);n&&n.lockOverlayMesh&&n.lockOverlayMat&&(n.energyUnlockTime=0,n.lockOverlayMesh.visible=!0,n.lockOverlayMat.opacity=1)}}animateFaceComplete(e){const t=this.faceBorders.get(e);t&&(t.completed=!0,t.pulseTime=0)}setIdleHintTile(e){this.idleHintTileId=e}animateVictory(){this.victoryTime=0,this.burstSpawned=!1,this.idleHintTileId=null,this.coreWakeTarget=1}getRaycastTargets(){const e=[];for(const t of this.plates.values())t.state==="attached"&&e.push({mesh:t.tileMesh,tileId:t.id,localNormal:t.localNormal});return e}getRaycastOccluders(){return this.occluders}update(e){const t=Math.min(.05,e);if(this.idleTime+=t,this.morphPhase==="out"){this.morphTime+=t;const a=Math.min(1,this.morphTime/this.morphOutDuration);if(this.cubeGroup.scale.setScalar(Ge.lerp(1,.86,Tt(a))),this.cubeGroup.rotateY(t*4.4),a>=1){this.morphPhase="none";const o=this.onMorphMidpoint;this.onMorphMidpoint=null,o==null||o()}}else if(this.morphPhase==="in"){this.morphTime+=t;const a=Math.min(1,this.morphTime/this.morphInDuration);this.cubeGroup.scale.setScalar(Ge.lerp(.86,1,Ks(a))),a>=1&&(this.cubeGroup.scale.setScalar(1),this.morphPhase="none")}this.coreWakeCurrent=Ge.lerp(this.coreWakeCurrent,this.coreWakeTarget,1-Math.exp(-6.5*t)),this.overdriveCurrent=Ge.lerp(this.overdriveCurrent,this.overdriveTarget,1-Math.exp(-5*t));const n=this.victoryTime>=0,i=n&&this.victoryTime<ti,r=n?Math.max(0,this.victoryTime-ti):0;if(this.corePlasmaTexture){const a=i?4.5:n?1.8:1+this.overdriveCurrent*.9;this.corePlasmaTexture.offset.x=(this.corePlasmaTexture.offset.x+t*.08*a)%1,this.corePlasmaTexture.offset.y=(this.corePlasmaTexture.offset.y+t*.035*a)%1}if(this.tesseractPlasmaTexture){const a=i?4.5:n?1.8:.85+this.overdriveCurrent*1.15;this.tesseractPlasmaTexture.offset.x=(this.tesseractPlasmaTexture.offset.x+t*.055*a)%1,this.tesseractPlasmaTexture.offset.y=(this.tesseractPlasmaTexture.offset.y+t*.032*a)%1}if(this.tesseractCoreGroup){const a=i?4.8:n?2.2:1+this.overdriveCurrent*1.35;this.tesseractCoreGroup.rotation.y+=t*.35*a,this.tesseractCoreGroup.rotation.x+=t*.18*a}if(this.tesseractStardust){const a=i?3.5:n?2:1+this.overdriveCurrent*1.4;this.tesseractStardust.rotation.y+=t*.14*a}if(this.luminousCubeMat&&this.luminousCubeMesh&&this.luminousEdgeMat){let a=1,o=.92,l=1.05;if(i){const c=this.victoryTime/ti;a=Ge.lerp(1,.94,ni(c)),o=Ge.lerp(.95,1.18,c),l=Ge.lerp(1.08,1.35,c),this.luminousCubeMat.emissiveIntensity=Ge.lerp(.82,1.5,c),this.luminousEdgeMat.opacity=.96,this.tesseractSolidCoreMat&&(this.tesseractSolidCoreMat.emissiveIntensity=Ge.lerp(1.2,2.1,c),this.tesseractSolidCoreMat.opacity=Ge.lerp(.9,1,c)),this.tesseractFlareMat&&(this.tesseractFlareMat.opacity=1),this.tesseractOuterHaloMat&&(this.tesseractOuterHaloMat.opacity=Ge.lerp(.32,.52,c)),this.tesseractInnerMat&&(this.tesseractInnerMat.opacity=Ge.lerp(.42,.72,c)),this.tesseractStardustMat&&(this.tesseractStardustMat.opacity=1),this.coreLight&&(this.coreLight.intensity=Ge.lerp(2.8,5.2,c))}else if(n){const c=Math.min(1,r/.88),h=c<.25?Ks(c/.25):1;a=c<.25?Ge.lerp(.94,1.06,h):Ge.lerp(1.06,1,Tt((c-.25)/.75)),o=Ge.lerp(1.18,.94,Tt(c)),l=Ge.lerp(1.35,1.08,Tt(c)),this.luminousCubeMat.emissiveIntensity=Ge.lerp(1.5,.74,Tt(c)),this.luminousEdgeMat.opacity=Ge.lerp(.96,.82,Tt(c)),this.tesseractSolidCoreMat&&(this.tesseractSolidCoreMat.emissiveIntensity=Ge.lerp(2.1,1.1,Tt(c)),this.tesseractSolidCoreMat.opacity=Ge.lerp(1,.88,Tt(c))),this.tesseractFlareMat&&(this.tesseractFlareMat.opacity=Ge.lerp(1,.82,Tt(c))),this.tesseractOuterHaloMat&&(this.tesseractOuterHaloMat.opacity=Ge.lerp(.52,.26,Tt(c))),this.tesseractInnerMat&&(this.tesseractInnerMat.opacity=Ge.lerp(.72,.36,Tt(c))),this.coreLight&&(this.coreLight.intensity=Math.max(1.8,5.2*(1-c*.65)))}else{const c=Math.sin(this.idleTime*2.8)*.04,h=this.coreWakeCurrent,u=this.overdriveCurrent;o=.74+h*.38+u*.12+c*.35,l=.9+h*.32+u*.12+c*.35,this.tesseractSolidCoreMat&&(this.tesseractSolidCoreMat.emissiveIntensity=.55+h*.95+u*.3+c,this.tesseractSolidCoreMat.opacity=.78+h*.2),this.luminousCubeMat.emissiveIntensity=.44+h*.72+u*.24+c,this.luminousCubeMat.opacity=.46+h*.22,this.luminousEdgeMat.opacity=Math.min(.96,.7+h*.26+u*.08),this.tesseractFlareMat&&(this.tesseractFlareMat.opacity=Math.min(.98,.56+h*.42+u*.08)),this.tesseractOuterHaloMat&&(this.tesseractOuterHaloMat.opacity=Math.min(.46,.12+h*.26+u*.1)),this.tesseractInnerMat&&(this.tesseractInnerMat.opacity=Math.min(.82,.16+h*.34+u*.15)),this.tesseractStardustMat&&(this.tesseractStardustMat.opacity=Math.min(1,.52+h*.46+u*.12)),this.coreLight&&(this.coreLight.intensity=1.15+h*2.4+u*1)}this.luminousCubeMesh.scale.setScalar(a),this.tesseractSolidCoreMesh&&this.tesseractSolidCoreMesh.scale.setScalar(a),this.tesseractFlareSprite&&this.tesseractFlareSprite.scale.set(o,o,1),this.tesseractOuterHaloSprite&&this.tesseractOuterHaloSprite.scale.set(l,l,1),this.tesseractInnerCube&&this.tesseractInnerCube.scale.setScalar(a)}if(this.coreHotMat&&this.coreDiamondMat&&this.corePlasmaMat&&this.coreInnerHaloMat&&this.coreOuterHaloMat&&this.coreRingMat){let a=.78+this.coreWakeCurrent*1.65,o=.94+this.coreWakeCurrent*.1,l=1,c=.56+this.coreWakeCurrent*.22,h=.9+this.coreWakeCurrent*.22,u=1.8+this.coreWakeCurrent*.42,p=1.8+this.coreWakeCurrent*2.2;const d=[1,1,1,1];if(i){const v=this.victoryTime/ti;a=2.8+v*11.2,o=Ge.lerp(1,.84,ni(v));const m=Ge.lerp(1,.88,ni(v));d.fill(m),c=.9,h=.92*(1-.16*v),u=2.1+v*.35,p=3.8+v*2.8,this.coreHotMat.emissiveIntensity=Ge.lerp(1.45,2.75,v),this.coreDiamondMat.emissiveIntensity=Ge.lerp(2,3.2,v),this.corePlasmaMat.opacity=.24+v*.22}else if(n){const v=Math.min(1,r/.85),m=Tt(v);a=12.5*Math.exp(-2.8*r),c=Math.max(.05,.92*(1-v*.94)),o=Ge.lerp(.84,1.24,m),l=Ge.lerp(1,2.65,m);for(let y=0;y<4;y++){const T=Math.min(1,Math.max(0,(r-y*.035)/.78));d[y]=Ge.lerp(.88,2.75+y*.28,Tt(T))}const f=Math.max(.22,1-r/1);h=1.12+m*.58,u=2.3+m*1.15,this.coreInnerHaloMat.opacity=.52*f,this.coreOuterHaloMat.opacity=.48*f,this.coreHotMat.opacity=Math.max(.58,.92-v*.34),this.coreHotMat.emissiveIntensity=1.65+(1-v)*1.1,this.coreDiamondMat.emissiveIntensity=2.1+(1-v)*1,this.corePlasmaMat.opacity=Math.max(0,.44*(1-Tt(Math.min(1,r/.55)))),p=Math.max(1.6,6.4*(1-v*.72))}else{const v=1+Math.sin(this.idleTime*3.1)*.025;o*=v,this.coreInnerHaloMat.opacity=.3+this.coreWakeCurrent*.14,this.coreOuterHaloMat.opacity=.28+this.coreWakeCurrent*.16,this.coreHotMat.opacity=.88,this.coreHotMat.emissiveIntensity=1.38+this.coreWakeCurrent*.55,this.coreDiamondMat.emissiveIntensity=1.9+this.coreWakeCurrent*.75,this.corePlasmaMat.opacity=.22+this.coreWakeCurrent*.12}this.coreRings[0]&&(this.coreRings[0].rotation.y+=t*a,this.coreRings[0].rotation.x+=t*a*.42,this.coreRings[0].scale.setScalar(d[0])),this.coreRings[1]&&(this.coreRings[1].rotation.z-=t*a*1.15,this.coreRings[1].rotation.x+=t*a*.52,this.coreRings[1].scale.setScalar(d[1])),this.coreRings[2]&&(this.coreRings[2].rotation.x-=t*a*.92,this.coreRings[2].rotation.y-=t*a*.64,this.coreRings[2].scale.setScalar(d[2])),this.coreRings[3]&&(this.coreRings[3].rotation.z+=t*a*.78,this.coreRings[3].rotation.y-=t*a*.96,this.coreRings[3].scale.setScalar(d[3])),this.coreGroup.scale.setScalar(o);const g=i?3.8:1;this.coreDiamondMesh&&(this.coreDiamondMesh.rotation.y+=t*.9*g,this.coreDiamondMesh.rotation.x+=t*.5*g),this.coreHotSphere&&(this.coreHotSphere.rotation.y-=t*.42*g,this.coreHotSphere.rotation.z+=t*.18*g),this.corePlasmaShell&&(this.corePlasmaShell.rotation.y+=t*.34*g,this.corePlasmaShell.rotation.x-=t*.24*g,this.corePlasmaShell.scale.setScalar(l)),this.coreInnerHaloSprite&&this.coreInnerHaloSprite.scale.set(h,h,1),this.coreOuterHaloSprite&&this.coreOuterHaloSprite.scale.set(u,u,1),this.coreRingMat.opacity=c,this.coreLight&&(this.coreLight.intensity=p)}for(const a of this.plates.values()){if(!a.group.visible)continue;if(a.ejectTime>=0){a.ejectTime+=t;const B=Math.min(1,a.ejectTime/a.ejectDuration),X=ni(B)*.95+B*.65;a.group.position.copy(a.basePos).addScaledVector(a.ejectVel,X*.36),a.group.rotateOnWorldAxis(a.ejectSpinAxis,t*4.2);const U=Math.max(0,1-Math.pow(B,1.35));a.group.scale.setScalar(Math.max(.05,1-B*.35)),a.tileMat.opacity=(this.appearance==="luminous"?1:.92)*U,a.outerGlassMat.opacity=this.appearance==="luminous"?0:.14*U,a.rimMat.opacity=.75*U,a.arrowMat.opacity=U,a.trailMat.opacity=Math.sin(Math.min(1,B*1.4)*Math.PI)*(.82+this.overdriveCurrent*.18)*(1-B*.6),a.circuitMat&&(a.circuitMat.opacity=.75*U),a.keyBadgeMat&&(a.keyBadgeMat.opacity=U),a.lockOverlayMat&&(a.lockOverlayMat.opacity=0),a.armorOverlayMat&&(a.armorOverlayMat.opacity=0),a.twinOverlayMat&&(a.twinOverlayMat.opacity=U),a.bumperMat&&(a.bumperMat.opacity=U),B>=1&&(a.ejectTime=-1,a.trailMat.opacity=0,a.group.visible=!1);continue}if(a.revealTime>=0){if(a.revealDelay>0){a.revealDelay=Math.max(0,a.revealDelay-t),a.group.scale.setScalar(.01);continue}a.revealTime+=t;const B=Math.min(1,a.revealTime/a.revealDuration);a.group.scale.setScalar(Math.max(.01,Ks(B))),B>=1&&(a.group.scale.setScalar(1),a.revealTime=-1)}let o=0;if(a.undoTime>=0){a.undoTime+=t;const B=Math.min(1,a.undoTime/a.undoDuration);o=1-Ks(B),B>=1&&(a.undoTime=-1,o=0)}let l=0,c=0;if(a.blockedTime>=0){a.blockedTime+=t;const B=.25;if(a.blockedTime>=B)a.blockedTime=-1;else{const X=a.blockedTime/B,U=X<.35?Math.sin(X/.35*(Math.PI/2)):Math.cos((X-.35)/.65*(Math.PI/2));l=Math.max(0,U)*a.cellStep*.24,c=Math.sin(X*Math.PI)}}let h=0,u=0,p=0;if(a.highlightTime>=0){a.highlightTime+=t;const B=.62;if(a.highlightTime>=B)a.highlightTime=-1;else{const X=a.highlightTime/B,U=Math.pow(Math.abs(Math.sin(X*Math.PI*2)),.8)*(1-X*.25);u=U*.72,p=U*.65,h=U*.08}}let d=0,g=0;if(a.unlockTime>=0){a.unlockTime+=t;const B=.34;if(a.unlockTime>=B)a.unlockTime=-1;else{const X=a.unlockTime/B,U=Math.sin(X*Math.PI);g=U*.65,d=U*.04}}const v=this.idleHintTileId===a.id,m=v?.5+.5*Math.sin(this.idleTime*5.2):0,f=v?a.cellStep*.095*m:0,y=v?.038*m:0,T=l+f+o*a.cellStep*.7,S=h+d+y+o*.14;if(a.group.position.copy(a.basePos).addScaledVector(a.dirVec,T).addScaledVector(a.normalVec,S),a.energyUnlockTime>=0&&a.lockOverlayMesh&&a.lockOverlayMat){a.energyUnlockTime+=t;const B=.42;if(a.energyUnlockTime>=B)a.energyUnlockTime=-1,a.lockOverlayMat.opacity=0,a.lockOverlayMesh.scale.setScalar(1),a.lockOverlayMesh.visible=!1;else{const X=a.energyUnlockTime/B;a.lockOverlayMesh.scale.setScalar(Ge.lerp(1,1.24,Tt(X))),a.lockOverlayMat.opacity=Math.max(0,1-ni(X))}}if(a.armorCrackTime>=0&&a.armorOverlayMesh&&a.armorOverlayMat){a.armorCrackTime+=t;const B=.28;if(a.armorCrackTime>=B)a.armorCrackTime=-1,a.armorOverlayMat.opacity=0,a.armorOverlayMesh.scale.setScalar(1),a.armorOverlayMesh.visible=!1;else{const X=a.armorCrackTime/B;a.armorOverlayMesh.scale.setScalar(Ge.lerp(1,1.28,Tt(X))),a.armorOverlayMat.opacity=Math.max(0,1-ni(X))}}const R=this.appearance==="luminous",L=this.tmpNormal.copy(a.normalVec).applyQuaternion(this.cubeGroup.quaternion).z,A=R?1:Ge.smoothstep(L,-.25,.12),P=this.theme?new ae(this.theme.corePrimary):Ug,b=this.theme?new ae(this.theme.plateMetalColor):Dg,M=this.theme?new ae(this.theme.coreDeep).multiplyScalar(.35):Fg,I=R?b.clone().lerp(new ae("#0B0F17"),.42):bl.clone().lerp(a.rimBaseColor,.08);if(a.tileMat.color.copy(I),p>0?a.tileMat.color.lerp(P,p*.35):c>0?a.tileMat.color.lerp(jr,c*.42):m>0&&a.tileMat.color.lerp(Ig,m*.28),R?a.tileMat.emissive.copy(M):a.tileMat.emissive.copy(a.rimBaseColor).multiplyScalar(.28),c>0?a.tileMat.emissive.lerp(jr,c*.75):p>0?a.tileMat.emissive.lerp(P,p*.45):m>0&&a.tileMat.emissive.lerp(P,m*.65),this.theme){const B=Math.sin(this.idleTime*2.4+a.basePos.x*2)*(R?.008:.02),X=R?.02:this.theme.emissiveIntensityOut;a.tileMat.emissiveIntensity=(X+B+u+g+m*.55+c*.75)*Ge.lerp(.35,1,A)}R?(a.tileMat.opacity=1,a.outerGlassMat.opacity=0,a.arrowMat.opacity=1):(a.tileMat.opacity=Ge.lerp(.4,.92,A),a.outerGlassMat.opacity=Ge.lerp(.04,.14,A),a.arrowMat.opacity=Ge.lerp(.24,.98,A)),a.rimMat.color.copy(a.rimBaseColor),R&&a.rimMat.color.lerp(je,.35),c>0?a.rimMat.color.lerp(jr,c*.95):p>0?a.rimMat.color.lerp(je,p*.85):m>0&&a.rimMat.color.lerp(je,m*.55);const H=R?Math.min(.98,.06+p*.85+m*.78+c*.92):Math.min(1,.62+p*.38+m*.3+c*.35);a.rimMat.opacity=R?H:Ge.lerp(.2,H,A),a.bumperMat&&(a.bumperMat.emissiveIntensity=(1.75+u*2)*(R?1:Ge.lerp(.4,1,A)),a.bumperMat.opacity=R?1:Ge.lerp(.32,1,A))}if(this.edgeImpactMesh&&this.edgeImpactMat&&this.edgeImpactTime>=0){this.edgeImpactTime+=t;const a=.85;if(this.edgeImpactTime>=a)this.cubeGroup.remove(this.edgeImpactMesh),this.edgeImpactMesh=null,this.edgeImpactMat=null,this.edgeImpactTime=-1;else{const o=this.edgeImpactTime/a,l=Math.pow(Math.abs(Math.sin(o*Math.PI*3)),.7)*(1-o*.25);this.edgeImpactMat.opacity=.95*(1-o*.75)*(.45+l*.55),this.edgeImpactMesh.scale.setScalar(1+l*.14)}}for(const a of this.faceBorders.values())if(a.pulseTime>=0){a.pulseTime+=t;const o=.56;if(a.pulseTime<o){const l=a.pulseTime/o,c=Math.sin(l*Math.PI);a.mat.opacity=.24+c*.76,a.mat.emissiveIntensity=.55+c*1.9}else a.pulseTime=-1,a.mat.opacity=a.completed?.24:0,a.mat.emissiveIntensity=a.completed?.55:0}if(this.victoryTime>=0)if(this.victoryTime+=t,this.victoryTime<ti){const a=this.victoryTime/ti,o=.018*a;this.cubeGroup.position.set(Math.sin(this.victoryTime*110)*o,Math.cos(this.victoryTime*96)*o,0),this.cubeGroup.rotateY(t*(.65+a*2.4))}else{if(!this.burstSpawned){this.spawnCoreBurst();for(const h of this.faceBorders.values())h.completed=!0,h.pulseTime=0}const a=this.victoryTime-ti,o=.36;if(a<o){const u=.072*(1-a/o);this.cubeGroup.position.set(Math.sin(a*78)*u,Math.cos(a*66)*u*.85,Math.sin(a*54)*u*.55)}else this.cubeGroup.position.set(0,0,0);if(this.morphPhase==="none")if(a<.42){const u=a/.42;this.cubeGroup.scale.setScalar(1+Math.sin(u*Math.PI)*.09)}else this.cubeGroup.scale.setScalar(1);const c=.65+3.2*Math.exp(-3.4*a);this.cubeGroup.rotateY(t*c)}if(this.plasmaWaveSprite&&this.plasmaWaveMat&&this.plasmaWaveLife>=0){this.plasmaWaveLife+=t;const a=.72;if(this.plasmaWaveLife>=a)this.burstGroup.remove(this.plasmaWaveSprite),this.plasmaWaveSprite=null,this.plasmaWaveMat=null,this.plasmaWaveLife=-1;else{const o=this.plasmaWaveLife/a,l=Tt(o),c=Ge.lerp(.95,4.6,l);this.plasmaWaveSprite.scale.set(c,c,1),this.plasmaWaveMat.opacity=.84*(1-o)}}if(this.burstShockRing&&this.burstShockMat&&this.burstShockLife>=0){this.burstShockLife+=t;const a=.62;if(this.burstShockLife>=a)this.burstGroup.remove(this.burstShockRing),this.burstShockRing=null,this.burstShockMat=null,this.burstShockLife=-1;else{const o=this.burstShockLife/a,l=Tt(o);this.burstShockRing.scale.setScalar(Ge.lerp(1,5.2,l)),this.burstShockRing.rotation.z+=t*1.8,this.burstShockMat.opacity=.92*Math.pow(1-o,1.35)}}for(let a=this.plasmaMotes.length-1;a>=0;a--){const o=this.plasmaMotes[a];if(o.life+=t,o.life>=o.maxLife)this.burstGroup.remove(o.sprite),this.plasmaMotes.splice(a,1);else{const l=o.life/o.maxLife,c=o.sprite.position.clone().cross(o.swirlAxis);o.sprite.position.addScaledVector(o.vel,t),o.sprite.position.addScaledVector(c,t*1.45*(1-l)),o.vel.multiplyScalar(Math.pow(.95,t*60));const h=o.baseScale*(1-l*.55);o.sprite.scale.set(h,h,1),o.mat.opacity=.92*Math.sin((1-l)*(Math.PI/2))}}for(let a=this.ejectSparks.length-1;a>=0;a--){const o=this.ejectSparks[a];if(o.life+=t,o.life>=o.maxLife)this.cubeGroup.remove(o.sprite),this.ejectSparks.splice(a,1);else{const l=o.life/o.maxLife;o.sprite.position.addScaledVector(o.vel,t),o.vel.multiplyScalar(Math.pow(.92,t*60));const c=o.baseScale*(1-l*.65);o.sprite.scale.set(c,c,1),o.mat.opacity=.96*(1-ni(l))}}}clear(){var e,t,n,i,r,a,o,l,c,h,u,p,d;for(this.cubeGroup.position.set(0,0,0),this.cubeGroup.scale.setScalar(1);this.cubeGroup.children.length>0;)this.cubeGroup.remove(this.cubeGroup.children[0]);for(;this.burstGroup.children.length>0;)this.burstGroup.remove(this.burstGroup.children[0]);for(const g of this.disposableGeometries)g.dispose();for(const g of this.disposableMaterials)g.dispose();(e=this.chevronTexture)==null||e.dispose(),(t=this.plateRimTexture)==null||t.dispose(),(n=this.trailTexture)==null||n.dispose(),(i=this.coreHaloTexture)==null||i.dispose(),(r=this.corePlasmaTexture)==null||r.dispose(),(a=this.tesseractCrystalTexture)==null||a.dispose(),(o=this.tesseractPlasmaTexture)==null||o.dispose(),(l=this.tesseractFlareTexture)==null||l.dispose(),(c=this.sparkleDotTexture)==null||c.dispose(),(h=this.circuitOverlayTexture)==null||h.dispose(),(u=this.armorOverlayTexture)==null||u.dispose();for(const g of this.twinOverlayTextures.values())g.dispose();this.twinOverlayTextures.clear(),(p=this.metalBumpTexture)==null||p.dispose(),(d=this.metalRoughnessTexture)==null||d.dispose();for(const g of this.keyBadgeTextures.values())g.dispose();for(const g of this.lockOverlayTextures.values())g.dispose();this.keyBadgeTextures.clear(),this.lockOverlayTextures.clear(),this.chevronTexture=null,this.plateRimTexture=null,this.trailTexture=null,this.coreHaloTexture=null,this.corePlasmaTexture=null,this.tesseractCrystalTexture=null,this.tesseractPlasmaTexture=null,this.tesseractFlareTexture=null,this.sparkleDotTexture=null,this.circuitOverlayTexture=null,this.armorOverlayTexture=null,this.metalBumpTexture=null,this.metalRoughnessTexture=null,this.disposableGeometries=[],this.disposableMaterials=[],this.plates.clear(),this.attachedDefs.clear(),this.faceBorders.clear(),this.occluders=[],this.luminousCubeMesh=null,this.luminousCubeMat=null,this.luminousEdgeMat=null,this.tesseractSolidCoreMesh=null,this.tesseractSolidCoreMat=null,this.tesseractCoreGroup=null,this.tesseractInnerCube=null,this.tesseractInnerMat=null,this.tesseractStardust=null,this.tesseractStardustMat=null,this.tesseractFlareSprite=null,this.tesseractFlareMat=null,this.tesseractOuterHaloSprite=null,this.tesseractOuterHaloMat=null,this.ejectSparks=[],this.coreDiamondMesh=null,this.coreDiamondMat=null,this.coreHotSphere=null,this.coreHotMat=null,this.corePlasmaShell=null,this.corePlasmaMat=null,this.coreInnerHaloSprite=null,this.coreInnerHaloMat=null,this.coreOuterHaloSprite=null,this.coreOuterHaloMat=null,this.coreRings=[],this.coreRingMat=null,this.coreLight=null,this.plasmaWaveSprite=null,this.plasmaWaveMat=null,this.plasmaWaveLife=-1,this.burstShockRing=null,this.burstShockMat=null,this.burstShockLife=-1,this.edgeImpactMesh=null,this.edgeImpactMat=null,this.edgeImpactTime=-1,this.plasmaMotes=[],this.idleHintTileId=null}dispose(){this.clear()}}const Sc=10,Bg=300,kg=.15;function zg(s,e){return s<=Sc&&e<Bg?"tap":"drag"}function Gg(s,e){const t=Math.hypot(s[0],s[1],s[2]),n=Math.hypot(e[0],e[1],e[2]);return t===0||n===0?!1:(s[0]*e[0]+s[1]*e[1]+s[2]*e[2])/(t*n)>kg}function Hg(s,e){if(s.length===0)return null;const t=s[0],n=e.find(i=>i.mesh===t.object);return n?{target:n,hitIndex:0}:null}class Vg{constructor(e){w(this,"element");w(this,"camera");w(this,"target");w(this,"getTargets");w(this,"getOccluders");w(this,"onTileTap");w(this,"onFirstGesture");w(this,"onDragStart");w(this,"raycaster",new Ou);w(this,"ndc",new Re);w(this,"axisY",new D(0,1,0));w(this,"axisX",new D(1,0,0));w(this,"deltaQuat",new pi);w(this,"tmpWorldQuat",new pi);w(this,"tmpNormal",new D);w(this,"tmpCamDir",new D);w(this,"activePointerId",null);w(this,"startX",0);w(this,"startY",0);w(this,"lastX",0);w(this,"lastY",0);w(this,"lastMoveTime",0);w(this,"startTime",0);w(this,"maxDriftPx",0);w(this,"cumulativeMovePx",0);w(this,"isDragging",!1);w(this,"velX",0);w(this,"velY",0);w(this,"gestureUnlocked",!1);w(this,"baseSensitivity",.0068);w(this,"rotateSensitivity",.0068);w(this,"handlePointerDown",e=>{var t,n,i;if(!(e.pointerType==="mouse"&&e.button!==0)&&(this.gestureUnlocked||(this.gestureUnlocked=!0,(t=this.onFirstGesture)==null||t.call(this)),this.activePointerId===null)){this.activePointerId=e.pointerId;try{(i=(n=this.element).setPointerCapture)==null||i.call(n,e.pointerId)}catch{}this.startX=e.clientX,this.startY=e.clientY,this.lastX=e.clientX,this.lastY=e.clientY,this.startTime=performance.now(),this.lastMoveTime=this.startTime,this.maxDriftPx=0,this.cumulativeMovePx=0,this.isDragging=!1,this.velX=0,this.velY=0}});w(this,"handlePointerMove",e=>{var l;if(this.activePointerId!==e.pointerId)return;if(e.pointerType==="mouse"&&e.buttons===0){this.resetPointerState(e.pointerId);return}const t=performance.now(),n=Math.max(.004,Math.min(.05,(t-this.lastMoveTime)/1e3));this.lastMoveTime=t;const i=e.clientX-this.lastX,r=e.clientY-this.lastY;this.lastX=e.clientX,this.lastY=e.clientY;const a=Math.hypot(i,r);this.cumulativeMovePx+=a;const o=Math.hypot(e.clientX-this.startX,e.clientY-this.startY);if(this.maxDriftPx=Math.max(this.maxDriftPx,o,this.cumulativeMovePx),!this.isDragging&&this.maxDriftPx>Sc&&(this.isDragging=!0,(l=this.onDragStart)==null||l.call(this)),this.isDragging&&a>0){this.applyScreenRotation(i,r);const c=Math.max(-14,Math.min(14,i*this.rotateSensitivity/n)),h=Math.max(-14,Math.min(14,r*this.rotateSensitivity/n));this.velX=this.velX*.45+c*.55,this.velY=this.velY*.45+h*.55}});w(this,"handlePointerUp",e=>{if(this.activePointerId!==e.pointerId)return;const t=performance.now(),n=t-this.startTime,i=t-this.lastMoveTime,r=zg(this.maxDriftPx,n);this.resetPointerState(e.pointerId),r==="tap"?(this.velX=0,this.velY=0,this.tryRaycastTap(e.clientX,e.clientY)):i>65&&(this.velX=0,this.velY=0)});w(this,"handlePointerCancel",e=>{this.activePointerId===e.pointerId&&this.resetPointerState(e.pointerId)});w(this,"handleWindowBlur",()=>{this.resetPointerState(this.activePointerId??void 0)});this.element=e.element,this.camera=e.camera,this.target=e.target,this.getTargets=e.getTargets,this.getOccluders=e.getOccluders,this.onTileTap=e.onTileTap,this.onFirstGesture=e.onFirstGesture,this.onDragStart=e.onDragStart,this.element.addEventListener("pointerdown",this.handlePointerDown),window.addEventListener("pointermove",this.handlePointerMove),window.addEventListener("pointerup",this.handlePointerUp),window.addEventListener("pointercancel",this.handlePointerCancel),window.addEventListener("blur",this.handleWindowBlur)}setSensitivityMultiplier(e){const t=Math.max(.5,Math.min(2,e));this.rotateSensitivity=this.baseSensitivity*t}resetPointerState(e){var t,n;if(e!==void 0)try{(n=(t=this.element).releasePointerCapture)==null||n.call(t,e)}catch{}this.activePointerId=null,this.isDragging=!1}applyScreenRotation(e,t){const n=e*this.rotateSensitivity,i=t*this.rotateSensitivity;Math.abs(n)>1e-6&&(this.deltaQuat.setFromAxisAngle(this.axisY,n),this.target.quaternion.premultiply(this.deltaQuat)),Math.abs(i)>1e-6&&(this.deltaQuat.setFromAxisAngle(this.axisX,i),this.target.quaternion.premultiply(this.deltaQuat)),this.target.quaternion.normalize()}tryRaycastTap(e,t){var p;const n=this.element.getBoundingClientRect();if(n.width===0||n.height===0)return;this.ndc.x=(e-n.left)/n.width*2-1,this.ndc.y=-((t-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.ndc,this.camera);const i=this.getTargets();if(i.length===0)return;const r=i.map(d=>d.mesh),a=((p=this.getOccluders)==null?void 0:p.call(this))??[];for(const d of a)r.push(d);const o=this.raycaster.intersectObjects(r,!1),l=Hg(o,i);if(!l)return;const c=o[l.hitIndex],h=l.target;this.target.getWorldQuaternion(this.tmpWorldQuat),this.tmpNormal.set(h.localNormal[0],h.localNormal[1],h.localNormal[2]).applyQuaternion(this.tmpWorldQuat).normalize(),this.tmpCamDir.copy(this.camera.position).sub(c.point).normalize(),Gg([this.tmpNormal.x,this.tmpNormal.y,this.tmpNormal.z],[this.tmpCamDir.x,this.tmpCamDir.y,this.tmpCamDir.z])&&this.onTileTap(h.tileId)}update(e){if(this.activePointerId!==null)return;if(Math.abs(this.velX)<.01&&Math.abs(this.velY)<.01){this.velX=0,this.velY=0;return}const t=Math.min(.05,e);Math.abs(this.velX)>1e-4&&(this.deltaQuat.setFromAxisAngle(this.axisY,this.velX*t),this.target.quaternion.premultiply(this.deltaQuat)),Math.abs(this.velY)>1e-4&&(this.deltaQuat.setFromAxisAngle(this.axisX,this.velY*t),this.target.quaternion.premultiply(this.deltaQuat)),this.target.quaternion.normalize();const n=Math.exp(-10.5*t);this.velX*=n,this.velY*=n}dispose(){this.element.removeEventListener("pointerdown",this.handlePointerDown),window.removeEventListener("pointermove",this.handlePointerMove),window.removeEventListener("pointerup",this.handlePointerUp),window.removeEventListener("pointercancel",this.handlePointerCancel),window.removeEventListener("blur",this.handleWindowBlur)}}class Wg{constructor(e,t="luminous"){w(this,"scene",new Go);w(this,"camera",new Yt(36,1,.1,50));w(this,"renderer");w(this,"cubeMesh",new Og);w(this,"envRT");w(this,"rimLight");w(this,"fillLight");w(this,"backdropTex",null);w(this,"composer",null);w(this,"bloomPass",null);w(this,"renderTarget",null);w(this,"input",null);w(this,"container",null);w(this,"theme");w(this,"appearance");w(this,"currentLevel",null);w(this,"onTileTapCb",()=>{});w(this,"onFirstGestureCb");w(this,"rafId",0);w(this,"lastTime",0);w(this,"elapsedSec",0);w(this,"baseCameraDist",6.6);w(this,"rotationSensitivityMult",1);w(this,"shakeTime",-1);w(this,"shakeDelay",0);w(this,"handleResize",()=>{var u,p,d;if(!this.container)return;const e=Math.max(1,this.container.clientWidth),t=Math.max(1,this.container.clientHeight),n=e/t;this.camera.aspect=n,this.camera.updateProjectionMatrix();const i=Math.min(window.devicePixelRatio||1,2);this.renderer.setPixelRatio(i),this.renderer.setSize(e,t,!1),(u=this.composer)==null||u.setPixelRatio(i),(p=this.composer)==null||p.setSize(e,t),(d=this.bloomPass)==null||d.setSize(e,t);const r=Ge.degToRad(this.camera.fov),a=Math.tan(r/2),o=2.08,l=o/a,c=o/(a*Math.max(.35,n)),h=Math.max(6.4,Math.min(16.5,Math.max(l,c)));this.baseCameraDist=h,this.camera.position.set(0,0,h),this.camera.lookAt(0,0,0)});w(this,"loop",e=>{var n;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.05,(e-this.lastTime)/1e3);if(this.lastTime=e,this.elapsedSec+=t,this.cubeMesh.root.position.y=Math.sin(this.elapsedSec*1.4)*.032,this.shakeTime>=0)if(this.shakeDelay>0)this.shakeDelay=Math.max(0,this.shakeDelay-t);else{this.shakeTime+=t;const i=.38;if(this.shakeTime>=i)this.shakeTime=-1,this.camera.position.set(0,0,this.baseCameraDist);else{const a=.11*(1-this.shakeTime/i);this.camera.position.set(Math.sin(this.shakeTime*70)*a,Math.cos(this.shakeTime*56)*a*.8,this.baseCameraDist)}}(n=this.input)==null||n.update(t),this.cubeMesh.update(t),this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)});this.theme=e,this.appearance=t,this.renderer=new Sg({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.toneMapping=Za,this.renderer.toneMappingExposure=1.04,this.cubeMesh.setMaxAnisotropy(this.renderer.capabilities.getMaxAnisotropy());const n=new Wa(this.renderer),{envScene:i,disposeEnvScene:r}=this.createDarkStudioEnvScene();this.envRT=n.fromScene(i,.06),this.scene.environment=this.envRT.texture,this.scene.environmentIntensity=.44,r(),n.dispose(),this.setupStudioBackdrop(),this.setupLights(),this.scene.add(this.cubeMesh.root)}createDarkStudioEnvScene(){const e=new Go,t=[],n=[],i=new _t(14,14,14),r=new ct({color:"#060A13",side:Rt});t.push(i),n.push(r),e.add(new Ae(i,r));const a=new mn(1.15,7.5);t.push(a);const o=[{pos:[-5.8,.4,2.2],rotY:Math.PI/2.2,color:"#6FE6FF"},{pos:[5.8,.8,2.8],rotY:-Math.PI/2.2,color:"#94B4E8"},{pos:[0,-2.4,-5.8],rotY:0,color:"#4AD6FF"}];for(const l of o){const c=new ct({color:l.color,side:Qt});n.push(c);const h=new Ae(a,c);h.position.set(...l.pos),h.rotation.y=l.rotY,e.add(h)}return{envScene:e,disposeEnvScene:()=>{for(const l of t)l.dispose();for(const l of n)l.dispose()}}}setupStudioBackdrop(){var r;if(typeof document>"u")return;(r=this.backdropTex)==null||r.dispose(),this.backdropTex=null;const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d");if(!t)return;const n=t.createRadialGradient(256,256,20,256,256,360);n.addColorStop(0,"#080B14"),n.addColorStop(.58,"#050810"),n.addColorStop(1,"#03050A"),t.fillStyle=n,t.fillRect(0,0,512,512);const i=new At(e);i.colorSpace=Ct,this.backdropTex=i,this.scene.background=i}setupLights(){const e=new Iu("#B8D6F8","#080D1A",.62);this.scene.add(e);const t=new Zo("#DCEBFF",.92);t.position.set(5.6,3.2,6.8),this.scene.add(t),this.rimLight=new Zo("#38F2FF",1.35),this.rimLight.position.set(-5.5,-2.2,-4.2),this.scene.add(this.rimLight),this.fillLight=new Ha("#9E6BFF",.95,18),this.fillLight.position.set(3.2,-3.4,2.4),this.scene.add(this.fillLight),this.syncThemeLights()}syncThemeLights(){!this.rimLight||!this.fillLight||(this.rimLight.color.set(this.theme.corePrimary),this.fillLight.color.set(this.theme.coreSecondary))}setupPostProcessing(e,t){var n,i,r;(n=this.composer)==null||n.dispose(),(i=this.bloomPass)==null||i.dispose(),(r=this.renderTarget)==null||r.dispose(),this.composer=null,this.bloomPass=null,this.renderTarget=null;try{const a=this.renderer.getPixelRatio(),o=new tn(Math.max(1,Math.floor(e*a)),Math.max(1,Math.floor(t*a)),{type:_n,samples:this.renderer.capabilities.isWebGL2?4:0}),l=new Ag(this.renderer,o);l.setPixelRatio(a),l.setSize(e,t);const c=new Cg(this.scene,this.camera),h=new Ki(new Re(e,t),.22,.2,.94),u=new Lg;l.addPass(c),l.addPass(h),l.addPass(u),this.renderTarget=o,this.bloomPass=h,this.composer=l}catch{this.composer=null,this.bloomPass=null,this.renderTarget=null}}mount(e,t){this.container=e,this.onFirstGestureCb=t,this.renderer.domElement.style.display="block",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",e.appendChild(this.renderer.domElement),this.input=new Vg({element:this.renderer.domElement,camera:this.camera,target:this.cubeMesh.rotationTarget,getTargets:()=>this.cubeMesh.getRaycastTargets(),getOccluders:()=>this.cubeMesh.getRaycastOccluders(),onTileTap:r=>this.onTileTapCb(r),onFirstGesture:()=>{var r;return(r=this.onFirstGestureCb)==null?void 0:r.call(this)}}),this.input.setSensitivityMultiplier(this.rotationSensitivityMult);const n=Math.max(1,e.clientWidth),i=Math.max(1,e.clientHeight);this.setupPostProcessing(n,i),this.handleResize(),window.addEventListener("resize",this.handleResize),this.lastTime=performance.now(),this.loop(this.lastTime)}setOnTileTap(e){this.onTileTapCb=e}setIdleHintTile(e){this.cubeMesh.setIdleHintTile(e)}setComboLevel(e){const t=Math.min(1,Math.max(0,(e-2)/5));this.cubeMesh.setComboLevel(e),this.bloomPass&&(this.bloomPass.strength=.22+t*.08)}setTheme(e,t){this.theme=e,this.setupStudioBackdrop(),this.syncThemeLights(),this.currentLevel&&t&&this.cubeMesh.buildLevel(this.currentLevel,t,e,{appearance:this.appearance,preserveQuaternion:!0})}setRotationSensitivity(e){var t;this.rotationSensitivityMult=e,(t=this.input)==null||t.setSensitivityMultiplier(e)}setAppearance(e,t){this.appearance=e,this.currentLevel&&t&&this.cubeMesh.buildLevel(this.currentLevel,t,this.theme,{animateReveal:!1,appearance:e,preserveQuaternion:!0})}getTileCameraHint(e){return this.cubeMesh.getTileCameraHint(e)}loadLevel(e,t,n=!1){this.currentLevel=e,this.shakeTime=-1,this.shakeDelay=0,this.cubeMesh.buildLevel(e,t,this.theme,{animateReveal:n,appearance:this.appearance}),n&&this.cubeMesh.startRevealScale()}transitionToLevel(e,t,n){this.shakeTime=-1,this.shakeDelay=0,this.cubeMesh.startMorphTransition(()=>{this.loadLevel(e,t,!0),n==null||n()})}applyPush(e){if(e.status==="cracked"){this.cubeMesh.animateArmorCrack(e.tileId);return}if(e.status==="pushed"){if(this.cubeMesh.animatePush(e.tileId),e.linkedRemovedIds)for(const t of e.linkedRemovedIds)this.cubeMesh.animatePush(t);if(e.unlockedLockIds.length>0&&this.cubeMesh.animateEnergyUnlock(e.unlockedLockIds),e.newlyFreed.length>0&&this.cubeMesh.animateUnlock(e.newlyFreed),e.faceCompleted&&this.cubeMesh.animateFaceComplete(e.faceCompleted),e.additionalCompletedFaces)for(const t of e.additionalCompletedFaces)this.cubeMesh.animateFaceComplete(t);e.levelCompleted&&(this.shakeDelay=.36,this.shakeTime=0,this.cubeMesh.animateVictory())}else e.status==="blocked"&&this.cubeMesh.animateBlocked(e.tileId,e.blockerId,e.crossEdge,this.camera.position)}applyUndo(e){var n;if(e.restoredCrackTileId){this.cubeMesh.animateArmorRestore(e.restoredCrackTileId);return}const t=e.undoneTileIds&&e.undoneTileIds.length>0?e.undoneTileIds:e.undoneTileId?[e.undoneTileId]:[];for(const i of t){const r=((n=e.snapshot)==null?void 0:n.armorRemaining[i])??1;this.cubeMesh.animateUndo(i,r)}}dispose(){var e,t,n,i,r;cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),(e=this.input)==null||e.dispose(),this.cubeMesh.dispose(),(t=this.composer)==null||t.dispose(),(n=this.bloomPass)==null||n.dispose(),(i=this.renderTarget)==null||i.dispose(),(r=this.backdropTex)==null||r.dispose(),this.envRT.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}}const Al=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51],Xg={click:"./sfx/plate-click.mp3",whoosh:"./sfx/plate-whoosh.mp3",blocked:"./sfx/plate-blocked.mp3"};function qg(){if(typeof window>"u")return null;const s=window.AudioContext??window.webkitAudioContext;if(!s)return null;try{return new s}catch{return null}}function Yg(s){try{const e=s.getChannelData(0),t=4;for(let n=0;n<e.length;n+=t)if(Math.abs(e[n])>=.015)return Math.max(0,n/s.sampleRate-.004)}catch{}return 0}class $g{constructor(e=qg){w(this,"ctx",null);w(this,"masterGain",null);w(this,"masterDest",null);w(this,"muted",!1);w(this,"samplesStarted",!1);w(this,"samples",new Map);w(this,"factory");this.factory=e}ensureContext(){if(!this.ctx&&(this.ctx=this.factory(),this.ctx)){let e=this.ctx.destination;if(typeof this.ctx.createDynamicsCompressor=="function")try{const t=this.ctx.createDynamicsCompressor();t.threshold.value=-16,t.knee.value=20,t.ratio.value=5,t.attack.value=.004,t.release.value=.16,t.connect(this.ctx.destination),e=t}catch{e=this.ctx.destination}try{const t=this.ctx.createGain();t.gain&&typeof t.gain.value=="number"?t.gain.value=this.muted?0:1:t.gain&&typeof t.gain.setValueAtTime=="function"&&t.gain.setValueAtTime(this.muted?0:1,this.ctx.currentTime),t.connect(e),this.masterGain=t,this.masterDest=t}catch{this.masterDest=e}}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx&&!this.samplesStarted&&this.preloadSamples(this.ctx),this.ctx}preloadSamples(e){this.samplesStarted=!0,!(typeof window>"u"||typeof fetch!="function"||typeof e.decodeAudioData!="function")&&Object.entries(Xg).forEach(([t,n])=>{const i=new URL(n,window.location.href).href;fetch(i).then(r=>r.ok?r.arrayBuffer():Promise.reject(new Error("HTTP"))).then(r=>e.decodeAudioData(r)).then(r=>{this.samples.set(t,{buffer:r,onsetSec:Yg(r)})}).catch(()=>{})})}unlock(){this.ensureContext()}setMuted(e){var t;if(this.muted=e,(t=this.masterGain)!=null&&t.gain){const n=e?0:1;if(typeof this.masterGain.gain.setValueAtTime=="function"&&this.ctx&&this.masterGain.gain.setValueAtTime(n,this.ctx.currentTime),"value"in this.masterGain.gain)try{this.masterGain.gain.value=n}catch{}}}isMuted(){return this.muted}playSample(e,t){if(this.muted)return!1;const n=this.ensureContext(),i=this.samples.get(e);if(!n||!this.masterDest||!i||typeof n.createBufferSource!="function")return!1;const r=i.onsetSec+(t.offsetSec??0),a=Math.max(.02,i.buffer.duration-r),o=Math.min(a,t.durationSec??a),l=t.playbackRate??1,c=n.currentTime+(t.delaySec??0),h=n.createBufferSource();h.buffer=i.buffer,h.playbackRate&&typeof h.playbackRate.setValueAtTime=="function"&&h.playbackRate.setValueAtTime(l,c);const u=n.createGain(),p=c+o/Math.max(.25,l),d=Math.max(c+.015,p-Math.min(.06,o*.35));u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(Math.max(.001,t.gain),c+.005),u.gain.setValueAtTime(Math.max(.001,t.gain),d),u.gain.exponentialRampToValueAtTime(1e-4,p);let g=h;if(typeof n.createBiquadFilter=="function"){if(t.highpassHz){const v=n.createBiquadFilter();v.type="highpass",v.frequency.setValueAtTime(t.highpassHz,c),g.connect(v),g=v}if(t.lowpassHz){const v=n.createBiquadFilter();v.type="lowpass",v.frequency.setValueAtTime(t.lowpassHz,c),g.connect(v),g=v}}return g.connect(u),u.connect(this.masterDest),h.start(c,r,o+.02),!0}playTone(e,t,n,i,r="sine",a=0,o=.008){if(this.muted)return;const l=this.ensureContext();if(!l||!this.masterDest)return;const c=l.currentTime+a,h=l.createOscillator(),u=l.createGain();h.type=r,h.frequency.setValueAtTime(e,c),h.frequency.exponentialRampToValueAtTime(Math.max(20,t),c+n),u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(i,c+Math.max(.003,o)),u.gain.exponentialRampToValueAtTime(1e-4,c+n),h.connect(u),u.connect(this.masterDest),h.start(c),h.stop(c+n+.015)}playFilteredVoice(e){if(this.muted)return;const t=this.ensureContext();if(!t||!this.masterDest)return;if(typeof t.createBiquadFilter!="function"){this.playTone(e.freqStart,e.freqEnd,e.durationSec,e.gainPeak,e.type??"sine",e.delaySec??0,e.attackSec??.012);return}const n=t.currentTime+(e.delaySec??0),i=t.createOscillator(),r=t.createBiquadFilter(),a=t.createGain();i.type=e.type??"triangle",i.frequency.setValueAtTime(e.freqStart,n),i.frequency.exponentialRampToValueAtTime(Math.max(20,e.freqEnd),n+e.durationSec),r.type="lowpass",r.Q.value=1.2,r.frequency.setValueAtTime(e.filterFreqStart??3400,n),r.frequency.exponentialRampToValueAtTime(Math.max(120,e.filterFreqEnd??1200),n+e.durationSec),a.gain.setValueAtTime(1e-4,n),a.gain.exponentialRampToValueAtTime(e.gainPeak,n+Math.max(.004,e.attackSec??.012)),a.gain.exponentialRampToValueAtTime(1e-4,n+e.durationSec),i.connect(r),r.connect(a),a.connect(this.masterDest),i.start(n),i.stop(n+e.durationSec+.02)}playFilteredNoise(e,t,n,i,r,a=0,o=.02){if(this.muted)return;const l=this.ensureContext();if(!l||!this.masterDest||typeof l.createBuffer!="function"||typeof l.createBufferSource!="function"||typeof l.createBiquadFilter!="function")return;const c=l.sampleRate||44100,h=Math.max(128,Math.floor(c*(e+.04))),u=l.createBuffer(1,h,c),p=u.getChannelData(0);for(let f=0;f<h;f++)p[f]=Math.random()*2-1;const d=l.currentTime+a,g=l.createBufferSource();g.buffer=u;const v=l.createBiquadFilter();v.type=n,v.Q.value=n==="bandpass"?2.2:.9,v.frequency.setValueAtTime(i,d),v.frequency.exponentialRampToValueAtTime(Math.max(60,r),d+e);const m=l.createGain();m.gain.setValueAtTime(1e-4,d),m.gain.exponentialRampToValueAtTime(t,d+Math.max(.005,o)),m.gain.exponentialRampToValueAtTime(1e-4,d+e),g.connect(v),v.connect(m),m.connect(this.masterDest),g.start(d),g.stop(d+e+.02)}playClick(e=0){const t=Math.max(0,Math.min(Al.length-1,e)),n=Al[t],i=Math.min(1.36,1+t*.045),r=this.playSample("click",{gain:.25,playbackRate:i,durationSec:.11,highpassHz:180,lowpassHz:6200});this.playSample("whoosh",{gain:.13,playbackRate:1.12,delaySec:.01,durationSec:.16,highpassHz:650,lowpassHz:4200})||this.playFilteredNoise(.065,.032,"bandpass",900,2600,0,.01),r?this.playTone(n,n*1.005,.11,.048,"sine",.006,.006):(this.playFilteredVoice({freqStart:n*.72,freqEnd:n*1.06,durationSec:.072,gainPeak:.075,type:"triangle",attackSec:.005,filterFreqStart:3e3,filterFreqEnd:1500}),this.playTone(n,n*1.008,.14,.095,"sine",.008,.006))}playBlocked(){this.playSample("blocked",{gain:.28,playbackRate:.88,durationSec:.13,lowpassHz:1950,highpassHz:90})?this.playTone(155,72,.068,.08,"triangle",0,.004):(this.playTone(168,76,.075,.145,"triangle",0,.005),this.playTone(108,56,.088,.105,"sine",.028,.006))}playKeyUnlock(){this.playTone(783.99,783.99,.18,.085,"sine",0,.008),this.playTone(1174.66,1179,.28,.09,"sine",.065,.01),this.playTone(1567.98,1567.98,.22,.04,"sine",.085,.012)}playArmorCrack(){this.playSample("blocked",{gain:.22,playbackRate:1.48,durationSec:.11,highpassHz:600}),this.playTone(1380,620,.11,.095,"triangle",0,.004),this.playTone(1960,2340,.14,.055,"sine",.02,.005)}playTwinChain(){this.playTone(880,1318.51,.17,.075,"sine",.04,.008),this.playTone(1318.51,1760,.22,.065,"sine",.09,.01)}playTimeBonus(){this.playTone(1046.5,1396.91,.09,.055,"sine",.02,.005)}playMedalFanfare(e){e==="gold"?(this.playTone(1567.98,1567.98,.34,.075,"sine",.42,.014),this.playTone(2093,2093,.46,.07,"sine",.5,.016)):e==="silver"&&this.playTone(1318.51,1318.51,.3,.055,"sine",.44,.014)}playFaceComplete(){this.playTone(659.25,659.25,.28,.08,"sine",0,.012),this.playTone(987.77,987.77,.36,.08,"sine",.065,.014)}playVictory(){this.playFilteredNoise(.34,.048,"bandpass",220,1650,0,.08),this.playTone(130.81,261.63,.35,.095,"sine",0,.05),this.playTone(196,392,.34,.042,"sine",.02,.06),this.playTone(118,46,.38,.18,"sine",.36,.012),this.playSample("whoosh",{gain:.22,playbackRate:.74,delaySec:.35,durationSec:.38,lowpassHz:2600})||this.playFilteredNoise(.3,.072,"lowpass",780,180,.36,.012),this.playSample("click",{gain:.18,playbackRate:1.24,delaySec:.36,durationSec:.14,highpassHz:400}),[523.25,783.99,1174.66,1318.51,1975.53].forEach((n,i)=>{const r=.37+i*.028,a=.065-i*.007;this.playFilteredVoice({freqStart:n*.998,freqEnd:n*.9985,durationSec:.94,gainPeak:a,type:"triangle",delaySec:r,attackSec:.022,filterFreqStart:3600,filterFreqEnd:1250}),this.playTone(n*1.002,n*1.001,.98,a*.88,"sine",r,.02),this.playTone(n,n*1.001,.74,a*.28,"sine",r+.19,.04)})}playUndo(){this.playTone(340,520,.09,.085,"sine",0)}playLevelReveal(){this.playSample("whoosh",{gain:.1,playbackRate:1.28,durationSec:.18,highpassHz:800,lowpassHz:4200})||this.playFilteredNoise(.16,.024,"bandpass",600,1800,0,.03),this.playTone(392,587.33,.16,.072,"sine",0,.015),this.playTone(587.33,880,.22,.062,"sine",.06,.018)}playTimeout(){this.playTone(440,349.23,.16,.1,"sine",0,.012),this.playTone(349.23,261.63,.24,.1,"sine",.12,.015)}playExtraTime(){this.playTone(523.25,659.25,.14,.09,"sine",0,.012),this.playTone(659.25,987.77,.2,.09,"sine",.08,.014)}}function Zg(){return typeof navigator>"u"||typeof navigator.vibrate!="function"?null:s=>navigator.vibrate(s)}class Kg{constructor(e=Zg()){w(this,"vibrateFn");this.vibrateFn=e}trigger(e){if(this.vibrateFn)try{this.vibrateFn(e)}catch{}}light(){this.trigger(12)}blocked(){this.trigger([15,35,15])}faceComplete(){this.trigger([18,40,28])}keyUnlock(){this.trigger([14,28,22])}armorCrack(){this.trigger([18,22,12])}twinChain(){this.trigger([12,24,16,20,20])}victory(){this.trigger([25,30,30,30,40,35,85])}}const bt={completedKeys:"cublyno_completed_keys_v3",lastLevelKey:"cublyno_last_level_key_v3",muted:"cublyno_muted_v1",appearance:"cublyno_appearance_v1",themeId:"cublyno_theme_v1",rotationSpeed:"cublyno_rot_speed_v1",playerProfile:"cublyno_player_profile_v1",localScores:"cublyno_local_scores_v1",levelMedals:"cublyno_medals_v1"},jg=/^[\p{L}\p{N}_\- ]{3,16}$/u;function fo(s){const e=s.trim().replace(/\s+/g," ");return e.length<3?{valid:!1,error:"Entre au moins 3 caractères"}:e.length>16?{valid:!1,error:"Maximum 16 caractères"}:jg.test(e)?{valid:!0,cleaned:e}:{valid:!1,error:"Lettres, chiffres, espaces, _ ou - uniquement"}}function Qr(){if(typeof crypto<"u"&&typeof crypto.randomUUID=="function")return crypto.randomUUID();const s=()=>Math.floor((1+Math.random())*268435456).toString(16).slice(1);return`plr-${s()}-${s()}-${s()}`}function Jg(){if(typeof window>"u")return null;try{return window.localStorage}catch{return null}}class Qg{constructor(e=Jg()){w(this,"store");this.store=e}safeGet(e){if(!this.store)return null;try{return this.store.getItem(e)}catch{return null}}safeSet(e,t){if(this.store)try{this.store.setItem(e,t)}catch{}}getCompletedLevelKeys(){const e=this.safeGet(bt.completedKeys);if(!e)return[];try{const t=JSON.parse(e);return Array.isArray(t)?t.filter(n=>typeof n=="string"&&n.length>0):[]}catch{return[]}}markLevelCompleted(e){if(!e)return;const t=new Set(this.getCompletedLevelKeys());t.add(e),this.safeSet(bt.completedKeys,JSON.stringify([...t]))}getLastLevelKey(){const e=this.safeGet(bt.lastLevelKey);return e&&e.length>0?e:null}setLastLevelKey(e){this.safeSet(bt.lastLevelKey,e)}isMuted(){return this.safeGet(bt.muted)==="1"}setMuted(e){this.safeSet(bt.muted,e?"1":"0")}getAppearance(){return this.safeGet(bt.appearance)==="transparent"?"transparent":"luminous"}setAppearance(e){this.safeSet(bt.appearance,e)}getThemeId(){const e=this.safeGet(bt.themeId);return e&&e.length>0?e:"neo-pulse"}setThemeId(e){this.safeSet(bt.themeId,e)}getRotationSpeed(){const e=this.safeGet(bt.rotationSpeed);return e==="soft"||e==="fast"?e:"normal"}setRotationSpeed(e){this.safeSet(bt.rotationSpeed,e)}getPlayerProfile(){const e=this.safeGet(bt.playerProfile);if(!e)return null;try{const t=JSON.parse(e);if(typeof t.id!="string"||t.id.length===0||typeof t.username!="string")return null;const n=fo(t.username);return n.valid?{id:t.id,username:n.cleaned,createdAt:typeof t.createdAt=="string"?t.createdAt:new Date().toISOString()}:null}catch{return null}}setPlayerProfile(e){this.safeSet(bt.playerProfile,JSON.stringify(e))}getLocalScores(){const e=this.safeGet(bt.localScores);if(!e)return[];try{const t=JSON.parse(e);return Array.isArray(t)?t.filter(n=>typeof n=="object"&&n!==null&&typeof n.levelKey=="string"&&typeof n.levelId=="number"&&typeof n.playerId=="string"&&typeof n.username=="string"&&typeof n.bestTimeMs=="number"&&Number.isFinite(n.bestTimeMs)&&typeof n.moves=="number"):[]}catch{return[]}}setLocalScores(e){this.safeSet(bt.localScores,JSON.stringify(e))}getLevelMedals(){const e=this.safeGet(bt.levelMedals);if(!e)return{};try{const t=JSON.parse(e),n={};for(const[i,r]of Object.entries(t))(r==="gold"||r==="silver"||r==="bronze")&&(n[i]=r);return n}catch{return{}}}recordLevelMedal(e,t){if(!e)return t;const n=this.getLevelMedals(),i=Nc(n[e],t)??t;return n[e]!==i&&(n[e]=i,this.safeSet(bt.levelMedals,JSON.stringify(n))),i}}const e0=36e5;function t0(s){return Math.max(400,Math.round(s)*85)}class n0{constructor(e,t){w(this,"storage");w(this,"supabaseUrl");w(this,"supabaseAnonKey");w(this,"fetchFn");this.storage=e,this.supabaseUrl=((t==null?void 0:t.supabaseUrl)??"").trim().replace(/\/+$/,""),this.supabaseAnonKey=((t==null?void 0:t.supabaseAnonKey)??"").trim(),this.fetchFn=(t==null?void 0:t.fetchImpl)??(typeof fetch<"u"?fetch.bind(globalThis):null)}getMode(){return this.supabaseUrl.length>0&&this.supabaseAnonKey.length>0&&this.fetchFn!==null?"supabase":"local"}getHeaders(e){return{apikey:this.supabaseAnonKey,Authorization:`Bearer ${this.supabaseAnonKey}`,"Content-Type":"application/json",...e}}sortLevelEntries(e){return e.sort((t,n)=>t.bestTimeMs!==n.bestTimeMs?t.bestTimeMs-n.bestTimeMs:t.moves!==n.moves?t.moves-n.moves:t.updatedAt.localeCompare(n.updatedAt))}buildLocalGlobalEntries(e){const t=new Map;for(const i of e){const r=t.get(i.playerId);r?(r.levelsCompleted+=1,r.totalTimeMs+=i.bestTimeMs,i.updatedAt>r.latestAt&&(r.latestAt=i.updatedAt,r.username=i.username)):t.set(i.playerId,{username:i.username,latestAt:i.updatedAt,levelsCompleted:1,totalTimeMs:i.bestTimeMs})}return Array.from(t.entries()).sort((i,r)=>r[1].levelsCompleted!==i[1].levelsCompleted?r[1].levelsCompleted-i[1].levelsCompleted:i[1].totalTimeMs-r[1].totalTimeMs).map(([i,r],a)=>({playerId:i,username:r.username,levelsCompleted:r.levelsCompleted,totalTimeMs:r.totalTimeMs,rank:a+1}))}async submitScore(e){const t=Math.round(e.timeMs),n=t0(e.plateCount);if(!Number.isFinite(e.timeMs)||t<n||t>e0)return{accepted:!1,isNewPersonalBest:!1,previousBestMs:null,bestTimeMs:t,rank:null,mode:this.getMode(),reason:"invalid-time"};const i=new Date().toISOString(),r=this.storage.getLocalScores(),a=r.findIndex(d=>d.playerId===e.profile.id&&d.levelKey===e.levelKey),o=a>=0?r[a].bestTimeMs:null,l=o===null||t<o,c=o===null?t:Math.min(o,t);if(a>=0){const d=r[a];r[a]={...d,username:e.profile.username,bestTimeMs:c,moves:l?e.moves:d.moves,updatedAt:l?i:d.updatedAt}}else r.push({levelKey:e.levelKey,levelId:e.levelId,playerId:e.profile.id,username:e.profile.username,bestTimeMs:c,moves:e.moves,updatedAt:i});this.storage.setLocalScores(r);const u=this.sortLevelEntries(r.filter(d=>d.levelKey===e.levelKey)).findIndex(d=>d.playerId===e.profile.id),p=u>=0?u+1:null;if(this.getMode()==="supabase"&&this.fetchFn)try{const d=await this.fetchFn(`${this.supabaseUrl}/rest/v1/rpc/submit_cublyno_score`,{method:"POST",headers:this.getHeaders(),body:JSON.stringify({p_player_id:e.profile.id,p_username:e.profile.username,p_level_key:e.levelKey,p_level_id:e.levelId,p_plate_count:e.plateCount,p_time_ms:t,p_moves:e.moves})});if(d.ok){const g=await d.json();return{accepted:!0,isNewPersonalBest:l,previousBestMs:o,bestTimeMs:(g==null?void 0:g.best_time_ms)??c,rank:(g==null?void 0:g.rank)??p,mode:"supabase"}}}catch{}return{accepted:!0,isNewPersonalBest:l,previousBestMs:o,bestTimeMs:c,rank:p,mode:"local"}}async updateUsername(e){const t=this.storage.getLocalScores();let n=!1;const i=t.map(r=>r.playerId!==e.id?r:(n=!0,{...r,username:e.username}));if(n&&this.storage.setLocalScores(i),this.getMode()==="supabase"&&this.fetchFn)try{await this.fetchFn(`${this.supabaseUrl}/rest/v1/rpc/rename_cublyno_player`,{method:"POST",headers:this.getHeaders(),body:JSON.stringify({p_player_id:e.id,p_username:e.username})})}catch{}}async getLevelLeaderboard(e,t=10){if(this.getMode()==="supabase"&&this.fetchFn)try{const i=`${this.supabaseUrl}/rest/v1/cublyno_scores?level_key=eq.${encodeURIComponent(e)}&order=best_time_ms.asc,moves.asc,updated_at.asc&limit=${t}`,r=await this.fetchFn(i,{method:"GET",headers:this.getHeaders()});if(r.ok)return{entries:(await r.json()).map(o=>({levelKey:o.level_key,levelId:o.level_id,playerId:o.player_id,username:o.username,bestTimeMs:o.best_time_ms,moves:o.moves,updatedAt:o.updated_at})),mode:"supabase"}}catch{}return{entries:this.sortLevelEntries(this.storage.getLocalScores().filter(i=>i.levelKey===e)).slice(0,t),mode:"local"}}async getGlobalLeaderboard(e=20){if(this.getMode()==="supabase"&&this.fetchFn)try{const n=`${this.supabaseUrl}/rest/v1/cublyno_global_leaderboard?limit=${e}`,i=await this.fetchFn(n,{method:"GET",headers:this.getHeaders()});if(i.ok)return{entries:(await i.json()).map(a=>({playerId:a.player_id,username:a.username,levelsCompleted:Number(a.levels_completed),totalTimeMs:Number(a.total_time_ms),rank:Number(a.rank)})),mode:"supabase"}}catch{}return{entries:this.buildLocalGlobalEntries(this.storage.getLocalScores()).slice(0,e),mode:"local"}}}class i0{constructor(e,t){w(this,"levels");w(this,"cb");w(this,"levelCodeEl");w(this,"levelNameEl");w(this,"remainingEl");w(this,"btnUndo");w(this,"btnHint");w(this,"btnReset");w(this,"btnPause");w(this,"btnLevels");w(this,"btnMute");w(this,"iconSoundOn");w(this,"iconSoundOff");w(this,"controlsBar");w(this,"victoryOverlay");w(this,"victoryTitleEl");w(this,"victorySubEl");w(this,"timeoutOverlay");w(this,"timeoutSubEl");w(this,"btnContinueTime");w(this,"btnTimeoutRestart");w(this,"pauseOverlay");w(this,"pauseSubEl");w(this,"btnPauseResume");w(this,"btnPauseRestart");w(this,"timerWrapEl");w(this,"timerTextEl");w(this,"timerFillEl");w(this,"timerBonusPopEl");w(this,"comboPillEl");w(this,"hintToastEl");w(this,"btnNext");w(this,"btnReplay");w(this,"drawer");w(this,"btnDrawerClose");w(this,"btnLvlTabCore");w(this,"btnLvlTabBonus");w(this,"drawerProgressEl");w(this,"levelListEl");w(this,"btnSettings");w(this,"settingsDrawer");w(this,"btnSettingsClose");w(this,"btnAppearanceLuminous");w(this,"btnAppearanceTransparent");w(this,"themePills");w(this,"speedPills");w(this,"btnSettingsSound");w(this,"btnLeaderboard");w(this,"leaderboardDrawer");w(this,"btnLeaderboardClose");w(this,"leaderboardModeBadgeEl");w(this,"btnLbTabLevel");w(this,"btnLbTabGlobal");w(this,"leaderboardListEl");w(this,"leaderboardSelfSummaryEl");w(this,"settingsUsernameInput");w(this,"btnSettingsSaveUsername");w(this,"settingsUsernameFeedbackEl");w(this,"activeLeaderboardTab","level");w(this,"activeLevelSection","core");w(this,"lastActiveIndex",0);w(this,"lastCompletedSet",new Set);w(this,"lastMedalsByKey",{});w(this,"victoryRevealTimer",null);w(this,"autoNextTimer",null);w(this,"hintHideTimer",null);w(this,"comboHideTimer",null);w(this,"timerBonusPopTimer",null);w(this,"lastTimerText","");this.levels=e,this.cb=t,this.levelCodeEl=document.getElementById("hud-level-code"),this.levelNameEl=document.getElementById("hud-level-name"),this.remainingEl=document.getElementById("hud-remaining"),this.btnUndo=document.getElementById("btn-undo"),this.btnHint=document.getElementById("btn-hint"),this.btnReset=document.getElementById("btn-reset"),this.btnPause=document.getElementById("btn-pause"),this.btnLevels=document.getElementById("btn-levels"),this.btnMute=document.getElementById("btn-mute"),this.iconSoundOn=document.getElementById("icon-sound-on"),this.iconSoundOff=document.getElementById("icon-sound-off"),this.controlsBar=document.getElementById("controls-bar"),this.victoryOverlay=document.getElementById("victory-overlay"),this.victoryTitleEl=document.getElementById("victory-title"),this.victorySubEl=document.getElementById("victory-sub"),this.timeoutOverlay=document.getElementById("timeout-overlay"),this.timeoutSubEl=document.getElementById("timeout-sub"),this.btnContinueTime=document.getElementById("btn-continue-time"),this.btnTimeoutRestart=document.getElementById("btn-timeout-restart"),this.pauseOverlay=document.getElementById("pause-overlay"),this.pauseSubEl=document.getElementById("pause-sub"),this.btnPauseResume=document.getElementById("btn-pause-resume"),this.btnPauseRestart=document.getElementById("btn-pause-restart"),this.timerWrapEl=document.getElementById("hud-timer-wrap"),this.timerTextEl=document.getElementById("hud-timer"),this.timerFillEl=document.getElementById("hud-timer-fill"),this.timerBonusPopEl=document.getElementById("timer-bonus-pop"),this.comboPillEl=document.getElementById("combo-pill"),this.hintToastEl=document.getElementById("hint-toast"),this.btnNext=document.getElementById("btn-next"),this.btnReplay=document.getElementById("btn-replay"),this.drawer=document.getElementById("level-drawer"),this.btnDrawerClose=document.getElementById("btn-drawer-close"),this.btnLvlTabCore=document.getElementById("btn-lvl-tab-core"),this.btnLvlTabBonus=document.getElementById("btn-lvl-tab-bonus"),this.drawerProgressEl=document.getElementById("drawer-progress"),this.levelListEl=document.getElementById("level-list"),this.btnSettings=document.getElementById("btn-settings"),this.settingsDrawer=document.getElementById("settings-drawer"),this.btnSettingsClose=document.getElementById("btn-settings-close"),this.btnAppearanceLuminous=document.getElementById("btn-appearance-luminous"),this.btnAppearanceTransparent=document.getElementById("btn-appearance-transparent"),this.themePills=Array.from(document.querySelectorAll("#theme-options [data-theme-id]")),this.speedPills=Array.from(document.querySelectorAll("#rotation-speed-options [data-rot-speed]")),this.btnSettingsSound=document.getElementById("btn-settings-sound"),this.btnLeaderboard=document.getElementById("btn-leaderboard"),this.leaderboardDrawer=document.getElementById("leaderboard-drawer"),this.btnLeaderboardClose=document.getElementById("btn-leaderboard-close"),this.leaderboardModeBadgeEl=document.getElementById("leaderboard-mode-badge"),this.btnLbTabLevel=document.getElementById("btn-lb-tab-level"),this.btnLbTabGlobal=document.getElementById("btn-lb-tab-global"),this.leaderboardListEl=document.getElementById("leaderboard-list"),this.leaderboardSelfSummaryEl=document.getElementById("leaderboard-self-summary"),this.settingsUsernameInput=document.getElementById("settings-username-input"),this.btnSettingsSaveUsername=document.getElementById("btn-settings-save-username"),this.settingsUsernameFeedbackEl=document.getElementById("settings-username-feedback"),this.bindEvents()}bindEvents(){this.btnUndo.addEventListener("click",()=>this.cb.onUndo()),this.btnHint.addEventListener("click",()=>this.cb.onRequestHint()),this.btnReset.addEventListener("click",()=>this.cb.onReset()),this.btnPause.addEventListener("click",()=>this.cb.onTogglePause()),this.btnReplay.addEventListener("click",()=>this.cb.onReset()),this.btnNext.addEventListener("click",()=>this.cb.onNextLevel()),this.btnContinueTime.addEventListener("click",()=>this.cb.onContinueExtraTime()),this.btnTimeoutRestart.addEventListener("click",()=>this.cb.onReset()),this.btnPauseResume.addEventListener("click",()=>this.cb.onTogglePause()),this.btnPauseRestart.addEventListener("click",()=>this.cb.onReset()),this.pauseOverlay.addEventListener("click",e=>{e.target===this.pauseOverlay&&this.cb.onTogglePause()}),this.btnMute.addEventListener("click",()=>this.cb.onToggleMute()),this.btnSettingsSound.addEventListener("click",()=>this.cb.onToggleMute()),this.btnLevels.addEventListener("click",()=>{var e;this.activeLevelSection=(e=this.levels[this.lastActiveIndex])!=null&&e.isBonus?"bonus":"core",this.syncLevelSectionTabs(),this.renderLevelList(this.lastActiveIndex,this.lastCompletedSet,this.lastMedalsByKey),this.setDrawerOpen(!0)}),this.btnDrawerClose.addEventListener("click",()=>this.setDrawerOpen(!1)),this.btnLvlTabCore.addEventListener("click",()=>{this.activeLevelSection="core",this.syncLevelSectionTabs(),this.renderLevelList(this.lastActiveIndex,this.lastCompletedSet,this.lastMedalsByKey)}),this.btnLvlTabBonus.addEventListener("click",()=>{this.activeLevelSection="bonus",this.syncLevelSectionTabs(),this.renderLevelList(this.lastActiveIndex,this.lastCompletedSet,this.lastMedalsByKey)}),this.drawer.addEventListener("click",e=>{e.target===this.drawer&&this.setDrawerOpen(!1)}),this.btnSettings.addEventListener("click",()=>this.setSettingsOpen(!0)),this.btnSettingsClose.addEventListener("click",()=>this.setSettingsOpen(!1)),this.settingsDrawer.addEventListener("click",e=>{e.target===this.settingsDrawer&&this.setSettingsOpen(!1)}),this.btnAppearanceLuminous.addEventListener("click",()=>this.cb.onSelectAppearance("luminous")),this.btnAppearanceTransparent.addEventListener("click",()=>this.cb.onSelectAppearance("transparent"));for(const e of this.themePills)e.addEventListener("click",()=>{const t=e.dataset.themeId;t&&this.cb.onSelectTheme(t)});for(const e of this.speedPills)e.addEventListener("click",()=>{const t=e.dataset.rotSpeed;t&&this.cb.onSelectRotationSpeed(t)});this.btnLeaderboard.addEventListener("click",()=>this.openLeaderboard(this.activeLeaderboardTab)),this.btnLeaderboardClose.addEventListener("click",()=>this.setLeaderboardOpen(!1)),this.leaderboardDrawer.addEventListener("click",e=>{e.target===this.leaderboardDrawer&&this.setLeaderboardOpen(!1)}),this.btnLbTabLevel.addEventListener("click",()=>{this.activeLeaderboardTab="level",this.syncLeaderboardTabs(),this.cb.onOpenLeaderboard("level")}),this.btnLbTabGlobal.addEventListener("click",()=>{this.activeLeaderboardTab="global",this.syncLeaderboardTabs(),this.cb.onOpenLeaderboard("global")}),this.btnSettingsSaveUsername.addEventListener("click",()=>{this.cb.onRenamePlayer(this.settingsUsernameInput.value)}),this.settingsUsernameInput.addEventListener("keydown",e=>{e.key==="Enter"&&(e.preventDefault(),this.cb.onRenamePlayer(this.settingsUsernameInput.value))})}openLeaderboard(e){this.activeLeaderboardTab=e,this.syncLeaderboardTabs(),this.setLeaderboardOpen(!0),this.cb.onOpenLeaderboard(e)}syncLeaderboardTabs(){const e=this.activeLeaderboardTab==="level";this.btnLbTabLevel.classList.toggle("is-active",e),this.btnLbTabLevel.setAttribute("aria-selected",String(e)),this.btnLbTabGlobal.classList.toggle("is-active",!e),this.btnLbTabGlobal.setAttribute("aria-selected",String(!e))}syncLevelSectionTabs(){const e=this.activeLevelSection==="core";this.btnLvlTabCore.classList.toggle("is-active",e),this.btnLvlTabCore.setAttribute("aria-selected",String(e)),this.btnLvlTabBonus.classList.toggle("is-active",!e),this.btnLvlTabBonus.setAttribute("aria-selected",String(!e))}cancelVictoryFlow(){this.victoryRevealTimer!==null&&(window.clearTimeout(this.victoryRevealTimer),this.victoryRevealTimer=null),this.autoNextTimer!==null&&(window.clearTimeout(this.autoNextTimer),this.autoNextTimer=null),this.victoryOverlay.classList.add("hidden")}setDrawerOpen(e){var t,n;e&&(this.cancelVictoryFlow(),this.settingsDrawer.classList.add("hidden"),this.leaderboardDrawer.classList.add("hidden")),this.drawer.classList.toggle("hidden",!e),(n=(t=this.cb).onDrawerToggle)==null||n.call(t,e)}setSettingsOpen(e){var t,n;e?(this.cancelVictoryFlow(),this.drawer.classList.add("hidden"),this.leaderboardDrawer.classList.add("hidden")):this.settingsUsernameFeedbackEl.classList.add("hidden"),this.settingsDrawer.classList.toggle("hidden",!e),(n=(t=this.cb).onDrawerToggle)==null||n.call(t,e)}setLeaderboardOpen(e){var t,n;e&&(this.cancelVictoryFlow(),this.drawer.classList.add("hidden"),this.settingsDrawer.classList.add("hidden")),this.leaderboardDrawer.classList.toggle("hidden",!e),(n=(t=this.cb).onDrawerToggle)==null||n.call(t,e)}setPlayerUsername(e){this.settingsUsernameInput.value=e}showUsernameFeedback(e,t){this.settingsUsernameFeedbackEl.textContent=e,this.settingsUsernameFeedbackEl.classList.toggle("is-error",t),this.settingsUsernameFeedbackEl.classList.remove("hidden")}setLeaderboardLoading(e,t){this.btnLbTabLevel.textContent=`Niveau ${String(e).padStart(2,"0")}`,this.activeLeaderboardTab=t,this.syncLeaderboardTabs(),this.leaderboardListEl.innerHTML='<div class="lb-empty">Chargement…</div>'}updateModeBadge(e){const t=e==="supabase";this.leaderboardModeBadgeEl.textContent=t?"En ligne":"Local · prêt cloud",this.leaderboardModeBadgeEl.classList.toggle("is-online",t)}renderLevelLeaderboard(e,t,n,i,r){if(this.btnLbTabLevel.textContent=`Niveau ${String(e).padStart(2,"0")}`,this.updateModeBadge(r),this.leaderboardListEl.innerHTML="",t.length===0){const o=document.createElement("div");o.className="lb-empty",o.textContent=`Aucun temps enregistré sur le niveau ${String(e).padStart(2,"0")} — sois le premier !`,this.leaderboardListEl.appendChild(o),this.leaderboardSelfSummaryEl.textContent=`Pseudo actif : ${i}`;return}let a=`Pseudo actif : ${i} · pas encore de temps sur ce niveau`;t.forEach((o,l)=>{const c=l+1,h=o.playerId===n;h&&(a=`Ton record : ${mo(o.bestTimeMs)} · #${c}`);const u=document.createElement("div");u.className=`lb-row${h?" is-me":""}`;const p=document.createElement("span");p.className=`lb-rank mono${c<=3?` rank-${c}`:""}`,p.textContent=`#${c}`;const d=document.createElement("div");d.className="lb-player";const g=document.createElement("span");g.className="lb-name",g.textContent=h?`${o.username} (toi)`:o.username;const v=document.createElement("span");v.className="lb-meta mono",v.textContent=`${o.moves} coup${o.moves>1?"s":""}`,d.append(g,v);const m=document.createElement("span");m.className="lb-score mono",m.textContent=mo(o.bestTimeMs),u.append(p,d,m),this.leaderboardListEl.appendChild(u)}),this.leaderboardSelfSummaryEl.textContent=a}renderGlobalLeaderboard(e,t,n,i){if(this.updateModeBadge(i),this.leaderboardListEl.innerHTML="",e.length===0){const o=document.createElement("div");o.className="lb-empty",o.textContent="Complète un premier niveau pour entrer dans le classement général !",this.leaderboardListEl.appendChild(o),this.leaderboardSelfSummaryEl.textContent=`Pseudo actif : ${n}`;return}const r=this.levels.length;let a=`Pseudo actif : ${n}`;for(const o of e){const l=o.playerId===t,c=o.levelsCompleted>1?"niveaux terminés":"niveau terminé";l&&(a=`#${o.rank} · ${o.levelsCompleted} / ${r} ${c}`);const h=document.createElement("div");h.className=`lb-row${l?" is-me":""}`;const u=document.createElement("span");u.className=`lb-rank mono${o.rank<=3?` rank-${o.rank}`:""}`,u.textContent=`#${o.rank}`;const p=document.createElement("div");p.className="lb-player";const d=document.createElement("span");d.className="lb-name",d.textContent=l?`${o.username} (toi)`:o.username;const g=document.createElement("span");g.className="lb-meta mono",g.textContent=c,p.append(d,g);const v=document.createElement("span");v.className="lb-score mono",v.textContent=`${o.levelsCompleted} / ${r}`,h.append(u,p,v),this.leaderboardListEl.appendChild(h)}this.leaderboardSelfSummaryEl.textContent=a}flashTimerBonus(e){if(e<=0)return;const t=Number.isInteger(e)?`${e}s`:`${e.toFixed(1)}s`;this.timerBonusPopEl.textContent=`+${t} ⚡`,this.timerBonusPopEl.classList.remove("hidden"),this.timerBonusPopTimer!==null&&window.clearTimeout(this.timerBonusPopTimer),this.timerBonusPopTimer=window.setTimeout(()=>{this.timerBonusPopEl.classList.add("hidden"),this.timerBonusPopTimer=null},820)}setAppearance(e){const t=e==="luminous";this.btnAppearanceLuminous.classList.toggle("is-active",t),this.btnAppearanceLuminous.setAttribute("aria-pressed",String(t)),this.btnAppearanceTransparent.classList.toggle("is-active",!t),this.btnAppearanceTransparent.setAttribute("aria-pressed",String(!t))}setTheme(e){for(const t of this.themePills){const n=t.dataset.themeId===e;t.classList.toggle("is-active",n),t.setAttribute("aria-pressed",String(n))}}setRotationSpeed(e){for(const t of this.speedPills){const n=t.dataset.rotSpeed===e;t.classList.toggle("is-active",n),t.setAttribute("aria-pressed",String(n))}}updateTimer(e,t,n){if(e===null||t===null){this.timerWrapEl.classList.add("hidden"),this.timerWrapEl.classList.remove("is-warning"),this.lastTimerText="";return}this.timerWrapEl.classList.remove("hidden");const i=Il(e);i!==this.lastTimerText&&(this.timerTextEl.textContent=i,this.lastTimerText=i);const r=Math.max(0,Math.min(100,e/Math.max(1,t)*100));this.timerFillEl.style.width=`${r.toFixed(1)}%`;const a=e>0&&e<=n;this.timerWrapEl.classList.toggle("is-warning",a)}showTimeout(e,t){this.hideHint(),this.hideCombo(),this.timeoutSubEl.textContent=`Il restait ${e} plaque${e>1?"s":""}`,this.btnContinueTime.textContent=`Continuer (+${t}s)`,this.timeoutOverlay.classList.remove("hidden")}showCombo(e){if(e<3)return;this.comboPillEl.classList.toggle("is-overdrive",e>=5&&e<7),this.comboPillEl.classList.toggle("is-max-flow",e>=7);const t=e>=7?"MAX FLOW":e>=5?"OVERDRIVE":"COMBO";this.comboPillEl.textContent=`×${e} ${t}`,this.comboPillEl.classList.remove("hidden"),this.comboHideTimer!==null&&window.clearTimeout(this.comboHideTimer),this.comboHideTimer=window.setTimeout(()=>{this.comboPillEl.classList.add("hidden"),this.comboHideTimer=null},1150)}hideCombo(){this.comboHideTimer!==null&&(window.clearTimeout(this.comboHideTimer),this.comboHideTimer=null),this.comboPillEl.classList.add("hidden")}hideTimeout(){this.timeoutOverlay.classList.add("hidden")}setPaused(e,t){t!==void 0&&(this.pauseSubEl.textContent=t),this.pauseOverlay.classList.toggle("hidden",!e),this.btnPause.classList.toggle("is-active",e),this.btnPause.setAttribute("aria-pressed",String(e)),this.btnPause.setAttribute("aria-label",e?"Reprendre":"Mettre en pause")}setMuted(e){this.iconSoundOn.classList.toggle("hidden",e),this.iconSoundOff.classList.toggle("hidden",!e),this.btnSettingsSound.textContent=e?"Muet":"Activés",this.btnSettingsSound.classList.toggle("is-muted",e),this.btnSettingsSound.setAttribute("aria-pressed",String(e))}showHint(e,t){this.hintToastEl.textContent=e,this.hintToastEl.classList.remove("hidden"),this.hintHideTimer!==null&&(window.clearTimeout(this.hintHideTimer),this.hintHideTimer=null),t!==void 0&&(this.hintHideTimer=window.setTimeout(()=>{this.hintToastEl.classList.add("hidden"),this.hintHideTimer=null},t))}hideHint(){this.hintHideTimer!==null&&(window.clearTimeout(this.hintHideTimer),this.hintHideTimer=null),this.hintToastEl.classList.add("hidden")}update(e,t,n,i={}){var o;const r=String(t+1).padStart(2,"0"),a=String(this.levels.length).padStart(2,"0");if(this.levelCodeEl.textContent=`${r} / ${a}`,this.levelNameEl.textContent=e.levelName,this.remainingEl.textContent=`${e.remainingOut} restant${e.remainingOut>1?"s":""}`,this.btnUndo.disabled=!e.canUndo,this.controlsBar.classList.toggle("hidden",e.completed),this.cancelVictoryFlow(),e.completed){this.hideHint(),this.hideCombo();const l=t===Yc-1,c=t>=this.levels.length-1,h=`Niveau ${r} · ${e.moveCount} coup${e.moveCount>1?"s":""}`;!l&&!c?this.autoNextTimer=window.setTimeout(()=>{this.autoNextTimer=null,this.cb.onNextLevel()},1260):(this.victoryTitleEl.textContent=c?"Tesseract Suprême maîtrisé !":"Campagne terminée !",this.victorySubEl.textContent=h,this.btnNext.textContent=c?"Revenir au niveau 01":"Secteur Bonus →",this.victoryRevealTimer=window.setTimeout(()=>{this.victoryOverlay.classList.remove("hidden"),this.victoryRevealTimer=null},1120))}this.lastActiveIndex=t,this.lastCompletedSet=new Set(n),this.lastMedalsByKey=i,this.activeLevelSection=(o=this.levels[t])!=null&&o.isBonus?"bonus":"core",this.syncLevelSectionTabs(),this.renderLevelList(t,this.lastCompletedSet,i)}renderLevelList(e,t,n){const i=Object.values(n).filter(a=>a==="gold").length;this.drawerProgressEl.textContent=`${t.size} / ${this.levels.length} résolus · ${i} Or`,this.levelListEl.innerHTML="";const r=this.activeLevelSection==="bonus";this.levels.forEach((a,o)=>{if(!!a.isBonus!==r)return;const l=document.createElement("button");l.type="button",l.className=`level-card${o===e?" is-active":""}`;const c=document.createElement("div");c.className="level-card-top";const h=document.createElement("span");h.className="mono",h.textContent=`${String(o+1).padStart(2,"0")} · ${a.size}×${a.size}`,c.appendChild(h);const u=n[a.key];if(t.has(a.key)||u){const d=document.createElement("span");d.className=`done-dot${u?` medal-${u}`:""}`,d.title=u==="gold"?"Or":u==="silver"?"Argent":u==="bronze"?"Bronze":"Résolu",c.appendChild(d)}const p=document.createElement("span");if(p.className="level-card-title",p.textContent=a.name,l.append(c,p),a.isBonus){const d=document.createElement("div");if(d.className="level-card-badges",a.plates.some(g=>g.armor===2)){const g=document.createElement("span");g.className="lvl-badge",g.textContent="×2",d.appendChild(g)}if(a.plates.some(g=>g.twinPairId!==void 0)){const g=document.createElement("span");g.className="lvl-badge is-twin",g.textContent="∞",d.appendChild(g)}if(a.rushBonusSec){const g=document.createElement("span");g.className="lvl-badge is-rush",g.textContent="⚡ Rush",d.appendChild(g)}d.childElementCount>0&&l.appendChild(d)}l.addEventListener("click",()=>{this.setDrawerOpen(!1),this.cb.onSelectLevel(o)}),this.levelListEl.appendChild(l)})}}const yc="cublyno_gate_unlocked_v1",Cl=4,s0="d5842c2d";function r0(s){const e=`cublyno::${s}`;let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return(t>>>0).toString(16).padStart(8,"0")}function a0(){if(new URLSearchParams(window.location.search).get("lock")==="1")return!1;const e=window.location.hostname;if(e==="localhost"||e==="127.0.0.1")return!0;try{return window.localStorage.getItem(yc)==="1"}catch{return!1}}function o0(){try{window.localStorage.setItem(yc,"1")}catch{}}function l0(s){const e=document.getElementById("app"),t=document.getElementById("access-gate");if(!e||!t){s();return}if(a0()){t.classList.add("hidden"),e.classList.remove("hidden"),s();return}e.classList.add("hidden"),t.classList.remove("hidden");const n=Array.from(t.querySelectorAll(".gate-dot")),i=t.querySelector(".gate-dots"),r=t.querySelector(".gate-keypad");let a="",o=!1;const l=()=>{for(let g=0;g<n.length;g++)n[g].classList.toggle("filled",g<a.length)},c=()=>{o=!0,o0(),window.removeEventListener("keydown",d),t.classList.add("is-unlocking"),window.setTimeout(()=>{t.classList.add("hidden"),t.classList.remove("is-unlocking"),e.classList.remove("hidden"),s()},200)},h=()=>{o=!0,i==null||i.classList.add("is-error");for(const g of n)g.classList.add("error");window.setTimeout(()=>{a="",l(),i==null||i.classList.remove("is-error");for(const g of n)g.classList.remove("error");o=!1},340)},u=g=>{o||a.length>=Cl||(a+=g,l(),a.length===Cl&&(r0(a)===s0?c():h()))},p=()=>{o||a.length===0||(a=a.slice(0,-1),l())};r==null||r.addEventListener("click",g=>{var f;const v=(f=g.target)==null?void 0:f.closest("[data-pin-key]");if(!v)return;const m=v.dataset.pinKey;m&&(m==="back"?p():/^\d$/.test(m)&&u(m))});const d=g=>{/^\d$/.test(g.key)?u(g.key):g.key==="Backspace"&&p()};window.addEventListener("keydown",d)}function c0(s,e){const t=s.getPlayerProfile(),n=document.getElementById("app"),i=document.getElementById("profile-gate");if(t){i==null||i.classList.add("hidden"),n==null||n.classList.remove("hidden"),e(t);return}if(!n||!i){const c={id:Qr(),username:"Joueur",createdAt:new Date().toISOString()};s.setPlayerProfile(c),e(c);return}const r=document.getElementById("profile-form"),a=document.getElementById("profile-username-input"),o=document.getElementById("profile-error");if(n.classList.add("hidden"),i.classList.remove("hidden"),!r||!a){const c={id:Qr(),username:"Joueur",createdAt:new Date().toISOString()};s.setPlayerProfile(c),i.classList.add("hidden"),n.classList.remove("hidden"),e(c);return}let l=!1;window.setTimeout(()=>{a.focus()},60),a.addEventListener("input",()=>{o&&(o.textContent="",o.classList.add("hidden")),a.classList.remove("is-invalid")}),r.addEventListener("submit",c=>{if(c.preventDefault(),l)return;const h=fo(a.value);if(!h.valid){o&&(o.textContent=h.error,o.classList.remove("hidden")),a.classList.add("is-invalid"),a.focus();return}l=!0;const u={id:Qr(),username:h.cleaned,createdAt:new Date().toISOString()};s.setPlayerProfile(u),i.classList.add("is-unlocking"),window.setTimeout(()=>{i.classList.add("hidden"),i.classList.remove("is-unlocking"),n.classList.remove("hidden"),e(u)},200)})}const h0={},u0=1200,Rl={soft:.72,normal:1,fast:1.32};function d0(s){return s<=3?9e3:s<=15?13e3:16e3}function f0(s,e){const t=document.getElementById("canvas-host");if(!t)throw new Error("Missing #canvas-host element");const n=new Dc,i=new Oc,r=new Bc,a=h0??{},o=new n0(e,{supabaseUrl:a.VITE_SUPABASE_URL,supabaseAnonKey:a.VITE_SUPABASE_ANON_KEY});let l=s;const c=new $g,h=new Kg;let u=e.getAppearance(),p=vo(e.getThemeId()),d=e.getRotationSpeed();const g=new Wg(p,u);g.setRotationSensitivity(Rl[d]),c.setMuted(e.isMuted());const v=e.getLastLevelKey();let m=Math.max(0,v?Lt.findIndex(z=>z.key===v):0),f=0,y=0,T=!1,S=!1,R=!1,L=0,A=performance.now(),P=performance.now(),b=performance.now(),M=!1;const I=()=>{b=performance.now(),L=0,M&&(M=!1,g.setIdleHintTile(null))},H=()=>{U.update(n.getSnapshot(),m,e.getCompletedLevelKeys(),e.getLevelMedals()),U.updateTimer(i.getRemainingSec(),i.getLimitSec(),Yn.warningThresholdSec)},B=(z,N)=>{i.configure(z??null),U.hideTimeout(),i.start(),U.updateTimer(i.getRemainingSec(),i.getLimitSec(),Yn.warningThresholdSec)},X=(z,N=!1)=>{R=!1,U.setPaused(!1),m=(z+Lt.length)%Lt.length;const Z=Lt[m];e.setLastLevelKey(Z.key),f=0,y=0,g.setComboLevel(0),I(),n.loadLevel(Z);const te=n.getSnapshot();N?(T=!0,i.configure(null),r.reset(),U.updateTimer(null,null,Yn.warningThresholdSec),U.hideHint(),U.hideCombo(),g.transitionToLevel(Z,te,()=>{T=!1,B(Z.timeLimitSec),r.start(),P=performance.now(),H(),A=performance.now(),b=performance.now(),c.playLevelReveal(),h.light(),m===0?U.showHint(u==="luminous"?"Touche une plaque pour libérer le cube":"Touche une plaque pour libérer le noyau"):Z.id===16?U.showHint("Les butées néon bloquent la face voisine",6500):Z.id===31?U.showHint("Clé d’énergie : retire la plaque clé pour déverrouiller le cadenas",6500):Z.id===101?U.showHint("Blindage ×2 : touche deux fois pour briser le bouclier",6500):Z.id===116?U.showHint("Plaques Jumelles ∞ : libère-en une pour déclencher sa jumelle",6500):Z.id===131&&U.showHint("Mode Rush ⚡ : chaque plaque éjectée ajoute +1.5s !",6500)})):(T=!1,B(Z.timeLimitSec),r.start(),P=performance.now(),A=performance.now(),g.loadLevel(Z,te,!1),H(),m===0?U.showHint(u==="luminous"?"Touche une plaque pour libérer le cube":"Touche une plaque pour libérer le noyau"):Z.id===16?U.showHint("Les butées néon bloquent la face voisine",6500):Z.id===31?U.showHint("Clé d’énergie : retire la plaque clé pour déverrouiller le cadenas",6500):Z.id===101?U.showHint("Blindage ×2 : touche deux fois pour briser le bouclier",6500):Z.id===116?U.showHint("Plaques Jumelles ∞ : libère-en une pour déclencher sa jumelle",6500):Z.id===131?U.showHint("Mode Rush ⚡ : chaque plaque éjectée ajoute +1.5s !",6500):U.hideHint())},U=new i0(Lt,{onUndo:()=>{if(T||R||i.isExpired())return;c.unlock(),I();const z=n.undo();z.undoneTileId&&(f=0,g.setComboLevel(0),g.applyUndo(z),c.playUndo(),h.light(),H())},onReset:()=>{if(T)return;R=!1,U.setPaused(!1),c.unlock(),U.cancelVictoryFlow(),f=0,y=0,g.setComboLevel(0),U.hideCombo(),I();const z=Lt[m],N=n.reset();B(z.timeLimitSec),r.start(),P=performance.now(),A=performance.now(),g.loadLevel(z,N,!0),c.playUndo(),h.light(),H()},onRequestHint:()=>{if(T||R||i.isExpired()||n.getSnapshot().completed)return;c.unlock(),b=performance.now();const N=Lt[m].plates.filter(le=>n.isTileFree(le.id));if(N.length===0)return;const Z=N.find(le=>g.getTileCameraHint(le.id).facingCamera),te=Z??N[0];if(g.setIdleHintTile(te.id),M=!0,c.playClick(0),h.light(),!Z){const le=g.getTileCameraHint(te.id),Ee={droite:"Indice : tourne pour voir la face droite",gauche:"Indice : tourne pour voir la face gauche",haut:"Indice : tourne pour voir le dessus",bas:"Indice : tourne pour voir le dessous",arriere:"Indice : fais tourner le cube"};U.showHint(Ee[le.side],3e3)}},onNextLevel:()=>{T||(c.unlock(),X(m+1,!0))},onSelectLevel:z=>{T||(c.unlock(),X(z,!0))},onSelectAppearance:z=>{z!==u&&(u=z,e.setAppearance(z),U.setAppearance(z),T||g.setAppearance(z,n.getSnapshot()),c.unlock(),c.playClick(0),h.light())},onSelectTheme:z=>{z!==p.id&&(p=vo(z),e.setThemeId(p.id),U.setTheme(p.id),T||g.setTheme(p,n.getSnapshot()),c.unlock(),c.playClick(0),h.light())},onSelectRotationSpeed:z=>{z!==d&&(d=z,e.setRotationSpeed(z),U.setRotationSpeed(z),g.setRotationSensitivity(Rl[z]),c.unlock(),c.playClick(0),h.light())},onContinueExtraTime:()=>{R=!1,U.setPaused(!1),c.unlock(),i.addTime(Yn.extraTimeSec),A=performance.now(),I(),U.hideTimeout(),U.updateTimer(i.getRemainingSec(),i.getLimitSec(),Yn.warningThresholdSec),c.playExtraTime(),h.light()},onOpenLeaderboard:z=>{const N=Lt[m];U.setLeaderboardLoading(N.id,z),z==="level"?o.getLevelLeaderboard(N.key,10).then(({entries:Z,mode:te})=>{U.renderLevelLeaderboard(N.id,Z,l.id,l.username,te)}):o.getGlobalLeaderboard(20).then(({entries:Z,mode:te})=>{U.renderGlobalLeaderboard(Z,l.id,l.username,te)})},onRenamePlayer:z=>{const N=fo(z);if(!N.valid){U.showUsernameFeedback(N.error,!0);return}if(N.cleaned===l.username){U.showUsernameFeedback("Pseudo déjà actif",!1);return}l={...l,username:N.cleaned},e.setPlayerProfile(l),U.setPlayerUsername(l.username),U.showUsernameFeedback("Pseudo mis à jour !",!1),o.updateUsername(l)},onTogglePause:()=>{c.unlock(),$(!R),c.playClick(0),h.light()},onDrawerToggle:z=>{S=z,z?(r.tick((performance.now()-P)/1e3),P=performance.now(),i.pause(),r.pause()):(b=performance.now(),!R&&!T&&!n.getSnapshot().completed&&(A=performance.now(),P=performance.now(),i.resume(),r.resume()))},onToggleMute:()=>{const z=!c.isMuted();c.setMuted(z),e.setMuted(z),U.setMuted(z),z||(c.unlock(),c.playClick(0))}});function $(z){if(z){if(R||T||i.isExpired()||n.getSnapshot().completed)return;r.tick((performance.now()-P)/1e3),P=performance.now(),i.pause(),r.pause(),R=!0;const N=String(Lt[m].id).padStart(2,"0"),Z=i.getRemainingSec(),te=Z!==null?`Niveau ${N} · ${Il(Z)} restant`:`Niveau ${N} · Chrono en pause`;U.setPaused(!0,te)}else{if(!R)return;R=!1,U.setPaused(!1),b=performance.now(),!S&&!document.hidden&&!T&&!n.getSnapshot().completed&&(A=performance.now(),P=performance.now(),i.resume(),r.resume())}}U.setMuted(c.isMuted()),U.setAppearance(u),U.setTheme(p.id),U.setRotationSpeed(d),U.setPlayerUsername(l.username),g.setOnTileTap(z=>{var Ee;if(T||R||i.isExpired())return;c.unlock();const N=n.pushTile(z);if(N.status==="ignored")return;let Z=0;if(N.status==="pushed"&&N.levelCompleted&&(r.tick((performance.now()-P)/1e3),P=performance.now(),i.stop(),r.stop(),Z=r.getElapsedMs()),g.applyPush(N),N.status==="blocked"){if(f=0,g.setComboLevel(0),L+=1,c.playBlocked(),h.blocked(),N.reason==="energy-lock"){const Pe=g.getTileCameraHint(N.blockerId);if(Pe.facingCamera)U.showHint("Verrou d'énergie — retire d'abord la plaque clé correspondante",3e3);else{const Y={droite:"Verrou d'énergie — retire d'abord la clé sur la face droite",gauche:"Verrou d'énergie — retire d'abord la clé sur la face gauche",haut:"Verrou d'énergie — retire d'abord la clé sur le dessus",bas:"Verrou d'énergie — retire d'abord la clé sur le dessous",arriere:"Verrou d'énergie — tourne le cube pour trouver la clé"};U.showHint(Y[Pe.side],3200)}}else if(N.crossEdge){const Pe=g.getTileCameraHint(N.blockerId);if(Pe.facingCamera)Lt[m].id===16&&U.showHint("Bloquée par une butée néon sur la face voisine",2800);else{const Y={droite:"Bloquée sur le bord — tourne pour voir la face droite",gauche:"Bloquée sur le bord — tourne pour voir la face gauche",haut:"Bloquée sur le bord — tourne pour voir le dessus",bas:"Bloquée sur le bord — tourne pour voir le dessous",arriere:"Bloquée derrière ce bord — fais tourner le cube"};U.showHint(Y[Pe.side],3200)}}else m<=2&&U.showHint("Bloquée — enlève d'abord l'obstacle devant",2800);U.hideCombo();return}I(),U.hideHint();const te=performance.now();if(f=te-y<u0?Math.min(7,f+1):0,y=te,g.setComboLevel(f),f>=2&&U.showCombo(f+1),N.status==="cracked"){c.playArmorCrack(),h.armorCrack(),H();return}const le=Lt[m];if(le.rushBonusSec&&!N.levelCompleted){const Pe=1+(((Ee=N.linkedRemovedIds)==null?void 0:Ee.length)??0),Y=le.rushBonusSec*Pe;i.addTime(Y),A=te,U.flashTimerBonus(Y),c.playTimeBonus()}if(N.levelCompleted){const Pe=Lt[m],Y=n.getSnapshot(),ee=Uc(Pe,Z);e.markLevelCompleted(Pe.key),e.recordLevelMedal(Pe.key,ee),c.playVictory(),c.playMedalFanfare(ee),h.victory(),H(),o.submitScore({profile:l,levelKey:Pe.key,levelId:Pe.id,plateCount:Pe.plates.length,timeMs:Z,moves:Y.moveCount});return}else N.linkedRemovedIds&&N.linkedRemovedIds.length>0?(c.playClick(f),c.playTwinChain(),h.twinChain()):N.unlockedLockIds.length>0?(c.playClick(f),c.playKeyUnlock(),h.keyUnlock(),N.faceCompleted&&Lt[m].id===3&&n.getSnapshot().remainingOut===1&&U.showHint("Fais glisser pour tourner le cube")):N.faceCompleted?(c.playClick(f),c.playFaceComplete(),h.faceComplete(),Lt[m].id===3&&n.getSnapshot().remainingOut===1&&U.showHint("Fais glisser pour tourner le cube")):(c.playClick(f),h.light());H()}),document.addEventListener("visibilitychange",()=>{document.hidden?(r.tick((performance.now()-P)/1e3),P=performance.now(),i.pause(),r.pause()):(b=performance.now(),!R&&!S&&!T&&!n.getSnapshot().completed&&(A=performance.now(),P=performance.now(),i.resume(),r.resume()))}),document.addEventListener("keydown",z=>{var N;if(z.key==="Escape"&&R){const Z=(N=document.activeElement)==null?void 0:N.tagName;Z!=="INPUT"&&Z!=="TEXTAREA"&&$(!1)}}),window.setInterval(()=>{var le;const z=performance.now(),N=Math.min(.25,(z-A)/1e3),Z=Math.max(0,(z-P)/1e3);if(A=z,P=z,T)return;r.tick(Z);const te=i.tick(N);if(i.isTimed()&&U.updateTimer(i.getRemainingSec(),i.getLimitSec(),Yn.warningThresholdSec),te){const Ee=n.getSnapshot();Ee.completed||(c.playTimeout(),h.blocked(),U.showTimeout(Ee.remainingOut,Yn.extraTimeSec))}else if(!R&&!S&&!i.isExpired()&&!document.hidden&&!M){const Ee=d0(Lt[m].id),Pe=L>=3?Math.min(Ee,6e3):Ee;if(z-b>=Pe&&!n.getSnapshot().completed){const ee=((le=Lt[m].plates.find(ge=>n.isTileFree(ge.id)))==null?void 0:le.id)??null;ee&&(g.setIdleHintTile(ee),M=!0)}}},100),g.mount(t,()=>c.unlock()),X(m)}const p0=!0;p0&&"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});l0(()=>{const s=new Qg;c0(s,e=>f0(e,s))});
