// Demo contains entirely synthetic records. Never read the real IndexedDB in this mode.
import {fresh,validateBackup} from './state.js';
import {solve,signature} from './distribution.js';
import {captureArchive} from './archive.js';
import {branchKey} from './sessions.js';
export function demoState(){
 const state=fresh();state.active='high';
 for(const [key,start,n,roomCount] of [['middle',5,48,3],['high',9,96,5]]){
  const sc=state.schools[key];sc.name=key==='high'?'Örnek Anadolu ve Fen Lisesi':'Örnek Ortaokul';
  sc.students=Array.from({length:n},(_,i)=>({id:key+'-s'+i,number:String(1001+i),name:'Demo Öğrenci '+String(i+1).padStart(3,'0'),institution:key==='middle'?'Örnek Ortaokul':i%8<4?'Örnek Anadolu Lisesi':'Örnek Fen Lisesi',grade:start+i%4,branch:i%8<4?'A':'B',gender:Math.floor(i/4)%2===0?'K':'E',special:i===0?['alone','front']:[],room:'',desk:''}));
  sc.rooms=Array.from({length:roomCount},(_,i)=>({id:key+'-r'+i,name:'Salon '+(i+1),building:key==='high'?'Lise Binası':'Ortaokul Binası',floor:(1+Math.floor(i/3))+'. Kat',cols:5,rows:5,board:'top',items:[...Array.from({length:12},(_,j)=>({id:'d'+j,kind:'desk',x:2*Math.floor(j/4),y:1+j%4,number:j+1,active:true})),{id:'door',kind:'door',x:0,y:0},{id:'teacher',kind:'teacher',x:4,y:0}]}));
  const groups=[];
  for(let grade=start;grade<start+4;grade++){
   const list=sc.students.filter(x=>x.grade===grade);
   const split=key==='high'&&grade===10;
   for(const group of split?[list.filter(x=>x.branch==='A'),list.filter(x=>x.branch==='B')]:[list]){
    const name=['Türkçe / Edebiyat','Matematik','Fen Bilimleri','İngilizce'][grade-start]+(split?' – '+(group[0].branch==='A'?'Anadolu':'Fen'):'');
    groups.push({id:key+'-g'+groups.length,grade,name,branches:[...new Set(group.map(branchKey))]});
   }
  }
  sc.sessions=[{id:key+'-t1',name:'Örnek yazılı oturumu',date:'2026-12-21',time:'09:00',duration:40,year:sc.year,mode:'double',gender:'mixed',studentIds:sc.students.map(s=>s.id),roomIds:sc.rooms.map(r=>r.id),exams:{},examGroups:groups,rules:{sameDesk:true,frontBack:true,acrossAisle:true,avoidHome:true,balance:true}}];
 }
 const clean=validateBackup(state);
 for(const sc of Object.values(clean.schools)){
  const s=sc.sessions[0],result=solve(s,sc,{seed:42});
  if(result.errors)throw Error('Demo yerleşimi oluşturulamadı.');
  const distribution={sessionId:s.id,signature:signature(s,sc),assignments:result.assignments,locks:[],relaxed:result.levelCount>0,savedAt:new Date().toISOString()};
  sc.distributions.push(distribution);sc.archives.push(captureArchive(sc,s,distribution));
 }
 return clean;
}
