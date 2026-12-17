import {roomLabel,roomLocation} from './rooms.js';
import {examFor} from './sessions.js';
import {buildModel,inspect,signature} from './distribution.js';
const tr=(a,b)=>String(a).localeCompare(String(b),'tr',{numeric:true});
export function reportData(s,school,d){
 if(!s||!d)throw Error('Önce oturum için dağıtım oluşturup kaydedin.');
 if(d.sessionId!==s.id||d.signature!==signature(s,school))throw Error('Kayıtlı dağıtım güncel değil. Yeniden dağıtıp kaydedin.');
 const m=buildModel(s,school),r=inspect(m,d.assignments);
 if(r.errors.length||(!d.relaxed&&r.levelCount))throw Error('Dağıtım doğrulaması başarısız. Rapor oluşturulmadı.');
 const rows=m.slots.flatMap((v,i)=>{if(r.occ[i]<0)return [];const st=m.students[r.occ[i]];return [{id:st.id,number:st.number,name:st.name,institution:st.institution||'',grade:st.grade,branch:st.branch,className:`${st.grade}-${st.branch}`,roomId:v.room.id,room:v.room.name,location:roomLocation(v.room),deskId:v.desk.id,desk:v.desk.number,seatNumber:v.number,seat:v.side,alone:st.special?.includes('alone')||false,gender:st.gender,exam:examFor(s,st).display||examFor(s,st).name,examId:examFor(s,st).id}]});
 const exams=[...new Map(rows.map(x=>[x.examId,examFor(s,m.students.find(st=>st.id===x.id))])).values()].sort((a,b)=>a.grade-b.grade||tr(a.label,b.label)).map(x=>({...x,name:x.display||x.name}));
 const rooms=m.rooms.map(room=>({room,rows:rows.filter(x=>x.roomId===room.id).sort((a,b)=>a.seatNumber-b.seatNumber)})).sort((a,b)=>tr(a.room.name,b.room.name));
 const groups=new Map();for(const row of rows){const k=JSON.stringify([row.institution,row.grade,row.branch]);if(!groups.has(k))groups.set(k,{institution:row.institution,className:row.className,grade:row.grade,branch:row.branch,rows:[]});groups.get(k).rows.push(row)}
 const classes=[...groups.values()].sort((a,b)=>tr(a.institution,b.institution)||a.grade-b.grade||tr(a.branch,b.branch));classes.forEach(c=>c.rows.sort((a,b)=>tr(a.number,b.number)||tr(a.name,b.name)));
 return {session:s,schoolName:school.name,rows,classes,rooms,exams,conflicts:r.levelCount,savedAt:d.savedAt};
}
export const counts=(rows,exams)=>exams.map(e=>rows.filter(x=>x.examId===e.id).length);
export function copyMatrix(data,spare=0){if(!Number.isInteger(spare)||spare<0||spare>100)throw Error('Yedek adedi 0–100 arasında tam sayı olmalı.');const rows=data.rooms.map(r=>({name:roomLabel(r.room),counts:counts(r.rows,data.exams),total:r.rows.length}));const totals=counts(data.rows,data.exams);return {rows,totals,spares:totals.map(n=>n?spare:0),copies:totals.map(n=>n?n+spare:0),total:data.rows.length,spareTotal:totals.filter(Boolean).length*spare};}
export function sheetsFor(data,spare=0){const mx=copyMatrix(data,spare),info=[['Okul',data.schoolName],['Eğitim yılı',data.session.year],['Oturum',data.session.name],['Tarih',data.session.date],['Saat',data.session.time],['Öğrenci',data.rows.length],['Seviye kuralı ihlali',data.conflicts]];return [
 {name:'Oturum',rows:[['Bilgi','Değer'],...info]},
 {name:'Sınav Yeri',rows:[['Okul','Sınıf','Öğrenci No','Adı Soyadı','Salon','Koltuk No','Sınav','Bina / Kat'],...data.classes.flatMap(c=>c.rows.map(x=>[x.institution,x.className,x.number,x.name,x.room,x.seatNumber,x.exam,x.location]))]},
 {name:'Salon Yoklama',rows:[['Salon','Koltuk No','Okul','Sınıf','Öğrenci No','Adı Soyadı','Sınav','İmza','Bina / Kat'],...data.rooms.flatMap(r=>r.rows.map(x=>[x.room,x.seatNumber,x.institution,x.className,x.number,x.name,x.exam,'',x.location]))]},
 {name:'Çoğaltma',rows:[['Salon',...data.exams.map(e=>e.label),'Toplam'],...mx.rows.map(x=>[x.name,...x.counts,x.total]),['Öğrenci toplamı',...mx.totals,mx.total],['Merkezi yedek',...mx.spares,mx.spareTotal],['Çoğaltılacak',...mx.copies,mx.total+mx.spareTotal]]},
 {name:'Salon Özeti',rows:[['Salon','Seviye','Sınav','Öğrenci','Bina / Kat'],...data.rooms.flatMap(r=>data.exams.map((e,i)=>[r.room.name,e.grade,e.name,counts(r.rows,data.exams)[i],roomLocation(r.room)]))]}
 ];}
