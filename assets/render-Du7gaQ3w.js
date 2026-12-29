var hi=Object.defineProperty;var ui=(s,e,t)=>e in s?hi(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var d=(s,e,t)=>ui(s,typeof e!="symbol"?e+"":e,t);import{S as he,D as mi,R as di,a as rt,L as pi,b as fi,M as k,P as pe,B as ue,V as b,c as ke,d as qa,A as X,e as xo,f as nt,C as D,N as Cs,g as xe,h as bt,Q as Be,E as oe,F as vi,i as Ps,j as Yt,k as U,l as Ct,m as z,n as As,o as gi,p as Es,q as wi,r as I,s as He,t as yi,I as ha,u as Fe,v as Jo,w as ua,x as Te,O as bi,y as Mi,z as Fi,G as Ye,H as xi,J as st,K as it,T as ja,U as Ua,W as Ds,X as ht,Y as ut,Z as Si,_ as Xt,$ as Ya,a0 as Ti,a1 as ki,a2 as Ci,a3 as ma,a4 as da,a5 as pa,a6 as Pi,a7 as $t,a8 as Ai,a9 as Ei,aa as Di,ab as Bi,ac as Ri,ad as Ii,ae as Bs,af as Li,ag as zi,ah as Gi}from"./three-Brgij0XT.js";const fa=["PZ","NZ","PX","NX","PY","NY"],De={PZ:{right:[1,0,0],up:[0,1,0],normal:[0,0,1]},NZ:{right:[-1,0,0],up:[0,1,0],normal:[0,0,-1]},PX:{right:[0,0,-1],up:[0,1,0],normal:[1,0,0]},NX:{right:[0,0,1],up:[0,1,0],normal:[-1,0,0]},PY:{right:[1,0,0],up:[0,0,-1],normal:[0,1,0]},NY:{right:[1,0,0],up:[0,0,1],normal:[0,-1,0]}};function zo(s,e){return s[0]*e[0]+s[1]*e[1]+s[2]*e[2]}function mt(s,e){return[s[0]*e,s[1]*e,s[2]*e]}function Nt(s,e){return[s[0]+e[0],s[1]+e[1],s[2]+e[2]]}function Oi(s){for(const e of fa){const t=De[e].normal;if(t[0]===s[0]&&t[1]===s[1]&&t[2]===s[2])return e}throw new Error(`No face matching normal [${s.join(", ")}]`)}function ea(s){return`${s.face}:${s.row}:${s.col}`}function _e(s){const e=s.split(":");if(e.length!==3)throw new Error(`Invalid TileId: ${s}`);const t=e[0];if(!(t in De))throw new Error(`Invalid face in TileId: ${s}`);const o=Number(e[1]),a=Number(e[2]);if(!Number.isInteger(o)||!Number.isInteger(a))throw new Error(`Invalid coordinates in TileId: ${s}`);return{face:t,row:o,col:a}}function Hi(s,e){try{const{row:t,col:o}=_e(e);return t>=0&&t<s&&o>=0&&o<s}catch{return!1}}function _i(s){const e=[];for(const t of fa)for(let o=0;o<s;o++)for(let a=0;a<s;a++)e.push(ea({face:t,row:o,col:a}));return e}function ll(s,e){const{face:t,row:o,col:a}=_e(e),i=De[t],r=(a+.5)/s*2-1,n=1-(o+.5)/s*2;return Nt(Nt(i.normal,mt(i.right,r)),mt(i.up,n))}function Wi(s,e){const t=De[s];switch(e){case"UP":return t.up;case"DOWN":return mt(t.up,-1);case"LEFT":return mt(t.right,-1);case"RIGHT":return t.right}}function Pt(s,e,t){const{face:o,row:a,col:i}=_e(e),r=Wi(o,t);let n=a,c=i;if(t==="UP"&&(n-=1),t==="DOWN"&&(n+=1),t==="LEFT"&&(c-=1),t==="RIGHT"&&(c+=1),n>=0&&n<s&&c>=0&&c<s)return{tileId:ea({face:o,row:n,col:c}),crossesEdge:!1,edgeDirection:r};const h=De[o],u=Oi(r),m=De[u],p=(i+.5)/s*2-1,v=1-(a+.5)/s*2,f=Nt(mt(h.right,p),mt(h.up,v)),g=Nt(f,mt(r,-zo(f,r))),F=1-1/s,y=Nt(g,mt(h.normal,F)),M=zo(y,m.right),x=zo(y,m.up),C=Math.max(0,Math.min(s-1,Math.floor((M+1)/2*s))),P=Math.max(0,Math.min(s-1,Math.floor((1-x)/2*s)));return{tileId:ea({face:u,row:P,col:C}),crossesEdge:!0,edgeDirection:r}}function va(s,e,t){const{face:o}=_e(e),a=[];let i=e;for(let r=0;r<s;r++){const n=Pt(s,i,t);if(n.crossesEdge||_e(n.tileId).face!==o)break;a.push(n.tileId),i=n.tileId}return a}function Rs(s,e,t){const o=va(s,e,t),a=o.length>0?o[o.length-1]:e,i=Pt(s,a,t);return{edgeTileId:a,wrappedTileId:i.tileId}}function Vi(s,e,t){return Pt(s,e,t).crossesEdge}const Ni=["UP","DOWN","LEFT","RIGHT"];function ga(s,e,t){var r,n;if(((r=e.energyLink)==null?void 0:r.role)==="lock"){for(const c of t.values())if(c.id!==e.id&&((n=c.energyLink)==null?void 0:n.role)==="key"&&c.energyLink.pairId===e.energyLink.pairId)return{blockerId:c.id,crossEdge:!1,reason:"energy-lock"}}if(!e.turbo){for(const c of va(s,e.id,e.dir))if(t.has(c))return{blockerId:c,crossEdge:!1,reason:"ray"}}const{edgeTileId:o,wrappedTileId:a}=Rs(s,e.id,e.dir),i=t.get(a);if(i!=null&&i.guardDir){const c=Pt(s,a,i.guardDir);if(c.crossesEdge&&c.tileId===o)return{blockerId:a,crossEdge:!0,reason:"edge-guard"}}return null}function Is(s,e,t){return e.turbo?va(s,e.id,e.dir).filter(o=>t.has(o)):[]}function qi(s,e){const t=new Map(e),o=new Set([...e.values()].filter(a=>a.frozen).map(a=>a.id));for(let a=!0;a&&t.size>0;){a=!1;for(const i of[...t.values()]){if(!t.has(i.id)||o.has(i.id)||ga(s,i,t))continue;const r=[i.id,...Is(s,i,t)];for(const n of r)t.delete(n);for(const n of r)for(const c of Ni){const h=Pt(s,n,c);h.crossesEdge||o.delete(h.tileId)}a=!0}}return t.size===0}function cl(s){const e=[];s.size!==2&&s.size!==3&&s.size!==4&&e.push(`Unsupported cube size: ${String(s.size)}`),s.plates.length===0&&e.push("Level must contain at least one plate.");const t=new Map,o=new Map,a=new Map;let i=0,r=0;for(const m of s.plates){if(!Hi(s.size,m.id)){e.push(`Plate "${m.id}" is out of bounds for size ${s.size}.`);continue}if(t.has(m.id)){e.push(`Duplicate plate "${m.id}".`);continue}m.guardDir&&(Vi(s.size,m.id,m.guardDir)||e.push(`Plate "${m.id}" guardDir "${m.guardDir}" is not on a cube boundary edge.`),m.guardDir===m.dir&&e.push(`Plate "${m.id}" guardDir cannot equal slide dir "${m.dir}".`)),m.energyLink&&(m.energyLink.pairId!==1&&m.energyLink.pairId!==2&&e.push(`Plate "${m.id}" has an unsupported energy pair.`),m.energyLink.role==="key"?o.set(m.energyLink.pairId,(o.get(m.energyLink.pairId)??0)+1):(a.set(m.energyLink.pairId,(a.get(m.energyLink.pairId)??0)+1),i+=1)),m.armor!==void 0&&(m.armor!==2?e.push(`Plate "${m.id}" has unsupported armor value "${String(m.armor)}".`):r+=1),m.turbo&&(m.energyLink||m.armor!==void 0||m.frozen||m.pivot)&&e.push(`Turbo "${m.id}" cannot be locked, a key, armored, frozen or turning.`),t.set(m.id,m)}for(const m of[1,2]){const p=o.get(m)??0,v=a.get(m)??0;p>1&&e.push(`Energy pair ${m} has ${p} keys (expected at most 1).`),(p>0&&v===0||v>0&&p===0)&&e.push(`Energy pair ${m} must have matching key and lock plates.`)}if(e.length>0)return{valid:!1,errors:e,initialFreeCount:0,maxChainDepth:0,crossEdgeGuardCount:0,energyLockCount:0,armoredCount:0,turboCount:0};const n=new Set;for(const m of t.values()){const{edgeTileId:p,wrappedTileId:v}=Rs(s.size,m.id,m.dir),f=t.get(v);if(f!=null&&f.guardDir){const g=Pt(s.size,v,f.guardDir);g.crossesEdge&&g.tileId===p&&n.add(f.id)}}const c=new Map(t);let h=0,u=0;for(;c.size>0;){const m=[];for(const p of c.values())ga(s.size,p,c)===null&&m.push(p.id);if(m.length===0){e.push("Level contains a blocking deadlock/cycle and is unsolvable.");break}h+=1,h===1&&(u=m.length);for(const p of m){const v=c.get(p);if(v)for(const f of Is(s.size,v,c))c.delete(f);c.delete(p)}}return e.length===0&&s.plates.some(m=>m.frozen)&&!qi(s.size,t)&&e.push("Some ice never melts."),{valid:e.length===0,errors:e,initialFreeCount:u,maxChainDepth:h,crossEdgeGuardCount:n.size,energyLockCount:i,armoredCount:r,turboCount:s.plates.filter(m=>m.turbo).length}}const Go={},hl="porcelain-cyan",ji={color:"#FF2B3D",emissive:"#FF0A22"};function Ui(s){return s.show||s.isRed?{color:s.barrierColor,emissive:s.barrierEmissive}:ji}const dt={id:"porcelain-cyan",name:"Porcelaine & Cyan",isLightSurface:!0,hasCarbonWeave:!1,backgroundTop:"#070B14",backgroundBottom:"#101828",chassisColor:"#121824",chassisRoughness:.28,chassisMetalness:.65,frameTrimColor:"#253248",frameTrimEmissive:"#00B8FF",tileInTint:"#C5D0DF",facePalette:{PZ:"#006BB5",PX:"#006BB5",NX:"#006BB5",PY:"#006BB5",NY:"#006BB5",NZ:"#006BB5"},corePrimary:"#24E6FF",coreSecondary:"#0088FF",coreDeep:"#041E3A",plateMetalColor:"#F2F6FC",neutralPlateColor:"#C5D0DF",tileRoughness:.46,tileMetalness:0,neutralRoughness:.62,tileClearcoat:.12,tileClearcoatRoughness:.42,arrowEmissiveIntensity:.95,arrowMetalness:.12,barrierColor:"#FF9500",barrierEmissive:"#FF5E00",rimOpacity:0,emissiveIntensityOut:.04,emissiveIntensityIn:0,latchBodyColor:"#1D2534",latchTipEmissive:1,faceGlowColor:"#24E6FF"},Yi={...dt,id:"porcelain-gold",name:"Porcelaine & Rose",backgroundTop:"#0D0716",backgroundBottom:"#1B0928",frameTrimColor:"#00B8FF",frameTrimEmissive:"#00D4FF",facePalette:{PZ:"#E6199E",PX:"#E6199E",NX:"#E6199E",PY:"#E6199E",NY:"#E6199E",NZ:"#E6199E"},turboColor:"#0A6CFF",corePrimary:"#FF5CE1",coreSecondary:"#D624B8",coreDeep:"#3D0738",barrierColor:"#00B8FF",barrierEmissive:"#00D8FF",faceGlowColor:"#FF5CE1"},Xi={...dt,id:"jade-cyber",name:"Porcelaine & Jade",backgroundTop:"#060D0D",backgroundBottom:"#0B1918",frameTrimEmissive:"#3BFFB8",facePalette:{PZ:"#058F5E",PX:"#058F5E",NX:"#058F5E",PY:"#058F5E",NY:"#058F5E",NZ:"#058F5E"},corePrimary:"#3BFFB8",coreSecondary:"#14B88A",coreDeep:"#04261E",barrierColor:"#FFAE38",barrierEmissive:"#FF8C14",faceGlowColor:"#3BFFB8"},$i={...dt,id:"carbon-magma",isRed:!0,name:"Porcelaine & Rubis",arrowEmissiveIntensity:.78,backgroundTop:"#0E0608",backgroundBottom:"#1C0A0F",frameTrimEmissive:"#FF2A3C",facePalette:{PZ:"#E0182C",PX:"#E0182C",NX:"#E0182C",PY:"#E0182C",NY:"#E0182C",NZ:"#E0182C"},corePrimary:"#FF2A3C",coreSecondary:"#C80D24",coreDeep:"#36060C",barrierColor:"#2EEBFF",barrierEmissive:"#00C8FF",faceGlowColor:"#FF2A3C"},Ls={...dt,id:"royal-gold",name:"Obsidienne Pure",isLightSurface:!1,hasCarbonWeave:!0,backgroundTop:"#030406",backgroundBottom:"#0A0C12",chassisColor:"#07080C",frameTrimColor:"#2A303E",frameTrimEmissive:"#FFFFFF",plateMetalColor:"#13161E",neutralPlateColor:"#0D1017",tileInTint:"#11141C",tileRoughness:.42,tileMetalness:.25,arrowEmissiveIntensity:1.15,rimOpacity:.28,facePalette:{PZ:"#FFFFFF",PX:"#FFFFFF",NX:"#FFFFFF",PY:"#FFFFFF",NY:"#FFFFFF",NZ:"#FFFFFF"},corePrimary:"#FFFFFF",coreSecondary:"#DCE8FF",coreDeep:"#1E2433",barrierColor:"#FFFFFF",barrierEmissive:"#E8F2FF",faceGlowColor:"#FFFFFF"},Zi={...Ls,id:"prestige-bicolor",isRed:!0,name:"Blanc / Carbone",isLightSurface:!1,hasCarbonWeave:!1,platePattern:"split-bicolor",backgroundTop:"#0B070C",backgroundBottom:"#1B0D14",frameTrimColor:"#4A1A26",frameTrimEmissive:"#FF2A4B",plateMetalColor:"#F2F6FC",neutralPlateColor:"#242A36",tileInTint:"#242A36",tileRoughness:.32,tileMetalness:.2,tileClearcoat:.4,facePalette:{PZ:"#FF2A4B",PX:"#FF2A4B",NX:"#FF2A4B",PY:"#FF2A4B",NY:"#FF2A4B",NZ:"#FF2A4B"},corePrimary:"#FF2A4B",coreSecondary:"#FFD54F",coreDeep:"#3A0610",barrierColor:"#00E5FF",barrierEmissive:"#00B8FF",faceGlowColor:"#FF2A4B"},we=s=>({PZ:s,PX:s,NX:s,PY:s,NY:s,NZ:s}),zs={...dt,isLightSurface:!1,plateMetalColor:"#FFFFFF",neutralPlateColor:"#FFFFFF",tileMetalness:0,rimOpacity:0},Zt={...dt,plateMetalColor:"#FFFFFF",neutralPlateColor:"#FFFFFF",tileMetalness:0,rimOpacity:0},Ki={...Zt,id:"magma",name:"Magma",show:"magma",stone:"rock",isLightSurface:!1,backgroundTop:"#120605",backgroundBottom:"#220B07",chassisColor:"#1A0B08",frameTrimColor:"#3A150C",frameTrimEmissive:"#FF5A1A",facePalette:we("#FFB36B"),corePrimary:"#FF4A14",coreSecondary:"#D81E04",coreDeep:"#2A0603",tileClearcoat:.12,tileEnvIntensity:.5,barrierColor:"#2EC8FF",barrierEmissive:"#0A7BFF",wall:"crystal",faceGlowColor:"#FF5A1A"},Qi={...Zt,id:"shadow",name:"Ombre",show:"shadow",stone:"shadow",isLightSurface:!1,backgroundTop:"#0A0716",backgroundBottom:"#140A2C",chassisColor:"#120A22",frameTrimColor:"#2A1650",frameTrimEmissive:"#8A3DFF",facePalette:we("#C9A6FF"),corePrimary:"#8A3DFF",coreSecondary:"#5A16E0",coreDeep:"#12062C",tileClearcoat:1,tileClearcoatRoughness:.05,tileEnvIntensity:1.1,barrierColor:"#F6F02A",barrierEmissive:"#C99A00",wall:"bolt",faceGlowColor:"#8A3DFF"},Ji={...Zt,id:"chrono",name:"Chrono",show:"chrono",stone:"steel",isLightSurface:!1,backgroundTop:"#0D0E12",backgroundBottom:"#1A1511",chassisColor:"#2A2118",frameTrimColor:"#4A3518",frameTrimEmissive:"#C98A2E",facePalette:we("#FFC46B"),corePrimary:"#B87A28",coreSecondary:"#7A4A12",coreDeep:"#0C0906",tileMetalness:.75,tileClearcoat:0,tileEnvIntensity:2.6,barrierColor:"#3CC4FF",barrierEmissive:"#0A6CFF",wall:"tube",faceGlowColor:"#FF9A2E"},We={...Zt,isLightSurface:!1,tileClearcoat:0,tileEnvIntensity:2.6},er={...We,id:"ranked-silver",name:"Argent Ranked",show:"silver",stone:"silver",backgroundTop:"#0A0D12",backgroundBottom:"#121922",chassisColor:"#1E252E",frameTrimColor:"#4A5663",frameTrimEmissive:"#8FC9EE",facePalette:we("#CFEFFF"),corePrimary:"#7FB4D6",coreSecondary:"#3E7FA8",coreDeep:"#060A0F",tileMetalness:.75,barrierColor:"#FF9A3C",barrierEmissive:"#FF4A08",wall:"ember-steel",faceGlowColor:"#7FB4D6"},tr={...We,id:"ranked-gold",name:"Or Ranked",show:"gold",stone:"gold",backgroundTop:"#0D0A04",backgroundBottom:"#1C1408",chassisColor:"#2E1F08",frameTrimColor:"#5C4514",frameTrimEmissive:"#FFC23C",facePalette:we("#FFE2A0"),corePrimary:"#D9982A",coreSecondary:"#8A5410",coreDeep:"#120A02",tileMetalness:.8,barrierColor:"#3C8CFF",barrierEmissive:"#0A3CFF",wall:"spark-gold",faceGlowColor:"#D9982A"},or={...We,id:"ranked-platinum",name:"Platine Ranked",show:"platinum",stone:"platinum",backgroundTop:"#050E0C",backgroundBottom:"#0B1E1A",chassisColor:"#12302A",frameTrimColor:"#264A42",frameTrimEmissive:"#46F3B2",facePalette:we("#C9FFEE"),corePrimary:"#3FCBA0",coreSecondary:"#1E8F78",coreDeep:"#03130F",tileMetalness:.75,barrierColor:"#FF8A3C",barrierEmissive:"#FF3C08",wall:"ember-jade",faceGlowColor:"#3FCBA0"},ar={...We,id:"ranked-diamond",name:"Diamant Ranked",show:"diamond",stone:"diamond",backgroundTop:"#040B16",backgroundBottom:"#0A1C33",chassisColor:"#142A44",frameTrimColor:"#3A5A7E",frameTrimEmissive:"#8FD4FF",facePalette:we("#D6F2FF"),corePrimary:"#7FCBFF",coreSecondary:"#2F7FE0",coreDeep:"#030C1C",tileMetalness:0,barrierColor:"#FF3848",barrierEmissive:"#D00020",wall:"ruby",faceGlowColor:"#7FCBFF"},sr={...We,id:"ranked-grandmaster",name:"Grand Maître",show:"master",stone:"master",backgroundTop:"#0C0616",backgroundBottom:"#190B2C",chassisColor:"#1E0F30",frameTrimColor:"#5A3A14",frameTrimEmissive:"#D9A44A",facePalette:we("#FFE0A0"),corePrimary:"#9A5CFF",coreSecondary:"#5A1FD0",coreDeep:"#0C0420",tileMetalness:.55,barrierColor:"#3CF0F0",barrierEmissive:"#009CC8",wall:"bolt-gold",faceGlowColor:"#9A5CFF"},ir={...We,id:"prestige-titanium",name:"Titane Prestige",show:"titanium",stone:"titanium",backgroundTop:"#090C12",backgroundBottom:"#151B26",chassisColor:"#1C222E",frameTrimColor:"#516075",frameTrimEmissive:"#A9C4FF",facePalette:we("#E6EEFF"),corePrimary:"#8FA8DC",coreSecondary:"#4A62A8",coreDeep:"#070A14",tileMetalness:.75,barrierColor:"#FF2A4B",barrierEmissive:"#FF0033",wall:"spark-steel",faceGlowColor:"#8FA8DC"},rr={...We,id:"prestige-solar",name:"Ambre Solaire",show:"amber",stone:"amber",backgroundTop:"#110804",backgroundBottom:"#241108",chassisColor:"#2E1505",frameTrimColor:"#6E3B1E",frameTrimEmissive:"#FF8C1A",facePalette:we("#FFE2A8"),corePrimary:"#FF9A2E",coreSecondary:"#D95A08",coreDeep:"#1A0800",tileMetalness:0,barrierColor:"#3C8CFF",barrierEmissive:"#0A3CFF",wall:"spark-gold",faceGlowColor:"#FF9E2C"},nr={...We,id:"cyber-neon",name:"Néon Cyber",show:"neon",stone:"neon",backgroundTop:"#040A12",backgroundBottom:"#081726",chassisColor:"#06141C",frameTrimColor:"#1B4A5E",frameTrimEmissive:"#00E5FF",facePalette:we("#C9FCFF"),corePrimary:"#22D8F0",coreSecondary:"#0880B0",coreDeep:"#02141C",tileMetalness:0,barrierColor:"#FF2A4B",barrierEmissive:"#FF0033",wall:"spark-steel",faceGlowColor:"#22D8F0"},lr={...We,id:"galaxy",name:"Galaxie",show:"galaxy",stone:"galaxy",backgroundTop:"#04040E",backgroundBottom:"#0B0A22",chassisColor:"#0C0C22",frameTrimColor:"#2A2C52",frameTrimEmissive:"#8FA0FF",facePalette:we("#E6E8FF"),corePrimary:"#8088F0",coreSecondary:"#4A3CC0",coreDeep:"#04030E",tileMetalness:0,barrierColor:"#FFB02E",barrierEmissive:"#FF7A00",wall:"spark-gold",faceGlowColor:"#8088F0"},cr={...We,id:"prestige-jungle",name:"Jungle",show:"jungle",stone:"jungle",backgroundTop:"#050D07",backgroundBottom:"#0C1C10",chassisColor:"#14220F",frameTrimColor:"#4A3414",frameTrimEmissive:"#B8F04A",facePalette:we("#ECFFB8"),corePrimary:"#6CC83A",coreSecondary:"#2F7A24",coreDeep:"#030D05",tileMetalness:.6,barrierColor:"#FF3B34",barrierEmissive:"#E00018",wall:"spark-gold",faceGlowColor:"#6CC83A"},hr={...We,id:"prestige-prism",name:"Prisme",show:"prism",stone:"prism",backgroundTop:"#0A0A14",backgroundBottom:"#171628",chassisColor:"#3A3A52",frameTrimColor:"#8A8CB0",frameTrimEmissive:"#FFFFFF",facePalette:we("#FFFFFF"),corePrimary:"#C8CCF4",coreSecondary:"#8A8CD8",coreDeep:"#0A0A16",tileMetalness:0,barrierColor:"#FF2A4B",barrierEmissive:"#FF0033",wall:"spark-steel",faceGlowColor:"#C8CCF4"},ur={...zs,id:"candy",name:"Bonbon",matter:"candy",backgroundTop:"#10143A",backgroundBottom:"#2B1147",chassisColor:"#3A1034",frameTrimColor:"#8A2B5B",frameTrimEmissive:"#FF6FAE",facePalette:we("#FFFFFF"),corePrimary:"#FF6FAE",coreSecondary:"#FFB347",coreDeep:"#2A1048",tileClearcoat:1,tileClearcoatRoughness:.03,tileEnvIntensity:1.1,arrowEmissiveIntensity:.85,barrierColor:"#9BFF5C",barrierEmissive:"#4BE01E",faceGlowColor:"#FF6FAE"},mr={...Zt,id:"ice",name:"Gelé",show:"ice",stone:"ice",isLightSurface:!1,backgroundTop:"#06121F",backgroundBottom:"#0C2136",chassisColor:"#12354F",frameTrimColor:"#2D6C93",frameTrimEmissive:"#6FDCFF",facePalette:we("#D6F5FF"),corePrimary:"#4FC8FF",coreSecondary:"#1E7BFF",coreDeep:"#04182C",tileClearcoat:.12,tileClearcoatRoughness:.4,tileEnvIntensity:.6,barrierColor:"#FF3B34",barrierEmissive:"#E00018",wall:"ember",faceGlowColor:"#7FE3FF"},dr={...zs,id:"water",name:"Eau",matter:"water",backgroundTop:"#03111C",backgroundBottom:"#06283A",chassisColor:"#06293A",frameTrimColor:"#0E5A70",frameTrimEmissive:"#3FE6F5",facePalette:we("#FFFFFF"),corePrimary:"#3FDDEB",coreSecondary:"#1287C8",coreDeep:"#04202F",tileClearcoat:1,tileClearcoatRoughness:.02,tileEnvIntensity:1.3,arrowEmissiveIntensity:.85,barrierColor:"#FFB02E",barrierEmissive:"#FF7A00",faceGlowColor:"#3FDDEB"},pr=[dt,Yi,Xi,$i,Ls,er,tr,or,ar,sr,ir,Zi,cr,rr,nr,hr,Ki,Qi,Ji,lr,ur,mr,dr];function ta(s){return pr.find(e=>e.id===s)??dt}const ul="cyber-neon",fr=25,lo=(Go==null?void 0:Go.VITE_TRY_SKINS)==="1",Xa=[{id:"porcelain-cyan",nameFr:"Porcelaine & Cyan",nameEn:"Porcelain & Cyan",rarity:"base",type:"color",unlockHintFr:"Skin de base gratuit",unlockHintEn:"Free starter skin",previewSwatch:"#006BB5",accentColor:"#24E6FF"},{id:"porcelain-gold",nameFr:"Porcelaine & Rose",nameEn:"Porcelain & Rose",rarity:"base",type:"color",unlockHintFr:"Skin de base gratuit",unlockHintEn:"Free starter skin",previewSwatch:"#E6199E",accentColor:"#FF5CE1"},{id:"jade-cyber",nameFr:"Porcelaine & Jade",nameEn:"Porcelain & Jade",rarity:"base",type:"color",unlockHintFr:"Skin de base gratuit",unlockHintEn:"Free starter skin",previewSwatch:"#058F5E",accentColor:"#3BFFB8"},{id:"carbon-magma",nameFr:"Porcelaine & Rubis",nameEn:"Porcelain & Ruby",rarity:"base",type:"color",unlockHintFr:"Skin de base gratuit",unlockHintEn:"Free starter skin",previewSwatch:"#E0182C",accentColor:"#FF2A3C"},{id:"magma",nameFr:"Magma",nameEn:"Magma",rarity:"legendary",type:"special",unlockHintFr:"Des flèches gravées dans la roche, un cœur de lave qui s’éveille",unlockHintEn:"Arrows carved in rock, a heart of lava that wakes up",previewSwatch:"#3A130C",accentColor:"#FF7A1F",premium:!0},{id:"shadow",nameFr:"Ombre",nameEn:"Shadow",rarity:"legendary",type:"special",unlockHintFr:"De l’obsidienne noire et un cœur de feu violet",unlockHintEn:"Black obsidian and a heart of violet fire",previewSwatch:"#160A2E",accentColor:"#8A3DFF",premium:!0},{id:"ice",nameFr:"Gelé",nameEn:"Frozen",rarity:"legendary",type:"special",unlockHintFr:"Du givre, un cœur de feu froid, et des plaques qui volent en éclats",unlockHintEn:"Frost, a heart of cold fire, and plates that shatter",previewSwatch:"#A9E1F8",accentColor:"#7FE3FF",premium:!0},{id:"chrono",nameFr:"Chrono",nameEn:"Clockwork",rarity:"legendary",type:"special",unlockHintFr:"De l’acier riveté, et tout un mécanisme qui tourne à l’intérieur",unlockHintEn:"Riveted steel, and a whole clockwork turning inside",previewSwatch:"#6A6A70",accentColor:"#FFB24A",premium:!0},{id:"galaxy",nameFr:"Galaxie",nameEn:"Galaxy",rarity:"legendary",type:"special",unlockHintFr:"Un ciel étoilé derrière les plaques, et toute une galaxie à l’intérieur",unlockHintEn:"A starry sky behind the plates, and a whole galaxy inside",previewSwatch:"#15123A",accentColor:"#8FA0FF",premium:!0},{id:"ranked-silver",nameFr:"Argent Ranked",nameEn:"Ranked Silver",rarity:"rare",type:"special",unlockHintFr:"Ranked PvP : Atteindre Argent (1000 MMR)",unlockHintEn:"Ranked PvP: Reach Silver (1000 MMR)",previewSwatch:"#B9C1CB",accentColor:"#CFD8E8",minPeakMmr:1e3},{id:"ranked-gold",nameFr:"Or Ranked",nameEn:"Ranked Gold",rarity:"rare",type:"special",unlockHintFr:"Ranked PvP : Atteindre Or (1200 MMR)",unlockHintEn:"Ranked PvP: Reach Gold (1200 MMR)",previewSwatch:"#D1BA86",accentColor:"#FFD54F",minPeakMmr:1200},{id:"ranked-platinum",nameFr:"Platine Ranked",nameEn:"Ranked Platinum",rarity:"epic",type:"special",unlockHintFr:"Ranked PvP : Atteindre Platine (1400 MMR)",unlockHintEn:"Ranked PvP: Reach Platinum (1400 MMR)",previewSwatch:"#9CB2B8",accentColor:"#46F3B2",minPeakMmr:1400},{id:"ranked-diamond",nameFr:"Diamant Ranked",nameEn:"Ranked Diamond",rarity:"epic",type:"special",unlockHintFr:"Ranked PvP : Atteindre Diamant (1600 MMR)",unlockHintEn:"Ranked PvP: Reach Diamond (1600 MMR)",previewSwatch:"#91BEDC",accentColor:"#38E4FF",minPeakMmr:1600},{id:"ranked-grandmaster",nameFr:"Grand Maître",nameEn:"Grandmaster",rarity:"legendary",type:"special",unlockHintFr:"Ranked PvP : Atteindre Grand Maître (1800 MMR)",unlockHintEn:"Ranked PvP: Reach Grandmaster (1800 MMR)",previewSwatch:"#F2F6FC",accentColor:"#FF5CE1",minPeakMmr:1800},{id:"cyber-neon",nameFr:"Néon Cyber",nameEn:"Cyber Neon",rarity:"legendary",type:"special",unlockHintFr:"À toi tant que tu es dans le top 25 du classement général",unlockHintEn:"Yours as long as you are in the top 25 of the overall ranking",previewSwatch:"#233247",accentColor:"#00FFFF",maxRank:fr},{id:"prestige-titanium",nameFr:"Titane Prestige",nameEn:"Prestige Titanium",rarity:"rare",type:"special",unlockHintFr:"Campagne : Atteindre Prestige 1 (100 cubes)",unlockHintEn:"Campaign: Reach Prestige 1 (100 cubes)",previewSwatch:"#8D9BAE",accentColor:"#E2E8F0",minPrestige:1},{id:"prestige-jungle",nameFr:"Jungle",nameEn:"Jungle",rarity:"rare",type:"special",unlockHintFr:"Campagne : Atteindre Prestige 2 (200 cubes)",unlockHintEn:"Campaign: Reach Prestige 2 (200 cubes)",previewSwatch:"#1F5A2A",accentColor:"#B8F04A",minPrestige:2},{id:"prestige-solar",nameFr:"Ambre Solaire",nameEn:"Solar Amber",rarity:"epic",type:"special",unlockHintFr:"Campagne : Atteindre Prestige 3 (300 cubes)",unlockHintEn:"Campaign: Reach Prestige 3 (300 cubes)",previewSwatch:"#3E2A1E",accentColor:"#FF9E2C",minPrestige:3},{id:"prestige-prism",nameFr:"Prisme",nameEn:"Prism",rarity:"legendary",type:"special",unlockHintFr:"Campagne : Atteindre Prestige 10 (1000 cubes)",unlockHintEn:"Campaign: Reach Prestige 10 (1000 cubes)",previewSwatch:"#E6E6F2",accentColor:"#C8B4FF",minPrestige:10}];let Gs=[];function ml(s){Gs=s}const vr=s=>Gs.includes(s);function dl(){return[...Xa.filter(s=>!s.premium),...Xa.filter(s=>s.premium)]}function pl(s,e){return s.premium?lo||vr(s.id):s.shopExclusive?!!e.isFounder:s.minPrestige!==void 0&&e.maxPrestige<s.minPrestige&&!lo||s.minPeakMmr!==void 0&&e.peakMmr<s.minPeakMmr&&!lo?!1:s.maxRank!==void 0&&!lo?!!(e.worldRank&&e.worldRank<=s.maxRank):!0}const wa={magma:{blow:"magma",paint:0},shadow:{blow:"shadow",paint:1},ice:{blow:"ice",paint:2},chrono:{blow:"chrono",paint:3},galaxy:{blow:"galaxy",paint:1},silver:{blow:"chrono",paint:2},gold:{blow:"chrono",paint:3},platinum:{blow:"chrono",paint:4},diamond:{blow:"ice",paint:2},master:{blow:"shadow",paint:1},titanium:{blow:"chrono",paint:2},jungle:{blow:"chrono",paint:4},amber:{blow:"shadow",paint:3},neon:{blow:"shadow",paint:2},prism:{blow:"ice",paint:5}},gr=["magma","shadow","ice","chrono","galaxy"],oa=s=>!!s&&gr.includes(s),et=256,fo=(s,e,t)=>{const o=Math.sin(s*127.1+e*311.7+t*74.7)*43758.5453;return o-Math.floor(o)},go=(s,e)=>(s%e+e)%e;function wr(s,e,t,o){let a=0,i=0,r=1;for(let n=0;n<4;n+=1){const c=t*2**n,h=s*c,u=e*c,m=Math.floor(h),p=Math.floor(u),v=h-m,f=u-p,g=v*v*(3-2*v),F=f*f*(3-2*f),y=(M,x)=>fo(go(m+M,c),go(p+x,c),o+n);a+=r*((y(0,0)*(1-g)+y(1,0)*g)*(1-F)+(y(0,1)*(1-g)+y(1,1)*g)*F),i+=r,r*=.5}return a/i}function $a(s,e,t,o){const a=s*t,i=e*t,r=Math.floor(a),n=Math.floor(i);let c=9,h=9,u=0;for(let m=-1;m<=1;m+=1)for(let p=-1;p<=1;p+=1){const v=go(r+p,t),f=go(n+m,t),g=r+p+.15+fo(v,f,o)*.7-a,F=n+m+.15+fo(v,f,o+9)*.7-i,y=Math.hypot(g,F);y<c?(h=c,c=y,u=fo(v,f,o+21)):y<h&&(h=y)}return[h-c,u]}let Oe=null;function lt(){if(Oe)return Oe;const s=new Uint8Array(et*et*4);for(let e=0;e<et;e+=1)for(let t=0;t<et;t+=1){const o=t/et,a=e/et,[i,r]=$a(o,a,5,3),[n]=$a(o,a,13,5),c=(e*et+t)*4;s[c]=Math.min(255,i*255),s[c+1]=Math.min(255,Math.max(0,(wr(o,a,4,7)-.18)*1.55)*255),s[c+2]=Math.min(255,n*255),s[c+3]=r*255}return Oe=new mi(s,et,et,di),Oe.wrapS=rt,Oe.wrapT=rt,Oe.magFilter=pi,Oe.minFilter=fi,Oe.generateMipmaps=!0,Oe.anisotropy=4,Oe.needsUpdate=!0,Oe}const yr=`
  uniform mat4 uPlate;
  uniform float uHalf;
  varying vec3 vCube;
  varying vec2 vPlate;
  varying vec2 vFace;
  varying vec3 vPlateView;
  varying vec3 vAcross;
  varying vec3 vAlong;
`,br=`
  vCube = (uPlate * vec4(position, 1.0)).xyz;
  vPlate = position.xy / uHalf;
  vFace = vec2(dot(vCube, uPlate[0].xyz), dot(vCube, uPlate[1].xyz)) + position.z * 0.7;
  vAcross = normalize(normalMatrix * vec3(1.0, 0.0, 0.0));
  vAlong = normalize(normalMatrix * vec3(0.0, 1.0, 0.0));
  vPlateView = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz - position;
`,aa=`
  uniform sampler2D uMatterMap;
  uniform mat4 uPlate;
  uniform float uTime;
  uniform float uHeat;
  uniform float uLight;
  uniform float uCalm;
  uniform float uCells;
  varying vec3 vCube;
  varying vec2 vPlate;
  varying vec2 vFace;
  varying vec3 vPlateView;
  varying vec3 vAcross;
  varying vec3 vAlong;

  vec3 matterGlow = vec3(0.0);
  float matterRough = 0.5;
  float matterHeight = 0.0;

  vec3 matterBump(vec3 n, float h, float strength) {
    vec3 px = dFdx(-vViewPosition);
    vec3 py = dFdy(-vViewPosition);
    vec3 r1 = cross(py, n);
    vec3 r2 = cross(n, px);
    float det = dot(px, r1);
    vec3 grad = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2) * strength;
    return normalize(abs(det) * n - grad);
  }

  float rnd(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

  /**
   * The tesseract seen through a clear plate. The eye's ray goes on inside the cube and
   * meets the small turning cube at its center, so it moves behind the plate as it should.
   * x: edges of the tesseract, y: light around it.
   */
  vec2 coreThrough(vec3 from, vec3 toward) {
    float along = dot(from, toward);
    float miss = dot(from, from) - along * along;
    float a = uTime * 0.35;
    float b = uTime * 0.18;
    mat3 spin = mat3(cos(a), 0.0, sin(a), 0.0, 1.0, 0.0, -sin(a), 0.0, cos(a))
      * mat3(1.0, 0.0, 0.0, 0.0, cos(b), -sin(b), 0.0, sin(b), cos(b));
    vec3 ro = spin * from;
    vec3 rd = spin * toward;
    float size = 0.46;
    vec3 inv = 1.0 / (rd + vec3(1e-4));
    vec3 mid = -inv * ro;
    vec3 reach = abs(inv) * size;
    vec3 enter = mid - reach;
    vec3 leave = mid + reach;
    float t0 = max(max(enter.x, enter.y), enter.z);
    float t1 = min(min(leave.x, leave.y), leave.z);
    float edges = 0.0;
    if (t1 > max(t0, 0.0)) {
      vec3 p = abs(ro + rd * t0) / size;
      vec3 q = abs(ro + rd * t1) / size;
      float near = p.x + p.y + p.z - max(max(p.x, p.y), p.z) - min(min(p.x, p.y), p.z);
      float back = q.x + q.y + q.z - max(max(q.x, q.y), q.z) - min(min(q.x, q.y), q.z);
      edges = smoothstep(0.88, 0.97, near) + smoothstep(0.90, 0.98, back) * 0.4;
    }
    return vec2(edges, exp(-miss * 3.4) * 0.6 + exp(-miss * 16.0) * 0.9);
  }

  /** Air bubbles caught in the matter: a bright rim and a spot of light. */
  float bubbles(vec2 p, float scale, float share) {
    vec2 g = p * scale;
    vec2 id = floor(g);
    float size = 0.10 + 0.20 * rnd(id + 4.0);
    vec2 f = fract(g) - 0.5 - (vec2(rnd(id), rnd(id + 8.0)) - 0.5) * 0.45;
    float d = length(f);
    float rim = smoothstep(size * 0.55, size * 0.95, d) * smoothstep(size * 1.12, size * 0.98, d);
    float spot = 1.0 - smoothstep(0.0, size * 0.32, length(f - vec2(-size, size) * 0.38));
    return (rim * 0.55 + spot) * step(1.0 - share, rnd(id + 2.0));
  }

  float roundedBox(vec2 p, float size, float r) {
    vec2 d = abs(p) - size + r;
    return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r;
  }

  float heart(vec2 p) {
    p.x = abs(p.x);
    if (p.y + p.x > 1.0) return length(p - vec2(0.25, 0.75)) - 0.35355;
    vec2 a = p - vec2(0.0, 1.0);
    vec2 b = p - 0.5 * max(p.x + p.y, 0.0);
    return sqrt(min(dot(a, a), dot(b, b))) * sign(p.x - p.y);
  }

  vec3 lava(float heat) {
    vec3 c = mix(vec3(0.16, 0.002, 0.0), vec3(0.95, 0.035, 0.002), smoothstep(0.0, 0.5, heat));
    c = mix(c, vec3(1.0, 0.17, 0.006), smoothstep(0.4, 0.8, heat));
    return mix(c, vec3(1.0, 0.50, 0.07), smoothstep(0.76, 1.0, heat));
  }
`,Mr={magma:`
    vec2 p = face * 0.56 + seed;
    vec4 warp = texture2D(uMatterMap, p * 2.1);
    vec2 at = p + (warp.g - 0.5) * 0.030;
    vec4 rock = texture2D(uMatterMap, at);
    vec4 skin = texture2D(uMatterMap, p * 4.3);
    float flow = texture2D(uMatterMap, p * 1.3 + vec2(uTime * 0.014, -uTime * 0.021)).g;
    float open_ = 1.0 - quiet;
    // Blocks of grey basalt, with worn edges.
    float stone = smoothstep(0.050, 0.085, rock.r + (warp.b - 0.3) * 0.02);
    float bevel = smoothstep(0.06, 0.27, rock.r);
    matter = mix(vec3(0.050, 0.042, 0.040), vec3(0.270, 0.232, 0.218), 0.30 + rock.a * 0.35 + (skin.g - 0.5) * 1.0);
    matter *= mix(0.45, 1.0, bevel) * mix(0.72, 1.0, smoothstep(0.0, 0.10, skin.b));
    float heat = 0.40 + flow * 0.50 + uHeat * 0.25;
    // Lava in the joints, and its light on the edge of the stones.
    float joint = (1.0 - stone) * open_;
    matterGlow = lava(clamp(heat, 0.0, 1.0)) * joint * (1.05 + uHeat * 0.6);
    matterGlow += vec3(0.80, 0.075, 0.006) * pow(1.0 - bevel, 2.0) * stone * open_ * 0.62;
    // Here and there a stone is gone: the fire shows. Never on a plate to play.
    if (uCalm < 0.0) {
      float hole = smoothstep(0.66, 0.70, rock.a) * smoothstep(0.16, 0.30, rock.r + (skin.g - 0.5) * 0.30);
      float tongue = texture2D(uMatterMap, p * vec2(1.9, 1.1) + (flow - 0.5) * 0.34 - vec2(0.0, uTime * 0.035)).g;
      float fire = smoothstep(0.22, 0.86, tongue + (flow - 0.5) * 0.4);
      matterGlow = mix(matterGlow, lava(fire * (0.98 + uHeat * 0.3)) * (0.30 + fire * 0.95), hole);
      matter *= 1.0 - hole * 0.8;
      stone *= 1.0 - hole;
    }
    matterGlow += vec3(0.95, 0.085, 0.004) * smoothstep(0.88, 1.0, rim) * 0.34;
    matterRough = mix(0.5, 0.88, stone);
    matterHeight = bevel * 0.62 + (skin.g - 0.5) * 0.36 + smoothstep(0.0, 0.12, skin.b) * 0.07;
    bumpiness = 0.10;
  `,volcano:`
    float up = uPlate[2].y;
    float height = vCube.y;
    vec2 p = face * 0.6 + seed;
    vec4 rock = texture2D(uMatterMap, p * 0.9);
    float grain = texture2D(uMatterMap, p * 2.3).g;
    matter = mix(vec3(0.020, 0.018, 0.028), vec3(0.115, 0.100, 0.145), rock.a * 0.6 + grain * 0.4);
    matter *= 0.45 + 0.55 * smoothstep(0.0, 0.12, rock.r);
    float speed = uTime * (0.045 + uHeat * 0.03);
    float molten = 0.0;
    float heat = 0.0;
    if (up > 0.5) {
      // The crater: a lake of lava with crusts that drift on it.
      float swirl = texture2D(uMatterMap, p * 0.6 + vec2(speed * 0.35, -speed * 0.2)).g;
      float crust = texture2D(uMatterMap, p * 0.62 + swirl * 0.16 - speed * 0.12).r;
      float bowl = 1.0 - smoothstep(0.50, 0.95, length(face) + (swirl - 0.5) * 0.5);
      molten = max((1.0 - smoothstep(0.03, 0.17, crust)) * bowl, bowl * 0.30 * (1.0 - smoothstep(0.1, 0.6, crust)));
      heat = 0.45 + swirl * 0.5;
    } else if (up > -0.5) {
      // The slopes: streams that leave the crater and cool down on the way.
      float bend = (texture2D(uMatterMap, vec2(face.x * 0.4, height * 0.30) + seed).g - 0.5) * 0.42;
      float along = face.x + bend;
      float bed = texture2D(uMatterMap, vec2(along * 0.85, 0.13) + seed.yx).g;
      float reach = smoothstep(-0.9, 0.9, height + (bed - 0.5) * 0.9);
      float waves = texture2D(uMatterMap, vec2(along * 1.5, height * 0.42 + speed * 1.6) + seed).g;
      float stream = smoothstep(0.60, 0.74, bed + reach * 0.10);
      molten = stream * reach * (0.45 + 0.75 * smoothstep(0.3, 0.7, waves));
      heat = 0.12 + reach * 0.62 + (waves - 0.5) * 0.7;
      float lip = smoothstep(0.80, 0.94, height + (waves - 0.5) * 0.12);
      molten = max(molten, lip * 0.75);
      heat = max(heat, lip * 0.72);
    } else {
      molten = (1.0 - smoothstep(0.0, 0.08, rock.r)) * 0.5 * smoothstep(0.3, 0.8, rock.g + 0.25 * sin(uTime * 0.7 + rock.a * 20.0));
      heat = 0.45;
    }
    molten = clamp(molten * (1.0 + uHeat * 0.45), 0.0, 1.2) * (1.0 - quiet * 0.80);
    matterGlow = lava(clamp(heat, 0.0, 1.0)) * molten * 1.7;
    matterGlow += vec3(0.62, 0.012, 0.004) * smoothstep(0.86, 1.0, rim) * 0.16;
    matterRough = mix(0.36 + grain * 0.35, 0.55, min(1.0, molten));
    matterHeight = min(rock.r, 0.3) * 0.8 + grain * 0.35 - molten * 0.2;
    bumpiness = 0.05;
  `,candy:`
    vec3 look = normalize(vPlateView);
    vec2 depth = look.xy / max(0.35, look.z);
    // One flavor for each small cube: it turns the corner with it.
    vec3 block = floor((uPlate[3].xyz - uPlate[2].xyz * (0.9 / uCells) + 0.9) / 1.8 * uCells + 0.02);
    float pick = mod(block.x + block.y * 2.0 + block.z * 3.0, 4.0);
    vec3 jelly = pick < 0.5 ? vec3(1.0, 0.020, 0.030) : pick < 1.5 ? vec3(1.0, 0.255, 0.004) : pick < 2.5 ? vec3(0.230, 0.640, 0.006) : vec3(1.0, 0.022, 0.240);
    float swirl = texture2D(uMatterMap, face * 0.7 + seed - depth * 0.07).g;
    // Light crosses less matter when you look straight at it.
    float clear_ = pow(clamp(look.z, 0.0, 1.0), 1.4);
    vec3 inward = normalize(vec3(-look.xy * 0.70 - vPlate * 0.10, -look.z));
    vec2 core = coreThrough(vCube, mat3(uPlate) * inward);
    // A pool of light at the bottom of each piece, as in a real gummy.
    float pool = smoothstep(0.5, -0.9, vPlate.y + (swirl - 0.5) * 0.9 + depth.y * 0.35) * smoothstep(1.0, 0.55, abs(vPlate.x));
    matter = jelly * mix(0.30, 0.52, clear_) * (0.72 + swirl * 0.5);
    matterGlow = jelly * (0.17 + 0.16 * clear_ + pool * 0.58 + core.y * (0.55 + uHeat * 0.7));
    matterGlow += mix(jelly, vec3(1.0, 0.90, 0.84), 0.55) * core.x * (0.34 + uHeat * 0.4) * (1.0 - quiet * 0.8);
    matter *= 1.0 - quiet * 0.42;
    matterGlow *= 1.0 - quiet * 0.40;
    // The rounded edge gathers the light, then the neon between the pieces colors it.
    matterGlow += jelly * smoothstep(0.55, 0.95, rim) * 0.26;
    float side = texture2D(uMatterMap, face * 0.33 + seed.yx + uTime * 0.01).g;
    vec3 neon = mix(vec3(1.0, 0.070, 0.360), vec3(1.0, 0.440, 0.020), smoothstep(0.40, 0.60, side));
    matterGlow += neon * smoothstep(0.86, 1.0, rim) * (0.50 + uHeat * 0.5);
    float rise = uTime * 0.012;
    float air = bubbles(face - depth * 0.05 - vec2(0.0, rise), 6.5, 0.26) + bubbles(face + 3.7 - depth * 0.13 - vec2(0.0, rise * 0.6), 11.0, 0.22) * 0.6;
    matterGlow += mix(jelly, vec3(1.0), 0.45) * air * 0.30 * (1.0 - quiet * 0.8);
    // Sugar: thick on the top and on the edges, a few grains elsewhere.
    vec2 fineAt = face * 3.3 + seed + (swirl - 0.5) * 0.12;
    vec4 grains = texture2D(uMatterMap, fineAt);
    float cover = max(smoothstep(0.60, 1.0, rim) * 0.75, max(0.0, uPlate[2].y) * 0.70) + smoothstep(0.35, 1.0, vPlate.y) * 0.25;
    cover *= 0.55 + texture2D(uMatterMap, face * 0.9 + seed.yx).g * 0.9;
    float sugar = smoothstep(0.92 - cover * 0.62, 1.02 - cover * 0.62, grains.b + grains.g * 0.35) * (1.0 - quiet * 0.92);
    float glint = pow(0.5 + 0.5 * sin(uTime * 1.4 + rnd(floor(fineAt * 13.0)) * 40.0 + depth.x * 7.0), 10.0);
    matter = mix(matter, vec3(0.92, 0.84, 0.84), sugar * 0.80);
    matterGlow = mix(matterGlow, jelly * 0.16 + vec3(0.85) * glint, sugar * 0.85);
    if (uCalm >= 0.0) {
      // A thin tube of light runs around each plate that can move.
      float tube = abs(roundedBox(vPlate, mix(0.83, 0.93, uCalm), 0.24));
      matterGlow += mix(neon, vec3(1.0, 0.92, 0.86), 0.55) * ((1.0 - smoothstep(0.008, 0.030, tube)) * (0.80 + uHeat * 0.4) + exp(-tube * 18.0) * 0.12) * (1.0 - sugar * 0.7);
    } else if (rnd(uPlate[3].xy * 3.1 + uPlate[3].z * 5.7) > 0.80) {
      float love = abs(heart(vPlate * 1.10 + vec2(0.0, 0.56)));
      matterGlow += mix(neon, vec3(1.0, 0.85, 0.55), 0.5) * ((1.0 - smoothstep(0.020, 0.055, love)) * 0.70 + exp(-love * 10.0) * 0.15);
    }
    matterRough = mix(0.08, 0.62, sugar);
    matterHeight = sugar * 0.55 + swirl * 0.12;
    bumpiness = 0.045;
    pillow = 0.75;
  `,ice:`
    vec3 look = normalize(vPlateView);
    vec2 depth = look.xy / max(0.35, look.z);
    vec2 p = face * 0.5 + seed;
    vec4 near = texture2D(uMatterMap, p * 0.62 - depth * 0.030);
    vec4 mid = texture2D(uMatterMap, p * 0.9 + 0.37 - depth * 0.10);
    float deep = texture2D(uMatterMap, p * 0.5 + 0.71 - depth * 0.20).g;
    float strength = 1.0 - quiet * 0.72;
    float flaw = (1.0 - smoothstep(0.0, 0.035, near.r)) * smoothstep(0.35, 0.6, near.g + near.a * 0.3);
    float sheet = smoothstep(0.30, 0.0, near.r) * smoothstep(0.4, 0.8, near.a);
    float inner = (1.0 - smoothstep(0.0, 0.10, mid.r)) * smoothstep(0.3, 0.7, mid.g);
    float bubble = smoothstep(0.50, 0.80, texture2D(uMatterMap, p * 2.0 - depth * 0.13).b) * step(0.74, mid.a);
    matter = mix(vec3(0.010, 0.110, 0.330), vec3(0.120, 0.480, 0.780), smoothstep(0.2, 0.85, deep));
    matter = mix(matter, vec3(0.34, 0.70, 0.90), quiet * 0.52);
    matter = mix(matter, vec3(0.30, 0.68, 0.92), sheet * 0.45 * strength);
    matter = mix(matter, vec3(0.45, 0.80, 0.97), inner * 0.55 * strength);
    matter = mix(matter, vec3(0.92, 0.98, 1.0), flaw * 0.85 * strength);
    matter = mix(matter, vec3(0.70, 0.92, 1.0), bubble * 0.5 * strength);
    float snow = texture2D(uMatterMap, p * 3.0).g;
    float frost = smoothstep(0.74, 1.0, rim + (snow - 0.5) * 0.36);
    matter = mix(matter, vec3(0.86, 0.95, 1.0), frost * 0.9);
    float glint = pow(0.5 + 0.5 * sin(uTime * 1.5 + near.a * 40.0 + depth.x * 9.0), 14.0);
    matterGlow = vec3(0.01, 0.16, 0.42) * (0.25 + (1.0 - deep) * 0.35 + uHeat * 0.6) * (1.0 - frost) * (1.0 - quiet * 0.5);
    matterGlow += vec3(0.6, 0.9, 1.0) * glint * (flaw + inner * 0.3) * 0.8;
    // The tesseract is caught in the ice.
    vec3 inward = normalize(vec3(-look.xy * 0.74 + (near.g - 0.5) * 0.16, -look.z));
    vec2 core = coreThrough(vCube, mat3(uPlate) * inward) * (1.0 - frost) * (1.0 - flaw * 0.6);
    matterGlow += vec3(0.02, 0.42, 0.85) * core.y * (0.55 + uHeat * 0.6) + vec3(0.62, 0.93, 1.0) * core.x * (0.36 + uHeat * 0.3) * (1.0 - quiet * 0.75);
    matterRough = mix(0.06, 0.65, frost);
    matterHeight = frost * 0.35 * snow - flaw * 0.12;
    bumpiness = 0.02;
    pillow = 0.22;
  `,water:`
    vec3 look = normalize(vPlateView);
    vec2 depth = look.xy / max(0.35, look.z);
    vec2 p = face * 0.55 + seed;
    float slow = uTime * (0.020 + uHeat * 0.02);
    vec2 bend = vec2(texture2D(uMatterMap, p * 0.8 + vec2(slow, -slow * 0.7)).g, texture2D(uMatterMap, p * 0.8 + vec2(0.4 - slow * 0.8, slow)).g) - 0.5;
    float swell = texture2D(uMatterMap, p * 0.75 + bend * 0.35 + slow).g;
    float ripple = texture2D(uMatterMap, p * 1.6 - bend * 0.25 - slow * 1.4).g;
    float light = texture2D(uMatterMap, p * 0.75 - depth * 0.10 + bend * 0.32).r;
    float caustic = pow(1.0 - smoothstep(0.0, 0.34, light), 3.0);
    float clear_ = pow(clamp(look.z, 0.0, 1.0), 1.3);
    vec3 inward = normalize(vec3(-look.xy * 0.74 + bend * 0.45, -look.z));
    vec2 core = coreThrough(vCube, mat3(uPlate) * inward);
    float level = vPlate.y + (swell - 0.5) * 1.3 + depth.y * 0.35;
    float pool = smoothstep(0.35, -0.95, level) * smoothstep(1.0, 0.5, abs(vPlate.x));
    float open_ = 1.0 - quiet;
    matter = mix(vec3(0.002, 0.050, 0.085), vec3(0.010, 0.230, 0.320), swell * 0.8 + clear_ * 0.2);
    matterGlow = vec3(0.0, 0.060, 0.090) * clear_ + vec3(0.0, 0.48, 0.62) * pool * (0.58 + uHeat * 0.5) * mix(1.0, 0.55, quiet);
    matterGlow += vec3(0.02, 0.66, 0.82) * caustic * (0.36 + pool * 0.50) * (1.0 - quiet * 0.82);
    matterGlow += vec3(0.02, 0.50, 0.70) * core.y * (0.42 + uHeat * 0.6) + vec3(0.72, 1.0, 1.0) * core.x * (0.36 + uHeat * 0.4) * (1.0 - quiet * 0.8);
    float rise = uTime * 0.05;
    float air = bubbles(face - depth * 0.06 + bend * 0.05 - vec2(0.0, rise), 6.0, 0.24) + bubbles(face + 2.3 - depth * 0.15 - vec2(0.0, rise * 0.7), 11.0, 0.24) * 0.6;
    matterGlow += vec3(0.60, 0.95, 1.0) * air * 0.38 * (1.0 - quiet * 0.8);
    // White foam where the water meets the edge.
    float foam = smoothstep(0.80, 1.0, rim + (ripple - 0.5) * 0.30);
    matter = mix(matter, vec3(0.30, 0.74, 0.84), foam * 0.40);
    matterGlow += vec3(0.08, 0.70, 0.84) * foam * (0.40 + uHeat * 0.35);
    matterRough = 0.05 + foam * 0.12;
    matterHeight = swell * 0.75 + ripple * 0.40;
    bumpiness = 0.10 * mix(1.0, 0.45, quiet);
    pillow = 0.70;
  `};function Za(s,e,t,{plate:o,halfWidth:a,calm:i,cells:r}){s.envMapIntensity*=t.light.value,s.customProgramCacheKey=()=>`matter-${e}`,s.onBeforeCompile=n=>{Object.assign(n.uniforms,{uMatterMap:{value:lt()},uPlate:{value:o},uHalf:{value:a},uCalm:{value:i},uCells:{value:r},uTime:t.time,uHeat:t.heat,uLight:t.light}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${yr}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${br}`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
${aa}`).replace("#include <color_fragment>",`#include <color_fragment>
        float bumpiness = 0.0;
        float pillow = 0.0;
        {
          vec2 face = vFace;
          vec2 seed = vec2(dot(uPlate[2].xyz, vec3(0.37, 0.61, 0.23)), dot(uPlate[2].xyz, vec3(0.19, 0.47, 0.83)));
          float rim = max(abs(vPlate.x), abs(vPlate.y));
          float quiet = uCalm < 0.0 ? 0.0 : 1.0 - smoothstep(mix(0.52, 0.78, uCalm), mix(0.92, 1.0, uCalm), rim);
          vec3 matter = vec3(0.5);
          ${Mr[e]}
          // The game tints a plate to say locked, armored, frozen or blocked: that message comes first.
          float told = smoothstep(0.06, 0.45, distance(diffuse, vec3(1.0)));
          diffuseColor.rgb = mix(matter, diffuse, told * 0.8);
          matterGlow *= (1.0 - told * 0.85) * (uCalm < 0.0 ? 0.72 : 1.0);
          diffuseColor.rgb *= uLight;
          // Plates with nothing to play step back behind the arrows.
          if (uCalm < 0.0) diffuseColor.rgb *= 0.74;
        }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = matterRough;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        vec2 swell = vPlate * vPlate * vPlate * pillow;
        vec3 glossNormal = normalize(normal + vAcross * swell.x + vAlong * swell.y);
        normal = matterBump(glossNormal, matterHeight, bumpiness);`).replace("#include <clearcoat_normal_fragment_maps>",`#include <clearcoat_normal_fragment_maps>
#ifdef USE_CLEARCOAT
clearcoatNormal = glossNormal;
#endif`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += matterGlow;`)}}const Fr={magma:"col = lava(0.42 + n * 0.50 + uHeat * 0.2) * (0.78 + uHeat * 0.6);",volcano:"col = lava(0.22 + n * 0.50 + uHeat * 0.3) * (0.55 + uHeat * 0.6);",candy:"col = mix(vec3(1.0, 0.045, 0.300), vec3(1.0, 0.420, 0.015), smoothstep(0.40, 0.60, n)) * (0.80 + uHeat * 0.6);",ice:"col = mix(vec3(0.02, 0.30, 0.72), vec3(0.30, 0.80, 1.0), n) * (0.50 + uHeat * 0.6);",water:"col = mix(vec3(0.005, 0.40, 0.56), vec3(0.30, 0.92, 0.98), smoothstep(0.38, 0.72, n)) * (0.66 + uHeat * 0.6);"};function Ka(s,e,t){const o=aa.slice(aa.indexOf("  vec3 lava(float heat) {"));return new he({uniforms:{uMatterMap:{value:lt()},uPlate:{value:t},uTime:e.time,uHeat:e.heat},vertexShader:`
      uniform mat4 uPlate;
      varying vec3 vAt;
      void main() {
        vAt = (uPlate * vec4(position, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uMatterMap;
      uniform mat4 uPlate;
      uniform float uTime;
      uniform float uHeat;
      varying vec3 vAt;
      ${o}
      void main() {
        vec2 face = vec2(dot(vAt, uPlate[0].xyz), dot(vAt, uPlate[1].xyz));
        float n = texture2D(uMatterMap, face * 0.6 + uPlate[2].xy * 0.31 + vec2(uTime * 0.020, -uTime * 0.027)).g;
        vec3 col;
        ${Fr[s]}
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}const ft=460,Os=`
  vec3 repaint(vec3 c, float kind) {
    if (kind > 4.5) return (c.r * 0.34 + c.g * 0.62 + c.b * 0.3) * vec3(0.92, 0.88, 1.15);
    if (kind > 3.5) return vec3(c.r * 0.04 + c.g * 0.45, c.r * 0.52 + c.g * 0.72, c.r * 0.36 + c.g * 0.55 + c.b * 0.3) * 0.84;
    if (kind > 2.5) return vec3(c.r * 0.72 + c.g * 0.25, c.r * 0.30 + c.g * 0.72, c.r * 0.045 + c.g * 0.30 + c.b * 0.5);
    if (kind > 1.5) return vec3(c.r * 0.05 + c.g * 0.62, c.r * 0.24 + c.g * 0.80, c.r * 0.72 + c.g * 0.40 + c.b * 0.2) * 0.86;
    if (kind > 0.5) return vec3(c.r * 0.32 + c.g * 0.52, c.g * 0.60 + c.r * 0.015, c.r * 1.05 + c.b * 0.3);
    return c;
  }
`;class xr{constructor(){d(this,"points");d(this,"geometry",new ue);d(this,"material");d(this,"position",new Float32Array(ft*3));d(this,"look",new Float32Array(ft*3));d(this,"velocity",new Float32Array(ft*3));d(this,"life",new Float32Array(ft));d(this,"rise",new Float32Array(ft));d(this,"next",0);d(this,"flameDebt",0);d(this,"eye",new b(0,0,6));d(this,"side",new b);d(this,"up",new b);d(this,"spot",new b);d(this,"speed",new b);this.look.fill(1),this.geometry.setAttribute("position",new ke(this.position,3).setUsage(qa)),this.geometry.setAttribute("aLook",new ke(this.look,3).setUsage(qa)),this.material=new he({transparent:!0,depthWrite:!1,blending:X,uniforms:{uScale:{value:400},uKind:{value:0}},vertexShader:`
        attribute vec3 aLook;
        uniform float uScale;
        varying float vAge;
        varying float vSeed;
        void main() {
          vAge = aLook.x;
          vSeed = aLook.z;
          vec4 seen = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * seen;
          float grow = 0.55 + 0.45 * smoothstep(0.0, 0.25, vAge) - 0.45 * vAge;
          gl_PointSize = vAge >= 1.0 ? 0.0 : aLook.y * grow * uScale / max(0.1, -seen.z);
        }
      `,fragmentShader:`
        uniform float uKind;
        varying float vAge;
        varying float vSeed;
        ${Os}
        void main() {
          // A tongue of fire: round at the base, narrow and restless at the tip.
          vec2 p = vec2(gl_PointCoord.x * 2.0 - 1.0, 1.0 - gl_PointCoord.y * 2.0);
          float tip = clamp(p.y * 0.5 + 0.5, 0.0, 1.0);
          p.x += sin(p.y * 3.4 - vAge * 9.0 + vSeed * 40.0) * 0.20 * tip;
          p.x += (vSeed - 0.5) * 0.35 * tip;
          float body = 1.0 - length(vec2(p.x * (1.15 + tip * tip * 1.9), p.y * 0.96 + 0.10));
          float heat = body * 1.7 - vAge * 1.05 - tip * 0.15;
          float alpha = smoothstep(0.0, 0.50, body) * smoothstep(1.0, 0.45, vAge);
          vec3 fire = mix(vec3(0.55, 0.02, 0.0), vec3(1.0, 0.24, 0.02), smoothstep(-0.2, 0.35, heat));
          fire = mix(fire, vec3(1.0, 0.72, 0.22), smoothstep(0.35, 0.95, heat));
          vec3 seen = repaint(fire, uKind);
          // Flames pile up: with this much red, violet ones would turn to coral.
          if (uKind > 0.5 && uKind < 1.5) seen *= vec3(0.62, 0.9, 0.86);
          gl_FragColor = vec4(seen, alpha * 0.55);
        }
      `}),this.points=new xo(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=12;const e=new nt;this.points.onBeforeRender=(t,o,a)=>{t.getDrawingBufferSize(e),this.material.uniforms.uScale.value=e.y*a.projectionMatrix.elements[5]*.5,a.getWorldPosition(this.eye)}}setKind(e){this.material.uniforms.uKind.value=wa[e].paint}emit(e,t,o,a,i){const r=this.next;this.next=(this.next+1)%ft,this.position.set([e.x,e.y,e.z],r*3),this.velocity.set([t.x,t.y,t.z],r*3),this.look.set([0,o,Math.random()],r*3),this.life[r]=a,this.rise[r]=i}ignite(e,t,o,a,i){const r=10+Math.round(i*4);for(let n=0;n<r;n+=1)this.speed.copy(t).multiplyScalar(.8+Math.random()*2).addScaledVector(o,.3+Math.random()*.7),this.speed.x+=(Math.random()-.5)*.9,this.speed.y+=(Math.random()-.5)*.9,this.speed.z+=(Math.random()-.5)*.9,this.emit(e,this.speed,a*(.35+Math.random()*.4),.28+Math.random()*.22,.6)}trail(e,t,o){for(let a=0;a<2;a+=1)this.spot.copy(e),this.spot.x+=(Math.random()-.5)*o*.6,this.spot.y+=(Math.random()-.5)*o*.6,this.spot.z+=(Math.random()-.5)*o*.6,this.speed.copy(t).multiplyScalar(.5+Math.random()*.6),this.emit(this.spot,this.speed,o*(.55+Math.random()*.45),.34+Math.random()*.24,1)}erupt(){for(let e=0;e<230;e+=1){const t=Math.random()*Math.PI*2,o=e<90,a=o?Math.random()*.55:1.5+Math.random()*1.9,i=o?3.4+Math.random()*3.6:1.4+Math.random()*2.2;this.spot.set(Math.cos(t)*.35,.2,Math.sin(t)*.35),this.speed.set(Math.cos(t)*a,i,Math.sin(t)*a),this.emit(this.spot,this.speed,o?.3+Math.random()*.45:.12+Math.random()*.24,.6+Math.random()*.7,o?-3.2:-5.4)}}update(e,t){if(t>.12)for(this.flameDebt+=e*t*170,this.up.set(0,1,0),this.side.copy(this.eye).cross(this.up).normalize();this.flameDebt>=1;){this.flameDebt-=1;const a=(Math.random()*2-1)*1.35;this.spot.copy(this.eye).normalize().multiplyScalar(-1.56).addScaledVector(this.side,a),this.spot.y+=-1.25+Math.abs(a)*.75+Math.random()*.4,this.speed.set(0,.7+Math.random()*.9*(.6+t),0),this.emit(this.spot,this.speed,.42+Math.random()*.5*(.5+t),.7+Math.random()*.6,1.3)}else this.flameDebt=0;let o=!1;for(let a=0;a<ft;a+=1){const i=this.look[a*3];if(!(i>=1)){o=!0,this.look[a*3]=Math.min(1,i+e/this.life[a]),this.velocity[a*3+1]+=this.rise[a]*e;for(let r=0;r<3;r+=1)this.position[a*3+r]+=this.velocity[a*3+r]*e}}this.points.visible=o,o&&(this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aLook.needsUpdate=!0)}clear(){this.look.fill(1),this.points.visible=!1}dispose(){this.geometry.dispose(),this.material.dispose()}}class Sr{constructor(e){d(this,"mesh");d(this,"material");this.material=new he({depthTest:!1,depthWrite:!1,uniforms:{uMap:{value:lt()},uTime:{value:0},uAspect:{value:.5},uLight:{value:0},uFlash:{value:0}},vertexShader:`
        varying vec2 vAt;
        void main() {
          vAt = position.xy;
          gl_Position = vec4(position.xy, 1.0, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D uMap;
        uniform float uTime;
        uniform float uAspect;
        uniform float uLight;
        uniform float uFlash;
        varying vec2 vAt;
        ${Os}
        void main() {
          vec2 p = vec2(vAt.x * uAspect, vAt.y + 0.02);
          float slow = uTime * 0.006;
          float drift = texture2D(uMap, p * 0.16 + vec2(slow, -slow * 1.6)).g;
          float mist = texture2D(uMap, p * 0.27 + vec2(-slow * 1.4, -slow * 2.4) + drift * 0.22).g;
          float far = length(p * vec2(1.0, 0.82));
          float glow = exp(-far * far * 2.1);
          float smoke = smoothstep(0.18, 0.85, mist) * exp(-far * 0.95);
          vec3 color = vec3(0.0085, 0.0045, 0.0050);
          color += vec3(0.085, 0.0080, 0.0022) * glow * (0.30 + uLight * 0.62);
          color += vec3(0.080, 0.0080, 0.0020) * smoke * (0.20 + uLight * 0.95);
          color += vec3(0.95, 0.20, 0.03) * uFlash * (exp(-far * 2.0) * 0.46 + smoke * 0.20);
          color = repaint(color, ${wa[e].paint.toFixed(1)});
          // Dark and quiet, even at the height of a combo: the cube is what shines.
          color = mix(vec3(dot(color, vec3(0.33))), color, 0.70) * 0.42;
          // Fine grain: without it, a dark gradient shows steps on a phone.
          color += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.0030;
          gl_FragColor = vec4(max(color, 0.0), 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `}),this.mesh=new k(new pe(2,2),this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1e3}update(e,t,o){const a=this.material.uniforms;a.uTime.value+=e*(1+o.heat*1.6),a.uAspect.value=t;const i=Math.min(1.2,o.open*.45+o.heat*.7);a.uLight.value+=(i-a.uLight.value)*Math.min(1,e*3.2),a.uFlash.value=o.flash}dispose(){this.mesh.geometry.dispose(),this.material.dispose()}}const Tr={magma:{count:34,speed:.34,sway:.22,size:15,shape:"ember",colors:["#FF5A12","#FF8A24","#FFC861"]},shadow:{count:34,speed:.34,sway:.22,size:15,shape:"ember",colors:["#7A2BFF","#A66BFF","#D9C2FF"]},chrono:{count:26,speed:.3,sway:.18,size:12,shape:"ember",colors:["#FFB24A","#FFD98A","#FF8A24"]},galaxy:{count:48,speed:.1,sway:.16,size:12,shape:"ember",colors:["#FFFFFF","#8FA8FF","#FFD98A","#B48CFF"]},silver:{count:22,speed:.22,sway:.18,size:11,shape:"ember",colors:["#BFE6FF","#FFFFFF","#6FC4F5"]},gold:{count:28,speed:.24,sway:.2,size:12,shape:"ember",colors:["#FFC23C","#FFE9A6","#FF9A1E"]},platinum:{count:28,speed:.24,sway:.2,size:12,shape:"ember",colors:["#46F3B2","#C9FFEE","#22B892"]},diamond:{count:40,speed:-.14,sway:.24,size:13,shape:"flake",colors:["#FFFFFF","#BFEAFF","#6FC8FF"]},master:{count:40,speed:.3,sway:.24,size:14,shape:"ember",colors:["#A24DFF","#FFB84A","#E3C6FF"]},titanium:{count:22,speed:.22,sway:.18,size:11,shape:"ember",colors:["#D8E4FF","#7FA2FF","#FFD9A0"]},amber:{count:30,speed:.2,sway:.24,size:13,shape:"ember",colors:["#FF9A2E","#FFD98A","#FF6A10"]},jungle:{count:30,speed:.14,sway:.42,size:14,shape:"ember",colors:["#D8FF5A","#8CFF6A","#FFF3A0"]},prism:{count:44,speed:.16,sway:.24,size:13,shape:"ember",colors:["#FFFFFF","#FF9AD0","#8FE8FF","#C8FF9A","#FFE08A"]},neon:{count:30,speed:.34,sway:.06,size:11,shape:"ember",colors:["#22D8F0","#C9FCFF","#0AA0D0"]},volcano:{count:58,speed:.62,sway:.34,size:17,shape:"ember",colors:["#FF3A16","#FF6A1E","#FFB04A","#7A6E86"]},candy:{count:20,speed:-.16,sway:.24,size:50,shape:"sweet",colors:["#FF3355","#22A8F0","#FFB020","#8B3DF0","#4CD964"]},water:{count:40,speed:.2,sway:.18,size:22,shape:"drop",colors:["#BFF7FF","#5FE3F5","#FFFFFF"]},ice:{count:60,speed:-.24,sway:.3,size:15,shape:"flake",colors:["#FFFFFF","#CFF3FF","#8FDFFF"]}},kr={ember:`
    float d = length(p);
    float core = 1.0 - smoothstep(0.06, 0.20, d);
    float glow = pow(max(0.0, 1.0 - d * 2.0), 2.2);
    float flicker = 0.62 + 0.38 * sin(uTime * (5.0 + vSeed * 7.0) + vSeed * 40.0);
    vec4 dot = vec4(mix(vColor, vColor * 0.4 + vec3(0.6), core * 0.6), (core + glow * 0.55) * flicker);`,flake:`
    float d = length(p);
    float a = atan(p.y, p.x) + uTime * (vSeed - 0.5);
    float arms = 0.30 + 0.16 * abs(cos(a * 3.0));
    float star = 1.0 - smoothstep(arms * 0.55, arms, d);
    float puff = pow(max(0.0, 1.0 - d * 2.0), 1.6);
    vec4 dot = vec4(vColor, vSeed > 0.55 ? star * 0.85 : puff * 0.75);`,drop:`
    float d = length(p) * 2.0;
    float size = 0.45 + vSeed * 0.5;
    float body = smoothstep(size, size - 0.10, d);
    float rim = smoothstep(size * 0.55, size * 0.95, d) * body;
    float spot = 1.0 - smoothstep(0.03, 0.16, length(p - vec2(-0.10, -0.12) * size));
    vec4 dot = vec4(vColor * (0.35 + rim * 0.65) + spot, body * (0.16 + rim * 0.62) + spot * 0.8);`,sweet:`
    float a = uTime * (0.25 + vSeed * 0.5) + vSeed * 40.0;
    vec2 q = mat2(cos(a), -sin(a), sin(a), cos(a)) * p;
    float d;
    vec3 paint = vColor;
    if (vSeed > 0.66) {
      // A soft star.
      float k = atan(q.x, q.y) * 5.0 / 6.2831853;
      float r = length(q) * mix(1.0, 1.62, abs(fract(k + 0.5) - 0.5) * 2.0);
      d = r - 0.30;
      paint = vec3(1.0, 0.66, 0.10);
    } else {
      // A jelly bean.
      q.y += q.x * q.x * 1.5 - 0.05;
      vec2 b = q;
      b.x -= clamp(b.x, -0.17, 0.17);
      d = length(b) - 0.135;
    }
    float body = smoothstep(0.018, -0.018, d);
    float round_ = clamp(-d * 7.0, 0.0, 1.0);
    vec2 light = p - vec2(-0.07, -0.09);
    float shine = exp(-dot(light, light) * 260.0);
    vec4 dot = vec4(paint * (0.42 + 0.72 * round_) + shine * 0.9, body * 0.95);`};class Cr{constructor(e,t){d(this,"points");d(this,"speed");const o=Tr[e],a=new Float32Array(o.count*3),i=new Float32Array(o.count),r=new Float32Array(o.count*3),n=o.colors.map(u=>new D(u));for(let u=0;u<o.count;u+=1)a[u*3]=(Math.random()-.5)*6.4,a[u*3+1]=Math.random()*9,a[u*3+2]=o.shape==="sweet"?-3.4+Math.random()*2:-2.6+Math.random()*4.4,i[u]=Math.random(),n[u%n.length].toArray(r,u*3);const c=new ue;c.setAttribute("position",new ke(a,3)),c.setAttribute("aSeed",new ke(i,1)),c.setAttribute("aColor",new ke(r,3));const h=new he({transparent:!0,depthWrite:!1,blending:o.shape==="ember"?X:Cs,uniforms:{uTime:{value:0},uTravel:{value:0},uSway:{value:o.sway},uSize:{value:o.size*t}},vertexShader:`
        attribute float aSeed;
        attribute vec3 aColor;
        uniform float uTime;
        uniform float uTravel;
        uniform float uSway;
        uniform float uSize;
        varying float vSeed;
        varying float vFade;
        varying vec3 vColor;
        void main() {
          vSeed = aSeed;
          vColor = aColor;
          float y = mod(position.y + uTravel * (0.6 + aSeed * 0.8), 9.0) - 4.5;
          vec3 at = vec3(position.x + sin(uTime * (0.5 + aSeed) + aSeed * 30.0) * uSway, y, position.z);
          vFade = smoothstep(4.5, 3.0, abs(y));
          vec4 view = viewMatrix * vec4(at, 1.0);
          gl_Position = projectionMatrix * view;
          gl_PointSize = uSize * (0.55 + aSeed * 0.75) * (7.0 / max(1.0, -view.z));
        }
      `,fragmentShader:`
        uniform float uTime;
        varying float vSeed;
        varying float vFade;
        varying vec3 vColor;
        void main() {
          vec2 p = gl_PointCoord - 0.5;
          ${kr[o.shape]}
          if (dot.a < 0.01) discard;
          gl_FragColor = vec4(dot.rgb, dot.a * vFade * 0.85);
          #include <colorspace_fragment>
        }
      `});this.points=new xo(c,h),this.points.frustumCulled=!1,this.speed=o.speed}update(e,t){const{uTime:o,uTravel:a}=this.points.material.uniforms;o.value+=e,a.value=(a.value+e*this.speed*(1+t*2.2))%900}dispose(){this.points.removeFromParent(),this.points.geometry.dispose(),this.points.material.dispose()}}const wo=[{tier:"none",from:0},{tier:"combo",from:3},{tier:"overdrive",from:5},{tier:"max-flow",from:7},{tier:"supernova",from:12},{tier:"cublyno",from:20}],sa=2600,Pr=1500,Ar=100,Er=600,Dr=900,Br=1200,fl=3500;function qt(s){let e=0;for(;e+1<wo.length&&s>=wo[e+1].from;)e+=1;return e}function Rr(s){return wo[qt(s)].tier}function Ir(s){return Math.max(Pr,sa-Math.max(0,s-1)*Ar)}class vl{constructor(){d(this,"streak",0);d(this,"bestStreak",0);d(this,"cubeRun",0);d(this,"bestCubeRun",0);d(this,"cubeHits",0);d(this,"expiresAt",-1/0);d(this,"windowMs",sa);d(this,"hasRotationGrace",!1);d(this,"frozenRemainingMs",null)}registerHit(e,t){this.setFrozen(!1,e),this.update(e);const o=qt(this.streak),a=(t==null?void 0:t.plates)??1;return this.streak+=a,this.bestStreak=Math.max(this.bestStreak,this.streak),this.cubeRun+=a,this.cubeHits+=a,this.bestCubeRun=Math.max(this.bestCubeRun,this.cubeRun),this.openWindow(e,Ir(this.streak)+(t!=null&&t.faceCompleted?Er:0)),this.hasRotationGrace=!0,{streak:this.streak,tier:Rr(this.streak),tierUp:qt(this.streak)>o}}fall(e){const t=qt(this.streak);return this.streak=t>0?wo[t-1].from:0,this.cubeRun=0,this.openWindow(e,Br),this.streak}update(e){if(this.streak===0||this.frozenRemainingMs!==null||e<=this.expiresAt)return!1;for(;this.streak>0&&e>this.expiresAt;)this.fall(this.expiresAt);return!0}grantRotation(e){this.streak===0||!this.hasRotationGrace||e>this.expiresAt||(this.hasRotationGrace=!1,this.openWindow(e,this.expiresAt-e+Dr))}setFrozen(e,t,o=0){if(e===(this.frozenRemainingMs!==null))return;if(e){this.frozenRemainingMs=Math.max(0,this.expiresAt-t);return}const a=Math.max(o,this.frozenRemainingMs??0);this.frozenRemainingMs=null,this.streak>0&&(this.expiresAt=t+a),this.windowMs=Math.max(this.windowMs,a)}getRemainingRatio(e){if(this.streak===0)return 0;const t=this.frozenRemainingMs??this.expiresAt-e;return Math.max(0,Math.min(1,t/this.windowMs))}getStreak(){return this.streak}getBestStreak(){return this.bestStreak}getBestCubeRun(){return this.bestCubeRun}getCubeHits(){return this.cubeHits}startNextCube(){this.bestStreak=0,this.cubeRun=0,this.bestCubeRun=0,this.cubeHits=0}reset(){this.streak=0,this.expiresAt=-1/0,this.windowMs=sa,this.hasRotationGrace=!1,this.frozenRemainingMs=null}resetRun(){this.reset(),this.startNextCube()}openWindow(e,t){this.windowMs=t,this.expiresAt=e+t}}function Lr(s){const e=[...s].sort((a,i)=>a.x-i.x||a.y-i.y),t=(a,i,r)=>(i.x-a.x)*(r.y-a.y)-(i.y-a.y)*(r.x-a.x),o=a=>{const i=[];for(const r of a){for(;i.length>=2&&t(i.at(-2),i.at(-1),r)<=0;)i.pop();i.push(r)}return i.slice(0,-1)};return[...o(e),...o(e.reverse())]}function gl(s,e){const t=[];return s.forEach((o,a)=>{const i=s[(a+1)%s.length],r=Math.max(1,Math.round(Math.hypot(i.x-o.x,i.y-o.y)/e));for(let n=0;n<r;n+=1)t.push({x:o.x+(i.x-o.x)*n/r,y:o.y+(i.y-o.y)*n/r})}),t}function wl(s){if(s.length===0)return null;const e=s.map(({x:n})=>n),t=s.map(({y:n})=>n),[o,a,i,r]=[Math.min(...e),Math.max(...e),Math.min(...t),Math.max(...t)];return{x:(o+a)/2,y:(i+r)/2,radius:(a-o+r-i)*.225}}const tt=512,Oo=210,zr=.9,Hs=[{hue:218,sat:.6},{hue:176,sat:.7},{hue:262,sat:.55},{hue:150,sat:.6},{hue:300,sat:.55},{hue:200,sat:.8},{hue:328,sat:.5},{hue:240,sat:.65},{hue:120,sat:.45},{hue:33,sat:.8}],Ho={top:.0165,mid:.007,bottom:.0024};function yl(s){return Math.max(0,Math.min(Hs.length-1,Math.floor((s-1)/10)))}function _o(s,e,t){const o=new D().setHSL(s/360,e,.2),a=.2126*o.r+.7152*o.g+.0722*o.b;return o.multiplyScalar(t/a).getStyle()}function Gr(s,e){if(e!==null&&!s.show){const{hue:o,sat:a}=Hs[e];return{top:_o(o,a,Ho.top),mid:_o(o,a,Ho.mid),bottom:_o(o,a,Ho.bottom)}}const t=new D(s.coreDeep);return{top:new D("#121A2B").lerp(t,.12).getStyle(),mid:new D("#0A101D").lerp(t,.12).getStyle(),bottom:new D("#050810").lerp(t,.08).getStyle()}}class Or{constructor(){d(this,"texture",null);d(this,"ctx",null);d(this,"colors",null);d(this,"next",null);d(this,"wave",0);if(typeof document>"u")return;const e=document.createElement("canvas");e.width=tt,e.height=tt,this.ctx=e.getContext("2d"),this.ctx&&(this.texture=new xe(e),this.texture.colorSpace=bt)}show(e,t=!1){const o=this.next??this.colors;if(!(o&&o.top===e.top&&o.bottom===e.bottom)){if(t&&this.colors){this.next=e,this.wave=0;return}this.colors=e,this.next=null,this.paint()}}update(e){this.next&&(this.wave=Math.min(1,this.wave+e/zr),this.wave>=1&&(this.colors=this.next,this.next=null),this.paint())}fill(e,t){const o=e.createRadialGradient(tt/2,Oo,24,tt/2,tt/2,380);o.addColorStop(0,t.top),o.addColorStop(.58,t.mid),o.addColorStop(1,t.bottom),e.fillStyle=o,e.fillRect(0,0,tt,tt)}paint(){const{ctx:e,texture:t,colors:o,next:a}=this;if(!(!e||!t||!o)){if(this.fill(e,o),a){const i=40+(1-(1-this.wave)**2)*420;e.save(),e.beginPath(),e.arc(tt/2,Oo+40,i,0,Math.PI*2),e.clip(),this.fill(e,a),e.restore(),e.strokeStyle=`rgba(210, 226, 255, ${.2*(1-this.wave)})`,e.lineWidth=7,e.beginPath(),e.arc(tt/2,Oo+40,i,0,Math.PI*2),e.stroke()}t.needsUpdate=!0}}dispose(){var e;(e=this.texture)==null||e.dispose()}}const _s=new b(0,1,0),Ws=new Be().setFromEuler(new oe(.42,-.58,.06,"YXZ")).multiply(new Be().setFromAxisAngle(_s,1.48)),Hr=new Be().setFromEuler(new oe(.24,-.34,.02,"YXZ")),_r=new Be().setFromAxisAngle(new b(1,0,0),Math.PI),Wr=[1,3,2,4,5,7,6].map(s=>{const e=new Be().setFromAxisAngle(_s,s%4*(Math.PI/2));return Ws.clone().multiply(s>=4?_r.clone().multiply(e):e)}),Vs=1.51;function Vr(s,e){return Vs*((1-s)**2-(1-e)**2)}function Nr(s){const e=new b;return Object.keys(De).filter(t=>e.fromArray(De[t].normal).applyQuaternion(s).z>.2)}function qr(s){const e=new Map(s.plates.map(i=>[i.id,i])),t=s.plates.filter(i=>ga(s.size,i,e)===null).map(i=>_e(i.id).face),o=i=>{const r=Nr(i);return t.filter(n=>r.includes(n)).length},a=s.id<=2?Hr:Ws;return o(a)>0?a:Wr.reduce((i,r)=>o(r)>o(i)?r:i,a)}const jr=.028,Ur=.045,Yr=45,Xr=24;function $r(s,e,t){const o=e?1:0,a=o+(s-o)*Math.exp(-t*(e?Yr:Xr));return!e&&a<.01?0:a}function Zr(s,e){return new he({uniforms:{uTime:{value:0},uOverdrive:{value:0},uPulse:{value:0},uOpacity:{value:.34},uPrimary:{value:new D(s)},uSecondary:{value:new D(e)}},vertexShader:`
      varying vec3 vWorldNormal;
      varying vec3 vViewDir;
      varying vec3 vLocalPos;

      void main() {
        vLocalPos = position;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - worldPos.xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uOverdrive;
      uniform float uPulse;
      uniform float uOpacity;
      uniform vec3 uPrimary;
      uniform vec3 uSecondary;

      varying vec3 vWorldNormal;
      varying vec3 vViewDir;
      varying vec3 vLocalPos;

      void main() {
        vec3 n = normalize(vWorldNormal);
        vec3 v = normalize(vViewDir);
        float ndotv = clamp(abs(dot(n, v)), 0.0, 1.0);
        float fresnel = pow(1.0 - ndotv, 2.35);

        float speed = 1.6 + uOverdrive * 3.4;
        float waveA = 0.5 + 0.5 * sin(vLocalPos.y * 7.5 - uTime * speed + vLocalPos.x * 3.0);
        float waveB = 0.5 + 0.5 * cos(vLocalPos.z * 6.5 + uTime * (speed * 0.72) - vLocalPos.y * 2.5);
        float harmonic = smoothstep(0.28, 0.96, waveA * 0.6 + waveB * 0.4);

        vec3 baseCol = mix(uSecondary, uPrimary, 0.45 + 0.55 * waveA);
        vec3 hotCol = mix(baseCol, vec3(1.0, 0.96, 0.86), clamp(uOverdrive * 0.35 + uPulse * 0.55, 0.0, 0.82));

        float intensity = (0.42 + harmonic * 0.58) * (0.65 + uOverdrive * 0.75 + uPulse * 1.15);
        float alpha = clamp(fresnel * uOpacity * intensity, 0.0, 0.92);

        gl_FragColor = vec4(hotCol * (1.05 + uOverdrive * 0.45 + uPulse * 0.85), alpha);
      }
    `,transparent:!0,depthWrite:!1,blending:X,side:vi,toneMapped:!1})}function Kr(s,e,t=135){const o=new Float32Array(t*3),a=new Float32Array(t),i=new Float32Array(t),r=new Float32Array(t);let n=4219;const c=()=>(n=n*16807%2147483647,(n-1)/2147483646);for(let p=0;p<t;p+=1){const v=c()*Math.PI*2,f=Math.acos(2*c()-1),g=5.4+c()*6.2,F=g*Math.sin(f)*Math.cos(v),y=g*Math.sin(f)*Math.sin(v),M=-1.6-Math.abs(g*Math.cos(f))*.78+(c()-.5)*2.2;o[p*3]=F,o[p*3+1]=y,o[p*3+2]=M,a[p]=.55+c()*1.35,i[p]=c()*Math.PI*2,r[p]=c()}const h=new ue;h.setAttribute("position",new ke(o,3)),h.setAttribute("aScale",new ke(a,1)),h.setAttribute("aPhase",new ke(i,1)),h.setAttribute("aMix",new ke(r,1));const u=new he({uniforms:{uTime:{value:0},uOverdrive:{value:0},uPulse:{value:0},uPixelRatio:{value:1},uOpacity:{value:.52},uPrimary:{value:new D(s)},uSecondary:{value:new D(e)}},vertexShader:`
      attribute float aScale;
      attribute float aPhase;
      attribute float aMix;

      uniform float uTime;
      uniform float uOverdrive;
      uniform float uPulse;
      uniform float uPixelRatio;

      varying float vMix;
      varying float vTwinkle;

      void main() {
        vMix = aMix;
        float driftRate = 0.24 + uOverdrive * 0.42;
        vec3 pos = position;
        pos.x += sin(uTime * driftRate + aPhase) * 0.26;
        pos.y += cos(uTime * (driftRate * 0.85) + aPhase * 1.3) * 0.24;
        pos.z += sin(uTime * 0.3 + aPhase * 0.7) * 0.18;

        vTwinkle = 0.45 + 0.55 * sin(uTime * (1.2 + uOverdrive * 2.4) + aPhase * 2.1);

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        float size = (16.0 * aScale * (1.0 + uOverdrive * 0.35 + uPulse * 0.55)) * uPixelRatio;
        gl_PointSize = clamp(size / max(1.0, -mvPosition.z), 1.5, 18.0);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      uniform float uOverdrive;
      uniform float uPulse;
      uniform float uOpacity;
      uniform vec3 uPrimary;
      uniform vec3 uSecondary;

      varying float vMix;
      varying float vTwinkle;

      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        float soft = smoothstep(0.5, 0.06, d);
        float core = smoothstep(0.24, 0.0, d);

        vec3 col = mix(uSecondary, uPrimary, vMix);
        col = mix(col, vec3(1.0, 0.97, 0.9), core * (0.45 + uOverdrive * 0.35));
        float alpha = soft * vTwinkle * uOpacity * (0.72 + uOverdrive * 0.55 + uPulse * 0.6);

        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.85));
      }
    `,transparent:!0,depthWrite:!1,blending:X,toneMapped:!1}),m=new xo(h,u);return m.frustumCulled=!1,{points:m,geometry:h,material:u}}const yo=new D("#FFFFFF");function ce(s,e){return`rgba(${Math.round(s.r*255)}, ${Math.round(s.g*255)}, ${Math.round(s.b*255)}, ${e})`}function Xe(s,e,t=!0){return t&&(s.colorSpace=bt),s.anisotropy=e,s.needsUpdate=!0,s}function Qa(s,e,t,o,a,i){s.beginPath(),s.moveTo(e+i,t),s.lineTo(e+o-i,t),s.quadraticCurveTo(e+o,t,e+o,t+i),s.lineTo(e+o,t+a-i),s.quadraticCurveTo(e+o,t+a,e+o-i,t+a),s.lineTo(e+i,t+a),s.quadraticCurveTo(e,t+a,e,t+a-i),s.lineTo(e,t+i),s.quadraticCurveTo(e,t,e+i,t),s.closePath()}function Qr(s){if(typeof document>"u")return null;const e=256,t=4,o=document.createElement("canvas");o.width=e,o.height=e;const a=o.getContext("2d"),i=document.createElement("canvas");i.width=e,i.height=e;const r=i.getContext("2d");if(!a||!r)return null;const n=e/t;for(let u=0;u<n;u++)for(let m=0;m<n;m++){const v=(m+u)%4<2,f=m*t,g=u*t,F=v?a.createLinearGradient(f,g,f+t,g):a.createLinearGradient(f,g,f,g+t);v?(F.addColorStop(0,"#C4CAD4"),F.addColorStop(.5,"#E2E6EE"),F.addColorStop(1,"#C4CAD4")):(F.addColorStop(0,"#B4BAC6"),F.addColorStop(.5,"#D2D8E2"),F.addColorStop(1,"#B4BAC6")),a.fillStyle=F,a.fillRect(f,g,t,t),a.fillStyle="rgba(0, 0, 0, 0.10)",a.fillRect(f,g,t,1),a.fillRect(f,g,1,t);const y=v?r.createLinearGradient(f,g,f+t,g):r.createLinearGradient(f,g,f,g+t);y.addColorStop(0,"#707070"),y.addColorStop(.5,v?"#C8C8C8":"#A8A8A8"),y.addColorStop(1,"#707070"),r.fillStyle=y,r.fillRect(f,g,t,t)}const c=Xe(new xe(o),s,!0);c.wrapS=rt,c.wrapT=rt,c.repeat.set(4,4);const h=Xe(new xe(i),s,!1);return h.wrapS=rt,h.wrapT=rt,h.repeat.set(4,4),{map:c,bumpMap:h}}function Jr(s){if(typeof document>"u")return null;const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d");return t?(t.clearRect(0,0,512,512),t.scale(2,2),t.save(),t.lineWidth=2.4,t.strokeStyle="rgba(210, 240, 255, 0.34)",Qa(t,9,9,238,238,15),t.stroke(),t.lineWidth=1.2,t.strokeStyle="rgba(245, 252, 255, 0.92)",Qa(t,9,9,238,238,15),t.stroke(),t.restore(),Xe(new xe(e),s,!0)):null}function en(){if(typeof document>"u")return null;const s=document.createElement("canvas");s.width=256,s.height=128;const e=s.getContext("2d");if(!e)return null;const t=e.createLinearGradient(0,0,256,0);t.addColorStop(0,"rgba(46, 235, 255, 0)"),t.addColorStop(.55,"rgba(46, 235, 255, 0.42)"),t.addColorStop(.92,"rgba(180, 248, 255, 0.82)"),t.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=t,e.fillRect(0,18,256,92),e.globalCompositeOperation="destination-in";const o=e.createLinearGradient(0,0,0,128);o.addColorStop(0,"rgba(0, 0, 0, 0)"),o.addColorStop(.25,"rgba(0, 0, 0, 1)"),o.addColorStop(.75,"rgba(0, 0, 0, 1)"),o.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=o,e.fillRect(0,0,256,128);const a=new xe(s);return a.colorSpace=bt,a}function tn(){if(typeof document>"u")return null;const s=document.createElement("canvas");s.width=64,s.height=64;const e=s.getContext("2d");if(!e)return null;const t=e.createLinearGradient(0,0,64,0);t.addColorStop(0,"rgba(255,255,255,0)"),t.addColorStop(.45,"rgba(255,255,255,0.22)"),t.addColorStop(1,"rgba(255,255,255,1)"),e.fillStyle=t,e.fillRect(0,0,64,64);const o=e.createLinearGradient(0,0,0,64);o.addColorStop(0,"rgba(0,0,0,0.25)"),o.addColorStop(.18,"rgba(0,0,0,1)"),o.addColorStop(.82,"rgba(0,0,0,1)"),o.addColorStop(1,"rgba(0,0,0,0.25)"),e.globalCompositeOperation="destination-in",e.fillStyle=o,e.fillRect(0,0,64,64);const a=new xe(s);return a.colorSpace=bt,a}function on(){if(typeof document>"u")return null;const s=document.createElement("canvas");s.width=256,s.height=256;const e=s.getContext("2d");if(!e)return null;const t=e.createRadialGradient(128,128,2,128,128,126);t.addColorStop(0,"rgba(120, 248, 255, 0.58)"),t.addColorStop(.24,"rgba(42, 224, 255, 0.28)"),t.addColorStop(.58,"rgba(74, 136, 255, 0.08)"),t.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=t,e.fillRect(0,0,256,256);const o=new xe(s);return o.colorSpace=bt,o}function an(s,e){if(typeof document>"u")return null;const t=512,o=document.createElement("canvas");o.width=t,o.height=t;const a=o.getContext("2d");if(!a)return null;const i=new D(s.corePrimary),r=new D(s.coreSecondary),n=new D(s.coreDeep),c=a.createRadialGradient(256,256,30,256,256,360);return c.addColorStop(0,ce(n,.34)),c.addColorStop(.68,ce(i,.22)),c.addColorStop(1,ce(r,.44)),a.fillStyle=c,a.fillRect(0,0,t,t),a.save(),a.strokeStyle=ce(i.clone().lerp(yo,.35),.72),a.lineWidth=10,a.shadowColor=ce(i,.85),a.shadowBlur=18,a.strokeRect(8,8,t-16,t-16),a.restore(),a.save(),a.strokeStyle=ce(i.clone().lerp(yo,.45),.18),a.lineWidth=1.6,a.beginPath(),a.moveTo(0,128),a.lineTo(148,0),a.moveTo(t,152),a.lineTo(352,0),a.moveTo(0,368),a.lineTo(164,t),a.moveTo(t,384),a.lineTo(368,t),a.moveTo(54,464),a.lineTo(464,54),a.stroke(),a.restore(),Xe(new xe(o),e,!0)}function sn(s,e){if(typeof document>"u")return null;const t=512,o=document.createElement("canvas");o.width=t,o.height=t;const a=o.getContext("2d");if(!a)return null;a.clearRect(0,0,t,t);const i=new D(s.corePrimary),r=new D(s.coreSecondary),n=i.clone().lerp(yo,.58),c=[[112,136,172,ce(i,.34)],[372,148,168,ce(r,.28)],[256,276,200,ce(i,.42)],[104,408,160,ce(r,.28)],[404,396,170,ce(i,.32)],[244,48,132,ce(n,.22)]];for(const[p,v,f,g]of c)for(const F of[-t,0,t])for(const y of[-t,0,t]){const M=a.createRadialGradient(p+F,v+y,6,p+F,v+y,f);M.addColorStop(0,g),M.addColorStop(.55,ce(i,.1)),M.addColorStop(1,"rgba(0, 0, 0, 0)"),a.fillStyle=M,a.beginPath(),a.arc(p+F,v+y,f,0,Math.PI*2),a.fill()}let h=4242;const u=()=>(h=h*16807%2147483647,(h-1)/2147483646);a.save(),a.lineCap="round",a.lineJoin="round";for(let p=0;p<16;p++){let v=u()*t,f=u()*t;const g=6+Math.floor(u()*5),F=[[v,f]];let y=u()*Math.PI*2;for(let M=0;M<g;M++){y+=(u()-.5)*1.15;const x=22+u()*28;v+=Math.cos(y)*x,f+=Math.sin(y)*x,F.push([v,f])}for(const M of[-t,0,t])for(const x of[-t,0,t])a.strokeStyle=ce(n,.55),a.lineWidth=1.8,a.shadowColor=ce(i,.9),a.shadowBlur=10,a.beginPath(),F.forEach(([C,P],A)=>{A===0?a.moveTo(C+M,P+x):a.lineTo(C+M,P+x)}),a.stroke()}a.restore();for(let p=0;p<160;p++){const v=u()*t,f=u()*t,g=.8+u()*2;a.fillStyle=ce(yo,.45+u()*.45),a.beginPath(),a.arc(v,f,g,0,Math.PI*2),a.fill()}const m=Xe(new xe(o),e,!0);return m.wrapS=rt,m.wrapT=rt,m}function rn(s,e){if(typeof document>"u")return null;const t=512,o=document.createElement("canvas");o.width=t,o.height=t;const a=o.getContext("2d");if(!a)return null;a.clearRect(0,0,t,t);const i=new D(s.corePrimary),r=new D(s.coreSecondary),n=a.createRadialGradient(256,256,2,256,256,246);n.addColorStop(0,"rgba(255, 255, 255, 1.0)"),n.addColorStop(.11,"rgba(230, 252, 255, 0.92)"),n.addColorStop(.26,ce(i,.56)),n.addColorStop(.54,ce(r,.18)),n.addColorStop(1,"rgba(0, 0, 0, 0)"),a.fillStyle=n,a.fillRect(0,0,t,t);for(const[c,h]of[[210,12],[14,200]]){a.save(),a.translate(256,256),a.scale(c/200,h/200);const u=a.createRadialGradient(0,0,0,0,0,200);u.addColorStop(0,"rgba(255, 255, 255, 0.72)"),u.addColorStop(.35,ce(i,.3)),u.addColorStop(1,"rgba(0, 0, 0, 0)"),a.fillStyle=u,a.beginPath(),a.arc(0,0,200,0,Math.PI*2),a.fill(),a.restore()}return Xe(new xe(o),e,!0)}function zt(s){if(typeof document>"u")return null;const e=64,t=document.createElement("canvas");t.width=e,t.height=e;const o=t.getContext("2d");if(!o)return null;const a=o.createRadialGradient(32,32,0,32,32,30);return a.addColorStop(0,"rgba(255, 255, 255, 1)"),a.addColorStop(.28,"rgba(220, 250, 255, 0.78)"),a.addColorStop(.65,"rgba(80, 225, 255, 0.22)"),a.addColorStop(1,"rgba(0, 0, 0, 0)"),o.fillStyle=a,o.fillRect(0,0,e,e),Xe(new xe(t),s,!0)}function Ja(s,e,t,o,a=!1){if(typeof document>"u")return null;const i=document.createElement("canvas");i.width=512,i.height=512;const r=i.getContext("2d");if(!r)return null;r.clearRect(0,0,512,512),r.scale(2,2),r.save(),r.strokeStyle=t?e:a?"rgba(240, 246, 255, 0.55)":"#1A243A",r.lineWidth=t?5.2:3.2,r.lineCap="round",t&&(r.shadowColor=e,r.shadowBlur=16);const n=22,c=34;r.beginPath(),r.moveTo(n,n+c),r.lineTo(n,n),r.lineTo(n+c,n),r.moveTo(256-n-c,n),r.lineTo(256-n,n),r.lineTo(256-n,n+c),r.moveTo(n,256-n-c),r.lineTo(n,256-n),r.lineTo(n+c,256-n),r.moveTo(256-n-c,256-n),r.lineTo(256-n,256-n),r.lineTo(256-n,256-n-c),r.stroke(),r.restore(),r.save(),r.textAlign="center",r.textBaseline="middle",r.fillStyle=a?"#F4F8FF":t?"#080C16":"#0D1426";const h=s.length>=8?33:s.length>=7?37:44;return r.font=`900 ${h}px Outfit, system-ui, -apple-system, "Segoe UI", sans-serif`,r.fillText(s,128,120),r.restore(),r.save(),r.fillStyle=e,t?(r.shadowColor=e,r.shadowBlur=18,r.fillRect(62,162,132,7)):r.fillRect(82,164,92,5.5),r.restore(),Xe(new xe(i),o,!0)}function nn(s,e){if(typeof document>"u")return null;const t=256,o=document.createElement("canvas");o.width=t,o.height=t;const a=o.getContext("2d"),i=document.createElement("canvas");i.width=t,i.height=t;const r=i.getContext("2d");if(!a||!r)return null;r.fillStyle="#808080",r.fillRect(0,0,t,t);let n=.012;if(s==="kintsugi-gold"){const u=a.createLinearGradient(0,0,t,t);u.addColorStop(0,"#E3BE52"),u.addColorStop(.5,"#C99B28"),u.addColorStop(1,"#AE8018"),a.fillStyle=u,a.fillRect(0,0,t,t);for(let v=0;v<t;v+=3)a.fillStyle=v%6===0?"rgba(255, 245, 190, 0.07)":"rgba(65, 40, 5, 0.06)",a.fillRect(0,v,t,1.5);a.strokeStyle="#7A5200",a.lineWidth=3.2,a.strokeRect(16,16,t-32,t-32),a.strokeStyle="rgba(255, 236, 150, 0.65)",a.lineWidth=1.6,a.strokeRect(23,23,t-46,t-46),r.strokeStyle="#2A2A2A",r.lineWidth=4,r.strokeRect(16,16,t-32,t-32);const m=10,p=22;a.strokeStyle="#FFE066",a.lineWidth=4,a.beginPath(),a.moveTo(m,m+p),a.lineTo(m,m),a.lineTo(m+p,m),a.moveTo(t-m-p,m),a.lineTo(t-m,m),a.lineTo(t-m,m+p),a.moveTo(m,t-m-p),a.lineTo(m,t-m),a.lineTo(m+p,t-m),a.moveTo(t-m-p,t-m),a.lineTo(t-m,t-m),a.lineTo(t-m,t-m-p),a.stroke(),n=.012}else if(s==="hex-platinum"){const u=a.createLinearGradient(0,0,t,t);u.addColorStop(0,"#B8C9CE"),u.addColorStop(.5,"#9CB2B8"),u.addColorStop(1,"#8299A0"),a.fillStyle=u,a.fillRect(0,0,t,t);for(let f=0;f<t;f+=3)a.fillStyle=f%6===0?"rgba(255, 255, 255, 0.08)":"rgba(15, 30, 35, 0.05)",a.fillRect(0,f,t,1.5);const m=17,p=22,v=f=>{f.beginPath(),f.moveTo(m+p,m),f.lineTo(t-m-p,m),f.lineTo(t-m,m+p),f.lineTo(t-m,t-m-p),f.lineTo(t-m-p,t-m),f.lineTo(m+p,t-m),f.lineTo(m,t-m-p),f.lineTo(m,m+p),f.closePath()};v(a),a.strokeStyle="rgba(20, 44, 48, 0.55)",a.lineWidth=2.8,a.stroke(),v(r),r.strokeStyle="#282828",r.lineWidth=4,r.stroke(),a.strokeStyle="#10B981",a.lineWidth=4,a.lineCap="round",a.beginPath(),a.moveTo(56,17),a.lineTo(t-56,17),a.moveTo(56,t-17),a.lineTo(t-56,t-17),a.stroke(),n=.012}else if(s==="crystal-diamond"){const u=a.createLinearGradient(0,0,t,t);u.addColorStop(0,"#B5D8EE"),u.addColorStop(.5,"#91BEDC"),u.addColorStop(1,"#71A3C7"),a.fillStyle=u,a.fillRect(0,0,t,t),a.strokeStyle="rgba(12, 56, 98, 0.55)",a.lineWidth=2.8,a.strokeRect(16,16,t-32,t-32),a.strokeStyle="rgba(255, 255, 255, 0.72)",a.lineWidth=2,a.beginPath(),a.moveTo(0,0),a.lineTo(16,16),a.moveTo(t,0),a.lineTo(t-16,16),a.moveTo(0,t),a.lineTo(16,t-16),a.moveTo(t,t),a.lineTo(t-16,t-16),a.moveTo(128,22),a.lineTo(234,128),a.lineTo(128,234),a.lineTo(22,128),a.closePath(),a.stroke(),r.strokeStyle="#282828",r.lineWidth=3.5,r.strokeRect(16,16,t-32,t-32),n=.012}else if(s==="plasma-circuit"){const u=a.createRadialGradient(128,128,16,128,128,180);u.addColorStop(0,"#271738"),u.addColorStop(1,"#120B1C"),a.fillStyle=u,a.fillRect(0,0,t,t),a.strokeStyle="rgba(255, 255, 255, 0.04)",a.lineWidth=1;for(let p=0;p<t;p+=8)a.beginPath(),a.moveTo(p,0),a.lineTo(p,t),a.moveTo(0,p),a.lineTo(t,p),a.stroke();const m=[{color:"#FF4FD8",pts:[[16,16],[76,16],[104,44],[104,84]]},{color:"#00F0FF",pts:[[240,20],[182,20],[156,46],[156,92]]},{color:"#00F0FF",pts:[[18,238],[84,238],[110,212],[110,174]]},{color:"#FF4FD8",pts:[[238,236],[174,236],[148,210],[148,168]]},{color:"#FF4FD8",pts:[[22,128],[64,128],[82,110]]},{color:"#00F0FF",pts:[[234,128],[192,128],[174,146]]}];for(const p of m){a.strokeStyle=p.color,a.lineWidth=3,a.lineCap="round",a.lineJoin="round",a.beginPath(),p.pts.forEach(([f,g],F)=>F===0?a.moveTo(f,g):a.lineTo(f,g)),a.stroke();const v=p.pts[p.pts.length-1];a.fillStyle="#FFFFFF",a.beginPath(),a.arc(v[0],v[1],4.2,0,Math.PI*2),a.fill(),r.strokeStyle="#DFDFDF",r.lineWidth=3.5,r.beginPath(),p.pts.forEach(([f,g],F)=>F===0?r.moveTo(f,g):r.lineTo(f,g)),r.stroke()}n=.015}else if(s==="brushed-titanium"){const u=a.createLinearGradient(0,0,0,t);u.addColorStop(0,"#A8B7C9"),u.addColorStop(.5,"#8696AA"),u.addColorStop(1,"#718296"),a.fillStyle=u,a.fillRect(0,0,t,t);for(let p=0;p<t;p+=2){const v=.05+p*19%11*.012;a.fillStyle=p%4===0?`rgba(255,255,255,${v})`:`rgba(18,26,38,${v})`,a.fillRect(0,p,t,1.5),r.fillStyle=p%4===0?"#969696":"#6A6A6A",r.fillRect(0,p,t,1.5)}a.strokeStyle="rgba(20, 30, 44, 0.55)",a.lineWidth=4,a.strokeRect(18,18,t-36,t-36),r.strokeStyle="#202020",r.lineWidth=5,r.strokeRect(18,18,t-36,t-36);const m=[[30,30],[t-30,30],[30,t-30],[t-30,t-30]];for(const[p,v]of m)a.fillStyle="#DCE6F2",a.beginPath(),a.arc(p,v,5,0,Math.PI*2),a.fill(),a.strokeStyle="#334155",a.lineWidth=1.6,a.stroke(),r.fillStyle="#EAEAEA",r.beginPath(),r.arc(p,v,5,0,Math.PI*2),r.fill();n=.016}else if(s==="magma-veins"){const u=a.createRadialGradient(128,128,20,128,128,180);u.addColorStop(0,"#4B3122"),u.addColorStop(1,"#261710"),a.fillStyle=u,a.fillRect(0,0,t,t);const m=[[[0,72],[58,92],[108,66],[162,110],[256,86]],[[58,92],[74,168],[32,256]],[[162,110],[186,182],[244,256]],[[74,168],[136,194],[186,182]]];for(const p of m)a.strokeStyle="rgba(255, 110, 0, 0.55)",a.lineWidth=9,a.lineCap="round",a.lineJoin="round",a.beginPath(),p.forEach(([v,f],g)=>g===0?a.moveTo(v,f):a.lineTo(v,f)),a.stroke(),a.strokeStyle="#FFD166",a.lineWidth=3,a.stroke(),r.strokeStyle="#1C1C1C",r.lineWidth=6,r.beginPath(),p.forEach(([v,f],g)=>g===0?r.moveTo(v,f):r.lineTo(v,f)),r.stroke();n=.02}else if(s==="cyber-grid"){const u=a.createLinearGradient(0,0,t,t);u.addColorStop(0,"#1C2C42"),u.addColorStop(1,"#101B2B"),a.fillStyle=u,a.fillRect(0,0,t,t),a.strokeStyle="rgba(0, 255, 255, 0.24)",a.lineWidth=1.5;for(let v=32;v<t;v+=32)a.beginPath(),a.moveTo(v,0),a.lineTo(v,t),a.moveTo(0,v),a.lineTo(t,v),a.stroke(),r.strokeStyle="#505050",r.lineWidth=2,r.beginPath(),r.moveTo(v,0),r.lineTo(v,t),r.moveTo(0,v),r.lineTo(t,v),r.stroke();a.strokeStyle="#00FFFF",a.lineWidth=4;const m=28,p=16;a.beginPath(),a.moveTo(p,p+m),a.lineTo(p,p),a.lineTo(p+m,p),a.moveTo(t-p-m,p),a.lineTo(t-p,p),a.lineTo(t-p,p+m),a.moveTo(p,t-p-m),a.lineTo(p,t-p),a.lineTo(p+m,t-p),a.moveTo(t-p-m,t-p),a.lineTo(t-p,t-p),a.lineTo(t-p,t-p-m),a.stroke(),n=.014}else if(s==="split-bicolor"){const u=t*.56;a.fillStyle="#F2F6FC",a.fillRect(0,0,t,t),a.save(),a.beginPath(),a.moveTo(u,0),a.lineTo(t,0),a.lineTo(t,t),a.lineTo(0,t),a.lineTo(0,u),a.closePath(),a.clip(),a.fillStyle="#141822",a.fillRect(0,0,t,t);for(let p=0;p<t;p+=6)for(let v=0;v<t;v+=6){const f=(v+p)/6%2===0;a.fillStyle=f?"rgba(255,255,255,0.055)":"rgba(0,0,0,0.22)",a.fillRect(v,p,5,5),r.fillStyle=f?"#929292":"#6C6C6C",r.fillRect(v,p,5,5)}a.restore();const m=a.createLinearGradient(0,u,u,0);m.addColorStop(0,"#FF5CE1"),m.addColorStop(.5,"#FFFFFF"),m.addColorStop(1,"#00F0FF"),a.strokeStyle="rgba(255, 92, 225, 0.48)",a.lineWidth=10,a.beginPath(),a.moveTo(0,u),a.lineTo(u,0),a.stroke(),a.strokeStyle=m,a.lineWidth=3.5,a.beginPath(),a.moveTo(0,u),a.lineTo(u,0),a.stroke(),r.strokeStyle="#202020",r.lineWidth=5,r.beginPath(),r.moveTo(0,u),r.lineTo(u,0),r.stroke(),n=.014}const c=Xe(new xe(o),e,!0),h=Xe(new xe(i),e,!1);return{map:c,bumpMap:h,bumpScale:n}}function Ns(s){const e=new Ps(s),t=new Yt;t.background=new D("#090E1A");const o=new U({color:"#FFFFFF"}),a=new U({color:"#A5F3FC"}),i=new U({color:"#FDE68A"}),r=new k(new pe(8,3),o);r.position.set(0,5,4),r.lookAt(0,0,0);const n=new k(new pe(5,8),a);n.position.set(-6,1,2),n.lookAt(0,0,0);const c=new k(new pe(5,8),i);c.position.set(6,1,2),c.lookAt(0,0,0);const h=new k(new pe(6,3),o);h.position.set(0,-4,4),h.lookAt(0,0,0),t.add(r,n,c,h);const u=e.fromScene(t,.04);return e.dispose(),r.geometry.dispose(),n.geometry.dispose(),c.geometry.dispose(),h.geometry.dispose(),o.dispose(),a.dispose(),i.dispose(),u.texture}const ia={1:"#FFB72B",2:"#1FE39A"},qs="#FF8E1C",Ht="#FF3FC4",Wo={steel:{light:"#C2C9D3",dark:"#20262F"},ice:{light:"#7FDDFF",dark:"#0E6CAB"},lock:{light:"#2A3245",dark:"#0C0E14"}},me=256,R=me/2;function js(s){let e=s;return()=>(e=e*16807%2147483647,e/2147483647)}function Ce(s,e,t){const o=r=>[1,3,5].map(n=>Number.parseInt(r.slice(n,n+2),16)),[a,i]=[o(s),o(e)];return`#${a.map((r,n)=>Math.round(r+(i[n]-r)*t).toString(16).padStart(2,"0")).join("")}`}function Vo(s,e,t){const o=e-t;[[o,-e],[e,-o],[e,o],[o,e],[-o,e],[-e,o],[-e,-o],[-o,-e]].forEach(([i,r],n)=>n===0?s.moveTo(R+i,R+r):s.lineTo(R+i,R+r)),s.closePath()}function ra(s,e,t){const o=me-e;s.moveTo(e+t,e),s.arcTo(o,e,o,o,t),s.arcTo(o,o,e,o,t),s.arcTo(e,o,e,e,t),s.arcTo(e,e,o,e,t),s.closePath()}function ln(s,e,t,o,a=1){const{color:i,isLight:r}=e,n=s.canvas.width/me,c=(h,u,m=1)=>{s.globalAlpha=m,s.strokeStyle=h,s.lineWidth=u,s.beginPath(),o(),s.stroke()};s.save(),s.lineCap="round",s.lineJoin="round",r?(s.save(),s.shadowColor="rgba(16, 26, 48, 0.55)",s.shadowBlur=3*n,s.shadowOffsetY=1.2*n,c(Ce(i,"#0A1226",.42),t+1.6),s.restore(),c(Ce(i,"#0A1226",.06),t),c(Ce(i,"#FFFFFF",.62),t*.26,.9)):(s.shadowColor=i,s.shadowBlur=15*n*a,c(i,t,.75),s.shadowBlur=5*n*a,c(i,t),s.shadowBlur=0,c(Ce(i,"#FFFFFF",.7),t*.44)),s.restore()}function cn(s,e,t,o){const a=document.createElement("canvas");a.width=s.canvas.width,a.height=s.canvas.height;const i=a.getContext("2d");if(!i)return;const r=a.width/me;i.scale(r,r),o(i),s.save(),s.shadowColor=e,s.shadowBlur=t*r,s.drawImage(a,0,0,me,me),s.restore()}function hn(s,e){const t=s.canvas.width/me,o=js(7),[a,i]=[119,84];s.save(),s.beginPath(),Vo(s,a,30),Vo(s,i,21);const r=s.createLinearGradient(18,8,238,248),n=e.isLight?["#8E9BAE","#5A677B","#C3CEDC","#6B788C","#3F4A5B","#7E8B9F"]:["#8B98AB","#465060","#C6D2E2","#5B6677","#272E3A","#6D7A8D"];[0,.2,.37,.47,.76,1].forEach((h,u)=>r.addColorStop(h,n[u])),s.shadowColor="rgba(0, 0, 0, 0.6)",s.shadowBlur=5*t,s.fillStyle=r,s.fill("evenodd"),s.shadowBlur=0,s.clip("evenodd");for(let h=0;h<90;h+=1){const u=o()*512-128;s.globalAlpha=.03+o()*.07,s.strokeStyle=o()>.45?"#FFFFFF":"#000000",s.lineWidth=.6+o()*.9,s.beginPath(),s.moveTo(u,0),s.lineTo(u+200,256),s.stroke()}s.globalAlpha=1;for(let h=0;h<4;h+=1)s.save(),s.translate(R,R),s.rotate(h*Math.PI/2),s.fillStyle="#0A0E16",s.fillRect(-1.6,-a,3.2,a-i),s.fillStyle="rgba(255, 255, 255, 0.5)",s.fillRect(1.6,-a,1.1,a-i),s.restore();s.restore();const c=(h,u,m,p,v)=>{const f=s.createLinearGradient(R-h,R-h,R+h,R+h);f.addColorStop(.1,m),f.addColorStop(.9,p),s.strokeStyle=f,s.lineWidth=v,s.beginPath(),Vo(s,h,u),s.stroke()};c(a-1,30,"rgba(255, 255, 255, 0.95)","rgba(5, 8, 14, 0.75)",2.4),c(i+1,21,"rgba(5, 8, 14, 0.85)","rgba(255, 255, 255, 0.8)",2.4);for(const[h,u]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const[m,p]=[R+h*89,R+u*89];s.fillStyle="#0A0E16",s.beginPath(),s.arc(m,p,8.6,0,Math.PI*2),s.fill();const v=s.createRadialGradient(m-2.4,p-2.8,.4,m,p,7.4);["#FFFFFF","#AEBACB","#39424F"].forEach((f,g)=>v.addColorStop([0,.42,1][g],f)),s.fillStyle=v,s.beginPath(),s.arc(m,p,7,0,Math.PI*2),s.fill()}}function un(s,e,t,o,a){const[i,r]=[Math.cos(o)*a,Math.sin(o)*a];s.lineWidth=.9+a/26,s.beginPath(),s.moveTo(e,t),s.lineTo(e+i,t+r),s.stroke(),s.lineWidth=.7+a/60,s.beginPath();for(const n of[.2,.4,.6,.8]){const c=a*.34*(1-n*.7);for(const h of[-.95,.95])s.moveTo(e+i*n,t+r*n),s.lineTo(e+i*n+Math.cos(o+h)*c,t+r*n+Math.sin(o+h)*c)}s.stroke()}function mn(s,e){const t=js(4242),o=(i,r)=>Math.min(1,Math.abs(i+r-me)/205)**1.35;s.save(),s.beginPath(),ra(s,6,12),s.clip();const a=s.createRadialGradient(R,R,62,R,R,172);a.addColorStop(0,"rgba(190, 240, 255, 0)"),a.addColorStop(.5,e.isLight?"rgba(60, 176, 226, 0.34)":"rgba(150, 226, 255, 0.2)"),a.addColorStop(1,e.isLight?"rgba(28, 140, 200, 0.75)":"rgba(225, 248, 255, 0.9)"),s.fillStyle=a,s.fillRect(0,0,me,me),cn(s,e.isLight?"rgba(8, 84, 138, 0.9)":"rgba(140, 225, 255, 0.95)",3,i=>{i.lineCap="round",i.strokeStyle="#FFFFFF",i.fillStyle="#FFFFFF";for(let r=0;r<220;r+=1){const n=Math.floor(r/55),c=8+(r/55-n)*240,[h,u]=[[c,8],[248,c],[256-c,248],[8,256-c]][n];i.globalAlpha=.5+t()*.4,i.beginPath(),i.arc(h,u,2.6+o(h,u)*7*t()+t()*1.8,0,Math.PI*2),i.fill()}for(let r=0;r<210;r+=1){const n=10+t()*236,c=Math.floor(t()*4),[h,u]=[[n,8],[248,n],[n,248],[8,n]][c],m=o(h,u),p=[Math.PI/2,Math.PI,-Math.PI/2,0][c],v=Math.atan2(R-u,R-h);i.globalAlpha=.3+m*.65,un(i,h,u,p*.55+v*.45+(t()-.5)*.7,6+m*40*(.4+t()*.6))}i.globalAlpha=.95,i.lineWidth=1.7;for(const[r,n,c,h]of[[10,10,44,50],[246,246,-46,-54],[10,96,32,20],[246,150,-30,-16]]){i.beginPath(),i.moveTo(r,n);for(const u of[.25,.5,.75,1])i.lineTo(r+c*u+(t()-.5)*11,n+h*u+(t()-.5)*11);i.stroke()}}),s.restore()}function dn(s,e){s.save(),s.lineCap="round",s.strokeStyle=e.isLight?Ce(e.color,"#0A1226",.55):Ce(e.color,"#FFFFFF",.25);for(let a=0;a<48;a+=1){const i=a/48*Math.PI*2;s.globalAlpha=a%4===0?.75:.4,s.lineWidth=a%4===0?2:1.3,s.beginPath(),s.moveTo(R+Math.cos(i)*113,R+Math.sin(i)*113),s.lineTo(R+Math.cos(i)*(a%4===0?119:117),R+Math.sin(i)*(a%4===0?119:117)),s.stroke()}s.restore();const o=s.canvas.width/me;for(const a of[0,Math.PI]){const[i,r]=[2.1,.31],n=(p,v)=>[R+Math.cos(v)*p,R+Math.sin(v)*p],c=()=>{s.beginPath();for(let p=0;p<=30;p+=1)s.lineTo(...n(104+7*(p/30)**.75,a+i*p/30));s.lineTo(...n(104+15.5,a+i-.02)),s.lineTo(...n(104-.5,a+i+r)),s.lineTo(...n(104-15.5,a+i-.02));for(let p=30;p>=0;p-=1)s.lineTo(...n(104-7*(p/30)**.75,a+i*p/30));s.closePath()};s.save(),e.isLight?(s.shadowColor="rgba(16, 26, 48, 0.6)",s.shadowBlur=3.5*o,s.shadowOffsetY=1.4*o,s.fillStyle=Ce(e.color,"#0A1226",.06)):(s.shadowColor=e.color,s.shadowBlur=14*o,s.fillStyle=e.color),c(),s.fill(),s.shadowColor="transparent";const[h,u]=n(104,a+i+r),m=s.createRadialGradient(h,u,4,h,u,92);m.addColorStop(0,Ce(e.color,"#FFFFFF",e.isLight?.4:.72)),m.addColorStop(1,`${e.color}00`),s.fillStyle=m,s.fill(),s.restore()}}function Us(s,e,t){const{color:o,isLight:a}=e,i=s.canvas.width/me;s.save(),s.lineJoin="round",s.shadowColor=a?"rgba(16, 26, 48, 0.55)":o,s.shadowBlur=(a?3:13)*i,s.shadowOffsetY=a?1.2*i:0,s.fillStyle=a?Ce(o,"#0A1226",.04):o,s.beginPath(),t(),s.fill(),s.shadowColor="transparent",s.clip(),s.strokeStyle=a?Ce(o,"#0A1226",.42):Ce(o,"#FFFFFF",.7),s.lineWidth=a?3:6,s.stroke(),s.restore()}function Ys(s,e){for(let t=0;t<4;t+=1)s.save(),s.translate(R,R),s.rotate(t*Math.PI/2),e(),s.restore()}function na(s,e,t,o,a){s.moveTo(-e,-o),s.lineTo(e,-o),s.lineTo(t,-a),s.lineTo(-t,-a),s.closePath()}function pn(s,e){s.save(),s.beginPath(),ra(s,8,14),s.clip();const t=s.createRadialGradient(R,R,70,R,R,176);t.addColorStop(0,`${e.color}00`),t.addColorStop(1,`${e.color}B0`),s.fillStyle=t,s.fillRect(0,0,me,me),s.restore(),ln(s,e,7,()=>ra(s,13,18)),Ys(s,()=>Us(s,e,()=>na(s,42,28,119,95)))}function fn(s,e){const t={...e,isLight:!1};Ys(s,()=>{Us(s,t,()=>na(s,54,34,122,86)),s.fillStyle="#080B13",s.beginPath(),na(s,40,29,122,98),s.fill()})}const Xs=[{at:-.66,size:.82,width:.15,dim:.62},{at:-.28,size:.94,width:.18,dim:.34},{at:.14,size:1.06,width:.22,dim:0}];function $s(s,e,t){s.moveTo(R+e*R,R-.44*R*t),s.lineTo(R+(e+.38*t)*R,R),s.lineTo(R+e*R,R+.44*R*t)}function vn(s,e){const t=s.canvas.width/me;for(const{at:o,size:a,width:i,dim:r}of Xs){const n=Ce(e.color,e.isLight?"#FFFFFF":"#0A0612",r),c=(u,m,p=0,v=1)=>{s.shadowBlur=p*t,s.globalAlpha=v,s.strokeStyle=u,s.lineWidth=m,s.stroke()};s.save(),s.lineCap="round",s.lineJoin="round",s.beginPath(),$s(s,o,a);const h=i*R;e.isLight?(s.shadowColor="rgba(16, 26, 48, 0.5)",s.shadowOffsetY=1.6*t,c(Ce(n,"#0A1226",.42),h+2.4,4),s.shadowColor="transparent",c(n,h),c(Ce(n,"#FFFFFF",.45),h*.2,0,.75)):(s.shadowColor=e.color,c(n,h,24,.85),c(n,h,8),c(Ce(n,"#FFFFFF",.68),h*.62)),s.restore()}}function gn(s){s.save(),s.scale(s.canvas.width/me,s.canvas.height/me),s.lineCap="round",s.lineJoin="round",s.strokeStyle="#FFFFFF";for(const{at:e,size:t,width:o}of Xs)s.lineWidth=o*R*.8,s.beginPath(),$s(s,e,t),s.stroke();s.restore()}const wn={steel:hn,ice:mn,pivot:dn,key:pn,lock:fn,turbo:vn};function yn(s,e,t){s.save(),s.scale(s.canvas.width/me,s.canvas.height/me),wn[e](s,t),s.restore()}const es=384,ts=new Map;function Zs(s,e){return`${s}/${e.color}/${e.isLight?"light":"dark"}`}function Ks(s,e){const t=Zs(s,e),o=ts.get(t);if(o)return o;if(typeof document>"u")return null;const a=document.createElement("canvas");a.width=es,a.height=es;const i=a.getContext("2d");return i?(yn(i,s,e),ts.set(t,a),a):null}function bl(s,e){const t=[["steel",""],["ice",""],["pivot",qs],["turbo",Ht]];for(const a of Object.values(ia))t.push(["key",a],["lock",a]);const o=()=>{const a=t.shift();a&&(Ks(a[0],{isLight:s,color:a[1]}),e(o))};e(o)}function bn(s,e){const t={map:e,transparent:!0,opacity:1,depthWrite:!1},o=s==="steel"||s==="ice"?new Ct({...t,emissive:"#FFFFFF",emissiveMap:e,metalness:.2,roughness:.42}):new U({...t,toneMapped:!1});return la(o,1),o}function la(s,e){s instanceof Ct?s.emissiveIntensity=.42*e:s.color.setScalar(e)}function os(s,e,t){let o=t*7919+17;const a=()=>(o=o*16807%2147483647,o/2147483647),i=s/2,r=e/2,n=[],c=[[-1,-1],[1,-1],[1,1],[-1,1]];c.forEach(([y,M],x)=>{const[C,P]=c[(x+1)%4],A=new nt((C-y)/2,(P-M)/2),V=new nt(-A.y,A.x),j=[.045+a()*.05,.24+a()*.1,.46+a()*.1,.7+a()*.08,1-(.045+a()*.05)],ae=Math.floor(a()*6);j.forEach(($,J)=>{const se=J===ae?.045+a()*.025:a()*.016;n.push(new nt(y,M).multiplyScalar(i).addScaledVector(A,$*s).addScaledVector(V,se*s))})});const h=n.length,u=(y,M)=>n.map(x=>{const C=x.clone().multiplyScalar(1-y()*s/i);return new b(C.x,C.y,M())}),m=[u(()=>.012,()=>-r),u(()=>0,()=>r-e*(.34+a()*.3)),u(()=>.014+a()*.016,()=>r-e*(.07+a()*.13)),u(()=>.046+a()*.05,()=>r)],p=[];for(let y=0;y+1<m.length;y+=1)for(let M=0;M<h;M+=1){const[x,C]=[m[y][M],m[y][(M+1)%h]],[P,A]=[m[y+1][M],m[y+1][(M+1)%h]];(M+y)%2===0?p.push(x,C,A,x,A,P):p.push(x,C,P,C,A,P)}const v=m[m.length-1],f=m[0];for(let y=0;y<h;y+=1)p.push(new b(0,0,r),v[y],v[(y+1)%h]),p.push(new b(0,0,-r),f[(y+1)%h],f[y]);const g=new ue().setFromPoints(p),F=new Float32Array(p.length*2);return p.forEach((y,M)=>F.set([y.x/s+.5,y.y/s+.5],M*2)),g.setAttribute("uv",new ke(F,2)),g.computeVertexNormals(),g}function Mn(s,e,t,o){const a=s.index?s.toNonIndexed():s.clone(),i=[...a.attributes.position.array],r=[...a.attributes.normal.array];a.dispose();const n=e/2-.004,c=o/2+.0015,h=-t/2+.01;for(let m=0;m<4;m+=1){const[p,v]=[Math.cos(m*Math.PI/2),Math.sin(m*Math.PI/2)],f=[[-n,n],[n,n],[c,c],[-c,c]];for(const g of[0,1,2,0,2,3]){const[F,y]=f[g];i.push(F*p-y*v,F*v+y*p,h),r.push(0,0,1)}}const u=new ue;return u.setAttribute("position",new z(i,3)),u.setAttribute("normal",new z(r,3)),u.setAttribute("uv",new z(new Float32Array(i.length/3*2),2)),u}const wt=`
      // The studio in the metal: a wide soft band that crosses the sheet as the cube turns.
      vec3 toEye = normalize(vViewPosition);
      vec3 back = reflect(-toEye, normal);
      float lean = back.x * 0.55 + back.y * 0.80 + dot(vPlate, vec2(0.10, 0.17));
      float band = smoothstep(0.02, 0.34, lean) * smoothstep(0.82, 0.42, lean) + 0.35 * smoothstep(-0.70, -0.52, lean) * smoothstep(-0.20, -0.42, lean);
      stoneGlow += diffuseColor.rgb * vec3(0.92, 0.97, 1.0) * (band * 0.34 + 0.24) * (1.0 - stoneInk);
      stoneGlow += vec3(1.0, 0.95, 0.88) * pow(max(dot(normal, normalize(toEye + vec3(-0.25, 0.75, 0.35))), 0.0), 60.0) * 0.20 * (1.0 - stoneInk);`,vt=`
      vec2 v = vPlate;
      vec2 c = abs(v);
      bool isCut = dot(uArrow, uArrow) > 0.5;
      float cell = fract(sin(dot(floor(vCell + 0.5), vec3(12.9, 78.2, 37.7))) * 437.5);
      float brush = texture2D(uMatterMap, vec2(p.x * 0.55 + p.y * 0.12, p.y * 5.5)).g;
      float stain = texture2D(uMatterMap, p * 0.8 + 0.23).g;
      float ang = atan(v.y, v.x);
      float far = length(v);`,Gt=`
      stone *= mix(0.80, 1.0, uPlay);
      if (isCut) stone *= mix(0.10, mix(0.46, 1.0, frame), max(smoothstep(0.10, 0.46, toArrow(v)), frame));`,Fn={rock:{body:`
      // A slab of basalt, chiselled and chipped. The lava runs between the slabs, and hardly on them.
      float flow = texture2D(uMatterMap, p * 0.75 + vec2(uTime * 0.014, -uTime * 0.020)).g;
      float breath = 0.5 + 0.5 * sin(uTime * 1.2 + flow * 9.0);
      float heat = 0.86 + breath * 0.16 + uHeat * 0.45;
      vec2 id = vec2(dot(floor(vCell + 0.5), vec3(12.9, 78.2, 37.7)), dot(floor(vCell + 0.5), vec3(39.3, 11.1, 83.2)));
      vec2 lot = fract(sin(id) * vec2(437.5, 213.7));
      bool isCut = dot(uArrow, uArrow) > 0.5;
      vec2 v = vPlate;
      vec2 c = abs(v);
      // Each chip is a notch in the bevel: a triangle that bites the edge at its own place.
      float along = c.x > c.y ? v.y : v.x;
      vec2 out_ = c.x > c.y ? vec2(sign(v.x), 0.0) : vec2(0.0, sign(v.y));
      float edgeNo = c.x > c.y ? (v.x > 0.0 ? 0.0 : 1.0) : (v.y > 0.0 ? 2.0 : 3.0);
      float bite = 0.0;
      float slant = 0.0;
      for (int k = 0; k < 2; k++) {
        vec2 dice = fract(sin(vec2(id.x + edgeNo * 17.3 + float(k) * 5.1, id.y + edgeNo * 9.7 + float(k) * 13.3)) * 437.5);
        float at = (dice.x - 0.5) * 1.55;
        float wide = 0.060 + dice.y * 0.110;
        float far = (along - at) / wide;
        float notch = max(0.0, 1.0 - abs(far)) * (0.045 + dice.y * 0.085) * step(0.28, fract(dice.x * 7.7));
        if (notch > bite) { bite = notch; slant = sign(far); }
      }
      float worn = (grain - 0.5) * 0.020;
      float start = 0.885 - bite + worn;
      float bevel = smoothstep(start, start + 0.012, rim);
      stoneLean = (out_ * (bite > 0.004 ? 0.62 : 0.95) + vec2(out_.y, out_.x) * slant * 0.75) * bevel;
      // The face is not quite flat: broad scars where flakes came off.
      vec4 scar = texture2D(uMatterMap, p * 0.62 + lot);
      stoneLean += (vec2(fract(scar.a * 17.3), fract(scar.a * 31.7)) - 0.5) * 0.17 * smoothstep(0.02, 0.09, scar.r) * (1.0 - bevel);
      stone = vec3(0.078, 0.070, 0.066) * (0.72 + grain * 0.50) * (0.88 + 0.24 * scar.a);
      stone *= 1.0 - 0.45 * smoothstep(0.014, 0.004, abs(rim - start)) * step(0.004, bite);
      glow = vec3(0.0);
      // Three slabs out of ten are cracked: the lava shows where the crack opens on the edge, and dies inwards.
      if (!isCut && lot.x > 0.66) {
        vec2 way = lot.y < 0.25 ? vec2(1.0, 0.0) : lot.y < 0.5 ? vec2(-1.0, 0.0) : lot.y < 0.75 ? vec2(0.0, 1.0) : vec2(0.0, -1.0);
        vec2 u = vec2(1.0 - dot(v, way), dot(v, vec2(-way.y, way.x)) - (fract(lot.x * 13.7) - 0.5) * 0.9);
        float jag = (texture2D(uMatterMap, vec2(u.x * 0.42 + lot.y, lot.x)).g - 0.5) * 0.62 + (abs(fract(u.x * 3.1 + lot.x * 5.0) - 0.5) - 0.25) * 0.16;
        float main_ = abs(u.y - jag * smoothstep(0.0, 0.25, u.x) - u.x * (lot.y - 0.5) * 0.5);
        float fork = abs(u.y - (jag * 0.4 + (u.x - 0.62) * 0.95)) + step(u.x, 0.62) * 9.0;
        float open_ = 0.050 * smoothstep(1.25, 0.0, u.x) + 0.006;
        float line = max(smoothstep(open_, open_ * 0.45, main_) * step(u.x, 1.45), smoothstep(0.017, 0.007, fork) * step(u.x, 1.15));
        float hot = smoothstep(0.85, 0.05, u.x);
        stone *= 1.0 - line * 0.88;
        glow = mix(vec3(0.75, 0.050, 0.004), vec3(1.0, 0.42, 0.045), hot) * line * hot * heat * 1.15;
        glow += vec3(0.60, 0.050, 0.003) * exp(-main_ * 17.0) * hot * hot * 0.30;
      }
      rough = 0.62;
      relief = grain * 0.16;
      // The heat licks the foot of the bevel.
      glow += vec3(0.70, 0.060, 0.004) * smoothstep(0.90, 1.0, rim) * 0.07 * heat;
      float under = 0.0;
      if (vHigh < -0.3 && vFlat > 0.9) {
        // The skirt of the slab, see SlabPlate.ts: the river itself, white in the middle of the bed.
        under = 1.0;
        glow = river(0.42 + 0.58 * smoothstep(1.0, 1.07, rim), p, uTime) * heat;
      } else if (vFlat < 0.5) {
        // The side of the slab stands in it.
        under = 0.0;
        stone *= 0.55;
        glow = river(smoothstep(0.55, -1.0, vHigh) * 0.62, p, uTime) * heat;
        stoneLean = vec2(0.0);
      }
      if (under > 0.5) { stone = vec3(0.0); stoneLean = vec2(0.0); relief = 0.0; }`,shine:`
      // Dry stone: only the bevels and the chips that face the light turn grey.
      vec3 toEye = normalize(vViewPosition);
      float lit = max(dot(normal, normalize(vec3(-0.42, 0.80, 0.44))), 0.0);
      float dry = (1.0 - stoneInk) * step(0.001, dot(diffuseColor.rgb, vec3(1.0)));
      stoneGlow += diffuseColor.rgb * vec3(1.0, 0.96, 0.93) * (0.10 + 0.50 * lit + 1.45 * pow(lit, 5.0)) * dry;`,edge:"1.0, 0.27, 0.015",core:"1.0, 0.86, 0.50",wall:"0.85, 0.12, 0.006",halo:"0.62, 0.080, 0.004"},pale:{body:`
      stone = mix(vec3(0.50, 0.44, 0.38), vec3(0.88, 0.82, 0.74), 0.35 + grain * 0.65);
      float chip = smoothstep(0.80, 0.98, rim + (grain - 0.5) * 0.30);
      stone = mix(stone, vec3(0.105, 0.080, 0.074), chip * 0.88);
      vec3 cold = mix(vec3(0.045, 0.040, 0.042), vec3(0.135, 0.120, 0.120), grain);
      stone = mix(cold, stone, uPlay);
      rough = 0.70 + grain * 0.2;
      relief = grain * 0.32 - chip * 0.30;
      glow = vec3(0.0);`,edge:"0.50, 0.012, 0.002",core:"1.0, 0.085, 0.006",wall:"0.100, 0.006, 0.003",halo:"0.0, 0.0, 0.0"},ice:{body:`
      // A block of old glacier: night blue, closed to the eye, with white fractures caught inside and frost on its edges.
      vec3 look = normalize(vToEye);
      vec2 lean = look.xy / max(look.z, 0.4);
      bool isCut = dot(uArrow, uArrow) > 0.5;
      vec2 v = vPlate;
      vec2 c = abs(v);
      vec2 id = vec2(dot(floor(vCell + 0.5), vec3(12.9, 78.2, 37.7)), dot(floor(vCell + 0.5), vec3(39.3, 11.1, 83.2)));
      float deepness = texture2D(uMatterMap, p * 0.62 - lean * 0.16 + 0.67).g;
      stone = mix(vec3(0.004, 0.022, 0.085), vec3(0.012, 0.105, 0.300), smoothstep(0.25, 0.85, deepness));
      // Light gathers low in the block, as in the ice of a crevasse.
      stone += vec3(0.004, 0.050, 0.120) * smoothstep(0.9, -0.9, v.x * 0.35 + v.y) * (0.5 + deepness);
      glow = vec3(0.0);
      // The block broke along a few sheets: each one is a white line where it meets the eye, a veil behind it,
      // and the ice on its two sides does not send back the same light.
      float white = 0.0;
      float veil = 0.0;
      float light = 1.0;
      for (int k = 0; k < 4; k++) {
        float n = float(k);
        vec2 dice = fract(sin(vec2(id.x + n * 17.3, id.y + n * 9.7)) * vec2(437.5, 213.7));
        float turn = (n * 0.25 + dice.x * 0.22) * 3.14159265;
        vec2 way = vec2(cos(turn), sin(turn));
        vec2 at = v - lean * (0.04 + n * 0.055);
        float along = dot(at, way);
        // Nearly straight: ice breaks clean, with a kink here and there.
        float kink = abs(fract(along * 0.55 + dice.y * 3.0) - 0.5) - 0.25;
        float off = dot(at, vec2(-way.y, way.x)) - (dice.y - 0.5) * 1.30 - kink * (dice.x - 0.35) * 0.55;
        float side = (dice.y > 0.5 ? along : -along) + (dice.x - 0.5) * 0.8;
        float reach = smoothstep(-0.75, 0.55, side);
        float slant = sin(dice.x * 40.0 + look.x * 5.0 + look.y * 4.0);
        light += slant * 0.50 * smoothstep(-0.008, 0.008, off) * smoothstep(-1.2, 0.2, side);
        float fine = (0.012 + 0.022 * reach) * (1.0 - n * 0.14);
        // Never thinner than a pixel and a half: a thinner line would break into dots.
        float seen = max(fine, fwidth(off) * 1.5);
        white = max(white, smoothstep(seen, seen * 0.25, abs(off)) * min(1.0, 0.35 + fine / seen) * smoothstep(0.02, 0.30, reach) * (1.0 - n * 0.20));
        veil += step(0.0, off) * exp(-off * 3.0) * reach * (0.60 + 0.40 * slant) * (0.35 + grain * 0.75) * (1.05 - n * 0.15);
      }
      float shown = isCut ? 0.0 : 1.0;
      stone *= mix(1.0, clamp(light, 0.25, 2.2), isCut ? 0.25 : 1.0);
      stone += vec3(0.085, 0.260, 0.430) * veil * shown;
      stone = mix(stone, vec3(0.560, 0.800, 0.940), white * 0.88 * shown);
      glow = vec3(0.045, 0.170, 0.290) * white * (0.55 + uHeat * 0.9) * shown;
      float start = 0.880;
      float bevel = smoothstep(start, start + 0.014, rim);
      vec2 out_ = c.x > c.y ? vec2(sign(v.x), 0.0) : vec2(0.0, sign(v.y));
      stoneLean = out_ * 0.85 * bevel;
      // The bevel is clear ice, paler than the face. A fine rime clings along it, thicker in the corners.
      stone = mix(stone, mix(vec3(0.080, 0.270, 0.460), vec3(0.230, 0.540, 0.740), deepness * 0.7 + grain * 0.3), bevel);
      float grit = texture2D(uMatterMap, p * 6.1).g;
      float thick = 0.020 + 0.150 * smoothstep(0.30, 0.85, texture2D(uMatterMap, p * 1.2 + 0.13).g) + 0.13 * smoothstep(1.25, 1.80, c.x + c.y);
      float rime = exp(-max(start - rim, 0.0) / thick * 1.5) * (1.0 - bevel);
      float frost = clamp(rime * (0.42 + (grain * 0.5 + grit * 0.5) * 0.80), 0.0, 1.0) * (isCut ? 0.70 : 0.95);
      frost = max(frost, bevel * smoothstep(0.35, 0.85, grain) * 0.45);
      stone = mix(stone, vec3(0.620, 0.800, 0.910), frost);
      // The ridge where the face turns into the bevel is worn white.
      stone = mix(stone, vec3(0.860, 0.950, 1.0), smoothstep(0.016, 0.004, abs(rim - start)) * 0.75);
      glow *= 1.0 - max(frost, bevel);
      stoneGold = max(frost, bevel * 0.60);
      rough = mix(0.10, 0.75, frost);
      relief = 0.0;
      if (vHigh < -0.3 && vFlat > 0.9) {
        // Between two blocks: the ice that welds them, lit by the cold of the heart.
        float bed = smoothstep(1.0, 1.07, rim);
        float slow = texture2D(uMatterMap, p * 1.10 + vec2(uTime * 0.010, -uTime * 0.008)).g;
        stone = vec3(0.004, 0.020, 0.060);
        float cold = clamp(bed * 0.62 + (slow - 0.5) * 1.9, 0.0, 1.2);
        glow = mix(vec3(0.001, 0.012, 0.050), vec3(0.004, 0.120, 0.360), smoothstep(0.0, 0.45, cold));
        glow = mix(glow, vec3(0.180, 0.640, 0.920), smoothstep(0.62, 1.15, cold)) * (0.85 + uHeat * 0.6);
        stoneGold = 0.0;
        stoneLean = vec2(0.0);
        relief = 0.0;
      } else if (vFlat < 0.5) {
        stone = mix(vec3(0.020, 0.090, 0.200), vec3(0.420, 0.620, 0.760), smoothstep(0.1, 1.0, vHigh + grain - 0.5));
        glow = vec3(0.008, 0.100, 0.260) * smoothstep(0.4, -1.0, vHigh) * (0.4 + uHeat * 0.5);
        stoneGold = 1.0;
        stoneLean = vec2(0.0);
      }`,shine:`
      // Wet, clear ice sends the windows of the studio back; frost only takes the light.
      vec3 toEye = normalize(vViewPosition);
      vec3 back = reflect(-toEye, normal);
      float dry = 1.0 - stoneInk;
      float slide = back.x * 0.80 + back.y * 0.60 + dot(vPlate, vec2(0.20, 0.14)) + (texture2D(uMatterMap, vFaceAt * 0.4).g - 0.5) * 0.10;
      float window_ = smoothstep(0.24, 0.29, slide) * smoothstep(0.56, 0.51, slide) + 0.6 * smoothstep(0.61, 0.64, slide) * smoothstep(0.72, 0.69, slide);
      window_ += 0.45 * smoothstep(-0.62, -0.56, slide) * smoothstep(-0.30, -0.36, slide);
      float graze = pow(1.0 - clamp(dot(toEye, normal), 0.0, 1.0), 3.0);
      stoneGlow += (vec3(0.45, 0.78, 1.0) * window_ * 0.085 + vec3(0.10, 0.34, 0.62) * graze * 0.30) * (1.0 - stoneGold) * dry;
      float lit = max(dot(normal, normalize(vec3(-0.42, 0.80, 0.44))), 0.0);
      stoneGlow += diffuseColor.rgb * vec3(0.86, 0.96, 1.0) * (0.05 + 0.32 * lit) * stoneGold * dry;`,edge:"0.30, 0.78, 1.0",core:"0.92, 0.99, 1.0",wall:"0.05, 0.40, 0.80",halo:"0.02, 0.26, 0.60"},steel:{body:`
      // A sheet of worn steel held in a brass frame by four rivets.
      vec2 v = vPlate;
      float brush = texture2D(uMatterMap, vec2(p.x * 0.55 + p.y * 0.12, p.y * 5.5)).g;
      float stain = texture2D(uMatterMap, p * 0.8 + 0.23).g;
      vec3 steel = mix(vec3(0.200, 0.192, 0.186), vec3(0.430, 0.422, 0.415), 0.30 + brush * 0.45 + stain * 0.35);
      steel = mix(steel, vec3(0.260, 0.165, 0.095), smoothstep(0.58, 0.86, stain) * 0.38);
      vec3 brass = mix(vec3(0.300, 0.150, 0.034), vec3(0.760, 0.430, 0.120), 0.25 + grain * 0.75);
      // Rounded corners inside the frame.
      vec2 q = abs(v) - vec2(0.70);
      float box = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.13;
      float frame = smoothstep(-0.004, 0.012, box);
      float groove = smoothstep(0.030, 0.008, abs(box + 0.012));
      vec2 bolt = abs(v) - vec2(0.665);
      float away = length(bolt);
      float head = smoothstep(0.082, 0.070, away);
      float ring = smoothstep(0.024, 0.006, abs(away - 0.092));
      stone = mix(steel, brass, frame);
      stone = mix(stone, mix(vec3(0.34, 0.26, 0.19), vec3(0.72, 0.62, 0.50), grain), head);
      stone *= 1.0 - 0.80 * max(groove * (1.0 - head), ring);
      stone *= mix(0.72, 1.0, uPlay);
      // The sheet is darker around the cut: the arrow must win over a shining metal.
      if (dot(uArrow, uArrow) > 0.5) stone *= mix(0.10, mix(0.50, 1.0, frame), max(smoothstep(0.10, 0.46, toArrow(vPlate)), frame));
      rough = mix(0.36 + brush * 0.20 + stain * 0.10, 0.26 + grain * 0.22, max(frame, head));
      relief = head * sqrt(max(0.0, 1.0 - away * away / 0.0067)) * 1.5;
      glow = vec3(0.0);`,shine:wt,edge:"1.0, 0.33, 0.02",core:"1.0, 0.84, 0.46",wall:"0.62, 0.17, 0.012",halo:"0.70, 0.20, 0.012"},silver:{body:`
      // Spun silver: a cone of light on each plate, a line cut along the edge, and a plaque in two corners.
      ${vt}
      vec3 look = normalize(vToEye);
      float spun = texture2D(uMatterMap, vec2(far * 2.6, 0.31)).g;
      float cone = pow(0.5 + 0.5 * cos(2.0 * ang - 1.2 - look.x * 3.0 - look.y * 2.0), 3.0);
      vec3 silver = mix(vec3(0.150, 0.162, 0.182), vec3(0.720, 0.760, 0.810), 0.10 + spun * 0.20 + cone * 0.66 + stain * 0.08);
      vec2 q = c - vec2(0.72);
      float box = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.10;
      float frame = smoothstep(-0.004, 0.012, box);
      float groove = smoothstep(0.026, 0.008, abs(box + 0.010));
      float corner = length(c - vec2(0.90));
      float isPlaque = step(0.0, v.x * v.y);
      groove = max(groove * (1.0 - isPlaque * step(corner, 0.42)), isPlaque * smoothstep(0.026, 0.008, abs(corner - 0.42)) * step(box, 0.0));
      frame = max(frame, isPlaque * smoothstep(0.42, 0.41, corner));
      float away = length(c - vec2(0.735));
      float head = smoothstep(0.070, 0.058, away);
      float ring = smoothstep(0.022, 0.006, abs(away - 0.078));
      stone = mix(silver, vec3(0.60, 0.64, 0.69) * (0.72 + brush * 0.4), max(frame, head));
      stone *= 1.0 - 0.78 * max(groove * (1.0 - head), ring);
      ${Gt}
      rough = 0.30 + spun * 0.14;
      relief = head * sqrt(max(0.0, 1.0 - away * away / 0.0049)) * 1.2;
      glow = vec3(0.0);`,shine:wt,edge:"0.05, 0.52, 1.0",core:"0.80, 0.97, 1.0",wall:"0.02, 0.17, 0.46",halo:"0.02, 0.22, 0.55"},gold:{body:`
      // Old gold: a double line that curls in the corners, and a small pyramid on the plates with nothing to play.
      ${vt}
      vec3 gold = mix(vec3(0.330, 0.115, 0.006), vec3(0.980, 0.450, 0.030), 0.14 + brush * 0.22 + stain * 0.55);
      vec2 q = c - vec2(0.74);
      float box = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.06;
      float frame = smoothstep(-0.004, 0.012, box);
      // Leaves: two curls and a bud in each corner, mirrored on the diagonal.
      vec2 k = c.x > c.y ? c : c.yx;
      float curl = abs(length(k - vec2(0.62, 0.50)) - 0.115);
      curl = min(curl, abs(length(k - vec2(0.44, 0.665)) - 0.065));
      curl = min(curl, abs(length(k - vec2(0.60, 0.60)) - 0.045));
      curl = min(curl, max(abs(k.y - 0.735), k.x - 0.80));
      float leaf = smoothstep(0.030, 0.014, curl) * step(box, 0.0);
      float shade = smoothstep(0.062, 0.030, curl) * (1.0 - leaf) * step(box, 0.0);
      float line = smoothstep(0.024, 0.008, abs(box + 0.012));
      stone = mix(gold, vec3(1.000, 0.540, 0.060) * (0.74 + grain * 0.4), max(frame, leaf));
      stone *= 1.0 - 0.72 * max(line, shade);
      float bud = (c.x + c.y * 0.86);
      if (!isCut) {
        float inBud = smoothstep(0.205, 0.195, bud);
        float side = dot(sign(v), vec2(-0.30, 0.62));
        stone *= 1.0 - 0.60 * smoothstep(0.255, 0.205, bud) * (1.0 - inBud);
        stone = mix(stone, vec3(1.000, 0.620, 0.120) * (0.64 + side * 0.55), inBud);
        frame = max(frame, inBud);
      }
      ${Gt}
      rough = 0.27 + grain * 0.16;
      relief = 0.0;
      glow = vec3(0.0);`,shine:wt,edge:"1.0, 0.30, 0.01",core:"1.0, 0.92, 0.66",wall:"0.55, 0.13, 0.004",halo:"0.60, 0.16, 0.006"},platinum:{body:`
      // Jade platinum: a polished medallion in an engraved frame, with an emerald in two corners.
      ${vt}
      float oval = pow(pow(c.x, 2.7) + pow(c.y, 2.7), 0.3704);
      vec3 plat = mix(vec3(0.050, 0.190, 0.170), vec3(0.340, 0.740, 0.660), 0.10 + brush * 0.22 + stain * 0.34 + 0.34 * pow(0.5 + 0.5 * cos(2.0 * ang - 1.2 - vToEye.x * 0.6), 3.0) * smoothstep(0.0, 0.5, far));
      float frame = smoothstep(0.835, 0.850, oval);
      float lip = smoothstep(0.030, 0.012, abs(oval - 0.865));
      float edge = smoothstep(0.915, 0.93, rim);
      // Between the oval and the edge: a hollow, with a thin branch in it.
      float hollow = frame * (1.0 - edge) * (1.0 - lip);
      vec2 k = c.x > c.y ? c : c.yx;
      float branch = smoothstep(0.022, 0.009, abs(length(k - vec2(0.905, 0.520)) - 0.215)) * hollow;
      stone = plat * mix(1.0, 0.40, hollow);
      stone = mix(stone, vec3(0.520, 0.800, 0.730) * (0.75 + grain * 0.4), max(max(lip, edge), branch));
      stone *= 1.0 - 0.70 * smoothstep(0.024, 0.008, abs(oval - 0.835));
      ${Gt}
      rough = 0.27 + brush * 0.12;
      relief = 0.0;
      glow = vec3(0.0);
      if (v.x * v.y < 0.0) {
        vec2 g = c - vec2(0.775);
        float gem = abs(g.x + g.y) * 0.62 + abs(g.x - g.y) * 1.05;
        float inGem = smoothstep(0.104, 0.094, gem);
        stone = mix(stone, vec3(0.560, 0.720, 0.680), smoothstep(0.150, 0.138, gem) * (1.0 - inGem));
        float side = 0.55 + 0.45 * sign(g.x - g.y) * sign(g.x + g.y);
        stone = mix(stone, vec3(0.010, 0.120, 0.090), inGem);
        glow = vec3(0.020, 0.620, 0.400) * inGem * (0.42 + side * 0.55);
      }`,shine:wt,edge:"0.02, 0.88, 0.62",core:"0.86, 1.0, 0.97",wall:"0.01, 0.30, 0.22",halo:"0.01, 0.36, 0.26"},diamond:{body:`
      // One great cut stone for each plate: every facet has its own slant, so its own moment as the cube turns.
      ${vt}
      vec3 look = normalize(vToEye);
      float turn = ang / 6.2831853 + 0.5;
      float cut8 = abs(fract(turn * 8.0) - 0.5) * 2.0;
      float ring1 = 0.40 + cut8 * 0.12;
      float ring2 = 0.80 - cut8 * 0.10;
      float wide = mix(far, rim, 0.55);
      float level = step(ring1, wide) + step(ring2, wide);
      float count = level < 0.5 ? 16.0 : level < 1.5 ? 8.0 : 16.0;
      float shift = level > 0.5 && level < 1.5 ? 0.5 : 0.0;
      float sector = floor(turn * count + shift);
      float inSector = fract(turn * count + shift);
      float id = fract(sin(sector * 7.13 + level * 31.7 + cell * 17.0) * 437.5);
      float aim = (sector + 0.5 - shift) / count * 6.2831853 - 3.14159265;
      vec2 slant = vec2(cos(aim), sin(aim));
      float seen = dot(look.xy, slant) * (3.4 + level * 1.7) + look.x * 1.6 + id * 6.2831853;
      float light = 0.5 + 0.5 * sin(seen * 1.35);
      // Behind the facet, the ones of the back, broken.
      vec2 w = v - look.xy * 0.42;
      float wTurn = atan(w.y, w.x) / 6.2831853 + 0.5 + cell;
      float wRing = step(0.46 + abs(fract(wTurn * 6.0) - 0.5) * 0.26, length(w));
      float back = fract(sin(floor(wTurn * (wRing > 0.5 ? 12.0 : 6.0)) * 9.7 + wRing * 41.3 + sector * 3.1 + cell * 23.0) * 437.5);
      float fire = light * 0.66 + back * 0.40;
      stone = mix(vec3(0.060, 0.120, 0.230), vec3(0.400, 0.580, 0.760), smoothstep(0.08, 0.44, fire));
      stone = mix(stone, vec3(0.930, 0.980, 1.000), smoothstep(0.46, 0.86, fire));
      // A little of the rainbow, where the light breaks.
      vec3 prism = mix(vec3(0.42, 0.90, 0.95), vec3(0.62, 0.56, 1.0), fract(id * 3.7 + light));
      stone = mix(stone, stone * prism * 1.25, 0.42);
      float seam = min(min(inSector, 1.0 - inSector) * 6.2831853 / count * far, min(abs(wide - ring1), abs(wide - ring2)));
      stone = mix(stone, vec3(0.880, 0.950, 1.0), smoothstep(0.013, 0.003, seam) * 0.50);
      glow = stone * (0.16 + 0.40 * smoothstep(0.70, 1.0, fire)) * mix(1.0, 0.75, uPlay);
      if (isCut) {
        // The arrow lies on a medallion of night.
        float oct = max(rim * 0.985, (c.x + c.y) * 0.735);
        float medal = smoothstep(0.805, 0.790, oct);
        vec3 night = mix(vec3(0.003, 0.012, 0.055), vec3(0.008, 0.040, 0.150), stain);
        stone = mix(stone, night, medal);
        glow *= 1.0 - medal;
        stone = mix(stone, vec3(0.640, 0.780, 0.900), smoothstep(0.022, 0.008, abs(oct - 0.815)));
      }
      float metal = smoothstep(0.925, 0.940, rim);
      stone = mix(stone, vec3(0.460, 0.520, 0.590) * (0.7 + brush * 0.5), metal);
      stone *= 1.0 - 0.65 * smoothstep(0.020, 0.006, abs(rim - 0.925));
      glow *= 1.0 - metal;
      rough = 0.16;
      relief = 0.0;`,edge:"0.03, 0.50, 1.0",core:"0.80, 0.97, 1.0",wall:"0.01, 0.15, 0.52",halo:"0.01, 0.20, 0.60"},master:{body:`
      // Black onyx, polished like a piano, in a rounded frame of gold.
      ${vt}
      vec3 look = normalize(vToEye);
      vec2 lean = look.xy / max(look.z, 0.4);
      float veil = texture2D(uMatterMap, p * 0.80 - lean * 0.16 + vec2(uTime * 0.005, -uTime * 0.004)).g;
      stone = vec3(0.0035, 0.0028, 0.0060);
      // A breath of violet, deep in the black.
      glow = vec3(0.062, 0.014, 0.190) * pow(smoothstep(0.36, 1.0, veil), 2.2) * (0.50 + uHeat * 0.9) * (isCut ? 0.0 : 1.0);
      // Gold dust under the polish: a few specks, each seen from one side only.
      vec2 grid = v * 7.0 - lean * 0.35;
      vec2 speck = floor(grid);
      vec2 seed = fract(sin(vec2(dot(speck, vec2(12.9, 78.2)), dot(speck, vec2(39.3, 11.1))) + cell * 91.0) * 43758.5);
      float dust = smoothstep(0.075, 0.015, length(fract(grid) - 0.2 - seed * 0.6));
      dust *= step(0.52, seed.x) * pow(0.5 + 0.5 * sin(seed.y * 40.0 + look.x * 16.0 + look.y * 12.0), 5.0);
      if (!isCut) glow += vec3(1.0, 0.58, 0.16) * dust * 0.75;
      float shape = max(rim - 0.865, (c.x + c.y - 1.545) * 0.7071);
      float frame = smoothstep(-0.005, 0.005, shape);
      // The frame is a round wire of gold: its slope turns with it.
      float across = clamp((shape - 0.066) / 0.068, -1.0, 1.0);
      vec2 outward = shape > rim - 0.8651 ? (c.x > c.y ? vec2(sign(v.x), 0.0) : vec2(0.0, sign(v.y))) : sign(v) * 0.7071;
      stoneLean = outward * across * 1.05 * frame;
      relief = 0.0;
      stoneGold = frame;
      stone = mix(stone, vec3(0.300, 0.135, 0.020), stoneGold);
      stone *= 1.0 - 0.8 * smoothstep(0.018, 0.004, abs(shape));
      glow *= 1.0 - stoneGold;
      rough = mix(0.05, 0.22, stoneGold);`,shine:`
      vec3 toEye = normalize(vViewPosition);
      vec3 back = reflect(-toEye, normal);
      float dry = 1.0 - stoneInk;
      // Gold is what it reflects: a bright sky, a dark horizon, a warm ground.
      float h = back.y * 0.86 + back.x * 0.32 + (texture2D(uMatterMap, vFaceAt * 0.7).g - 0.5) * 0.10;
      vec3 gold = mix(vec3(0.085, 0.026, 0.002), vec3(0.560, 0.270, 0.035), smoothstep(-0.95, -0.25, h));
      gold = mix(gold, vec3(0.110, 0.038, 0.003), smoothstep(-0.20, 0.02, h));
      gold = mix(gold, vec3(0.900, 0.500, 0.085), smoothstep(0.05, 0.42, h));
      gold = mix(gold, vec3(1.0, 0.900, 0.560), smoothstep(0.50, 0.74, h));
      gold = mix(gold, vec3(0.620, 0.320, 0.050), smoothstep(0.80, 0.98, h));
      // Onyx: two windows with sharp sides cross it as the cube turns.
      float slide = back.x * 0.80 + back.y * 0.60 + dot(vPlate, vec2(0.17, 0.12));
      float window_ = smoothstep(0.28, 0.31, slide) * smoothstep(0.56, 0.53, slide) + 0.6 * smoothstep(0.61, 0.63, slide) * smoothstep(0.70, 0.68, slide);
      float graze = pow(1.0 - clamp(dot(toEye, normal), 0.0, 1.0), 3.0);
      vec3 onyx = vec3(0.62, 0.55, 0.95) * window_ * 0.050 + vec3(0.30, 0.24, 0.52) * graze * 0.20;
      stoneGlow += mix(onyx, gold, stoneGold) * dry;
      diffuseColor.rgb *= 1.0 - stoneGold * 0.6;`,edge:"1.0, 0.74, 0.30",core:"1.0, 0.99, 0.93",wall:"0.42, 0.24, 0.05",halo:"0.050, 0.026, 0.080"},galaxy:{body:`
      // A window on the night: one same sky behind all the plates of a face, and it slides as the cube turns.
      vec3 look = normalize(vToEye);
      vec2 lean = look.xy / max(look.z, 0.4);
      bool isCut = dot(uArrow, uArrow) > 0.5;
      vec2 c = abs(vPlate);
      vec2 slow = vec2(uTime * 0.0030, -uTime * 0.0022);
      vec2 curl = vec2(texture2D(uMatterMap, p * 0.42 - lean * 0.10 + slow).g, texture2D(uMatterMap, p * 0.42 - lean * 0.10 + 0.41 - slow).g) - 0.5;
      float cloud_ = texture2D(uMatterMap, p * 0.52 - lean * 0.13 + curl * 0.34 + 0.12).g;
      float fold = texture2D(uMatterMap, p * 1.15 - lean * 0.19 - curl.yx * 0.45 + 0.55).g;
      float dust = texture2D(uMatterMap, p * 0.80 - lean * 0.08 + curl * 0.55 + 0.83).g;
      float gas = clamp(cloud_ * 0.95 + (fold - 0.5) * 0.55 - 0.20, 0.0, 1.0);
      vec3 sky = mix(vec3(0.0016, 0.0022, 0.0100), vec3(0.018, 0.026, 0.170), smoothstep(0.05, 0.40, gas));
      sky = mix(sky, mix(vec3(0.020, 0.170, 0.560), vec3(0.230, 0.070, 0.620), smoothstep(0.35, 0.65, dust)), smoothstep(0.32, 0.72, gas));
      sky = mix(sky, vec3(0.560, 0.640, 1.000), smoothstep(0.66, 1.05, gas) * 0.85);
      // Dark lanes of dust, in front of the gas.
      sky *= 1.0 - 0.72 * smoothstep(0.58, 0.80, fold) * smoothstep(0.30, 0.60, dust);
      vec3 stars = vec3(0.0);
      for (int k = 0; k < 3; k++) {
        float n = float(k);
        vec2 at = p * (11.0 + n * 7.0) - lean * (0.9 - n * 0.10) + n * 3.7;
        vec2 id = floor(at);
        vec2 dice = fract(sin(vec2(dot(id, vec2(12.9, 78.2)), dot(id, vec2(39.3, 11.1))) + n * 5.0) * 43758.5);
        vec2 s = fract(at) - 0.2 - dice * 0.6;
        float size = max(0.030 + 0.050 * pow(dice.x, 6.0) * (1.0 - n * 0.3), fwidth(at.x) * 0.75);
        float beat = 0.62 + 0.38 * sin(uTime * (0.8 + dice.y * 2.2) + dice.x * 40.0);
        float dot_ = exp(-dot(s, s) / (size * size)) * step(0.34, dice.y);
        // The brightest have a cross of light.
        float cross_ = k == 0 ? step(0.90, dice.x) * exp(-dot(s, s) * 26.0) * 0.0060 / (abs(s.x * s.y) + 0.0060) : 0.0;
        stars += mix(vec3(0.62, 0.74, 1.0), vec3(1.0, 0.84, 0.56), step(0.72, fract(dice.x * 9.0))) * (dot_ * (0.95 - n * 0.22) + cross_ * 0.8) * beat;
      }
      float under = isCut ? smoothstep(1.02, 0.66, rim) : 0.0;
      stone = sky * 0.55;
      glow = (sky * (0.62 + uHeat * 0.65) + stars * (0.9 + uHeat * 0.4)) * (1.0 - under * 0.84);
      stone *= 1.0 - under * 0.84;
      // A thin wire of silver holds the glass.
      float shape = max(rim - 0.885, (c.x + c.y - 1.640) * 0.7071);
      float wire = smoothstep(0.016, 0.008, abs(shape));
      float outside = smoothstep(-0.004, 0.008, shape);
      stone = mix(stone, vec3(0.012, 0.014, 0.034), outside);
      glow *= 1.0 - outside;
      stone = mix(stone, vec3(0.500, 0.540, 0.700), wire);
      glow *= 1.0 - wire;
      stoneGold = wire;
      rough = mix(0.06, 0.25, wire);
      relief = 0.0;`,shine:`
      vec3 toEye = normalize(vViewPosition);
      vec3 back = reflect(-toEye, normal);
      float dry = 1.0 - stoneInk;
      float slide = back.x * 0.80 + back.y * 0.60 + dot(vPlate, vec2(0.17, 0.12));
      float window_ = smoothstep(0.28, 0.30, slide) * smoothstep(0.54, 0.52, slide) + 0.6 * smoothstep(0.59, 0.61, slide) * smoothstep(0.68, 0.66, slide);
      float graze = pow(1.0 - clamp(dot(toEye, normal), 0.0, 1.0), 3.0);
      float facet = smoothstep(0.995, 0.95, stoneFlat);
      stoneGlow += (vec3(0.62, 0.70, 1.0) * window_ * 0.040 + vec3(0.22, 0.24, 0.62) * graze * 0.22) * dry;
      stoneGlow += vec3(0.20, 0.22, 0.46) * facet * (0.20 + 0.80 * smoothstep(-0.2, 0.9, back.y)) * 0.50;
      stoneGlow += vec3(0.62, 0.68, 0.92) * stoneGold * (0.22 + 0.60 * smoothstep(-0.1, 0.7, slide)) * dry;`,edge:"0.46, 0.44, 1.0",core:"1.0, 0.98, 1.0",wall:"0.14, 0.10, 0.52",halo:"0.10, 0.08, 0.46"},jungle:{body:`
      // Leaves under enamel, in old bronze that has turned green. The sap runs in the veins.
      ${vt}
      vec3 look = normalize(vToEye);
      vec2 lean = look.xy / max(look.z, 0.4);
      vec2 sway = (vec2(texture2D(uMatterMap, p * 1.3).g, texture2D(uMatterMap, p * 1.3 + 0.5).g) - 0.5) * 0.07;
      vec4 leaf = texture2D(uMatterMap, p * 1.10 - lean * 0.03 + cell * 3.0 + sway);
      vec4 under_ = texture2D(uMatterMap, p * 0.46 - lean * 0.14 + 0.37);
      float vein = 1.0 - smoothstep(0.004, 0.040, leaf.r);
      float thin = 1.0 - smoothstep(0.010, 0.090, leaf.b);
      float body_ = smoothstep(0.0, 0.40, leaf.r) * 0.62 + stain * 0.42;
      vec3 green = mix(vec3(0.004, 0.034, 0.016), vec3(0.030, 0.230, 0.062), body_);
      green = mix(green, vec3(0.090, 0.360, 0.050), smoothstep(0.55, 0.95, under_.g) * 0.55);
      green += vec3(0.060, 0.200, 0.040) * thin * 0.55;
      green = mix(green, vec3(0.170, 0.420, 0.070), vein * 0.70);
      vec2 q = c - vec2(0.70);
      float box = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.13;
      float frame = smoothstep(-0.004, 0.010, box);
      float groove = smoothstep(0.028, 0.008, abs(box + 0.010));
      vec3 bronze = mix(vec3(0.150, 0.062, 0.018), vec3(0.620, 0.330, 0.110), 0.18 + brush * 0.45 + grain * 0.30);
      // Verdigris: in the hollow by the groove, and by patches.
      float old = clamp(smoothstep(0.075, 0.0, box) * 0.75 + smoothstep(0.52, 0.78, stain) * 0.95, 0.0, 1.0) * (0.45 + grain * 0.75);
      bronze = mix(bronze, vec3(0.110, 0.400, 0.310), clamp(old, 0.0, 0.92));
      stone = mix(green, bronze, frame);
      stone *= 1.0 - 0.82 * groove;
      float run = smoothstep(0.55, 0.95, texture2D(uMatterMap, p * 0.55 + vec2(uTime * 0.018, -uTime * 0.013)).g);
      glow = isCut ? vec3(0.0) : vec3(0.330, 0.800, 0.070) * vein * (0.03 + run * 0.60 + uHeat * 0.25) * (1.0 - frame) * (1.0 - groove);
      ${Gt}
      rough = mix(0.24, 0.42 + old * 0.35, frame);
      relief = 0.0;`,shine:wt,edge:"0.42, 0.86, 0.03",core:"0.98, 1.0, 0.80",wall:"0.12, 0.34, 0.01",halo:"0.10, 0.28, 0.01"},prism:{body:`
      // Mother of pearl: white, and every color in it, never where they were a moment ago.
      vec3 look = normalize(vToEye);
      vec2 lean = look.xy / max(look.z, 0.4);
      bool isCut = dot(uArrow, uArrow) > 0.5;
      vec2 v = vPlate;
      vec2 c = abs(v);
      vec2 curl = vec2(texture2D(uMatterMap, p * 0.60).g, texture2D(uMatterMap, p * 0.60 + 0.43).g) - 0.5;
      float flow = texture2D(uMatterMap, p * 0.62 + curl * 0.40 - lean * 0.05).g;
      // Pearl grows by layers: their edges show like the lines of a map.
      float sheet = fract(flow * 7.0);
      float line = smoothstep(0.0, 0.10, sheet) * smoothstep(1.0, 0.55, sheet);
      float hue = flow * 1.5 + dot(look.xy, vec2(0.75, 0.60)) + sheet * 0.16 + uTime * 0.012;
      vec3 play = spectrum(hue);
      float strong = (isCut ? 0.16 : 0.46) * (0.55 + 0.45 * line) * (1.0 + uHeat * 0.35);
      stone = vec3(0.780, 0.780, 0.830) * (0.86 + 0.14 * line);
      stone *= mix(vec3(1.0), 0.42 + play * 0.95, strong);
      stone *= isCut ? 1.0 : 0.80;
      // A thread of rainbow runs around the plate.
      float shape = max(rim - 0.865, (c.x + c.y - 1.560) * 0.7071);
      float wire = smoothstep(0.022, 0.012, abs(shape));
      float outside = smoothstep(0.0, 0.012, shape);
      vec3 ribbon = spectrum(atan(v.y, v.x) / 6.2831853 * 2.0 - uTime * 0.10 + dot(look.xy, vec2(0.5)));
      stone = mix(stone, vec3(0.900, 0.910, 0.960), outside * 0.7);
      stone = mix(stone, ribbon * 0.35, wire);
      glow = ribbon * wire * (0.55 + uHeat * 0.6);
      stoneGold = wire;
      rough = 0.16;
      relief = 0.0;`,shine:`
      vec3 toEye = normalize(vViewPosition);
      vec3 back = reflect(-toEye, normal);
      float dry = (1.0 - stoneInk) * (1.0 - stoneGold);
      float slide = back.x * 0.80 + back.y * 0.60 + dot(vPlate, vec2(0.22, 0.16));
      float window_ = smoothstep(0.20, 0.32, slide) * smoothstep(0.60, 0.48, slide);
      float graze = pow(1.0 - clamp(dot(toEye, normal), 0.0, 1.0), 2.0);
      float facet = smoothstep(0.995, 0.95, stoneFlat);
      stoneGlow += (diffuseColor.rgb * 0.24 + spectrum(slide * 1.6) * (window_ * 0.10 + graze * 0.16) + spectrum(back.y * 0.9 + back.x * 0.6) * facet * 0.20) * dry;`,edge:"0.018, 0.008, 0.130",core:"0.040, 0.016, 0.230",wall:"0.012, 0.006, 0.080",halo:"0.0, 0.0, 0.0"},titanium:{body:`
      // Brushed titanium that went through the fire: straw, violet and blue climb from the edges, as on an exhaust.
      ${vt}
      vec3 look = normalize(vToEye);
      float oct = max(rim, (c.x + c.y) * 0.565);
      float line = texture2D(uMatterMap, vec2(p.x * 0.35 - p.y * 0.35, (p.x + p.y) * 4.2)).g;
      vec3 metal = mix(vec3(0.050, 0.054, 0.062), vec3(0.300, 0.312, 0.335), 0.10 + line * 0.55 + stain * 0.22);
      // Each plate met the flame by one of its corners.
      vec2 flame = vec2(cell > 0.5 ? 1.0 : -1.0, fract(cell * 7.3) > 0.5 ? 1.0 : -1.0);
      float burnt = dot(v, flame) * 0.46 + (stain - 0.5) * 0.20 + (line - 0.5) * 0.10 + (look.x + look.y) * 0.07;
      vec3 tint = mix(vec3(1.0), vec3(1.55, 1.02, 0.50), smoothstep(0.02, 0.24, burnt));
      tint = mix(tint, vec3(0.95, 0.46, 1.35), smoothstep(0.24, 0.46, burnt));
      tint = mix(tint, vec3(0.22, 0.62, 2.10), smoothstep(0.42, 0.68, burnt));
      stone = metal * (isCut ? vec3(0.82, 0.90, 1.10) : tint);
      float frame = smoothstep(0.836, 0.848, oct);
      float groove = smoothstep(0.026, 0.008, abs(oct - 0.835));
      stone = mix(stone, mix(vec3(0.085, 0.092, 0.108), vec3(0.330, 0.350, 0.390), 0.20 + brush * 0.6), frame);
      stone *= 1.0 - 0.80 * groove;
      ${Gt}
      rough = 0.30 + line * 0.14;
      relief = 0.0;
      glow = vec3(0.0);`,shine:wt,edge:"0.34, 0.56, 1.0",core:"0.96, 0.98, 1.0",wall:"0.10, 0.18, 0.46",halo:"0.06, 0.13, 0.40"},amber:{body:`
      // Old amber: honey in depth. Its clouds lie at three depths and slide over one another as the cube turns.
      vec3 look = normalize(vToEye);
      vec2 lean = look.xy / max(look.z, 0.4);
      bool isCut = dot(uArrow, uArrow) > 0.5;
      vec2 v = vPlate;
      vec2 slow = vec2(uTime * 0.004, -uTime * 0.003);
      vec2 curl = vec2(texture2D(uMatterMap, p * 0.55 - lean * 0.06).g, texture2D(uMatterMap, p * 0.55 - lean * 0.06 + 0.43).g) - 0.5;
      float high = texture2D(uMatterMap, p * 0.62 - lean * 0.05 + curl * 0.42 + slow).g;
      float mid_ = texture2D(uMatterMap, p * 0.85 - lean * 0.15 - curl.yx * 0.50 + 0.31).g;
      float low = texture2D(uMatterMap, p * 0.48 - lean * 0.27 + curl * 0.30 + 0.67).g;
      float honey = high * 0.40 + mid_ * 0.34 + low * 0.34;
      // The light enters by the edges and by the low corner, and gets lost in the middle.
      float lit = smoothstep(0.45, 1.0, rim) * 0.20 + smoothstep(1.3, -1.3, v.x * 0.5 + v.y) * 0.26;
      float clear_ = clamp((honey - 0.40) * 1.55 + lit - 0.10, 0.0, 1.0);
      stone = mix(vec3(0.050, 0.010, 0.001), vec3(0.300, 0.052, 0.001), smoothstep(0.0, 0.42, clear_));
      stone = mix(stone, vec3(0.780, 0.200, 0.004), smoothstep(0.38, 0.80, clear_));
      stone = mix(stone, vec3(1.0, 0.460, 0.040), smoothstep(0.82, 1.10, clear_));
      // Strands of brighter resin.
      float strand = smoothstep(0.045, 0.0, abs(high - mid_ + 0.02)) * smoothstep(0.35, 0.60, low);
      stone += vec3(0.420, 0.170, 0.015) * strand * (isCut ? 0.0 : 0.55);
      float under = isCut ? smoothstep(1.02, 0.80, rim) : 0.0;
      stone = mix(stone, vec3(0.035, 0.007, 0.001), under * 0.93);
      float edge_ = smoothstep(0.90, 0.99, rim);
      glow = stone * (0.10 + 0.25 * uHeat) * mix(1.0, 0.8, uPlay) + vec3(0.500, 0.110, 0.003) * edge_ * (0.18 + uHeat * 0.4);
      rough = 0.08;
      relief = 0.0;`,shine:`
      // Polished by hand: soft windows, and a warm rim where the eye grazes it.
      vec3 toEye = normalize(vViewPosition);
      vec3 back = reflect(-toEye, normal);
      float dry = 1.0 - stoneInk;
      float slide = back.x * 0.80 + back.y * 0.60 + dot(vPlate, vec2(0.22, 0.16)) + (texture2D(uMatterMap, vFaceAt * 0.35).g - 0.5) * 0.16;
      float window_ = smoothstep(0.22, 0.30, slide) * smoothstep(0.58, 0.50, slide) + 0.6 * smoothstep(0.62, 0.66, slide) * smoothstep(0.76, 0.72, slide);
      float graze = pow(1.0 - clamp(dot(toEye, normal), 0.0, 1.0), 3.0);
      stoneGlow += (vec3(1.0, 0.70, 0.36) * window_ * 0.075 + vec3(1.0, 0.34, 0.03) * graze * 0.16) * dry;
      float facet = smoothstep(0.995, 0.93, stoneFlat);
      stoneGlow += vec3(1.0, 0.62, 0.22) * facet * smoothstep(0.35, 1.0, back.y) * 0.40 * dry;`,edge:"1.0, 0.42, 0.03",core:"1.0, 0.95, 0.74",wall:"0.60, 0.17, 0.008",halo:"0.50, 0.13, 0.006"},neon:{body:`
      // Black glass over a circuit: thin tracks, and light that runs along them.
      vec3 look = normalize(vToEye);
      vec2 lean = look.xy / max(look.z, 0.4);
      bool isCut = dot(uArrow, uArrow) > 0.5;
      vec2 v = vPlate;
      vec2 c = abs(v);
      vec2 id = fract(sin(vec2(dot(floor(vCell + 0.5), vec3(12.9, 78.2, 37.7)), dot(floor(vCell + 0.5), vec3(39.3, 11.1, 83.2)))) * vec2(437.5, 213.7));
      stone = mix(vec3(0.004, 0.010, 0.016), vec3(0.010, 0.030, 0.044), texture2D(uMatterMap, p * 0.7 - lean * 0.1).g);
      glow = vec3(0.0);
      float soft = max(fwidth(v.x) + fwidth(v.y), 0.004);
      // The light goes round the plate in its groove, cut at the corners.
      float shape = max(rim - 0.850, (c.x + c.y - 1.500) * 0.7071);
      float wire = smoothstep(0.007 + soft, 0.007, abs(shape));
      float round_ = atan(v.y, v.x) / 6.2831853;
      float run = pow(fract(round_ - uTime * 0.16 + id.x), 7.0) + pow(fract(round_ + 0.5 - uTime * 0.16 + id.x), 7.0);
      vec3 cyan = vec3(0.020, 0.620, 0.820);
      glow += cyan * wire * (0.20 + run * 1.5 + uHeat * 0.40);
      glow += vec3(0.0, 0.130, 0.190) * exp(-abs(shape) * 22.0) * (0.16 + run * 0.75);
      if (!isCut) {
        // Tracks: in by one side, a bend, and a pad at the end.
        vec2 way = id.y < 0.25 ? vec2(1.0, 0.0) : id.y < 0.5 ? vec2(-1.0, 0.0) : id.y < 0.75 ? vec2(0.0, 1.0) : vec2(0.0, -1.0);
        vec2 u = vec2(dot(v, way), dot(v, vec2(-way.y, way.x))) - lean * 0.03;
        float turn = id.x > 0.5 ? 1.0 : -1.0;
        for (int k = 0; k < 4; k++) {
          float n = float(k);
          float dice = fract(sin(n * 12.9 + id.x * 71.0 + id.y * 37.0) * 437.5);
          float lane = (n - 1.5) * 0.250 - turn * 0.10;
          float bend = -0.46 + (turn > 0.0 ? 3.0 - n : n) * 0.15;
          float jump = turn * 0.20;
          float stop_ = bend + 0.32 + dice * 0.42;
          vec2 a = vec2(-0.85, lane);
          vec2 b = vec2(bend, lane);
          vec2 d = vec2(bend + 0.20, lane + jump);
          vec2 e = vec2(min(stop_, 0.66), lane + jump);
          float track = min(min(toSegment(u, a, b), toSegment(u, b, d)), toSegment(u, d, e));
          float pad = abs(length(u - e) - 0.036);
          float ink = max(smoothstep(0.008 + soft, 0.008, track) * step(0.036, length(u - e)), smoothstep(0.009 + soft, 0.009, pad));
          float beat = fract(u.x * 0.45 - uTime * (0.22 + dice * 0.16) + dice * 9.0);
          float spark = pow(beat, 14.0);
          glow += cyan * ink * (0.075 + spark * 1.5 + uHeat * 0.22) + vec3(0.0, 0.200, 0.280) * exp(-track * 26.0) * spark * 0.55;
        }
      }
      rough = 0.07;
      relief = 0.0;`,shine:`
      // The windows of the studio, sharp, in black glass.
      vec3 toEye = normalize(vViewPosition);
      vec3 back = reflect(-toEye, normal);
      float dry = 1.0 - stoneInk;
      float slide = back.x * 0.80 + back.y * 0.60 + dot(vPlate, vec2(0.17, 0.12));
      float window_ = smoothstep(0.28, 0.30, slide) * smoothstep(0.54, 0.52, slide) + 0.6 * smoothstep(0.59, 0.61, slide) * smoothstep(0.68, 0.66, slide);
      float graze = pow(1.0 - clamp(dot(toEye, normal), 0.0, 1.0), 3.0);
      float facet = smoothstep(0.995, 0.95, stoneFlat);
      stoneGlow += (vec3(0.55, 0.85, 1.0) * window_ * 0.040 + vec3(0.10, 0.34, 0.44) * graze * 0.22 + vec3(0.07, 0.17, 0.22) * facet * (0.25 + 0.75 * smoothstep(-0.2, 0.9, back.y)) * 0.42) * dry;`,edge:"0.0, 0.66, 0.92",core:"0.84, 1.0, 1.0",wall:"0.0, 0.20, 0.32",halo:"0.0, 0.17, 0.26"},shadow:{body:`
      // Volcanic glass: black, polished, and violet smoke caught far under the surface. Four sheets of it,
      // each one deeper: they slide over one another as the cube turns.
      stone = vec3(0.0030, 0.0026, 0.0042);
      rough = 0.055 + grain * 0.035;
      relief = 0.0;
      vec3 look = normalize(vToEye);
      vec2 lean = look.xy / max(look.z, 0.34);
      float calm = uArrow.x == 0.0 && uArrow.y == 0.0 ? 0.0 : 1.0 - smoothstep(0.50, 0.96, rim);
      vec3 smoke = vec3(0.0);
      vec2 slow = vec2(uTime * 0.006, -uTime * 0.0045);
      vec2 bent = p * 0.80 - lean * 0.10;
      vec2 curl = vec2(texture2D(uMatterMap, bent + slow).g, texture2D(uMatterMap, bent + 0.37 - slow).g) - 0.5;
      for (int i = 0; i < 4; i++) {
        float deep = float(i);
        vec2 at = p * (0.74 + deep * 0.15) - lean * (0.040 + deep * 0.085) + deep * 0.29;
        vec2 turned = deep < 1.5 ? curl : -curl.yx;
        float veil = texture2D(uMatterMap, at + turned * 0.34 - slow * (1.0 - deep * 0.18)).g;
        // A few plumes, and black glass between them.
        float plume = smoothstep(0.74, 1.10, veil + turned.x * 0.60);
        smoke += mix(vec3(0.30, 0.060, 1.0), vec3(0.050, 0.010, 0.34), deep / 3.0) * plume * plume * (0.80 - deep * 0.12);
      }
      // Each plate was struck once: the glass broke in a star, and the fire shows through.
      vec2 id = vec2(dot(floor(vCell + 0.5), vec3(12.9, 78.2, 37.7)), dot(floor(vCell + 0.5), vec3(39.3, 11.1, 83.2)));
      vec2 blow = (fract(sin(id) * 437.5) - 0.5) * 0.62;
      vec2 off = vPlate - blow;
      off += (vec2(texture2D(uMatterMap, p * 1.6).g, texture2D(uMatterMap, p * 1.6 + 0.5).g) - 0.5) * 0.24 * smoothstep(0.0, 0.5, length(off));
      float ring = length(off);
      float turn = atan(off.y, off.x) / 6.2831853 + fract(sin(id.x) * 91.7);
      float arm = floor(turn * 5.0);
      float skew = (fract(sin(arm * 7.7 + id.y) * 53.1) - 0.5) * 0.55;
      float ray = abs(fract(turn * 5.0) - 0.5 + skew * 0.6) / 5.0 * 6.2831853 * ring;
      float crackWide = 0.020 * smoothstep(1.7, 0.1, ring) + 0.006;
      float crack = smoothstep(crackWide, crackWide * 0.25, ray);
      float haze = exp(-ray * 17.0) * exp(-ring * 1.1);
      float pulse = 0.80 + 0.20 * sin(uTime * 1.4 + id.x);
      vec3 star = (vec3(0.62, 0.30, 1.0) * crack + vec3(0.24, 0.045, 0.85) * haze * 0.42 + vec3(0.80, 0.62, 1.0) * exp(-ring * 26.0)) * pulse * (0.72 + uHeat * 0.55);
      glow = smoke * (0.30 + uHeat * 0.35) * (1.0 - calm * 0.62) + star * (1.0 - step(0.5, dot(uArrow, uArrow)));
      glow *= smoothstep(1.0, 0.86, rim);`,shine:`
      // The studio, seen in the glass: two window strips with sharp sides. The flat of the plate sends one
      // back now and then as the cube turns, each facet of the edge has its own moment.
      vec3 toEye = normalize(vViewPosition);
      vec3 back = reflect(-toEye, normal);
      float lean = back.x * 0.80 + back.y * 0.60;
      float isFacet = smoothstep(0.995, 0.96, stoneFlat);
      // A flat mirror would light up all at once: the slant keeps it a band that crosses the plate.
      lean += dot(vPlate, vec2(0.16, 0.11)) * (1.0 - isFacet);
      float strip = smoothstep(0.30, 0.325, lean) * smoothstep(0.52, 0.495, lean) + smoothstep(0.565, 0.58, lean) * smoothstep(0.64, 0.625, lean) * 0.7;
      strip += smoothstep(-0.62, -0.60, lean) * smoothstep(-0.40, -0.42, lean) * 0.35;
      // Struck glass is rippled: a facet is never one flat grey.
      float wave = texture2D(uMatterMap, vFaceAt * 0.95 + normal.xy * 0.4).g;
      float graze = pow(1.0 - clamp(dot(toEye, normal), 0.0, 1.0), 4.0);
      stoneGlow += vec3(0.80, 0.86, 1.0) * strip * mix(0.042, 0.15 + 0.62 * wave * wave, isFacet) * (1.0 - stoneInk);
      stoneGlow += vec3(0.42, 0.46, 0.60) * graze * mix(0.03, 0.16, isFacet) * (1.0 - stoneInk);
      stoneGlow += vec3(0.014, 0.014, 0.024) * isFacet * (0.5 + 0.5 * normal.y);`,edge:"0.42, 0.10, 1.0",core:"0.88, 0.74, 1.0",wall:"0.22, 0.03, 0.75",halo:"0.060, 0.007, 0.26"}},xn=1.5,Sn=2.6;function as(s,e,t){const o=Fn[e];e==="shadow"&&(s.sheen=0,s.clearcoat=0,s.ior=1.9,s.envMapIntensity=xn),(e==="master"||e==="neon"||e==="amber"||e==="galaxy"||e==="prism")&&(s.sheen=0,s.clearcoat=0,s.envMapIntensity=.35),o.shine===wt&&(s.envMapIntensity=Sn),s.customProgramCacheKey=()=>`stone-${e}`,s.onBeforeCompile=a=>{Object.assign(a.uniforms,{uMatterMap:{value:lt()},uPlate:{value:t.plate},uHalf:{value:t.halfWidth},uArrow:{value:t.arrow??new nt},uPlay:{value:t.playable?1:0},uTime:t.time,uHeat:t.heat}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
        uniform mat4 uPlate;
        uniform float uHalf;
        varying vec2 vPlate;
        varying vec2 vFaceAt;
        varying vec3 vToEye;
        varying vec3 vCell;
        varying float vFlat;
        /** Height on the plate: -1 at its foot, 1 at its top. */
        varying float vHigh;
        varying vec3 vRight;
        varying vec3 vUp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vec3 inCube = (uPlate * vec4(position, 1.0)).xyz;
        vPlate = position.xy / uHalf;
        vFlat = normal.z;
        vHigh = position.z / (uHalf * 0.13);
        vRight = normalMatrix * vec3(1.0, 0.0, 0.0);
        vUp = normalMatrix * vec3(0.0, 1.0, 0.0);
        vCell = floor(uPlate[3].xyz * 5.0 + 0.5);
        vFaceAt = vec2(dot(inCube, uPlate[0].xyz), dot(inCube, uPlate[1].xyz)) + position.z * 0.7
          + vec2(dot(uPlate[2].xyz, vec3(0.67, 1.1, 0.42)), dot(uPlate[2].xyz, vec3(0.34, 0.85, 1.5)));
        vToEye = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz - position;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uMatterMap;
        uniform vec2 uArrow;
        uniform float uPlay;
        uniform float uTime;
        uniform float uHeat;
        varying vec2 vPlate;
        varying vec2 vFaceAt;
        varying vec3 vToEye;
        varying vec3 vCell;
        varying float vFlat;
        /** Height on the plate: -1 at its foot, 1 at its top. */
        varying float vHigh;
        varying vec3 vRight;
        varying vec3 vUp;
        vec3 stoneGlow = vec3(0.0);
        float stoneInk = 0.0;
        /** 0: stone, 1: gold. Used by the plates that have both. */
        float stoneGold = 0.0;
        /** How the surface leans, on the plate: exact, so its edges stay clean where stoneBump would show steps. */
        vec2 stoneLean = vec2(0.0);
        float stoneFlat = 1.0;
        float stoneRough = 0.6;
        float stoneRelief = 0.0;
        float toSegment(vec2 p, vec2 a, vec2 b) {
          vec2 pa = p - a;
          vec2 ba = b - a;
          return length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0));
        }
        /** Distance to the middle line of the double chevron. */
        float toArrow(vec2 v) {
          vec2 q = vec2(dot(v, uArrow), abs(dot(v, vec2(-uArrow.y, uArrow.x))));
          return min(toSegment(q, vec2(-0.46, 0.44), vec2(-0.08, 0.0)), toSegment(q, vec2(0.04, 0.44), vec2(0.42, 0.0)));
        }
        vec3 spectrum(float at) { return 0.5 + 0.5 * cos(6.2831853 * (at + vec3(0.0, 0.33, 0.67))); }
        /** Lava that runs in a bed: 0 on the bank, 1 in the middle. Red and slow on the banks, with rafts of crust. */
        vec3 river(float bed, vec2 at, float t) {
          vec2 run = vec2(t * 0.022, -t * 0.017);
          float slow = texture2D(uMatterMap, at * 1.10 + run).g;
          float quick = texture2D(uMatterMap, at * 2.60 - run * 1.7 + slow * 0.30).g;
          float hot = clamp(bed * 0.78 + (slow - 0.5) * 1.15 + (quick - 0.5) * 0.75, 0.0, 1.2);
          vec3 lava = mix(vec3(0.060, 0.004, 0.001), vec3(0.560, 0.022, 0.001), smoothstep(0.02, 0.24, hot));
          lava = mix(lava, vec3(1.0, 0.110, 0.002), smoothstep(0.20, 0.48, hot));
          lava = mix(lava, vec3(1.0, 0.300, 0.007), smoothstep(0.46, 0.76, hot));
          return mix(lava, vec3(1.0, 0.720, 0.170), smoothstep(0.80, 1.10, hot));
        }
        vec3 stoneBump(vec3 n, float h, float strength) {
          vec3 px = dFdx(-vViewPosition);
          vec3 py = dFdy(-vViewPosition);
          vec3 r1 = cross(py, n);
          vec3 r2 = cross(n, px);
          float det = dot(px, r1);
          return normalize(abs(det) * n - sign(det) * (dFdx(h) * r1 + dFdy(h) * r2) * strength);
        }`).replace("#include <color_fragment>",`#include <color_fragment>
        {
          float rim = max(abs(vPlate.x), abs(vPlate.y));
          vec2 p = vFaceAt * 0.46;
          vec4 rock = texture2D(uMatterMap, p);
          float grain = texture2D(uMatterMap, p * 3.1).g;
          vec3 stone = vec3(0.5);
          float rough = 0.6;
          float relief = 0.0;
          vec3 glow = vec3(0.0);
          ${o.body}
          // Locked, armored, frozen, blocked: the color of the game's message comes first.
          float told = smoothstep(0.06, 0.45, distance(diffuse, vec3(1.0)));
          stone = mix(stone, diffuse * (0.65 + grain * 0.5), told * 0.85);
          glow *= 1.0 - told;
          if (dot(uArrow, uArrow) > 0.5) {
            const float W = 0.105;
            float d = toArrow(vPlate);
            glow += vec3(${o.halo}) * exp(-max(d - W, 0.0) * 7.5) * 0.55 * (1.0 - told * 0.6);
            stone *= 1.0 - smoothstep(W + 0.055, W, d) * 0.45;
            float inside = smoothstep(W + 0.010, W - 0.010, d);
            if (inside > 0.0) {
              vec3 eye = normalize(vToEye);
              vec2 slope = eye.xy / max(eye.z, 0.45) * 0.085;
              float hit = 1.0;
              for (int i = 1; i <= 8; i++) {
                float t = float(i) / 8.0;
                if (toArrow(vPlate - slope * t) > W) { hit = t - 0.06; break; }
              }
              float deep = smoothstep(W, 0.0, toArrow(vPlate - slope));
              float stir = texture2D(uMatterMap, p * 1.9 + vec2(uTime * 0.03, -uTime * 0.02)).g;
              vec3 lava = mix(vec3(${o.edge}), vec3(${o.core}), smoothstep(0.0, 0.42, deep + (stir - 0.5) * 0.3)) * (1.45 + uHeat * 0.35);
              vec3 cut = hit >= 1.0 ? lava : mix(vec3(${o.wall}) * 0.5, vec3(${o.wall}), hit) * 1.2;
              stone = mix(stone, vec3(0.01), inside);
              glow = mix(glow, cut, inside);
              stoneInk = inside;
              rough = mix(rough, 0.95, inside);
              relief *= 1.0 - inside;
            }
          }
          diffuseColor.rgb = stone;
          stoneGlow = glow;
          stoneFlat = vFlat;
          stoneRough = rough;
          stoneRelief = relief;
        }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = stoneRough;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = stoneBump(normal, stoneRelief, 0.05);
normal = normalize(normal + (normalize(vRight) * stoneLean.x + normalize(vUp) * stoneLean.y) * smoothstep(0.55, 1.0, vFlat));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${o.shine?`{${o.shine}}`:""}
totalEmissiveRadiance += stoneGlow;`)}}const _t={radius:.43,teeth:24,spokes:6},Wt={radius:.287,teeth:16,spokes:4},ss=.026,is=(_t.radius+Wt.radius)/Math.SQRT2,rs=.83,jt=.055;function Tn({radius:s,teeth:e,spokes:t}){const o=new Es,a=Math.PI*2/e;for(let n=0;n<e;n+=1){const c=s-ss,h=s+ss,u=[[c,-.29],[h,-.15],[h,.15],[c,.29]];for(const[m,p]of u){const v=(n+p)*a,[f,g]=[Math.cos(v)*m,Math.sin(v)*m];n===0&&p===-.29?o.moveTo(f,g):o.lineTo(f,g)}}o.closePath();const[i,r]=[s*.32,s*.74];for(let n=0;n<t;n+=1){const c=new wi,[h,u]=[n*Math.PI*2/t,(n+1)*Math.PI*2/t],m=v=>s*.055/v,p=5;for(let v=0;v<=p;v+=1){const f=I.lerp(h+m(r),u-m(r),v/p);v===0?c.moveTo(Math.cos(f)*r,Math.sin(f)*r):c.lineTo(Math.cos(f)*r,Math.sin(f)*r)}for(let v=2;v>=0;v-=1){const f=I.lerp(h+m(i),u-m(i),v/2);c.lineTo(Math.cos(f)*i,Math.sin(f)*i)}c.closePath(),o.holes.push(c)}return o}function ns(s){const e=new As(Tn(s),{depth:jt,bevelEnabled:!1}).toNonIndexed(),t=new gi(s.radius*.17,s.radius*.2,jt*.7,14,1).toNonIndexed();t.rotateX(Math.PI/2).translate(0,0,jt*1.3);const o=[e,t].map(n=>({at:n.attributes.position.array,normal:n.attributes.normal.array})),a=[],i=[];for(const n of o)for(let c=0;c<n.at.length;c+=9)if(!(n.normal[c+2]<-.9))for(let h=c;h<c+9;h+=1)a.push(n.at[h]),i.push(n.normal[h]);e.dispose(),t.dispose();const r=new ue;return r.setAttribute("position",new z(a,3)),r.setAttribute("normal",new z(i,3)),r}function kn(){const s=[],e=[],t=[],o=[],a=ns(_t),i=ns(Wt),r=(u,m,p,v,f,g,F,y)=>{const[M,x]=[u.attributes.position.array,u.attributes.normal.array],[C,P]=[Math.cos(f),Math.sin(f)];for(let A=0;A<M.length;A+=3)s.push(M[A]*C-M[A+1]*P,M[A]*P+M[A+1]*C,M[A+2]+v),e.push(x[A]*C-x[A+1]*P,x[A]*P+x[A+1]*C,x[A+2]),t.push(m,p,g,F),o.push(y)},n=_t.teeth/Wt.teeth;for(let u=0;u<6;u+=1){const m=u%2===0?1:-1;r(a,0,0,rs-jt,0,m,_t.radius,u);for(const[p,v]of[[1,1],[-1,1],[-1,-1],[1,-1]]){const f=Math.atan2(v,p),g=f*_t.teeth/(Math.PI*2)%1,F=f+Math.PI+(g+.5)*Math.PI*2/Wt.teeth;r(i,p*is,v*is,rs-jt-.006,F,-m*n,Wt.radius,u)}}const c=new pe(1.38,1.38).toNonIndexed();for(let u=0;u<6;u+=1)r(c,0,0,.69,0,0,0,u);for(const u of[a,i,c])u.dispose();const h=new ue;return h.setAttribute("position",new z(s,3)),h.setAttribute("normal",new z(e,3)),h.setAttribute("aWheel",new z(t,4)),h.setAttribute("aFace",new z(o,1)),h}function Cn(s){return new he({uniforms:{uMap:{value:lt()},uSpin:s.spin,uHeat:s.heat,uOpen:s.open},vertexShader:`
      attribute vec4 aWheel;
      attribute float aFace;
      uniform float uSpin;
      varying vec2 vOnWheel;
      varying vec2 vOnFace;
      varying vec4 vWheel;
      varying vec3 vNormalSeen;
      varying float vUp;
      varying vec3 vEye;
      vec3 toFace(vec3 v) {
        if (aFace < 0.5) return v;
        if (aFace < 1.5) return vec3(-v.x, v.y, -v.z);
        if (aFace < 2.5) return vec3(v.z, v.y, -v.x);
        if (aFace < 3.5) return vec3(-v.z, v.y, v.x);
        if (aFace < 4.5) return vec3(v.x, v.z, -v.y);
        return vec3(v.x, -v.z, v.y);
      }
      void main() {
        float turn = uSpin * aWheel.z;
        mat2 spin = mat2(cos(turn), sin(turn), -sin(turn), cos(turn));
        vec3 at = vec3(spin * position.xy + aWheel.xy, position.z);
        vOnWheel = position.xy;
        vOnFace = at.xy;
        vWheel = aWheel;
        vUp = normal.z;
        vec4 seen = modelViewMatrix * vec4(toFace(at), 1.0);
        vEye = -seen.xyz;
        vNormalSeen = normalMatrix * toFace(vec3(spin * normal.xy, normal.z));
        gl_Position = projectionMatrix * seen;
      }
    `,fragmentShader:`
      uniform sampler2D uMap;
      uniform float uHeat;
      uniform float uOpen;
      varying vec2 vOnWheel;
      varying vec2 vOnFace;
      varying vec4 vWheel;
      varying vec3 vNormalSeen;
      varying float vUp;
      varying vec3 vEye;
      void main() {
        float warm = 0.35 + 0.45 * uOpen + uHeat * 0.9;
        float far = length(vOnFace);
        vec3 color;
        if (vWheel.w < 0.01) {
          // The body: nearly black, with the glow of the furnace behind the wheels.
          float soot = texture2D(uMap, vOnFace * 0.6).g;
          color = vec3(0.010, 0.009, 0.010) + vec3(0.95, 0.27, 0.025) * exp(-far * far * 4.2) * warm * (0.35 + soot * 0.4);
        } else {
          vec3 n = normalize(vNormalSeen);
          vec3 eye = normalize(vEye);
          float r = length(vOnWheel) / vWheel.w;
          float worn = texture2D(uMap, vOnWheel * 0.9 + vWheel.xy).g;
          // Turned brass: fine rings, and a light that stays still while the wheel turns under it.
          float rings = 0.5 + 0.5 * sin(r * 95.0);
          vec3 back = reflect(-eye, n);
          float sky = smoothstep(-0.25, 0.85, back.y * 0.75 + back.x * 0.35 + dot(vOnFace - vWheel.xy, vec2(0.45, 0.65)) * 1.3);
          float strip = pow(max(dot(n, normalize(eye + vec3(0.3, 0.9, 0.6))), 0.0), 22.0);
          vec3 brass = mix(vec3(0.125, 0.060, 0.016), vec3(0.72, 0.42, 0.115), sky * (0.62 + worn * 0.5));
          brass *= 0.90 + rings * 0.12 * step(0.5, vUp);
          // Drawn edges, so that the wheel reads when it is small.
          float lip = smoothstep(0.90, 0.955, r) * 0.55 + smoothstep(0.045, 0.0, abs(r - 0.74)) * 0.45 + smoothstep(0.035, 0.0, abs(r - 0.33)) * 0.45;
          brass += vec3(0.42, 0.26, 0.085) * lip * step(0.5, vUp) * (0.3 + sky);
          float hub = step(r, 0.185);
          brass = mix(brass, mix(vec3(0.10, 0.10, 0.115), vec3(0.62, 0.62, 0.66), sky), hub);
          color = brass + vec3(1.0, 0.86, 0.62) * strip * 0.40;
          // The sides are lit by the furnace.
          color *= mix(0.42, 1.0, step(0.5, vUp));
          color += vec3(0.80, 0.20, 0.015) * (1.0 - step(0.5, vUp)) * warm * 0.35 * exp(-far * 1.6);
          color *= 0.80 + uHeat * 0.35;
        }
        gl_FragColor = vec4(color, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}const ls=.785,ca=.335,Me=(s,e)=>(Math.sin(s*12.9898+e*78.233)*43758.5453%1+1)%1,Qs=s=>s.clampScalar(-ls,ls),ya=(s,e)=>{const t=1-(s+.5)/e*2,o=Math.sqrt(1-t*t);return new b(Math.cos(s*2.39996)*o,t,Math.sin(s*2.39996)*o)},yt=(s,e)=>new b(Math.abs(s.y)>.8?1:0,Math.abs(s.y)>.8?0:1,0).cross(s).normalize().applyAxisAngle(s,e),Pn=[-1,1].flatMap(s=>[-1,1].flatMap(e=>[-1,1].map(t=>new b(s,e,t))));class An{constructor(){d(this,"at",[]);d(this,"normal",[]);d(this,"bark",[]);d(this,"count",0)}limb(e,t,o,a,i,r=!1){const n=new yi(e.map(Qs),r),c=n.computeFrenetFrames(a,r),h=this.count+=1,u=n.getLength(),m=Array.from({length:a+1},(p,v)=>{const f=v/a,g=n.getPoint(f),F=I.lerp(t,o,f)*(1+.16*Math.sin(f*Math.PI*2*Math.round(u*3)+h));return Array.from({length:i+1},(y,M)=>{const x=M/i*Math.PI*2,C=c.normals[v].clone().multiplyScalar(Math.cos(x)).addScaledVector(c.binormals[v],Math.sin(x));return{p:g.clone().addScaledVector(C,F),n:C,u:M/i,v:f*u}})});for(let p=0;p<a;p+=1){const[v,f]=[m[p],m[p+1]];for(let g=0;g<i;g+=1)for(const F of[v[g],v[g+1],f[g+1],v[g],f[g+1],f[g]])this.at.push(...F.p.toArray()),this.normal.push(...F.n.toArray()),this.bark.push(F.u,F.v,h*.37,0)}}emerald(e){const t=new ha(e,1);this.at.push(...t.attributes.position.array);const o=t.toNonIndexed();o.computeVertexNormals(),this.normal.push(...o.attributes.normal.array);for(let a=0;a<t.attributes.position.count;a+=1)this.bark.push(0,0,0,1);t.dispose(),o.dispose()}geometry(){const e=new ue;return e.setAttribute("position",new z(this.at,3)),e.setAttribute("normal",new z(this.normal,3)),e.setAttribute("aBark",new z(this.bark,4)),e}}const En=[0,1,2].flatMap(s=>[-1,1].map(e=>new b().setComponent(s,e)));function Dn(){const s=new An;s.emerald(.255);for(let e=0;e<9;e+=1){const t=e<5,o=ya(e,9),[a,i]=[yt(o,0),yt(o,Math.PI/2)],r=Array.from({length:12},(c,h)=>{const u=h/12*Math.PI*2,m=ca+(t?0:.035)+.022*Math.sin(u*3+e*1.7);return a.clone().multiplyScalar(Math.cos(u)*m).addScaledVector(i,Math.sin(u)*m).addScaledVector(o,.1*Math.sin(u*2+e)+.035*Math.sin(u*5+e*3))}),n=t?.04+.016*Me(e,1):.015;s.limb(r,n,n,t?44:36,t?8:5,!0)}Pn.forEach((e,t)=>{const o=e.clone().normalize();for(let a=0;a<2;a+=1){const i=Array.from({length:7},(r,n)=>{const c=n/6,h=I.lerp(ca-.02,1.32,c);return o.clone().multiplyScalar(h).addScaledVector(yt(o,c*5.2+a*Math.PI+t),.04+.03*Math.sin(c*Math.PI))});s.limb(i,a?.026:.04,a?.018:.028,18,a?5:7)}});for(let e=0;e<3;e+=1)[[-1,-1],[-1,1],[1,1],[1,-1]].forEach(([t,o],a)=>{const i=Array.from({length:7},(r,n)=>{const c=new b().setComponent(e,n/6*1.5-.75),h=e*40+a*9+n;return c.setComponent((e+1)%3,t*(.755-.11*Me(h,31))),c.setComponent((e+2)%3,o*(.755-.11*Me(h,32)))});s.limb(i,.022,.016,18,5)});return s.geometry()}const No=6;function Bn(){const s=[],e=[],t=[],o=[],a=(r,n,c,h,u,m,p,v,f)=>{const g=c.clone().cross(n).normalize(),F=(M,x)=>Qs(r.clone().addScaledVector(n,h*x).addScaledVector(c,h*(Math.sin(x*Math.PI*.8)*.22-m*x*x)+Math.abs(M)*u*.28).addScaledVector(g,M*u)),y=(M,x)=>{const P=F(M+.02,x).sub(F(M-.02,x)).cross(F(M,x+.02).sub(F(M,x-.02))).normalize();P.dot(c)<0&&P.negate(),s.push(...F(M,x).toArray()),e.push(...P.toArray()),t.push(M,x,p,v),o.push(...f.toArray())};for(let M=0;M<No;M+=1){const[x,C]=[M/No,(M+1)/No];for(const[P,A]of[[-1,0],[0,1]])for(const[V,q]of[[P,x],[A,x],[A,C],[P,x],[A,C],[P,C]])y(V,q)}};En.forEach((r,n)=>{for(let c=0;c<4;c+=1){const h=yt(r,c*Math.PI/2),u=r.clone().cross(h);for(let m=0;m<4;m+=1){const p=n*16+c*4+m,v=(m-1.5)*.4+(Me(p,3)-.5)*.2,f=[0,1,2,0,1][(p*3+n)%5],g=(f===1?.44:f===2?.3:.36)*(.82+.36*Me(p,5)),F=r.clone().multiplyScalar(.6+.1*Me(p,6)).addScaledVector(h,.775).addScaledVector(u,v),y=h.clone().negate().addScaledVector(u,-v*.75+(Me(p,4)-.5)*.7).addScaledVector(r,.1).normalize(),M=r.clone().addScaledVector(y,-r.dot(y)).normalize();a(F,y,M,g,g*(f===1?.3:f===2?.27:.4),.42+.3*Me(p,7),f,Me(p,8),F)}}for(let c=0;c<2;c+=1){const h=n*2+c,u=yt(r,h*2.1+.6),m=.62/Math.max(...u.toArray().map(Math.abs)),p=r.clone().multiplyScalar(.69).addScaledVector(u,Math.min(m,.74)),v=.12+.035*Me(h,12);for(let f=0;f<6;f+=1){const g=yt(r,f/6*Math.PI*2+h).addScaledVector(r,.38).normalize(),F=r.clone().addScaledVector(g,-r.dot(g)).normalize();a(p.clone(),g,F,v,v*.42,.42,3,Me(h,13),p)}}});for(let r=0;r<14;r+=1){const n=ya(r,14),c=yt(n,r*1.9).addScaledVector(n,.8).normalize(),h=n.clone().addScaledVector(c,-n.dot(c)).normalize(),u=n.clone().multiplyScalar(ca+.02),m=.12+.05*Me(r,15);a(u,c,h,m,m*.3,.4,2,.8+.2*Me(r,16),u)}const i=new ue;return i.setAttribute("position",new z(s,3)),i.setAttribute("normal",new z(e,3)),i.setAttribute("aBlade",new z(t,4)),i.setAttribute("aHome",new z(o,3)),i}function Rn(){const s=[],e=[],t=[],o=(i,r,n,c)=>{for(const[h,u]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])s.push(...i.toArray()),e.push(h,u),t.push(r,n,c)};o(new b,.76,1,0);for(let i=0;i<54;i+=1)o(ya(i,54).multiplyScalar(.42+.3*Me(i,22)),.018+.016*Me(i,24),0,Me(i,25));const a=new ue;return a.setAttribute("position",new z(s,3)),a.setAttribute("aCorner",new z(e,2)),a.setAttribute("aLook",new z(t,3)),a}const qo=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;function In(s){const e={uMap:{value:lt()},uTime:s.time,uHeat:s.heat,uOpen:s.open},t=new k(Dn(),new he({uniforms:e,vertexShader:`
        attribute vec4 aBark;
        varying vec4 vBark;
        varying vec3 vWhere;
        varying vec3 vN;
        varying vec3 vSeen;
        varying vec3 vEye;
        void main() {
          vBark = aBark;
          vWhere = position;
          vN = normal;
          vSeen = normalMatrix * normal;
          vec4 at = modelViewMatrix * vec4(position, 1.0);
          vEye = -at.xyz;
          gl_Position = projectionMatrix * at;
        }`,fragmentShader:`
        uniform sampler2D uMap;
        uniform float uTime;
        uniform float uHeat;
        uniform float uOpen;
        varying vec4 vBark;
        varying vec3 vWhere;
        varying vec3 vN;
        varying vec3 vSeen;
        varying vec3 vEye;
        void main() {
          vec3 n = normalize(vN);
          vec3 seen = normalize(vSeen);
          vec3 eye = normalize(vEye);
          float wake = 0.75 + uOpen * 0.30 + uHeat * 0.45;
          vec3 color;
          if (vBark.w > 0.5) {
            // The emerald: each facet has its own green, and it beats.
            float face = fract(sin(dot(floor(n * 4.0 + 0.5), vec3(12.9, 78.2, 37.7))) * 437.5);
            float shine = pow(max(dot(seen, normalize(eye + vec3(0.3, 0.85, 0.45))), 0.0), 20.0);
            color = mix(vec3(0.002, 0.120, 0.030), vec3(0.030, 0.620, 0.130), face) * (0.85 + 0.15 * sin(uTime * 1.6)) + vec3(0.55, 1.0, 0.60) * shine * 0.55;
            color += vec3(0.020, 0.260, 0.060) * pow(1.0 - max(dot(seen, eye), 0.0), 2.0);
            color *= wake;
          } else {
            // Bark: long twisted ridges, dark in the cracks.
            float twist = vBark.x + vBark.y * 0.55;
            float ridge = texture2D(uMap, vec2(twist + vBark.z, vBark.y * 0.34 + vBark.z)).g;
            float crack = texture2D(uMap, vec2(twist * 2.0 + vBark.z + ridge * 0.12, vBark.y * 0.55)).r;
            float rough = smoothstep(0.02, 0.22, crack);
            color = mix(vec3(0.045, 0.018, 0.007), vec3(0.420, 0.210, 0.085), ridge * 0.80 * rough + 0.08);
            float moss = smoothstep(0.52, 0.80, texture2D(uMap, vWhere.xy * 0.9 + vWhere.z * 0.6).g);
            color = mix(color, vec3(0.110, 0.290, 0.030), moss * 0.65 * rough);
            float sky = 0.28 + 0.85 * max(dot(seen, normalize(vec3(-0.40, 0.75, 0.55))), 0.0);
            color *= sky * 1.35;
            // The stone lights the inner side of the wood.
            float r = length(vWhere);
            float inner = max(dot(n, -vWhere / max(r, 0.001)) * 0.75 + 0.30, 0.0);
            color += vec3(0.150, 0.620, 0.100) * inner * exp(-max(r - 0.24, 0.0) * 4.0) * wake * (0.35 + ridge * 0.9);
            color += vec3(0.16, 0.24, 0.08) * pow(1.0 - max(dot(seen, eye), 0.0), 3.0) * 0.35;
          }
          gl_FragColor = vec4(color, 1.0);
          ${qo}
        }`})),o=new k(Bn(),new he({uniforms:e,side:He,alphaToCoverage:!0,vertexShader:`
        attribute vec4 aBlade;
        attribute vec3 aHome;
        uniform float uTime;
        uniform float uOpen;
        varying vec4 vBlade;
        varying vec3 vSeen;
        varying vec3 vEye;
        varying vec3 vN;
        varying vec3 vWhere;
        varying float vBloom;
        void main() {
          vBlade = aBlade;
          vec3 at = position;
          // Flowers are buds in the closed cube: each opens at its own time.
          vBloom = smoothstep(aBlade.w * 0.45, aBlade.w * 0.45 + 0.35, uOpen);
          if (aBlade.z > 2.5) at = mix(aHome + normalize(aHome) * dot(at - aHome, normalize(aHome)) * 0.8, at, vBloom);
          // A slow breath of wind, felt at the tip: always inwards, the plates are close.
          float wind = 0.5 + 0.5 * sin(uTime * 1.1 + aBlade.w * 20.0 + position.x * 2.0);
          at *= 1.0 - wind * 0.030 * aBlade.y;
          vWhere = at;
          vN = normal;
          vSeen = normalMatrix * normal;
          vec4 seen = modelViewMatrix * vec4(at, 1.0);
          vEye = -seen.xyz;
          gl_Position = projectionMatrix * seen;
        }`,fragmentShader:`
        uniform sampler2D uMap;
        uniform float uTime;
        uniform float uHeat;
        uniform float uOpen;
        varying vec4 vBlade;
        varying vec3 vSeen;
        varying vec3 vEye;
        varying vec3 vN;
        varying vec3 vWhere;
        varying float vBloom;
        void main() {
          float u = abs(vBlade.x);
          float v = vBlade.y;
          float kind = vBlade.z;
          float seed = vBlade.w;
          // Outline: above 0 is leaf.
          float shape;
          float vein = 0.0;
          if (kind < 0.5) {
            float wide = pow(max(sin(3.14159 * pow(v, 0.68)), 0.0), 0.62);
            float comb = fract(v * 5.0 - u * 1.5 + 0.2);
            shape = min(wide * 0.98 - u, max(abs(comb - 0.5) - 0.085 - 0.10 * smoothstep(0.9, 0.3, u / max(wide, 0.05)), (0.36 * wide - u) * 1.4) * 0.35);
            vein = smoothstep(0.10, 0.0, abs(fract(comb + 0.0) - 0.0) * 0.6) * step(u, wide);
          } else if (kind < 1.5) {
            float wide = pow(max(sin(3.14159 * pow(v * 0.97 + 0.02, 0.80)), 0.0), 0.80);
            float comb = fract(v * 11.0 - u * 3.2);
            float finger = 0.36 * smoothstep(1.0, 0.55, u / max(wide, 0.05)) - abs(comb - 0.5);
            shape = max(min(wide - u, finger * 0.13), 0.045 - u);
            vein = smoothstep(0.10, 0.0, abs(comb - 0.5)) * 0.6;
          } else if (kind < 2.5) {
            shape = pow(max(sin(3.14159 * pow(v, 0.80)), 0.0), 0.85) * 0.92 - u;
            vein = smoothstep(0.10, 0.02, abs(fract(v * 7.0 - u * 2.2) - 0.5)) * 0.45;
          } else {
            shape = pow(max(sin(3.14159 * pow(v, 1.25)), 0.0), 0.70) * 0.95 - u;
          }
          float cover = clamp(shape / max(fwidth(shape), 0.0001) + 0.5, 0.0, 1.0);
          if (cover < 0.05) discard;
          vec3 seen = normalize(vSeen);
          vec3 eye = normalize(vEye);
          if (dot(seen, eye) < 0.0) seen = -seen;
          float rib = smoothstep(0.085, 0.030, u);
          float r = length(vWhere);
          float wake = 0.72 + uOpen * 0.35 + uHeat * 0.55;
          float sky = 0.30 + 0.80 * max(dot(seen, normalize(vec3(-0.40, 0.75, 0.55))), 0.0);
          float gloss = pow(max(dot(seen, normalize(eye + vec3(-0.3, 0.9, 0.5))), 0.0), 26.0);
          vec3 color;
          if (kind > 2.5) {
            // Petals: orange fire at the heart, gold at the tip.
            color = mix(vec3(1.0, 0.200, 0.010), vec3(1.0, 0.640, 0.080), smoothstep(0.10, 0.85, v + u * 0.2));
            color = mix(color, vec3(1.0, 0.95, 0.55), smoothstep(0.24, 0.0, v));
            color *= (0.35 + sky * 0.55) * mix(0.45, 1.0, vBloom) * (0.85 + uHeat * 0.5);
          } else {
            float blotch = texture2D(uMap, vBlade.xy * 0.22 + seed * 3.0).g;
            vec3 body = mix(vec3(0.004, 0.060, 0.032), vec3(0.020, 0.200, 0.040), seed * 0.7 + blotch * 0.4);
            body = mix(body, vec3(0.130, 0.300, 0.020), step(0.80, seed) * 0.8);
            body *= 0.78 + 0.40 * smoothstep(0.0, 0.7, u);
            color = body * sky * 1.25;
            // Light goes through a leaf: the ones between the eye and the stone burn green, veins drawn in it.
            float through = exp(-max(r - 0.42, 0.0) * 4.6) * (0.40 + 0.60 * abs(dot(normalize(vN), vWhere / max(r, 0.001)))) * (0.35 + 0.65 * v);
            vec3 sap = mix(vec3(0.100, 0.640, 0.050), vec3(0.560, 0.900, 0.060), blotch);
            color += sap * through * (0.20 + 0.60 * blotch) * wake * 0.80;
            color = mix(color, color * 0.45 + vec3(0.230, 0.520, 0.060) * (0.20 + through * 1.2) * wake, max(rib, vein) * 0.60);
            color += vec3(0.60, 0.85, 0.62) * gloss * 0.12;
            color += vec3(0.10, 0.24, 0.06) * smoothstep(0.10, 0.0, shape) * 0.45;
          }
          gl_FragColor = vec4(color, 1.0);
          ${qo}
          gl_FragColor.a = cover;
        }`})),a=new k(Rn(),new he({uniforms:e,transparent:!0,depthWrite:!1,blending:X,vertexShader:`
        attribute vec2 aCorner;
        attribute vec3 aLook;
        uniform float uTime;
        varying vec2 vCorner;
        varying vec2 vKind;
        void main() {
          vCorner = aCorner;
          vKind = aLook.yz;
          vec3 at = position;
          float t = uTime * (0.25 + aLook.z * 0.25) + aLook.z * 40.0;
          if (aLook.y < 0.5) at += vec3(sin(t), sin(t * 1.3 + 1.0), cos(t * 0.8)) * 0.060;
          float size = length(modelMatrix[0].xyz) * aLook.x;
          gl_Position = projectionMatrix * (modelViewMatrix * vec4(at, 1.0) + vec4(aCorner * size, 0.0, 0.0));
        }`,fragmentShader:`
        uniform sampler2D uMap;
        uniform float uTime;
        uniform float uHeat;
        uniform float uOpen;
        varying vec2 vCorner;
        varying vec2 vKind;
        void main() {
          float d = length(vCorner);
          if (d > 1.0) discard;
          vec3 color;
          if (vKind.x > 0.5) {
            // Mist of green light, with shafts that go through the leaves.
            float a = atan(vCorner.y, vCorner.x) / 6.2831853;
            float shaft = smoothstep(0.45, 0.85, texture2D(uMap, vec2(a * 2.0 + uTime * 0.006, 0.31)).g);
            color = vec3(0.022, 0.170, 0.030) * exp(-d * 3.0) * (0.55 + shaft * 1.1) * smoothstep(1.0, 0.5, d) * (0.65 + uOpen * 0.3 + uHeat * 0.6);
          } else {
            float blink = pow(0.5 + 0.5 * sin(uTime * (0.8 + vKind.y * 1.4) + vKind.y * 60.0), 2.0);
            color = (vec3(1.0, 1.0, 0.45) * exp(-d * d * 30.0) + vec3(0.46, 0.60, 0.06) * exp(-d * d * 5.0) * smoothstep(1.0, 0.6, d) * 0.45) * blink;
          }
          gl_FragColor = vec4(color, 1.0);
          ${qo}
        }`}));return a.renderOrder=1,a.frustumCulled=!1,a.material.depthTest=!0,t.add(o,a),t}const bo=.82,Js=7.5,cs=.16,ei=new Fe().makeRotationFromEuler(new oe(.5,0,-.34)),Ln=620,zn=150,Gn=`
  vec3 turned(vec3 v, float a) { return vec3(v.x * cos(a) - v.z * sin(a), v.y, v.z * cos(a) + v.x * sin(a)); }
`,co=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`,be=(s,e)=>(Math.sin(s*12.9898+e*78.233)*43758.5453%1+1)%1;function On(){const s=[],e=[];for(const o of[-1,0,1])for(const[a,i]of[[-1,-1],[-1,1],[1,1],[-1,-1],[1,1],[1,-1]])s.push(a*bo,o*.022,i*bo),e.push(a,i,o);const t=new ue;return t.setAttribute("position",new z(s,3).applyMatrix4(ei)),t.setAttribute("aSpot",new z(e,3)),t}function Hn(){const s=[],e=[],t=[],o=(i,r,n,c,h)=>{for(const[u,m]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])s.push(...i),e.push(u,m),t.push(r,n,c,h)};for(let i=0;i<Ln;i+=1){const r=.06+.94*be(i,1)**.42*(.8+.2*be(i,2)),n=(be(i,3)+be(i,4)+be(i,5)-1.5)*.85,c=i%2*Math.PI-Js/2*Math.log(r+.1)+n,h=(be(i,6)+be(i,7)-1)*.085*(1.2-r);o([Math.cos(c)*r*bo,h,Math.sin(c)*r*bo],(.005+.012*be(i,8)**5)*(.75+r*.55),r<.34||be(i,9)>.86?1:0,1,be(i,10))}for(let i=0;i<zn;i+=1){const r=be(i,21)*2-1,n=be(i,22)*Math.PI*2,c=Math.sqrt(1-r*r),h=.56+be(i,23)*.24;o([Math.cos(n)*c*h,r*h,Math.sin(n)*c*h],.0045+.008*be(i,24)**4,be(i,25)>.7?1:0,0,be(i,26))}const a=new ue;return a.setAttribute("position",new z(s,3)),a.setAttribute("aCorner",new z(e,2)),a.setAttribute("aLook",new z(t,4)),a}function _n(){const s=[],e=[],t=[],o=(i,r,n,c)=>{const h=i.toNonIndexed();s.push(...h.attributes.position.array),e.push(...h.attributes.normal.array);for(let u=0;u<h.attributes.position.count;u+=1)t.push(r,n,c);i.dispose(),h.dispose()};o(new Jo(.095,24,16),.58,.4,0),o(new ua(.122,.182,48,1).rotateX(-Math.PI/2+.42).rotateZ(.3),.58,.4,2),o(new Jo(.044,18,12),.46,3.3,1);const a=new ue;return a.setAttribute("position",new z(s,3)),a.setAttribute("normal",new z(e,3)),a.setAttribute("aBody",new z(t,3)),a}function Wn(s){const e={uMap:{value:lt()},uTime:s.time,uHeat:s.heat,uOpen:s.open,uTilt:{value:ei}},t={uniforms:e,transparent:!0,depthWrite:!1,blending:X},o=new k(_n(),new he({uniforms:e,side:He,vertexShader:`
        attribute vec3 aBody;
        uniform mat4 uTilt;
        uniform float uTime;
        varying vec3 vNormalAt;
        varying vec3 vWhere;
        varying vec3 vLocal;
        varying float vKind;
        void main() {
          float a = aBody.y + uTime * (abs(aBody.z - 1.0) < 0.5 ? 0.17 : 0.10);
          vec3 middle = (uTilt * vec4(cos(a) * aBody.x, 0.0, sin(a) * aBody.x, 1.0)).xyz;
          vWhere = middle + position;
          vNormalAt = normal;
          vLocal = position;
          vKind = aBody.z;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(vWhere, 1.0);
        }`,fragmentShader:`
        uniform sampler2D uMap;
        uniform float uTime;
        varying vec3 vNormalAt;
        varying vec3 vWhere;
        varying vec3 vLocal;
        varying float vKind;
        void main() {
          // Lit by the middle of the galaxy, dark behind.
          vec3 toLight = normalize(-vWhere);
          vec3 color;
          if (vKind > 1.5) {
            float r = length(vLocal);
            float bands = 0.45 + 0.55 * smoothstep(0.25, 0.75, texture2D(uMap, vec2(r * 9.0, 0.37)).g);
            if (abs(r - 0.160) < 0.0035) discard;
            color = vec3(0.86, 0.70, 0.46) * bands * 0.75;
          } else {
            float day = smoothstep(-0.15, 0.85, dot(normalize(vNormalAt), toLight));
            float stripe = texture2D(uMap, vec2(vLocal.x * 0.8 + uTime * 0.01, vLocal.y * 7.0)).g;
            vec3 skin = vKind < 0.5 ? mix(vec3(0.62, 0.34, 0.16), vec3(0.98, 0.78, 0.50), stripe) : mix(vec3(0.05, 0.20, 0.46), vec3(0.42, 0.78, 0.96), stripe);
            color = skin * (0.05 + day * 1.05);
          }
          gl_FragColor = vec4(color, 1.0);
          ${co}
        }`})),a=new k(On(),new he({...t,side:He,vertexShader:`
        attribute vec3 aSpot;
        varying vec3 vSpot;
        void main() { vSpot = aSpot; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
        uniform sampler2D uMap;
        uniform float uTime;
        uniform float uHeat;
        uniform float uOpen;
        varying vec3 vSpot;
        void main() {
          float r = length(vSpot.xy);
          if (r > 1.0) discard;
          float a = atan(vSpot.y, vSpot.x) - uTime * ${cs.toFixed(2)};
          float wound = 2.0 * a + ${Js.toFixed(1)} * log(r + 0.10);
          float arms = 0.5 + 0.5 * cos(wound);
          // The clouds are drawn out along the arms.
          vec2 q = vec2(cos(a), sin(a)) * r;
          float cloud_ = texture2D(uMap, q * 0.62 + vSpot.z * 0.13 + 0.3).g;
          float fine = texture2D(uMap, vec2(wound * 0.16, r * 1.1) + vSpot.z * 0.21).g;
          float gas = smoothstep(0.28, 1.05, arms * 0.72 + cloud_ * 0.42 + (fine - 0.5) * 0.45);
          float lane = smoothstep(0.10, 0.0, abs(fract(wound / 6.2831853 + 0.20) - 0.5) - 0.02) * smoothstep(0.35, 0.65, fine);
          float fall = smoothstep(1.0, 0.62, r) * smoothstep(0.05, 0.40, r);
          // Three sheets add up on the screen, where white comes fast: each one stays dim and strongly colored.
          vec3 color = mix(vec3(0.34, 0.09, 0.86), vec3(0.06, 0.30, 1.0), smoothstep(0.30, 0.75, cloud_));
          color = mix(color, vec3(0.72, 0.80, 1.0), smoothstep(0.80, 1.1, gas) * 0.12);
          color = mix(color, vec3(1.0, 0.74, 0.40), exp(-r * 5.0));
          color *= gas * fall * (1.0 - lane * 0.80) * 0.070 + exp(-r * 8.0) * 0.050;
          gl_FragColor = vec4(color * (0.85 + uOpen * 0.20 + uHeat * 0.35), 1.0);
          ${co}
        }`})),i=new k(Hn(),new he({...t,vertexShader:`
        attribute vec2 aCorner;
        attribute vec4 aLook;
        uniform mat4 uTilt;
        uniform float uTime;
        varying vec2 vCorner;
        varying vec3 vColor;
        ${Gn}
        void main() {
          vec3 at = aLook.z > 0.5 ? (uTilt * vec4(turned(position, uTime * ${cs.toFixed(2)}), 1.0)).xyz : position;
          vCorner = aCorner;
          float beat = 0.68 + 0.32 * sin(uTime * (0.7 + aLook.w * 2.4) + aLook.w * 50.0);
          vColor = mix(vec3(0.34, 0.52, 1.0), vec3(1.0, 0.66, 0.30), aLook.y) * beat * mix(0.90, mix(0.42, 0.24, aLook.y), aLook.z);
          float size = length(modelMatrix[0].xyz) * aLook.x * 1.9;
          gl_Position = projectionMatrix * (modelViewMatrix * vec4(at, 1.0) + vec4(aCorner * size, 0.0, 0.0));
        }`,fragmentShader:`
        varying vec2 vCorner;
        varying vec3 vColor;
        void main() {
          float d = length(vCorner);
          gl_FragColor = vec4(vColor * (smoothstep(0.55, 0.10, d) + 0.30 * smoothstep(1.0, 0.2, d)), 1.0);
          ${co}
        }`})),r=new k(new pe(.8,.8),new he({...t,vertexShader:`
        varying vec2 vAt;
        void main() {
          vAt = position.xy / 0.4;
          gl_Position = projectionMatrix * (modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0) + vec4(position.xy * length(modelMatrix[0].xyz), 0.0, 0.0));
        }`,fragmentShader:`
        uniform float uHeat;
        uniform float uOpen;
        varying vec2 vAt;
        void main() {
          float r = length(vAt);
          if (r > 1.0) discard;
          vec3 color = vec3(1.0, 0.90, 0.70) * exp(-r * r * 60.0) * 0.80 + vec3(1.0, 0.50, 0.18) * exp(-r * 6.0) * 0.34;
          gl_FragColor = vec4(color * smoothstep(1.0, 0.7, r) * (0.75 + uOpen * 0.3 + uHeat * 0.5), 1.0);
          ${co}
        }`}));return[a,i,r].forEach((n,c)=>{n.renderOrder=c+1,n.frustumCulled=!1,o.add(n)}),o.frustumCulled=!1,o}const ho=0,Vn=1,jo=2,Uo=3,Yo=4;class Nn{constructor(){d(this,"at",[]);d(this,"normal",[]);d(this,"middle",[]);d(this,"look",[])}facet(e,t,o,a,i){const r=e.map(h=>h.clone().applyMatrix4(t)),n=r.reduce((h,u)=>h.add(u),new b).divideScalar(r.length),c=r[1].clone().sub(r[0]).cross(r[2].clone().sub(r[0])).normalize();c.dot(n.clone().sub(a.clone().applyMatrix4(t)))<0&&(c.negate(),r.reverse()),r.forEach((h,u)=>{const m=r[(u+1)%r.length],p=m.clone().sub(h),v=p.clone().cross(n.clone().sub(h)).length()/Math.max(p.length(),1e-6);this.at.push(...h.toArray(),...m.toArray(),...n.toArray());for(const f of[0,0,v])this.normal.push(...c.toArray()),this.middle.push(...o.toArray()),this.look.push(...i,f)})}brilliant(e,t,o,a,i=ho){const r=new Fe().makeRotationFromEuler(o).scale(new b(t,t,t)),n=[e.x*9+e.y*5,a,i],c=(F,y,M)=>Array.from({length:8},(x,C)=>new b(Math.cos((C+M)*Math.PI/4)*F,y,Math.sin((C+M)*Math.PI/4)*F)),[h,u,m,p]=[c(.54,.4,0),c(.8,.24,.5),c(1,0,0),c(.52,-.42,.5)],v=new b(0,-.86,0),f=new b(0,-.05,0),g=(...F)=>this.facet(F,r,e,f,n);g(...h);for(let F=0;F<8;F+=1){const y=(F+1)%8;g(h[F],h[y],u[F]),g(h[y],u[F],m[y],u[y]),g(u[F],m[F],m[y]),g(m[F],m[y],p[F]),g(m[y],p[F],v,p[y])}}crystal(e,t,o,a,i,r=ho){const n=new Fe().makeRotationFromQuaternion(new Be().setFromUnitVectors(new b(0,1,0),t.clone().normalize())),c=[e.x*7+e.z*5,i,r],h=(f,g)=>Array.from({length:6},(F,y)=>new b(Math.cos(y*Math.PI/3)*g,f,Math.sin(y*Math.PI/3)*g)),[u,m]=[h(-o*.42,a*.82),h(o*.3,a)],[p,v]=[new b(0,-o,0),new b(0,o,0)];for(let f=0;f<6;f+=1){const g=(f+1)%6;for(const F of[[u[f],u[g],m[g],m[f]],[m[f],m[g],v],[u[f],u[g],p]])this.facet(F,n,e,new b,c)}}piston(e,t,o){const a=t.clone().sub(e),i=a.length(),r=new Fe().makeRotationFromQuaternion(new Be().setFromUnitVectors(new b(0,1,0),a.normalize())).setPosition(e),n=[[0,1.5],[.26,1.5],[.3,.9],[.52,.9],[.54,1.25],[.66,1.25],[.68,.72],[.94,.72],[1,.42]],c=([h,u])=>Array.from({length:8},(m,p)=>new b(Math.cos(p*Math.PI/4)*u*o,h*i,Math.sin(p*Math.PI/4)*u*o));for(let h=0;h+1<n.length;h+=1){const[u,m]=[c(n[h]),c(n[h+1])],p=new b(0,(n[h][0]+n[h+1][0])/2*i,0);for(let v=0;v<8;v+=1)this.facet([u[v],u[(v+1)%8],m[(v+1)%8],m[v]],r,new b,p,[0,0,jo])}this.facet(c(n[n.length-1]),r,new b,new b(0,i*.5,0),[0,0,jo])}hoop(e,t,o,a,i,r=jo,n=40){const c=new Fe().makeRotationFromEuler(a),h=(m,p)=>Array.from({length:n},(v,f)=>new b(Math.cos(f*Math.PI*2/n)*m,p,Math.sin(f*Math.PI*2/n)*m)),u=[h(e,-t),h(e,t),h(e-o,t),h(e-o,-t)];for(let m=0;m<n;m+=1){const p=(m+1)%n,v=(m+.5)*(Math.PI*2/n),f=new b(Math.cos(v),0,Math.sin(v)).multiplyScalar(e-o/2);u.forEach((g,F)=>{const y=u[(F+1)%4];this.facet([g[m],g[p],y[p],y[m]],c,new b,f,[0,i,r])})}}pebble(e,t,o,a,i=ho){const r=new ha(1,0).attributes.position,n=new Fe().makeRotationFromEuler(new oe(o,o*1.7,o*.6)).scale(new b(t,t*.78,t*.9)),c=[o,a,i];for(let h=0;h<r.count;h+=3){const u=[0,1,2].map(m=>{const p=new b().fromBufferAttribute(r,h+m);return p.multiplyScalar(.84+.3*Math.abs(Math.sin(p.x*5+p.y*9+p.z*13+o*4)))});this.facet(u,n,e,new b,c)}}block(e,t,o,a=ho){for(const i of[0,1,2])for(const r of[-t,t]){const n=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([c,h])=>{const u=new b;return u.setComponent(i,r),u.setComponent((i+1)%3,c*t),u.setComponent((i+2)%3,h*t)});this.facet(n,new Fe,e,new b,[e.x*5+e.y*7+e.z*3,o,a])}}geometry(){const e=new ue;return e.setAttribute("position",new z(this.at,3)),e.setAttribute("normal",new z(this.normal,3)),e.setAttribute("aMiddle",new z(this.middle,3)),e.setAttribute("aLook",new z(this.look,4)),e}}const Ut=[-1,1],kt=Ut.flatMap(s=>Ut.flatMap(e=>Ut.map(t=>new b(s,e,t)))),Vt=Ut.flatMap(s=>Ut.flatMap(e=>[new b(s,e,0),new b(s,0,e),new b(0,s,e)])),N=(s,e)=>(Math.sin(s*12.9898+e*78.233)*43758.5453%1+1)%1;function hs(s){kt.forEach((e,t)=>{const o=e.clone().multiplyScalar(.555),a=new b(N(t,1)-.5,N(t,2)-.5,N(t,3)-.5).multiplyScalar(.7);s.crystal(o,e.clone().negate().add(a),.21+N(t,4)*.04,.085,0),s.crystal(e.clone().multiply(new b(.66,.42,.62)),e.clone().negate().sub(a),.12,.048,0)}),Vt.forEach((e,t)=>s.crystal(e.clone().multiplyScalar(.62),new b(N(t,5)-.5,1,N(t,6)-.5),.11+N(t,7)*.05,.05,.25))}const qn={silver:{build:s=>{for(const e of kt)s.piston(e.clone().multiplyScalar(.7),e.clone().multiplyScalar(.185),.085);s.crystal(new b,new b(0,1,0),.25,.15,.5),Vt.forEach((e,t)=>s.crystal(e.clone().multiplyScalar(.61),new b(N(t,1)-.5,1,N(t,2)-.5),.11,.048,.2))},stone:["#20445E","#7CC4E8","#F2FCFF"],other:["#20445E","#7CC4E8","#F2FCFF"],light:3,glow:["#0B4A78","#38AEEF","#E4F8FF","#38AEEF"],orbit:0},gold:{build:hs,stone:["#6B2F02","#F0A21C","#FFF3BE"],other:["#6B2F02","#F0A21C","#FFF3BE"],light:2,glow:["#8A3A02","#FF9A14","#FFF6CE","#FFC34A"],orbit:.05},platinum:{build:hs,stone:["#04423C","#2FC9A6","#DBFFF3"],other:["#04423C","#2FC9A6","#DBFFF3"],light:1,glow:["#04614F","#1FD8A6","#E9FFF8","#7CF5DA"],orbit:.06},diamond:{build:s=>{s.brilliant(new b(0,.07,0),.5,new oe(.16,0,.1),.22),kt.forEach((e,t)=>{const o=e.clone().multiply(new b(.54+N(t,1)*.08,.54+N(t,2)*.08,.54+N(t,3)*.08));s.brilliant(o,.145+N(t,4)*.035,new oe((N(t,5)-.5)*1.5,0,(N(t,6)-.5)*1.5),.3)}),Vt.forEach((e,t)=>s.brilliant(e.clone().multiplyScalar(.63),.06+N(t,7)*.035,new oe(N(t,8)*2,0,N(t,9)*2),.4))},stone:["#0B2A5C","#79BDEB","#FFFFFF"],other:["#0B2A5C","#79BDEB","#FFFFFF"],light:0,glow:["#07397F","#1C8FF0","#D6F4FF","#8FE4FF"],orbit:0},master:{build:s=>{kt.forEach((e,t)=>s.crystal(e.clone().multiplyScalar(.545),new b(N(t,1)-.5,1,N(t,2)-.5),.17,.085,.3,Vn)),Vt.forEach((e,t)=>s.crystal(e.clone().multiplyScalar(.6),new b(N(t,3)-.5,1,N(t,4)-.5),.12+N(t,5)*.05,.058,.25))},stone:["#2A0668","#8F3DFF","#F1E0FF"],other:["#3E1A02","#D98A18","#FFF0B8"],light:1,glow:["#2A0890","#7A2CFF","#F6EEFF","#C79BFF"],orbit:.14},titanium:{build:s=>{s.hoop(.8,.05,.055,new oe(1.25,0,.3),.35,Uo),s.hoop(.655,.046,.05,new oe(.55,0,-.95),-.55,Uo),s.hoop(.515,.042,.045,new oe(-.85,0,.7),.8,Uo),s.brilliant(new b(0,.03,0),.235,new oe(.12,0,.08),.5)},stone:["#1C2A4A","#9DB8E6","#FFFFFF"],other:["#1C2A4A","#9DB8E6","#FFFFFF"],light:0,glow:["#16264F","#5C86D8","#F2F6FF","#A9C4FF"],orbit:0},prism:{build:s=>{s.crystal(new b,new b(.1,1,.06),.52,.235,.28,Yo),kt.forEach((e,t)=>s.crystal(e.clone().multiply(new b(.44,.58,.44)),new b(N(t,1)-.5,1,N(t,2)-.5),.16,.07,.4,Yo)),Vt.forEach((e,t)=>s.crystal(e.clone().multiply(new b(.5,.64,.5)),new b(N(t,3)-.5,1,N(t,4)-.5),.09+N(t,5)*.04,.042,.5,Yo))},stone:["#5A5C80","#D6DCF4","#FFFFFF"],other:["#5A5C80","#D6DCF4","#FFFFFF"],light:4,glow:["#2A2A58","#9AA4E8","#FFFFFF","#FFFFFF"],orbit:.1},amber:{build:s=>{for(let e=0;e<34;e+=1){const t=e*2.39996,o=.47+N(e,1)*.2,a=new b(Math.cos(t)*o,(N(e,2)-.5)*.24,Math.sin(t)*o).applyEuler(new oe(.42,0,.24));s.pebble(a,.04+N(e,3)**2*.085,e+1,.35)}kt.forEach((e,t)=>s.pebble(e.clone().multiply(new b(.46,.62,.46)),.09+N(t,4)*.04,t+50,.25))},stone:["#5A1C00","#E8780C","#FFE39A"],other:["#5A1C00","#E8780C","#FFE39A"],light:2,glow:["#8A2E00","#FF7A0A","#FFF0C0","#FFA62E"],orbit:.16},neon:{build:s=>{for(const e of[-1,0,1])for(const t of[-1,0,1])for(const o of[-1,0,1])(e||t||o)&&s.block(new b(e,t,o).multiplyScalar(.375),.115,0)},stone:["#01161F","#04566B","#7DFBFF"],other:["#01161F","#04566B","#7DFBFF"],light:3,glow:["#003A4A","#00D8F0","#E6FFFF","#4DF2FF"],orbit:.22}},jn=`
  attribute vec3 aMiddle;
  attribute vec4 aLook;
  uniform float uTime;
  uniform float uOrbit;
  varying vec3 vNormalSeen;
  varying vec3 vEye;
  varying vec3 vWhere;
  varying vec2 vMatter;
  vec3 turned(vec3 v, float a) {
    float c = cos(a);
    float s = sin(a);
    return vec3(v.x * c + v.z * s, v.y, v.z * c - v.x * s);
  }
  void main() {
    float spin = uTime * aLook.y + aLook.x * step(0.001, abs(aLook.y));
    float round = uTime * uOrbit;
    vec3 middle = aMiddle;
    middle.y += sin(uTime * 0.9 + aLook.x * 3.0) * 0.018 * step(0.001, aLook.y);
    vec3 at = turned(turned(position, spin) + middle, round);
    vWhere = at;
    vMatter = aLook.zw;
    vNormalSeen = normalMatrix * turned(turned(normal, spin), round);
    vec4 seen = modelViewMatrix * vec4(at, 1.0);
    vEye = -seen.xyz;
    gl_Position = projectionMatrix * seen;
  }
`,Un=`
  uniform sampler2D uMap;
  uniform float uHeat;
  uniform float uOpen;
  uniform vec3 uStone[3];
  uniform vec3 uOther[3];
  uniform vec3 uGlow;
  uniform float uCut;
  varying vec3 vNormalSeen;
  varying vec3 vEye;
  varying vec3 vWhere;
  varying vec2 vMatter;
  /** Broken glass: triangles, each with its own light. */
  float piece(vec2 p) {
    vec2 q = vec2(p.x + p.y * 0.577, p.y * 1.155);
    vec2 id = floor(q);
    vec2 f = fract(q);
    return fract(sin(dot(id, vec2(127.1, 311.7)) + step(1.0, f.x + f.y) * 74.7) * 43758.5453);
  }
  void main() {
    vec3 n = normalize(vNormalSeen);
    vec3 eye = normalize(vEye);
    if (dot(n, eye) < 0.0) discard;
    vec3 back = reflect(-eye, n);
    float shine = pow(max(dot(n, normalize(eye + vec3(0.30, 0.85, 0.45))), 0.0), 30.0);
    float near = exp(-dot(vWhere, vWhere) * 1.9);
    float wake = 0.80 + uOpen * 0.25 + uHeat * 0.35;
    vec3 color;
    if (vMatter.x > 1.5 && vMatter.x < 3.5) {
      // Steel, lit by the light it holds.
      float sky = smoothstep(-0.55, 0.85, back.y * 0.8 + back.x * 0.35);
      color = mix(vec3(0.012, 0.015, 0.022), vec3(0.34, 0.39, 0.46), pow(sky, 3.0)) + vec3(0.80, 0.90, 1.0) * shine * 0.5;
      color *= 1.0 - 0.55 * smoothstep(0.010, 0.003, vMatter.y);
      if (vMatter.x > 2.5) {
        // Heat colors: straw, violet, then blue, and they slide as the hoop turns.
        float tone = 0.5 + 0.5 * sin(back.x * 1.8 + back.y * 2.3 + dot(vWhere, vec3(1.7, 1.1, 1.4)));
        vec3 heat = mix(vec3(1.0, 0.66, 0.30), vec3(0.50, 0.26, 0.80), smoothstep(0.05, 0.42, tone));
        heat = mix(heat, vec3(0.14, 0.42, 1.0), smoothstep(0.42, 0.80, tone));
        color = color * heat * 2.1 + heat * (0.035 + 0.10 * near);
      }
      color += uGlow * near * 0.45 * wake;
    } else {
      vec3 dark = vMatter.x > 0.5 ? uOther[0] : uStone[0];
      vec3 body = vMatter.x > 0.5 ? uOther[1] : uStone[1];
      vec3 light = vMatter.x > 0.5 ? uOther[2] : uStone[2];
      // Through a facet, the eye sees the facets of the other side: broken pieces, each with its own light.
      vec3 bent = refract(-eye, n, 0.55);
      float inner = piece(bent.xy * 3.1 + bent.z * 2.0 + n.xy * 2.3 + (vWhere.xy + vWhere.zy) * uCut);
      float deep = piece(bent.yx * 5.7 - n.yz * 3.1 + (vWhere.yx - vWhere.zx) * uCut * 1.9);
      float sky = smoothstep(-0.35, 0.95, back.y * 0.85 + back.x * 0.30);
      float fire = inner * 0.58 + deep * 0.34 + sky * 0.26;
      color = mix(dark, body, smoothstep(0.18, 0.62, fire));
      color = mix(color, light, smoothstep(0.66, 1.02, fire));
      if (vMatter.x > 3.5) {
        vec3 band = 0.5 + 0.5 * cos(6.2831853 * (fire * 0.9 + back.x * 0.35 + vWhere.y * 0.7 + vec3(0.0, 0.33, 0.67)));
        color *= mix(vec3(1.0), band * 1.45 + 0.12, 0.62);
      }
      color *= 0.62 + 0.30 * wake;
      color += body * pow(1.0 - dot(n, eye), 2.5) * 0.35;
      color = mix(color, light, smoothstep(0.0065, 0.0018, vMatter.y) * 0.62);
      color += light * shine * 0.85 + uGlow * near * 0.10 * wake;
    }
    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,Mo=.8,Yn=`
  varying vec2 vAt;
  void main() {
    vAt = position.xy;
    float size = length(modelMatrix[0].xyz);
    vec4 middle = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    gl_Position = projectionMatrix * (middle + vec4(position.xy * size, 0.0, 0.0));
  }
`,Xn=`
  uniform sampler2D uMap;
  uniform float uTime;
  uniform float uHeat;
  uniform float uOpen;
  uniform float uLight;
  uniform vec3 uFar;
  uniform vec3 uMid;
  uniform vec3 uHot;
  uniform vec3 uFlame;
  varying vec2 vAt;
  vec2 spun(vec2 p, float a) { return vec2(p.x * cos(a) - p.y * sin(a), p.x * sin(a) + p.y * cos(a)); }
  float cloud(vec2 p) { return texture2D(uMap, p).g; }
  void main() {
    float r = length(vAt) / ${Mo.toFixed(2)};
    if (r > 1.0) discard;
    vec2 p = vAt / ${Mo.toFixed(2)};
    float wake = 0.70 + uOpen * 0.35 + uHeat * 0.45;
    float t = uTime;
    vec3 color = uFar * exp(-r * r * 4.0) * 0.85;
    if (uLight < 0.5) {
      // A cold glow, and rays that turn slowly behind the great stone.
      vec2 q = spun(p, t * 0.05);
      float a = atan(q.y, q.x);
      float rays = pow(0.5 + 0.5 * cos(a * 7.0 + sin(a * 3.0 + t * 0.2) * 1.2), 5.0);
      color += uMid * exp(-r * 3.0) * 0.80 + uFlame * rays * exp(-r * 2.4) * 0.34;
      // Dust of diamond.
      vec2 grid = p * 9.0;
      vec2 id = floor(grid);
      vec2 seed = fract(sin(vec2(dot(id, vec2(12.9, 78.2)), dot(id, vec2(39.3, 11.1)))) * 43758.5);
      vec2 s = fract(grid) - 0.25 - seed * 0.5;
      float star = 0.0030 / (abs(s.x * s.y) + 0.0035) * exp(-dot(s, s) * 42.0);
      color += uHot * star * step(0.62, seed.x) * pow(0.5 + 0.5 * sin(t * (1.0 + seed.y * 2.0) + seed.x * 40.0), 4.0) * 0.55;
    } else if (uLight < 1.5) {
      // A whirl: the closer to the middle, the faster it has turned.
      vec2 q = spun(p, 3.4 * exp(-r * 2.1) + t * 0.32);
      vec2 q2 = spun(p, 4.6 * exp(-r * 2.5) + t * 0.46 + 1.0);
      float a = atan(p.y, p.x);
      float arms = 0.5 + 0.5 * cos(2.0 * (a - t * 0.75) + 7.5 * log(r + 0.10));
      float veil = smoothstep(0.30, 0.86, cloud(q * 0.62 + 0.2) * 0.75 + arms * 0.36);
      float flame = smoothstep(0.58, 0.92, cloud(q2 * 0.78 + 0.57) * 0.80 + (1.0 - arms) * 0.30);
      float fall = smoothstep(1.0, 0.25, r);
      color += uMid * veil * fall * (0.55 + 0.55 * exp(-r * 3.0)) * 1.05;
      color += uFlame * flame * fall * smoothstep(0.05, 0.28, r) * 0.85;
      color += uHot * (exp(-r * r * 58.0) * 1.3 + exp(-r * 7.0) * 0.45 + veil * arms * exp(-r * 4.2) * 0.55);
    } else if (uLight < 2.5) {
      // A small sun in a sphere of glass.
      float ball = r / 0.44;
      vec2 q = p * (1.0 + 0.5 * ball * ball);
      float boil = cloud(q * 0.75 + vec2(t * 0.020, -t * 0.014)) * 0.6 + cloud(q * 1.7 - vec2(t * 0.030, t * 0.022)) * 0.4;
      float inside = smoothstep(1.0, 0.96, ball);
      float limb = smoothstep(0.045, 0.0, abs(ball - 0.97));
      color += inside * mix(uFar * 1.3, uMid, smoothstep(0.30, 0.65, boil)) * 0.85;
      color += inside * uHot * (exp(-r * r * 52.0) * 1.25 + smoothstep(0.60, 0.85, boil) * 0.30);
      color += uHot * limb * 0.55 + uFlame * exp(-abs(ball - 1.0) * 5.5) * 0.45;
      float tongues = smoothstep(0.55, 0.90, cloud(spun(p, t * 0.05) * 0.95 / (r + 0.35) + vec2(0.0, -t * 0.03)));
      color += uFlame * tongues * exp(-max(ball - 0.9, 0.0) * 2.4) * smoothstep(0.85, 1.05, ball) * 0.60;
    } else if (uLight > 3.5) {
      // White light goes in, a rainbow comes out: soft blades of color that turn.
      vec2 q = spun(p, t * 0.07);
      float a = atan(q.y, q.x) / 6.2831853;
      float blade = pow(0.5 + 0.5 * cos(a * 6.2831853 * 6.0 + sin(a * 12.566 + t * 0.3) * 0.9), 2.2);
      vec3 hue = 0.5 + 0.5 * cos(6.2831853 * (a * 2.0 + r * 0.55 - t * 0.03 + vec3(0.0, 0.33, 0.67)));
      color += hue * blade * exp(-r * 1.9) * 0.62;
      color += hue.brg * smoothstep(0.050, 0.0, abs(r - 0.66)) * 0.26;
      color += uHot * (exp(-r * r * 42.0) * 0.95 + exp(-r * 6.0) * 0.22);
    } else {
      // A reactor: rings with gaps, each at its own speed.
      for (int i = 0; i < 3; i++) {
        float n = float(i);
        float at = 0.36 + n * 0.17;
        vec2 q = spun(p, t * (0.35 - n * 0.27));
        float a = atan(q.y, q.x) / 6.2831853;
        float gap = smoothstep(0.03, 0.06, abs(fract(a * (3.0 + n * 2.0)) - 0.5));
        color += uMid * smoothstep(0.018, 0.006, abs(r - at)) * gap * 0.85 + uMid * exp(-abs(r - at) * 34.0) * 0.16;
      }
      color += uMid * exp(-r * 4.2) * 0.75 + uHot * exp(-r * r * 40.0) * 0.90;
    }
    color *= wake * smoothstep(1.0, 0.80, r);
    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,Xo=s=>s.map(e=>new D(e));function $n(s,e){const t=qn[s],o=new Nn;t.build(o);const[a,i,r,n]=Xo(t.glow),c={uMap:{value:lt()},uTime:e.time,uHeat:e.heat,uOpen:e.open},h=new k(o.geometry(),new he({uniforms:{...c,uStone:{value:Xo(t.stone)},uOther:{value:Xo(t.other)},uGlow:{value:i},uOrbit:{value:t.orbit},uCut:{value:s==="diamond"?6.5:4}},vertexShader:jn,fragmentShader:Un})),u=new k(new pe(Mo*2,Mo*2),new he({transparent:!0,depthWrite:!1,blending:X,uniforms:{...c,uLight:{value:t.light},uFar:{value:a},uMid:{value:i},uHot:{value:r},uFlame:{value:n}},vertexShader:Yn,fragmentShader:Xn}));return u.renderOrder=1,h.add(u),h}const vo=.82,Zn=`
  varying vec3 vAt;
  varying vec3 vFrom;
  varying vec3 vFace;
  void main() {
    vAt = position;
    vFace = normal;
    vFrom = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,ti=`
  uniform sampler2D uMap;
  uniform float uTime;
  uniform float uHeat;
  uniform float uOpen;
  varying vec3 vAt;
  varying vec3 vFrom;
  varying vec3 vFace;
`,ba=`
  gl_FragColor = vec4(color, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`,Kn=`
  ${ti}
  void main() {
    vec3 face = normalize(vFace);
    vec3 side = abs(face);
    vec3 look = normalize(vAt - vFrom);
    // The plane of the face, and how the eye slides on it for each step down.
    vec2 p = side.z > 0.6 ? vAt.xy : side.x > 0.6 ? vAt.zy : vAt.xz;
    vec2 slide = (side.z > 0.6 ? look.xy : side.x > 0.6 ? look.zy : look.xz) / max(-dot(look, face), 0.30);
    float t = uTime * (0.014 + uHeat * 0.006);
    vec2 drift = vec2(t, -t * 0.7) + side.xy * 0.37;
    vec2 stir = vec2(texture2D(uMap, p * 0.30 + drift).g, texture2D(uMap, p * 0.30 + 0.43 - drift).g) - 0.5;
    vec2 at = p * 0.40 + stir * 0.085 + drift * 0.5;
    float wake = clamp(0.45 + uOpen * 0.40 + uHeat * 0.35, 0.0, 1.15);
    float gulf = 0.105 + stir.x * 0.20 + wake * 0.035;
    // Rafts of crust float over the bath: walk down until the eye meets one, or the fire.
    float depth = 1.0;
    float crust = 0.0;
    float before = 0.0;
    float gapBefore = 1.0;
    for (int i = 0; i < 8; i++) {
      float d = float(i) / 7.0;
      vec4 raft = texture2D(uMap, at + slide * d * 0.075);
      float high = smoothstep(gulf, gulf + 0.085, raft.r) * (0.70 + raft.a * 0.30);
      float gap = 1.0 - high - d;
      if (gap <= 0.0) {
        // Between the two last steps: without it, the flanks show stairs.
        depth = mix(before, d, gapBefore / max(gapBefore - gap, 1e-4));
        crust = 1.0 - depth;
        break;
      }
      before = d;
      gapBefore = gap;
    }
    vec2 low = at + slide * depth * 0.075;
    vec4 seen = texture2D(uMap, low);
    float grain = texture2D(uMap, low * 4.3).g;
    float boil = texture2D(uMap, low * 1.5 + vec2(-t * 2.2, t * 1.7)).g * 0.6 + texture2D(uMap, low * 3.4 + vec2(t * 2.9, -t * 2.1)).g * 0.4;
    float shore = 1.0 - smoothstep(gulf - 0.08, gulf + 0.10, seen.r);
    float bath = clamp(shore * 0.88 + boil * 0.95 - 0.60, 0.0, 1.2) * (0.35 + wake * 0.65);
    vec3 fire = mix(vec3(0.62, 0.030, 0.002), vec3(1.0, 0.150, 0.004), smoothstep(0.10, 0.45, bath));
    fire = mix(fire, vec3(1.0, 0.320, 0.010), smoothstep(0.42, 0.80, bath));
    fire = mix(fire, vec3(1.0, 0.800, 0.260), smoothstep(0.86, 1.20, bath));
    // Broken rock: flat sides, each with its own light, and thin cracks between them.
    vec4 side2 = texture2D(uMap, low * 2.3 + 0.37);
    vec2 tilt = vec2(fract(side2.a * 17.3), fract(side2.a * 31.7)) - 0.5;
    float lit = clamp(0.42 + dot(tilt, vec2(-0.55, 1.05)) + dot(look.xy, tilt) * 0.5, 0.0, 1.0);
    vec3 rock = mix(vec3(0.016, 0.006, 0.006), vec3(0.120, 0.060, 0.052), lit * lit) * (0.75 + grain * 0.5);
    rock = mix(rock, vec3(0.85, 0.070, 0.004) * wake, smoothstep(0.022, 0.004, side2.r) * smoothstep(0.55, 0.80, boil) * 0.8);
    // The flank of a raft takes the light of the bath below.
    rock += vec3(1.0, 0.105, 0.005) * (1.0 - smoothstep(0.0, 0.62, crust)) * wake * 0.85;
    rock += vec3(0.55, 0.05, 0.003) * smoothstep(0.45, 0.9, texture2D(uMap, low * 2.1).g) * wake * 0.14;
    vec3 color = mix(fire, rock, smoothstep(0.03, 0.26, crust));
    color *= mix(0.55, 1.0, smoothstep(0.82, 0.60, max(abs(p.x), abs(p.y)))) * (0.82 + uHeat * 0.12);
    ${ba}
  }
`,Qn=`
  ${ti}
  /** Two sheets of cloud that bend one another, and a finer one that frays them into wisps. */
  float smoke(vec3 q, float t) {
    float a = texture2D(uMap, q.xy * 0.42 + vec2(q.z * 0.33, q.z * 0.29 - t)).g;
    vec2 bent = vec2(q.x + q.z * 0.6, q.y - q.z * 0.35) + vec2(a - 0.5, 0.5 - a) * 0.75;
    float b = texture2D(uMap, bent * 0.62 + vec2(0.37, -t * 1.9)).g;
    float c = texture2D(uMap, bent * 1.55 + vec2(a * 0.35, -t * 3.1)).g;
    return a * 0.30 + b * 0.52 + c * 0.32;
  }
  void main() {
    vec3 look = normalize(vAt - vFrom);
    // Where the eye leaves the room again.
    vec3 far = (sign(look) * ${vo.toFixed(2)} - vAt) / (abs(look) + 1e-4) * sign(look);
    float through = min(min(abs(far.x), abs(far.y)), abs(far.z));
    float t = uTime * 0.030;
    float jitter = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
    float stride = through / 8.0;
    float veil = 0.0;
    vec3 color = vec3(0.0);
    float wake = 0.62 + uOpen * 0.45 + uHeat * 0.55;
    for (int i = 0; i < 8; i++) {
      vec3 q = vAt + look * stride * (float(i) + jitter * 0.8);
      float r = length(q);
      float dense = smoothstep(0.60, 0.80, smoke(q, t) + (0.60 - r) * 0.16);
      float lit = exp(-r * r * 4.2);
      vec3 tone = mix(vec3(0.040, 0.007, 0.130), vec3(0.42, 0.130, 1.0), lit + dense * 0.35);
      tone = mix(tone, vec3(0.86, 0.66, 1.0), smoothstep(0.55, 1.0, lit) * dense * 0.75);
      float layer = dense * min(1.0, stride * 3.4);
      color += tone * layer * (1.0 - veil) * wake;
      veil += layer * (1.0 - veil) * 0.72;
    }
    color += vec3(0.010, 0.004, 0.026) * (1.0 - veil);
    ${ba}
  }
`;function Jn(){let s=20011;const e=()=>(s=s*16807%2147483647,s/2147483647),t=[],o=[],a=[],i=.46,r=[new oe(0,0,0),new oe(0,Math.PI,0),new oe(0,Math.PI/2,0),new oe(0,-Math.PI/2,0),new oe(-Math.PI/2,0,0),new oe(Math.PI/2,0,0)],n=(h,u,m,p,v)=>{const f=h.reduce((M,x)=>M.add(x),new b).divideScalar(h.length),g=h[1].clone().sub(h[0]).cross(h[2].clone().sub(h[0])).normalize();g.dot(f.clone().sub(m))<0&&g.negate();const F=g.clone().applyEuler(v),y=u.reduce((M,x)=>M+x,0)/u.length;h.forEach((M,x)=>{const C=(x+1)%h.length,P=h[C],A=P.clone().sub(M),V=A.clone().cross(f.clone().sub(M)).length()/Math.max(A.length(),1e-6);for(const q of[M,P,f])t.push(...q.clone().applyEuler(v).toArray());for(let q=0;q<3;q+=1)o.push(...F.toArray());a.push(u[x],0,p,u[C],0,p,y,V,p)})};for(const h of r){const u=i;n([[-u,-u],[u,-u],[u,u],[-u,u]].map(([m,p])=>new b(m,p,u)),[-1,-1,-1,-1],new b,0,h);for(let m=0;m<20;m+=1){const p=Math.sqrt((m+.35)/20),v=m*2.39996+e()*.5,f=new b(Math.cos(v)*p*.5,Math.sin(v)*p*.5,i-.1),g=new b(Math.cos(v)*p*.74,Math.sin(v)*p*.74,1).normalize(),F=(.83-f.z)/g.z*(.56+e()*.42),y=.055+e()*.05,M=new b(0,1,0).cross(g).normalize(),x=g.clone().cross(M),C=e()*6,P=e(),A=($,J)=>[0,1,2,3,4].map(se=>f.clone().addScaledVector(g,$).addScaledVector(M,Math.cos(C+se*1.2566)*J).addScaledVector(x,Math.sin(C+se*1.2566)*J)),V=A(0,y*.8),q=A(F*.68,y),j=f.clone().addScaledVector(g,F),ae=f.clone().addScaledVector(g,F*.5);for(let $=0;$<5;$+=1){const J=($+1)%5;n([V[$],V[J],q[J],q[$]],[0,0,.68,.68],ae,P,h),n([q[$],q[J],j],[.68,.68,1],ae,P,h)}}}const c=new ue;return c.setAttribute("position",new z(t,3)),c.setAttribute("normal",new z(o,3)),c.setAttribute("aLook",new z(a,3)),c}const e0=`
  attribute vec3 aLook;
  varying vec3 vLook;
  varying vec3 vNormalSeen;
  varying vec3 vEye;
  varying vec3 vAt;
  void main() {
    vLook = aLook;
    vAt = position;
    vNormalSeen = normalMatrix * normal;
    vec4 seen = modelViewMatrix * vec4(position, 1.0);
    vEye = -seen.xyz;
    gl_Position = projectionMatrix * seen;
  }
`,t0=`
  uniform sampler2D uMap;
  uniform float uTime;
  uniform float uHeat;
  uniform float uOpen;
  varying vec3 vLook;
  varying vec3 vNormalSeen;
  varying vec3 vEye;
  varying vec3 vAt;
  void main() {
    vec3 n = normalize(vNormalSeen);
    vec3 eye = normalize(vEye);
    if (dot(n, eye) < 0.0) { n = -n; }
    float wake = 0.72 + uOpen * 0.30 + uHeat * 0.45;
    float up = clamp(vLook.x, 0.0, 1.0);
    float beat = 0.88 + 0.12 * sin(uTime * 1.5 + vLook.z * 20.0);
    float vein = texture2D(uMap, vAt.xy * 0.7 + vAt.z * 0.9 + vLook.z).g;
    float facet = max(dot(n, normalize(vec3(-0.45, 0.80, 0.42))), 0.0);
    float shine = pow(max(dot(n, normalize(eye + vec3(0.35, 0.85, 0.40))), 0.0), 26.0);
    float thin = pow(1.0 - dot(n, eye), 2.0);
    // The light comes from below: bright at the foot, clear in the middle, white at the tip.
    vec3 color = mix(vec3(0.10, 0.62, 0.95), vec3(0.018, 0.150, 0.290), smoothstep(0.0, 0.62, up)) * (0.55 + vein * 0.6) * beat * wake;
    color += vec3(0.11, 0.33, 0.42) * facet + vec3(0.10, 0.34, 0.45) * thin;
    color = mix(color, vec3(0.62, 0.88, 0.98), smoothstep(0.62, 1.0, up) * (0.30 + facet * 0.55));
    color = mix(color, vec3(0.74, 0.95, 1.0), smoothstep(0.0075, 0.0020, vLook.y) * 0.55);
    color += vec3(0.75, 0.92, 1.0) * shine * 0.70;
    if (vLook.x < 0.0) color = vec3(0.10, 0.55, 0.85) * wake * (0.35 + vein * 0.7);
    ${ba}
  }
`;function o0(s,e){if(s==="jungle")return In(e);if(!oa(s))return $n(s,e);if(s==="chrono")return new k(kn(),Cn(e));if(s==="galaxy")return Wn(e);const t=s==="ice",o=new he({uniforms:{uMap:{value:lt()},uTime:e.time,uHeat:e.heat,uOpen:e.open},vertexShader:t?e0:Zn,fragmentShader:t?t0:s==="magma"?Kn:Qn});return new k(t?Jn():new Te(vo*2,vo*2,vo*2),o)}const a0={tube:{fill:"spark",arcs:1,metal:["#52381D","#CCA25C"]},crystal:{fill:"crystal",arcs:0,metal:["#1C2536","#8FA6C8"]},ember:{fill:"ember",arcs:0,metal:["#2B1F1D","#8D7468"]},bolt:{fill:"bolt",arcs:1.7,metal:["#26232B","#8E8899"]},"spark-steel":{fill:"spark",arcs:1,metal:["#232A36","#A9B4C4"]},"spark-gold":{fill:"spark",arcs:1,metal:["#6B4208","#F2C45A"]},"ember-steel":{fill:"ember",arcs:0,metal:["#33373D","#B9C1CB"]},"ember-jade":{fill:"ember",arcs:0,metal:["#25453F","#A5CCC2"]},ruby:{fill:"crystal",arcs:0,metal:["#3A4250","#C6D2E0"]},"bolt-gold":{fill:"bolt",arcs:1.7,metal:["#4A2E0C","#D9A44A"]}},s0=["spark","crystal","ember","bolt"],i0=.26,r0=.14,n0=`
      // The field: a low dome over the edge, made of cells.
      float side = (x - 0.5) * 2.0;
      float up = max(d, 0.0) / 0.185;
      float dome = length(vec2(side * 0.98, up));
      float inside = smoothstep(1.0, 0.965, dome) * step(0.0, d);
      vec2 p = vec2((x - 0.5) * 0.64, d) / 0.062;
      vec2 cell = vec2(1.0, 1.7320508);
      vec2 a = mod(p, cell) - cell * 0.5;
      vec2 b = mod(p - cell * 0.5, cell) - cell * 0.5;
      vec2 h = abs(dot(a, a) < dot(b, b) ? a : b);
      float seam = smoothstep(0.075, 0.025, 0.5 - max(h.x, dot(h, vec2(0.5, 0.8660254))));
      float far = length(vec2((x - 0.5) * 0.64, d));
      float front = uAge * 0.46;
      float wave = exp(-abs(far - front) * 34.0) * (1.0 - uAge);
      float lit = smoothstep(front + 0.02, front - 0.10, far);
      float live = uAge < 0.0 ? 0.0 : smoothstep(1.0, 0.45, uAge);
      float rim = smoothstep(0.90, 0.985, dome) * inside;
      float field = inside * live * (0.16 + seam * (0.22 + 0.50 * lit * (1.0 - uAge)) + rim * 0.60 + wave * 1.1);`,l0=`
      float gap = abs(d);
      ${n0}
      float tight = exp(-gap * 19.0) * (0.46 + 0.05 * sin(uTime * 2.6)) * smoothstep(0.02, 0.26, min(x, 1.0 - x));
      float arcs = 0.0;
      for (int i = 0; i < 2; i++) {
        float n = float(i);
        float beat = t * (0.95 + n * 0.23) + n * 0.47 + vSeed * 3.0;
        float now = floor(beat);
        float age = fract(beat);
        float s = now * 7.13 + n * 31.7 + vSeed * 17.0;
        float side = hash(vec2(s, 6.0)) > 0.5 ? 1.0 : -1.0;
        float from = 0.18 + hash(vec2(s, 8.0)) * 0.34;
        float along = (x - from) / 0.30;
        float swell = sqrt(max(0.0, 1.0 - pow(along * 2.0 - 1.0, 2.0)));
        float at = side * (0.024 + swell * uArcs * (0.022 + (jag(x * 17.0 + s) - 0.5) * 0.050));
        arcs += smoothstep(0.0062, 0.0018, abs(d - at)) * step(0.0, along) * step(along, 1.0) * smoothstep(0.0, 0.08, age) * smoothstep(0.75, 0.35, age) * step(0.01, uArcs);
      }
      cover = clamp(tight + arcs * 0.9 + field + live * exp(-gap * 15.0) * 0.45, 0.0, 1.0);
      heat = clamp(tight * 0.55 + arcs * 0.80 + field * 0.95, 0.0, 1.0);`;class c0{constructor(){d(this,"position",[]);d(this,"normal",[]);d(this,"uv",[]);d(this,"part",[]);d(this,"rim",[])}add(e,t,o,a,i){const r=t.reduce((h,u)=>h.add(u),new b).divideScalar(t.length),n=[0,1].map(h=>o.reduce((u,m)=>u+m[h],0)/o.length),c=new b().crossVectors(t[1].clone().sub(t[0]),t[2].clone().sub(t[0])).normalize();c.dot(a)<0&&c.negate(),t.forEach((h,u)=>{const m=(u+1)%t.length,p=t[m],v=p.clone().sub(h),f=v.clone().cross(r.clone().sub(h)).length()/Math.max(v.length(),1e-6);this.position.push(...h.toArray(),...p.toArray(),...r.toArray()),this.uv.push(...o[u],...o[m],n[0],n[1]),this.rim.push(0,0,f);for(let g=0;g<3;g+=1){const F=i&&(g===0?i[u]:g===1?i[m]:i.reduce((y,M)=>y.add(M),new b).normalize());this.normal.push(...(F??c).toArray()),this.part.push(e)}})}build(){const e=new ue;return e.setAttribute("position",new z(this.position,3)),e.setAttribute("normal",new z(this.normal,3)),e.setAttribute("uv",new z(this.uv,2)),e.setAttribute("aPart",new z(this.part,1)),e.setAttribute("aRim",new z(this.rim,1)),e}}const h0=0,$o=1,Zo=2;function u0(s,e){const t=new c0,o=new b(0,0,1),a=8;for(let i=0;i<a;i+=1){const[r,n]=[i/a,(i+1)/a],c=[r,n,n,r].map((h,u)=>new b(u<2?0:1,h,0));t.add(h0,c,[[r,0],[n,0],[n,1],[r,1]],o)}return m0(t,e,s),t.build()}const oi=.03;function m0(s,{cell:e,notch:t,span:o},a){const i=o/2,r=(y,M,x,C,P,A)=>{const V=j=>new b(Math.cos(j/A*Math.PI*2),0,Math.sin(j/A*Math.PI*2)),q=(j,ae,$)=>V(j).multiplyScalar($).setY(ae);for(let j=0;j<A;j+=1){const[ae,$]=[V(j),V(j+1)],J=se=>se/o+.5;if(Math.abs(x-M)>1e-6)s.add(y,[q(j,M,C),q(j+1,M,C),q(j+1,x,P),q(j,x,P)],[[J(M),0],[J(M),0],[J(x),0],[J(x),0]],ae.clone().add($),a?void 0:[ae,$,$,ae]);else{const se=Math.sign(M)*Math.sign(C-P);s.add(y,[q(j,M,C),q(j+1,M,C),q(j+1,x,P),q(j,x,P)],[[0,0],[0,0],[0,0],[0,0]],new b(0,se,0))}}},n=(y,M,x,C)=>{const P=Array.from({length:C},(A,V)=>new b(Math.cos(V/C*Math.PI*2)*M,y,Math.sin(V/C*Math.PI*2)*M));s.add(Zo,P,P.map(()=>[0,0]),new b(0,x,0))},c=(y,M)=>{const x=(P,A,V)=>new b(P?M.x:y.x,A?M.y:y.y,V?M.z:y.z),C=[[[x(1,0,0),x(1,1,0),x(1,1,1),x(1,0,1)],new b(1,0,0)],[[x(0,0,0),x(0,1,0),x(0,1,1),x(0,0,1)],new b(-1,0,0)],[[x(0,1,0),x(1,1,0),x(1,1,1),x(0,1,1)],new b(0,1,0)],[[x(0,0,0),x(1,0,0),x(1,0,1),x(0,0,1)],new b(0,-1,0)],[[x(0,0,1),x(1,0,1),x(1,1,1),x(0,1,1)],new b(0,0,1)],[[x(0,0,0),x(1,0,0),x(1,1,0),x(0,1,0)],new b(0,0,-1)]];for(const[P,A]of C)s.add(Zo,P,P.map(()=>[1,1]),A)},h=e*.058,u=e*.092,m=e*.085,p=a?6:14;r($o,-i+m*.5,i-m*.5,h,h,p);const v=e*.045,f=e*.075,g=oi*e,F=t+e*.1;for(const y of[-1,1]){const M=i*y,x=[[m,u*.92],[m*.62,u],[m*.62,u*.8],[m*.44,u*.8],[m*.44,u],[0,u*.92],[0,u*.5],[-m*.35,u*.42]];n(M-y*x[0][0],x[0][1],-y,p),a&&x.splice(6);for(let V=0;V+1<x.length;V+=1)r(Zo,M-y*x[V][0],M-y*x[V+1][0],x[V][1],x[V+1][1],p);n(M,u*.92,y,p),a?(r($o,M,M+y*v,h*.9,h*.9,p),r($o,M+y*v,M+y*(v+f),h*.9,h*.02,p)):n(M-y*x[7][0],x[7][1],y,p);const[C,P]=[M-y*m*.92,M-y*m*.08].sort((V,q)=>V-q),A=e*.03;c(new b(-g-F,C,-g-A*.4),new b(0,P,-g+A)),c(new b(-g-A*.4,C,-g-F),new b(-g+A,P,0))}}const d0=s=>oi*s;function p0(s,e,t,o,a){const{fill:i,arcs:r,metal:n}=a0[s],c={uColor:{value:t},uDeep:{value:o},uTime:a,uOpacity:{value:1},uHit:{value:0},uAge:{value:-1},uSpan:{value:e.span},uFill:{value:s0.indexOf(i)},uArcs:{value:r},uMetalDark:{value:new D(n[0])},uMetalLight:{value:new D(n[1])},uReach:{value:new nt(r0,i0)}},h=new he({transparent:!0,depthWrite:!1,side:He,blending:Fi,blendSrc:Mi,blendDst:bi,toneMapped:!1,uniforms:c,vertexShader:`
      uniform float uSpan;
      uniform vec2 uReach;
      attribute float aPart;
      attribute float aRim;
      varying float vAlong;
      varying float vD;
      varying float vSeed;
      varying float vPart;
      varying float vRim;
      varying vec2 vPlace;
      varying vec3 vFacing;
      varying vec3 vEye;
      varying vec3 vAxis;
      void main() {
        vPart = aPart;
        vRim = aRim;
        vPlace = uv;
        vFacing = normalMatrix * normal;
        vAxis = normalize((modelViewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
        vAlong = uv.x;
        vD = mix(-uReach.x, uReach.y, uv.y);
        vSeed = fract(dot(modelMatrix[1].xyz, vec3(3.7, 6.1, 2.3)));
        vec4 at = modelViewMatrix * vec4(0.0, (uv.x - 0.5) * uSpan, 0.0, 1.0);
        vec3 axis = normalize((modelViewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
        vec3 away = normalize((modelViewMatrix * vec4(0.75, 0.0, 0.66, 0.0)).xyz);
        vec3 eye = normalize(-at.xyz);
        vec3 wide = cross(axis, eye);
        float size = length(wide);
        wide = size > 0.001 ? wide / size : away;
        wide *= dot(wide, away) < 0.0 ? -1.0 : 1.0;
        // Lifted towards the eye so that the plates never cut it. Not between two hidden faces: it would
        // shine through the joints.
        vec3 face = normalize((modelViewMatrix * vec4(0.0, 0.0, 1.0, 0.0)).xyz);
        vec3 next = normalize((modelViewMatrix * vec4(1.0, 0.0, 0.0, 0.0)).xyz);
        at.xyz += wide * vD + eye * 0.22 * smoothstep(-0.12, 0.04, max(dot(face, eye), dot(next, eye)));
        if (aPart > 0.5) at = modelViewMatrix * vec4(position, 1.0);
        vEye = -at.xyz;
        gl_Position = projectionMatrix * at;
        if (aPart > 0.5) {
          // It stays where it is, but passes in front of the bar that runs along the edge of the cube.
          float seen = smoothstep(-0.02, 0.10, max(dot(face, eye), dot(next, eye)));
          vec4 closer = projectionMatrix * vec4(at.xyz + normalize(-at.xyz) * 0.072 * seen, 1.0);
          gl_Position.z = closer.z / closer.w * gl_Position.w;
        }
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform vec3 uDeep;
      uniform float uTime;
      uniform float uOpacity;
      uniform float uHit;
      uniform float uAge;
      uniform vec2 uReach;
      uniform float uFill;
      uniform float uArcs;
      uniform vec3 uMetalDark;
      uniform vec3 uMetalLight;
      varying float vAlong;
      varying float vD;
      varying float vSeed;
      varying float vPart;
      varying float vRim;
      varying vec2 vPlace;
      varying vec3 vFacing;
      varying vec3 vEye;
      varying vec3 vAxis;
      float hash(vec2 p) {
        vec3 q = fract(vec3(p.xyx) * 0.1031);
        q += dot(q, q.yzx + 33.33);
        return fract((q.x + q.y) * q.z);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
      }
      float fbm(vec2 p) { return noise(p) * 0.55 + noise(p * 2.1 + 3.1) * 0.29 + noise(p * 4.3 + 7.7) * 0.16; }
      float jag(float k) { return mix(hash(vec2(floor(k), 4.0)), hash(vec2(floor(k) + 1.0, 4.0)), fract(k)); }
      /** Cut crystal: a bright outline on each facet, light inside, deeper at the tip. */
      vec4 crystal() {
        vec3 n = normalize(vFacing);
        vec3 eye = normalize(vEye);
        float turned = dot(n, eye);
        if (turned < 0.0) discard;
        float tip = smoothstep(0.42, 0.62, abs(vPlace.x - 0.5));
        float shine = pow(max(dot(n, normalize(eye + vec3(0.35, 0.80, 0.45))), 0.0), 18.0);
        float facet = 0.06 + 0.44 * max(dot(n, normalize(vec3(-0.35, 0.85, 0.40))), 0.0);
        float vein = smoothstep(0.50, 0.72, fbm(vec2(vPlace.x * 9.0, vFacing.y * 2.0) + vSeed * 21.0 + vFacing.xy * 1.7));
        float lit = facet + vein * 0.34 * (1.0 - tip * 0.6) + (1.0 - turned) * 0.20 + uHit * 0.45;
        vec3 deep = mix(uDeep, uDeep * vec3(0.85, 0.42, 0.95) + vec3(0.10, 0.0, 0.03), tip * 0.75);
        vec3 light = mix(deep * 0.50, uColor, clamp(lit, 0.0, 1.0));
        float outline = smoothstep(0.0056, 0.0018, vRim);
        light = mix(light, mix(uColor, vec3(1.0), 0.50), outline * 0.85);
        light += vec3(shine * 0.55);
        return vec4(light, 0.93);
      }
      /** A bolt that writhes in a glass tube. */
      vec4 tube() {
        vec3 n = normalize(vFacing);
        vec3 eye = normalize(vEye);
        if (dot(n, eye) < 0.0) discard;
        float across = dot(n, normalize(cross(vAxis, eye)));
        float x = vPlace.x;
        float t = uTime * 7.0 + vSeed * 9.0;
        float bend = (jag(x * 7.0 + floor(t) * 3.7) - 0.5) * 0.95 + (jag(x * 19.0 - floor(t * 1.3) * 5.1) - 0.5) * 0.35;
        float gap = abs(across - bend);
        float bolt = smoothstep(0.20, 0.06, gap) + exp(-gap * 3.4) * (uFill > 2.5 ? 0.80 : 0.52);
        if (uFill > 1.5 && uFill < 2.5) {
          // Embers: a crust that cracks and flows around the tube.
          vec2 q = vec2(x * 6.5 + uTime * 0.10, asin(clamp(across, -1.0, 1.0)) * 1.3 + vSeed * 7.0);
          float crack = abs(fbm(q * 1.5 + uTime * 0.12) - 0.5) * 2.0;
          float ember = fbm(q * 0.9 - uTime * 0.16);
          float heat = clamp(0.10 + smoothstep(0.34, 0.02, crack) * 0.75 + ember * 0.50 + uHit * 0.4, 0.0, 1.0) * (1.0 - 0.30 * smoothstep(0.55, 1.0, abs(across)));
          vec3 lava = mix(uDeep * vec3(0.50, 0.28, 0.20), uDeep, smoothstep(0.10, 0.45, heat));
          lava = mix(lava, uColor, smoothstep(0.40, 0.72, heat));
          return vec4(mix(lava, mix(uColor, vec3(1.0, 0.95, 0.62), 0.80), smoothstep(0.74, 1.0, heat)), 1.0);
        }
        float rim = smoothstep(0.62, 0.97, abs(across));
        float gleam = smoothstep(0.10, 0.03, abs(across - 0.52)) * 0.30;
        float heat = clamp(0.16 + bolt * 0.86 + rim * 0.34 + gleam + uHit * 0.4, 0.0, 1.0);
        vec3 light = mix(uDeep * 0.42, uColor, smoothstep(0.08, 0.62, heat));
        return vec4(mix(light, mix(uColor, vec3(1.0), 0.88), smoothstep(0.62, 0.98, heat)), 0.94);
      }
      vec4 collar() {
        vec3 n = normalize(vFacing);
        vec3 eye = normalize(vEye);
        if (dot(n, eye) < 0.0) discard;
        vec3 back = reflect(-eye, n);
        float sky = smoothstep(-0.55, 0.80, back.y * 0.85 + back.x * 0.25);
        float strip = smoothstep(0.30, 0.42, back.y) * smoothstep(0.72, 0.60, back.y);
        vec3 light = mix(uMetalDark, uMetalLight, sky) + uMetalLight * strip * 0.60;
        // The tube lights the metal next to it.
        light += uColor * pow(1.0 - max(dot(n, eye), 0.0), 3.0) * 0.30 + uColor * uHit * 0.25;
        light *= mix(0.45, 1.0, smoothstep(0.0, 0.004, vRim) * vPlace.y + (1.0 - vPlace.y));
        return vec4(light, 1.0);
      }
      void main() {
        if (vPart > 0.5) {
          vec4 solid = vPart > 1.5 ? collar() : uFill > 0.5 && uFill < 1.5 ? crystal() : tube();
          gl_FragColor = vec4(solid.rgb * (1.0 + uHit * 0.25), 1.0);
          #include <colorspace_fragment>
          gl_FragColor = vec4(gl_FragColor.rgb, 1.0) * solid.a * uOpacity;
          return;
        }
        float t = uTime * 1.7 + vSeed * 9.0;
        float x = vAlong;
        float d = vD;
        float heat = 0.0;
        float cover = 0.0;
        // Lower at both ends: nothing stops on a straight cut.
        float ends = smoothstep(0.0, 0.17, min(x, 1.0 - x));
        ${l0}
        cover *= smoothstep(0.0, 0.05, x) * smoothstep(1.0, 0.95, x);
        cover *= smoothstep(uReach.y, uReach.y * 0.72, d) * smoothstep(-uReach.x, -uReach.x * 0.70, d);
        vec3 light = mix(uDeep, uColor, smoothstep(0.10, 0.48, heat));
        light = mix(light, mix(uColor, vec3(1.0), 0.42), smoothstep(0.46, 0.74, heat));
        light = mix(light, mix(uColor, vec3(1.0), 0.86), smoothstep(0.72, 1.0, heat));
        cover *= uOpacity;
        gl_FragColor = vec4(light * (1.0 + uHit * 0.35), 1.0);
        #include <colorspace_fragment>
        // Faint light adds up, dense light hides what is behind it.
        gl_FragColor = vec4(gl_FragColor.rgb * cover, cover * smoothstep(0.10, 0.75, cover));
      }
    `}),u=new k(u0(i==="crystal",e),h);return u.frustumCulled=!1,{mesh:u,setOpacity:m=>c.uOpacity.value=m,setHit:(m,p)=>{c.uHit.value=m,c.uAge.value=p}}}const f0={magma:{width:.905,depth:.16,round:.028},volcano:{width:.935,depth:.145,round:.045},candy:{width:.905,depth:.205,round:.098},ice:{width:.94,depth:.15,round:.055},water:{width:.91,depth:.195,round:.094}},v0={width:.945,depth:.135,round:.055},g0={width:.93,depth:.135,round:.012},w0={width:.95,depth:.135,round:.024},y0="spark-steel",ot=1.8,at=.36,us=.4,b0=1.06,uo=new D("#FF3B6B"),Ot=.62,ms=4.2,ds=.34,ps=1.8,fs=.85,K=new D("#FFFFFF"),vs=new D("#FFC21A"),mo=new D("#000000"),M0=new D("#2EEBFF");function gs(s,e){const t=new ua(s*Math.SQRT2,e*Math.SQRT2,4,6,Math.PI/4),o=t.getAttribute("position"),a=new Float32Array(o.count*3);for(let i=0;i<o.count;i+=1){const n=(Math.max(Math.abs(o.getX(i)),Math.abs(o.getY(i)))-s)/(e-s);a.fill(n>.99?0:1.3*n**2.6,i*3,i*3+3)}return t.setAttribute("color",new ke(a,3)),t}function po(s){switch(s){case"RIGHT":return 0;case"UP":return Math.PI/2;case"LEFT":return Math.PI;case"DOWN":return-Math.PI/2}}function F0(s){switch(s){case"RIGHT":return[1,0];case"LEFT":return[-1,0];case"UP":return[0,1];case"DOWN":return[0,-1]}}function gt(s){return 1+2.45*Math.pow(s-1,3)+1.45*Math.pow(s-1,2)}function de(s){return 1-Math.pow(1-s,3)}function Ue(s){return s*s}function x0(s,e){const t=s,o=a=>{const i=new Es;return i.moveTo((a-.19)*t,.28*t),i.lineTo((a-.1)*t,.28*t),i.lineTo((a+.15)*t,0),i.lineTo((a-.1)*t,-.28*t),i.lineTo((a-.19)*t,-.28*t),i.lineTo((a+.06)*t,0),i.closePath(),i};return new As([o(-.15),o(.17)],{depth:e,bevelEnabled:!0,bevelThickness:e*.2,bevelSize:t*.01,bevelSegments:2,curveSegments:2})}class Fo{constructor(){d(this,"root",new Ye);d(this,"cubeGroup",new Ye);d(this,"burstGroup",new Ye);d(this,"plates",new Map);d(this,"neutrals",new Map);d(this,"attachedDefs",new Map);d(this,"faceBorders",new Map);d(this,"occluders",[]);d(this,"plateRimTexture",null);d(this,"trailTexture",null);d(this,"barrierGlowTexture",null);d(this,"coreHaloTexture",null);d(this,"tesseractCrystalTexture",null);d(this,"tesseractPlasmaTexture",null);d(this,"tesseractFlareTexture",null);d(this,"sparkleDotTexture",null);d(this,"turboLight",null);d(this,"carbonWeaveMap",null);d(this,"carbonWeaveBump",null);d(this,"disposableGeometries",[]);d(this,"disposableMaterials",[]);d(this,"disposableTextures",[]);d(this,"maxAnisotropy",1);d(this,"luminousCubeMesh",null);d(this,"luminousCubeMat",null);d(this,"luminousEdgeMat",null);d(this,"tesseractSolidCoreMesh",null);d(this,"tesseractSolidCoreMat",null);d(this,"tesseractCoreGroup",null);d(this,"tesseractInnerCube",null);d(this,"tesseractInnerMat",null);d(this,"tesseractStardust",null);d(this,"tesseractStardustMat",null);d(this,"tesseractFlareSprite",null);d(this,"tesseractFlareMat",null);d(this,"tesseractOuterHaloSprite",null);d(this,"tesseractOuterHaloMat",null);d(this,"ejectSparks",[]);d(this,"moduleArcs",[]);d(this,"moduleRings",[]);d(this,"frostShards",[]);d(this,"sharedShardGeo",null);d(this,"coreLight",null);d(this,"fresnelFlowMat",null);d(this,"fresnelPulse",0);d(this,"recoilOffset",new b);d(this,"recoilVel",new b);d(this,"recoilScratch",new b);d(this,"reducedFx",!1);d(this,"burstSpawned",!1);d(this,"plasmaWaveSprite",null);d(this,"plasmaWaveMat",null);d(this,"plasmaWaveLife",-1);d(this,"plasmaMotes",[]);d(this,"theme",null);d(this,"totalPlates",1);d(this,"coreWakeTarget",0);d(this,"coreWakeCurrent",0);d(this,"corePulseBoost",0);d(this,"overdriveTarget",0);d(this,"overdriveCurrent",0);d(this,"idleHintTileId",null);d(this,"flashingWallId",null);d(this,"pressedTileId",null);d(this,"victoryTime",-1);d(this,"idleTime",0);d(this,"edgeImpactMesh",null);d(this,"edgeImpactMat",null);d(this,"edgeImpactTime",-1);d(this,"impactBeam",null);d(this,"impactBeamMat",null);d(this,"impactBeamTime",-1);d(this,"morphPhase","none");d(this,"morphTime",0);d(this,"morphOutDuration",.29);d(this,"morphInDuration",.42);d(this,"onMorphMidpoint",null);d(this,"matterClock",{time:{value:0},heat:{value:0},light:{value:1}});d(this,"heartOpen",{value:0});d(this,"gearSpin",{value:0});d(this,"heartMesh",null);d(this,"flash",0);d(this,"show",null);d(this,"skinFx",!0);d(this,"strongWalls",!1);d(this,"showSpot",new b);d(this,"showDir",new b);d(this,"showNormal",new b);this.root.add(this.cubeGroup),this.root.add(this.burstGroup)}get rotationTarget(){return this.cubeGroup}setMaxAnisotropy(e){this.maxAnisotropy=Math.max(1,Math.min(8,Math.floor(e)))}setMatterLight(e){this.matterClock.light.value=e}setStrongWalls(e){this.strongWalls=e;for(const t of this.plates.values())this.dressWall(t.bumperStripes,t.bumperBeams,t.plainWall)}dressWall(e,t,o){for(const i of o)i.visible=this.strongWalls;e&&(e.visible=this.strongWalls);const a=this.strongWalls?1.55:1;for(const i of t)i.scale.set(a,1,a)}createWallStripes(e){const t=e/9,o=[-4,-2,0,2,4].map(i=>{const r=new Te(.072,t,.068);return r.translate(0,i*t,0),r}),a=xi(o);for(const i of o)i.dispose();return a}setSkinFx(e){var t;this.skinFx=e,e||(t=this.show)==null||t.clear()}setReducedFx(e){this.reducedFx=e,e&&(this.recoilOffset.set(0,0,0),this.recoilVel.set(0,0,0),this.cubeGroup.position.set(0,0,0))}buildLevel(e,t,o,a){var fe,$e;const i=(a==null?void 0:a.animateReveal)??!1,r=a!=null&&a.preserveQuaternion?this.cubeGroup.quaternion.clone():null;this.clear(),this.theme=o,this.totalPlates=Math.max(1,e.plates.length),this.idleHintTileId=null,this.victoryTime=-1,this.burstSpawned=!1,this.plasmaWaveLife=-1,this.edgeImpactTime=-1,this.buildTesseractCore(o),this.syncShow(o),this.buildFaceBorders(o);const n=e.size,c=.885,h=ot/n,u=!o.matter,m=o.stone==="steel"||o.stone==="galaxy"||o.show&&!oa(o.show),p=o.stone==="rock"||o.stone==="ice",v=o.matter?f0[o.matter]:m?w0:p?g0:o.stone?v0:null,f=h*((v==null?void 0:v.width)??.955),g=h*((v==null?void 0:v.depth)??.135),F=v?h*v.round:f*.065,y=g*.5,M=o.stone==="shadow",x=(E,ne,ye)=>p?(this.disposableGeometries.push(E),Mn(E,ne,ye,h)):E,C=M?os(f,g,1):x(new st(f,f,g,5,F),f,g),P=g*(p?.94:.72),A=p?1:.96,V=P*.5,q=M?os(f*.96,P,2):x(new st(f*A,f*A,P,4,F*.9),f*A,P),j=new pe(f*.97,f*.97),ae=g*.16,$=x0,J=$(f*.72,ae),se=$(f*.735,ae*.16),Re=new U({color:o.matter?"#05060C":"#0B111E",transparent:!0,opacity:o.matter&&!o.isLightSurface?.7:.28,depthWrite:!1}),Ve=new pe(f*1.85,f*.72),l=new pe(f*.92,f*.92),w=new pe(f,f),B=new pe(h*1.004,h*1.004);this.disposableGeometries.push(B,C,q,j,J,se,Ve,l,w),this.disposableMaterials.push(Re),this.plateRimTexture=Jr(this.maxAnisotropy),this.trailTexture=en(),this.barrierGlowTexture=tn();let S=.004;if(o.platePattern){const E=nn(o.platePattern,this.maxAnisotropy);E&&(this.carbonWeaveMap=E.map,this.carbonWeaveBump=E.bumpMap,S=E.bumpScale)}else if(o.hasCarbonWeave){const E=Qr(this.maxAnisotropy);E&&(this.carbonWeaveMap=E.map,this.carbonWeaveBump=E.bumpMap)}const L=new D(o.corePrimary),_=new D(o.plateMetalColor),O=new D(o.neutralPlateColor),G=o.isLightSurface?mo.clone():new D(o.coreDeep).multiplyScalar(.28);let ee=0;const Le=new Map;for(const E of e.plates){const ne=E.id,ye=t.states[ne]??"attached";ye==="attached"&&this.attachedDefs.set(ne,E);const{face:Pe,row:Ze,col:ve}=_e(ne),Ae=De[Pe],Ne=((ve+.5)/n-.5)*ot,qe=(.5-(Ze+.5)/n)*ot,ge=new b(...Ae.right),Se=new b(...Ae.up),Y=new b(...Ae.normal),ie=Y.clone().multiplyScalar(c).addScaledVector(ge,Ne).addScaledVector(Se,qe),[T,W]=F0(E.dir),H=ge.clone().multiplyScalar(T).addScaledVector(Se,W).normalize(),te=new Fe().makeBasis(ge,Se,Y),Q=new Ye;Q.quaternion.setFromRotationMatrix(te);const Ee=new D(o.facePalette[Pe]),Ke=typeof o.tileOpacity=="number"&&o.tileOpacity<.99,je=new it({color:o.platePattern?K.clone():_.clone(),map:this.carbonWeaveMap,bumpMap:this.carbonWeaveBump,bumpScale:this.carbonWeaveBump?S:0,emissive:G.clone(),emissiveIntensity:o.isLightSurface?0:Ke?.14:.02,roughness:o.tileRoughness,metalness:o.tileMetalness,clearcoat:o.tileClearcoat,clearcoatRoughness:o.tileClearcoatRoughness,iridescence:o.tileIridescence??0,iridescenceIOR:o.tileIridescenceIOR??1.4,iridescenceThicknessRange:[140,460],anisotropy:o.tileAnisotropy??0,envMapIntensity:o.tileEnvIntensity??(o.isLightSurface?.52:.62),reflectivity:Ke?.95:.5,sheen:o.isLightSurface?.04:.12,sheenColor:L.clone(),sheenRoughness:.5,transparent:Ke,opacity:o.tileOpacity??1,depthWrite:!Ke});if(o.matter){Za(je,o.matter,this.matterClock,{plate:te.clone().setPosition(ie),halfWidth:f/2,calm:E.menuLabel?1:0,cells:n});const Z=Ka(o.matter,this.matterClock,te.clone().setPosition(ie));this.disposableMaterials.push(Z);const le=new k(B,Z);le.position.z=.004,Q.add(le)}const Fa=new nt(T,W);o.stone&&as(je,o.stone,{plate:te.clone().setPosition(ie),halfWidth:f/2,arrow:E.menuLabel||E.turbo?null:Fa,playable:!0,time:this.matterClock.time,heat:this.matterClock.heat});const So=new U({map:this.plateRimTexture,color:o.isLightSurface?Ee.clone():Ee.clone().lerp(K,.28),toneMapped:!1,transparent:!0,opacity:o.rimOpacity,blending:o.isLightSurface?Cs:X,depthWrite:!1}),To=new Ct({color:o.isLightSurface?Ee.clone():K.clone().lerp(Ee,.28),emissive:o.isLightSurface?Ee.clone():Ee.clone().lerp(K,.25),emissiveIntensity:o.arrowEmissiveIntensity,roughness:o.isLightSurface?.3:.16,metalness:o.arrowMetalness,toneMapped:!1,transparent:!0,opacity:1}),ko=new U({map:this.trailTexture,color:Ee.clone().lerp(K,.35).multiplyScalar(1.35),toneMapped:!1,transparent:!0,opacity:0,blending:X,depthWrite:!1});this.disposableMaterials.push(je,So,To,ko);const At=new k(C,je);At.position.z=y,At.renderOrder=4,Q.add(At);const Co=new k(j,So);Co.position.z=y+g/2+.004,Co.renderOrder=5,Q.add(Co);const Et=po(E.dir),xa=!!(E.pivot&&(((fe=t.pivotPendingStates)==null?void 0:fe[ne])??!0)),Po=xa?Et+Math.PI/2:Et,Mt=new k(se,Re);Mt.position.set(0,-f*.014,y+g/2+.001),Mt.rotation.z=Po;const Sa=!E.menuLabel&&!E.turbo;Mt.visible=Sa&&!o.stone,Mt.renderOrder=6,Q.add(Mt);const ct=new k(J,To);ct.position.z=y+g/2+.004,ct.rotation.z=Po,ct.visible=Sa&&!o.stone,o.stone&&(At.onBeforeRender=()=>{Fa.set(Math.cos(ct.rotation.z),Math.sin(ct.rotation.z))}),ct.renderOrder=7,Q.add(ct);let Kt=null;if(E.menuLabel){const Z=!o.isLightSurface,le=Ja(E.menuLabel,o.corePrimary,!1,this.maxAnisotropy,Z);if(le){this.disposableTextures.push(le);const Ie=new U({map:le,transparent:!0,opacity:1,depthWrite:!1});this.disposableMaterials.push(Ie);const ze=new k(l,Ie);ze.position.z=y+g/2+.01,ze.renderOrder=8,Q.add(ze)}const re=Ja(E.menuLabel,o.corePrimary,!0,this.maxAnisotropy,Z);if(re){this.disposableTextures.push(re),Kt=new U({map:re,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),this.disposableMaterials.push(Kt);const Ie=new k(l,Kt);Ie.position.z=y+g/2+.013,Ie.renderOrder=9,Q.add(Ie)}}let Ta=null,ka=null,Ca=null,Pa=null,Aa=null,Ea=null,Da=null,Ba=null,Ra=null,Ia=null,Qt=null;const Ft=(Z,le,re=!0)=>{const Ie={isLight:o.isLightSurface,color:le},ze=Zs(Z,Ie);let Ge=Le.get(ze);if(!Ge){const St=Ks(Z,Ie);if(!St)return[null,null];Ge=new xe(St),Ge.colorSpace=bt,Ge.anisotropy=this.maxAnisotropy,Le.set(ze,Ge),this.disposableTextures.push(Ge)}const Rt=bn(Z,Ge);this.disposableMaterials.push(Rt);const Qe=new k(w,Rt);return Qe.position.z=y+g/2+.0045,Qe.renderOrder=6,Qe.visible=re,Q.add(Qe),[Rt,Qe]};if(E.energyLink){const Z=ia[E.energyLink.pairId];E.energyLink.role==="key"?[Ta]=Ft("key",Z):[ka,Ca]=Ft("lock",Z)}if(E.armor===2&&([Pa,Aa]=Ft("steel","",(t.armorRemaining[ne]??2)>1)),E.turbo){let Z;[Ia,Z]=Ft("turbo",o.turboColor??Ht),Z&&(Z.rotation.z=Et);const le=this.getTurboLight();if(Z&&le){Qt=new U({...le,transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1}),this.disposableMaterials.push(Qt);const re=new k(w,Qt);re.position.z=Z.position.z+6e-4,re.rotation.z=Et,re.renderOrder=7,Q.add(re)}}E.frozen&&([Ea,Da]=Ft("ice","",!!((($e=t.frozenStates)==null?void 0:$e[ne])??!0))),E.pivot&&([Ba,Ra]=Ft("pivot",qs,xa));const Ao=new Ye;Ao.rotation.z=po(E.dir);const La=new k(Ve,ko);La.position.set(-f*.78,0,y+.002),Ao.add(La),Q.add(Ao);let Dt=null,Jt=null,xt=null,Eo=[],Bt=null,eo=null,Do=0,Bo=0,za=0,to=null,pt=null,Ro=[];if(E.guardDir){const Z=f*.495,le=y+g*.54,re=f*.9;Do=Z+.012,Bo=le+.014,za=re;const Ie=Ui(o),ze=new D(Ie.color),Ge=new D(Ie.emissive),Rt=ze.clone().lerp(K,.55),Qe=new it({color:"#101A2B",emissive:Ge,emissiveIntensity:.78,roughness:.2,metalness:.9,clearcoat:.7,transparent:!0,opacity:1});Dt=new Ct({color:ze,emissive:Ge,emissiveIntensity:2.8,toneMapped:!1,roughness:.1,transparent:!0,opacity:1}),Jt=new U({color:"#FFFFFF",toneMapped:!1,transparent:!0,opacity:.98}),eo=new ja({color:Rt,toneMapped:!1,transparent:!0,opacity:1}),this.disposableMaterials.push(Qe,Dt,Jt,eo);const St=new st(.056,.062,.052,2,.012),Ga=new st(.038,re,.036,2,.012),Oa=new st(.028,re*.95,.034,2,.008),Ha=new Te(.016,re*.97,.016),ao=new Float32Array(27);for(let Je=0;Je<9;Je+=1){const no=Je/8-.5;ao[Je*3]=Do,ao[Je*3+1]=no*re,ao[Je*3+2]=Bo}Bt=new ue,Bt.setAttribute("position",new ke(ao,3)),this.disposableGeometries.push(St,Ga,Oa,Ha,Bt);const Tt=new Ye;Tt.rotation.z=po(E.guardDir);const so=new k(St,Qe);so.position.set(Z,re*.5,le),so.renderOrder=6;const io=new k(St,Qe);io.position.set(Z,-re*.5,le),io.renderOrder=6;const It=new k(Ga,Dt);It.position.set(Z+.006,0,le),It.renderOrder=6;const Lt=new k(Oa,Dt);Lt.position.set(Z+.018,0,le-g*.34),Lt.renderOrder=6;const ro=new k(Ha,Jt);ro.position.set(Z+.01,0,le+.004),ro.renderOrder=6;const Io=new Ua(Bt,eo);Io.renderOrder=7,Tt.add(so,io,It,Lt,ro,Io);const _a=this.createWallStripes(re),Wa=new U({color:"#FFFFFF",toneMapped:!1,transparent:!0});this.disposableGeometries.push(_a),this.disposableMaterials.push(Wa),xt=new k(_a,Wa),xt.position.set(Z+.008,0,le),xt.renderOrder=7,Eo=[It,Lt],Tt.add(xt);const Va=f*.36,Na=new pe(Va,f*.92);to=new U({map:this.barrierGlowTexture,color:ze,toneMapped:!1,transparent:!0,opacity:Ot,depthWrite:!1}),this.disposableGeometries.push(Na),this.disposableMaterials.push(to);const Lo=new k(Na,to);if(Lo.position.set(Z-Va*.5,0,y+g/2+.003),Lo.renderOrder=5,Tt.add(Lo),u){const Je=c+g-(ot-h)/2,no=d0(h),ci={cell:h,notch:Je-f/2,span:re*.98};pt=p0(o.wall??y0,ci,ze,Ge,this.matterClock.time),pt.mesh.position.set(Je+no,0,g+no),pt.mesh.renderOrder=8,this.disposableGeometries.push(pt.mesh.geometry),this.disposableMaterials.push(pt.mesh.material),Tt.add(pt.mesh)}Ro=[so,io,It,Lt,ro,Io],this.dressWall(xt,Eo,u?Ro:[]),Q.add(Tt)}const oo=ye==="attached";Q.visible=oo;const ni=oo&&i?Math.min(.14,ee++*.011):0,li=oo&&i?.01:1;Q.scale.setScalar(li),Q.position.copy(ie),this.cubeGroup.add(Q),this.plates.set(ne,{def:E,id:ne,face:Pe,localNormal:Ae.normal,basePos:ie,rightVec:ge,upVec:Se,normalVec:Y,dirVec:H,cellStep:h,baseZOffset:y,group:Q,tileMesh:At,arrowMesh:ct,arrowGroove:Mt,tileMat:je,rimMat:So,arrowMat:To,trailMat:ko,keyBadgeMat:Ta,lockOverlayMat:ka,lockOverlayMesh:Ca,armorOverlayMat:Pa,armorOverlayMesh:Aa,turboMat:Ia,turboLightMat:Qt,frozenOverlayMat:Ea,frozenOverlayMesh:Da,pivotOverlayMat:Ba,pivotOverlayMesh:Ra,menuGlowMat:Kt,bumperMat:Dt,bumperCoreMat:Jt,bumperStripes:xt,bumperBeams:Eo,bumperArcGeo:Bt,bumperArcMat:eo,bumperArcBaseX:Do,bumperArcBaseZ:Bo,bumperArcSpan:za,bumperGlowMat:to,skinWall:pt,plainWall:u?Ro:[],rimBaseColor:Ee,state:ye,ejectTime:-1,ejectDuration:ds,ejectVel:new b,ejectSpinAxis:new b,ejectSpin:ms,ejectDelay:0,isTaken:!1,revealTime:oo&&i?0:-1,revealDuration:.24,revealDelay:ni,undoTime:-1,undoDuration:.22,press:0,blockedTime:-1,highlightTime:-1,wallHitTime:-1,unlockTime:-1,energyUnlockTime:-1,armorCrackTime:-1,thawTime:-1,pivotTime:-1,pivotStartAngle:Po,pivotTargetAngle:Et})}for(const[E,ne]of Object.entries(t.neutralStates)){const{face:ye,row:Pe,col:Ze}=_e(E),ve=De[ye],Ae=((Ze+.5)/n-.5)*ot,Ne=(.5-(Pe+.5)/n)*ot,qe=new b(...ve.right),ge=new b(...ve.up),Se=new b(...ve.normal),Y=Se.clone().multiplyScalar(c).addScaledVector(qe,Ae).addScaledVector(ge,Ne),ie=new Fe().makeBasis(qe,ge,Se),T=new Ye;T.quaternion.setFromRotationMatrix(ie);const W=O.clone(),H=new it({color:W.clone(),emissive:mo.clone(),emissiveIntensity:0,roughness:o.neutralRoughness,metalness:o.tileMetalness*.7,clearcoat:o.isLightSurface?.12:.08,clearcoatRoughness:.45,envMapIntensity:o.isLightSurface?.36:.32,transparent:!1,opacity:1,depthWrite:!0});if(o.matter){Za(H,o.matter,this.matterClock,{plate:ie.clone().setPosition(Y),halfWidth:f*.96/2,calm:-1,cells:n});const Ke=Ka(o.matter,this.matterClock,ie.clone().setPosition(Y));this.disposableMaterials.push(Ke);const je=new k(B,Ke);je.position.z=.004,T.add(je)}o.stone&&as(H,o.stone,{plate:ie.clone().setPosition(Y),halfWidth:f*.96/2,arrow:null,playable:!1,time:this.matterClock.time,heat:this.matterClock.heat}),this.disposableMaterials.push(H);const te=new k(q,H);te.position.z=V,te.renderOrder=3,T.add(te);const Q=ne==="attached";T.visible=Q;const Ee=Q&&i?Math.min(.14,ee++*.008):0;T.scale.setScalar(Q&&i?.01:1),T.position.copy(Y),this.cubeGroup.add(T),this.neutrals.set(E,{id:E,face:ye,localNormal:ve.normal,basePos:Y,rightVec:qe,upVec:ge,normalVec:Se,cellStep:h,group:T,tileMesh:te,tileMat:H,baseColor:W,state:ne,shatterTime:-1,shatterDelay:0,shatterDuration:.3,shatterVel:new b,shatterSpinAxis:new b(1,0,0),shatterColor:L.clone(),shatterSparksSpawned:!1,tapTime:-1,revealTime:Q&&i?0:-1,revealDelay:Ee,revealDuration:.24,undoTime:-1,undoDuration:.22,press:0})}this.refreshCoreTarget(),this.refreshEnergyLockStates(),this.coreWakeCurrent=this.coreWakeTarget,r?this.cubeGroup.quaternion.copy(r):e.key==="home-cube-menu"?this.cubeGroup.quaternion.setFromEuler(new oe(.14,-.18,0,"YXZ")):this.cubeGroup.quaternion.copy(qr(e))}syncShow(e){var t,o;if(!e.show){(t=this.show)==null||t.points.removeFromParent(),(o=this.show)==null||o.dispose(),this.show=null;return}this.heartMesh=o0(e.show,{time:this.matterClock.time,heat:this.matterClock.heat,open:this.heartOpen,spin:this.gearSpin}),this.heartMesh.traverse(a=>{a instanceof k&&(this.disposableGeometries.push(a.geometry),this.disposableMaterials.push(a.material))}),this.cubeGroup.add(this.heartMesh),this.show??(this.show=new xr),this.show.setKind(e.show),this.root.add(this.show.points)}buildTesseractCore(e){const t=new D(e.corePrimary),o=new D(e.coreSecondary),a=new D(e.coreDeep).lerp(t,.35);this.coreHaloTexture=on(),this.tesseractCrystalTexture=an(e,this.maxAnisotropy),this.tesseractPlasmaTexture=sn(e,this.maxAnisotropy),this.tesseractFlareTexture=rn(e,this.maxAnisotropy),this.sparkleDotTexture=zt(this.maxAnisotropy);const i=new Te(1.71,1.71,1.71),r=new U({colorWrite:!1,depthWrite:!1}),n=new Te(1.73,1.73,1.73),c=new U({color:new D(e.coreDeep),side:Ds,transparent:!0,opacity:.96,depthWrite:!0});this.disposableGeometries.push(i,n),this.disposableMaterials.push(r,c);const h=new k(i,r);this.cubeGroup.add(h),this.occluders.push(h);const u=new k(n,c);u.renderOrder=0,this.cubeGroup.add(u);const m=new st(1.1,1.1,1.1,2,.045),p=new it({color:t.clone().lerp(o,.3),map:this.tesseractCrystalTexture,emissive:t.clone().lerp(K,.28),emissiveMap:this.tesseractCrystalTexture,emissiveIntensity:.42,roughness:.14,metalness:.05,clearcoat:.85,clearcoatRoughness:.14,transparent:!0,opacity:.86,depthWrite:!1});this.disposableGeometries.push(m),this.disposableMaterials.push(p);const v=new k(m,p);v.renderOrder=1,this.cubeGroup.add(v);const f=new Ye;f.renderOrder=2;const g=new ha(.24,2),F=new U({map:this.tesseractPlasmaTexture,color:t.clone().lerp(K,.72).multiplyScalar(1.45),toneMapped:!1,transparent:!0,opacity:.88,blending:X,depthWrite:!1}),y=new Jo(.52,24,24),M=new U({map:this.tesseractPlasmaTexture,color:t.clone().lerp(K,.25),transparent:!0,opacity:.34,blending:X,depthWrite:!1}),x=new ht({map:this.tesseractFlareTexture,color:t.clone().lerp(K,.82).multiplyScalar(1.06),toneMapped:!1,transparent:!0,opacity:.9,blending:X,depthWrite:!1}),C=new ut(x);C.scale.set(.92,.92,1);const P=new ht({map:this.coreHaloTexture,color:o.clone().lerp(t,.55),transparent:!0,opacity:.26,blending:X,depthWrite:!1}),A=new ut(P);A.scale.set(1.05,1.05,1),this.disposableGeometries.push(g,y),this.disposableMaterials.push(F,M,x,P);const V=new k(g,F),q=new k(y,M);f.add(A,q,V,C),this.cubeGroup.add(f);const j=280,ae=new Float32Array(j*3),$=new Float32Array(j*3);let J=7919;const se=()=>(J=J*16807%2147483647,(J-1)/2147483646),Re=new D;for(let Y=0;Y<j;Y++){const ie=(se()+se()-1)*.76,T=(se()*2-1)*.76,W=(se()+se()-1)*.76;ae[Y*3]=ie,ae[Y*3+1]=T,ae[Y*3+2]=W;const H=se();H<.35?Re.copy(K):H<.72?Re.copy(t):Re.copy(o),$[Y*3]=Re.r,$[Y*3+1]=Re.g,$[Y*3+2]=Re.b}const Ve=new ue;Ve.setAttribute("position",new ke(ae,3)),Ve.setAttribute("color",new ke($,3));const l=new Si({map:this.sparkleDotTexture,size:.054,vertexColors:!0,transparent:!0,opacity:.92,blending:X,depthWrite:!1,toneMapped:!1});this.disposableGeometries.push(Ve),this.disposableMaterials.push(l);const w=new xo(Ve,l);w.renderOrder=2,this.cubeGroup.add(w);const B=new Te(1.38,1.38,1.38),S=new U({map:this.tesseractPlasmaTexture,color:t.clone().lerp(K,.2),transparent:!0,opacity:.34,blending:X,depthWrite:!1,side:He}),L=new pe(1.5,1.5),_=new U({map:this.tesseractPlasmaTexture,color:o.clone().lerp(t,.55),transparent:!0,opacity:.24,blending:X,depthWrite:!1,side:He});this.disposableGeometries.push(B,L),this.disposableMaterials.push(S,_);const O=new k(B,S);O.renderOrder=2;const G=new k(L,_);G.rotation.y=Math.PI/4,G.renderOrder=2;const ee=new k(L,_);if(ee.rotation.y=-Math.PI/4,ee.renderOrder=2,this.cubeGroup.add(O,G,ee),e.show)for(const Y of[v,f,O,G,ee])Y.visible=!1;const Le=new st(1.78,1.78,1.78,2,.032),fe=Zr(e.corePrimary,e.coreSecondary);this.disposableGeometries.push(Le),this.disposableMaterials.push(fe);const $e=new k(Le,fe);$e.renderOrder=3,this.cubeGroup.add($e),this.fresnelFlowMat=fe;const E=new st(1.76,1.76,1.76,2,.024),ne=new it({color:a.clone(),map:this.tesseractCrystalTexture,emissive:t.clone().lerp(o,.25),emissiveMap:this.tesseractCrystalTexture,emissiveIntensity:.62,roughness:.22,metalness:.04,clearcoat:.18,clearcoatRoughness:.22,envMapIntensity:.24,transparent:!0,opacity:.48,depthWrite:!1}),ye=new U({color:e.show==="magma"?new D("#FF8A1C"):t.clone().lerp(K,.4).multiplyScalar(1.12),toneMapped:!1,transparent:!0,opacity:.85,blending:X,depthWrite:!1}),Pe=.014,Ze=1.76,ve=.878,Ae=new Te(Ze,Pe,Pe),Ne=new Te(Pe,Ze,Pe),qe=new Te(Pe,Pe,Ze);this.disposableGeometries.push(E,Ae,Ne,qe),this.disposableMaterials.push(ne,ye);const ge=new k(E,ne);ge.renderOrder=3,ge.visible=!e.show||oa(e.show)&&e.show!=="magma"&&e.show!=="galaxy",this.cubeGroup.add(ge);for(const Y of[-1,1])for(const ie of[-1,1]){const T=new k(Ae,ye);T.position.set(0,Y*ve,ie*ve),T.renderOrder=3,this.cubeGroup.add(T)}for(const Y of[-1,1])for(const ie of[-1,1]){const T=new k(Ne,ye);T.position.set(Y*ve,0,ie*ve),T.renderOrder=3,this.cubeGroup.add(T)}for(const Y of[-1,1])for(const ie of[-1,1]){const T=new k(qe,ye);T.position.set(Y*ve,ie*ve,0),T.renderOrder=3,this.cubeGroup.add(T)}const Se=new Xt(t.clone(),1.8,4.6);this.cubeGroup.add(Se),this.luminousCubeMesh=ge,this.luminousCubeMat=ne,this.luminousEdgeMat=ye,this.tesseractSolidCoreMesh=v,this.tesseractSolidCoreMat=p,this.tesseractCoreGroup=f,this.tesseractInnerCube=O,this.tesseractInnerMat=S,this.tesseractStardust=w,this.tesseractStardustMat=l,this.tesseractFlareSprite=C,this.tesseractFlareMat=x,this.tesseractOuterHaloSprite=A,this.tesseractOuterHaloMat=P,this.coreLight=Se}buildFaceBorders(e){const t=ot+.05,o=.016,a=.012,i=new Te(t,o,a),r=new Te(o,t,a);this.disposableGeometries.push(i,r);for(const n of fa){const c=De[n],h=new Ct({color:e.facePalette[n],emissive:e.facePalette[n],emissiveIntensity:0,transparent:!0,opacity:0,roughness:.16});this.disposableMaterials.push(h);const u=new Ye,m=new Fe().makeBasis(new b(...c.right),new b(...c.up),new b(...c.normal));u.quaternion.setFromRotationMatrix(m);const p=.99;u.position.set(c.normal[0]*p,c.normal[1]*p,c.normal[2]*p);const v=t/2,f=new k(i,h);f.position.y=v;const g=new k(i,h);g.position.y=-v;const F=new k(r,h);F.position.x=-v;const y=new k(r,h);y.position.x=v,u.add(f,g,F,y),this.cubeGroup.add(u),this.faceBorders.set(n,{group:u,mat:h,pulseTime:-1,completed:!1})}}pressPlate(e,t){const o=this.pressedTileId===e.id;return!o&&e.press===0?0:(e.press=$r(e.press,o,t),e.group.scale.setScalar(1-Ur*e.press),jr*e.press)}refreshCoreTarget(){const e=this.attachedDefs.size;this.coreWakeTarget=1-e/this.totalPlates}refreshEnergyLockStates(){var t,o;const e=new Set;for(const a of this.attachedDefs.values())((t=a.energyLink)==null?void 0:t.role)==="key"&&e.add(a.energyLink.pairId);for(const a of this.plates.values()){if(!a.lockOverlayMat||!a.lockOverlayMesh)continue;if(a.state==="removed"){a.lockOverlayMesh.visible=!1;continue}const i=(o=a.def.energyLink)==null?void 0:o.pairId;i!==void 0&&e.has(i)?(a.energyUnlockTime=-1,a.lockOverlayMesh.visible=!0,a.lockOverlayMesh.scale.setScalar(1),a.lockOverlayMat.opacity=1):a.energyUnlockTime<0&&(a.lockOverlayMesh.visible=!1,a.lockOverlayMat.opacity=0)}}spawnCoreBurst(){if(this.burstSpawned)return;this.burstSpawned=!0,this.show&&this.isShowOn()&&(this.flash=1,this.show.erupt(),this.spawnVictoryDebris());const e=this.theme?this.theme.corePrimary:"#52F6FF",t=this.theme?this.theme.coreSecondary:"#9D7BFF",o=new ht({map:this.coreHaloTexture,color:e,transparent:!0,opacity:.84,blending:X,depthWrite:!1});this.disposableMaterials.push(o);const a=new ut(o);a.scale.setScalar(.95),this.burstGroup.add(a),this.plasmaWaveSprite=a,this.plasmaWaveMat=o,this.plasmaWaveLife=0;const i=[e,"#FFFFFF",t,e];for(let r=0;r<36;r++){const n=i[r%i.length],c=new ht({map:this.coreHaloTexture,color:n,transparent:!0,opacity:.92,blending:X,depthWrite:!1});this.disposableMaterials.push(c);const h=new ut(c),u=new b(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize(),m=new b(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize(),p=.14+Math.random()*.16;h.scale.set(p,p,1),h.position.copy(u).multiplyScalar(.18+Math.random()*.22),this.burstGroup.add(h),this.plasmaMotes.push({sprite:h,mat:c,vel:u.multiplyScalar(1.4+Math.random()*1.5),swirlAxis:m,baseScale:p,life:0,maxLife:.72+Math.random()*.3})}}setComboLevel(e){this.overdriveTarget=Math.min(1,Math.max(0,(e-2)/5))}getTurboLight(){if(this.turboLight||typeof document>"u")return this.turboLight;const e=(a,i,r)=>{const n=document.createElement("canvas");n.width=a,n.height=i;const c=n.getContext("2d");return c?(r(c),new xe(n)):null},t=e(256,256,gn),o=e(128,2,a=>{const i=a.createLinearGradient(0,0,128,0);[[0,"#000"],[.32,"#fff"],[.42,"#000"],[1,"#000"]].forEach(([r,n])=>i.addColorStop(r,n)),a.fillStyle=i,a.fillRect(0,0,128,2)});return!t||!o?null:(t.colorSpace=bt,t.anisotropy=this.maxAnisotropy,o.wrapS=rt,o.repeat.x=.8,this.turboLight={map:t,alphaMap:o},this.turboLight)}spawnDirectionalSparks(e,t,o,a){if(!this.sparkleDotTexture&&typeof document<"u"&&(this.sparkleDotTexture=zt(this.maxAnisotropy)),!this.sparkleDotTexture)return;for(;this.ejectSparks.length>=48;){const c=this.ejectSparks.shift();this.cubeGroup.remove(c.sprite)}const i=new D(o),r=new D("#FFE28A"),n=Math.max(0,Math.min(.65,(this.overdriveCurrent-.3)*.95));for(let c=0;c<t;c++){const h=c%3===0?K.clone():i.clone().lerp(r,n).multiplyScalar(1.2+this.overdriveCurrent*.25),u=new ht({map:this.sparkleDotTexture,color:h,toneMapped:!1,transparent:!0,opacity:.95,blending:X,depthWrite:!1});this.disposableMaterials.push(u);const m=new ut(u),p=(c/Math.max(1,t)-.5)*1.4,v=(c*7%5-2)*.25,f=e.basePos.clone().addScaledVector(e.normalVec,e.baseZOffset+.08).addScaledVector(e.rightVec,p*.14).addScaledVector(e.upVec,v*.14);m.position.copy(f);const g=.075+c%3*.028;m.scale.set(g,g,1),this.cubeGroup.add(m);const F=e.dirVec.clone().multiplyScalar((2.1+c%4*.45)*a).addScaledVector(e.normalVec,(.9+c%2*.4)*a).addScaledVector(e.rightVec,p*.95).addScaledVector(e.upVec,v*.85);this.ejectSparks.push({sprite:m,mat:u,vel:F,baseScale:g,life:0,maxLife:.34+c%3*.07})}}spawnNeutralShatterSparks(e,t){if(!this.sparkleDotTexture&&typeof document<"u"&&(this.sparkleDotTexture=zt(this.maxAnisotropy)),!!this.sparkleDotTexture){for(;this.ejectSparks.length>=60;){const o=this.ejectSparks.shift();this.cubeGroup.remove(o.sprite)}for(let o=0;o<4;o++){const a=new ht({map:this.sparkleDotTexture,color:o===0?K.clone():t.clone().multiplyScalar(1.35),toneMapped:!1,transparent:!0,opacity:.95,blending:X,depthWrite:!1});this.disposableMaterials.push(a);const i=new ut(a),r=o/4*Math.PI*2+.35,n=e.rightVec.clone().multiplyScalar(Math.cos(r)).addScaledVector(e.upVec,Math.sin(r));i.position.copy(e.basePos).addScaledVector(e.normalVec,.08).addScaledVector(n,e.cellStep*.16);const c=.072+o%2*.025;i.scale.set(c,c,1),this.cubeGroup.add(i);const h=e.shatterVel.clone().multiplyScalar(.55).addScaledVector(n,1.35).addScaledVector(e.normalVec,1.05);this.ejectSparks.push({sprite:i,mat:a,vel:h,baseScale:c,life:0,maxLife:.28+o%2*.06})}}}animateNeutralTap(e){const t=this.neutrals.get(e);!t||t.state!=="attached"||(t.tapTime=0)}animateNeutralSweep(e,t){var r;const o=this.plates.get(e),a=o?o.dirVec:new b(1,0,0),i=o?o.rimBaseColor.clone().lerp(K,.2):new D(((r=this.theme)==null?void 0:r.corePrimary)??"#2EEBFF");t.forEach((n,c)=>{const h=this.neutrals.get(n);h&&(h.state="removed",h.revealTime=-1,h.undoTime=-1,h.tapTime=-1,h.shatterTime=0,h.shatterDelay=.028+c*.046,h.shatterDuration=.3,h.shatterVel.copy(a).multiplyScalar(3.2).addScaledVector(h.normalVec,2.1),h.shatterSpinAxis.copy(h.normalVec).cross(a),h.shatterSpinAxis.lengthSq()<1e-4?h.shatterSpinAxis.copy(h.rightVec):h.shatterSpinAxis.normalize(),h.shatterColor.copy(i),h.shatterSparksSpawned=!1)}),t.length>0&&(this.corePulseBoost=Math.min(1,this.corePulseBoost+.32+t.length*.14))}animateNeutralBurst(e){e.forEach((t,o)=>{const a=this.neutrals.get(t);if(!a)return;a.state="removed",a.revealTime=-1,a.undoTime=-1,a.tapTime=-1,a.shatterTime=0,a.shatterDelay=.02+o*.024,a.shatterDuration=.34;const i=a.basePos.clone().sub(a.normalVec.clone().multiplyScalar(a.basePos.dot(a.normalVec)));i.lengthSq()<1e-4&&i.copy(a.rightVec),i.normalize(),a.shatterVel.copy(a.normalVec).multiplyScalar(2.9).addScaledVector(i,1.1),a.shatterSpinAxis.copy(a.normalVec).cross(i),a.shatterSpinAxis.lengthSq()<1e-4?a.shatterSpinAxis.copy(a.rightVec):a.shatterSpinAxis.normalize();const r=this.theme?this.theme.facePalette[a.face]:"#2EEBFF";a.shatterColor.set(r).lerp(K,.25),a.shatterSparksSpawned=!1}),e.length>0&&(this.corePulseBoost=Math.min(1,this.corePulseBoost+.55))}animateNeutralUndo(e){for(const t of e){const o=this.neutrals.get(t);o&&(o.state="attached",o.shatterTime=-1,o.shatterDelay=0,o.revealTime=-1,o.tapTime=-1,o.undoTime=0,o.group.visible=!0,o.group.scale.setScalar(1),o.group.rotation.setFromRotationMatrix(new Fe().makeBasis(o.rightVec,o.upVec,o.normalVec)),o.tileMat.color.copy(o.baseColor),o.tileMat.emissive.copy(mo),o.tileMat.emissiveIntensity=0,o.tileMat.transparent=!1,o.tileMat.opacity=1,o.tileMat.needsUpdate=!0)}}spawnRadialSparks(e,t,o,a){if(!this.sparkleDotTexture&&typeof document<"u"&&(this.sparkleDotTexture=zt(this.maxAnisotropy)),!this.sparkleDotTexture)return;for(;this.ejectSparks.length>=64;){const r=this.ejectSparks.shift();this.cubeGroup.remove(r.sprite)}const i=new D(o);for(let r=0;r<t;r++){const n=new ht({map:this.sparkleDotTexture,color:r%3===0?K.clone():i.clone().multiplyScalar(1.3),toneMapped:!1,transparent:!0,opacity:.98,blending:X,depthWrite:!1});this.disposableMaterials.push(n);const c=r/Math.max(1,t)*Math.PI*2+r%2*.22,h=e.rightVec.clone().multiplyScalar(Math.cos(c)).addScaledVector(e.upVec,Math.sin(c)),u=new ut(n);u.position.copy(e.basePos).addScaledVector(e.normalVec,e.baseZOffset+.09).addScaledVector(h,e.cellStep*.14);const m=.072+r%3*.024;u.scale.set(m,m,1),this.cubeGroup.add(u);const p=h.multiplyScalar((1.65+r%3*.45)*a).addScaledVector(e.normalVec,(1.1+r%2*.45)*a);this.ejectSparks.push({sprite:u,mat:n,vel:p,baseScale:m,life:0,maxLife:.3+r%3*.06})}}spawnFaceRing(e,t,o){const a=(o==null?void 0:o.thetaLength)??Math.PI*2,i=e.cellStep*.26,r=e.cellStep*.36,n=(o==null?void 0:o.thetaLength)===void 0?gs(r*.8,r*1.1):new ua(i,r,28,1,o.startAngle??0,a),c=new U({color:new D(t).multiplyScalar(1.35),toneMapped:!1,transparent:!0,opacity:.96,vertexColors:(o==null?void 0:o.thetaLength)===void 0,blending:X,side:He,depthWrite:!1}),h=new k(n,c),u=new Fe().makeBasis(e.rightVec,e.upVec,e.normalVec);h.quaternion.setFromRotationMatrix(u),h.position.copy(e.basePos).addScaledVector(e.normalVec,e.baseZOffset+.085),h.renderOrder=11,this.cubeGroup.add(h),this.moduleRings.push({mesh:h,geo:n,mat:c,baseScale:.68,endScale:(o==null?void 0:o.endScale)??1.65,spinSpeed:(o==null?void 0:o.spinSpeed)??0,life:0,maxLife:(o==null?void 0:o.maxLife)??.34})}spawnCrystalShards(e,t,o,a){this.sharedShardGeo||(this.sharedShardGeo=new Ya(.052,0),this.disposableGeometries.push(this.sharedShardGeo));const i=new D(o),r=new D(a);for(let n=0;n<t;n++){const c=new it({color:i,emissive:r,emissiveIntensity:1.4,roughness:.12,metalness:.25,clearcoat:.9,transparent:!0,opacity:.96,toneMapped:!1}),h=new k(this.sharedShardGeo,c),u=n/Math.max(1,t)*Math.PI*2+.25,m=e.rightVec.clone().multiplyScalar(Math.cos(u)).addScaledVector(e.upVec,Math.sin(u));h.position.copy(e.basePos).addScaledVector(e.normalVec,e.baseZOffset+.09).addScaledVector(m,e.cellStep*(.12+n%2*.14));const p=.72+n%3*.28;h.scale.set(p*.8,p*1.25,p*.7),h.renderOrder=10,this.cubeGroup.add(h);const v=m.multiplyScalar(1.35+n%3*.42).addScaledVector(e.normalVec,1.55+n%2*.55),f=new b(Math.cos(u*1.7),Math.sin(u*2.3),.65).normalize();this.frostShards.push({mesh:h,mat:c,vel:v,spinAxis:f,baseScale:p,life:0,maxLife:.44+n%3*.07})}}spawnEnergyArc(e,t,o,a=.42){const i=e.basePos.clone().addScaledVector(e.normalVec,e.baseZOffset+.1),r=t.basePos.clone().addScaledVector(t.normalVec,t.baseZOffset+.1),n=i.clone().add(r).multiplyScalar(.5),c=e.normalVec.clone().add(t.normalVec);c.lengthSq()>.01&&(c.normalize(),n.addScaledVector(c,.52));const h=1.62;n.length()<h&&(n.lengthSq()<.01&&n.copy(e.rightVec),n.normalize().multiplyScalar(h));const u=14,m=new Float32Array((u+1)*3),p=new ue;p.setAttribute("position",new ke(m,3));const v=new ja({color:new D(o).multiplyScalar(1.4),toneMapped:!1,transparent:!0,opacity:1,blending:X,depthWrite:!1}),f=new Ua(p,v);f.renderOrder=12,this.cubeGroup.add(f);let g=null,F=null;!this.sparkleDotTexture&&typeof document<"u"&&(this.sparkleDotTexture=zt(this.maxAnisotropy)),this.sparkleDotTexture&&(F=new ht({map:this.sparkleDotTexture,color:K.clone().multiplyScalar(1.5),toneMapped:!1,transparent:!0,opacity:1,blending:X,depthWrite:!1}),g=new ut(F),g.position.copy(i),g.scale.set(.24,.24,1),g.renderOrder=13,this.cubeGroup.add(g)),this.moduleArcs.push({line:f,geo:p,mat:v,orb:g,orbMat:F,start:i,control:n,end:r,jitterAmp:.065,life:0,maxLife:a})}animateArmorCrack(e){const t=this.plates.get(e);t&&(t.armorCrackTime=0,t.unlockTime=0,this.corePulseBoost=Math.min(1,this.corePulseBoost+.28),this.spawnRadialSparks(t,14,"#FFD66E",.95),this.spawnCrystalShards(t,6,"#B8C2D0","#8C97A8"),this.spawnFaceRing(t,"#E6EDF6",{endScale:1.55,maxLife:.28}))}animateArmorRestore(e){const t=this.plates.get(e);!t||!t.armorOverlayMesh||!t.armorOverlayMat||(t.armorCrackTime=-1,t.armorOverlayMesh.visible=!0,t.armorOverlayMesh.scale.setScalar(1),t.armorOverlayMat.opacity=1)}getShowState(){return{open:this.coreWakeCurrent,heat:this.isShowOn()?this.matterClock.heat.value:0,flash:this.flash}}heartScale(){return this.victoryTime<0?1:this.victoryTime<at?I.lerp(1,us,Ue(this.victoryTime/at)):I.lerp(us,b0,gt(Math.min(1,(this.victoryTime-at)/.34)))}spawnVictoryDebris(){var o;const[e,t]={magma:["#1A1210","#FF4A0A"],shadow:["#0C0814","#7A2BFF"],ice:["#DDF6FF","#2FB4FF"],chrono:["#8A5A1C","#FF9A2E"],silver:["#C9D3DD","#5FC0F5"],gold:["#D99A22","#FFB52E"],platinum:["#8FC7B8","#2FE0AE"],diamond:["#F2FBFF","#5FC0FF"],master:["#C98A2E","#9A3CFF"],titanium:["#9AA6BC","#6F92FF"],amber:["#E07A10","#FFA62E"],neon:["#0A1C26","#22D8F0"],jungle:["#7A5220","#B8F04A"],prism:["#FFFFFF","#B79CFF"],galaxy:["#1A1440","#8FA0FF"]}[((o=this.theme)==null?void 0:o.show)??"magma"];this.sharedShardGeo||(this.sharedShardGeo=new Ya(.052,0),this.disposableGeometries.push(this.sharedShardGeo));for(let a=0;a<26;a+=1){const i=new it({color:e,emissive:t,emissiveIntensity:.7,roughness:.5,transparent:!0}),r=new k(this.sharedShardGeo,i),n=new b(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize(),c=.8+Math.random()*1.7;r.position.copy(n).multiplyScalar(.95),r.renderOrder=10,this.cubeGroup.add(r),this.frostShards.push({mesh:r,mat:i,vel:n.clone().multiplyScalar(2.4+Math.random()*2.6),spinAxis:n.clone().cross(new b(.3,1,.2)).normalize(),baseScale:c,life:0,maxLife:.7+Math.random()*.5})}}isShowOn(){return this.skinFx&&!this.reducedFx}placeShow(e){const t=this.cubeGroup.quaternion;this.showSpot.copy(e.group.position).applyQuaternion(t),this.showDir.copy(e.dirVec).applyQuaternion(t),this.showNormal.copy(e.normalVec).applyQuaternion(t)}animatePush(e){var i,r,n,c;const t=this.plates.get(e);if(!t)return;this.attachedDefs.delete(e),t.state="removed",t.revealTime=-1,t.undoTime=-1,t.blockedTime=-1,t.highlightTime=-1,t.wallHitTime=-1,t.armorCrackTime=-1,t.ejectTime=0,t.ejectDelay=0,t.ejectDuration=ds,t.ejectSpin=ms,t.isTaken=!1,t.tileMat.transparent||(t.tileMat.transparent=!0,t.tileMat.needsUpdate=!0),this.show&&this.isShowOn()&&(this.placeShow(t),this.show.ignite(this.showSpot,this.showDir,this.showNormal,t.cellStep,this.overdriveCurrent),(((i=this.theme)==null?void 0:i.show)==="ice"||((r=this.theme)==null?void 0:r.show)==="diamond")&&this.spawnCrystalShards(t,7,"#DDF6FF","#3FC6FF"));const o=4.5+t.cellStep*1.35+this.overdriveCurrent*.85;t.ejectVel.copy(t.dirVec).multiplyScalar(o).addScaledVector(t.normalVec,.72),t.ejectSpinAxis.copy(t.normalVec).cross(t.dirVec).normalize();const a=t.def.turbo?((n=this.theme)==null?void 0:n.turboColor)??Ht:((c=this.theme)==null?void 0:c.corePrimary)??"#2EEBFF";if(this.spawnDirectionalSparks(t,7+Math.round(this.overdriveCurrent*8),a,1+this.overdriveCurrent*.36),!this.reducedFx&&this.overdriveCurrent>=.45){this.spawnDirectionalSparks(t,4+Math.round(this.overdriveCurrent*4),"#FFFFFF",1.35+this.overdriveCurrent*.35);const h=t.cellStep*(1.25+this.overdriveCurrent*.9),u=new Te(.055,.055,h),m=new U({color:new D(a).multiplyScalar(1.5),toneMapped:!1,transparent:!0,opacity:.78,blending:X,depthWrite:!1}),p=new k(u,m);p.position.copy(t.group.position).addScaledVector(t.dirVec,h*.45).addScaledVector(t.normalVec,.06),p.quaternion.setFromUnitVectors(new b(0,0,1),t.dirVec),p.renderOrder=11,this.cubeGroup.add(p),this.moduleRings.push({mesh:p,geo:u,mat:m,baseScale:1,endScale:1.45,spinSpeed:0,life:0,maxLife:.24})}if(!this.reducedFx&&this.victoryTime<0){const h=.56+this.overdriveCurrent*.24;this.recoilScratch.copy(t.dirVec).applyQuaternion(this.cubeGroup.quaternion),this.recoilVel.addScaledVector(this.recoilScratch,-h),this.recoilScratch.copy(t.normalVec).applyQuaternion(this.cubeGroup.quaternion),this.recoilVel.addScaledVector(this.recoilScratch,-.14)}this.fresnelPulse=Math.min(1.4,this.fresnelPulse+.44),this.refreshCoreTarget(),this.refreshEnergyLockStates()}animateUndo(e,t=1){var i,r,n,c;const o=this.plates.get(e);if(!o)return;const a=(i=this.theme)!=null&&i.isLightSurface?o.rimBaseColor.clone():o.rimBaseColor.clone().lerp(K,.25);this.attachedDefs.set(e,o.def),o.state="attached",o.ejectTime=-1,o.revealTime=-1,o.undoTime=0,o.energyUnlockTime=-1,o.armorCrackTime=-1,o.group.visible=!0,o.group.scale.setScalar(1),o.menuGlowMat&&(o.menuGlowMat.opacity=0),o.tileMat.transparent=!1,o.tileMat.opacity=1,o.tileMat.needsUpdate=!0,o.arrowMat.opacity=1,o.arrowMat.emissive.copy(a),o.arrowMat.emissiveIntensity=((r=this.theme)==null?void 0:r.arrowEmissiveIntensity)??1.15,o.rimMat.opacity=((n=this.theme)==null?void 0:n.rimOpacity)??.34,o.trailMat.opacity=0,o.keyBadgeMat&&(o.keyBadgeMat.opacity=1),o.turboMat&&(o.turboMat.opacity=1),o.turboLightMat&&(o.turboLightMat.opacity=.9),o.armorOverlayMesh&&o.armorOverlayMat&&(o.armorOverlayMesh.visible=t>1,o.armorOverlayMesh.scale.setScalar(1),o.armorOverlayMat.opacity=t>1?1:0),o.bumperMat&&(o.bumperMat.opacity=1),o.bumperCoreMat&&(o.bumperCoreMat.opacity=.96),o.bumperArcMat&&(o.bumperArcMat.opacity=1),o.bumperGlowMat&&(o.bumperGlowMat.opacity=Ot),(c=o.skinWall)==null||c.setOpacity(1),this.refreshCoreTarget(),this.refreshEnergyLockStates()}animateBlocked(e,t,o,a){const i=this.plates.get(e);i&&(i.blockedTime=0);const r=this.plates.get(t);r&&(o?r.wallHitTime=0:r.highlightTime=0,i&&this.showImpactBeam(i,r,o))}showImpactBeam(e,t,o){if(!this.impactBeam||!this.impactBeamMat){const n=new Te(.018,1,.008),c=new U({color:"#ff765f",transparent:!0,opacity:.75,depthWrite:!1});this.disposableGeometries.push(n),this.disposableMaterials.push(c),this.impactBeam=new k(n,c),this.impactBeamMat=c,this.impactBeam.renderOrder=10,this.cubeGroup.add(this.impactBeam)}const a=o?ot*.5-e.basePos.dot(e.dirVec):t.basePos.clone().sub(e.basePos).dot(e.dirVec)-e.cellStep*.45,i=Math.max(.04,a),r=e.normalVec.clone().cross(e.dirVec).normalize();this.impactBeam.quaternion.setFromRotationMatrix(new Fe().makeBasis(e.dirVec,r,e.normalVec)),this.impactBeam.position.copy(e.basePos).addScaledVector(e.dirVec,i).addScaledVector(e.normalVec,e.baseZOffset*2+.025),this.impactBeam.scale.set(1,e.cellStep*.58,1),this.impactBeam.visible=!0,this.impactBeamMat.opacity=.75,this.impactBeamTime=0}getTileCameraHint(e){const t=this.plates.get(e);if(!t)return{facingCamera:!0,side:"droite"};const o=t.normalVec.clone().applyQuaternion(this.cubeGroup.quaternion).normalize(),a=o.z>=.25;if(Math.abs(o.x)<.18&&Math.abs(o.y)<.18&&o.z<0)return{facingCamera:a,side:"arriere"};const i=Math.abs(o.x)>=Math.abs(o.y)?o.x>=0?"droite":"gauche":o.y>=0?"haut":"bas";return{facingCamera:a,side:i}}startMorphTransition(e){this.morphPhase="out",this.morphTime=0,this.onMorphMidpoint=e}startRevealScale(){this.morphPhase="in",this.morphTime=0,this.cubeGroup.scale.setScalar(.86),this.cubeGroup.rotateY(-Vs)}animateUnlock(e){for(const t of e){const o=this.plates.get(t);o&&(o.unlockTime=0)}}animateEnergyUnlock(e,t){var a;const o=t?this.plates.get(t):void 0;for(const i of e){const r=this.plates.get(i);if(r&&r.lockOverlayMesh&&r.lockOverlayMat){r.energyUnlockTime=0,r.lockOverlayMesh.visible=!0,r.lockOverlayMat.opacity=1,r.unlockTime=0;const n=(a=r.def.energyLink)==null?void 0:a.pairId,c=ia[n??1];o&&this.spawnEnergyArc(o,r,c,.44),this.spawnRadialSparks(r,12,c,.95),this.spawnFaceRing(r,c,{endScale:1.7,maxLife:.38})}}e.length>0&&(this.corePulseBoost=Math.min(1,this.corePulseBoost+.35))}animateTurbo(e,t){var i;const o=this.plates.get(e);if(!o)return;this.animatePush(e),o.ejectVel.addScaledVector(o.dirVec,2.6);const a=new b().crossVectors(o.normalVec,o.dirVec);t.forEach((r,n)=>{var h;const c=this.plates.get(r);c&&(this.animatePush(r),c.isTaken=!0,c.ejectDelay=.028*(n+1),c.ejectDuration=.52,c.ejectSpin=6+Math.random()*6,c.ejectVel.copy(o.ejectVel).addScaledVector(o.dirVec,.7*(n+1)).addScaledVector(o.normalVec,.5+Math.random()*1.9).addScaledVector(a,(Math.random()-.5)*3.4),c.ejectSpinAxis.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),this.spawnRadialSparks(c,8,((h=this.theme)==null?void 0:h.turboColor)??Ht,1.15))}),this.spawnFaceRing(o,((i=this.theme)==null?void 0:i.turboColor)??Ht,{endScale:1.9,maxLife:.34}),this.corePulseBoost=Math.min(1,this.corePulseBoost+.32)}animateThaw(e){for(const t of e){const o=this.plates.get(t);o&&o.frozenOverlayMesh&&o.frozenOverlayMat&&(o.thawTime=0,o.frozenOverlayMesh.visible=!0,o.frozenOverlayMat.opacity=1,o.unlockTime=0,this.spawnCrystalShards(o,8,"#B8F6FF","#4BE8FF"),this.spawnRadialSparks(o,10,"#8CF4FF",.82),this.spawnFaceRing(o,"#A6F7FF",{endScale:1.62,maxLife:.36}))}e.length>0&&(this.corePulseBoost=Math.min(1,this.corePulseBoost+.25))}animatePivot(e){const t=this.plates.get(e);t&&(t.pivotTime=0,t.pivotStartAngle=t.arrowMesh.rotation.z,t.pivotTargetAngle=po(t.def.dir),t.highlightTime=0,this.spawnFaceRing(t,"#FFE082",{thetaLength:Math.PI*1.35,startAngle:t.pivotStartAngle,spinSpeed:-11.5,endScale:1.5,maxLife:.28}),this.spawnRadialSparks(t,8,"#FFE082",.72))}animateFaceComplete(e){var o;const t=this.faceBorders.get(e);if(t&&(t.completed=!0,t.pulseTime=0,this.fresnelPulse=Math.min(1.5,this.fresnelPulse+.95),this.corePulseBoost=Math.max(this.corePulseBoost,.72),!this.reducedFx)){const a=De[e],i=new b(...a.right),r=new b(...a.up),n=new b(...a.normal),c=gs(.74,.9),h=new D(((o=this.theme)==null?void 0:o.corePrimary)??"#2EEBFF").multiplyScalar(1.4),u=new U({color:h,toneMapped:!1,transparent:!0,opacity:.9,vertexColors:!0,blending:X,side:He,depthWrite:!1}),m=new k(c,u);m.quaternion.setFromRotationMatrix(new Fe().makeBasis(i,r,n)),m.position.copy(n).multiplyScalar(.96),m.renderOrder=11,this.cubeGroup.add(m),this.moduleRings.push({mesh:m,geo:c,mat:u,baseScale:1,endScale:1.5,spinSpeed:0,life:0,maxLife:.42})}}animateComboTierUp(e){if(e==="none")return;const t=e!=="combo"&&e!=="overdrive";this.fresnelPulse=Math.min(1.6,this.fresnelPulse+(t?1.35:.95)),this.corePulseBoost=Math.max(this.corePulseBoost,t?1:.7)}setFlashingWall(e){this.flashingWallId=e}setIdleHintTile(e){this.idleHintTileId=e}flashMenuTile(e,t){const o=this.plates.get(e);o!=null&&o.menuGlowMat&&(o.menuGlowMat.opacity=t?1:0)}getTileCorners(e){const t=this.plates.get(e);if(!t||t.state!=="attached")return[];const o=t.cellStep*.47;return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,i])=>this.cubeGroup.localToWorld(t.basePos.clone().addScaledVector(t.rightVec,a*o).addScaledVector(t.upVec,i*o).addScaledVector(t.normalVec,t.baseZOffset*2)))}getCubeCorners(){const e=ot*.5+.06;return[0,1,2,3,4,5,6,7].map(t=>this.cubeGroup.localToWorld(new b(t&1?e:-e,t&2?e:-e,t&4?e:-e)))}getTileWorldPosition(e){const t=this.plates.get(e);if(!t||t.state!=="attached")return null;const o=new b;return t.group.getWorldPosition(o),o}animateVictory(){this.victoryTime=0,this.burstSpawned=!1,this.idleHintTileId=null,this.coreWakeTarget=1}setPressedTile(e){this.pressedTileId=e}getLeavingMaterials(){return[...this.plates.values(),...this.neutrals.values()].map(e=>e.tileMat)}getRaycastTargets(){const e=[];for(const t of this.plates.values())t.state==="attached"&&e.push({mesh:t.tileMesh,tileId:t.id,localNormal:t.localNormal});for(const t of this.neutrals.values())t.state==="attached"&&e.push({mesh:t.tileMesh,tileId:t.id,localNormal:t.localNormal});return e}getRaycastOccluders(){return this.occluders}update(e){var f,g,F,y,M,x,C,P,A,V,q,j,ae,$,J,se,Re,Ve;const t=Math.min(.05,e);if(this.idleTime+=t,this.turboLight&&!this.reducedFx&&(this.turboLight.alphaMap.offset.x=-(this.idleTime*.62%1)),this.morphPhase==="out"){this.morphTime+=t;const l=Math.min(1,this.morphTime/this.morphOutDuration);if(this.cubeGroup.scale.setScalar(I.lerp(1,.72,de(l))),this.cubeGroup.rotateY(t*(5.2+l*6.5)),this.cubeGroup.rotateX(t*1.8),l>=1){this.morphPhase="none";const w=this.onMorphMidpoint;this.onMorphMidpoint=null,w==null||w()}}else if(this.morphPhase==="in"){const l=Math.min(1,this.morphTime/this.morphInDuration);this.morphTime+=t;const w=Math.min(1,this.morphTime/this.morphInDuration);this.cubeGroup.scale.setScalar(I.lerp(.72,1,gt(w))),this.cubeGroup.rotateY(Vr(l,w)),w>=1&&(this.cubeGroup.scale.setScalar(1),this.morphPhase="none")}if(this.coreWakeCurrent=I.lerp(this.coreWakeCurrent,this.coreWakeTarget,1-Math.exp(-6.5*t)),this.overdriveCurrent=I.lerp(this.overdriveCurrent,this.overdriveTarget,1-Math.exp(-5*t)),this.matterClock.time.value=this.idleTime,this.matterClock.heat.value=this.victoryTime>=0?1:Math.min(1,this.overdriveCurrent),this.heartOpen.value=this.coreWakeCurrent,this.gearSpin.value+=t*(.22+this.coreWakeCurrent*.25+this.matterClock.heat.value*1.5),this.flash*=Math.exp(-3.4*t),this.heartMesh&&this.heartMesh.scale.setScalar(this.heartScale()),this.show&&this.isShowOn()&&this.show.update(t,this.victoryTime>=0?0:this.overdriveCurrent),this.corePulseBoost*=Math.exp(-5.5*t),this.corePulseBoost<.004&&(this.corePulseBoost=0),this.fresnelPulse*=Math.exp(-6.2*t),this.fresnelPulse<.004&&(this.fresnelPulse=0),this.victoryTime>=0)this.recoilOffset.set(0,0,0),this.recoilVel.set(0,0,0);else if(!this.reducedFx&&(this.recoilOffset.lengthSq()>1e-7||this.recoilVel.lengthSq()>1e-7)){this.recoilVel.x+=(-240*this.recoilOffset.x-26*this.recoilVel.x)*t,this.recoilVel.y+=(-240*this.recoilOffset.y-26*this.recoilVel.y)*t,this.recoilVel.z+=(-240*this.recoilOffset.z-26*this.recoilVel.z)*t,this.recoilOffset.addScaledVector(this.recoilVel,t);const w=.055;this.recoilOffset.lengthSq()>w*w&&this.recoilOffset.setLength(w),this.cubeGroup.position.copy(this.recoilOffset)}else this.cubeGroup.position.lengthSq()>0&&(this.recoilOffset.set(0,0,0),this.recoilVel.set(0,0,0),this.cubeGroup.position.set(0,0,0));this.fresnelFlowMat&&(this.fresnelFlowMat.uniforms.uTime.value=this.idleTime,this.fresnelFlowMat.uniforms.uOverdrive.value=this.overdriveCurrent,this.fresnelFlowMat.uniforms.uPulse.value=this.fresnelPulse,this.fresnelFlowMat.uniforms.uOpacity.value=this.reducedFx?.14:.22+this.coreWakeCurrent*.28+this.overdriveCurrent*.22);const o=this.victoryTime>=0,a=o&&this.victoryTime<at,i=o?Math.max(0,this.victoryTime-at):0;if(this.tesseractPlasmaTexture){const l=a?4.5:o?1.8:.85+this.overdriveCurrent*1.15;this.tesseractPlasmaTexture.offset.x=(this.tesseractPlasmaTexture.offset.x+t*.055*l)%1,this.tesseractPlasmaTexture.offset.y=(this.tesseractPlasmaTexture.offset.y+t*.032*l)%1}if(this.tesseractCoreGroup){const l=a?4.8:o?2.2:1+this.overdriveCurrent*1.35;this.tesseractCoreGroup.rotation.y+=t*.35*l,this.tesseractCoreGroup.rotation.x+=t*.18*l}if(this.tesseractStardust){const l=a?3.5:o?2:1+this.overdriveCurrent*1.4;this.tesseractStardust.rotation.y+=t*.14*l}if(this.luminousCubeMat&&this.luminousCubeMesh&&this.luminousEdgeMat){let l=1,w=.92,B=1.05;if(a){const S=this.victoryTime/at;l=I.lerp(1,.94,Ue(S)),w=I.lerp(.95,1.18,S),B=I.lerp(1.08,1.35,S),this.luminousCubeMat.emissiveIntensity=I.lerp(.82,1.5,S),this.luminousEdgeMat.opacity=.96,this.tesseractSolidCoreMat&&(this.tesseractSolidCoreMat.emissiveIntensity=I.lerp(1.2,2.1,S),this.tesseractSolidCoreMat.opacity=I.lerp(.9,1,S)),this.tesseractFlareMat&&(this.tesseractFlareMat.opacity=1),this.tesseractOuterHaloMat&&(this.tesseractOuterHaloMat.opacity=I.lerp(.32,.52,S)),this.tesseractInnerMat&&(this.tesseractInnerMat.opacity=I.lerp(.42,.72,S)),this.tesseractStardustMat&&(this.tesseractStardustMat.opacity=1),this.coreLight&&(this.coreLight.intensity=I.lerp(2.8,5.2,S))}else if(o){const S=Math.min(1,i/.88),L=S<.25?gt(S/.25):1;l=S<.25?I.lerp(.94,1.06,L):I.lerp(1.06,1,de((S-.25)/.75)),w=I.lerp(1.18,.94,de(S)),B=I.lerp(1.35,1.08,de(S)),this.luminousCubeMat.emissiveIntensity=I.lerp(1.5,.74,de(S)),this.luminousEdgeMat.opacity=I.lerp(.96,.82,de(S)),this.tesseractSolidCoreMat&&(this.tesseractSolidCoreMat.emissiveIntensity=I.lerp(2.1,1.1,de(S)),this.tesseractSolidCoreMat.opacity=I.lerp(1,.88,de(S))),this.tesseractFlareMat&&(this.tesseractFlareMat.opacity=I.lerp(1,.82,de(S))),this.tesseractOuterHaloMat&&(this.tesseractOuterHaloMat.opacity=I.lerp(.52,.26,de(S))),this.tesseractInnerMat&&(this.tesseractInnerMat.opacity=I.lerp(.72,.36,de(S))),this.coreLight&&(this.coreLight.intensity=Math.max(1.8,5.2*(1-S*.65)))}else{const S=Math.sin(this.idleTime*2.8)*.04,L=this.coreWakeCurrent,_=this.overdriveCurrent;w=.74+L*.38+_*.12+S*.35,B=.9+L*.32+_*.12+S*.35,this.tesseractSolidCoreMat&&(this.tesseractSolidCoreMat.emissiveIntensity=.55+L*.95+_*.3+this.corePulseBoost*.72+S,this.tesseractSolidCoreMat.opacity=.78+L*.2),this.luminousCubeMat.emissiveIntensity=.44+L*.72+_*.24+this.corePulseBoost*.52+S,this.luminousCubeMat.opacity=.46+L*.22,this.luminousEdgeMat.opacity=Math.min(.96,.7+L*.26+_*.08+this.corePulseBoost*.16),this.tesseractFlareMat&&(this.tesseractFlareMat.opacity=Math.min(.98,.56+L*.42+_*.08+this.corePulseBoost*.15)),this.tesseractOuterHaloMat&&(this.tesseractOuterHaloMat.opacity=Math.min(.46,.12+L*.26+_*.1+this.corePulseBoost*.14)),this.tesseractInnerMat&&(this.tesseractInnerMat.opacity=Math.min(.82,.16+L*.34+_*.15)),this.tesseractStardustMat&&(this.tesseractStardustMat.opacity=Math.min(1,.52+L*.46+_*.12)),this.coreLight&&(this.coreLight.intensity=1.15+L*2.4+_*1+this.corePulseBoost*1.85)}this.luminousCubeMesh.scale.setScalar(l),this.tesseractSolidCoreMesh&&this.tesseractSolidCoreMesh.scale.setScalar(l),this.tesseractFlareSprite&&this.tesseractFlareSprite.scale.set(w,w,1),this.tesseractOuterHaloSprite&&this.tesseractOuterHaloSprite.scale.set(B,B,1),this.tesseractInnerCube&&this.tesseractInnerCube.scale.setScalar(l)}const r=((f=this.theme)==null?void 0:f.isLightSurface)??!1,n=this.theme?new D(this.theme.corePrimary):M0,c=this.theme?new D(this.theme.plateMetalColor):new D("#DCE5F0"),h=r?mo.clone():new D(((g=this.theme)==null?void 0:g.coreDeep)??"#041E3A").multiplyScalar(.28),u=((F=this.theme)==null?void 0:F.rimOpacity)??.34,m=((y=this.theme)==null?void 0:y.arrowEmissiveIntensity)??1.15;for(const l of this.plates.values()){if(!l.group.visible)continue;if(l.ejectTime>=0){if(l.ejectDelay>0){l.ejectDelay-=t;continue}l.ejectTime+=t;const T=Math.min(1,l.ejectTime/l.ejectDuration),W=Ue(T)*.95+T*.65;l.group.position.copy(l.basePos).addScaledVector(l.ejectVel,W*.36),l.group.rotateOnWorldAxis(l.ejectSpinAxis,t*l.ejectSpin);const H=Math.max(0,1-Math.pow(T,1.35));if(l.group.scale.setScalar(Math.max(.05,1-T*.35)),l.tileMat.opacity=H,l.rimMat.opacity=.75*H,l.arrowMat.opacity=H,l.trailMat.opacity=l.isTaken?0:Math.sin(Math.min(1,T*1.4)*Math.PI)*(.82+this.overdriveCurrent*.18)*(1-T*.6),this.show&&this.isShowOn()){const te=(M=this.theme)!=null&&M.show?wa[this.theme.show].paint:0;te===1?l.tileMat.emissive.setRGB(.42,.1,1):te===2?l.tileMat.emissive.setRGB(.1,.55,1):te===4?l.tileMat.emissive.setRGB(.05,.85,.55):l.tileMat.emissive.setRGB(1,.16+.22*(1-T),.02),l.tileMat.emissiveIntensity=.35+1.5*Math.min(1,T*3.5),T<.8&&(this.placeShow(l),this.show.trail(this.showSpot,this.showDir,l.cellStep*(1-T*.4)))}l.keyBadgeMat&&(l.keyBadgeMat.opacity=H),l.lockOverlayMat&&(l.lockOverlayMat.opacity=0),l.armorOverlayMat&&(l.armorOverlayMat.opacity=0),l.turboMat&&(l.turboMat.opacity=H),l.turboLightMat&&(l.turboLightMat.opacity=.9*H),l.bumperMat&&(l.bumperMat.opacity=H),l.bumperCoreMat&&(l.bumperCoreMat.opacity=.96*H),l.bumperStripes&&(l.bumperStripes.material.opacity=H),l.bumperArcMat&&(l.bumperArcMat.opacity=H),l.bumperGlowMat&&(l.bumperGlowMat.opacity=Ot*H),(x=l.skinWall)==null||x.setOpacity(H),T>=1&&(l.ejectTime=-1,l.trailMat.opacity=0,l.group.visible=!1);continue}if(l.revealTime>=0){if(l.revealDelay>0){l.revealDelay=Math.max(0,l.revealDelay-t),l.group.scale.setScalar(.01);continue}l.revealTime+=t;const T=Math.min(1,l.revealTime/l.revealDuration);l.group.scale.setScalar(Math.max(.01,gt(T))),T>=1&&(l.group.scale.setScalar(1),l.revealTime=-1)}let w=0;if(l.undoTime>=0){l.undoTime+=t;const T=Math.min(1,l.undoTime/l.undoDuration);w=1-gt(T),T>=1&&(l.undoTime=-1,w=0)}let B=0,S=0;if(l.blockedTime>=0){l.blockedTime+=t;const T=.25;if(l.blockedTime>=T)l.blockedTime=-1;else{const W=l.blockedTime/T,H=W<.35?Math.sin(W/.35*(Math.PI/2)):Math.cos((W-.35)/.65*(Math.PI/2));B=Math.max(0,H)*l.cellStep*.24,S=Math.sin(W*Math.PI)}}let L=0,_=0,O=0;if(l.highlightTime>=0){l.highlightTime+=t;const T=.62;if(l.highlightTime>=T)l.highlightTime=-1;else{const W=l.highlightTime/T,H=Math.pow(Math.abs(Math.sin(W*Math.PI*2)),.8)*(1-W*.25);_=H*.72,O=H*.65,L=H*.08}}this.flashingWallId===l.id&&l.wallHitTime<0&&(l.wallHitTime=0);let G=0;if(l.wallHitTime>=0)if(l.wallHitTime+=t,l.wallHitTime>=ps)l.wallHitTime=-1;else{const T=l.wallHitTime/ps;G=(.5-.5*Math.cos(T*Math.PI*6))*(1-T*T*.6)}let ee=0,Le=0;if(l.unlockTime>=0){l.unlockTime+=t;const T=.34;if(l.unlockTime>=T)l.unlockTime=-1;else{const W=l.unlockTime/T,H=Math.sin(W*Math.PI);Le=H*.65,ee=H*.04}}const fe=this.idleHintTileId===l.id,$e=r?1:.5,E=fe?.5+.5*Math.sin(this.idleTime*5.2):0,ne=fe?l.cellStep*.095*E:0,ye=fe?.038*E:0,Pe=B+ne+w*l.cellStep*.7,Ze=L+ee+ye+w*.14-this.pressPlate(l,t);if(l.group.position.copy(l.basePos).addScaledVector(l.dirVec,Pe).addScaledVector(l.normalVec,Ze),l.energyUnlockTime>=0&&l.lockOverlayMesh&&l.lockOverlayMat){l.energyUnlockTime+=t;const T=.42;if(l.energyUnlockTime>=T)l.energyUnlockTime=-1,l.lockOverlayMat.opacity=0,l.lockOverlayMesh.scale.setScalar(1),l.lockOverlayMesh.visible=!1;else{const W=l.energyUnlockTime/T;l.lockOverlayMesh.scale.setScalar(I.lerp(1,1.24,de(W))),l.lockOverlayMat.opacity=Math.max(0,1-Ue(W))}}if(l.armorCrackTime>=0&&l.armorOverlayMesh&&l.armorOverlayMat){l.armorCrackTime+=t;const T=.28;if(l.armorCrackTime>=T)l.armorCrackTime=-1,l.armorOverlayMat.opacity=0,l.armorOverlayMesh.scale.setScalar(1),l.armorOverlayMesh.visible=!1;else{const W=l.armorCrackTime/T;l.armorOverlayMesh.scale.setScalar(I.lerp(1,1.28,de(W))),l.armorOverlayMat.opacity=Math.max(0,1-Ue(W))}}if(l.thawTime>=0&&l.frozenOverlayMesh&&l.frozenOverlayMat){l.thawTime+=t;const T=.3;if(l.thawTime>=T)l.thawTime=-1,l.frozenOverlayMat.opacity=0,l.frozenOverlayMesh.scale.setScalar(1),l.frozenOverlayMesh.visible=!1;else{const W=l.thawTime/T;l.frozenOverlayMesh.scale.setScalar(I.lerp(1,1.3,de(W))),l.frozenOverlayMat.opacity=Math.max(0,1-Ue(W))}}if(l.pivotTime>=0){l.pivotTime+=t;const T=.22;if(l.pivotTime>=T)l.pivotTime=-1,l.arrowMesh.rotation.z=l.pivotTargetAngle,l.arrowGroove.rotation.z=l.pivotTargetAngle,l.pivotOverlayMesh&&l.pivotOverlayMat&&(l.pivotOverlayMat.opacity=0,l.pivotOverlayMesh.visible=!1);else{const W=de(l.pivotTime/T),H=I.lerp(l.pivotStartAngle,l.pivotTargetAngle,W);l.arrowMesh.rotation.z=H,l.arrowGroove.rotation.z=H,l.pivotOverlayMesh&&l.pivotOverlayMat&&(l.pivotOverlayMesh.scale.setScalar(I.lerp(1,1.22,W)),l.pivotOverlayMat.opacity=Math.max(0,1-W))}}else if((C=l.pivotOverlayMesh)!=null&&C.visible){l.pivotOverlayMesh.rotation.z-=t*1.05;const T=Math.sin(this.idleTime*4.2+l.basePos.x*2)*.08;l.arrowMesh.rotation.z=l.pivotStartAngle+T,l.arrowGroove.rotation.z=l.pivotStartAngle+T}(P=l.frozenOverlayMesh)!=null&&P.visible&&l.frozenOverlayMat&&l.thawTime<0&&la(l.frozenOverlayMat,1+.22*Math.sin(this.idleTime*3.4+l.basePos.y*3.1)),l.keyBadgeMat&&((A=l.def.energyLink)==null?void 0:A.role)==="key"&&la(l.keyBadgeMat,1.04+.18*Math.sin(this.idleTime*5));const ve=!!((V=l.lockOverlayMesh)!=null&&V.visible&&l.energyUnlockTime<0),Ae=!!((q=l.armorOverlayMesh)!=null&&q.visible&&l.armorCrackTime<0),Ne=!!((j=l.frozenOverlayMesh)!=null&&j.visible&&l.thawTime<0),qe=!!((ae=l.pivotOverlayMesh)!=null&&ae.visible&&l.pivotTime<0),ge=r?"light":"dark";ve?l.tileMat.color.set(Wo.lock[ge]):Ae?l.tileMat.color.set(Wo.steel[ge]):Ne?l.tileMat.color.set(Wo.ice[ge]):l.tileMat.color.copy(c);const Se=ve||Ae||Ne||qe,Y=ve||Ae||Ne?null:this.carbonWeaveMap;if(l.tileMat.map!==Y&&(l.tileMat.map=Y,l.tileMat.needsUpdate=!0),O>0?l.tileMat.color.lerp(n,O*.28):S>0?l.tileMat.color.lerp(uo,S*.42):fe&&!Se&&l.tileMat.color.lerp(vs,(.32+E*.42)*$e),G>0&&l.bumperMat&&l.tileMat.color.lerp(l.bumperMat.color,G*(l.skinWall?.1:.42)),l.tileMat.emissive.copy(h),G>0&&l.bumperMat?l.tileMat.emissive.lerp(l.bumperMat.color,G*(l.skinWall?.15:.7)):S>0?l.tileMat.emissive.lerp(uo,S*.75):O>0?l.tileMat.emissive.lerp(n,O*.45):fe&&l.tileMat.emissive.lerp(vs,(Se?.2+E*.28:.35+E*.55)*$e),this.theme){const T=r?0:Math.sin(this.idleTime*2.4+l.basePos.x*2)*.008,W=r?0:.02;l.tileMat.emissiveIntensity=W+T+_*.65+Le*.7+(fe?(Se?.18+E*.32:.32+E*.55)*$e:0)+S*.65+G*.4}l.tileMat.opacity=1,l.arrowMat.opacity=1;const ie=r?l.rimBaseColor.clone():l.rimBaseColor.clone().lerp(K,.25);if(S>0&&ie.lerp(uo,S*.8),l.arrowMat.emissive.copy(ie),l.arrowMat.emissiveIntensity=m+Le*.8+E*.55+_*.65,l.rimMat.color.copy(l.rimBaseColor),r||l.rimMat.color.lerp(K,.28),S>0?l.rimMat.color.lerp(uo,S*.95):O>0?l.rimMat.color.lerp(K,O*.8):E>0&&l.rimMat.color.lerp(K,E*.5),l.rimMat.opacity=Math.min(.96,u+O*.6+E*.55+S*.62),l.bumperMat){const T=.45*Math.sin(this.idleTime*16+l.basePos.x*7+l.basePos.y*5);l.bumperMat.emissiveIntensity=2.65+T+_*2.2+G*3,l.bumperMat.opacity=1}if(l.bumperGlowMat&&(l.bumperGlowMat.opacity=Ot+(1-Ot)*G),($=l.skinWall)==null||$.setHit(G,l.wallHitTime<0||l.wallHitTime>fs?-1:l.wallHitTime/fs),(J=l.bumperStripes)!=null&&J.visible&&(l.bumperStripes.material.opacity=1,l.bumperStripes.material.color.setScalar(this.reducedFx?1:.8+.2*Math.sin(this.idleTime*3.4)+G)),l.bumperCoreMat&&(l.bumperCoreMat.opacity=.98),l.bumperArcGeo&&l.bumperArcMat){l.bumperArcMat.opacity=.95;const T=l.bumperArcGeo.getAttribute("position"),W=Math.floor(this.idleTime*22),H=l.basePos.x*31.7+l.basePos.y*17.3+W*13.1;for(let te=0;te<9;te+=1){const Q=te/8-.5,Ee=te===0||te===8,Ke=Ee?0:Math.sin(H+te*4.9)*.026,je=Ee?0:Math.cos(H*1.3+te*6.1)*.024;T.setXYZ(te,l.bumperArcBaseX+Ke,Q*l.bumperArcSpan,l.bumperArcBaseZ+je)}T.needsUpdate=!0}}const p=(se=this.theme)!=null&&se.show?.07:1.15;for(const l of this.neutrals.values()){if(!l.group.visible)continue;if(l.shatterTime>=0){if(l.shatterDelay>0){l.shatterDelay=Math.max(0,l.shatterDelay-t);const O=Math.max(0,1-l.shatterDelay*14);l.tileMat.emissive.copy(l.shatterColor),l.tileMat.emissiveIntensity=O*Math.min(.55,p);continue}l.shatterSparksSpawned||(l.shatterSparksSpawned=!0,l.tileMat.transparent||(l.tileMat.transparent=!0,l.tileMat.needsUpdate=!0),l.tileMat.emissive.copy(l.shatterColor),l.tileMat.emissiveIntensity=p,this.spawnNeutralShatterSparks(l,l.shatterColor)),l.shatterTime+=t;const S=Math.min(1,l.shatterTime/l.shatterDuration),L=Ue(S)*.75+S*.45;l.group.position.copy(l.basePos).addScaledVector(l.shatterVel,L*.3),l.group.rotateOnWorldAxis(l.shatterSpinAxis,t*6.5);const _=Math.max(0,1-Math.pow(S,1.25));l.group.scale.setScalar(Math.max(.05,1-S*.62)),l.tileMat.opacity=_,l.tileMat.emissiveIntensity=p*_,S>=1&&(l.shatterTime=-1,l.group.visible=!1);continue}if(l.revealTime>=0){if(l.revealDelay>0){l.revealDelay=Math.max(0,l.revealDelay-t),l.group.scale.setScalar(.01);continue}l.revealTime+=t;const S=Math.min(1,l.revealTime/l.revealDuration);l.group.scale.setScalar(Math.max(.01,gt(S))),S>=1&&(l.group.scale.setScalar(1),l.revealTime=-1)}let w=0;if(l.undoTime>=0){l.undoTime+=t;const S=Math.min(1,l.undoTime/l.undoDuration);w=(1-gt(S))*.14,S>=1&&(l.undoTime=-1,w=0)}let B=0;if(l.tapTime>=0){l.tapTime+=t;const S=.16;if(l.tapTime>=S)l.tapTime=-1,l.tileMat.emissiveIntensity=0;else{const L=l.tapTime/S,_=Math.sin(L*Math.PI);B=-.024*_,l.tileMat.emissive.copy(l.baseColor).lerp(K,.25),l.tileMat.emissiveIntensity=.25*_}}l.group.position.copy(l.basePos).addScaledVector(l.normalVec,w+B-this.pressPlate(l,t))}if(this.impactBeam&&this.impactBeamMat&&this.impactBeamTime>=0){this.impactBeamTime+=t;const l=this.impactBeamTime/.65;l>=1?(this.impactBeam.visible=!1,this.impactBeamTime=-1):this.impactBeamMat.opacity=.75*Math.sin(l*Math.PI)}if(this.edgeImpactMesh&&this.edgeImpactMat&&this.edgeImpactTime>=0){this.edgeImpactTime+=t;const l=.85;if(this.edgeImpactTime>=l)this.cubeGroup.remove(this.edgeImpactMesh),this.edgeImpactMesh=null,this.edgeImpactMat=null,this.edgeImpactTime=-1;else{const w=this.edgeImpactTime/l,B=Math.pow(Math.abs(Math.sin(w*Math.PI*3)),.7)*(1-w*.25);this.edgeImpactMat.opacity=.95*(1-w*.75)*(.45+B*.55),this.edgeImpactMesh.scale.setScalar(1+B*.14)}}for(const l of this.faceBorders.values())if(l.pulseTime>=0){l.pulseTime+=t;const w=.56;if(l.pulseTime<w){const B=l.pulseTime/w,S=Math.sin(B*Math.PI);l.mat.opacity=.24+S*.76,l.mat.emissiveIntensity=.55+S*1.9}else l.pulseTime=-1,l.mat.opacity=l.completed?.24:0,l.mat.emissiveIntensity=l.completed?.55:0}if(this.victoryTime>=0)if(this.victoryTime+=t,this.victoryTime<at){const l=this.victoryTime/at,w=.018*l;this.cubeGroup.position.set(Math.sin(this.victoryTime*110)*w,Math.cos(this.victoryTime*96)*w,0),this.cubeGroup.rotateY(t*(.65+l*2.4))}else{if(!this.burstSpawned){this.spawnCoreBurst();for(const L of this.faceBorders.values())L.completed=!0,L.pulseTime=0}const l=this.victoryTime-at,w=.36;if(l<w){const _=.072*(1-l/w);this.cubeGroup.position.set(Math.sin(l*78)*_,Math.cos(l*66)*_*.85,Math.sin(l*54)*_*.55)}else this.cubeGroup.position.set(0,0,0);if(this.morphPhase==="none")if(l<.42){const _=l/.42;this.cubeGroup.scale.setScalar(1+Math.sin(_*Math.PI)*.09)}else this.cubeGroup.scale.setScalar(1);const S=.65+3.2*Math.exp(-3.4*l);this.cubeGroup.rotateY(t*S)}if(this.plasmaWaveSprite&&this.plasmaWaveMat&&this.plasmaWaveLife>=0){this.plasmaWaveLife+=t;const l=.72;if(this.plasmaWaveLife>=l)this.burstGroup.remove(this.plasmaWaveSprite),this.plasmaWaveSprite=null,this.plasmaWaveMat=null,this.plasmaWaveLife=-1;else{const w=this.plasmaWaveLife/l,B=de(w),S=I.lerp(.95,4.6,B);this.plasmaWaveSprite.scale.set(S,S,1),this.plasmaWaveMat.opacity=.84*(1-w)}}for(let l=this.plasmaMotes.length-1;l>=0;l--){const w=this.plasmaMotes[l];if(w.life+=t,w.life>=w.maxLife)this.burstGroup.remove(w.sprite),this.plasmaMotes.splice(l,1);else{const B=w.life/w.maxLife,S=w.sprite.position.clone().cross(w.swirlAxis);w.sprite.position.addScaledVector(w.vel,t),w.sprite.position.addScaledVector(S,t*1.45*(1-B)),w.vel.multiplyScalar(Math.pow(.95,t*60));const L=w.baseScale*(1-B*.55);w.sprite.scale.set(L,L,1),w.mat.opacity=.92*Math.sin((1-B)*(Math.PI/2))}}for(let l=this.ejectSparks.length-1;l>=0;l--){const w=this.ejectSparks[l];if(w.life+=t,w.life>=w.maxLife)this.cubeGroup.remove(w.sprite),this.ejectSparks.splice(l,1);else{const B=w.life/w.maxLife;w.sprite.position.addScaledVector(w.vel,t),w.vel.multiplyScalar(Math.pow(.92,t*60));const S=w.baseScale*(1-B*.65);w.sprite.scale.set(S,S,1),w.mat.opacity=.96*(1-Ue(B))}}const v=new b;for(let l=this.moduleArcs.length-1;l>=0;l--){const w=this.moduleArcs[l];if(w.life+=t,w.life>=w.maxLife)this.cubeGroup.remove(w.line),w.geo.dispose(),w.mat.dispose(),w.orb&&this.cubeGroup.remove(w.orb),(Re=w.orbMat)==null||Re.dispose(),this.moduleArcs.splice(l,1);else{const B=w.life/w.maxLife,S=w.geo.getAttribute("position"),L=S.count,_=Math.floor(this.idleTime*28)*11.7+l*5.3;for(let O=0;O<L;O++){const G=O/(L-1),ee=1-G;if(v.set(ee*ee*w.start.x+2*ee*G*w.control.x+G*G*w.end.x,ee*ee*w.start.y+2*ee*G*w.control.y+G*G*w.end.y,ee*ee*w.start.z+2*ee*G*w.control.z+G*G*w.end.z),O>0&&O<L-1){const Le=Math.sin(G*Math.PI)*(1-B*.45),fe=w.jitterAmp*Le;v.x+=Math.sin(_+O*4.3)*fe,v.y+=Math.cos(_*1.2+O*5.7)*fe,v.z+=Math.sin(_*.8+O*6.1)*fe}S.setXYZ(O,v.x,v.y,v.z)}if(S.needsUpdate=!0,w.mat.opacity=B<.2?B/.2:Math.max(0,1-(B-.2)/.8),w.orb&&w.orbMat){const O=Math.min(1,de(Math.min(1,B/.65))),G=1-O;w.orb.position.set(G*G*w.start.x+2*G*O*w.control.x+O*O*w.end.x,G*G*w.start.y+2*G*O*w.control.y+O*O*w.end.y,G*G*w.start.z+2*G*O*w.control.z+O*O*w.end.z);const ee=.26*(1-B*.55);w.orb.scale.set(ee,ee,1),w.orbMat.opacity=Math.max(0,1-B*1.15)}}}for(let l=this.moduleRings.length-1;l>=0;l--){const w=this.moduleRings[l];if(w.life+=t,w.life>=w.maxLife)(Ve=w.mesh.parent)==null||Ve.remove(w.mesh),w.geo.dispose(),w.mat.dispose(),this.moduleRings.splice(l,1);else{const B=w.life/w.maxLife,S=I.lerp(w.baseScale,w.endScale,de(B));w.mesh.scale.setScalar(S),w.spinSpeed!==0&&w.mesh.rotateZ(t*w.spinSpeed),w.mat.opacity=.96*(1-Ue(B))}}for(let l=this.frostShards.length-1;l>=0;l--){const w=this.frostShards[l];if(w.life+=t,w.life>=w.maxLife)this.cubeGroup.remove(w.mesh),w.mat.dispose(),this.frostShards.splice(l,1);else{const B=w.life/w.maxLife;w.mesh.position.addScaledVector(w.vel,t),w.vel.multiplyScalar(Math.pow(.93,t*60)),w.mesh.rotateOnAxis(w.spinAxis,t*9.5);const S=w.baseScale*Math.max(.05,1-B*.78);w.mesh.scale.set(S*.8,S*1.25,S*.7),w.mat.opacity=.96*(1-Ue(B))}}}clear(){var e,t,o,a,i,r,n,c,h,u,m,p,v;for(this.cubeGroup.position.set(0,0,0),this.cubeGroup.scale.setScalar(1);this.cubeGroup.children.length>0;)this.cubeGroup.remove(this.cubeGroup.children[0]);for(;this.burstGroup.children.length>0;)this.burstGroup.remove(this.burstGroup.children[0]);for(const f of this.disposableGeometries)f.dispose();for(const f of this.disposableMaterials)f.dispose();for(const f of this.disposableTextures)f.dispose();(e=this.plateRimTexture)==null||e.dispose(),(t=this.trailTexture)==null||t.dispose(),(o=this.barrierGlowTexture)==null||o.dispose(),(a=this.coreHaloTexture)==null||a.dispose(),(i=this.tesseractCrystalTexture)==null||i.dispose(),(r=this.tesseractPlasmaTexture)==null||r.dispose(),(n=this.tesseractFlareTexture)==null||n.dispose(),(c=this.sparkleDotTexture)==null||c.dispose(),(h=this.turboLight)==null||h.map.dispose(),(u=this.turboLight)==null||u.alphaMap.dispose(),(m=this.carbonWeaveMap)==null||m.dispose(),(p=this.carbonWeaveBump)==null||p.dispose(),this.plateRimTexture=null,this.trailTexture=null,this.barrierGlowTexture=null,this.coreHaloTexture=null,this.tesseractCrystalTexture=null,this.tesseractPlasmaTexture=null,this.tesseractFlareTexture=null,this.sparkleDotTexture=null,this.turboLight=null,this.carbonWeaveMap=null,this.carbonWeaveBump=null,this.disposableGeometries=[],this.disposableMaterials=[],this.disposableTextures=[],this.plates.clear(),this.neutrals.clear(),this.attachedDefs.clear(),this.corePulseBoost=0,this.faceBorders.clear(),this.occluders=[],this.luminousCubeMesh=null,this.luminousCubeMat=null,this.luminousEdgeMat=null,this.tesseractSolidCoreMesh=null,this.tesseractSolidCoreMat=null,this.tesseractCoreGroup=null,this.tesseractInnerCube=null,this.tesseractInnerMat=null,this.tesseractStardust=null,this.tesseractStardustMat=null,this.tesseractFlareSprite=null,this.tesseractFlareMat=null,this.tesseractOuterHaloSprite=null,this.tesseractOuterHaloMat=null,this.ejectSparks=[];for(const f of this.moduleArcs)f.geo.dispose(),f.mat.dispose(),(v=f.orbMat)==null||v.dispose();this.moduleArcs=[];for(const f of this.moduleRings)f.geo.dispose(),f.mat.dispose();this.moduleRings=[];for(const f of this.frostShards)f.mat.dispose();this.frostShards=[],this.sharedShardGeo=null,this.heartMesh=null,this.flash=0,this.coreLight=null,this.fresnelFlowMat=null,this.fresnelPulse=0,this.recoilOffset.set(0,0,0),this.recoilVel.set(0,0,0),this.cubeGroup.position.set(0,0,0),this.plasmaWaveSprite=null,this.plasmaWaveMat=null,this.plasmaWaveLife=-1,this.edgeImpactMesh=null,this.edgeImpactMat=null,this.edgeImpactTime=-1,this.impactBeam=null,this.impactBeamMat=null,this.impactBeamTime=-1,this.plasmaMotes=[],this.idleHintTileId=null}dispose(){var e,t;this.clear(),(e=this.show)==null||e.points.removeFromParent(),(t=this.show)==null||t.dispose(),this.show=null}}const ai=[1,.85,.72,.6],Ko=ai.length-1,S0=40,T0=.5,ws=1.45,k0=250,C0=240,si=1e3/30,P0=5,A0=.85,ys=14,bs=s=>Math.abs(s-si)<=P0;class E0{constructor(){d(this,"step",0);d(this,"seen",0);d(this,"late",0);d(this,"steady",0);d(this,"calm",0);d(this,"quick",0);d(this,"probe",0);d(this,"slowInProbe",0);d(this,"hasProbed",!1);d(this,"isSaving",!1)}get scale(){return ai[this.step]}push(e,t){if(e>k0)return null;if(this.probe>0)return this.pushProbe(e);this.watchSaver(e,t);const o=e>(this.isSaving?Math.max(t,si):t)*ws;if(this.seen+=1,this.late+=o?1:0,this.steady+=bs(e)?1:0,this.calm=o?0:this.calm+1,this.seen<S0)return null;const a=this.late/this.seen>=T0,i=this.steady/this.seen>=A0;return this.seen=0,this.late=0,this.steady=0,!a||this.step===Ko?null:i&&!this.hasProbed?(this.hasProbed=!0,this.probe=ys,this.slowInProbe=0,this.step=Ko,this.scale):(this.step+=1,this.scale)}relax(){return this.step===0||this.probe>0||this.calm<C0?null:(this.step-=1,this.calm=0,this.scale)}pushProbe(e){return this.probe-=1,this.slowInProbe+=bs(e)?1:0,this.probe>0?null:(this.isSaving=this.slowInProbe/ys>=.6,this.step=this.isSaving?0:Ko-1,this.scale)}watchSaver(e,t){this.quick=e<=t*ws?this.quick+1:0,!(this.quick<60)&&(this.isSaving=!1,this.hasProbed=!1)}}const D0=1.3;function B0(s){return s<D0?{right:0,up:.14}:{right:Math.min(.2,.5-.49/s),up:0}}const Ms=24,R0=-2.9,I0=2.05,L0=2.5,z0=.7,G0=.55,O0=.45,Fs=.75,xs=.6;class H0{constructor(){d(this,"mesh");d(this,"plates",[]);d(this,"turn",0);d(this,"ending","none");d(this,"endingTime",0);d(this,"place",new Ti);this.mesh=new ki(new st(.3,.3,.06,2,.02),new Ct({roughness:.55,metalness:.1,transparent:!0}),Ms),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1,this.mesh.count=0,this.mesh.visible=!1}setColor(e,t){this.mesh.material.color.set(e),this.mesh.material.emissive.set(t)}add(){this.ending!=="none"&&this.clear(),this.plates.length>=Ms&&this.plates.shift();const e=this.plates.length>0?this.plates[this.plates.length-1].angle:0;this.plates.push({angle:e+2.39996,size:.75+Math.random()*.5,spin:new b(.4+Math.random(),.4+Math.random(),Math.random()),age:0})}burst(){this.end("burst")}drop(){this.end("drop")}clear(){this.plates=[],this.ending="none",this.mesh.count=0,this.mesh.visible=!1}end(e){this.plates.length===0||this.ending!=="none"||(this.ending=e,this.endingTime=0)}update(e){if(this.plates.length===0)return;if(this.turn+=e*G0,this.ending!=="none"&&(this.endingTime+=e,this.endingTime>=(this.ending==="burst"?Fs:xs))){this.clear();return}const t=this.ending==="none"?0:this.endingTime/(this.ending==="burst"?Fs:xs),o=this.ending==="burst"?1-(1-t)**3:0,a=this.ending==="drop"?t*t:0;this.plates.forEach((i,r)=>{i.age+=e;const n=i.angle+this.turn,c=1-(1-Math.min(1,i.age/O0))**3,h=(.55+.45*c)*(1+o*1.5),u=Math.sin(n);this.place.position.set(Math.cos(n)*I0*h,u*L0*h-a*2.4,R0-u*z0+o*1.2),this.place.rotation.set(i.spin.x*i.age,i.spin.y*i.age,i.spin.z*i.age),this.place.scale.setScalar(i.size*c*(1-t)),this.place.updateMatrix(),this.mesh.setMatrixAt(r,this.place.matrix)}),this.mesh.count=this.plates.length,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.visible=!0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}const ii=10,_0=300,W0=.15,V0=4;function N0(s,e){return s<=ii&&e<_0?"tap":"drag"}function q0(s,e){const t=Math.hypot(s[0],s[1],s[2]),o=Math.hypot(e[0],e[1],e[2]);return t===0||o===0?!1:(s[0]*e[0]+s[1]*e[1]+s[2]*e[2])/(t*o)>W0}function j0(s,e){if(s.length===0)return null;const t=s[0],o=e.find(a=>a.mesh===t.object);return o?{target:o,hitIndex:0}:null}class U0{constructor(e){d(this,"element");d(this,"camera");d(this,"target");d(this,"getTargets");d(this,"getOccluders");d(this,"onTileTap");d(this,"onTilePress");d(this,"onFirstGesture");d(this,"onDragStart");d(this,"raycaster",new Ci);d(this,"ndc",new nt);d(this,"axisY",new b(0,1,0));d(this,"axisX",new b(1,0,0));d(this,"deltaQuat",new Be);d(this,"tmpWorldQuat",new Be);d(this,"tmpNormal",new b);d(this,"tmpCamDir",new b);d(this,"activePointerId",null);d(this,"pressedTile",null);d(this,"startX",0);d(this,"startY",0);d(this,"lastX",0);d(this,"lastY",0);d(this,"lastMoveTime",0);d(this,"startTime",0);d(this,"maxDriftPx",0);d(this,"cumulativeMovePx",0);d(this,"isDragging",!1);d(this,"velX",0);d(this,"velY",0);d(this,"gestureUnlocked",!1);d(this,"keyX",0);d(this,"keyY",0);d(this,"baseSensitivity",.0068);d(this,"rotateSensitivity",.0068);d(this,"handlePointerDown",e=>{var t,o,a;if(!(e.pointerType==="mouse"&&e.button!==0)&&(this.gestureUnlocked||(this.gestureUnlocked=!0,(t=this.onFirstGesture)==null||t.call(this)),this.activePointerId===null)){this.activePointerId=e.pointerId;try{(a=(o=this.element).setPointerCapture)==null||a.call(o,e.pointerId)}catch{}this.startX=e.clientX,this.startY=e.clientY,this.lastX=e.clientX,this.lastY=e.clientY,this.startTime=performance.now(),this.lastMoveTime=this.startTime,this.maxDriftPx=0,this.cumulativeMovePx=0,this.isDragging=!1,this.velX=0,this.velY=0,this.press(this.pickTile(e.clientX,e.clientY))}});d(this,"handlePointerMove",e=>{var c;if(this.activePointerId!==e.pointerId)return;if(e.pointerType==="mouse"&&e.buttons===0){this.resetPointerState(e.pointerId);return}const t=performance.now(),o=Math.max(.004,Math.min(.05,(t-this.lastMoveTime)/1e3));this.lastMoveTime=t;const a=e.clientX-this.lastX,i=e.clientY-this.lastY;this.lastX=e.clientX,this.lastY=e.clientY;const r=Math.hypot(a,i);this.cumulativeMovePx+=r;const n=Math.hypot(e.clientX-this.startX,e.clientY-this.startY);if(this.maxDriftPx=Math.max(this.maxDriftPx,n,this.cumulativeMovePx),!this.isDragging&&this.maxDriftPx>ii&&(this.isDragging=!0,this.press(null),(c=this.onDragStart)==null||c.call(this)),this.isDragging&&r>0){this.applyScreenRotation(a,i);const h=Math.max(-14,Math.min(14,a*this.rotateSensitivity/o)),u=Math.max(-14,Math.min(14,i*this.rotateSensitivity/o));this.velX=this.velX*.45+h*.55,this.velY=this.velY*.45+u*.55}});d(this,"handlePointerUp",e=>{if(this.activePointerId!==e.pointerId)return;const t=performance.now(),o=t-this.startTime,a=t-this.lastMoveTime,i=N0(this.maxDriftPx,o);if(this.resetPointerState(e.pointerId),i==="tap"){this.velX=0,this.velY=0;const r=this.pickTile(e.clientX,e.clientY);r&&this.onTileTap(r)}else a>65&&(this.velX=0,this.velY=0)});d(this,"handlePointerCancel",e=>{this.activePointerId===e.pointerId&&this.resetPointerState(e.pointerId)});d(this,"handleWindowBlur",()=>{this.resetPointerState(this.activePointerId??void 0)});this.element=e.element,this.camera=e.camera,this.target=e.target,this.getTargets=e.getTargets,this.getOccluders=e.getOccluders,this.onTileTap=e.onTileTap,this.onTilePress=e.onTilePress,this.onFirstGesture=e.onFirstGesture,this.onDragStart=e.onDragStart,this.element.addEventListener("pointerdown",this.handlePointerDown),window.addEventListener("pointermove",this.handlePointerMove),window.addEventListener("pointerup",this.handlePointerUp),window.addEventListener("pointercancel",this.handlePointerCancel),window.addEventListener("blur",this.handleWindowBlur)}setKeyTurn(e,t){var o;(e!==0||t!==0)&&this.keyX===0&&this.keyY===0&&((o=this.onDragStart)==null||o.call(this)),this.keyX=e,this.keyY=t}setSensitivityMultiplier(e){const t=Math.max(.5,Math.min(2,e));this.rotateSensitivity=this.baseSensitivity*t}press(e){var t;this.pressedTile!==e&&(this.pressedTile=e,(t=this.onTilePress)==null||t.call(this,e))}resetPointerState(e){var t,o;if(e!==void 0)try{(o=(t=this.element).releasePointerCapture)==null||o.call(t,e)}catch{}this.activePointerId=null,this.isDragging=!1,this.press(null)}applyScreenRotation(e,t){const o=e*this.rotateSensitivity,a=t*this.rotateSensitivity;Math.abs(o)>1e-6&&(this.deltaQuat.setFromAxisAngle(this.axisY,o),this.target.quaternion.premultiply(this.deltaQuat)),Math.abs(a)>1e-6&&(this.deltaQuat.setFromAxisAngle(this.axisX,a),this.target.quaternion.premultiply(this.deltaQuat)),this.target.quaternion.normalize()}pickTile(e,t){var p;const o=this.element.getBoundingClientRect();if(o.width===0||o.height===0)return null;this.ndc.x=(e-o.left)/o.width*2-1,this.ndc.y=-((t-o.top)/o.height)*2+1,this.raycaster.setFromCamera(this.ndc,this.camera);const a=this.getTargets();if(a.length===0)return null;const i=a.map(v=>v.mesh),r=((p=this.getOccluders)==null?void 0:p.call(this))??[];for(const v of r)i.push(v);const n=this.raycaster.intersectObjects(i,!1),c=j0(n,a);if(!c)return null;const h=n[c.hitIndex],u=c.target;return this.target.getWorldQuaternion(this.tmpWorldQuat),this.tmpNormal.set(u.localNormal[0],u.localNormal[1],u.localNormal[2]).applyQuaternion(this.tmpWorldQuat).normalize(),this.tmpCamDir.copy(this.camera.position).sub(h.point).normalize(),q0([this.tmpNormal.x,this.tmpNormal.y,this.tmpNormal.z],[this.tmpCamDir.x,this.tmpCamDir.y,this.tmpCamDir.z])?u.tileId:null}update(e){if(this.activePointerId!==null)return;if(this.keyX!==0||this.keyY!==0){const a=V0*(this.rotateSensitivity/this.baseSensitivity),i=1-Math.exp(-22*Math.min(.05,e));this.velX+=(this.keyX*a-this.velX)*i,this.velY+=(this.keyY*a-this.velY)*i}if(Math.abs(this.velX)<.01&&Math.abs(this.velY)<.01){this.velX=0,this.velY=0;return}const t=Math.min(.05,e);Math.abs(this.velX)>1e-4&&(this.deltaQuat.setFromAxisAngle(this.axisY,this.velX*t),this.target.quaternion.premultiply(this.deltaQuat)),Math.abs(this.velY)>1e-4&&(this.deltaQuat.setFromAxisAngle(this.axisX,this.velY*t),this.target.quaternion.premultiply(this.deltaQuat)),this.target.quaternion.normalize();const o=Math.exp(-10.5*t);this.velX*=o,this.velY*=o}dispose(){this.element.removeEventListener("pointerdown",this.handlePointerDown),window.removeEventListener("pointermove",this.handlePointerMove),window.removeEventListener("pointerup",this.handlePointerUp),window.removeEventListener("pointercancel",this.handlePointerCancel),window.removeEventListener("blur",this.handleWindowBlur)}}const Ss=new WeakSet,Ts=new WeakMap;function Ma(s){const e=s.info.programs??[];if(Ts.get(s)!==e.length){Ts.set(s,e.length);for(const t of e)Ss.has(t)||(Ss.add(t),t.usedTimes+=1)}}const ks=new WeakMap;function Y0(s,e){const t=ks.get(s)??new Set;ks.set(s,t);const o=[],a=[];return e.traverse(i=>{const{material:r,geometry:n}=i;for(const c of Array.isArray(r)?r:[r]){if(!(c instanceof he))continue;const h=c.vertexShader+c.fragmentShader;if(t.has(h))continue;t.add(h);const u=c.clone();o.push(u),a.push(new k(n,u))}}),{meshes:a,release:()=>o.forEach(i=>i.uniforms={})}}function X0(){const s=new pe(.01,.01);s.setAttribute("color",new z(new Float32Array(s.attributes.position.count*3),3));const e={transparent:!0,blending:X,depthWrite:!1,side:He,toneMapped:!1};return[new U({...e,vertexColors:!0}),new U(e),new it({transparent:!0,clearcoat:.9,toneMapped:!1}),new it({transparent:!0})].map(t=>new k(s,t))}function ri(s,e,t,o){const a=X0(),i=Y0(s,e);e.add(...a);for(const n of i.meshes)e.add(n);const r=o.filter(n=>!n.transparent);for(const n of r)n.transparent=!0;s.compile(e,t);for(const n of r)n.transparent=!1;s.compile(e,t),Ma(s),e.remove(...a);for(const n of i.meshes)e.remove(n);i.release(),a[0].geometry.dispose();for(const n of a)n.material.dispose()}const $0=new b(-.2,-.24,1).normalize(),Z0=new b(0,-.12,1).normalize(),K0=.9,Q0=1.04,J0=4,el=.04,tl=250;class Ml{constructor(e){d(this,"scene",new Yt);d(this,"camera",new ma(36,1,.1,50));d(this,"renderer");d(this,"cubeMesh",new Fo);d(this,"envRT");d(this,"hemiLight");d(this,"keyLight");d(this,"rimLight");d(this,"fillLight");d(this,"backdrop",new Or);d(this,"backdropTen",null);d(this,"orbitalDust",null);d(this,"composer",null);d(this,"warmTimer",0);d(this,"bloomPass",null);d(this,"renderTarget",null);d(this,"input",null);d(this,"container",null);d(this,"theme");d(this,"currentLevel",null);d(this,"onTileTapCb",()=>{});d(this,"onRotateStartCb",null);d(this,"onFirstGestureCb");d(this,"onHomeFaceChangeCb");d(this,"rafId",0);d(this,"lastTime",0);d(this,"elapsedSec",0);d(this,"baseCameraDist",6.2);d(this,"levelZoomMult",1);d(this,"currentZoomMult",1);d(this,"rotationSensitivityMult",1);d(this,"shakeTime",-1);d(this,"shakeDelay",0);d(this,"errorShakeTime",-1);d(this,"cameraPunch",0);d(this,"bloomBoost",0);d(this,"baseBloomStrength",.26);d(this,"overdriveTarget",0);d(this,"overdriveCurrent",0);d(this,"dustPulse",0);d(this,"showcaseIdle",!1);d(this,"showcaseBlend",0);d(this,"hasRoomAbove",!1);d(this,"mobileCenterOffsetY",0);d(this,"reducedFx",!1);d(this,"skinFx",!0);d(this,"guidedQuat",null);d(this,"isLesson",!1);d(this,"lessonBlend",0);d(this,"spot",new b);d(this,"fpsCap",60);d(this,"frameBudget",new E0);d(this,"weather",null);d(this,"mist",null);d(this,"ring",new H0);d(this,"isRingOn",!1);d(this,"ringBurstIn",-1);d(this,"homePointerDown",!1);d(this,"homePointerStartX",0);d(this,"homePointerStartY",0);d(this,"homePointerDragged",!1);d(this,"homeIdleSinceDrag",99);d(this,"homeActiveFace","front");d(this,"homeMorphActive",!1);d(this,"homeTargetQuat",new Be);d(this,"homeTargetEuler",new oe(.14,-.1,0,"YXZ"));d(this,"handleHomePointerDown",e=>{this.showcaseIdle&&(this.homePointerDown=!0,this.homePointerStartX=e.clientX,this.homePointerStartY=e.clientY,this.homePointerDragged=!1)});d(this,"handleHomePointerMove",e=>{if(!this.homePointerDown||this.homePointerDragged)return;const t=e.clientX-this.homePointerStartX,o=e.clientY-this.homePointerStartY;t*t+o*o>196&&(this.homePointerDragged=!0,this.homeIdleSinceDrag=0)});d(this,"handleHomePointerUp",()=>{if(!this.homePointerDown)return;const e=this.homePointerDragged;this.homePointerDown=!1,this.homePointerDragged=!1,e&&(this.homeIdleSinceDrag=0)});d(this,"handleResize",()=>{var v,f,g;if(!this.container)return;const e=window.visualViewport,t=Math.max(1,Math.round(e?Math.min(this.container.clientWidth,e.width):this.container.clientWidth)),o=Math.max(1,Math.round(e?Math.min(this.container.clientHeight,e.height):this.container.clientHeight)),a=t/o;this.camera.aspect=a;const i=a<.56?39:a<.72?37:36;this.camera.fov!==i&&(this.camera.fov=i),this.camera.updateProjectionMatrix();const r=this.getPixelRatio();this.renderer.setPixelRatio(r),this.renderer.setSize(t,o,!1),this.orbitalDust&&(this.orbitalDust.material.uniforms.uPixelRatio.value=r),(v=this.composer)==null||v.setPixelRatio(r),(f=this.composer)==null||f.setSize(t,o),(g=this.bloomPass)==null||g.setSize(t,o);const n=I.degToRad(this.camera.fov),c=Math.tan(n/2),h=a<.56?1.94:a<.72?1.9:1.88,u=h/c,m=h/(c*Math.max(.35,a)),p=Math.max(5.75,Math.min(15.2,Math.max(u,m)));this.baseCameraDist=p,this.updateCenter(),this.camera.position.set(0,0,p*this.currentZoomMult),this.camera.lookAt(0,0,0)});d(this,"loop",e=>{var p,v,f;this.rafId=requestAnimationFrame(this.loop);const t=e-this.lastTime;if(this.fpsCap===30&&t<31.5)return;const o=Math.min(.05,Math.max(.001,t/1e3));this.lastTime=e,this.elapsedSec+=o,this.frameBudget.push(t,1e3/this.fpsCap)!==null&&this.handleResize(),this.backdrop.update(o);const a=this.showcaseIdle?1:0;this.showcaseBlend+=(a-this.showcaseBlend)*Math.min(1,o*7),this.lessonBlend+=((this.isLesson?1:0)-this.lessonBlend)*Math.min(1,o*7);const i=2*Math.tan(I.degToRad(this.camera.fov/2))*this.baseCameraDist*this.currentZoomMult,r=B0(this.camera.aspect);this.cubeMesh.root.position.x=this.lessonBlend*i*this.camera.aspect*r.right;const n=this.showcaseBlend*.08+(1-this.showcaseBlend)*(1-this.lessonBlend)*this.mobileCenterOffsetY+this.lessonBlend*i*r.up;if(this.cubeMesh.root.position.y=n+Math.sin(this.elapsedSec*1.4)*(this.reducedFx?.01:.032),this.cubeMesh.root.scale.setScalar(1),this.ringBurstIn>=0&&(this.ringBurstIn-=o,this.ringBurstIn<0&&this.ring.burst()),this.ring.mesh.position.y=n,this.ring.update(o),this.showcaseIdle&&!this.homeMorphActive&&!this.homePointerDown&&(this.homeIdleSinceDrag+=o,this.homeIdleSinceDrag>=2.2)){const g=this.getHomeFaceBaseYaw(this.homeActiveFace),F=Math.sin(this.elapsedSec*.72)*.22,y=Math.sin(this.elapsedSec*.45)*.055;this.homeTargetEuler.set(.14+y,g+F,0,"YXZ"),this.homeTargetQuat.setFromEuler(this.homeTargetEuler),this.cubeMesh.rotationTarget.quaternion.slerp(this.homeTargetQuat,Math.min(1,o*7.2))}if(this.guidedQuat&&!this.showcaseIdle){const g=this.cubeMesh.rotationTarget.quaternion;g.slerp(this.guidedQuat,Math.min(1,o*5.5)),g.angleTo(this.guidedQuat)<.004&&(this.guidedQuat=null)}const c=this.showcaseIdle?this.homeZoom():this.levelZoomMult;this.currentZoomMult+=(c-this.currentZoomMult)*Math.min(1,o*6);let h=0,u=0,m=this.baseCameraDist*this.currentZoomMult;if(this.cameraPunch>.001&&(this.reducedFx||(m-=this.cameraPunch),this.cameraPunch*=Math.exp(-o*14),this.cameraPunch<.001&&(this.cameraPunch=0)),this.errorShakeTime>=0){this.errorShakeTime+=o;const g=.22;if(this.errorShakeTime>=g)this.errorShakeTime=-1;else if(!this.reducedFx){const y=.14*(1-this.errorShakeTime/g);h+=Math.sin(this.errorShakeTime*95)*y,u+=Math.cos(this.errorShakeTime*68)*y*.35}}if(this.shakeTime>=0)if(this.shakeDelay>0)this.shakeDelay=Math.max(0,this.shakeDelay-o);else{this.shakeTime+=o;const g=.38;if(this.shakeTime>=g)this.shakeTime=-1;else{const y=.12*(1-this.shakeTime/g);h+=Math.sin(this.shakeTime*70)*y,u+=Math.cos(this.shakeTime*56)*y*.8}}this.camera.position.set(h,u,m),this.bloomPass&&(this.bloomBoost>.002?(this.bloomPass.strength=this.baseBloomStrength+this.bloomBoost,this.bloomBoost*=Math.exp(-o*7.5)):this.bloomBoost>0&&(this.bloomBoost=0,this.bloomPass.strength=this.baseBloomStrength)),this.overdriveCurrent+=(this.overdriveTarget-this.overdriveCurrent)*Math.min(1,o*5.2),this.dustPulse*=Math.exp(-5.5*o),this.dustPulse<.004&&(this.dustPulse=0),this.orbitalDust&&this.orbitalDust.points.visible&&(this.orbitalDust.material.uniforms.uTime.value=this.elapsedSec,this.orbitalDust.material.uniforms.uOverdrive.value=this.overdriveCurrent,this.orbitalDust.material.uniforms.uPulse.value=this.dustPulse,this.orbitalDust.points.rotation.y+=o*(.025+this.overdriveCurrent*.075)),(p=this.weather)==null||p.update(o,this.overdriveCurrent),(v=this.mist)==null||v.update(o,this.camera.aspect,this.cubeMesh.getShowState()),(f=this.input)==null||f.update(o),this.cubeMesh.update(o),this.composer?this.composer.render():this.renderer.render(this.scene,this.camera),Ma(this.renderer)});this.theme=e,this.renderer=new da({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.toneMapping=pa,this.renderer.toneMappingExposure=1.04,this.cubeMesh.setMaxAnisotropy(this.renderer.capabilities.getMaxAnisotropy());const t=new Ps(this.renderer),{envScene:o,disposeEnvScene:a}=this.createDarkStudioEnvScene();this.envRT=t.fromScene(o,.06),this.scene.environment=this.envRT.texture,this.scene.environmentIntensity=.44,a(),t.dispose(),this.scene.background=this.backdrop.texture,this.syncBackdrop(),this.setupLights(),this.orbitalDust=Kr(this.theme.corePrimary,this.theme.coreSecondary),this.orbitalDust.material.uniforms.uPixelRatio.value=this.renderer.getPixelRatio(),this.scene.add(this.orbitalDust.points),this.scene.add(this.cubeMesh.root),this.scene.add(this.ring.mesh),this.syncRing(),this.syncWeather(),this.syncMist()}syncRing(){const{stone:e,plateMetalColor:t,chassisColor:o,corePrimary:a}=this.theme;e?this.ring.setColor(o,new D(a).multiplyScalar(.16)):this.ring.setColor(new D(t).multiplyScalar(.32),"#000000")}syncMist(){var e,t;(e=this.mist)==null||e.mesh.removeFromParent(),(t=this.mist)==null||t.dispose(),this.mist=this.theme.show?new Sr(this.theme.show):null,this.mist&&this.scene.add(this.mist.mesh)}syncWeather(){var t;(t=this.weather)==null||t.dispose(),this.weather=null;const e=this.theme.matter??this.theme.show;!e||this.reducedFx||!this.skinFx||(this.weather=new Cr(e,this.renderer.getPixelRatio()),this.scene.add(this.weather.points))}createDarkStudioEnvScene(){const e=new Yt,t=[],o=[],a=new Te(14,14,14),i=new U({color:"#182234",side:Ds});t.push(a),o.push(i),e.add(new k(a,i));const r=new pe(7.5,4.5),n=new U({color:"#EEF4FC",side:He});t.push(r),o.push(n);const c=new k(r,n);c.position.set(0,5.6,3.2),c.rotation.x=Math.PI/2.6,e.add(c);const h=new pe(1.8,7.5);t.push(h);const u=[{pos:[-5.8,.6,2.2],rotY:Math.PI/2.2,color:"#CFE4FA"},{pos:[5.8,.8,2.8],rotY:-Math.PI/2.2,color:"#E6EEFA"}];for(const m of u){const p=new U({color:m.color,side:He});o.push(p);const v=new k(h,p);v.position.set(...m.pos),v.rotation.y=m.rotY,e.add(v)}return{envScene:e,disposeEnvScene:()=>{for(const m of t)m.dispose();for(const m of o)m.dispose()}}}syncBackdrop(e=!1){this.backdrop.show(Gr(this.theme,this.backdropTen),e&&!this.reducedFx)}setBackdropTen(e,t=!1){this.backdropTen=e,this.syncBackdrop(t)}setupLights(){this.hemiLight=new Pi("#C6DCF8","#090F1E",.66),this.scene.add(this.hemiLight),this.keyLight=new $t("#F2F6FF",1.08),this.keyLight.position.set(4.2,6.4,5.2),this.scene.add(this.keyLight),this.rimLight=new $t("#38F2FF",.9),this.rimLight.position.set(-5.2,-1.8,-4.4),this.scene.add(this.rimLight),this.fillLight=new Xt("#9E6BFF",.6,18),this.fillLight.position.set(3.6,-2.6,3.2),this.scene.add(this.fillLight),this.syncThemeLights()}syncThemeLights(){if(!this.rimLight||!this.fillLight||!this.hemiLight||!this.keyLight)return;const e=this.theme.isLightSurface;this.renderer.toneMappingExposure=1.06,e?(this.hemiLight.color.set("#FFFFFF"),this.hemiLight.groundColor.set("#44526B"),this.hemiLight.intensity=1.05,this.keyLight.color.set("#FFFFFF"),this.keyLight.intensity=1.38,this.rimLight.color.set(this.theme.corePrimary),this.rimLight.intensity=.55,this.fillLight.color.set(this.theme.coreSecondary),this.fillLight.intensity=.45,this.scene.environmentIntensity=.5):(this.hemiLight.color.set("#DCEBFF"),this.hemiLight.groundColor.set("#141D2E"),this.hemiLight.intensity=.92,this.keyLight.color.set("#F4F8FF"),this.keyLight.intensity=1.52,this.rimLight.color.set(this.theme.corePrimary),this.rimLight.intensity=1.1,this.fillLight.color.set(this.theme.coreSecondary),this.fillLight.intensity=.72,this.scene.environmentIntensity=.58),this.theme.stone&&!e&&(this.rimLight.intensity=.25,this.fillLight.intensity=.12,this.scene.environmentIntensity=.3)}setupPostProcessing(e,t){var a,i,r,n;if((a=this.composer)==null||a.dispose(),(i=this.bloomPass)==null||i.dispose(),(r=this.renderTarget)==null||r.dispose(),this.composer=null,this.bloomPass=null,this.renderTarget=null,!(typeof navigator<"u"&&(/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||typeof window<"u"&&((n=window.matchMedia)==null?void 0:n.call(window,"(pointer: coarse)").matches))))try{const c=this.renderer.getPixelRatio(),h=new Ai(Math.max(1,Math.floor(e*c)),Math.max(1,Math.floor(t*c)),{type:Ei,samples:this.renderer.capabilities.isWebGL2?4:0}),u=new Di(this.renderer,h);u.setPixelRatio(c),u.setSize(e,t);const m=new Bi(this.scene,this.camera),p=new Ri(new nt(Math.max(1,Math.floor(e/2)),Math.max(1,Math.floor(t/2))),.26,.32,1.08),v=new Ii;u.addPass(m),u.addPass(p),u.addPass(v),this.renderTarget=h,this.bloomPass=p,this.composer=u}catch{this.composer=null,this.bloomPass=null,this.renderTarget=null}}mount(e,t){var i;this.container=e,this.onFirstGestureCb=t,this.renderer.domElement.style.display="block",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",e.appendChild(this.renderer.domElement),this.input=new U0({element:this.renderer.domElement,camera:this.camera,target:this.cubeMesh.rotationTarget,getTargets:()=>this.cubeMesh.getRaycastTargets(),getOccluders:()=>this.cubeMesh.getRaycastOccluders(),onTileTap:r=>this.onTileTapCb(r),onTilePress:r=>this.cubeMesh.setPressedTile(r),onFirstGesture:()=>{var r;return(r=this.onFirstGestureCb)==null?void 0:r.call(this)},onDragStart:()=>{var r;this.guidedQuat=null,(r=this.onRotateStartCb)==null||r.call(this)}}),this.input.setSensitivityMultiplier(this.rotationSensitivityMult),this.renderer.domElement.addEventListener("pointerdown",this.handleHomePointerDown),window.addEventListener("pointermove",this.handleHomePointerMove),window.addEventListener("pointerup",this.handleHomePointerUp),window.addEventListener("pointercancel",this.handleHomePointerUp);const o=Math.max(1,e.clientWidth),a=Math.max(1,e.clientHeight);this.setupPostProcessing(o,a),this.handleResize(),window.addEventListener("resize",this.handleResize),window.addEventListener("orientationchange",this.handleResize),(i=window.visualViewport)==null||i.addEventListener("resize",this.handleResize),this.lastTime=performance.now(),this.loop(this.lastTime)}setShowcaseIdle(e){this.showcaseIdle=e,e&&(this.ring.clear(),this.homeActiveFace="front",this.homeIdleSinceDrag=99,this.homePointerDown=!1)}getHomeFaceBaseYaw(e){return-.08}setHomeMenuFace(e,t=!1){var o;return this.homeActiveFace=e,this.homeIdleSinceDrag=99,t&&!this.reducedFx?(this.homeMorphActive=!0,this.bloomBoost=Math.max(this.bloomBoost,.28),this.cubeMesh.startMorphTransition(()=>{const a=this.getHomeFaceBaseYaw(e);this.homeTargetEuler.set(.14,a,0,"YXZ"),this.homeTargetQuat.setFromEuler(this.homeTargetEuler),this.cubeMesh.rotationTarget.quaternion.copy(this.homeTargetQuat),this.cameraPunch=Math.max(this.cameraPunch,.22),this.homeMorphActive=!1})):this.homeMorphActive=!1,(o=this.onHomeFaceChangeCb)==null||o.call(this,e),this.homeActiveFace}triggerHomeSpinBurst(){!this.showcaseIdle||this.reducedFx||(this.homeMorphActive=!0,this.bloomBoost=Math.max(this.bloomBoost,.28),this.cubeMesh.startMorphTransition(()=>{const e=this.getHomeFaceBaseYaw(this.homeActiveFace);this.homeTargetEuler.set(.14,e,0,"YXZ"),this.homeTargetQuat.setFromEuler(this.homeTargetEuler),this.cubeMesh.rotationTarget.quaternion.copy(this.homeTargetQuat),this.cameraPunch=Math.max(this.cameraPunch,.22),this.homeMorphActive=!1}))}setOnHomeFaceChange(e){this.onHomeFaceChangeCb=e}pulseMenuTile(e){this.cubeMesh.flashMenuTile(e,!0),this.reducedFx||(this.cameraPunch=Math.max(this.cameraPunch,.1),this.bloomBoost=Math.max(this.bloomBoost,.22)),window.setTimeout(()=>{this.cubeMesh.flashMenuTile(e,!1)},180)}setStrongWalls(e){this.cubeMesh.setStrongWalls(e)}setSkinFx(e){this.skinFx=e,this.cubeMesh.setSkinFx(e),this.syncWeather()}setReducedFx(e){this.reducedFx=e,this.cubeMesh.setReducedFx(e),this.syncWeather(),this.orbitalDust&&(this.orbitalDust.points.visible=!e)}setFpsCap(e){this.fpsCap=e,this.handleResize()}getPixelRatio(){const e=Math.min(window.devicePixelRatio||1,this.fpsCap===30?1.5:2);return Math.max(1,e*this.frameBudget.scale)}ejectMenuTile(e){this.cubeMesh.flashMenuTile(e,!0),this.reducedFx||(this.cameraPunch=Math.max(this.cameraPunch,.14),this.bloomBoost=Math.max(this.bloomBoost,.28)),window.setTimeout(()=>{this.cubeMesh.animatePush(e)},95)}setOnTileTap(e){this.onTileTapCb=e}setOnRotateStart(e){this.onRotateStartCb=e}setIdleHintTile(e){this.cubeMesh.setIdleHintTile(e)}setFlashingWall(e){this.cubeMesh.setFlashingWall(e)}setLessonView(e){this.isLesson=e}turnToShow(e){const t=new b,o=new Set(e.map(n=>_e(n).face));for(const n of o)t.add(this.spot.fromArray(De[n].normal));if(t.lengthSq()<.01)return;t.normalize();const a=Math.abs(t.y)>.95?new b(0,0,-Math.sign(t.y)):new b(0,1,0),i=new Fe().lookAt(t,new b,a),r=new Fe().lookAt(o.size>1?Z0:$0,new b,new b(0,1,0));this.guidedQuat=new Be().setFromRotationMatrix(r.multiply(i.transpose()))}setComboLevel(e){const t=Math.min(1,Math.max(0,(e-2)/5));this.overdriveTarget=t,this.isRingOn=qt(e+1)>=J0&&!this.reducedFx,!this.isRingOn&&this.ringBurstIn<0&&this.ring.drop(),this.cubeMesh.setComboLevel(e),this.baseBloomStrength=.26+t*.05,this.bloomPass&&(this.bloomPass.strength=this.baseBloomStrength+this.bloomBoost)}kickCombo(e){this.reducedFx||e===0||(this.cameraPunch=Math.max(this.cameraPunch,.085+e*.03),this.bloomBoost=Math.max(this.bloomBoost,e*.02),this.dustPulse=Math.max(this.dustPulse,.3+e*.12))}triggerComboTierUp(e){if(e==="none")return;this.cubeMesh.animateComboTierUp(e);const t=e!=="combo"&&e!=="overdrive";this.dustPulse=Math.max(this.dustPulse,t?1:.7),this.reducedFx||(this.cameraPunch=Math.max(this.cameraPunch,t?.26:.16),this.bloomBoost=Math.max(this.bloomBoost,t?.2:.14),(e==="supernova"||e==="cublyno")&&(this.shakeDelay=0,this.shakeTime=0))}setTheme(e,t){this.theme=e,this.syncWeather(),this.syncMist(),this.syncRing(),this.syncBackdrop(),this.syncThemeLights(),this.orbitalDust&&(this.orbitalDust.material.uniforms.uPrimary.value.set(e.corePrimary),this.orbitalDust.material.uniforms.uSecondary.value.set(e.coreSecondary)),this.currentLevel&&t&&(this.cubeMesh.buildLevel(this.currentLevel,t,e,{preserveQuaternion:!0}),this.warmShaders())}setKeyTurn(e,t){var o;(o=this.input)==null||o.setKeyTurn(e,t)}setRotationSensitivity(e){var t;this.rotationSensitivityMult=e,(t=this.input)==null||t.setSensitivityMultiplier(e)}getTileCameraHint(e){return this.cubeMesh.getTileCameraHint(e)}projectTileToScreen(e){const t=this.cubeMesh.getTileWorldPosition(e);if(!t)return null;const o=this.cubeMesh.getTileCameraHint(e),a=t.clone().project(this.camera),i=this.renderer.domElement.getBoundingClientRect(),r=i.left+(a.x*.5+.5)*i.width,n=i.top+(-a.y*.5+.5)*i.height;return{x:r,y:n,facingCamera:o.facingCamera}}projectCubeOutline(){return Lr(this.toScreen(this.cubeMesh.getCubeCorners()))}projectTileOutline(e){const t=this.cubeMesh.getTileCorners(e);return t.length>0&&this.cubeMesh.getTileCameraHint(e).facingCamera?this.toScreen(t):null}toScreen(e){const t=this.renderer.domElement.getBoundingClientRect();return e.map(o=>{const a=o.clone().project(this.camera);return{x:t.left+(a.x*.5+.5)*t.width,y:t.top+(-a.y*.5+.5)*t.height}})}homeZoom(){return this.camera.aspect>1?Q0:K0}loadLevel(e,t,o=!1){this.currentLevel=e,this.frameBudget.relax()!==null&&this.handleResize(),this.guidedQuat=null,this.cubeMesh.setFlashingWall(null),this.levelZoomMult=this.showcaseIdle?this.homeZoom():e.size>=3?.94:.97,this.shakeTime=-1,this.shakeDelay=0,this.cubeMesh.buildLevel(e,t,this.theme,{animateReveal:o}),o&&this.cubeMesh.startRevealScale(),this.warmShaders()}warmShaders(){window.clearTimeout(this.warmTimer),this.warmTimer=window.setTimeout(()=>{const e=this.renderer.getRenderTarget();this.renderer.setRenderTarget(this.renderTarget),ri(this.renderer,this.scene,this.camera,this.cubeMesh.getLeavingMaterials()),this.renderer.setRenderTarget(e)},tl)}transitionToLevel(e,t,o){this.shakeTime=-1,this.shakeDelay=0,this.bloomBoost=Math.max(this.bloomBoost,.28),this.cubeMesh.startMorphTransition(()=>{this.loadLevel(e,t,!0),this.cameraPunch=Math.max(this.cameraPunch,.22),o==null||o()})}applyPush(e){if(e.status==="neutral"){this.cubeMesh.animateNeutralTap(e.tileId);return}if(e.status==="cracked"){this.cubeMesh.animateArmorCrack(e.tileId),this.cameraPunch=Math.max(this.cameraPunch,.14),this.bloomBoost=Math.max(this.bloomBoost,.16);return}if(e.status==="pivoted"){this.cubeMesh.animatePivot(e.tileId),this.cameraPunch=Math.max(this.cameraPunch,.06),this.bloomBoost=Math.max(this.bloomBoost,.14);return}if(e.status==="pushed"){const t=e.linkedRemovedIds??[];if(this.isRingOn)for(let o=0;o<=t.length;o+=1)this.ring.add();if(t.length>0?(this.cubeMesh.animateTurbo(e.tileId,t),this.cameraPunch=Math.max(this.cameraPunch,.16+.05*t.length),this.bloomBoost=Math.max(this.bloomBoost,.26),this.dustPulse=Math.max(this.dustPulse,.7)):(this.cubeMesh.animatePush(e.tileId),this.cameraPunch=Math.max(this.cameraPunch,.085),this.dustPulse=Math.max(this.dustPulse,.35)),e.sweptNeutralIds&&e.sweptNeutralIds.length>0&&this.cubeMesh.animateNeutralSweep(e.tileId,e.sweptNeutralIds),e.faceBurstNeutralIds&&e.faceBurstNeutralIds.length>0&&this.cubeMesh.animateNeutralBurst(e.faceBurstNeutralIds),e.unlockedLockIds.length>0&&(this.cubeMesh.animateEnergyUnlock(e.unlockedLockIds,e.tileId),this.cameraPunch=Math.max(this.cameraPunch,.15),this.bloomBoost=Math.max(this.bloomBoost,.24)),e.thawedIds&&e.thawedIds.length>0&&(this.cubeMesh.animateThaw(e.thawedIds),this.bloomBoost=Math.max(this.bloomBoost,.2)),e.newlyFreed.length>0&&this.cubeMesh.animateUnlock(e.newlyFreed),e.faceCompleted&&(this.cubeMesh.animateFaceComplete(e.faceCompleted),this.cameraPunch=Math.max(this.cameraPunch,.2),this.bloomBoost=Math.max(this.bloomBoost,.3),this.dustPulse=Math.max(this.dustPulse,.85)),e.additionalCompletedFaces)for(const o of e.additionalCompletedFaces)this.cubeMesh.animateFaceComplete(o);e.levelCompleted&&(this.shakeDelay=.36,this.ringBurstIn=.36,this.shakeTime=0,this.bloomBoost=.42,this.dustPulse=1,this.cubeMesh.animateVictory())}else e.status==="blocked"&&(this.errorShakeTime=0,this.cubeMesh.animateBlocked(e.tileId,e.blockerId,e.crossEdge,this.camera.position))}applyUndo(e){var o;if(e.restoredCrackTileId){this.cubeMesh.animateArmorRestore(e.restoredCrackTileId);return}const t=e.undoneTileIds&&e.undoneTileIds.length>0?e.undoneTileIds:e.undoneTileId?[e.undoneTileId]:[];for(const a of t){const i=((o=e.snapshot)==null?void 0:o.armorRemaining[a])??1;this.cubeMesh.animateUndo(a,i)}e.undoneNeutralIds&&e.undoneNeutralIds.length>0&&this.cubeMesh.animateNeutralUndo(e.undoneNeutralIds)}setRoomAbove(e){this.hasRoomAbove=e,this.updateCenter()}updateCenter(){const e=this.camera.aspect<.62,t=2*Math.tan(I.degToRad(this.camera.fov/2))*this.baseCameraDist;this.mobileCenterOffsetY=e?this.hasRoomAbove?-.1:t*el:0}dispose(){var e,t,o,a,i,r;cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.renderer.domElement.removeEventListener("pointerdown",this.handleHomePointerDown),window.removeEventListener("pointermove",this.handleHomePointerMove),window.removeEventListener("pointerup",this.handleHomePointerUp),window.removeEventListener("pointercancel",this.handleHomePointerUp),(e=this.input)==null||e.dispose(),this.cubeMesh.dispose(),window.clearTimeout(this.warmTimer),(t=this.composer)==null||t.dispose(),(o=this.bloomPass)==null||o.dispose(),(a=this.renderTarget)==null||a.dispose(),this.backdrop.dispose(),(i=this.weather)==null||i.dispose(),(r=this.mist)==null||r.dispose(),this.ring.dispose(),this.orbitalDust&&(this.scene.remove(this.orbitalDust.points),this.orbitalDust.geometry.dispose(),this.orbitalDust.material.dispose(),this.orbitalDust=null),this.envRT.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}}const Qo={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1],KeyA:[-1,0],KeyD:[1,0],KeyW:[0,-1],KeyS:[0,1]};class Fl{constructor(){d(this,"held",new Set)}press(e){return e in Qo?(this.held.add(e),!0):!1}release(e){this.held.delete(e)}clear(){this.held.clear()}get direction(){let e=0,t=0;for(const o of this.held)e+=Qo[o][0],t+=Qo[o][1];return[Math.sign(e),Math.sign(t)]}}const ol=1e3/30,al=450,sl={PZ:[0,0],NZ:[0,Math.PI],PX:[0,-Math.PI/2],NX:[0,Math.PI/2],PY:[Math.PI/2,0],NY:[-Math.PI/2,0]};class xl{constructor(e,t=6.6){d(this,"host");d(this,"renderer");d(this,"scene",new Yt);d(this,"camera",new ma(32,1,.1,20));d(this,"mesh",new Fo);d(this,"rim",new Xt(65535,2,7));d(this,"targetQuat",new Be);d(this,"euler",new oe);d(this,"rafId",0);d(this,"warmTimer",0);d(this,"lastTs",0);d(this,"elapsed",0);d(this,"onFrame",null);this.host=e,this.renderer=new da({antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setClearColor(0,0),this.renderer.toneMapping=pa,this.renderer.toneMappingExposure=1.08,e.replaceChildren(this.renderer.domElement),this.mesh.setMatterLight(.6),this.scene.environment=Ns(this.renderer);const o=new $t(16777215,1.5);o.position.set(2.5,4.5,5.5),this.rim.position.set(-2.4,.8,2.4),this.scene.add(new Bs(14215423,1.05),o,this.rim,this.mesh.root),this.camera.position.set(0,0,t)}load(e,t){this.renderer.domElement.parentElement!==this.host&&this.host.replaceChildren(this.renderer.domElement);const o=ta(t);this.mesh.buildLevel(e.level,e.getSnapshot(),o),this.rim.color.set(o.corePrimary),this.lookAtFace(_e(e.level.plates[0].id).face),this.mesh.rotationTarget.quaternion.copy(this.targetQuat);const a=Math.max(1,this.host.clientWidth);this.renderer.setSize(a,a,!1),this.start(),this.warm()}warm(){window.clearTimeout(this.warmTimer),this.warmTimer=window.setTimeout(()=>ri(this.renderer,this.scene,this.camera,this.mesh.getLeavingMaterials()),al)}apply(e){var t,o,a,i;this.lookAtFace(_e(e.tileId).face),e.status==="cracked"?this.mesh.animateArmorCrack(e.tileId):e.status==="pivoted"?this.mesh.animatePivot(e.tileId):e.status==="pushed"&&((t=e.linkedRemovedIds)!=null&&t.length?this.mesh.animateTurbo(e.tileId,e.linkedRemovedIds):this.mesh.animatePush(e.tileId),(o=e.sweptNeutralIds)!=null&&o.length&&this.mesh.animateNeutralSweep(e.tileId,e.sweptNeutralIds),(a=e.faceBurstNeutralIds)!=null&&a.length&&this.mesh.animateNeutralBurst(e.faceBurstNeutralIds),e.unlockedLockIds.length&&this.mesh.animateEnergyUnlock(e.unlockedLockIds,e.tileId),(i=e.thawedIds)!=null&&i.length&&this.mesh.animateThaw(e.thawedIds),e.newlyFreed.length&&this.mesh.animateUnlock(e.newlyFreed),e.faceCompleted&&this.mesh.animateFaceComplete(e.faceCompleted),e.levelCompleted&&this.mesh.animateVictory())}lookAtFace(e){const[t,o]=sl[e];this.targetQuat.setFromEuler(this.euler.set(t,o,0));const a=new Be().setFromEuler(new oe(.34,-.42,0));this.targetQuat.premultiply(a)}start(){if(this.rafId)return;this.lastTs=performance.now();const e=t=>{var a;if(this.rafId=window.requestAnimationFrame(e),t-this.lastTs<ol-2)return;const o=Math.min(.05,(t-this.lastTs)/1e3);this.lastTs=t,this.elapsed+=o,this.mesh.rotationTarget.quaternion.slerp(this.targetQuat,Math.min(1,o*6)),this.mesh.root.position.y=Math.sin(this.elapsed*1.6)*.04,this.mesh.update(o),this.renderer.render(this.scene,this.camera),Ma(this.renderer),(a=this.onFrame)==null||a.call(this,this.renderer.domElement)};this.rafId=window.requestAnimationFrame(e)}stop(){window.clearTimeout(this.warmTimer),window.cancelAnimationFrame(this.rafId),this.rafId=0}dispose(){var e;this.stop(),this.mesh.dispose(),(e=this.scene.environment)==null||e.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),this.renderer.domElement.remove()}}function il(){const s=[{id:"PZ:0:0",dir:"UP"},{id:"PZ:0:1",dir:"RIGHT"},{id:"PZ:1:0",dir:"LEFT"},{id:"PZ:1:1",dir:"DOWN"},{id:"PX:0:0",dir:"RIGHT"},{id:"PX:0:1",dir:"UP"},{id:"PX:1:0",dir:"DOWN"},{id:"PX:1:1",dir:"LEFT"},{id:"NX:0:0",dir:"LEFT"},{id:"NX:0:1",dir:"UP"},{id:"NX:1:0",dir:"DOWN"},{id:"NX:1:1",dir:"RIGHT"},{id:"NZ:0:0",dir:"UP"},{id:"NZ:0:1",dir:"LEFT"},{id:"NZ:1:0",dir:"RIGHT"},{id:"NZ:1:1",dir:"DOWN"},{id:"PY:0:0",dir:"UP"},{id:"PY:0:1",dir:"RIGHT"},{id:"PY:1:0",dir:"LEFT"},{id:"PY:1:1",dir:"DOWN"},{id:"NY:0:0",dir:"LEFT"},{id:"NY:0:1",dir:"UP"},{id:"NY:1:0",dir:"DOWN"},{id:"NY:1:1",dir:"RIGHT"}],e={id:0,key:"preview-cube",name:"Preview",size:2,plates:s},t={},o={};for(const i of _i(2))t[i]="attached";const a={levelId:0,levelName:"Preview",size:2,plates:s,states:t,neutralStates:o,armorRemaining:{},remainingOut:s.length,totalOut:s.length,moveCount:0,canUndo:!1,completed:!1,completedFaces:[]};return{level:e,snapshot:a}}class Sl{constructor(e,t,o){d(this,"host");d(this,"isAlone");d(this,"renderer");d(this,"scene",new Yt);d(this,"camera");d(this,"leftMesh",new Fo);d(this,"rightMesh",new Fo);d(this,"holoGroup",new Ye);d(this,"leftRim");d(this,"rightRim");d(this,"previewData",il());d(this,"leftKick",0);d(this,"rightKick",0);d(this,"rafId",0);d(this,"running",!1);d(this,"lastTs",0);d(this,"elapsed",0);d(this,"resizeObserver",null);this.host=e,this.isAlone=o===null,this.renderer=new da({antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.toneMapping=pa,this.renderer.toneMappingExposure=1.08,this.renderer.setClearColor(0,0),this.renderer.domElement.className="vs-cube-canvas",this.host.innerHTML="",this.host.appendChild(this.renderer.domElement),this.camera=new ma(34,2,.1,30),this.scene.environment=Ns(this.renderer),this.camera.position.set(0,.2,8.6),this.camera.lookAt(0,0,0);const a=new Bs(14215423,1.05),i=new $t(16777215,1.55);i.position.set(2.5,4.5,5.5);const r=new $t(8965375,.65);r.position.set(-3,-2,3),this.leftRim=new Xt(65535,2.2,7),this.leftRim.position.set(-2.8,.6,2.2),this.rightRim=new Xt(16711765,2.2,7),this.rightRim.position.set(2.8,.6,2.2),this.scene.add(a,i,r,this.leftRim,this.rightRim);const n=this.renderer.capabilities.getMaxAnisotropy();this.leftMesh.setMatterLight(.6),this.rightMesh.setMatterLight(.6),this.leftMesh.setMaxAnisotropy(n),this.rightMesh.setMaxAnisotropy(n),this.leftMesh.root.scale.setScalar(.86),this.rightMesh.root.scale.setScalar(.86);const c=new Te(1.55,1.55,1.55),h=new U({color:16735457,transparent:!0,opacity:.08,depthWrite:!1}),u=new Li(c),m=new zi({color:16735457,dashSize:.16,gapSize:.1,transparent:!0,opacity:.85}),p=new Gi(u,m);p.computeLineDistances(),this.holoGroup.add(new k(c,h),p),this.holoGroup.scale.setScalar(.92),this.scene.add(this.leftMesh.root,this.rightMesh.root,this.holoGroup),this.setThemes(t,o??t),this.isAlone&&(this.rightMesh.root.visible=!1,this.holoGroup.visible=!1,this.rightRim.visible=!1),this.handleResize(),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.handleResize()),this.resizeObserver.observe(this.host))}buildMesh(e,t,o){e.buildLevel(this.previewData.level,this.previewData.snapshot,o,{preserveQuaternion:!0}),t.color.set(o.corePrimary)}setThemes(e,t){this.buildMesh(this.leftMesh,this.leftRim,ta(e)),this.isAlone||this.buildMesh(this.rightMesh,this.rightRim,ta(t))}setOpponentVisible(e){this.rightMesh.root.visible=e,this.holoGroup.visible=!e}pulseSide(e){e==="me"?this.leftKick=Math.min(10,this.leftKick+6.5):this.rightKick=Math.min(10,this.rightKick+6.5)}start(){if(this.running)return;this.running=!0,this.lastTs=performance.now(),this.handleResize();const e=t=>{if(!this.running)return;this.rafId=window.requestAnimationFrame(e);const o=Math.min(.05,Math.max(.001,(t-this.lastTs)/1e3));this.lastTs=t,this.elapsed+=o;const a=this.leftKick;this.leftKick=Math.max(0,this.leftKick-o*11),this.leftMesh.rotationTarget.rotation.y+=o*(.62+a),this.leftMesh.rotationTarget.rotation.x=.32+Math.sin(this.elapsed*1.1)*.12,this.leftMesh.root.position.y=Math.sin(this.elapsed*1.6)*.08,this.leftMesh.update(o);const i=this.rightKick;this.rightKick=Math.max(0,this.rightKick-o*11),this.rightMesh.rotationTarget.rotation.y-=o*(.62+i),this.rightMesh.rotationTarget.rotation.x=.32+Math.sin(this.elapsed*1.1+1.5)*.12,this.rightMesh.root.position.y=Math.sin(this.elapsed*1.6+1.5)*.08,this.rightMesh.update(o),this.holoGroup.visible&&(this.holoGroup.rotation.y-=o*.45,this.holoGroup.rotation.x=.34+Math.sin(this.elapsed*.9)*.1,this.holoGroup.position.y=Math.sin(this.elapsed*1.4+1.2)*.08),this.renderer.render(this.scene,this.camera)};this.rafId=window.requestAnimationFrame(e)}stop(){this.running=!1,this.rafId&&(window.cancelAnimationFrame(this.rafId),this.rafId=0)}handleResize(){const e=Math.max(240,this.host.clientWidth||320),t=Math.max(120,this.host.clientHeight||160);this.renderer.setSize(e,t,!1),this.camera.aspect=e/t;const o=Math.tan(I.degToRad(this.camera.fov/2)),[a,i]=this.isAlone?[1.6,1.52]:[3.5,1.75];this.camera.position.z=Math.max(a/(this.camera.aspect*o),i/o);const r=this.isAlone?0:this.camera.aspect*o*this.camera.position.z/2;this.leftMesh.root.position.x=-r,this.rightMesh.root.position.x=r,this.holoGroup.position.x=r,this.camera.updateProjectionMatrix()}dispose(){var e;this.stop(),(e=this.resizeObserver)==null||e.disconnect(),this.resizeObserver=null,this.leftMesh.clear(),this.rightMesh.clear(),this.renderer.dispose(),this.renderer.domElement.remove()}}export{fa as A,vl as B,Xa as C,hl as D,ia as E,ul as F,yl as G,bl as H,fr as I,Fl as K,Wo as M,fl as N,xl as O,qs as P,wa as S,Ht as T,Sl as V,Is as a,va as b,Rs as c,Pt as d,ll as e,ga as f,_i as g,Wi as h,Vi as i,oa as j,lo as k,vr as l,yn as m,ta as n,il as o,_e as p,Ns as q,Fo as r,dl as s,pl as t,ml as u,cl as v,gl as w,qt as x,wl as y,Ml as z};
