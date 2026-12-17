// Independent, validated snapshots of saved distributions (no live references).
import {reportData} from './report-data.js';
import {signature} from './distribution.js';
export function captureArchive(sc,session,distribution,id=crypto.randomUUID()){
 reportData(session,sc,distribution);
 const source={name:sc.name,year:session.year,students:sc.students.filter(x=>session.studentIds.includes(x.id)),rooms:sc.rooms.filter(x=>session.roomIds.includes(x.id)),...(sc.reportLogo?{reportLogo:sc.reportLogo}:{})};
 return structuredClone({id,archivedAt:new Date().toISOString(),session,distribution,source});
}
export function archiveData(a){return reportData(a.session,a.source,a.distribution)}
export function captureMissing(sc){
 sc.archives??=[];let added=0,skipped=0;
 for(const d of sc.distributions){const s=sc.sessions.find(x=>x.id===d.sessionId);if(!s)continue;
  if(sc.archives.some(a=>a.session.id===s.id&&a.distribution.savedAt===d.savedAt&&a.distribution.signature===d.signature&&JSON.stringify(a.distribution.assignments)===JSON.stringify(d.assignments)))continue;
  try{sc.archives.push(captureArchive(sc,s,d));added++;}catch{skipped++;}
 }return {added,skipped};
}
// Use the most recent earlier session per student. Revisions of the same session
// collapse to its latest saved copy; the current session never counts as history.
export function previousSeats(sc,session){
 const prior=(sc.archives||[]).filter(a=>a.session.id!==session.id&&a.session.year===session.year&&`${a.session.date}T${a.session.time}`<`${session.date}T${session.time}`).sort((a,b)=>`${b.session.date}T${b.session.time}`.localeCompare(`${a.session.date}T${a.session.time}`)||b.distribution.savedAt.localeCompare(a.distribution.savedAt));
 const result=new Map(),eligible=new Set(session.studentIds);for(const a of prior)for(const p of a.distribution.assignments)if(eligible.has(p.studentId)&&!result.has(p.studentId))result.set(p.studentId,p);return [...result.values()];
}
export function nextYear(year){const [a,b]=String(year).split('-').map(Number);if(!Number.isInteger(a)||b!==a+1)throw Error('Geçersiz eğitim yılı.');return `${b}-${b+1}`}
export function rollover(sc,year,keepRooms){if(year!==nextYear(sc.year))throw Error('Yalnızca bir sonraki eğitim yılına geçilebilir.');captureMissing(sc);sc.year=year;sc.students=[];sc.sessions=[];sc.distributions=[];if(!keepRooms)sc.rooms=[];return sc;}
export function validateArchiveList(list,validateSource){if(!Array.isArray(list))throw Error('Arşiv listesi geçersiz.');const ids=new Set();return list.map(a=>{if(!a||typeof a.id!=='string'||!a.id||ids.has(a.id)||typeof a.archivedAt!=='string'||!Number.isFinite(Date.parse(a.archivedAt))||!a.source||!a.session||!a.distribution)throw Error('Arşiv kaydı geçersiz.');ids.add(a.id);
 // Validate the original signed snapshot, then normalize its fields using the
 // same validators as live backups. Recompute signature only after validation.
 archiveData(a);const {source,session,distribution}=validateSource(a);if(source.year!==session.year)throw Error('Arşiv eğitim yılı uyuşmuyor.');const d={...distribution,signature:signature(session,source)};reportData(session,source,d);return {id:a.id,archivedAt:a.archivedAt,source,session,distribution:d};});}
