// Pure distribution engine. No DOM, storage or network dependency.
import {seatNumber} from './seat-number.js';
import {preflight} from './sessions.js';
const key=x=>String(x??'').trim().toLocaleLowerCase('tr');
export const levelRules=['sameDesk','frontBack','acrossAisle'];
export const ruleLabels={sameDesk:'Aynı sırada aynı seviye',frontBack:'Önlü arkalı aynı seviye',acrossAisle:'Yanal / koridor karşısında aynı seviye',avoidHome:'Kendi dersliği'};
const position=(r,i)=>r.board==='top'?[i.x,i.y]:r.board==='bottom'?[r.cols-1-i.x,r.rows-1-i.y]:r.board==='left'?[r.rows-1-i.y,i.x]:[i.y,r.cols-1-i.x];
const seatKey=(r,d,s)=>JSON.stringify([r,d,s]);
export function signature(session,school){const p=preflight(session,school);return JSON.stringify([session,p.students,p.rooms]);}
export function buildModel(session,school){
 const p=preflight(session,school),students=p.students,rooms=p.rooms,slots=[],edges=[],desks=[],roomSlots=rooms.map(()=>[]),slotMap=new Map(),studentMap=new Map(students.map((s,i)=>[s.id,i]));
 function edge(a,b,type){if(a===undefined||b===undefined)return;edges.push({a,b,type});}
 for(let ri=0;ri<rooms.length;ri++){
  const room=rooms[ri],door=room.items.find(i=>i.kind==='door'),ds=room.items.filter(i=>i.kind==='desk'&&i.active).map(d=>{const [x,y]=position(room,d);return {d,x,y,dist:door?Math.abs(d.x-door.x)+Math.abs(d.y-door.y):Infinity}});
  const depths=[...new Set(ds.map(d=>d.y))].sort((a,b)=>a-b);const distances=ds.map(d=>d.dist).sort((a,b)=>a-b);const doorLimit=distances[Math.max(0,Math.ceil(distances.length/3)-1)];
  for(const obj of ds){const {d,x,y,dist}=obj;obj.slots=[];const di=desks.length;desks.push(obj);for(let side=0;side<(session.mode==='single'?1:2);side++){
   const i=slots.length;slots.push({room,ri,desk:d,di,side,number:seatNumber(d.number,side),x,y,front:depths.slice(0,2).includes(y),door:!!door&&dist<=doorLimit});obj.slots.push(i);roomSlots[ri].push(i);slotMap.set(seatKey(room.id,d.id,side),i);
  }if(obj.slots.length===2)edge(...obj.slots,'sameDesk');}
  // Adjacency in board-facing coordinates: nearest physical occupied lane/depth.
  for(const a of ds){const behind=ds.filter(b=>b.x===a.x&&b.y>a.y).sort((a,b)=>a.y-b.y)[0];const right=ds.filter(b=>b.y===a.y&&b.x>a.x).sort((a,b)=>a.x-b.x)[0];
   if(behind)for(let k=0;k<a.slots.length;k++)edge(a.slots[k],behind.slots[k],'frontBack');
   if(right)edge(a.slots.at(-1),right.slots[0],'acrossAisle');
  }
 }
 const neighbors=slots.map(()=>[]);for(const e of edges){neighbors[e.a].push({i:e.b,type:e.type});neighbors[e.b].push({i:e.a,type:e.type});}
 const allowed=students.map(s=>new Set(slots.flatMap((v,i)=>(!s.room||key(s.room)===key(v.room.name))&&(!s.desk||+s.desk===v.desk.number)&&(!s.special?.includes('front')||v.front)&&(!s.special?.includes('door')||v.door)?[i]:[])));
 const home=(s,v)=>key(v.room.name).replace(/[^\p{L}\d]/gu,'')===key(`${s.grade}${s.branch}`).replace(/[^\p{L}\d]/gu,'');
 const pairOK=(a,b)=>a<0||b<0||(!students[a].special?.includes('alone')&&!students[b].special?.includes('alone')&&(session.gender!=='same'||(!!students[a].gender&&students[a].gender===students[b].gender)));
 const mate=slots.map((v,i)=>desks[v.di].slots.find(j=>j!==i)??-1);
 return {session,p,students,rooms,slots,edges,neighbors,allowed,home,pairOK,mate,slotMap,studentMap,roomSlots};
}
export function inspect(model,assignments){
 const {session,students,slots,edges,allowed,pairOK,mate,slotMap,studentMap,home}=model,occ=new Int32Array(slots.length).fill(-1),seen=new Set(),errors=[...model.p.errors],violations=[],counts={sameDesk:0,frontBack:0,acrossAisle:0,avoidHome:0};
 if(!Array.isArray(assignments))return {errors:['Yerleşim listesi geçersiz.'],violations,counts,occ};
 for(const a of assignments){const si=studentMap.get(a.studentId),i=slotMap.get(seatKey(a.roomId,a.deskId,a.seat));if(si===undefined||i===undefined){errors.push('Geçersiz öğrenci veya koltuk referansı.');continue}if(seen.has(si)||occ[i]>=0){errors.push('Öğrenci veya koltuk birden çok kez atanmış.');continue}seen.add(si);occ[i]=si;if(!allowed[si].has(i))errors.push(`${students[si].name}: özel yerleşim koşulu sağlanmadı.`);if(session.rules.avoidHome&&home(students[si],slots[i])){counts.avoidHome++;violations.push({type:'avoidHome',a:i,b:null})}}
 if(seen.size!==students.length)errors.push(`${students.length-seen.size} öğrenci yerleştirilmemiş.`);
 for(let i=0;i<occ.length;i++)if(mate[i]>i&&!pairOK(occ[i],occ[mate[i]]))errors.push(`${slots[i].room.name}, sıra ${slots[i].desk.number}: cinsiyet veya tek başına oturma kuralı ihlali.`);
 for(const {a,b,type} of edges)if(session.rules[type]&&occ[a]>=0&&occ[b]>=0&&students[occ[a]].grade===students[occ[b]].grade){counts[type]++;violations.push({type,a,b});}
 return {errors,violations,counts,occ,levelCount:levelRules.reduce((n,k)=>n+counts[k],0)};
}
const toAssignments=(m,occ)=>Array.from(occ,(s,i)=>s<0?null:{studentId:m.students[s].id,roomId:m.slots[i].room.id,deskId:m.slots[i].desk.id,seat:m.slots[i].side}).filter(Boolean);
function rng(seed){let a=seed>>>0;return ()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}
export function solve(session,school,{locked=[],seed=Date.now(),attempts=32,previous=[]}={}){
 const m=buildModel(session,school),{students,slots,allowed,mate,pairOK,neighbors,home,roomSlots}=m;
 if(m.p.errors.length)return {errors:m.p.errors};
 for(let s=0;s<students.length;s++)if(!allowed[s].size)return {errors:[`${students[s].name}: özel yerleşim koşullarına uygun aktif sıra yok.`]};
 const initial=new Int32Array(slots.length).fill(-1),lockedStudents=new Set(),fixed=new Set();
 for(const a of locked){const s=m.studentMap.get(a.studentId),i=m.slotMap.get(seatKey(a.roomId,a.deskId,a.seat));if(s===undefined||i===undefined||fixed.has(i)||lockedStudents.has(s)||!allowed[s].has(i)||(mate[i]>=0&&!pairOK(s,initial[mate[i]])))return {errors:['Sabitlenen yerler kesin kurallarla çakışıyor.']};initial[i]=s;fixed.add(i);lockedStudents.add(s);}
 const random=rng(seed),active=levelRules.filter(k=>session.rules[k]),gradeTotal={};students.forEach(s=>gradeTotal[s.grade]=(gradeTotal[s.grade]||0)+1);
 const totalSlots=slots.length,free=slots.map((_,i)=>i).filter(i=>!fixed.has(i)),indices=students.map((_,i)=>i).filter(i=>!lockedStudents.has(i));let best=null,bestScore=Infinity;
 const costEdge=(occ,i,j,t)=>session.rules[t]&&occ[i]>=0&&occ[j]>=0&&students[occ[i]].grade===students[occ[j]].grade?100:0;
 const last=new Map(previous.map(a=>[a.studentId,seatKey(a.roomId,a.deskId,a.seat)]));const placeKeys=slots.map(v=>seatKey(v.room.id,v.desk.id,v.side));
 const homeCost=(s,i)=>s<0?0:(session.rules.avoidHome&&home(students[s],slots[i])?3:0)+(last.get(students[s].id)===placeKeys[i]?8:0);
 const countRooms=occ=>{const a=roomSlots.map(()=>({n:0,g:{}}));occ.forEach((s,i)=>{if(s>=0){const r=a[slots[i].ri],g=students[s].grade;r.n++;r.g[g]=(r.g[g]||0)+1}});return a};
 function roomCost(r,ri){if(!session.rules.balance)return 0;const ratio=roomSlots[ri].length/Math.max(1,totalSlots);let v=(r.n-students.length*ratio)**2*.10;for(const g of Object.keys(gradeTotal))v+=((r.g[g]||0)-gradeTotal[g]*ratio)**2*.30;return v;}
 function updateRoom(rc,i,s,d){if(s<0)return;const r=rc[slots[i].ri],g=students[s].grade;r.n+=d;r.g[g]=(r.g[g]||0)+d;}
 function score(occ,rc){return m.edges.reduce((a,e)=>a+costEdge(occ,e.a,e.b,e.type),0)+occ.reduce((a,s,i)=>a+homeCost(s,i),0)+rc.reduce((a,r,i)=>a+roomCost(r,i),0)}
 for(let attempt=0;attempt<attempts;attempt++){
  const occ=new Int32Array(initial),rc=countRooms(occ);const order=indices.map(s=>({s,t:random(),n:allowed[s].size})).sort((a,b)=>a.n-b.n||Number(!!students[b.s].special?.includes('alone'))-Number(!!students[a.s].special?.includes('alone'))||a.t-b.t).map(x=>x.s);let failed=false;
  // Pack compatible pairs when capacity is tight; place constrained students first.
  for(const s of order){let bi=-1,bc=Infinity;for(const i of allowed[s]){if(occ[i]>=0||mate[i]>=0&&!pairOK(s,occ[mate[i]]))continue;let c=homeCost(s,i)+random()* (attempt%3===0?4:12);for(const e of neighbors[i])if(session.rules[e.type]&&occ[e.i]>=0&&students[occ[e.i]].grade===students[s].grade)c+=100;
    const ri=slots[i].ri,old=roomCost(rc[ri],ri);updateRoom(rc,i,s,1);c+=roomCost(rc[ri],ri)-old;updateRoom(rc,i,s,-1);
    if(mate[i]>=0&&occ[mate[i]]>=0)c-=attempt%4===0?18:5;
    if(c<bc){bc=c;bi=i;}}
   if(bi<0){failed=true;break}occ[bi]=s;updateRoom(rc,bi,s,1);
  }
  if(failed)continue;
  // Swap/move optimization; hard constraints are checked for both affected desks.
  let current=score(occ,rc),localBest=current,localOcc=new Int32Array(occ);const movable=free;
  for(let t=0;t<Math.min(18000,Math.max(2000,students.length*65))&&movable.length>1;t++){
   const i=movable[Math.floor(random()*movable.length)],j=movable[Math.floor(random()*movable.length)];if(i===j)continue;const a=occ[i],b=occ[j];if(a===b||(a>=0&&!allowed[a].has(j))||(b>=0&&!allowed[b].has(i)))continue;
   const incident=()=>{let v=0;for(const e of neighbors[i])v+=costEdge(occ,i,e.i,e.type);for(const e of neighbors[j])if(e.i!==i)v+=costEdge(occ,j,e.i,e.type);return v+homeCost(occ[i],i)+homeCost(occ[j],j)};
   const ri=slots[i].ri,rj=slots[j].ri,roomScore=()=>roomCost(rc[ri],ri)+(ri===rj?0:roomCost(rc[rj],rj));const old=incident()+roomScore();occ[i]=b;occ[j]=a;
   if((mate[i]>=0&&!pairOK(b,occ[mate[i]]))||(mate[j]>=0&&!pairOK(a,occ[mate[j]]))){occ[i]=a;occ[j]=b;continue;}
   updateRoom(rc,i,a,-1);updateRoom(rc,j,b,-1);updateRoom(rc,i,b,1);updateRoom(rc,j,a,1);const delta=incident()+roomScore()-old;
   const temp= t<4000?Math.max(0.1,7*(1-t/4000)):0.05;
   if(delta<=0||random()<Math.exp(-delta/temp)){current+=delta;if(current<localBest-1e-6){localBest=current;localOcc=new Int32Array(occ)}}else{occ[i]=a;occ[j]=b;updateRoom(rc,i,b,-1);updateRoom(rc,j,a,-1);updateRoom(rc,i,a,1);updateRoom(rc,j,b,1)}
   if(t>2000&&localBest<90&&active.length)break;
  }
  const assignments=toAssignments(m,localOcc),report=inspect(m,assignments);if(report.errors.length)continue;
  // Always prioritize zero level conflicts over convenience/balance.
  const rank=report.levelCount*1e7+localBest;if(rank<bestScore){bestScore=rank;best={assignments,counts:report.counts,levelCount:report.levelCount,attempts:attempt+1};}
  if(best?.levelCount===0&&attempt>=Math.min(3,attempts-1))break;
 }
 return best||{errors:['Arama bütçesinde kesin kurallara uygun tam yerleşim bulunamadı. Bu, matematiksel olarak imkânsız olduğu anlamına gelmez; salonları, özel yerleri veya sabitlemeleri kontrol edin.']};
}
export function validateDistributions(list,sessions){
 if(!Array.isArray(list))throw Error('Dağıtım listesi geçersiz.');const seen=new Set();return list.filter(d=>sessions.some(s=>s.id===d?.sessionId)).map(d=>{
  if(seen.has(d.sessionId)||typeof d.signature!=='string'||!Array.isArray(d.assignments)||!Array.isArray(d.locks)||typeof d.relaxed!=='boolean'||typeof d.savedAt!=='string')throw Error('Dağıtım kaydı geçersiz.');seen.add(d.sessionId);
  const ids=new Set(),places=new Set();const assignments=d.assignments.map(a=>{if(!a||![a.studentId,a.roomId,a.deskId].every(v=>typeof v==='string'&&v)||![0,1].includes(a.seat)||ids.has(a.studentId)||places.has(seatKey(a.roomId,a.deskId,a.seat)))throw Error('Dağıtımda geçersiz veya yinelenen atama.');ids.add(a.studentId);places.add(seatKey(a.roomId,a.deskId,a.seat));return {studentId:a.studentId,roomId:a.roomId,deskId:a.deskId,seat:a.seat}});
  if(new Set(d.locks).size!==d.locks.length||d.locks.some(x=>!ids.has(x)))throw Error('Geçersiz sabitlenmiş öğrenci.');return {sessionId:d.sessionId,signature:d.signature,assignments,locks:[...d.locks],relaxed:d.relaxed,savedAt:d.savedAt};
 });
}
